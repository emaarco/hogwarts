# Phase 2: Prototype

Turn the approved `STORYBOARD.md` into a clickable HTML deck: every slide, every click state, keyboard navigation, visually ambitious and with few words. First two or three **directions** on a handful of slides, then the chosen direction on every slide.

**The brand frames this phase; the template's layouts and components stay closed.** The prototype answers what each slide should look like; phase 3 answers how the template builds it. When the talk has a corporate design or a deck template, collect its **brand** into `prototype/brand/` before the first direction: fonts, logo files, the palette and its rules, and the signature backgrounds (for example a cover gradient) as a small `brand.css`. Then rebuild the template's **frame** once as `frame.css` at 1920×1080: the cover, section and content frames with their title position, eyebrow, progress bar, footer and logo, and a free **stage** inside the content frame. Check the frame against the template with a screenshot before any direction starts.

Every direction is a creative take on the **stage**, inside that brand and frame: the frame makes a slide recognisable as part of the talk and its title gives the picture its context; directions without them look striking in the gallery and then fail the template in phase 3. Read the template's layouts only to learn their look and frame, never to copy their content components.

## The prototype folder

```
prototype/
├── index.html            # gallery, copied from assets/gallery.html
├── player.html           # copied from assets/player.html
├── steps.js              # copied from assets/steps.js
├── gallery.json          # the decks the gallery shows
├── brand/                # fonts, logos, brand.css, frame.css from the brand and template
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

Copy the three assets from this skill's `assets/` folder once, unchanged. Serve the folder over HTTP, because the player reads `slides.json` and the slides' click states through the browser's same-origin rules, which `file://` blocks:

```bash
python3 -m http.server 4173 --directory prototype
```

Then the gallery is `http://localhost:4173/`, and a deck plays at `http://localhost:4173/player.html?deck=deck/`.

**`gallery.json`** lists the decks: `{ "title": "<talk>", "decks": [{ "title": "A: Blueprint", "path": "directions/a-blueprint/", "note": "<one line>" }] }`.

**`slides.json`** lists one deck's slides in order: `{ "title": "<talk>", "slides": [{ "file": "slides/01-hook.html", "section": "Opening", "storyboard": 1 }] }`, where `storyboard` is the slide's number in `STORYBOARD.md`.

**`direction.md`** is a direction's design brief: its concept in one sentence, palette, typefaces, the recurring visual motif, how click states move, and the rules a slide in this direction follows. Every agent that builds slides for the direction reads it.

## The slide contract

Hand this contract to every agent that writes slides.

- One self-contained HTML file per slide, designed for a **1920×1080** `<body>`, with `<script src="/steps.js"></script>` in its `<head>`. `steps.js` scales the slide to the window and runs its click states.
- **Click states**: an element with `data-step="n"` appears at click n. For other changes, style on `body[data-current-step="n"]`. The slide's click count is its highest `data-step`, so a click that only changes styling still needs an element with that `data-step`. `?step=all` opens the slide in its last state, which the screenshots and the gallery use. Transitions start only after the slide has loaded, so a screenshot shows the requested state.
- **Every slide sits in a frame from `frame.css` and shows its headline** from `STORYBOARD.md` (the slide's `###` line) as its title, with its section as eyebrow and footer. The headline states the point; the picture on the stage shows it.
- **The picture carries the explanation**: a diagram, a contrast, a large number, a metaphor, a before and after, built from HTML, CSS and inline SVG. Its words are the slide's **On the slide** line plus short labels that name the parts of the picture; everything else stays in the speaker notes in `STORYBOARD.md`.
- Brand fonts, logos and colours come from `/brand/` (link `/brand/brand.css`), used unchanged; other fonts come from the system. The speaker's own assets are copied into the deck folder. The prototype loads nothing from the network, so it runs offline in the talk room.
- Every slide in a deck follows its `direction.md`. Ambition is welcome; a slide that breaks the direction's motif needs a reason the agent states in its report.

## 1. Directions on representative slides

1. Pick **4 to 6 representative slides** from `STORYBOARD.md` that cover the deck's range: the opening, a section break, a concept explanation, a comparison or number, a process or architecture picture, and the closing.
2. Launch **2 or 3 agents in parallel**, one per direction. Give each the slide contract, the paths of `STORYBOARD.md`, `prototype/brand/` and the brand's rules, the representative slide numbers, and a distinct starting concept that you set so the directions differ in kind, not in colour (for example an editorial direction with large type, a diagrammatic blueprint direction, a direction built on one physical metaphor). Each agent writes its `direction.md`, its slides and its `slides.json` into `directions/<letter>-<name>/`, and returns the folder path plus one line on its concept.
3. Copy the assets, write `gallery.json`, start the server and check every slide (see **Checks**).
4. Ask the speaker to review the gallery in their browser, then ask with `AskUserQuestion`: which direction, a mix (which parts of which), or another round with new concepts. Iterate on the directions the speaker names until they pick one. Note the choice and the reasons at the top of the chosen `direction.md`.

## 2. The chosen direction on every slide

1. Copy the chosen `direction.md` and its slides into `prototype/deck/` as the reference set, renumbered to their storyboard positions.
2. Launch **one agent per section of the storyboard, in parallel**. Each gets the slide contract, `deck/direction.md`, the reference slides, the path of `STORYBOARD.md`, its section's slide numbers and the file prefix for each slide. Each agent:
   - writes every slide of its section into `deck/slides/`, reusing a reference slide where it fits;
   - writes **storyline proposals** for its section to `deck/proposals/<section>.md`: slides to merge, split, cut or reorder, a stronger picture idea, a transition between sections. Each proposal names the storyboard slide and says why;
   - returns the files it wrote and the number of proposals.
3. Write `deck/slides.json` in storyboard order, add the deck to `gallery.json`, and run the **Checks** on every slide.
4. **Consistency pass**: view the deck's screenshots in order and align what drifted between sections (the motif, type sizes, colour use, how clicks move).

## 3. Review with the speaker

1. Present the storyline proposals, grouped by section, and ask with `AskUserQuestion` which to accept. Apply accepted proposals to `STORYBOARD.md` first, then to the slides.
2. Ask the speaker to play the deck in the player and to name slides to change: by number, with what bothers them. Change those slides, rerun their checks and ask again.

## Checks

Screenshot every slide in its last state with Playwright, using its CLI or a browser tool you have, at a 1920×1080 viewport:

```bash
npx -y playwright screenshot --viewport-size=1920,1080 "http://localhost:4173/deck/slides/01-hook.html?step=all" prototype/deck/screenshots/01-hook.png
```

When it reports a missing browser, run `npx -y playwright install chromium` once.

Look at every screenshot yourself (Read the PNG) and fix, before the speaker sees the slide:

- content cut off at an edge, or overlapping;
- text too small to read from the back of a room (below about 28px at 1920×1080);
- a slide without its headline or outside its frame;
- running text on the stage beyond the **On the slide** line and short labels;
- a picture that does not show the slide's headline claim;
- a broken click state: open the slide at `?step=1`, `?step=2` and onward for slides with clicks.

## 4. Gate

Link the gallery and the player, and summarise: the direction, the slide count, the accepted proposals, and the slides that changed in review. Ask with `AskUserQuestion`: approve, revise (the speaker says what), or stop. On approval set `status: prototype-approved` in `STORYBOARD.md`.
