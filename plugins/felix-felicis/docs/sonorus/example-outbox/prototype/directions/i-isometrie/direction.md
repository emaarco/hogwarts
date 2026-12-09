# I: Isometrie

**Concept:** Every system is a calm isometric object on a small white board (database as a stacked cylinder, Kafka as a log with slots, services as small stations, tables as slabs), and the event is one small green cube that the clicks move through the scene.

## Frame

- Every slide sits in a frame from `/brand/frame.css`, markup copied from `brand/frame-demo/` unchanged: `cover` (0), `content` (everything else), `section` (chapter breaks). Link `/brand/brand.css` and `/brand/frame.css`, nothing else.
- Content slides: eyebrow = section, title = the storyboard's `###` line verbatim, footer `08.12.2026 · NN · <Kapitel> · n/N`, `--progress` per slide.
- Only `<main class="frame-stage">` (1606×656 px, top at y=328) is designed. The scene is one inline `<svg class="scene" viewBox="0 0 1606 656">` at 1:1 scale, so 1 SVG unit = 1 slide pixel and label sizes stay true. Code or a big number may sit beside it as HTML.
- Cover and section get exactly one isometric object: on the cover a database with the green cube on top, right of the title on the mesh; on the section a mailbox with the green event half in its slot, in front of the ghost number.

## Projection

- True isometric (30°): screen x = (x − y)·cos30, screen y = (x + y)·0.5 − z. One light from the upper left: top face lightest, left (+y) face light, right (+x) face darker.
- Objects stand on thin white boards (14 px slabs) or tracks (8 px). Flows run along the iso axes; an L-turn keeps a long flow horizontal on the slide.
- Generous whitespace: one scene per slide, no more than ~5 objects.

## Palette

Faces are flat tints mixed from the palette, never a gradient, never a foreign hue.

| Role | Top | Left | Right | Edge (1.5 px) |
|---|---|---|---|---|
| Object (light) | #FFFFFF | blue 9 % in white | blue 20 % | blue 42 % |
| Track / soft | blue 10 % | blue 22 % | blue 34 % | blue 42 % |
| Accent (roofs, lids, data row) | blue 55 % | blue 80 % | #335DE5 | blue 90 % |
| **Event (only the event)** | #00E676 | green 86 % with #1D1D1D | green 72 % | green 55 % |
| Failure (only failure) | #FBEEF0 | red 12 % | red 22 % | #CD1839 |

- Shadows: #1D1D1D at 4–5 % opacity, flat, only under objects standing on the ground.
- Green appears only as the event cube (and the success check on a saved order card). Never text.
- Red #CD1839 only for the failure state and always with a word ("Crash", "wartet") or the × icon in a red circle.
- A blue data row (an order) is a blue cube; the event is the green cube. Data and event are told apart by colour alone, never by shape.

## Type and labels

- Labels: Geist 600, 32 px, #1D1D1D; technical names (`orders`, `outbox`, `COMMIT`, `send()`, `#4711`) in Geist Mono 600, 30 px. Nothing on the stage below 30 px.
- Every label sits at the end of a thin leader line: 2 px, #1D1D1D mixed 45 % into Grau, starting at a 5 px white dot with black ring on the object, an angled run and a 22 px horizontal tail.
- Something that never happens is muted (#1D1D1D 40 % in white), dashed, or struck through.
- Readable records (an outbox row, the saved order) are flat white cards (radius 14–16, 2 px blue-22 % border) next to the scene, never skewed text.
- Words on the stage: only the storyboard's "On the slide" line plus short labels that name parts.

## Clicks

- The event cube moves along the track with `transform: translate()` (600 ms, ease-in-out); on an L-shaped track two nested groups move one leg after the other. Movement is set by `body[data-current-step]` and transitions only under `body.is-ready`, so `?step=N` screenshots show the final position.
- Everything else appears with `data-step` (fade). A failing part swaps to its failure faces in place; a lost event turns into a dashed ghost cube where it stopped.
- Code lines on the stage follow the clicks: the active line gets a blue-10 % band with a 6 px blue bar, a line that never runs is muted and struck through.

## Building slides

The scenes are built from a few primitives (box, disc/database, cube, ghost cube, building, leader) so that faces, tints and line weights stay identical across slides. A new slide reuses those primitives and the face table above; it does not draw freehand shapes.
