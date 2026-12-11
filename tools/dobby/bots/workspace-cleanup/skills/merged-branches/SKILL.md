---
name: merged-branches
description: Find remote GitHub branches whose merged PR still points at the branch tip, in the repos where the owner is code owner. Read-only scan.
---
# Merged branches

Run: `python3 -I skills/merged-branches/merged_branches.py /Users/marco/.orca/bots/ci-failures/memory/codeowner-repos.txt > <scratch>/branches.jsonl`

Verdicts: `merged-pr` = safe to delete (tip equals merged PR head). Keep `pushed-after-merge` (commits not in main), `error` on `pr-assets*` branches (hold PR-body screenshots), and `contained` branches of other people.

Delete only after the owner approves; before each delete, re-check tip == PR head, then `gh api -X DELETE repos/<repo>/git/refs/heads/<url-encoded branch>`.
