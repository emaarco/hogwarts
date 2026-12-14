test_init_outside_a_clone_fails() {
  mkdir -p "$CLONE/$TOOL_PATH_IN_REPO"
  cp -R "$TOOL_ROOT/bin" "$TOOL_ROOT/lib" "$CLONE/$TOOL_PATH_IN_REPO/"
  assert_exit 1 init
  assert_contains "has no origin" "$(last_output)"
  assert_missing "$CONFIG"
}

test_init_links_binary() {
  given_initialised_host
  [ -x "$HOME/.local/bin/accio-brew" ] || fail_test "binary link missing"
}

test_init_records_nothing() {
  given_initialised_host
  assert_eq 1 "$(remote_commit_count main)"
  assert_missing "$(host_folder a)"
}

test_init_leaves_target_untouched() {
  given_initialised_host
  assert_eq 'brew "target"' "$(remote_file main)"
}

test_init_again_keeps_host_id() {
  given_initialised_host
  assert_exit 0 init
  assert_eq "a" "$(config_value HOST_ID)"
}

test_init_reuses_taken_host_id_on_enter() {
  given_initialised_host
  publish_host_folder a
  enter_home twin
  export FAKE_HOST=a
  clone_tool
  assert_exit 0 init
  assert_contains "a exists" "$(last_output)"
  assert_eq "a" "$(config_value HOST_ID)"
}

test_init_lets_second_mac_pick_another_name() {
  given_initialised_host
  publish_host_folder a
  enter_home twin
  export FAKE_HOST=a
  clone_tool
  answer_with "Office Mac"
  assert_exit 0 init_with_answers
  assert_eq "office-mac" "$(config_value HOST_ID)"
}
