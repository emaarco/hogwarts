# Brief for round 3: frame + free stage

The speaker's feedback on round 2: the pictures were bold but the slides did not read as a talk. Missing were the slide titles, the recognisable layout of the deck template, and enough text to give each picture its context. Round 3 fixes that: **every slide sits in the template's frame and shows its headline; only the stage inside the frame is designed freely.** Aim for polished and calm: generous whitespace, clear hierarchy, refined detail, the quality of a top conference talk, not a poster experiment.

## Read

- Slide contract, folder layout and checks: [`references/prototype.md`](../../../../skills/sonorus/references/prototype.md) (sections "The prototype folder", "The slide contract", "Checks").
- Content: [`STORYBOARD.md`](../STORYBOARD.md). Build slides **0, 1, 3, 6, 7, 11**.
- Brand: `/brand/brand.css` (palette, Geist, `.mesh`), logos in `/brand/logo/`, rules in the `corporate-design` skill of the `miragon-brand` plugin (Farben, Logo, Typografie, Dos/Don'ts) and its `assets/anti-slop-ui.md`.
- Frame: `/brand/frame.css`, with working examples of all three frames in `brand/frame-demo/` (`cover.html`, `section.html`, `content.html`). Copy their markup exactly; do not restyle the frame (title, eyebrow, bar, progress, footer, logo). Link both stylesheets: `<link rel="stylesheet" href="/brand/brand.css"><link rel="stylesheet" href="/brand/frame.css">`.

## Frame per slide

| Slide | Frame | Eyebrow | Title | Footer | `--progress` |
|---|---|---|---|---|---|
| 0 | cover | Knowledge Sharing | Outbox Pattern, lead „Events, die nicht verloren gehen“ | (logo) | – |
| 1 | content | Einstieg | headline of slide 1 | 08.12.2026 · 01 · Einstieg · 1/2 | 8% |
| 3 | content | Das Problem | headline of slide 3 | 08.12.2026 · 02 · Das Problem · 1/3 | 23% |
| 6 | section | Kapitel 3 | Die Outbox, lead „Ein Postausgang in der eigenen Datenbank.“, ghost „03“ | – | – |
| 7 | content | Die Outbox | headline of slide 7 | 08.12.2026 · 03 · Die Outbox · 2/4 | 54% |
| 11 | content | Konsequenzen | headline of slide 11 | 08.12.2026 · 04 · Konsequenzen · 2/2 | 85% |

Headlines are the slide's `###` line in the storyboard, verbatim. Cover and section stay close to the frame demo; your direction may add one picture element to them (on the mesh or beside the ghost number), nothing more.

## The stage (content slides)

- The picture fills the stage (`<main class="frame-stage">`, about 1600×630 px below the title) and shows the headline's claim.
- Words on the stage: the slide's „On the slide“ line plus short labels that name the parts of the picture (Datenbank, Kafka, Versand, Relay …). Labels 28px or larger. No running text.
- Click states (`data-step`) as in the storyboard's „Clicks“; the title and frame are always visible from step 0.
- Brand: blue leads, green is the one accent (never text on light ground), #1D1D1D for text, status red #CD1839 only for the failure state and always with a word or icon, Geist and Geist Mono only, logo files unchanged.

## Deliver

Into your folder `directions/<your-folder>/`: `direction.md`, `slides/NN-<slug>.html` (NN = storyboard number, 00 for the cover), `slides.json` (title „Outbox Pattern“, sections from the storyboard, cover section „Cover“).

Check every slide and every click state with screenshots as the contract's "Checks" describe (server: `http://localhost:4173/`), Read each PNG, fix what fails, delete the screenshots. Edit nothing outside your folder. Return the folder path and one line describing the concept.
