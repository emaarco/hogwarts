# Umfang des täglichen Laufs (vom Owner festgelegt am 2026-12-07)

## Forks
- Alle nicht archivierten Forks im Account `emaarco` (`gh repo list emaarco --fork`).
- Forks in der Org `Miragon`, die emaarco selbst erstellt hat. Bestätigte Liste:
  - Miragon/distributed-horcruxes (bestätigt 2026-12-08)
- Nicht im Umfang: Miragon/agentgateway, Miragon/miranum-dimacon-sync (nicht von emaarco angelegt).

## PRs
- Offene PRs von emaarco, deren Head-Branch in einem dieser Forks liegt (Head-Owner `emaarco` oder ein bestätigter Miragon-Fork), gegen ihren echten Base-Branch.
- Nicht: PRs innerhalb von Miragon-Repos von einem Branch im selben Repo.

## Freigaben
- Freigegeben (2026-12-08): reiner Fast-Forward-Sync eines Forks wie GitHubs "Sync fork", ohne Rückfrage – nur wenn der Fork 0 Commits voraus ist (compare ahead_by == 0) und Fork- und Upstream-Default-Branch gleich heißen. Ausführen mit `gh api -X POST repos/<fork>/merge-upstream -f branch=<branch>`; ist merge_type nicht "fast-forward", melden.
- Alles andere (Fork mit eigenen Commits, abweichende Branch-Namen, PR-Branches rebasen/pushen) nur nach ausdrücklicher Freigabe pro Branch.
