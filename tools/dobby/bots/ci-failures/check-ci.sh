#!/bin/zsh
cd "${0:A:h}/memory"; since=$(cat ci-last-check.txt); now=$(date -u +%FT%TZ); me=emaarco
repos="$(cat codeowner-repos.txt) $(gh repo list emaarco -L 200 --no-archived --json nameWithOwner -q '.[].nameWithOwner')"
for r in ${=repos}; do def=$(gh repo view $r --json defaultBranchRef -q .defaultBranchRef.name 2>/dev/null)
gh run list -R $r -L 30 --status failure --json databaseId,attempt,updatedAt,headBranch,workflowName,url -q ".[]|select(.updatedAt>\"$since\")|select(.headBranch==\"$def\" or (.headBranch|startswith(\"$me/\")))|\"$r \(.databaseId) attempt=\(.attempt) \(.headBranch) \(.workflowName) \(.url)\"" || echo "ERROR $r" >&2; done | grep -vFf <(cat ci-reported.txt; echo XXNONE)
echo "$now" > ci-last-check.txt
/Users/marco/.orca/bots/ci-failures/check-persistent.sh
