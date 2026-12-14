given_gum_in_a_terminal() {
  export PATH=$TOOL_ROOT/tests/fakes/optional:$PATH
  source "$TOOL_ROOT/lib/output.sh"
  source "$TOOL_ROOT/lib/prompt.sh"
  source "$TOOL_ROOT/lib/prompt_plain.sh"
  source "$TOOL_ROOT/lib/prompt_gum.sh"
  stdin_is_terminal() {
    true
  }
}

gum_calls() {
  cat "$HOME/gum.calls"
}

test_gum_text_yields_typed_answer() {
  given_gum_in_a_terminal
  FAKE_GUM_ANSWER=office ask_text "Name for this Mac"
  assert_eq "office" "$answer"
}

test_gum_text_offers_default_as_initial_value() {
  given_gum_in_a_terminal
  FAKE_GUM_ANSWER=office ask_text "Name for this Mac" macbook
  assert_eq "input --header Name for this Mac --value macbook" "$(gum_calls)"
}

test_gum_text_falls_back_to_default_when_cleared() {
  given_gum_in_a_terminal
  FAKE_GUM_ANSWER="" ask_text "Name for this Mac" macbook
  assert_eq "macbook" "$answer"
}

cancelled_prompt() (
  FAKE_GUM_EXIT=130 ask_text "Name for this Mac"
)

test_cancelled_gum_prompt_stops_setup() {
  given_gum_in_a_terminal
  assert_exit 1 cancelled_prompt
  assert_contains "setup cancelled" "$(last_output)"
}

test_wizard_ignores_gum_without_a_terminal() {
  export PATH=$TOOL_ROOT/tests/fakes/optional:$PATH
  given_initialised_host
  assert_missing "$HOME/gum.calls"
}
