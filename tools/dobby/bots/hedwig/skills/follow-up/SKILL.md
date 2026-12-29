---
name: follow-up
description: Weekly sweep of the repos where the owner is code owner for other people's stale pull requests, issues and branches. Asks the responsible person once whether the work is still relevant, then continues, closes or deletes it on their answer. Use for the weekly Nachfragen run.
---

# Repo landscape

Scope: repos in `~/.orca/shared/codeowner-repos.txt`. PRs and issues only when they are **not** the owner's: the owner's own PRs belong to Lumos and Reparo, Dependabot and Renovate PRs to Sprout.

## 1. Find stale things
- **PRs:** open, author not emaarco or a bot, no activity for 30 days. Also any PR with a merge conflict (`mergeable == CONFLICTING`) older than 14 days.
  Skip a PR while a review is requested from emaarco: then the owner is the one holding it up, not the author.
- **Issues:** open, neither authored by nor assigned to emaarco, no activity for 90 days.
  Skip issues synced from the Camunda 7 adapter repo (title `[c7#<n>]`, label `Source: c7`) while the original in `bpm-crafters/process-engine-adapters-camunda-7` is open. Once it is closed as completed, tell the owner that the change can now be ported; if it was closed as not planned, ask whether to close the copy.
- **Branches:** no open PR, not the default branch, not `pr-assets*`, last commit older than 90 days, and not merged.
- **Merged branches:** run the `merged-branches` skill. Delete every `merged-pr` verdict without asking (owner's standing yes, 2026-12-23), after the re-check in that skill. Keep all other verdicts. Report the count per repo.
- **One object, one writer:** skip anything another bot has an open item for (`orca bot item list --bot <name> --link <url>` for every bot in `orca bot list`).
- Skip anything asked about in the last 60 days (`memory/state/landscape-asked.json`), labelled `keep`/`pinned`, with a question to the owner still open, or answered `Lassen` by the owner in the last 60 days (`memory/state/landscape-kept.json`).

## 2. Ask the owner first
One item "Nachfragen KW <n>" on Needs you, one `--ask` per thing (at most 5, which is also the limit Orca allows per item; the rest wait for next week). Order: pull requests, then issues, then branches; oldest first within each, with the exact comment text and the options `Nachfragen`, `Direkt schließen`, `Lassen`. Record every `Lassen` with its date in `memory/state/landscape-kept.json`.

## 3. Ask the responsible person (only after `Nachfragen`)
- **For a PR or issue:** one comment on it, in English, at most three sentences: what is still open (conflict with main since <date>, last activity <date>, what is missing), then "Is this still relevant? If yes, we can help bring it to main; if not, we would close it in two weeks." Mention the author or assignee.
- **For a branch:** comment on its last merged or closed PR if there is one; otherwise list it in the item for the owner to ask in person.
- Record the date in `memory/state/landscape-asked.json`.

## 4. After the answer, or 14 days without one
- **"Still relevant, please help":** create an item for Reparo with `--link <pr>` and the note "author agreed on <date>", then close my own item. From then on Reparo is the only bot that writes on that PR.
- **"Not relevant":** close it with a one-line comment, and delete the branch (re-check that its tip has not changed).
- **No answer after 14 days:** ask the owner on the item whether to close.

Close or delete only after the owner's yes on the item. Only exception: merged branches (step 1).

## 5. Report
German, counts per kind and the item link. Nothing new to ask: NO_REPLY. Colleagues' handles go only into `memory/state/`, never into `MEMORY.md` or `memory/*.md`.
