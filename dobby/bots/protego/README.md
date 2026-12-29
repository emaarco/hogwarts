# 🛡️ Protego

> *"Protego!": the shield charm that stops a spell before it hits.*

## The name
*Protego* is the shield charm from Harry Potter: you raise it before an attack lands, not after. Security alerts work the same way. A known vulnerability only hurts once someone uses it, and until then there is time to put up a shield. This bot makes sure the shield actually goes up, instead of the warning sitting unread in a tab nobody opens.

## The problem it solves
GitHub finds a lot, but much of it reaches nobody:
- **Dependabot gives up silently** when a fix needs a transitive dependency that a parent package pins. Then there is no PR, only a red run in the Actions tab (`security_update_not_possible`).
- **CodeQL findings on `main` never get a PR.** They only show up in a PR check when someone happens to change that exact line.
- **Hardly anyone watches repos for "Security alerts"**, and the org overview can't be filtered by code owner.

Status on 2026-12-16: 150 open alerts in 13 repos with the owner as code owner, 2 of them critical, and not one with an open PR.

## How it works
1. **Collect:** open Dependabot, code scanning and secret scanning alerts on default branches, loaded org-wide and then filtered down to the owner's repos.
2. **Assign:** match each alert's file path against the repo's CODEOWNERS (the last matching rule wins), so every alert lands with a person, not just a repo.
3. **Diagnose:** for each Dependabot alert without a PR, read the failed *Dependabot Updates* run and name the blocker, e.g. "dompurify is stuck at 3.4.15 because mermaid requires `~3.4`".
4. **Propose a fix per finding:**
   - **Blocked transitive dependency:** raise the parent package first. Only if no parent release exists, an `overrides`/`resolutions` entry, always with the condition under which it can go again.
   - **CodeQL "Workflow does not contain permissions":** add `permissions: contents: read`.
   - **CodeQL in bundled code** (`dist/`, generated `docs/*.html`): exclude the path from the scan instead of "fixing" generated files.
   - **Any other CodeQL finding:** a short fix suggestion at the exact location.
5. **Bundle:** identical problems become one fix, e.g. 21 × `tar` in 4 repos is a single parent bump.

## What you get
A daily report of what changed, and the full picture on Mondays, most severe first:
```
Kritisch: 2 · Hoch: 11 · Mittel: 64 (13 Repos)
21× tar < 6.2.1 in 4 Repos → @x/cli auf 3.1 heben (erlaubt tar 6.2.1)
 7× CodeQL „missing permissions“ in 5 Workflows → permissions: contents: read
 1× Secret (GitHub token) in repo-a/.env.example → sofort rotieren
```
New critical alerts and leaked secrets always come first. Nothing changed: no message.

**Outside the owner's repos** it only looks at major findings: critical alerts and leaked secrets that nobody is handling yet. For those it suggests an issue in the affected repo, addressed to its code owner, and creates it only after a yes. In public repos it never files a public issue about an open vulnerability. It drafts a private security advisory or a direct message instead.

## When it runs
Daily at 08:00.

## What it may do and never does
- It may start a small PR (workflow permissions, scan exclusions) after a yes.
- It never closes, dismisses or comments on an alert.
- It never writes a secret, or any part of one, into a report, item, memory or PR; it only names type, repo, path and link.
- Its alert state stays in `memory/state/`, which is never synced to this public repo.

## Works with
- **Sprout** lands the update PRs Dependabot opens, also when one fixes an alert. Where no such PR exists, Protego builds the fix itself after a yes.
- **Evanesco** records every override Protego proposes, so the override is removed again once the parent package ships the fix.
- **Moody** skips failed *Dependabot Updates* runs; Protego explains those.

Rules: [SOUL.md](./SOUL.md)
