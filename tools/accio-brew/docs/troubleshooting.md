# Troubleshooting

## Messages

- **`no config found, run accio-brew init`**: this Mac is not set up yet.
- **`<path> has no tools/accio-brew/brewfiles, pass a checkout of this repo`**: `dump` got a folder that is not a hogwarts checkout.
- **`brew bundle dump failed or returned nothing`**: run `brew bundle dump --file=-` to see why.
- **`cannot read the dependencies from brew, kept the last graph`**: `brew deps` failed. The Brewfile is written anyway.
- **`<path> has no origin, clone the repo again`**: the tool runs from a copy, not from a git clone.
- **`cannot reach <url>`**: `apply` could not fetch `main`. Check the network and your git credentials.
- **`target Brewfile not found on remote`**: `main` has no `tools/accio-brew/brewfiles/Brewfile`.
- **`github.com repos need gh`** / **`gh is not logged in`**: install the CLI and log in.
- **`cannot push propose/<host-id>`**: the remote is unreachable or refuses the branch.
- **`cannot determine the default branch`**: the remote's `HEAD` points to a branch that does not exist.

## A private package shows up in a diff

Add its name, or the name of its tap, to `~/.config/accio-brew/exclude` and run `accio-brew dump` again. If it already reached `main`, remove it there in a pull request.
