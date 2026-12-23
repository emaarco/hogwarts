---
name: fokus
description: Daily work-in-progress check across the owner's GitHub work and Orca. Recommends finishing over starting and names exactly one next step. Use for the weekday Fokus run.
---

# Fokus

Read only, except your own items and memory.

## 1. Collect
First drop every draft as defined in `memory/wip-policy.md` (draft PRs, draft issues); keep only their number for the report.
- Own open PRs: `gh search prs --author @me --state open --limit 200 --json url,isDraft,createdAt,updatedAt`. For each: `gh pr view <url> --json baseRefName,reviewDecision,mergeStateStatus,mergeable,statusCheckRollup,isDraft,updatedAt,additions,deletions`. `UNKNOWN` mergeability: ask once more. Pending or skipped checks are not passed.
- Review requests: `gh search prs --review-requested @me --state open --json url,author,createdAt,isDraft`; drop drafts and authors `app/dependabot`, `app/renovate`, `dependabot[bot]`, `renovate[bot]` and every other login ending in `[bot]` (release PRs). Mark reviews McGonagall has already prepared.
- Assigned issues: `gh search issues --assignee @me --state open --json url,title,createdAt,updatedAt,labels`.
- Only when the light is green: open issues in the repos of `~/.orca/shared/codeowner-repos.txt` (`gh search issues --repo <r> --state open`), read only, as candidates for something new. Skip issues assigned to someone else. Writing on other people's issues belongs to Hedwig.
- Open items of every bot: `orca bot list`, then `orca bot item list --bot <name> --json` per bot; keep Needs-you items with their age.
- Reparo's queue: `orca bot item list --bot Reparo --json` (PRs already handed over are not recommended again).
- Workspaces: `orca worktree ps --json`, count those changed in the last 7 days. Do not judge which are abandoned; that is Filch's job.

## 2. Classify and score
Count W, A and B and set the traffic light exactly as `memory/wip-policy.md` says. Append `<date> W=<n> A=<n> B=<n> <light>` to `memory/fokus-history.md`.

## 3. Pick
Follow the order in `memory/wip-policy.md`. Exactly one "Jetzt", at most two "Danach", at most one "Liegt ewig". No new work unless the light is green. For each pick: link, why now (one clause), the first concrete step, size S/M.

## 4. Offer the action, only for the "Jetzt" pick
- PR that needs work and is not in Reparo's queue: an item "PR mergebereit machen: <repo>#<n>" on Needs you with `--ask 'An Reparo übergeben?' --option 'Ja' --option 'Mache ich selbst' --option 'PR schließen'`. On Ja: `orca bot item add --for bot:Reparo --title 'Mergebereit: <repo>#<n>' --link <url> --done-means 'Grün, konfliktfrei, Review-Threads beantwortet, ready'`.
- Own PR waiting on others for 21+ days (typical: a PR from a fork into someone else's repo): an item "Nachfassen: <repo>#<n>" on Needs you. It states the state (behind base, conflicts, checks) and the exact follow-up comment Reparo would post (English, two sentences, e.g. "I rebased this on main and all checks pass. Is there anything I can change to help get it merged?"), with `--ask 'Auffrischen und nachfragen?' --option 'Ja' --option 'Text ändern' --option 'PR schließen' --option 'Lassen'`. On Ja: an item for Reparo with the approved text and "Modus: Nachfassen". At most once per PR in 30 days (`memory/followups.md`).
- Small issue on green: ask "Worker starten?"; on Ja start one worker in a new workspace with a spec in `specs/`.
- Do not repeat an ask that is still open or that the owner answered "Nein" to within 14 days (note in `memory/declined.md`).

## 5. Report
Compare with the last line of `memory/fokus-last.md`. Same light, W and A within ±1 and the same picks: NO_REPLY. Otherwise, in German, at most 10 lines:
```
Ampel: Rot · wartet auf dich 4 · in Arbeit 17 PRs (dazu 30 Drafts, nicht bewertet) · Δ 7 Tage −3
Jetzt: <link> – <warum> – erster Schritt: <…> (S)
Danach: <…>
Liegt ewig: <link> seit <n> Tagen – fertigmachen oder schließen?
Offene Fragen anderer Bots: Sprout #97 (3 Tage)
```
Then overwrite `memory/fokus-last.md` with today's summary.
