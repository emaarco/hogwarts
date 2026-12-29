EXCLUDE_FILE=$HOME/.config/accio-brew/exclude

EXCLUDE_LIST_AWK='
  function load_excluded_name(line) {
    gsub(/^[ \t]+|[ \t]+$/, "", line)
    if (line != "" && line !~ /^#/) excluded[line] = 1
  }
  function is_excluded(name,  excluded_name) {
    for (excluded_name in excluded)
      if (name == excluded_name || index(name, excluded_name "/") == 1) return 1
    return 0
  }
'

exclude_list() {
  if [ -f "$EXCLUDE_FILE" ]; then
    printf '%s' "$EXCLUDE_FILE"
  else
    printf /dev/null
  fi
}

select_packages() {
  local wanted=$1 brewfile=$2
  awk -v wanted="$wanted" "$EXCLUDE_LIST_AWK"'
    FILENAME == ARGV[1] { load_excluded_name($0); next }
    {
      name = ""
      if (match($0, /"[^"]*"/)) name = substr($0, RSTART + 1, RLENGTH - 2)
      if ((is_excluded(name) ? "excluded" : "included") == wanted) print
    }
  ' "$(exclude_list)" "$brewfile"
}

dump_selected_packages() {
  local wanted=$1 dump status
  dump=$(mktemp)
  dump_installed_packages "$dump" && select_packages "$wanted" "$dump"
  status=$?
  rm -f "$dump"
  return "$status"
}

shareable_packages() {
  dump_selected_packages included
}

excluded_packages() {
  dump_selected_packages excluded
}
