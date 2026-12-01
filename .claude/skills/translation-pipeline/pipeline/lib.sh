#!/bin/zsh
# Helpers shared by the drivers (run-book2.sh, terms-check.sh), sourced after
# they set here, run, base, partTag and evidence, which the helpers read when called.

log() { print -r -- "$(date '+%H:%M:%S') $partTag$*" >> $base/status; }

# CLAUDE_ACCOUNT picks the logged-in account (~/.claude-<account>) whose usage the run spends.
claudeWork() { CLAUDE_CONFIG_DIR=$HOME/.claude-${CLAUDE_ACCOUNT:-work} $HOME/.local/bin/claude "$@" < /dev/null; }

# Blocks until claude-work's current session is under SESSION_LIMIT (default 70%, low because a step in flight keeps spending and the session must never run out) and its week under
# WEEK_LIMIT (default 95%). An unreadable /usage counts as over the limit.
# Past DEADLINE ("YYYY-MM-DD HH:MM") it exits without a DONE marker, so the
# run can be resumed later from where it stopped.
checkDeadline() {
  if [[ -n ${DEADLINE:-} ]] && (( $(date +%s) >= $(date -j -f '%Y-%m-%d %H:%M' "$DEADLINE" +%s) )); then
    log "deadline $DEADLINE reached; stopping, progress kept"; exit 3
  fi
}

# Whether a claude step may start now; sets s and w (usage %, empty if unread).
claudeOpen() {
  local out=$(claudeWork -p /usage 2>&1)
  s=$(print -r -- $out | grep -m1 '^Current session:' | grep -oE '[0-9]+%' | tr -d %)
  w=$(print -r -- $out | grep -m1 '^Current week (all models):' | grep -oE '[0-9]+%' | tr -d %)
  [[ -n $s && -n $w ]] && (( s < ${SESSION_LIMIT:-70} && w < ${WEEK_LIMIT:-95} ))
}

waitForQuota() {
  local s w
  while true; do
    checkDeadline
    claudeOpen && return
    log "quota: session ${s:-?}% week ${w:-?}%, waiting"
    # Short: the caller holds a claude slot, so every minute slept past the
    # session's reset keeps all three slots idle (20 minutes on Nov 29).
    sleep 120
  done
}

