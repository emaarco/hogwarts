# 🏰 hogwarts

[![CI](https://github.com/emaarco/hogwarts/actions/workflows/validate-plugins.yml/badge.svg)](https://github.com/emaarco/hogwarts/actions/workflows/validate-plugins.yml)
[![License: MIT](https://img.shields.io/github/license/emaarco/hogwarts)](LICENSE)

> *I solemnly swear that I am up to no good.*

**The tooling that makes my work faster and more fun: skills, scripts, bots that look after my repos, and the setup of my Macs.** AI agents play the biggest part right now, but not the only one. Look around and take what you like.

## 🗺️ What's inside

| Folder | What it is |
|---|---|
| **[Felix Felicis](felix-felicis/)** | Claude Code plugin with skills for audits, releases, dependency updates, talks and everyday chores |
| **[Protego Totalum](protego-totalum/)** | Script that sandboxes Claude Code and keeps it away from your secrets |
| **[Imperio](imperio/)** | Script that installs my code style rules for Claude Code |
| **[Dobby](dobby/)** | My Orca bots as code: a dozen house-elves for PRs, dependencies, security alerts and tidying up |
| **[Accio Brew](accio-brew/)** | The Homebrew packages of my Macs, and one list to set up the next one |
| **[Geminio](geminio/)** | Script that gives OpenCode the skills of your Claude Code plugins |

Dobby and Accio Brew are my personal setup, so they are here to look at. The other four are for you to use.

## 🪄 Get started

Install the plugin inside Claude Code, then try `/maturity-analysis` to see what your repo is missing:

```text
/plugin marketplace add emaarco/hogwarts
/plugin install felix-felicis@emaarco
```

Protego Totalum, Imperio and Geminio run from a clone; their READMEs show how.

## 🦉 Send an owl

Bugs and ideas are welcome as [issues](https://github.com/emaarco/hogwarts/issues/new/choose). To contribute, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

_Mischief managed. [MIT](LICENSE) © [Marco Schaeck](https://www.linkedin.com/in/schaeckm)_
