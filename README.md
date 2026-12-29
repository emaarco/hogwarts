# 🏰 hogwarts

[![CI](https://github.com/emaarco/hogwarts/actions/workflows/validate-plugins.yml/badge.svg)](https://github.com/emaarco/hogwarts/actions/workflows/validate-plugins.yml)
[![License: MIT](https://img.shields.io/github/license/emaarco/hogwarts)](LICENSE)

> *I solemnly swear that I am up to no good.*

**This is my school of agentcraft: the spells I cast, the staff that works while I sleep, and the Macs it all runs on.**

Everything here is something I use or try out myself, with Claude Code and a few other enchanted objects. Wander around, peek into the classrooms, and take home whatever you like.

## 🗺️ The Marauder's Map

| Where | What happens there | For you? |
|---|---|---|
| 🍀 **[Felix Felicis](felix-felicis/)** | A sip of luck for your repo: Claude Code skills for audits, releases, dependency updates and talks | Yes, as a plugin |
| 🛡️ **[Protego Totalum](protego-totalum/)** | A shield around the camp: sandboxes Claude Code and keeps it away from `.env` files, keys and credentials | Yes, as a script |
| 🌀 **[Imperio](imperio/)** | Unforgivable, but tidy: makes Claude follow my code style in Kotlin, TypeScript and `package.json` | Yes, as a script |
| 🧦 **[Dobby](dobby/)** | The staff room: my Orca bots as code, with their souls, memories and schedules | To look around |
| 🍺 **[Accio Brew](accio-brew/)** | *Accio, laptop!* What Homebrew has installed on my Macs, and one list to set up the next one | To look around |

## 🧙 Meet the staff

A dozen bots look after my repos and my Mac. They have opinions, office hours and strict orders about what they may never touch.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="dobby/avatars/lumos.png" width="90" alt=""><br>**[Lumos](dobby/bots/lumos/)**<br>Names my one next step | <img src="dobby/avatars/mcgonagall.png" width="90" alt=""><br>**[McGonagall](dobby/bots/mcgonagall/)**<br>Tries out PRs before I review them | <img src="dobby/avatars/moody.png" width="90" alt=""><br>**[Moody](dobby/bots/moody/)**<br>Constant vigilance over `main` | <img src="dobby/avatars/hermine.png" width="90" alt=""><br>**[Hermine](dobby/bots/hermine/)**<br>Knows which tests and rules are missing |
| <img src="dobby/avatars/reparo.png" width="90" alt=""><br>**[Reparo](dobby/bots/reparo/)**<br>Mends my PRs until they can merge | <img src="dobby/avatars/sprout.png" width="90" alt=""><br>**[Sprout](dobby/bots/sprout/)**<br>Tends the dependency updates | <img src="dobby/avatars/evanesco.png" width="90" alt=""><br>**[Evanesco](dobby/bots/evanesco/)**<br>Vanishes old dependency overrides | <img src="dobby/avatars/protego.png" width="90" alt=""><br>**[Protego](dobby/bots/protego/)**<br>Spots security alerts nobody sees |
| <img src="dobby/avatars/hedwig.png" width="90" alt=""><br>**[Hedwig](dobby/bots/hedwig/)**<br>Sends an owl about forgotten PRs | <img src="dobby/avatars/gred-and-forge.png" width="90" alt=""><br>**[Gred & Forge](dobby/bots/gred-and-forge/)**<br>Keep the forks in sync | <img src="dobby/avatars/filch.png" width="90" alt=""><br>**[Filch](dobby/bots/filch/)**<br>Patrols my Mac for leftover mess | <img src="dobby/avatars/dobby.png" width="90" alt=""><br>**[Dobby](dobby/bots/dobby/)**<br>Brings them all into this repo |

## 🪄 Cast one yourself

**The potion.** Inside Claude Code:

```text
/plugin marketplace add emaarco/hogwarts
/plugin install felix-felicis@emaarco
```

Then try `/maturity-analysis` to see what your repo is missing, or `/revelio` to reveal what your agent quietly failed at.

**The shield and the curse.** Both change your `~/.claude` settings, so they run from a clone, with Node 20 or later. Read [Protego's README](protego-totalum/) first: it needs `jq`, and its strict sandbox blocks every host you haven't allowed.

```bash
git clone https://github.com/emaarco/hogwarts.git
cd hogwarts
npx ./protego-totalum
npx ./imperio
```

To practise safely, put `CLAUDE_CONFIG_DIR=/tmp/claude-try` in front of a command.

## 🦉 Send an owl

Found a boggart or have an idea? [Open an issue](https://github.com/emaarco/hogwarts/issues/new/choose). To brew along, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

_Mischief managed. [MIT](LICENSE), made with ♥ by [Marco Schaeck](https://www.linkedin.com/in/schaeckm)._
