# Phase 2: Prototype

Turn the approved `STORYBOARD.md` into a clickable HTML deck: every slide, every click state, keyboard navigation. First two or three **directions** on a handful of slides, then the chosen direction on every slide. The prototype decides what each slide shows; phase 3 decides how the template builds it.

## 0. Brand and frame

When the talk has a corporate design or a deck template, set up `prototype/brand/` before the first direction:

- `brand.css` with the brand's fonts, palette and signature backgrounds (such as a cover gradient), next to its logo files, all taken from the brand's own sources.
- `frame.css`: the template's cover, section and content frames rebuilt at 1920×1080 (title, claim line, eyebrow, progress bar, footer, logo), with a free **stage** inside the content frame. Screenshot it and compare it with the template before any direction starts.

Directions differ on the stage only: frame, title and claim make a slide read as part of the talk, and they carry over to the template in phase 3. Read the template's layouts for their look and frame, never for their content components.

## The prototype folder

```
prototype/
├── index.html            # gallery, copied from assets/gallery.html
├── player.html           # copied from assets/player.html
├── steps.js              # copied from assets/steps.js
├── gallery.json          # the decks the gallery shows
├── brand/                # fonts, logos, brand.css, frame.css from the brand and template
├── briefs/round-N.md     # one brief per round of agents
├── directions/
│   └── a-<name>/         # one folder per direction
│       ├── direction.md
│       ├── slides.json
│       └── slides/NN-<slug>.html
└── deck/                 # the chosen direction, every slide
    ├── direction.md
    ├── slides.json
    ├── slides/NN-<slug>.html
    ├── proposals/<section>.md
    └── screenshots/
```

Copy the three assets from this skill's `assets/` folder once, unchanged, and serve the folder over HTTP (`file://` blocks the player's same-origin reads):

```bash
python3 -m http.server 4173 --directory prototype
```

Then the gallery is `http://localhost:4173/`, and a deck plays at `http://localhost:4173/player.html?deck=deck/`.

**`gallery.json`** lists the decks: `{ "title": "<talk>", "decks": [{ "title": "A: Blueprint", "path": "directions/a-blueprint/", "note": "<one line>" }] }`.

**`slides.json`** lists one deck's slides in order: `{ "title": "<talk>", "slides": [{ "file": "slides/01-hook.html", "section": "Opening", "storyboard": 1 }] }`, where `storyboard` is the slide's number in `STORYBOARD.md`.

**`direction.md`**: the direction's concept in one sentence, palette, type, motif, how clicks move, and its slide rules; every agent of the direction reads it.

## The slide contract

Hand this contract to every agent that writes slides.

- One self-contained HTML file per slide, designed for a **1920×1080** `<body>`, with `<script src="/steps.js"></script>` in its `<head>`. `steps.js` scales the slide to the window and runs its click states.
- **Click states**: an element with `data-step="n"` appears at click n. For other changes, style on `body[data-current-step="n"]`. The slide's click count is its highest `data-step`, so a click that only changes styling still needs an element with that `data-step`. `?step=all` opens the slide in its last state, which the screenshots and the gallery use.
- **Every slide sits in a frame from `frame.css`** with its title and claim from `STORYBOARD.md`, its section as eyebrow, and the footer and progress the brief gives it.
- **A calm stage**: a border only where it groups or sets apart, never a border inside a border, aligned to the title's left edge; no text cards, no key-sentence bars. At most two click states; when the picture changes its meaning, it becomes the next slide.
- **The picture on the stage shows the claim**: a diagram, a contrast, a large number, a metaphor, a before and after, built from HTML, CSS and inline SVG. Its words are the slide's **On the slide** line plus short labels naming the parts of the picture.
- Fonts, logos and colours come from `/brand/`, used unchanged. Nothing loads from the network, so the prototype runs offline in the talk room.
- Every slide follows its `direction.md`; a slide that breaks the motif says why in the agent's report.

## Briefs and rounds

