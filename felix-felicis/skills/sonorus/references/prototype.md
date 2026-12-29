# Phase 2: Prototype

Turn the approved `STORYBOARD.md` into a clickable HTML deck: first 2 or 3 **directions** on a few slides, then the chosen one on every slide. The prototype decides what each slide shows; phase 3 decides how the template builds it.

For a finished run, see [`assets/example/`](../assets/example/): a storyboard, three directions, the chosen deck and the brief of each round.

## The prototype folder

```
prototype/
├── index.html, player.html, steps.js   # copied unchanged from assets/ (gallery.html as index.html)
├── gallery.json                        # { "title", "decks": [{ "title", "path", "note" }] }, current round first
├── brand/                              # brand.css, fonts, logos, frame.css
├── briefs/round-N.md                   # one brief per round of agents
├── directions/<letter>-<name>/         # direction.md, slides.json, slides/NN-<slug>.html
└── deck/                               # the chosen direction on every slide, same files plus proposals/
```

`slides.json` lists one deck in order: `{ "title", "slides": [{ "file": "slides/01-hook.html", "section", "storyboard": 1 }] }`. `direction.md` gives the concept in one sentence, palette, type, motif and how clicks move; every agent of the direction reads it.

Serve the folder over HTTP (`file://` blocks the player): `python3 -m http.server 4173 --directory prototype`. The gallery is `http://localhost:4173/`, a deck plays at `player.html?deck=deck/`.

## 0. Brand and frame

When the talk has a brand or deck template, set up `prototype/brand/` first: `brand.css` with its fonts, palette and signature backgrounds, its logos, and `frame.css`, the template's cover, section and content frames rebuilt at 1920×1080 (eyebrow, title, claim, footer, progress) around a free **stage**. Screenshot a frame demo and compare it with the template before any direction starts. Directions differ on the stage only; take the template's look and frame, never its content components.

## The slide contract

Hand this to every agent that writes slides.

- One HTML file per slide for a **1920×1080** `<body>`, with `<script src="/steps.js"></script>` in its `<head>`; a shared `style.css` per deck is fine. Fonts, logos and colours come from `/brand/`; nothing loads from the network.
- **Clicks**: an element with `data-step="n"` appears at click n; other changes style on `body[data-current-step="n"]` and still need an element with that `data-step`. `?step=all` opens the last state. Build context first, then the result; at most two clicks, and a picture that changes its meaning becomes the next slide.
- **Frame**: title and claim from `STORYBOARD.md`, its section as eyebrow, footer and progress from the brief.
- **Stage**: the picture shows the claim; with title and claim covered, a viewer can still say it. Its words are the **On the slide** line plus short labels at the parts they name. A border only where it groups, never a border inside a border, no text cards, no rows of words under the picture, no meta lines ("proposal", "status", "rule", a progress strip); such remarks go into the notes.
- A slide that breaks its `direction.md` says why in the agent's report.

## Briefs and rounds

Each round of agents works from `briefs/round-N.md`: the speaker's feedback so far as binding rules, the elements several slides share, who builds which slides, the file numbering and every footer. A later brief wins. Each round writes new folders; older rounds stay for comparison, labelled in `gallery.json`.

Send feedback to the **agent that built the slides** (`SendMessage`), so it keeps its context and files, and forward a later remark of the speaker at once. Start a fresh agent only for a new concept.

## 1. Directions

1. Pick the slides: with one continuous picture **3** (its first state, the turn, the busiest state), otherwise **4 to 6** across the deck's range. Leave out frame-only slides.
2. Launch **2 or 3 agents in parallel**, one per direction, each with the contract, the brief, the paths of `STORYBOARD.md` and `brand/`, its slides and a starting concept you set so the directions differ **in kind**: a metaphor, the notation the audience thinks in, a data view. At most one uses the storyboard's picture idea. The kind of picture follows the topic, not a look the speaker liked elsewhere. Each writes `directions/<letter>-<name>/` and returns its path and concept in one line.
3. Write `gallery.json` and run the **Checks**.
4. Ask the speaker to review the gallery, then with `AskUserQuestion`: which direction, a mix, or a new round. Note the choice and why at the top of the chosen `direction.md`.

## 2. The whole deck

1. Copy the chosen direction into `deck/`, renumbered to storyboard positions.
2. Launch **one agent per section** in parallel (or continue the direction's agent for a short deck). Each writes its slides into `deck/slides/`, reusing reference slides, and **storyline proposals** to `deck/proposals/<section>.md`: slides to merge, cut or reorder, a stronger picture, each naming the slide and why.
3. Write `deck/slides.json`, add the deck to `gallery.json`, run the **Checks**, then view all screenshots in order and align what drifted between sections.

## 3. Review with the speaker

1. Present the proposals by section and ask which to accept; apply them to `STORYBOARD.md` first, then to the slides.
2. Ask the speaker to play the deck and name slides to change, by number. When two or three ways to fix a slide are open, build them as variants and show each before the first click and in its last state.

## Checks

Screenshot every click state (`?step=0`, `1`, `2`, `all`) at 1920×1080 with Playwright, from its CLI or a small Node script:

```bash
npx -y playwright screenshot --viewport-size=1920,1080 "http://localhost:4173/deck/slides/01-hook.html?step=all" shot.png
```

Read every screenshot yourself and fix, before the speaker sees it: content cut off or overlapping, text under about 28px, a missing title, claim or frame, a footer that differs from the brief, running text on the stage, a picture that does not show the claim, a broken click state.

## 4. Gate

Link the gallery and the player; summarise the direction, the slide count, the accepted proposals and the changed slides. Ask with `AskUserQuestion`: approve, revise or stop. On approval set `status: prototype-approved`.
