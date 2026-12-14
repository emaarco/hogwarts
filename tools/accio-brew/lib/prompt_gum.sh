ask_text_gum() {
  local question=$1
  while true; do
    answer=$(gum input --header "$question" --value "${2-}") || fail "setup cancelled"
    [ -n "$answer" ] && return
    if [ $# -ge 2 ]; then
      answer=$2
      return
    fi
  done
}
