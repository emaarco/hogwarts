# Brief, round 2: the whole deck in A

The speaker chose **A · Seekarte**. Build all 7 slides into `deck/`.

## Feedback from round 1, binding

- No meta lines on a slide: no "Vorschlag", "Stand", "Regel", no 1-2-3 bar, no "Logbuch" label. Such remarks go into the notes.
- Each measurable goal says what the company gains (as written in `STORYBOARD.md`).
- Tools are written as their repositories, in mono: `deploy-cli`, `pipeline-templates`, `service-catalog`.

## Shared elements

- The boat, the dashed route and the buoys are one drawing, reused on slides 1, 2 and 7 at the same scale.
- Goal card: white, soft shadow, radius 16px, heading "Das wollen wir erreichen" with a target icon; each goal a large blue number, a row of empty boxes under it and one line of text.
- Slides 3–5 share one layout: focus points left, goal card right.

## Numbering

| File | Storyboard | Section | Footer |
|---|---|---|---|
| `slides/01-cover.html` | 1 | Auftakt | none (cover) |
| `slides/02-leitidee.html` | 2 | Auftakt | `Ziele · Auftakt · 2 / 7` |
| `slides/03-werkzeuge.html` | 3 | Ziele | `Ziele · Werkzeuge · 3 / 7` |
| `slides/04-wissen.html` | 4 | Ziele | `Ziele · Wissen · 4 / 7` |
| `slides/05-erkunden.html` | 5 | Ziele | `Ziele · Erkunden · 5 / 7` |
| `slides/06-zustaendigkeiten.html` | 6 | Zuständigkeiten | `Ziele · Zuständigkeiten · 6 / 7` |
| `slides/07-schluss.html` | 7 | Zuständigkeiten | none (closing) |
