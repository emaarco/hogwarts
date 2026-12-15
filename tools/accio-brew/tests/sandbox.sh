enter_home() {
  export HOME=$SANDBOX/home-$1
  export FAKE_HOST=$1
  mkdir -p "$HOME"
  CONFIG=$HOME/.config/accio-brew/config
  EXCLUDE=$HOME/.config/accio-brew/exclude
  CLONE=$HOME/hogwarts
  ACCIO_BREW=$CLONE/$TOOL_PATH_IN_REPO/bin/accio-brew
}

use_isolated_git_config() {
  export GIT_CONFIG_NOSYSTEM=1
  export GIT_CONFIG_GLOBAL=$SANDBOX/gitconfig
  git config --global user.name tester
  git config --global user.email tester@example.com
  git config --global commit.gpgsign false
}

link_system_tools_without_optional_ones() {
  local tool
  for tool in /usr/bin/* /bin/* /usr/sbin/* /sbin/*; do
    case ${tool##*/} in
      gh | gum) ;;
      *) [ -e "$SYSTEM_TOOLS/${tool##*/}" ] || ln -s "$tool" "$SYSTEM_TOOLS/" ;;
    esac
  done
}

setup_sandbox() {
  SANDBOX=$(mktemp -d)
  trap 'rm -rf "$SANDBOX"' EXIT
  export PATH=$TOOL_ROOT/tests/fakes:$SYSTEM_TOOLS
  export FAKE_INSTALLED=$SANDBOX/installed
  export FAKE_DEPENDENCIES=$SANDBOX/dependencies
  export FAKE_REQUESTED=$SANDBOX/requested
  export FAKE_CASKS=$SANDBOX/casks
  use_isolated_git_config
  enter_home a
  set_installed git
  set_dependencies "git:"
  set_requested git
  : > "$FAKE_CASKS"
  REMOTE=$SANDBOX/remote.git
}

set_installed() {
  printf 'brew "%s"\n' "$@" > "$FAKE_INSTALLED"
}

set_installed_lines() {
  printf '%s\n' "$@" > "$FAKE_INSTALLED"
}

set_excluded() {
  mkdir -p "$(dirname "$EXCLUDE")"
  printf '%s\n' "$@" > "$EXCLUDE"
}

set_dependencies() {
  printf '%s\n' "$@" > "$FAKE_DEPENDENCIES"
}

set_requested() {
  printf '%s\n' "$@" > "$FAKE_REQUESTED"
}

set_casks() {
  printf '%s\n' "$@" > "$FAKE_CASKS"
}

answer_with() {
  printf '%s\n' "$@" > "$SANDBOX/answers"
}
