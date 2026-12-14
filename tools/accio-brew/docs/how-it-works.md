# How it works

## One folder in hogwarts

`tools/accio-brew` holds the tool and the data it writes. Each Mac runs the tool from its own checkout of hogwarts.

| File on `main` | Holds | Changed by |
|---|---|---|
| `brewfiles/Brewfile` | the target: what a Mac *should* have | you, by merging requests from `propose/<host-id>` |
| `brewfiles/hosts/<host-id>/Brewfile` | what that Mac *has* installed | `dump` on that Mac, committed through a pull request |
| `brewfiles/hosts/<host-id>/brew-graph.md` | why that Mac has each package: its dependency graph | the same `dump` |

## Dump

`accio-brew dump [<checkout>]`

1. runs `brew bundle dump` for taps, formulae and casks,
2. leaves out every package on the exclude list,
3. writes the rest to `brewfiles/hosts/<host-id>/Brewfile` of the checkout and the graph next to it.

It fails when the checkout has no `tools/accio-brew/brewfiles/`, when this Mac is not set up, or when `brew bundle dump` returns nothing. When only `brew deps` fails, it keeps the last graph and writes the Brewfile anyway. It touches no git state, so whoever runs it decides what to commit.

## Sync through Dobby

There is no background agent on the Mac. The [Dobby](../../dobby/) bot drives the sync from its sync clone: it runs `accio-brew dump` into that clone, wakes when `git status` shows changes under `tools/accio-brew/brewfiles/hosts/`, and brings them into `main` with a squash-merged pull request. Each Mac writes only its own folder, so the pull requests of different Macs never conflict.

## The exclude list

`~/.config/accio-brew/exclude` names packages and taps that stay on this Mac, one per line. A Brewfile line is left out when its name equals a listed name or starts with a listed name followed by `/`, so a tap takes its formulae and casks with it. The graph leaves out the same packages and every arrow to or from them.

## Apply

`apply` reads `brewfiles/Brewfile` from `main` and hands it to `brew bundle install`, which also upgrades packages that are already installed. `apply --cleanup` additionally runs `brew bundle cleanup --force` for taps, formulae and casks against the target plus the installed packages on the exclude list. It removes everything else without asking.

## Seeing why a package is installed

```sh
accio-brew graph
```

`graph` prints the dependencies of every installed formula and cask as a Mermaid flowchart, which GitHub renders. Arrows point from a package to its direct dependencies. Packages installed on request (`brew leaves --installed-on-request` and all casks) are highlighted.

## Maintaining the target

A host file never changes the target. Packages reach the target through a pull request:

```sh
accio-brew propose
```

`propose` dumps this Mac, clones `main`, branches `propose/<host-id>` and appends every line of the dump that the target does not have yet. It only adds, and lines are compared as a whole. Drop what should stay local in the review. Running it again updates the open request. `init` runs the same proposal once while the target is empty.

To remove packages or to look first:

```sh
git diff --no-index tools/accio-brew/brewfiles/Brewfile tools/accio-brew/brewfiles/hosts/<host-id>/Brewfile
```

## Where things live

| Path | Content |
|---|---|
| your hogwarts checkout | The tool, the target and every host folder |
| `~/.config/accio-brew/config` | `HOST_ID` |
| `~/.config/accio-brew/exclude` | Packages and taps that never leave this Mac |

## Non-goals

- No drift alarm: host files are an inventory. Use the `git diff` above.
- No Mac App Store apps, VS Code extensions or language packages.
- No scheduling of its own: Dobby decides when a Mac is recorded.
