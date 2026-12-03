#!/bin/zsh
# The book driver: translate in single-shot calls over spans of the source
# (t2.py) after preflight.py checks the source, then single-shot
# review rounds (r2.py builds each round's message and applies the
# reviewer's patches; the reviewer has no tools).
#   round 1: full read by Claude Opus; round 2: full read by Codex;
#   later rounds: a delta read of the paragraphs the previous round changed,
#   by the other engine; a full read again whenever a delta read finds a
#   meaning-level defect, or a patch could not be applied.
#   Later full reads go to Codex, and so does a delta read while Claude is over its limit.
# Stops when at least 3 rounds ran, two of them full reads, the last two found
# no meaning-level defect, and the last one changed nothing (minor fixes are
# applied and verified, but do not count against convergence).
# A book over PART_WORDS source words (default 40000) is reviewed in parts of
# chapters, each part to convergence on its own in runs/<book>/part-K/.
# A book too long for one run (the Summa) is taken one part at a time:
# `<book>#<scope>` translates and reviews the chapter files named <scope>-*
# (BOOK_SCOPE for t2.py/r2.py/audit.py), then its toc titles (titles.py).
# usage: run-book2.sh <book path relative to content/books>[#scope]
set -u

root=$(<${0:A:h}/ROOT)
here=${0:A:h}
spec=$1
book=${spec%%\#*} scope=
[[ $spec == *\#* ]] && scope=${spec#*\#}
[[ -n $scope ]] && export BOOK_SCOPE=$scope-
run=$here/runs/${spec//\//__}
minRounds=3
maxRounds=${MAX_ROUNDS:-10}
mkdir -p $run
base=$run partTag=
cd $root
engine=codex; [[ -f $run/engine ]] && engine=$(<$run/engine)

# claude-work refuses to write under .claude/, so its evidence lives outside the repo.
if [[ $engine == claude ]]; then
  evidence=$HOME/Documents/ember-translation-evidence/${spec//\//__}
else
  evidence=$run/evidence
fi
mkdir -p $evidence
evidenceBase=$evidence

source $here/lib.sh

claudeTools=(Read Edit Write Glob Grep Skill
  'Bash(rg:*)' 'Bash(grep:*)' 'Bash(wc:*)' 'Bash(jq:*)' 'Bash(ls:*)' 'Bash(cat:*)'
  'Bash(head:*)' 'Bash(tail:*)' 'Bash(sed -n:*)' 'Bash(awk:*)' 'Bash(sort:*)' 'Bash(uniq:*)'
  'Bash(diff:*)' 'Bash(python3.13:*)' 'Bash(python3:*)' 'Bash(mkdir:*)'
  'Bash(git diff:*)' 'Bash(git status:*)' 'Bash(git log:*)' 'Bash(git show:*)')

# Keeps each step's fixed prefix small (it is re-read on every turn): no MCP
# servers, no plugins, and only the built-in tools a step uses.
plugins='"enabledPlugins":{"typescript-lsp@claude-plugins-official":false,"skill-creator@claude-plugins-official":false,"mattpocock-skills@claude-plugins-official":false}'
lean=(--strict-mcp-config --settings "{$plugins}")
# The same, with the 5-minute prompt cache: for steps whose turns are close together.
lean5m=(--strict-mcp-config --settings "{$plugins,\"promptCacheTtl\":\"5m\"}")
baseTools=(Read Edit Write Glob Grep Skill Bash)

runStep() { # name promptfile engine [claude model]
  checkDeadline
  if [[ $3 == claude ]]; then
    # Turns are seconds to a minute apart (measured: none of 3,391 translation
    # turn gaps passed 5 minutes), so the 5-minute cache is enough and its
    # writes cost 1.25x input instead of the 1-hour cache's 2x.
    local -x FORCE_PROMPT_CACHING_5M=1
    local m=(); [[ -n ${4:-} ]] && m=(--model $4 --effort medium)
    local flags=($lean5m)
    # watchdog.sh stops the steps in flight when the session nears its limit;
    # a step it stopped is run again once the quota is back.
    local started
    while true; do
      waitForQuota
      started=$(date +%s)
      claudeWork -p "$(<$2)" --permission-mode acceptEdits --add-dir $evidence \
        --allowedTools $claudeTools --disallowedTools Agent $flags --tools $baseTools $m \
        > $run/$1.last.md 2> $run/$1.log
      [[ -f $here/HALT ]] && (( $(<$here/HALT) >= started )) || break
      log "$1: stopped by the watchdog near the session limit; rerunning after the reset"
    done
  else
    waitForCodex
    codex exec -C $root -m $codexModel -s workspace-write --add-dir $evidence -o $run/$1.last.md "$(<$2)" < /dev/null > $run/$1.log 2>&1
  fi
}

print v2 > $run/pipeline

T2() { python3.13 $here/t2.py "$@"; }

# A generation call (translation, titles) by the run's engine. A Codex run
# translates with Codex: it then costs claude-work only its review rounds.
genCall() { # system-prompt-file input output.json
  if [[ $engine == codex ]]; then
    checkDeadline
    waitForCodex
    local out=${3%.json}
    { cat $1; print; print -- ---; print; cat $2 } > $out.codex.md
    while true; do
      rm -f $out.last.md
      codex exec -s read-only --skip-git-repo-check -C $evidence -m $codexModel -c model_reasoning_effort=$effort -o $out.last.md - \
        < $out.codex.md > $out.log 2>&1
      [[ -s $out.last.md ]] && break
      # Codex refusing on its rate limit is no verdict on the span: wait and call
      # again (Dec 3: ~60 books failed translation on 429s and "model at capacity").
      if grep -qE '429 Too Many Requests|model is at capacity' $out.log; then
        log "${out:t}: Codex rate limit or capacity; waiting"
        checkDeadline; sleep $(( 300 + RANDOM % 300 )); waitForCodex; continue
      fi
      netDown $out.log || break
      waitForNetwork ${out:t}
    done
  else
    claudeCall "$@"
  fi
}

# A book listed in review-only.txt already has its pt-BR, made outside this
# pipeline: it skips translation and is only reviewed.
grep -qxF -- "$spec" $here/review-only.txt 2> /dev/null && touch $run/translate.ok $run/review-only

# A flaw in the source (a note merged into the one before it, an empty
# chapter) fails a span after two paid calls: check it before the first.
# Fix the source, or touch preflight.ok to translate it as it is.
if [[ ! -f $run/translate.ok && ! -f $run/preflight.ok ]]; then
  pf=$(python3.13 $here/preflight.py content/books/$book 2>&1)
  if [[ $? != 0 ]]; then
    log "preflight: FAILED, the source needs fixing: $(print -r -- $pf | grep '^HARD' | head -5 | tr '\n' ';')"
    print -r -- $pf > $run/preflight.txt; print FAILED > $run/DONE; exit 1
  fi
  log "preflight: ok ($(print -r -- $pf | grep -c '^warn') warnings in preflight.txt)"
  print -r -- $pf > $run/preflight.txt; touch $run/preflight.ok
fi

# Translation: single-shot calls over spans of the source (t2.py); if a span
# cannot be got right in two calls, the book stops (AGENT_FALLBACK: one agent session).
if [[ ! -f $run/translate.ok ]]; then
  units=$(T2 units content/books/$book)
  fallback=
  for k in $(seq 1 $units); do
    [[ -f $run/translate-u$k.ok ]] && continue
    ok=
    for attempt in 1 2; do
      log "translate: call $k of $units (attempt $attempt)"
      T2 prompt content/books/$book $k $run/translate-u$k.prompt.md
      genCall $here/t2.system.md $run/translate-u$k.prompt.md $run/translate-u$k.json
      if T2 write content/books/$book $k $run/translate-u$k.last.md > $run/translate-u$k.problems 2>&1; then ok=1; break; fi
      log "translate: call $k unusable: $(head -c 300 $run/translate-u$k.problems | tr '\n' ' ')"
    done
    [[ -n $ok ]] || { fallback=1; break; }
    touch $run/translate-u$k.ok
  done
  if [[ -n $fallback ]] || ! T2 check content/books/$book > $run/translate.problems 2>&1; then
    # An agent session would translate the whole book, not this part.
    [[ -n $scope ]] && { log "translate: FAILED (part $scope)"; print FAILED > $run/DONE; exit 1; }
    # The agent session retranslates the whole book from scratch and is the
    # costliest step there is; a span that fails twice is usually one OCR flaw
    # in the source (Cántico's garbage line), cheaper fixed by hand. Opt in.
    if [[ -z ${AGENT_FALLBACK:-} ]]; then
      log "translate: FAILED; answers kept in translate-u*.last.md ($(head -c 200 $run/translate-u$k.problems 2> /dev/null | tr '\n' ' '))"
      print FAILED > $run/DONE; exit 1
    fi
    log "translate: falling back to an agent session"
    rm -rf content/books/$book/pt-BR $run/translate-u*.ok; git checkout -q -- content/books/$book/book.json
    sed "s|__BOOK__|$book|g" $here/translate.prompt.md > $run/translate.prompt.md
    if ! runStep translate $run/translate.prompt.md claude || ! ls content/books/$book/pt-BR/*.md > /dev/null 2>&1; then
      log "translate: FAILED"; print FAILED > $run/DONE; exit 1
    fi
  fi
  touch $run/translate.ok
  log "translate: done"
fi

# A part's toc titles, from the translated text (t2 calls never see the toc).
if [[ -n $scope && ! -f $run/titles.ok ]]; then
  ok=
  for attempt in 1 2; do
    log "titles: start (attempt $attempt)"
    python3.13 $here/titles.py prompt content/books/$book $scope $run/titles.prompt.md
    genCall $here/titles.system.md $run/titles.prompt.md $run/titles.json
    python3.13 $here/titles.py write content/books/$book $scope $run/titles.last.md > $run/titles.problems 2>&1 && { ok=1; break; }
    log "titles: unusable: $(head -c 200 $run/titles.problems)"
  done
  [[ -n $ok ]] || { log "titles: FAILED"; print FAILED > $run/DONE; exit 1; }
  touch $run/titles.ok
  log "titles: $(<$run/titles.problems)"
fi

# The review rounds of the book, or of the part in $run (R2_ONLY); writes
# $run/DONE and returns 0 when converged.
reviewLoop() {
while true; do
  n=$(ls $run | grep -c '^review-[0-9]*\.result$')
  if (( n >= 3 )); then
    last=$run/review-$n.result prev=$run/review-$((n-1)).result
    fulls=$(cat $run/review-*.mode | grep -c '^full$')
    codexFull=$(for (( i = 1; i <= n; i++ )); do [[ $(<$run/review-$i.mode) == full && $(<$run/review-$i.engine) == (codex|gemini) ]] && print x; done | wc -l)
    claudeFull=$(for (( i = 1; i <= n; i++ )); do [[ $(<$run/review-$i.mode) == full && $(<$run/review-$i.engine) == claude ]] && print x; done | wc -l)
    if (( codexFull == 0 )) && { codexOk || geminiOk }; then
      : # one full read by Codex (or Gemini standing in) is still owed
    elif (( claudeFull == 0 )); then
      : # and one by Claude
    elif (( fulls >= 2 && $(field $last meaning) == 0 && $(field $prev meaning) == 0 && $(field $last applied) == 0 )); then
      log "finished: $n rounds ($fulls full reads), last two without meaning-level defects, last one changed nothing"
      print OK > $run/DONE; return 0
    fi
  fi
  if (( n >= maxRounds )); then
    log "finished: hit $maxRounds rounds without converging"; print MAXED > $run/DONE; return 1
  fi
  r=$((n + 1)) name=review-$r
  # Mode and engine for this round.
  mode=delta
  if (( r <= 2 )); then
    mode=full
  else
    p=$run/review-$n.result
    # A meaning-level defect found by a delta read is fixed and the next delta
    # read checks the fix with its neighbours; re-reading the whole book for it
    # cost 44 Claude full reads (11M tokens) for 34 defects in the Nov 23 week.
    # A meaning-level fix that could not be applied is a defect still in the text.
    (( $(jq '[.failed[] | select(.fix.class == "meaning")] | length' $run/changes-$n.json) > 0 )) && mode=full
    (( r == 3 && $(field $p meaning) >= 3 )) && mode=full
  fi
  # A book gets one full read from each engine; Codex's comes second.
  codexFull=$(for (( i = 1; i <= n; i++ )); do [[ $(<$run/review-$i.mode) == full && $(<$run/review-$i.engine) == (codex|gemini) ]] && print x; done | wc -l)
  if (( r >= 2 && codexFull == 0 )) && { codexOk || geminiOk }; then mode=full; fi
  # Claude's full read comes first; later full reads go to Codex, which
  # costs a fraction of Claude's uncached read of the whole book.
  claudeFull=$(for (( i = 1; i <= n; i++ )); do [[ $(<$run/review-$i.mode) == full && $(<$run/review-$i.engine) == claude ]] && print x; done | wc -l)
  # Codex's full read waits for Codex rather than falling back to a second
  # Claude full read: in the Nov 23 week, while Codex sat at 99%, Claude re-read
  # 221 books after its own first read and found 136 meaning-level defects,
  # where Codex's 150 reads after Claude's found 381 (53M Claude tokens spent).
  if (( r >= 2 && codexFull == 0 && claudeFull > 0 )) && [[ -z ${NO_CODEX:-} ]]; then
    while ! codexOk && ! geminiOk; do
      checkDeadline
      log "$name: waiting for Codex's full read (codex week $(codexUsed)%, gemini week $(geminiUsed)%)"
      sleep 600
    done
    mode=full
  fi
  if (( r == 1 )); then
    eng=claude
    # Claude over its limit: Codex reads first, so a book does not idle on Claude's
    # gate (Nov 18: six of seven books waited hours with Codex free); Claude's
    # full read then comes second.
    if codexOk && ! claudeOpen; then log "$name: Claude over its limit; Codex takes the first full read"; eng=codex; fi
  elif (( claudeFull == 0 )); then mode=full; eng=claude
  elif (( codexFull == 0 )) && codexOk; then eng=codex
  elif (( codexFull == 0 )) && geminiOk; then eng=gemini
  elif [[ $mode == full ]] && codexOk; then eng=codex
  # Later full reads go to Gemini too while it has quota, sparing Claude's week
  # for translation (Dec 1: Gemini sat idle with half its week left).
  elif [[ $mode == full ]] && geminiOk; then eng=gemini
  elif [[ $(<$run/review-$n.engine) == claude ]] && codexOk; then eng=codex
  else eng=claude; fi
  # A delta read waiting on Claude's quota goes to Codex instead: Codex books
  # idled ~24 driver-hours on Claude's gate in the Nov 13 run.
  if [[ $eng == claude && $mode == delta ]] && codexOk && ! claudeOpen; then
    log "$name: Claude over its limit; Codex takes this delta read"; eng=codex
  fi
  if [[ $mode == delta ]] && [[ $(jq '.changed | length' $run/changes-$n.json) == 0 ]]; then
    # Nothing changed since the last read: nothing to verify, no call.
    print delta > $run/$name.mode; print none > $run/$name.engine
    print '{"round":"'$r'","fixes":[],"changed":[],"failed":[]}' > $run/changes-$r.json
    print "meaning=0 minor=0 applied=0 failed=0" > $run/$name.result
    print "VERDICT: CLEAN" > $run/$name.verdict
    log "$name: nothing changed since round $n; clean without a call"
    continue
  fi
  R2 prompt content/books/$book $run/$name.prompt.md $r $mode ${${(M)mode:#delta}:+$run/changes-$n.json}
  result=
  attempt=1
  while (( attempt <= 2 )); do
    log "$name: start ($mode, $eng)"
    reviewCall $name $eng
    result=$(R2 apply content/books/$book $run/$name.last.md $r $eng $mode $run/changes-$r.json 2>> $run/$name.log) && break
    # Gemini out of quota mid-read: wait for Gemini or Codex rather than
    # spending a Claude full read on it (Dec 1: agy's five-hour limit ran out
    # under two reads at once, and both books fell back to Claude).
    if [[ $eng == gemini ]] && grep -q 'quota reached' $run/$name.gemini.jsonl 2>/dev/null; then
      print 100 > $here/gemini-usage
      log "$name: gemini quota reached; waiting for Gemini or Codex"
      while ! codexOk && ! geminiOk; do checkDeadline; sleep 600; done
      codexOk && eng=codex || eng=gemini
      continue
    fi
    log "$name: no usable answer from $eng (attempt $attempt)"
    eng=claude
    (( attempt++ ))
  done
  [[ -n $result ]] || { log "$name: FAILED"; print FAILED > $run/DONE; return 1; }
  print $mode > $run/$name.mode; print $eng > $run/$name.engine
  print -r -- $result > $run/$name.result
  issues=$(( $(field $run/$name.result meaning) + $(field $run/$name.result minor) ))
  (( issues == 0 )) && print "VERDICT: CLEAN" > $run/$name.verdict || print "VERDICT: ISSUES $issues" > $run/$name.verdict
  cp $run/$name.last.md $evidence/$name.md 2> /dev/null
  log "$name: $result"
done
}

# A run can fix its own parts in parts.list (one line of chapter files per
# part): when a book's chapters change after some parts converged, the
# converged ones keep their numbers and are skipped.
if [[ -f $base/parts.list ]]; then
  parts=("${(@f)$(<$base/parts.list)}")
else
  parts=("${(@f)$(R2 parts content/books/$book ${PART_WORDS:-40000})}")
fi
if (( ${#parts} <= 1 )); then
  reviewLoop; exit $?
fi
print ${#parts} > $base/parts
for (( k = 1; k <= ${#parts}; k++ )); do
  run=$base/part-$k evidence=$evidenceBase/part-$k partTag="part $k/${#parts}: "
  mkdir -p $run $evidence
  [[ -f $run/DONE && $(<$run/DONE) == OK ]] && continue
  rm -f $run/DONE
  export R2_ONLY=${parts[k]} R2_PART="${scope:+$scope }$k of ${#parts}"
  reviewLoop || { print $(<$run/DONE) > $base/DONE; exit 1; }
done
run=$base partTag=
log "finished: all ${#parts} parts converged"
print OK > $base/DONE
