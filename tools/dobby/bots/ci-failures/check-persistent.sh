#!/bin/zsh
# Prints workflows whose last 3 completed runs all failed on >=2 different branches (Dependabot included).
# Output: PERSISTENT <repo> <workflow> fails=<n> branches=<a,b> last_green=<date|never> <url>
# Dedupe: memory/persistent-reported.txt holds "<repo>|<workflow>"; a workflow going green again is removed.
cd "${0:A:h}/memory"; touch persistent-reported.txt
repos="$(cat ~/.orca/shared/codeowner-repos.txt) $(gh repo list emaarco -L 200 --no-archived --json nameWithOwner -q '.[].nameWithOwner')"
for r in ${=repos}; do
  gh run list -R $r -L 100 --status completed --json workflowName,conclusion,headBranch,createdAt,url \
    -q "group_by(.workflowName)[]|map(select(.conclusion!=\"skipped\" and .conclusion!=\"cancelled\"))|select(length>0)|sort_by(.createdAt)|reverse|
      (.[0].workflowName) as \$w|
      ([.[]|select(.conclusion==\"success\")][0].createdAt // \"never\") as \$green|
      ([.[]|.conclusion]|index(\"success\") // length) as \$fails|
      (.[0:\$fails]|map(.headBranch)|unique) as \$br|
      if \$fails>=3 and (\$br|length)>=2 then \"PERSISTENT\t$r\t\(\$w)\t\(\$fails)\t\(\$br|join(\",\"))\t\(\$green)\t\(.[0].url)\" else \"GREEN\t$r\t\(\$w)\" end" \
    || echo "ERROR $r" >&2
done | while IFS=$'\t' read kind repo wf fails br green url; do
  key="$repo|$wf"
  if [[ $kind == GREEN ]]; then grep -vxF "$key" persistent-reported.txt > .p.tmp; mv .p.tmp persistent-reported.txt
  elif ! grep -qxF "$key" persistent-reported.txt; then
    echo "PERSISTENT $repo '$wf' fails=$fails branches=$br last_green=$green $url"; echo "$key" >> persistent-reported.txt
  fi
done
