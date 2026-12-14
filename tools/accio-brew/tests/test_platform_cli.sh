init_on() {
  clone_tool "https://$1/acme/brewfiles.git"
  init
}

given_reachable_repo_on() {
  create_remote "$REMOTE"
  map_url_to "https://$1/acme/brewfiles.git" "$REMOTE"
}

test_init_on_github_fails_without_gh() {
  given_reachable_repo_on github.com
  assert_exit 1 init_on github.com
  assert_contains "github.com repos need gh" "$(last_output)"
}

test_init_fails_when_cli_is_logged_out() {
  given_reachable_repo_on github.com
  given_platform_clis_are_installed
  FAKE_CLI_AUTH_EXIT=1 assert_exit 1 init_on github.com
  assert_contains "gh is not logged in" "$(last_output)"
}

test_init_without_cli_writes_no_config() {
  given_reachable_repo_on github.com
  assert_exit 1 init_on github.com
  assert_missing "$CONFIG"
}

test_init_on_other_hosts_needs_no_cli() {
  given_initialised_host
  assert_missing "$HOME/gh.calls"
}

test_propose_opens_pull_request_on_github() {
  given_initialised_host_on github.com
  assert_exit 0 propose
  assert_contains "pr create --base main --head propose/a --title chore(accio-brew): add packages from a" "$(gh_calls)"
  assert_contains "https://github.com/acme/brewfiles/pull/1" "$(last_output)"
}

test_propose_lists_packages_in_request_body() {
  given_initialised_host_on github.com
  assert_exit 0 propose
  assert_contains '--body brew "git"' "$(gh_calls)"
}

test_propose_again_keeps_single_pull_request() {
  given_initialised_host_on github.com
  assert_exit 0 propose
  set_installed git jq
  assert_exit 0 propose
  assert_eq 1 "$(gh_calls | grep -c "pr create .*--head propose/a")"
  assert_contains "Updated the open pull request" "$(last_output)"
}

test_propose_leaves_pull_request_open_for_review() {
  given_initialised_host_on github.com
  assert_exit 0 propose
  assert_not_contains "pr merge propose/a" "$(gh_calls)"
}

test_dump_opens_no_pull_request_on_github() {
  given_initialised_host_on github.com
  assert_exit 0 dump
  assert_not_contains "pr create" "$(gh_calls)"
}
