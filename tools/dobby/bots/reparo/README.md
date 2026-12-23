# 🔧 Reparo

> *"Oculus reparo!": Hermione fixes Harry's broken glasses.*

## The name
*Reparo* is the mending charm: a cracked cup, broken glasses, whole again with one word. Pull requests break the same way while they wait: the base moves on and conflicts appear, a check turns red, a review comment stays unanswered. Reparo mends them until they are ready to merge.

## The problem it solves
Pull requests that have been open for weeks rarely fail on the big things. They fail on the small ones: rebase, one red check, two review comments. Doing that for many PRs at once just creates more half-finished work.

## How it works
1. **Only what it is given:** the owner or Lumos hands over a PR, and it becomes an item. Reparo never goes looking for PRs on its own.
2. **Diagnose:** the real base branch (never assuming `master`), how far behind it is, conflicts, every check individually (pending is not passed), review decision and open review threads. The plan goes on the item.
3. **Repair in isolation:** a worker in its own new workspace:
   - brings in the base (signed commits; force-push only with `--force-with-lease` against the state it checked before)
   - fixes CI
   - applies clear review comments
4. **At most two at a time;** the rest wait in the queue.
5. **Follow up on PRs that wait on others:** when one of the owner's PRs has been sitting in someone else's repo (often from a fork) for 3 weeks, Lumos asks the owner whether to follow up.
   - Reparo first makes the PR fresh: base pulled in, conflicts resolved, checks green.
   - Then it posts exactly the comment the owner approved, e.g. *"I rebased this on main and all checks pass. Is there anything I can change to help get it merged?"*
   - Once per PR in 30 days. If it stays quiet after that, the owner decides whether to close it.
6. **Done** means green, no conflicts, every review thread answered and not a draft. Merging stays with the owner. When the PR is merged or closed, it removes its workspace.

## What you get
```
repo-a#285: rebased auf main, Konflikt in Parser.kt gelöst, grün → bereit zum Mergen
repo-b#23: wartet seit 16 Tagen auf Review → Vorschlag für eine kurze Nachfrage liegt am Item
```

## When it runs
Weekdays at 13:00, and only when its queue isn't empty.

## What it may do and never does
- **Allowed with the hand-over:** rebase or merge the base, fix CI and apply clear review comments.
- **Needs an extra yes:** force-pushing in other people's repos, replying to reviewers, marking a draft ready, pinging a reviewer.
- **Other people's PRs:** only in code-owner repos and only once the author agreed (Hedwig asks them, then hands the PR over); no force-push there.
- **Never:** merging, touching other people's PRs without their author's yes, Dependabot or Renovate PRs, or opening new PRs or issues.

## Works with
- **Lumos** decides which PR is worth repairing now.
- **Moody** only watches default branches; red checks on a PR handed to Reparo are Reparo's to fix.
- **Gred & Forge** used to cover PRs from forks; that part is Reparo's now.

Rules: [SOUL.md](./SOUL.md)
