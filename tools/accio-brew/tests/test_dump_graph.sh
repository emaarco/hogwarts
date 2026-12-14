test_dump_writes_dependency_graph() {
  given_initialised_host
  assert_exit 0 dump
  assert_contains 'n_git["git"]' "$(graph_file a)"
}

test_dump_records_change_of_dependencies() {
  given_initialised_host
  assert_exit 0 dump
  set_dependencies "git: pcre2" "pcre2:"
  assert_exit 0 dump
  assert_contains 'n_git --> n_pcre2' "$(graph_file a)"
}

test_dump_records_packages_when_graph_fails() {
  given_initialised_host
  rm "$FAKE_DEPENDENCIES"
  set_installed git jq
  assert_exit 0 dump
  assert_contains "kept the last graph" "$(last_output)"
  assert_contains 'brew "jq"' "$(host_file a)"
}

test_dump_keeps_last_graph_when_graph_fails() {
  local first_graph
  given_initialised_host
  assert_exit 0 dump
  first_graph=$(graph_file a)
  rm "$FAKE_DEPENDENCIES"
  assert_exit 0 dump
  assert_eq "$first_graph" "$(graph_file a)"
}
