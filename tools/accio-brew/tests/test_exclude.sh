test_dump_leaves_out_excluded_package() {
  given_initialised_host
  set_installed git private-tool
  set_excluded private-tool
  assert_exit 0 dump
  assert_eq 'brew "git"' "$(host_file a)"
}

test_dump_leaves_out_excluded_tap_and_its_packages() {
  given_initialised_host
  set_installed_lines 'tap "acme/private", "git@git.example.com:acme/homebrew-private.git"' \
    'brew "git"' 'brew "acme/private/cli"' 'cask "acme/private/app"' 'cask "acme/privateer"'
  set_excluded acme/private
  assert_exit 0 dump
  assert_eq 'brew "git"
cask "acme/privateer"' "$(host_file a)"
}

test_dump_ignores_blank_lines_and_comments_in_exclude_list() {
  given_initialised_host
  set_installed git private-tool
  set_excluded "# customer tools" "" "  private-tool  "
  assert_exit 0 dump
  assert_eq 'brew "git"' "$(host_file a)"
}

test_graph_leaves_out_excluded_package_and_its_edges() {
  set_dependencies "private-tool: openjdk" "git: pcre2" "openjdk:" "pcre2:"
  set_excluded private-tool
  assert_exit 0 graph
  assert_not_contains 'private' "$(last_output)"
  assert_contains 'n_openjdk["openjdk"]' "$(last_output)"
}

test_propose_leaves_out_excluded_packages() {
  given_initialised_host
  set_installed git private-tool
  set_excluded private-tool
  assert_exit 0 propose
  assert_eq 'brew "target"
brew "git"' "$(remote_file propose/a)"
}

test_apply_cleanup_keeps_excluded_packages() {
  given_initialised_host
  set_installed git private-tool
  set_excluded private-tool
  assert_exit 0 "$ACCIO_BREW" apply --cleanup
  assert_eq 'brew "target"
brew "private-tool"' "$(cat "$HOME/cleanup.target")"
}
