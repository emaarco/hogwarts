clone_tool() {
  git clone -q "${1:-$REMOTE}" "$CLONE"
}

init() {
  "$ACCIO_BREW" init </dev/null
}

init_with_answers() {
  "$ACCIO_BREW" init < "$SANDBOX/answers"
}

dump() {
  "$ACCIO_BREW" dump "$@"
}

graph() {
  "$TOOL_ROOT/bin/accio-brew" graph
}

propose() {
  "$ACCIO_BREW" propose
}

given_initialised_host() {
  [ -d "$REMOTE" ] || create_remote "$REMOTE"
  clone_tool
  assert_exit 0 init
}

host_folder() {
  printf '%s' "${2:-$CLONE}/$TOOL_PATH_IN_REPO/brewfiles/hosts/$1"
}

host_file() {
  cat "$(host_folder "$@")/Brewfile"
}

graph_file() {
  cat "$(host_folder "$@")/brew-graph.md"
}

config_value() {
  (source "$CONFIG" && eval "printf '%s' \"\$$1\"")
}

brew_calls() {
  cat "$HOME/brew.calls"
}

given_platform_clis_are_installed() {
  export PATH=$TOOL_ROOT/tests/fakes/optional:$PATH
}

given_initialised_host_on() {
  create_remote "$REMOTE"
  map_url_to "https://$1/acme/brewfiles.git" "$REMOTE"
  given_platform_clis_are_installed
  clone_tool "https://$1/acme/brewfiles.git"
  assert_exit 0 init
}

gh_calls() {
  cat "$HOME/gh.calls"
}
