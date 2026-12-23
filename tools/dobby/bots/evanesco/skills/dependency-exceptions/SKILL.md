---
name: dependency-exceptions
description: Monthly full review of dependency exceptions (overrides, forced versions, excludes, ignored updates, suppressed advisories) in watched repos; one worker per repo removes or tightens stale ones via PR and keeps the status table in memory/exceptions/<org>-<repo>.md.
---

# Dependency exceptions review

Owner-approved 2026-12-10. Monthly full scan (1st of the month); the daily exit-condition check lives in the skill `exception-exits`.

## 1. Repos in scope
Orca projects (`orca repo list`) whose `git -C <path> remote get-url origin` points at `emaarco/`, `Miragon/` or `miragon-trainings/`. Drop archived repos (`gh api repos/<o>/<r> --jq .archived`). Skip paths under /private/tmp. One entry per GitHub repo. Keep only repos where the owner is code owner: `@emaarco` in CODEOWNERS (`.github/`, root or `docs/`), or an `emaarco/` repo that is not a fork (`gh api repos/<r> --jq .fork`); a fork only if its parent is also emaarco/Miragon/miragon-trainings. Owner decision 2026-12-10.

## 2. Quick filter (no worker for empty repos)
For each repo, `git -C <path> fetch -q origin` and grep `origin/HEAD` (`git grep -l -E '<pattern>' origin/HEAD -- . ':!**/node_modules/**' ':!**/build/**' ':!**/target/**' ':!**/.gradle/**'`) with:
`"resolutions"|"overrides"|pnpm\.overrides|packageExtensions|patchedDependencies|patch:|resolutionStrategy|useVersion|dependencySubstitution|strictly|because\(|exclude[ (]|enforcedPlatform|<exclusions>|bannedDependencies|^replace |^exclude |\[patch|override-dependencies|constraints|npmAuditIgnoreAdvisories|ignoreDeps|allowedVersions|enabled: *false|"enabled": *false|^ *ignore:|[0-9]!!"|version\.set\(|[tT]oolVersion|pitestVersion|(#|//) *(pin(ned)?|hold|held|keep at|do not (update|upgrade)|stay on)\b`
plus files `.snyk`, `.trivyignore`, `osv-scanner.toml`, `*suppress*.xml`, `audit-ci.json*`. Also dismissed Dependabot alerts: `gh api 'repos/<o>/<r>/dependabot/alerts?state=dismissed' --jq length` (ignore errors). Repos with no hit: list as "none" in the report, no worker.

Also check per repo: directories with a manifest that no `directory`/`directories` entry in `.github/dependabot.yml` covers count as a coverage gap.

## 3. One item + one worker per repo with hits
Skip a repo that already has an open exceptions item with a live worker. Run at most 5 workers at once; when one reports, start the next queued repo (queue in `specs/exceptions-queue.txt`, one repo per line).
- `orca bot item add --title 'Dependency exceptions in <org>/<repo>' --done-means 'Every exception removed/tightened via PR, or recorded as keep/unclear in my notes'`
- spec: `specs/exceptions-<repo>.txt` = `Repository: <org>/<repo>` + the grep hits + `skills/dependency-exceptions/worker-spec.md` + the previous table from `memory/exceptions/<org>-<repo>.md` if it exists
- `orca orchestration worker-start --item <n> --worktree new-child --repo path:<clone> --agent claude --spec-file specs/exceptions-<repo>.txt`

## 4. Worker results
Write the worker's table to `memory/exceptions/<org>-<repo>.md` (overwrite). Comment the result on the item (PR links, keep/unclear counts). PRs are never merged by us: set the item Waiting on owner review only if PRs are open, else done. Remove the workspace when done.

## 5. Report
One short chat summary, removals first (tightened pins are not a success): repos checked, PRs opened, unclear ones that need the owner. No GitHub issues. Nothing found → NO_REPLY.
