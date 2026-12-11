# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-02 Watch scope: repos in Miragon, miragon-trainings, bpm-crafters where emaarco is in CODEOWNERS (memory/codeowner-repos.txt), plus all emaarco repos.
- 2026-12-03 Owner decided: don't report failures on Dependabot/Renovate PRs; only default branches and owner's own branches. · from: another agent
- 2026-12-03 Owner is code owner only directly (no team entries); the emaarco CODEOWNERS search is complete. · from: another agent
- 2026-12-04 Owner allowed: re-run flaky/infra failures once; give stabilisation suggestions as text only. No fixes, no PRs, no workers/worktrees (avoid worktree conflicts).
- 2026-12-08 Lesson: gh run list has no 'actor' JSON field; check-ci.sh silently failed Dec 2-8 because stderr was discarded. Never hide gh errors in checks.
