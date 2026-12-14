# 🍺 Accio Brew

> *Accio Brew!* — summon your Homebrew setup onto any Mac.

**What each of the author's Macs has installed, recorded in [`brewfiles/`](./brewfiles), and one target Brewfile to install on any of them.**

Every Mac drifts: a formula here, a cask there, and nobody remembers what the new laptop is missing. Not a plugin: a bash script that runs from a clone of this repo. It writes this Mac's packages into the clone, and the [Dobby](../dobby/) bot brings them into `main` through a pull request.

## 🪄 The spell

| File on `main` | Holds | Changed by |
|---|---|---|
| `brewfiles/Brewfile` | the target: what a Mac *should* have | you, by merging the requests `propose` opens |
| `brewfiles/hosts/<host-id>/Brewfile` | what that Mac *has* installed | `dump` on that Mac, committed by Dobby |
| `brewfiles/hosts/<host-id>/brew-graph.md` | why that Mac has each package | the same `dump`, generated |

Each Mac only writes its own folder, so Macs never conflict. This repo is public: packages listed in `~/.config/accio-brew/exclude` never leave the Mac. → [How it works](./docs/how-it-works.md)

## ⚡ Set up a Mac

Needs macOS, Homebrew and, for `propose`, `gh` logged in.

```sh
git clone https://github.com/emaarco/hogwarts.git ~/hogwarts
~/hogwarts/tools/accio-brew/bin/accio-brew init
```

`init` picks a host id, links `accio-brew` into `~/.local/bin` and proposes the first target while it is empty. → [Getting started](./docs/getting-started.md)

## 📜 Usage

| Command | Does |
|---|---|
| `accio-brew init` | Set up this Mac. |
| `accio-brew dump [<checkout>]` | Write the installed packages and their graph into `brewfiles/hosts/<host-id>/` of a hogwarts checkout (default: the one the tool runs from). Never asks, commits or pushes. |
| `accio-brew propose` | Open a pull request that adds this Mac's extra packages to the target. |
| `accio-brew apply` | Install everything from the target Brewfile on `main`. |
| `accio-brew apply --cleanup` | Also uninstall what is neither in the target nor excluded — **without asking**. |
| `accio-brew graph` | Print why each package is installed, as a Mermaid dependency graph. |

→ [Troubleshooting](./docs/troubleshooting.md)

## 🧪 Tests

```sh
npm test               # or tests/run.sh
tests/run.sh exclude   # only tests whose name contains "exclude"
```

The tests use fake binaries, local bare repositories and a temporary `HOME`. They never touch your real Homebrew, and need nothing beyond macOS. `shellcheck` is used when installed.

## 📜 License

[MIT](../../LICENSE)
