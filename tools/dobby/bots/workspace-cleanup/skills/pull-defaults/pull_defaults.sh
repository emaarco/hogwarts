#!/bin/zsh
# Fast-forward each Orca project's main folder to its remote default branch. Never merges, rebases, stashes or switches branches.
orca repo list | grep -v "(hidden)" | awk '{print $NF}' | sort -u | while read -r repo_path; do
  [[ -d "$repo_path/.git" ]] || { echo "SKIP $repo_path: not a git checkout"; continue; }
  cd "$repo_path" || continue
  if ! git fetch --prune --quiet origin 2>/dev/null; then echo "FAIL $repo_path: fetch failed"; continue; fi
  git remote set-head origin --auto >/dev/null 2>&1
  default=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##')
  [[ -z "$default" ]] && { git remote set-head origin --auto >/dev/null 2>&1; default=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##'); }
  current=$(git branch --show-current)
  behind=$(git rev-list --count "HEAD..origin/$default" 2>/dev/null)
  if [[ "$current" != "$default" ]]; then echo "SKIP $repo_path: on '$current', not '$default' (fetched only)"; continue; fi
  [[ "$behind" == "0" ]] && { echo "OK   $repo_path: up to date"; continue; }
  if [[ -n $(git status --porcelain --untracked-files=no) ]]; then echo "SKIP $repo_path: uncommitted changes, $behind behind"; continue; fi
  if git merge --ff-only --quiet "origin/$default" 2>/dev/null; then echo "PULL $repo_path: +$behind commits"; else echo "SKIP $repo_path: diverged from origin/$default"; fi
done
