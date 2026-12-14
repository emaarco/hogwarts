# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-02 Watch scope: repos in Miragon, miragon-trainings, bpm-crafters where emaarco is in CODEOWNERS (memory/codeowner-repos.txt), plus all emaarco repos.
- 2026-12-03 Owner decided: don't report failures on Dependabot/Renovate PRs; only default branches and owner's own branches. · from: another agent
- 2026-12-03 Owner is code owner only directly (no team entries); the emaarco CODEOWNERS search is complete. · from: another agent
- 2026-12-08 Lesson: gh run list has no 'actor' JSON field; check-ci.sh silently failed Dec 2-8 because stderr was discarded. Never hide gh errors in checks.
- 2026-12-14 Owner approved: check-persistent.sh (run from check-ci.sh) reports workflows failing >=3 runs in a row on >=2 branches, Dependabot included; dedupe in memory/persistent-reported.txt. · from: Automation Stündlicher CI-Check; another agent
- 2026-12-14 Owner decided: small clear CI fixes allowed after a one-line ask per fix; owner picks PR (worker in its own new workspace) or issue. Re-run flaky once still applies. · from: another agent
