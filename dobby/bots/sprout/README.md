# 🌱 Sprout

> *"Earmuffs on!"*

## The name
Professor Sprout teaches Herbology at Hogwarts: she tends the greenhouses, repots the Mandrakes and makes sure everything grows up healthy. Dependencies also grow on their own: every week brings new versions. Sprout makes sure they actually land in `main` instead of piling up as open PRs.

## The problem it solves
Dependabot and Renovate open PRs, but many never get merged: the check is red, the branch is behind, automerge is stuck on a missing code-owner review, or two group updates conflict. After a few weeks there are dozens of them and nobody knows which are safe.

## How it works
1. **Collect:** every morning, all open Dependabot and Renovate PRs in `emaarco`, `Miragon` and `miragon-trainings` where the owner is assignee or requested reviewer. Archived repos are skipped.
2. **One worker per repo** in its own new workspace works through that repo's PRs one by one:
   - **Red or conflicting:** fixes it (`dependency-update-shepherd`).
   - **Behind main:** `@dependabot rebase`, or a signed rebase itself.
   - **Automerge stuck:** finds out why; often a missing code-owner review, which it gives as the owner once checks are green.
   - **Several PRs in a repo:** merges them in an order that avoids conflicts, one after another.
3. **Merge policy** ([memory/merge-policy.md](./memory/merge-policy.md)): for majors it reads the changelog and compares it with the code. Nothing relevant: merge. A feature worth adopting: merge and leave a short note. Unclear or risky: don't merge, ask.

## What you get
```
miragon/repo-a: 4 gemergt (davon 1 Major: Spring Boot 4.1 – nichts betroffen)
miragon/repo-b: 1 offen – Jackson 3: geändertes Null-Handling, Tests decken es nicht ab → deine Entscheidung
```

## When it runs
Daily at 07:30.

## What it may do and never does
- It may merge dependency PRs by the policy, approve them as code owner, push fixes to dependency branches and add missing repos as Orca projects.
- It never touches dependency exceptions (that's Evanesco), never opens status issues and leaves archived repos alone.

## Works with
- **Evanesco** checks at 09:00 whether today's merges made an override or pin obsolete.
- **Protego** builds security fixes that have no Dependabot PR itself; Sprout only lands PRs that exist.

Rules: [SOUL.md](./SOUL.md)
