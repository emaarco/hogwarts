test_hosts_write_separate_folders_of_one_checkout() {
  given_initialised_host
  assert_exit 0 dump
  enter_home b
  set_installed wget
  clone_tool
  assert_exit 0 init
  assert_exit 0 dump "$SANDBOX/home-a/hogwarts"
  assert_eq 'brew "git"|brew "wget"' "$(host_file a "$SANDBOX/home-a/hogwarts")|$(host_file b "$SANDBOX/home-a/hogwarts")"
}
