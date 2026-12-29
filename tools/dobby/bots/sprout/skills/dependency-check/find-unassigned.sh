#!/bin/bash
# Repos (non-archived, non-fork) where emaarco is in CODEOWNERS and open Dependabot/Renovate PRs
# exist that are neither assigned to nor review-requested from emaarco.
# Output: <owner/repo> <pr-count> ; skips repos listed in memory/repo-decisions.md.
cd "$(dirname "$0")/../.."
assigned=$(bash skills/dependency-check/find-prs.sh)
decided=$(grep -oE '^- [^ ]+/[^ ]+' memory/repo-decisions.md 2>/dev/null | cut -c3-)
for o in emaarco Miragon miragon-trainings; do
  for a in app/dependabot app/renovate; do
    gh search prs --owner "$o" --state open --author "$a" --limit 500 --json url --jq '.[].url'
  done
done | sort -u | grep -vxF -f <(printf '%s\n' "$assigned" | grep .) | sed -E 's#https://github.com/([^/]+/[^/]+)/pull/.*#\1#' | sort | uniq -c |
while read -r count repo; do
  printf '%s\n' "$decided" | grep -qxF "$repo" && continue
  meta=$(gh api "repos/$repo" --jq '"\(.archived) \(.fork)"' 2>/dev/null)
  [ "$meta" = "false false" ] || continue
  owners=""
  for f in .github/CODEOWNERS CODEOWNERS docs/CODEOWNERS; do
    owners=$(gh api "repos/$repo/contents/$f" --jq .content 2>/dev/null | base64 -d 2>/dev/null) && [ -n "$owners" ] && break
  done
  printf '%s\n' "$owners" | grep -qi '@emaarco' || continue
  echo "$repo $count"
done
