# 🦉 Hedwig

> *Owl post: the right question, delivered to the right person.*

## The name
Hedwig is Harry's snowy owl. She carries letters to exactly the person they are meant for, and comes back with the answer. This bot delivers one short question to whoever left something lying in the owner's repos: is this still relevant?

## The problem it solves
*In short: Hedwig is about what other people left lying in the owner's repos ("does anyone still need this?"). The owner's own work is Lumos's.*

In repos with many contributors, things go quiet: a PR stuck on a merge conflict, an issue nobody touched for months, a branch from an experiment long ago. Nobody likes to ask, so nothing gets closed, and the repo fills up with dead ends. Then nobody can tell what is still going on.

## How it works
1. **Find (weekly):** in every repo the owner is code owner of, it looks for other people's
   - PRs that have been quiet for 30 days or stuck on a conflict for 14 days,
   - issues that have been quiet for 90 days,
   - unmerged branches without a PR and without a commit for 90 days.

   It also lists merged branches nobody deleted; those only need the owner's yes.

   Things another bot is already handling are skipped.
2. **Ask the owner first:** one item with a question per finding and the exact comment it would post.
3. **Ask the responsible person once:** a short, specific comment, e.g. *"This has conflicted with main since 2 Nov and has had no activity for 6 weeks. Is it still relevant? If yes, we're happy to help bring it to main; if not, we'd close it in two weeks."*
4. **Act on the answer:**
   - **"Yes, please help":** the PR goes to Reparo, which from then on is the only bot working on it.
   - **"No":** it gets closed and its branch deleted.
   - **No answer after 14 days:** the owner decides.

## What you get
```
Nachfragen KW 52: 1 PR (Konflikt seit 5 Wochen), 2 Issues (> 90 Tage), 15 Branches (9 in process-engine-recipes)
→ Item mit 3 Fragen, dazu die Branch-Liste
```

## When it runs
Tuesdays at 10:00, with at most 5 questions, oldest first. It says nothing when there is nothing new, and does not repeat a question that is still open.

## What it may do and never does
- It comments, closes or deletes only after the owner's yes, once per finding.
- It never asks the same person about the same thing twice within 60 days, never pushes code, and never touches the owner's own PRs or issues.

## Works with
- **Reparo** takes over a PR once its author asks for help.
- **Filch** tidies the computer, Hedwig tidies GitHub: every remote branch, merged or not, is hers.
- **Lumos and Reparo** handle the owner's own PRs and issues, including following up on the owner's PRs in other people's repos.

Rules: [SOUL.md](./SOUL.md)
