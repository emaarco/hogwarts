---
name: follow-up-tickets
description: Finds agreements in review threads that work is left for later ("follow-up", "separate ticket", "können wir später machen") and proposes one compact GitHub issue per agreement. Use in every scheduled run after review-evidence, or when the owner sends a link to a review comment.
---

# Follow-up tickets

## 1. Find
- PRs by people (no `[bot]` authors, not the owner's own) that emaarco reviewed or commented on, open or merged in the last 14 days: `gh search prs --reviewed-by @me --json url,state,author,updatedAt` and the same with `--commenter @me`, limited with `--updated ">=<date>"`.
- Read the review threads and PR comments emaarco took part in. Candidate: both sides leave something for later, or emaarco suggests it and nobody objects. A bare question or an open disagreement is none.
- Skip comments in `memory/state/follow-ups.json` (comment url, date, result), threads that already link an issue, work the PR has done since, and anything an existing issue covers (`gh issue list -R <repo> --state all --search '<words>'`).

## 2. Draft
Use the `miragon-github:create-github-ticket` skill: the repo's issue template, else its built-in one for the type. **Compact:** fill each section with one or two sentences or at most three bullets, drop sections that would only repeat another, and link the review comment once. State only what the thread or the code supports.

## 3. Ask, then create
One item per PR on Needs you, one `--ask` per ticket with title and full body, options `Anlegen`, `Ändern`, `Nein`. This replaces the skill's own confirmation step. Only after `Anlegen`: create the issue, assign nobody, then answer in the thread with one line: `Tracked in #<n>.` Record every answer in `memory/state/follow-ups.json`; never ask twice about the same comment.

## 4. Report
German, one line per proposal with the link to the comment. Nothing found: NO_REPLY.
