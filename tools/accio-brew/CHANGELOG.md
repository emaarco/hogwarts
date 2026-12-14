# Changelog

## Unreleased

### Features

* move into emaarco/hogwarts as `tools/accio-brew`; earlier versions lived in a private repository
* add `accio-brew dump`, which writes this Mac's Brewfile and dependency graph into a checkout without committing or pushing
* leave out the packages and taps listed in `~/.config/accio-brew/exclude` from dumps, graphs and proposals, and keep them on `apply --cleanup`

### Removed

* the launchd agent, `sync` and `teardown`: the Dobby bot records each Mac with `dump` and brings the change into `main` through a pull request

## 1.6.0 (2026-10-18)


### Features

* merge sync requests automatically and drop GitLab support

## 1.5.0 (2026-10-14)


### Features

* show why each package is installed as a dependency graph

## 1.4.2 (2026-10-06)


### Bug Fixes

* describe sync requests as changed packages

## 1.4.1 (2026-10-05)


### Bug Fixes

* record every sync in the log file

## 1.4.0 (2026-10-05)


### Features

* record host packages on main through pull requests

## 1.3.0 (2026-10-05)


### Features

* propose packages for the target as a pull request

## 1.2.1 (2026-10-05)


### Bug Fixes

* **ci:** update the tap through a pull request

## 1.2.0 (2026-10-05)


### Features

* drop the wrapper trigger, sync via launchd only

## 1.1.0 (2026-10-05)


### Features

* point to the repo creation page when the repo is unreachable


### Bug Fixes

* **ci:** drop unsupported semver cooldown from dependabot config

## 1.0.0 (2026-10-05)


### Features

* add accio-brew with guided init, wrapper and launchd triggers