Every round of agents works from a brief, `briefs/round-N.md`: the speaker's feedback so far as binding rules, the elements several slides share (a recurring stamp, the failure look), which agent owns which slides, the file numbering, and each slide's footer and progress. A later brief wins over an earlier one. Each round writes new folders and regenerates all its slides; `gallery.json` lists the current round first and labels older ones.

## 1. Directions on representative slides

For what a finished round looks like, see [`assets/example-outbox/`](../assets/example-outbox/): three rounds of directions from a real run and the brief of round 3. It predates some rules in this file (its README lists them); where they differ, this file wins.

1. Pick **4 to 6 representative slides** from `STORYBOARD.md` that cover the deck's range: the opening, a section break, a concept explanation, a comparison or number, a process or architecture picture, and the closing.
2. Launch **2 or 3 agents in parallel**, one per direction. Give each the slide contract, the round's brief, the paths of `STORYBOARD.md`, `prototype/brand/` and the brand's rules, the representative slide numbers, and a distinct starting concept that you set so the directions differ in kind, not in colour (for example calm line diagrams with one moving element, the notation the audience works in, an isometric scene). Each agent writes its `direction.md`, its slides and its `slides.json` into `directions/<letter>-<name>/`, and returns the folder path plus one line on its concept.
3. Copy the three assets, write `gallery.json`, start the server and check every slide (see **Checks**).
4. Ask the speaker to review the gallery in their browser, then ask with `AskUserQuestion`: which direction, a mix (which parts of which), or another round with new concepts. Iterate on the directions the speaker names until they pick one. Note the choice and the reasons at the top of the chosen `direction.md`.

## 2. The chosen direction on every slide

1. Copy the chosen `direction.md` and its slides into `prototype/deck/` as the reference set, renumbered to their storyboard positions.
2. Launch **one agent per section of the storyboard, in parallel**. Each gets the slide contract, the round's brief, `deck/direction.md`, the reference slides, the path of `STORYBOARD.md`, its section's slide numbers and the file prefix for each slide. Each agent:
   - writes every slide of its section into `deck/slides/`, reusing a reference slide where it fits;
   - writes **storyline proposals** for its section to `deck/proposals/<section>.md`: slides to merge, split, cut or reorder, a stronger picture idea, a transition between sections. Each proposal names the storyboard slide and says why;
   - returns the files it wrote and the number of proposals.
3. Write `deck/slides.json` in storyboard order, add the deck to `gallery.json`, and run the **Checks** on every slide.
4. **Consistency pass**: view the deck's screenshots in order and align what drifted between sections (the motif, type sizes, colour use, how clicks move).

## 3. Review with the speaker

1. Present the storyline proposals, grouped by section, and ask with `AskUserQuestion` which to accept. Apply accepted proposals to `STORYBOARD.md` first, then to the slides.
2. Ask the speaker to play the deck in the player and to name slides to change: by number, with what bothers them. Change those slides, rerun their checks and ask again.

## Checks

Screenshot every slide in its last state at 1920×1080 with Playwright, its CLI or a browser tool:

```bash
npx -y playwright screenshot --viewport-size=1920,1080 "http://localhost:4173/deck/slides/01-hook.html?step=all" prototype/deck/screenshots/01-hook.png
```

When it reports a missing browser, run `npx -y playwright install chromium` once.

Look at every screenshot yourself (Read the PNG) and fix, before the speaker sees the slide:

- content cut off at an edge, or overlapping;
- text too small to read from the back of a room (below about 28px at 1920×1080);
- a slide without its title and claim, outside its frame, or with a footer that differs from the brief;
- running text on the stage beyond the **On the slide** line and short labels;
- a picture that does not show the claim;
- a broken click state: open the slide at `?step=1`, `?step=2` and onward for slides with clicks.

## 4. Gate

Link the gallery and the player, and summarise: the direction, the slide count, the accepted proposals, and the slides that changed in review. Ask with `AskUserQuestion`: approve, revise (the speaker says what), or stop. On approval set `status: prototype-approved` in `STORYBOARD.md`.
