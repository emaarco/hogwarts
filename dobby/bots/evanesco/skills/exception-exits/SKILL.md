---
name: exception-exits
description: Daily check of the recorded exit conditions of dependency exceptions. Runs after Sprout's merges, so it also catches exceptions that today's updates made obsolete. Starts a removal worker only where a condition is met.
---

# Exception exits

No worker for the check itself.

1. For each `memory/exceptions/<org>-<repo>.md`, read every row that is Keep, Tighten or Unclear and has an exit condition. Skip rows whose PR is still open. Also read open items from other bots asking to register a new exception (Protego): add the row with its reason and exit condition, then close the item.
2. Check each condition yourself: against the current `origin/HEAD` of the repo (`git -C <clone> fetch -q && git -C <clone> show origin/HEAD:<lockfile or build file>`, which also covers updates Sprout merged today), the registries (`npm view <pkg> dependencies peerDependencies version`, Maven Central metadata, Gradle plugin portal), and advisories (`gh api graphql` securityVulnerabilities).
3. Only where a condition is now met: one item and one worker for that repo, with `skills/dependency-exceptions/worker-spec.md` plus the met rows. Goal: remove via PR, never merge. `orca orchestration worker-start --item <n> --worktree new-child --repo path:<clone> --agent claude --spec-file specs/exits-<repo>.txt`
4. Worker results: update the row in the register (PR link, outcome), comment on the item, remove the workspace when done.
5. Report in German: met conditions and the PRs opened. Nothing met: NO_REPLY.
