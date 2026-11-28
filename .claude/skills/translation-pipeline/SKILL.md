---
name: translation-pipeline
description: Run the unattended pt-BR book-translation pipeline (Claude Opus + Codex) over a queue of corpus books. Use to start a run, check on one, or handle a flagged book.
---

# Translation pipeline

Translates corpus books into Brazilian Portuguese without supervision: each book is translated in single-shot calls, reviewed in alternating Opus and Codex rounds until it converges, checked mechanically, committed and pushed to `main`. The code is in `pipeline/`; each script's header comment is its reference. The pipeline writes pt-BR only, from the original: `la/` when a book has it, else a Spanish or French `es-ES/`, `fr-FR/` (`pipeline/srclang.py`), else `en-US/`. For other target languages use the `translate-book` skill; this pipeline follows that skill's rules, and its prompts (`t2.system.md`, `review2.system.md`) restate them for tool-less calls.

## Machine

- `claude` at `~/.local/bin/claude`, logged in under `CLAUDE_CONFIG_DIR=~/.claude-work` (the account whose usage the pipeline spends).
- `codex` CLI, logged in.
- macOS (`date -j`, `stat -f`, `pmset`), zsh, `python3.13`.
- Plugged in, lid open or on an external display. Closed on battery, the Mac sleeps and every run freezes until it wakes.

## Start a run

1. **Worktree.** The pipeline writes into a separate checkout so the main one stays free: `git worktree add ../prayer-book-translation -b book-translation origin/main`. Put its absolute path in `pipeline/ROOT`. The committer pushes `HEAD:main` from it.
2. **Queue.** `pipeline/queue.txt` lists one book per line, a path relative to `content/books/` (`church-fathers/tertullian/apology`). Lines starting with `#` are comments; order is priority; lines may be appended while the run goes. A book too long for one run is queued one part at a time as `<book>#<scope>`, where `<scope>` is the prefix of that part's chapter files (`aquinas-opera-omnia/summa-theologiae#fp` takes the `fp-*` files). A book is claimed when its run directory `runs/<book with / as __>/` is created; delete that directory to rerun a book from scratch. Keep anything else out of `runs/`: the pool counts every directory there without `DONE` as a book in progress.

   Haydock's Bible commentary is not a book: `pipeline/haydock2.py` lays a group of its Bible books out as a working book under `content/books/_haydock/<group>/` (queued as `_haydock/<group>`, never committed), and the committer imports the reviewed pt-BR back into `content/bible/haydock/pt-BR/`. Its header comment says how.

   A book whose pt-BR already exists (made outside the pipeline) is reviewed without being retranslated: list it in `pipeline/review-only.txt` too. The review pairs source and translation paragraph by paragraph, so first give the pt-BR the source's paragraphing with `pipeline/realign.py` (its header comment says how).
3. **Start the heartbeat** from `pipeline/`. It starts and keeps alive the watchdog, the committer, the pools and any driver left without a process, every 2 minutes, until `DEADLINE`:

   ```sh
   (POOLS="claude:1 codex:3" DEADLINE="2026-10-26 05:50" SESSION_LIMIT=70 KILL_AT=80 WEEK_LIMIT=95 \
     CODEX_LIMIT=99 MAX_ROUNDS=10 nohup ./heartbeat.sh >> heartbeat.out 2>&1 &)
   ```

   | Variable | Meaning |
   |---|---|
   | `POOLS` | `engine:slots`, the pools to run. A `claude` pool translates with Opus; a `codex` pool translates with Codex and spends claude-work only on reviews. Weight the pools to Codex: over the Nov 13 run it cost about a quarter of Claude per word translated, with no more defects found in review. |
   | `DEADLINE` | Drivers stop at this time (exit 3) with their progress kept; a later run resumes where they stopped. |
   | `SESSION_LIMIT`, `WEEK_LIMIT` | claude-work usage (%) under which a claude step may start. |
   | `KILL_AT`, `WEEK_KILL_AT` | Watchdog: at this usage (default 90 / 97) it stops claude steps in flight, and they rerun after the reset. |
   | `CODEX_LIMIT` | Codex weekly usage (%) above which Codex is not called: delta reads go to Claude, and Gemini (agy) takes Codex's full read, or it waits for a reset. `NO_CODEX=1` disables Codex (Claude then does both full reads). |
   | `GEMINI_LIMIT`, `GEMINI_SLOTS`, `GEMINI_MODEL` | Gemini's weekly usage (%) under which it may stand in for Codex's full read (default 95), reads at once (default 2), model (default `gemini-4-argon-high`). Gemini takes no delta reads: its week is small. `NO_GEMINI=1` disables it. |
   | `CODEX_GEN_LIMIT` | Codex weekly usage (%) at which Codex translation calls wait for the reset (default 97). |
   | `MAX_ROUNDS` | Review rounds before a book (or part) is given up as `MAXED`. |
   | `PART_WORDS` | Books longer than this (default 40,000 words) are reviewed in parts of chapters. |
   | `EFFORT` | Reasoning effort of every Claude and Codex call (default `medium`). |
   | `CODEX_MODEL` | Codex's model (default `gpt-6.1-sol`). |

The run is done when every pool has written `POOL_DONE.<engine>` (queue drained) or the deadline passes.

## How a book goes through

