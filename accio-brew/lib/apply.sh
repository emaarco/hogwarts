fetch_target_brewfile() {
  local target_branch
  git_in_clone fetch -q origin || fail "cannot reach $REPO_URL"
  target_branch=$(default_branch) || fail "cannot determine the default branch of $REPO_URL"
  git_in_clone show "$target_branch:$BREWFILE" > "$1" 2>/dev/null || fail "target Brewfile not found on remote"
}

keep_excluded_packages_in() {
  local target=$1 excluded
  excluded=$(excluded_packages) || fail "cannot read the installed packages from brew"
  [ -z "$excluded" ] || printf '%s\n' "$excluded" >> "$target"
}

install_target() {
  local target=$1 cleanup=$2
  install_brewfile "$target" || return
  [ "$cleanup" = --cleanup ] || return 0
  keep_excluded_packages_in "$target"
  uninstall_everything_missing_in "$target"
}

command_apply() {
  local cleanup=${1:-} target install_status
  case $cleanup in
    ''|--cleanup) ;;
    *) fail "unknown option: $cleanup" ;;
  esac
  load_remote
  target=$(mktemp)
  fetch_target_brewfile "$target"
  install_target "$target" "$cleanup"
  install_status=$?
  rm -f "$target"
  return $install_status
}
