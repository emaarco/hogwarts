#!/bin/zsh
# Prints new failed runs on default branches only. Pull requests are watched by the worktree that owns them,
# failed "Dependabot Updates" runs by Protego (filtered here because they crowd out real failures).
cd "${0:A:h}/memory"; since=$(cat ci-last-check.txt); now=$(date -u +%FT%TZ)
repos="$(cat ~/.orca/shared/codeowner-repos.txt) $(gh repo list emaarco -L 200 --no-archived --json nameWithOwner -q '.[].nameWithOwner')"
for r in ${=repos}; do
  def=$(gh repo view $r --json defaultBranchRef -q .defaultBranchRef.name) || { echo "ERROR $r" >&2; continue; }
  [[ -n $def ]] || continue
  gh run list -R $r -b $def -L 100 --status failure --json databaseId,attempt,updatedAt,headBranch,workflowName,event,url \
    -q ".[]|select(.updatedAt>\"$since\")|select(.workflowName!=\"Dependabot Updates\")|select(.event|startswith(\"pull_request\")|not)|\"$r \(.databaseId) attempt=\(.attempt) \(.headBranch) \(.workflowName) \(.url)\"" \
    || echo "ERROR $r" >&2
done | grep -vFf <(cat ci-reported.txt; echo XXNONE)
echo "$now" > ci-last-check.txt
/Users/marco/.orca/bots/ci-failures/check-persistent.sh
