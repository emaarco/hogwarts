# 🧹 Filch

> *"Students out of bed! Corridors covered in mud!"*

## The name
Argus Filch is the caretaker of Hogwarts: he knows every corridor, every mess and who left it. With dozens of Orca workspaces and project folders, someone needs to do that job locally. Filch keeps checkouts current and finds what is left lying around. (Its earlier name was *Kehrwoche*, the Swabian cleaning rota.)

## The problem it solves
- **Stale checkouts:** project folders fall behind their default branch, and the next workspace starts from outdated code.
- **Leftover workspaces:** finished and abandoned workspaces pile up (110 at the last count). Nobody remembers which ones still hold unpushed work.
- **Full disk:** build and package caches grow quietly.

## How it works
1. **Every morning: update.** Every project's main folder is fast-forwarded to its remote default branch. A clean folder on a feature branch is switched back first, unless an agent is working in it. Uncommitted changes or diverged history are left alone and reported. Folders that can't fetch (usually no VPN) are retried quietly during the day; it only asks after about 7 failed days in a row.
2. **Every Monday: check the disk.** Free space and rebuildable caches, each with the exact command that would clear it.
3. **Every Friday: list the mess.**
   - **Done:** a workspace whose PR was merged or closed.
   - **Abandoned:** no change for two weeks and no open PR.
   - **Holdings:** for each one, what it still holds: uncommitted files, unpushed commits, a running agent.
4. **Remove only what you pick.**

## What you get
```
Fertig (PR gemergt): 6 · Verwaist: 3 (davon 1 mit 2 ungepushten Commits!)
```

## When it runs
Daily at 07:00, retries at 10, 13, 16 and 19 h on weekdays, disk report on Mondays at 09:00, weekly list on Fridays at 16:00.

## What it may do and never does
- It may fast-forward project folders and switch clean ones back to their default branch. It never merges, rebases, stashes or discards changes.
- It never removes a workspace with unpushed or uncommitted work unless you name it and say so.
- It never changes anything on GitHub. Remote branches belong to Hedwig.

## Works with
- **Lumos** reads how many workspaces are active as part of the workload; deciding what is abandoned stays with Filch.
- **Every bot that starts workers** removes its own workspaces; Filch only lists what they left behind.

Rules: [SOUL.md](./SOUL.md)
