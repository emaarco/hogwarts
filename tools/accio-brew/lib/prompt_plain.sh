ask_text_plain() {
  local question=$1 hint=
  [ $# -ge 2 ] && hint=" [$2]"
  while true; do
    printf '%s%s: ' "$question" "$hint"
    if ! read -r answer && [ -z "$answer" ]; then
      echo
      [ $# -ge 2 ] || fail "missing answer for: $question"
    fi
    [ -n "$answer" ] && return
    if [ $# -ge 2 ]; then
      answer=$2
      return
    fi
  done
}
