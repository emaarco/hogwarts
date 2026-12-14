TOOL_PATH_IN_REPO=tools/accio-brew

target_checkout() {
  printf '%s' "$SANDBOX/target-$(basename "$1")"
}

commit_to_remote() {
  local remote=$1 message=$2 checkout
  checkout=$(target_checkout "$remote")
  git -C "$checkout" add -A
  git -C "$checkout" commit -q -m "$message"
  git -C "$checkout" push -q "$remote" main
}

refresh_checkout() {
  git -C "$(target_checkout "$1")" pull -q "$1" main
}

create_remote_with_target() {
  local remote=$1 tool
  tool=$(target_checkout "$remote")/$TOOL_PATH_IN_REPO
  git init -q --bare -b main "$remote"
  git init -q -b main "$(target_checkout "$remote")"
  mkdir -p "$tool/brewfiles"
  cp -R "$TOOL_ROOT/bin" "$TOOL_ROOT/lib" "$tool/"
  printf '%s' "$2" > "$tool/brewfiles/Brewfile"
  commit_to_remote "$remote" "chore: add tool"
}

create_remote() {
  create_remote_with_target "$1" 'brew "target"
'
}

publish_target() {
  refresh_checkout "$1"
  printf 'brew "%s"\n' "$2" > "$(target_checkout "$1")/$TOOL_PATH_IN_REPO/brewfiles/Brewfile"
  commit_to_remote "$1" "chore: set target to $2"
}

publish_host_folder() {
  local host_dir
  host_dir=$(target_checkout "$REMOTE")/$TOOL_PATH_IN_REPO/brewfiles/hosts/$1
  refresh_checkout "$REMOTE"
  mkdir -p "$host_dir"
  echo 'brew "git"' > "$host_dir/Brewfile"
  commit_to_remote "$REMOTE" "chore: record packages of $1"
}

map_url_to() {
  git config --global "url.$2.insteadOf" "$1"
}

unplug_remote() {
  mv "$REMOTE" "$SANDBOX/unplugged.git"
}

remote_file() {
  git -C "$REMOTE" show "$1:$TOOL_PATH_IN_REPO/brewfiles/Brewfile"
}

remote_commit_count() {
  git -C "$REMOTE" rev-list --count "$1"
}

remote_has_branch() {
  git -C "$REMOTE" rev-parse -q --verify "refs/heads/$1" >/dev/null
}

remote_commit() {
  git -C "$REMOTE" rev-parse "$1"
}
