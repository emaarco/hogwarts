given_remote_with_empty_target() {
  create_remote_with_target "$REMOTE" ""
}

test_init_proposes_first_dump_for_empty_target() {
  given_remote_with_empty_target
  given_initialised_host
  assert_eq 'brew "git"' "$(remote_file propose/a)"
}

test_init_keeps_empty_target_empty() {
  given_remote_with_empty_target
  given_initialised_host
  assert_eq "" "$(remote_file main)"
}

test_init_proposes_nothing_for_filled_target() {
  given_initialised_host
  remote_has_branch propose/a && fail_test "unexpected propose/a"
  return 0
}

test_init_again_with_unmerged_proposal_succeeds() {
  given_remote_with_empty_target
  given_initialised_host
  assert_exit 0 init
  assert_eq 'brew "git"' "$(remote_file propose/a)"
}

test_init_opens_pull_request_for_empty_target_on_github() {
  given_remote_with_empty_target
  map_url_to "https://github.com/acme/brewfiles.git" "$REMOTE"
  given_platform_clis_are_installed
  clone_tool https://github.com/acme/brewfiles.git
  assert_exit 0 init
  assert_contains "pr create --base main --head propose/a" "$(gh_calls)"
}
