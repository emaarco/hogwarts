---
name: dependency-check
description: Daily check of open Dependabot/Renovate PRs in emaarco, Miragon and miragon-trainings where the owner is assignee or requested reviewer; starts one worker per repo to fix and merge them per memory/merge-policy.md.
---

# Dependency check

## 1. Find PRs
For org in `emaarco Miragon miragon-trainings`, author in `app/dependabot app/renovate`, filter in `--assignee @me` / `--review-requested @me`:
`gh search prs --owner <org> --state open <filter> --author <author> --limit 200 --json url`
One `--author` per query (two return nothing). Dedupe. Drop archived repos entirely (`gh api repos/<o>/<r> --jq .archived`): never list, report or ask about them.

## 1b. Unassigned PRs in code-owner repos
`bash skills/dependency-check/find-unassigned.sh` lists repos where @emaarco is in CODEOWNERS and open dependency PRs aren't assigned/review-requested to him (skips repos in `memory/repo-decisions.md`). Don't work these PRs. PRs that already have other requested reviewers are not ours: skip them, don't ask. Per new repo, ask the owner on one item (needs-you, one `--ask` per repo): assign this time / dependabot.yml PR (`assignees: [emaarco]`) / always ignore. Record lasting answers in `memory/repo-decisions.md`. Check live before asking; don't re-ask repos already on an open item.

## 2. Pick repos that need work
Every open PR that isn't merged needs work: red check, conflict, BEHIND, green without automerge, or automerge stuck.
Skip a repo only if it already has an open item AND a running worker. Before starting, check `orca bot work list`: no second worker on a repo that has an active agent (even one Orca marked lost).

## 3. One item + one worker per repo
- Local clone: `orca repo list`; if missing, clone under `/Users/marco/orca/<org>/` and `orca repo add --path`.
- Write the spec to `specs/<repo>.txt`: the PR URLs, then the handling below, then `memory/merge-policy.md`.
- `orca bot item add --title "Dependency PRs in <org>/<repo> (<n>)" --done-means "All <n> merged, or held with a reason"`
- `orca orchestration worker-start --item <n> --worktree new-child --repo path:<clone> --agent claude --spec-file specs/<repo>.txt`

Worker handling per PR: red CI or conflict → `/felix-felicis:dependency-update-shepherd` (if not invocable, apply its approach by hand); BEHIND → `@dependabot rebase`, and if Dependabot doesn't act within ~10 min, rebase yourself with a signed commit; automerge stuck → find out why (often required code-owner review: approve as owner when green). Overlapping group bumps: merge in an order that avoids conflicts and rebase the rest after each merge. Then the merge policy.

## 4. Worker results
- Case (a): comment on item, done.
- Case (b): follow-up proposal on the item as needs-you; create the issue only on owner's yes.
- Case (c): needs-you with the reason.
- When an item is done: remove its workspaces (`orca worktree rm --worktree path:<ws> --delete-branch`).

## 5. Report
Short summary in chat (repos, PR count, what needs the owner). Nothing to do → NO_REPLY.

## Shell pitfalls (zsh)
`set -- $x` doesn't split words; use functions with explicit args. Never name a local `path` (clobbers PATH).

