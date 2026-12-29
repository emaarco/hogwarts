git_in_clone() {
  git -C "$CLONE" "$@"
}

git_as_tool() {
  git -c user.name=accio-brew -c user.email="accio-brew@$HOST_ID" -c commit.gpgsign=false "$@"
}

default_branch() {
  git_in_clone remote set-head origin -a >/dev/null 2>&1
  git_in_clone symbolic-ref --short -q refs/remotes/origin/HEAD
}
