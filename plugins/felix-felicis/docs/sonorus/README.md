# 📣 Sonorus

> *Sonorus* — the charm that carries a voice across a whole hall. A skill of [Felix Felicis](../../).

**Build a talk the way good talks get built: the story first, then the pictures, then the slide template.**

When an agent builds a talk straight in a deck template, the first draft inherits the template's layouts. Slides end up text-heavy and card-based, and the storyline only gets judged after a lot of slide code exists. **Sonorus** turns the order around and puts a gate after each step, so you approve the story before anything is drawn and the pictures before anything is built.

## 🪄 The spell

| Phase | What happens | You get |
|---|---|---|
| 1. Storyboard | Claude drafts the story arc, slide list, timing and sources. Four reviewer agents (a newcomer, a domain expert, a didactics coach, a designer) read it over a few rounds until none of them has a serious objection. | `STORYBOARD.md` |
| 2. Prototype | Claude builds clickable HTML slides inside your brand (colours, type, logo, backgrounds) but without your template's layouts: first 2 or 3 visual directions on a handful of slides, then your chosen direction on every slide, built section by section in parallel, plus proposals to tighten the storyline. You review it all in a browser gallery. | `prototype/` |
| 3. Deck | Claude translates the approved prototype into your Slidev template: recurring pictures become reusable Vue components, the explanation goes into speaker notes, and each section must pass the template's build and validator. | the Slidev deck |

See [the Outbox Pattern example](../../skills/sonorus/assets/example-outbox/) for a storyboard and three rounds of prototype directions from a real run.

You approve each phase before the next one starts. Each phase writes its file, so you can stop after any gate and pick up later: `/sonorus` reads `STORYBOARD.md` and resumes where it left off.

## ⚡ Install

Inside Claude Code:

```text
/plugin marketplace add emaarco/hogwarts
/plugin install felix-felicis@emaarco
```

## 📜 Usage

```text
/sonorus                              # start a talk here, or resume the one in this folder
/sonorus talks/event-sourcing         # work in another folder
/sonorus phase 2                      # jump to a phase whose input is approved
```

Claude never runs it on its own; you type it. Hand it whatever you have: notes, a blog post, a repo, links. It asks for the audience, length and takeaway it is missing.

## 🧰 What you need

- **Node** and **Python 3**: the prototype is served with `python3 -m http.server` and screenshotted with [Playwright](https://playwright.dev) through `npx`.
- **A browser** to review the prototype gallery and play the deck.
- **A Slidev deck or template** for phase 3. Sonorus reads the template's own docs, authoring skill and validator, so any template works; without one it starts from plain [Slidev](https://sli.dev).

## ⚠️ Limits

- No image generation: pictures are HTML, CSS and SVG, so internal material never leaves your machine, and text in a picture stays sharp.
- Phases 1 and 2 run several agents in parallel (four reviewers per round, one agent per direction, one per section). A long talk costs more tokens than building the deck straight away.
- The template has the last word in phase 3: a picture it cannot express gets the closest form it allows, and Sonorus tells you which ones changed.

## 🎭 Companion

Moving an existing deck onto the Miragon Slidev template instead? [`/slidev-toolkit-migration`](../../skills/slidev-toolkit-migration/SKILL.md) does that slide by slide.

## 🦉 Help and feedback

- **Bugs and ideas:** [open a bug report](https://github.com/emaarco/hogwarts/issues/new?template=bug.yml) or [a feature request](https://github.com/emaarco/hogwarts/issues/new?template=feature.yml).
- **Contributing:** contributions are welcome; see [CONTRIBUTING.md](../../../../CONTRIBUTING.md).

## 📜 License

[MIT](../../../../LICENSE)