1. **Pre-flight.** `preflight.py` checks the source before any call: a footnote marker without its definition (or the reverse), a gap in a chapter's note numbers (usually a note merged into its neighbour), an empty chapter. Any of these fails the book with `preflight: FAILED` in `status` and the list in `preflight.txt`. Its warnings (likely OCR splits and debris) are only logged. Run it over the queue before starting a run, and fix what it finds: paragraph-level debris and broken paragraphs cost a span two calls.
2. **Translate.** `t2.py` cuts the source into spans of at most ~9k words. Call 1 writes the translation journal (`pt-BR/translation-journal.md`: key terms and decisions) and `book.json`'s pt-BR fields. Later calls read the journal and send back only their additions to it. A span unusable after two calls falls back to one agent session (`translate.prompt.md`), except in a `#scope` run, which fails.
3. **Titles** (`#scope` runs only). `titles.py` translates the part's toc titles from the translated text.
4. **Review.** `r2.py` builds each round's message (source and translation, paragraph-numbered, with `audit.py`'s mechanical report). The reviewer answers with exact-text patches classed `meaning` or `minor`, which are applied. Round 1 is a full read by Opus, then a full read by Codex; with Claude over its limit, Codex reads first and Opus second. When Codex is over its limit, Gemini (Argon high, through `agy`) does that full read; when both are, it waits, rather than going to Claude. Later rounds are delta reads of the paragraphs the previous round changed, by the other engine, with the journal trimmed to the key terms in those passages; a meaning-level defect found by a delta read is checked by the next delta read. A delta read that falls to Claude while Claude is over its limit goes to Codex instead. **Stop rule:** at least 3 rounds and a full read from each engine; the last two rounds found no meaning-level defect, and the last changed nothing.
5. **Commit.** `committer.sh` checks the files (paragraph counts, Scripture references, `book.json`). It commits a clean book from the worktree and pushes. A `#scope` part adds pt-BR to `languages` only when the whole book is translated.

## Check on a run

`pipeline/check.sh` prints one line per book (`running`, `DONE …`, `pushed`, `FLAGGED …`, with the last status line), then claude-work's usage. Each `runs/<book>/` holds:

- `status`: the driver's log.
- `engine`: the pool that claimed it.
- `DONE`: `OK`, `MAXED` or `FAILED`.
- `NEEDS_REVIEW`: why the committer held it back.
- `COMMITTED`: the commit's sha.
- `part-K/`: the review rounds of each part.

Codex's weekly usage is in its newest `~/.codex/sessions/*/*/*/rollout-*.jsonl` (`"used_percent"`).

## Handle a flagged book

- **`NEEDS_REVIEW`, references differ.** Usually a false alarm: the translation corrected the edition's wrong or Roman-numeral reference (`Jonah 1:iv` → `Jonas 1:4`). Compare the flagged paragraph in source and pt-BR. If the translation is right, commit by hand from the worktree:

  ```sh
  git add -- content/books/<b>/pt-BR content/books/<b>/book.json
  git commit -- content/books/<b>/pt-BR content/books/<b>/book.json
  git push origin HEAD:main
  ```

  Name the correction in the message, and write the short sha to `runs/<book>/COMMITTED`.
- **`NEEDS_REVIEW` saying "driver ended …" on a book whose `DONE` is now `OK`** is left over from before a resume: delete it and the committer takes the book.
- **`MAXED`.** Read the last rounds in `status`.
  - If they found no meaning-level defect, resume with a higher cap: delete `DONE` and `NEEDS_REVIEW`, and start the driver with `MAX_ROUNDS` raised.
  - Every Codex round falling straight back to Claude (`no usable answer from codex`) means the round's prompt is too long for Codex. Check the `review-N.codex.md` size: about 1 MB is too long, and the book should have been split into parts.
- **`preflight: FAILED`.** Read `preflight.txt`, fix the source in the worktree and commit it, then delete `DONE`. If the flag is wrong (an edition that numbers notes across chapters), `touch runs/<book>/preflight.ok` and delete `DONE`.
- **`FAILED` in translate.** Read `translate-uK.problems`, and the usage in `translate-uK.json`. Output tokens at the 128k cap mean the answer was cut off. A span that gave one paragraph too many or too few twice usually meets an OCR flaw in the source (a garbage line, a sentence split by a page break): fix the source, then rerun only that span (delete its `translate-uK.ok`, keep the others). Delete `DONE`, and the heartbeat restarts the driver. The whole-book agent session that used to follow two failed calls is opt-in (`AGENT_FALLBACK=1`): it retranslates the book from scratch and is the costliest step there is.

## Term-consistency check

A book translated in many calls drifts: a later span renders a term otherwise than the journal's Key Terms table settled. `terms-check.sh <book>` finds and fixes those places in a book already committed. `terms.py` flags each paragraph whose source has a table term and whose pt-BR lacks every rendering the row allows. The flags go in chunks to one Codex call each (`terms.system.md`), which fixes a drift only where the other word names a different concept, breaks a term of art the argument turns on, or misnames a person or work; a plain synonym stays, since a stiffer glossary word is no gain (`terms.system.md` says how). It also completes rows whose notes miss a sanctioned sense. Delta review rounds then verify the fixes, and the book is committed and pushed. State lives in `terms-runs/<book>/`, outside `runs/`. It spends claude-work only on the verifying rounds, so keep the watchdog running. Read `status` there; a `DONE` of `NEEDS_REVIEW` says why in its last lines.

## Rules

- claude-work's session must never reach 100%. The watchdog is what guarantees it, so keep it running; at 98% or more, kill the heartbeat, the pools and every driver.
- At most 3 claude slots, and 2 with `KILL_AT=80`: Opus calls run uncached, and three in flight have taken the session from under 90% to 100% between two of the watchdog's one-minute reads (Nov 4, 2026). Kill at 90% overshot to 94% and then 100%.
- Edit a script by writing a copy and `mv`-ing it over the original: zsh reads a running script as it goes, so an in-place edit corrupts the drivers executing it.
- After the Mac wakes from sleep, a `claude -p` or `codex exec` far past its usual ~15 minutes is hung on a dead connection: kill it, and its driver retries.
- Commit messages carry no `Co-Authored-By` line.
