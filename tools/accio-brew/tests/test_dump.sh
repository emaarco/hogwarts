test_dump_writes_installed_packages_into_host_folder() {
  given_initialised_host
  assert_exit 0 dump
  assert_eq 'brew "git"' "$(host_file a)"
}

test_dump_replaces_previous_dump() {
  given_initialised_host
  set_installed git jq
  assert_exit 0 dump
  set_installed git
  assert_exit 0 dump
  assert_eq 'brew "git"' "$(host_file a)"
}

test_dump_commits_nothing() {
  given_initialised_host
  assert_exit 0 dump
  assert_eq 1 "$(git -C "$CLONE" rev-list --count HEAD)"
  assert_contains "?? $TOOL_PATH_IN_REPO/brewfiles/hosts/" "$(git -C "$CLONE" status --porcelain)"
}

test_dump_pushes_nothing() {
  given_initialised_host
  assert_exit 0 dump
  assert_eq 1 "$(remote_commit_count main)"
  remote_has_branch propose/a && fail_test "unexpected propose/a"
  return 0
}

test_dump_writes_into_given_checkout() {
  given_initialised_host
  git clone -q "$REMOTE" "$SANDBOX/dobby-sync"
  assert_exit 0 dump "$SANDBOX/dobby-sync"
  assert_eq 'brew "git"' "$(host_file a "$SANDBOX/dobby-sync")"
  assert_missing "$(host_folder a)"
}

test_dump_rejects_folder_without_brewfiles() {
  given_initialised_host
  mkdir "$SANDBOX/elsewhere"
  assert_exit 1 dump "$SANDBOX/elsewhere"
  assert_contains "has no $TOOL_PATH_IN_REPO/brewfiles" "$(last_output)"
}

test_dump_never_asks() {
  given_initialised_host
  export PATH=$TOOL_ROOT/tests/fakes/optional:$PATH
  assert_exit 0 dump
  assert_missing "$HOME/gum.calls"
}

test_dump_requests_only_taps_formulae_and_casks() {
  given_initialised_host
  assert_exit 0 dump
  assert_contains "bundle dump --force --no-describe --no-restart --tap --formula --cask --file=" "$(brew_calls)"
}

test_dump_fails_when_nothing_is_installed() {
  given_initialised_host
  : > "$FAKE_INSTALLED"
  assert_exit 1 dump
  assert_contains "brew bundle dump failed" "$(last_output)"
  assert_missing "$(host_folder a)/Brewfile"
}
