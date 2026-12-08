# G: Komet

**Concept:** Quiet, exact blue line diagrams on the template's light stage; the event is a small green comet, the one thing that moves: it travels the arrows on clicks, is lost at the break or the crash, docks in the outbox row, and fills the outbox as resting comets.

## Frame

- Every slide uses a frame from `/brand/frame.css` with markup copied from `brand/frame-demo/` (cover, section, content), linked as `<link rel="stylesheet" href="/brand/brand.css"><link rel="stylesheet" href="/brand/frame.css">`. Title, eyebrow, bar, progress, footer and logo are never restyled.
- Content slides: the headline from `STORYBOARD.md` verbatim as `.frame-title`, section as eyebrow, footer `08.12.2026 · NN · Section · n/N`, `--progress` on `<body>`.
- Cover and section add exactly one picture element: on the cover the comet crosses the mesh once along a white hairline and comes to rest at the right; on the section slide a thin blue outbox tray with the comet resting in it, above the ghost number.

## Stage

- Inside `<main class="frame-stage">` sits a fixed **canvas** of 1606×640 px, vertically centred (`top: 50%; translateY(-50%)`), with an inline SVG of the same size for line work and absolutely placed HTML for text. All coordinates in a slide are canvas coordinates; the comet's `offset-path` uses them too.
- Lots of air: a few large shapes, nothing decorative. The right third stays free where a later slide adds to the picture (slide 7 for slide 8).

## Palette

| Colour | Role |
|---|---|
| Blau `#335DE5` | All line work: 3px strokes, round caps and joins, radii 16–24px. Nodes and tables have white fill. Blue check circles for "it worked". `--blau-link` for code keywords and the key column header. |
| Grün `#00E676` | **Only the comet.** Never text, line or surface for anything else. |
| Schwarz `#1D1D1D` | Text. Quiet labels (`Datenbank`) at 62% mixed into white. |
| Grau `#F9F7F7` | The frame's ground; the stage is not filled. |
| "aus" | `color-mix(in srgb, #1D1D1D 28%, #F9F7F7)` for what never happens: dashed routes (`3 12`), a greyed `send()`, the comet's dotted fall line (`1 11`). |
| Fehler `#CD1839` | Only at the failure, always as an icon (× in a circle, lightning) or the word "Crash". Tint `#FBEEF0` behind a store that stayed empty. |

## Type

- Geist 600 for labels (34–36px), 700 for the one statement word on a picture (`ein Commit`, 40px), 800 for a big number (200px, −0.045em).
- Geist Mono for code (34px / 50px line height), table names (32px), columns and values (28px), timeline labels like `COMMIT`, `send()` (32px bold).
- Nothing below 28px. Words: the slide's **On the slide** line plus labels that name parts (Datenbank, Kafka, Versand …).

## Motif: the comet

- Drawn inline, not the logo file: SVG `viewBox="0 0 132 28"`, tapered tail with a green gradient (transparent → 60% → solid), round head `r=10` at (118, 14). The head is the anchor.
- Size via `--k`: 1.4 on content slides, 1.1 on the section slide, 1.9 on the cover, 0.6 when docked in a table row.
- Moves with CSS motion paths: element at `left: 0; top: 0` in the canvas, `offset-path: path(...)` in canvas pixels, `offset-anchor` on the head, `offset-rotate: auto` so the tail trails. At rest the tail breathes (`scaleX` 0.88 ↔ 1.04).
- States: **in flight** (on a route), **lost** (drops off a break along a dotted grey line and rests at 40% opacity), **docked** (small, in the lead cell of an outbox row), **many** (one resting comet per outbox row). On the cover, a white 2px ring around the head keeps it visible on the moving mesh.

## Clicks

- A click moves the comet or changes what happened to it; the diagram changes only as a consequence (a route breaks and goes grey and dashed, a node fills, a bracket closes, a store turns red with an ×).
- State styling uses `body[data-current-step="n"]`; transitions are gated by `body.is-ready` so `?step=…` screenshots show the end state. No own transitions on elements with `data-step`.
- Slides without clicks may play once when opened without `?step` (cover crossing, new outbox rows on slide 11); with `?step` they open at rest.

## Rules for a slide

1. Decide first where the comet is and in which state. A slide without the comet needs a reason.
2. One picture of few, large, thin-lined shapes; the comet is the only green.
3. Routes are straight or gently curved; a broken route has a gap, an × and turns grey-dashed behind the break.
4. Red only at the failure, always with "Crash" or an icon.
5. Check `?step=0` to `?step=all` at 1920×1080: nothing cut off or overlapping, no text below 28px, the title always visible.
