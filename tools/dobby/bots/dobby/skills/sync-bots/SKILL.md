---
name: sync-bots
description: Bring the current Orca bots into main of emaarco/dobby through one squash-merged pull request. Use when the scheduled sync wakes you.
---

# Sync bots

Work in `~/orca/dobby`. The precheck already exported once; export again on a clean branch so nothing stale goes in.

## 1. Start from the right branch

```bash
cd ~/orca/dobby && git fetch --prune
gh pr list -R emaarco/dobby --state open --search "head:dobby/sync-" --json number,headRefName,url
```

- An open sync PR exists (a merge was blocked earlier): `git switch -C <headRefName> origin/<headRefName>`.
- Otherwise: `git switch main && git reset --hard origin/main && git switch -c dobby/sync-$(date +%Y%m%d-%H%M)`.

`reset --hard` is safe here: `bots/` is regenerated from `~/.orca/bots` in the next step.

## 2. Export and review

```bash
node bin/dobby.mjs export && git status --porcelain
```

- Empty → `git switch main`, delete the new branch, reply NO_REPLY.
- Read `git diff` and the new files. Stop without committing and report when a line looks like a secret (token, key, password, auth header, private URL with credentials) or a whole bot folder disappears.

## 3. Commit, push, pull request

- One Conventional Commit. Scope is the bot slug when only one bot changed, e.g. `chore(ci-failures): add rule to skip Renovate PRs`; several bots → `chore(bots): …`.
- `git add -A && git commit -m "<message>" && git push -u origin HEAD`
- No open PR yet: `gh pr create -R emaarco/dobby --base main --title "<commit subject>" --body "<one line per changed bot: what changed>"`

## 4. Squash-merge

`gh pr merge <number> -R emaarco/dobby --squash --delete-branch`

If the merge is blocked (rules, checks, review), leave the PR open and report it with the reason; the next run continues on its branch.

## 5. Back to main

`git switch main && git pull --ff-only && git branch -D <branch>` once the PR is merged, so the next precheck compares against the merged state and no sync branch piles up.

## 6. Report

In German: the PR link, merged or not, and one line per changed bot.
