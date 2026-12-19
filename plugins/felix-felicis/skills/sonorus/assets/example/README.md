# Example: Unser Kurs fürs nächste Quartal

A reference run of `/sonorus` phases 1 and 2: a six-minute German goals talk of a team, in the Miragon corporate design. It re-creates a real run; team, goals, names and numbers are invented.

- [`STORYBOARD.md`](STORYBOARD.md): the storyboard with its continuous picture (a sea chart) and legend. The review log holds the speaker's feedback per round.
- [`prototype/`](prototype/): what phase 2 leaves behind.
  - `brand/`: brand basics and the template's frame as `frame.css`, with a demo per frame in `frame-demo/`.
  - `briefs/`: the brief each round of agents got.
  - `directions/`: round 1, three directions on slides 2, 3 and 6.
  - `deck/`: round 2, the chosen direction on all 7 slides.

## View it

```bash
python3 -m http.server 4173 --directory plugins/felix-felicis/skills/sonorus/assets/example/prototype
```

Open `http://localhost:4173/` for the gallery; "present" plays a deck (arrow keys or click, `f` for full screen).

## What the run taught the skill

| Feedback | Rule |
|---|---|
| "Vorschlag", "Stand", "Regel" lines and a 1-2-3 bar cluttered the slides. | No meta lines on a slide; they go into the notes. |
| "5 Funktionen" says what we do, not what it brings. | Numbers say what the audience or company gains. |
| Tool names drifted from their repositories. | Names come verbatim from the source. |
| A "Leitidee" slide repeated the overview after it. | A slide that repeats the next is merged into it. |
| Slides showed everything at once. | Clicks build context first, then the result. |
| Feedback to a fresh agent lost its scripts and choices. | Feedback goes to the agent that built the slides. |
