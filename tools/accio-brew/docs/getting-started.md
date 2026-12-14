# Getting started

## Set up a Mac

accio-brew is not installed. It runs from a clone of hogwarts and writes into it:

```sh
git clone https://github.com/emaarco/hogwarts.git ~/hogwarts
~/hogwarts/tools/accio-brew/bin/accio-brew init
```

For github.com install and log in `gh` (`brew install gh && gh auth login`). `init` stops without it, because `propose` opens its pull requests with it. [`gum`](https://github.com/charmbracelet/gum) makes the one setup question nicer, but is optional.

`init`

1. derives a host id from the macOS host name and asks for another one when `brewfiles/hosts/<host-id>/` already exists,
2. writes it to `~/.config/accio-brew/config`,
3. links `accio-brew` into `~/.local/bin`,
4. proposes this Mac's packages as `propose/<host-id>` while the target Brewfile is still empty.

`init` commits nothing to `main`. Recording this Mac is the job of `dump`.

## Keep private packages on the Mac

hogwarts is public. List every package or tap that must not show up in it in `~/.config/accio-brew/exclude`, one name per line:

```text
# customer tools
acme/private
internal-cli
```

A name leaves out the line with exactly that name. A tap name also leaves out every formula and cask of that tap (`acme/private` covers `acme/private/cli`). Blank lines and lines starting with `#` are ignored. The file is never committed. `dump`, `graph` and `propose` leave the listed packages out; `apply --cleanup` keeps them installed.

## Recording this Mac

```sh
accio-brew dump                      # into the checkout the tool runs from
accio-brew dump ~/orca/dobby-sync    # into another checkout of hogwarts
```

`dump` never asks, commits or pushes. The [Dobby](../../dobby/) bot runs it into its own sync clone and brings the change into `main` through a pull request, like the bots it syncs. You can just as well commit the folder yourself.

## Updates

The tool runs from your checkout, so `git pull` updates it.

## Moving from the standalone repo

The old `~/.accio-brew` clone installed a launchd agent. Remove it once with `~/.accio-brew/bin/accio-brew teardown`, then delete `~/.accio-brew`. The config in `~/.config/accio-brew/config` keeps working.

## Changing things later

- **Other host id** → edit `HOST_ID` in `~/.config/accio-brew/config`.
- **Stop using it** → delete `~/.local/bin/accio-brew`, `~/.config/accio-brew`, your `propose/<host-id>` branch and `brewfiles/hosts/<host-id>/` on `main`.
