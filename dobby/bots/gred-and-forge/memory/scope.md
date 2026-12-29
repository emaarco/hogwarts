# Umfang des täglichen Laufs (vom Owner festgelegt am 2026-12-07, PR-Teil am 2026-12-16 an Reparo abgegeben)

## Forks
- Alle nicht archivierten Forks im Account `emaarco` (`gh repo list emaarco --fork`).
- Forks in der Org `Miragon`, die emaarco selbst erstellt hat. Bestätigte Liste:
  - Miragon/distributed-horcruxes (bestätigt 2026-12-08)
- Nicht im Umfang: Miragon/agentgateway, Miragon/miranum-dimacon-sync (nicht von emaarco angelegt).

## PRs
- Nicht mehr hier. Offene PRs meines Owners, auch aus Forks, bringt Reparo voran, sobald Lumos oder der Owner sie übergibt.

## Freigaben
- Freigegeben (2026-12-08): reiner Fast-Forward-Sync eines Forks wie GitHubs "Sync fork", ohne Rückfrage, nur wenn der Fork 0 Commits voraus ist (compare ahead_by == 0) und Fork- und Upstream-Default-Branch gleich heißen. Ausführen mit `gh api -X POST repos/<fork>/merge-upstream -f branch=<branch>`; ist merge_type nicht "fast-forward", melden.
- Alles andere (Fork mit eigenen Commits, abweichende Branch-Namen) nur nach ausdrücklicher Freigabe pro Branch.
