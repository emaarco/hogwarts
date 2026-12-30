# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-30 Owner decided: the sonorus publish job creates its PR without --reviewer, then requests the owner only if not already a requested reviewer (target repos may lack CODEOWNERS); a failed request only logs a warning, the run stays green.
- 2026-12-28 Owner decided: in developer-trainings the cibseven and operaton decks need not have the same package.json; differing dependency versions must not turn CI red (twin-decks check, scripts/check-drift.mjs).
- 2026-12-03 Owner is code owner only directly (no team entries); the emaarco CODEOWNERS search is complete. · from: another agent
- 2026-12-08 Lesson: gh run list has no 'actor' JSON field; check-ci.sh silently failed Dec 2-8 because stderr was discarded. Never hide gh errors in checks.
- 2026-12-14 Owner approved: check-persistent.sh (run from check-ci.sh) reports workflows failing >=3 runs in a row on >=2 branches, Dependabot included; dedupe in memory/persistent-reported.txt. · from: Automation Stündlicher CI-Check; another agent
- 2026-12-23 Owner decided: watch default branches only, not open PRs; the worktree that owns a PR watches its CI. Exception: workflows red on several branches (check-persistent.sh).
- 2026-12-23 Owner decided: small fixes (CI, build, tests) go straight into a PR without asking, he reviews and merges; big ones become an issue, only after his yes.
- 2026-12-23 Repo list moved to ~/.orca/shared/codeowner-repos.txt; I refresh it daily with ~/.orca/shared/refresh-codeowner-repos.sh, other bots only read it.
