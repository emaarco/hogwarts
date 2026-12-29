as_host_id() {
  printf '%s' "$1" | tr '[:upper:]' '[:lower:]' | tr -c 'a-z0-9-' '-'
}

host_id_is_taken() {
  [ -d "$CLONE/$BREWFILES_DIR/hosts/$HOST_ID" ]
}

choose_host_id() {
  [ -n "${HOST_ID:-}" ] && return
  HOST_ID=$(as_host_id "$(scutil --get LocalHostName)")
  host_id_is_taken || return 0
  ask_text "$HOST_ID exists. Name for this Mac" "$HOST_ID"
  HOST_ID=$(as_host_id "$answer")
}
