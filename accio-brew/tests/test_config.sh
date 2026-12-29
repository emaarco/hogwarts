test_dump_without_config_points_to_init() {
  create_remote "$REMOTE"
  clone_tool
  assert_exit 1 dump
  assert_contains "run accio-brew init" "$(last_output)"
}

test_dump_with_incomplete_config_points_to_init() {
  create_remote "$REMOTE"
  clone_tool
  mkdir -p "$(dirname "$CONFIG")"
  echo 'HOST_ID=' > "$CONFIG"
  assert_exit 1 dump
  assert_contains "run accio-brew init" "$(last_output)"
}

test_init_writes_only_host_id() {
  given_initialised_host
  assert_eq "HOST_ID=a" "$(cat "$CONFIG")"
}

test_init_derives_host_id_from_local_host_name() {
  export FAKE_HOST="Office MacBook"
  given_initialised_host
  assert_eq "office-macbook" "$(config_value HOST_ID)"
}
