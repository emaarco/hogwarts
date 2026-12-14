CONFIG_FILE=$HOME/.config/accio-brew/config
CLONE=$(git -C "$TOOL_ROOT" rev-parse --show-toplevel 2>/dev/null || printf '%s' "$TOOL_ROOT")
TOOL_PATH=$(git -C "$TOOL_ROOT" rev-parse --show-prefix 2>/dev/null)
BREWFILES_DIR=${TOOL_PATH}brewfiles
BREWFILE=$BREWFILES_DIR/Brewfile

set_host_paths() {
  HOST_DIR=$BREWFILES_DIR/hosts/$HOST_ID
}

load_config() {
  [ -f "$CONFIG_FILE" ] || fail "no config found, run accio-brew init"
  source "$CONFIG_FILE"
  [ -n "${HOST_ID:-}" ] || fail "incomplete config, run accio-brew init"
  set_host_paths
}

load_config_if_present() {
  [ -f "$CONFIG_FILE" ] && source "$CONFIG_FILE"
}

load_remote() {
  REPO_URL=$(git_in_clone config --get remote.origin.url) || fail "$CLONE has no origin, clone the repo again"
}

write_config() {
  mkdir -p "$(dirname "$CONFIG_FILE")"
  printf 'HOST_ID=%q\n' "$HOST_ID" > "$CONFIG_FILE"
}
