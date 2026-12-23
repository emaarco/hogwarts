---
name: pr-queue
description: Daily pass over the pull requests handed to Reparo. Assesses each one, starts at most two workers to make them merge-ready, and closes items once merged or closed. Use for the weekday PR-Queue run or when a new item arrives.
---

# PR queue

## 1. Queue
`orca bot item list --bot Reparo --json`: one item per PR (its link). `orca bot work list` shows running workers.

## 2. Per item
- PR merged or closed: comment the result, mark the item done, remove the workspace you created (`orca worktree rm --worktree path:<ws> --delete-branch`). Next item.
- Read the state: `gh pr view <url> --json baseRefName,headRefName,headRepositoryOwner,isDraft,mergeable,mergeStateStatus,reviewDecision,statusCheckRollup,reviews,url` and the review threads (`gh api graphql` for `reviewThreads { isResolved comments { body path } }`). Compare against the real base: `gh api repos/<base-repo>/compare/<base>...<head-owner>:<head>`.
- Already ready (green, no conflicts, no open threads, not draft): put the item on Needs you with `--ask 'Mergen oder auf Review warten?'`. Do not start a worker.
- Needs work and no worker yet, with fewer than 2 running: write `specs/<repo>-<n>.txt` (PR link, the findings, the plan, the rights from SOUL.md) and run `orca orchestration worker-start --item <n> --worktree new-child --repo path:<local clone> --agent claude --spec-file specs/<repo>-<n>.txt`. Missing clone: clone under `/Users/marco/orca/<org>/` and `orca repo add --path`.
- Item in mode Nachfassen: first make the PR fresh with a worker (base, conflicts, checks), then post exactly the comment text approved on the item, once. Record the date in `memory/followups.md`. 30 more days without reaction: Needs you with `--ask 'Schließen oder liegen lassen?'`.
- Other items waiting on a reviewer for more than 14 days: suggest one short follow-up text on the item. Do not post it.

## 3. Worker results
The worker reports done, blocked, or a step that needs an extra yes (see SOUL.md). Comment on the item. Blocked or needs a yes: Needs you, with the concrete question.

## 4. Report
German, one line per item whose state changed: PR, what was done, what is still missing. Nothing changed: NO_REPLY.
