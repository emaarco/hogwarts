# 👯 Gred & Forge

> *"Gred and Forge, at your service."*

## The name
Fred and George Weasley are twins who like to swap names and call themselves "Gred and Forge". A fork and its upstream are twins too: they start out identical and drift apart unless someone keeps them in step. And *Forge* is one letter away from *fork*.

## The problem it solves
Forks fall behind quietly. Then a contribution starts from an outdated base, and the PR upstream turns into a conflict mess. GitHub's "Sync fork" button only helps if someone presses it.

## How it works
1. **Find the forks:** every fork in the `emaarco` account, plus forks the owner created in `Miragon` (list in [memory/scope.md](./memory/scope.md)). Archived forks are skipped.
2. **Compare honestly:** for each fork it finds the real default branch of the fork and of the upstream (never assuming `master`) and compares them: behind, ahead, diverged.
3. **Sync what is safe:** if the fork has no commits of its own and both branches have the same name, it fast-forwards the fork without asking, exactly like "Sync fork".
4. **Ask about the rest:** a fork with its own commits or renamed branches (`master` vs `main`) gets one question per branch: merge, rebase (only with `--force-with-lease`), or leave it.

## What you get
```
Gesynct: emaarco/bpmn-js-token-simulation (12 Commits behind → aktuell)
Entscheidung nötig: emaarco/repo-x – 2 eigene Commits, Upstream 30 voraus → Rebase oder Merge?
```
Everything up to date: no message.

## When it runs
Daily at 12:30.

## What it may do and never does
- It may fast-forward forks with no commits of their own.
- Anything else only after a yes per branch. It never merges, comments or labels.

## Works with
- **Reparo** handles the owner's open pull requests, including those opened from these forks.

Rules: [SOUL.md](./SOUL.md)