# Codex's weekly usage (%), as its newest session file last reported it; empty when unknown.
codexUsed() {
  local f last=
  # The newest session that reported its rate limits (a session can end before it does).
  for f in $HOME/.codex/sessions/*/*/*/rollout-*.jsonl(Nom[1,8]); do
    last=$(grep -o '"primary":{"used_percent":[0-9.]*,"window_minutes":[0-9]*,"resets_at":[0-9]*' $f | tail -1)
    [[ -n $last ]] && break
  done
  # Nothing reported yet: assume room; a refused call falls back to Claude.
  [[ -n $last ]] || { print 0; return; }
  local used=${${last#*used_percent\":}%%[.,]*} resets=${last##*resets_at\":}
  # A reading from before its window reset is stale.
  (( resets <= $(date +%s) )) && used=0
  print $used
}
codexOk() { local u=$(codexUsed); [[ -z ${NO_CODEX:-} && -n $u ]] && (( u < ${CODEX_LIMIT:-99} )); }
# Gemini (agy, Neon high) stands in for Codex's full read while Codex's week is
# spent: in the Nov 26 planted-error trial it caught 13 of 14 meaning errors,
# Codex's level. Its week is small (~25 calls spent 9%), so it takes full reads
# only, never deltas. Usage is read from agy /usage at most every 5 minutes.
# Reads as 100 while agy's five-hour limit is spent (Dec 1: every read then
# failed and fell back to a Claude full read).
geminiUsed() {
  local f=$here/gemini-usage
  if [[ ! -s $f ]] || (( $(date +%s) - $(stat -f %m $f) > 300 )); then
    ( cd /tmp && agy -p /usage 2>/dev/null ) | awk -F'\t' '/^Gemini Models/ {sub("%","",$3); if (/Weekly/) w=100-$3; if (/Five Hour/) h=$3} END {if (w != "") print (h != "" && h+0 < 5) ? 100 : w}' > $f.new
    [[ -s $f.new ]] && mv $f.new $f || rm -f $f.new
  fi
  [[ -s $f ]] && print $(<$f)
}
geminiOk() { local u=$(geminiUsed); [[ -z ${NO_GEMINI:-} && -n $u ]] && (( u < ${GEMINI_LIMIT:-95} )); }
geminiModel=${GEMINI_MODEL:-gemini-4-neon-high}
# Codex translation calls wait under CODEX_GEN_LIMIT (default 97%): at 100% a
# call fails, and two failures fail the span or send it to a Claude agent session.
waitForCodex() {
  local u
  while u=$(codexUsed); (( ${u:-100} >= ${CODEX_GEN_LIMIT:-97} )); do
    checkDeadline
    log "quota: codex week ${u:-?}%, waiting"
    sleep 600
  done
}

R2() { python3.13 $here/r2.py "$@"; }
# A call made while the network is down fails at once, with no answer. That is
# not an unusable answer: counting it as one sent a book to the agent-session
# fallback, which deletes the translation so far. Wait and call again instead.
netDown() { grep -qsE "Can't reach the API server|ENOTFOUND|EAI_AGAIN|ECONNREFUSED|error sending request" "$@"; }
waitForNetwork() {
  log "$1: network down; calling again once it is back"
  until curl -s -m 10 -o /dev/null https://api.anthropic.com; do checkDeadline; sleep 60; done
}

# Medium effort for both engines: high spent most of a translation's output on
# thinking (15.8M of 26.9M tokens over the Oct-Nov runs) for text the review
# rounds check anyway. GPT-6.1-Sol is within ~2 points of GPT-6-Astra at about
# a fifth of the price, so the Codex week stretches further.
effort=${EFFORT:-medium}
codexModel=${CODEX_MODEL:-gpt-6.1-sol}

# One tool-less claude-work call; the watchdog may stop it, and then it reruns
# after the reset. A single turn reads its input once, so caching it would only
# add the write premium.
# At most CLAUDE_SLOTS claude calls at once across every driver (unset: no cap).
# Each driver runs its own reviews, so sixty books in review start sixty calls,
# and they spent a smaller account's whole session (37% to 100%) in ten
# minutes, before the watchdog's once-a-minute reading could stop them.
acquireClaudeSlot() {
  local n=${CLAUDE_SLOTS:-0} i d
  slot=
  (( n )) || return 0
  mkdir -p $here/claude-slots
  while true; do
    for i in {1..$n}; do
      d=$here/claude-slots/$i
      if mkdir $d 2>/dev/null; then print $$ > $d/pid; slot=$d; return; fi
      # A slot whose driver died is freed. Its pid and age are read once: a slot
      # freed and retaken between two reads would otherwise be removed from
      # under its new holder, letting a fourth call run uncounted (Nov 28).
      local p=$(cat $d/pid 2>/dev/null) m=$(stat -f %m $d 2>/dev/null)
      if [[ -n $p ]]; then kill -0 $p 2>/dev/null || { [[ $(cat $d/pid 2>/dev/null) == $p ]] && rm -rf $d; }
      elif [[ -n $m ]] && (( $(date +%s) - m > 300 )); then rm -rf $d; fi
    done
    sleep 30
  done
}

claudeCall() { # system-prompt-file input output.json [effort]
  local started slot
  acquireClaudeSlot
  while true; do
    waitForQuota
    started=$(date +%s)
    DISABLE_PROMPT_CACHING=1 CLAUDE_CONFIG_DIR=$HOME/.claude-${CLAUDE_ACCOUNT:-work} $HOME/.local/bin/claude -p --tools "" --strict-mcp-config \
      --system-prompt "$(<$1)" --model opus --effort ${4:-$effort} --output-format json --no-session-persistence \
      < $2 > $3 2> ${3%.json}.log
    if [[ -f $here/HALT ]] && (( $(<$here/HALT) >= started )); then
      log "${3:t:r}: stopped by the watchdog near the session limit; rerunning after the reset"; continue
    fi
    # Refused at the account's limit (429): not an answer, so not one of the round's two attempts.
    if grep -q '"api_error_status":429' $3 2>/dev/null; then
      log "${3:t:r}: refused at the usage limit; rerunning after the reset"; sleep 600; continue
    fi
    netDown $3 ${3%.json}.log || break
    waitForNetwork ${3:t:r}
  done
  [[ -n $slot ]] && rm -rf $slot
  python3 -c "import json,sys; d=json.load(open(sys.argv[1])); open(sys.argv[2],'w').write(d.get('result') or '')" $3 ${3%.json}.last.md 2>> ${3%.json}.log
}

# One review call: the whole round in one message, no tools; prints the answer file.
reviewCall() { # name engine [system-prompt-file]
  local name=$1 eng=$2 sys=${3:-$here/review2.system.md}
  if [[ $eng == claude ]]; then
    claudeCall $sys $run/$name.prompt.md $run/$name.json
  elif [[ $eng == gemini ]]; then
    checkDeadline
    # The task goes in as a file the model reads: since Dec 1 agy cuts a message
    # past ~190 KB (a whole book's read is up to ~500 KB), while a file of any
    # size is read in full (tested with words planted mid-file). The sandbox
    # keeps the model from writing anything.
    { cat $sys; print; print -- ---; print; cat $run/$name.prompt.md } > $run/$name.gemini.md
    mkdir -p $run/gemini-cwd $here/gemini-slots
    cp $run/$name.gemini.md $run/gemini-cwd/task.md
    print "The file task.md in the current directory holds your whole task: the instructions, then the material to review. It is long: read all of it, every part, in order, before you answer. Then answer directly in the format the instructions ask for. Do not write or change any file." > $run/$name.gemini.msg
    # At most GEMINI_SLOTS (default 2) reads at once: agy has a five-hour limit too.
    local gs= i
    while [[ -z $gs ]]; do
      for i in {1..${GEMINI_SLOTS:-2}}; do
        if mkdir $here/gemini-slots/$i 2>/dev/null; then print $$ > $here/gemini-slots/$i/pid; gs=$here/gemini-slots/$i; break; fi
        local p=$(cat $here/gemini-slots/$i/pid 2>/dev/null)
        [[ -n $p ]] && ! kill -0 $p 2>/dev/null && [[ $(cat $here/gemini-slots/$i/pid 2>/dev/null) == $p ]] && rm -rf $here/gemini-slots/$i
      done
      [[ -z $gs ]] && sleep 30
    done
    python3.13 -c "import json,sys; print(json.dumps({'event':'user','message':{'role':'user','content':open(sys.argv[1]).read()}}))" $run/$name.gemini.msg \
      | ( cd $run/gemini-cwd && agy --input-format stream-json --output-format stream-json --model $geminiModel --print-timeout 3600s --sandbox -p= ) > $run/$name.gemini.jsonl 2> $run/$name.log
    python3.13 -c "
import json,sys
r=[json.loads(l) for l in open(sys.argv[1]) if l.startswith('{')]
r=[x['result'] for x in r if x.get('event')=='result']
open(sys.argv[2],'w').write(r[-1].get('response','') if r and r[-1].get('status')=='SUCCESS' else '')
" $run/$name.gemini.jsonl $run/$name.last.md 2>> $run/$name.log
    rm -rf $gs
  else
    checkDeadline
    { cat $sys; print; print -- ---; print; cat $run/$name.prompt.md } > $run/$name.codex.md
    codex exec -s read-only --skip-git-repo-check -C $evidence -m $codexModel -c model_reasoning_effort=$effort -o $run/$name.last.md - \
      < $run/$name.codex.md > $run/$name.log 2>&1
  fi
}

field() { grep -oE "$2=[0-9]+" $1 | cut -d= -f2; }
