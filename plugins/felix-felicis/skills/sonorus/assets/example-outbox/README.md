# Example: Outbox Pattern

A reference run of `/sonorus` phases 1 and 2 for a 15-minute knowledge-sharing talk in German on the transactional outbox pattern, in the Miragon corporate design. Phase 3 (the Slidev deck) was not run.

## What is here

- [`STORYBOARD.md`](STORYBOARD.md): the approved storyboard. Its review log records one round of the four personas: 2 High and 14 Medium findings, each applied or rejected with a reason.
- [`prototype/`](prototype/): the prototype folder as phase 2 leaves it after choosing directions, with three rounds of directions on the representative slides 0, 1, 3, 6, 7 and 11.
  - `brand/`: the brand basics (`brand.css`, Geist under the OFL, logos) and the template's frame rebuilt as `frame.css`, with one demo slide per frame in `frame-demo/`.
  - `brief-round-3.md`: the brief every direction agent of round 3 received.
  - `directions/`: one folder per direction, each with its `direction.md`, `slides.json` and slides.

## View it

```bash
python3 -m http.server 4173 --directory plugins/felix-felicis/skills/sonorus/assets/example-outbox/prototype
```

Open `http://localhost:4173/` for the gallery. Each direction's "present" link plays it: arrow keys or click to advance, `f` for full screen.

## What each round taught the skill

| Round | Directions | Speaker feedback | Change in the skill |
|---|---|---|---|
| 1 | A Editorial, B Blueprint, C Post office | Creative, but far from the brand and the deck template. | Phase 2 collects the brand into `prototype/brand/` and works inside it. |
| 2 | D Komet, E Prozessmodell, F Farbfeld | Closer to the brand, but the slides do not read as a talk: no titles, no recognisable layout, little text for context. | Every slide sits in the template's frame (`frame.css`) and shows its storyboard headline; only the stage is free. |
| 3 | G Komet, H Modeler, I Isometrie | Good. | The reference result. |

The example predates three later rules: a short title plus a one-sentence claim instead of a full-sentence headline, at most two click states per slide, and one brief per round in `briefs/`.

The run also found that click transitions must start only after load, so screenshots show the requested state, and that the storyboard must plan the template's frame slides (cover, section breaks, closing).
