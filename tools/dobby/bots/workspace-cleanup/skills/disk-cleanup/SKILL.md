---
name: disk-cleanup
description: Weekly disk report of the owner's Mac. Measures free space and rebuildable caches and proposes one command per cache. Deletes nothing; the owner picks.
---

Run `skills/disk-cleanup/disk_cleanup.sh` from the bot home. It deletes nothing. Lines:
- FREE: free and total GB on the data volume.
- PROPOSE `<size> <what> :: <command>`: a rebuildable cache and the exact command that would clear it.
- PODMAN: `podman system df` rows, for the size behind the podman proposal.
- INFO `<size> <path>`: large but not proposed (models, simulators, browsers); show, never clear.

Report in German: free space, then the PROPOSE lines sorted by size, each with its command in a code block, then INFO lines.
Run a command only after the owner names it, exactly as proposed, and then report the new free space. Never delete anything that has no PROPOSE line.
