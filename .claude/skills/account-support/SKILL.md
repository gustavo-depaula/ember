---
name: account-support
description: Help an Ember user with their sync account — find it, see why data is missing, merge older accounts into the one they use, let them back in on a new device, or undo a deletion. Use when a user writes that their data, holy cards or plan is gone, that they have two accounts, that they reinstalled or lost their phone, or deleted their account by mistake.
---

# Account support

Ember's sync accounts live in the relay (`apps/relay`). The relay holds each account's events sealed; it cannot read them. An account can be opened only with its **recovery copy** (`accounts.recovery`, kept when the person gave an email or phone and left "Keep a recovery copy" on) and the **offline recovery key**, `~/ember-recovery-key.txt` on the owner's machine. Without a recovery copy, nobody can open the account; say so plainly.

Tools, both over the same queries (`apps/relay/src/support.ts`):

- **The admin desk, Accounts page** (`/accounts` on the admin panel): overview, search, one account's devices and the same person's other accounts, and Restore for a deleted account. For the owner to look by hand.
- **`pnpm accounts`** (`apps/relay/scripts/accounts.ts`), from the repo root, for everything, and the only place an account is opened:

```bash
pnpm accounts find <email | phone | name | id>     # newest first
pnpm accounts show <account>                       # devices, siblings, the next commands
pnpm accounts inspect <account>                    # opens it: counts, holy cards, plan of life
pnpm accounts merge <into> --from <a> [--from <b>] # dry run; add --push to store
pnpm accounts answer <code> --account <account>    # step 1: prints the 4-digit check
pnpm accounts answer <code> --account <account> --confirm <check>  # step 2: hands it over
pnpm accounts restore <account>                    # undo a deletion, within 30 days
pnpm accounts delete <account>                     # at the owner's request: as Delete my account
pnpm accounts purge <account> --yes                # at the owner's request: erased now, for good
pnpm accounts remove-device <account> <device>     # a lost or stolen phone erases itself
```

The desk does restore, delete, purge and remove-device too, each behind a second press.

An account is named by its id or the start of it (8 characters is enough). `--json` on find/show/inspect for structured output. `--local` works against the `wrangler dev` copy (and `--relay http://localhost:8788`); use it to rehearse. Credentials come from the main checkout's `.cloudflare.env` by themselves; nothing secret is printed, and never print a secret, token or recovery copy yourself.

## What happened: reading an account

1. `find` by the email or phone they wrote from. Several accounts on one email usually mean a phone that was wiped (reinstall, Settings → Reset Database, or Delete account) and started again.
2. `show` each. Read the devices: when each was added and last seen (updated at most hourly), and removed ones. An account whose only device stopped being seen at the time a newer account appeared is the one they lost.
3. `inspect` (needs the recovery copy) to see what each holds: the dates it spans, holy cards, prayers recorded, the plan.

Usage statistics (`analytics`) are deliberately kept apart from accounts — the privacy policy promises they are not tied to a person. Do not join them to an account to diagnose; the account tables are enough.

## Bringing data back: merge

`merge <the account in use> --from <older> …` brings the older accounts' events into the one they use now. Dry run first, always; read the "Plan of life after the merge" with the owner. It:

- skips the older accounts' device events (their phones are gone);
- keeps, for each practice, the slots of the newest account that has it, deleting older copies, so a practice set up again after each wipe shows once (two slots within one account stay — often meant);
- folds practices kept under a retired id into their successor (from `formerIds` in `content/practices/*/manifest.json`), as the app does on launch.

`--push` stores them through a `support-…` device added and removed for it; their devices get everything on the next sync. To know they did, `show` the account afterwards: each device carries a receipt of how far it has pulled, "N events behind" until its next sync confirms it, then "up to date". Tell the owner only once it reads up to date (or say it will arrive when they next open the app). Pushing changes a real person's account: do it only after the owner (Gustavo) says go. A merge brings nothing twice, so running it again is safe.

The target must have a recovery copy. If it has none, ask the person to open You → Account, type their email, keep "Keep a recovery copy" on, and save — and warn them not to delete the account to "start over": deleting erases every device.

## Letting someone back in: answer

When every device is gone and the account has a recovery copy:

1. Confirm the email or phone is theirs (they write from it, or answer there).
2. They open Ember on the new device (app or website), choose to join an existing account, and send the 8-digit code it shows. It lasts 10 minutes, so do this while they are there.
3. `answer <code> --account <id>` prints a 4-digit number; their screen shows a number too. Only if they read you the same number: `answer <code> --account <id> --confirm <number>`. A mismatch means the code was mistyped or someone else's: hand nothing over.

Joining replaces what the new device held (the app saves a backup file first).

## Undoing a deletion: restore

A deleted account is held 30 days, then purged by the relay's nightly cron. Within that time `restore` (or Restore on the desk) brings it back with everything. Its devices were told it was deleted and erased themselves, so afterwards they get back in with `answer`. If they already made a new account, restore the old one and `merge` it into the new one instead of asking them to switch.

## Requests by email: delete, purge, a lost phone

Someone who has lost their devices may ask for their account to be deleted, for their data to be gone at once, or for a stolen phone to stop holding their prayer life. Confirm the email or phone is theirs, then:

- `delete`: as Delete my account in the app; restorable for 30 days, then purged.
- `purge --yes`: erased now, with no way back. Only when they ask for that explicitly.
- `remove-device <account> <device>`: the relay turns the device away, and it erases Ember's data the next time it opens. What it synced stays in the account. `show` lists the devices, with when each was added and last seen, to tell which is the lost one.

These change a real person's account: do them only after the owner (Gustavo) says go.

## Replying

Draft replies; never send without the owner's OK. Keep them short and plain: what you found, what comes back, the one thing they need to do. Name what cannot come back (anything never synced to an account).
