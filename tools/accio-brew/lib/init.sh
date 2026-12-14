command_init() {
  command -v brew >/dev/null || fail "Homebrew is not installed"
  load_config_if_present
  load_remote
  require_platform_cli
  choose_host_id
  write_config
  link_binary
  propose_first_target
  echo "Done. Run 'accio-brew dump' to record this Mac and 'accio-brew apply' to install the target Brewfile."
}
