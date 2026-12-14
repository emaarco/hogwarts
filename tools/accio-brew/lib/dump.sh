replace_file_with_output_of() {
  local file=$1 output
  shift
  output=$(mktemp)
  if "$@" > "$output"; then
    mv "$output" "$file"
  else
    rm -f "$output"
    return 1
  fi
}

require_brewfiles_in() {
  [ -d "$1/$BREWFILES_DIR" ] || fail "$1 has no $BREWFILES_DIR, pass a checkout of this repo"
}

command_dump() {
  local checkout=$1 host_dir
  load_config
  require_brewfiles_in "$checkout"
  host_dir=$checkout/$HOST_DIR
  mkdir -p "$host_dir"
  replace_file_with_output_of "$host_dir/Brewfile" shareable_packages ||
    fail "brew bundle dump failed or returned nothing"
  replace_file_with_output_of "$host_dir/brew-graph.md" write_dependency_graph ||
    echo "accio-brew: cannot read the dependencies from brew, kept the last graph" >&2
  echo "Wrote $HOST_DIR in $checkout. Nothing was committed."
}
