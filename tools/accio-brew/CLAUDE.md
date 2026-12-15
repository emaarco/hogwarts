# Accio Brew — Contributor Notes

## What this is

Not a Claude Code plugin, not registered in the marketplace and not published (`private`). A bash CLI, `accio-brew`, that runs from a checkout of hogwarts on macOS: it records this Mac's Homebrew packages in `brewfiles/hosts/<host-id>/`, proposes them for the target `brewfiles/Brewfile` and installs that target. No dependencies beyond macOS, Homebrew, git and, for `propose`, `gh`. CI runs its tests in the `validate-accio-brew` job on Ubuntu, because macOS runners are often not available; bash 3.2 is only checked when you run `npm test` on a Mac.

## Architecture

`bin/accio-brew <command> → sources every lib/*.sh → command_<name>`

- Paths in git are relative to the repo root: `config.sh` derives `CLONE` (the checkout) and `TOOL_PATH` (`tools/accio-brew/`) from git, so the tool also works from a copy outside the repo in tests.
- `dump` writes into a checkout and never touches git state. The Dobby bot runs it and commits through a pull request. There is no launchd agent, `sync` or `teardown` anymore.
- `exclude.sh` filters every dump through `~/.config/accio-brew/exclude`: `dump`, `graph` and `propose` leave the listed packages out, `apply --cleanup` keeps them installed.
- `propose` pushes `propose/<host-id>` and opens a pull request with `gh` (`platform.sh`); nothing else talks to a host API.

## Files

- `bin/accio-brew` — entrypoint, dispatches the subcommand
- `lib/` — one file per concern: `dump.sh`, `exclude.sh`, `graph.sh`, `propose.sh`, `apply.sh`, `init.sh`, `config.sh`, …
- `brewfiles/Brewfile` — the target; `brewfiles/hosts/<host-id>/` — generated per Mac, never edit by hand
- `tests/test_*.sh` — tests grouped by behaviour, each `test_*` function runs in its own sandbox
- `tests/fakes/` — stand-ins for `brew`, `scutil`, `ssh`, `gum` and `gh`
- `docs/` — user documentation linked from the README

## Running

```
npm test               # runs tests/run.sh
tests/run.sh exclude   # only tests whose name contains "exclude"
```

## Rules

- This repo is public. Never commit a host folder from a test, real package names of customers or private taps, in code, tests, docs or commit messages. Tests use made-up names such as `acme/private`.
- bash 3.2: `bin/` and `lib/` must run with the bash that ships with macOS.
- No comments, small functions with telling names. A test fails when a file grows beyond 150 lines.
- One behaviour per test, named after the behaviour. Reproduce a bug with a failing test before fixing it.

## Scope boundaries

- No scheduling of its own: Dobby decides when a Mac is recorded.
- No Mac App Store apps, VS Code extensions or language packages.
