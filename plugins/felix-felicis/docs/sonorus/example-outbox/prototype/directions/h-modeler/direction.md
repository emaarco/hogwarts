# Direction H: Modeler

**Concept**: Every content slide sits in the template's frame, and its stage is a calm Miragon Modeler canvas: a white card with a dot grid on which the talk is drawn in BPMN, and a green token, the running instance, moves along the flow click by click.

## Frame

- Every slide uses `/brand/frame.css` unchanged: cover (mesh, eyebrow, title, lead, white wordmark), section (ghost number, bar, title, lead) or content (progress bar, gradient bar, eyebrow, headline, footer). The markup is copied from `brand/frame-demo/`.
- The headline is the storyboard's `###` line, verbatim. With a two-line headline the stage is **1606 × 656 px** (top left at 157/327).
- Cover and section get exactly one picture element: on the cover a large throwing message event (white double ring on a `#1D1D1D` disc, white envelope) with the green token resting on its lower right; on the section break the outbox as a blue BPMN data store with a blue envelope, standing on the ghost number.

## The stage: a modeler canvas

- `.canvas` fills `.frame-stage`: white `#FFFFFF`, 1.5px border `#E6E2E2` (the modeler's line role), radius 16px, dot grid `#E3DFDF` (1.6px dots every 32px). No shadow, no glass.
- One inline SVG per slide with `viewBox="0 0 1606 656"` at 1:1, so every font size in the SVG is the size on the 1920×1080 slide. The token is an HTML element in the same coordinate space.
- Things may run out of the canvas edge (the card clips them): that is how growth is shown (slide 11).

## Palette

| Role | Value | Use |
|---|---|---|
| Notation | `#1D1D1D`, 3px | contour of tasks, events, pools, data stores, tables, annotation brackets — as the Modeler draws elements |
| Flow | `--blau` `#335DE5` | sequence flows (3.5px, filled arrowhead), message flows (dashed 12/9, open circle and open arrowhead) |
| Done / highlight | fill `#EEF1FD`, stroke `--blau` | a completed task (the Modeler's selection), a highlighted table column |
| Key word | `--blau-link` `#2447C2` | the one label that carries the claim („ein Commit“), code keywords |
| Structure | `#8F8A8A` | associations (dotted), table grid, things that never run (dashed) |
| Quiet text | `#6B6666` | column names |
| Token | `--gruen` `#00E676`, 4px `#1D1D1D` ring, 40px | the running instance; never text, never a line |
| Failure | `--fehler` `#CD1839`, tint `#FBEEF0` | only for the failure state: error boundary event with lightning and the word „Crash“, the dead token, the empty broker with an × badge |

Green is only the token (and the frame's own progress and bars). Red appears only where something breaks, always with a word or icon.

## Type

- Geist 600 for labels in shapes (32px), Geist 700 for pool names (36–40px), Geist 800 for a big number (168px, letter-spacing −6).
- Geist Mono for code, table and column names, cell values and event names (28–36px).
- Nothing on the stage below 28px. Words are only the storyboard's **On the slide** line plus short labels naming the parts (Datenbank, Versand, Kafka, orders, outbox …). On-the-slide sentences live in BPMN **text annotations** (open bracket, dotted association to the element they describe).
- SVG text rules must be scoped as `.diagram .x`, otherwise `.diagram text` (Geist) wins over a single class.

## Motif: BPMN as the Modeler draws it, simplified for the room

- **Task / step**: rounded rectangle (rx 16), 260×120–140.
- **Events**: start = thin circle; end = thick circle (`style="stroke-width:8"`, an attribute loses against the class); message end event = thick circle with filled envelope; throwing intermediate message = double circle with filled envelope.
- **The crash**: interrupting **error boundary event** (red double circle with a filled lightning) on the bottom left edge of the task it kills, labelled „Crash“ in red.
- **„ein Commit“**: **transaction subprocess**, double border in blue (4.5px outer, 3px inner, 13px apart). While it is open it is a dashed grey outline; it closes by drawing its double border (`pathLength="1"`, `stroke-dashoffset` 1 → 0).
- **Database, outbox**: **data store** (cylinder with two extra arcs). Tables are rounded boxes with a small data-store glyph and the table name in the header, mono columns; columns that do not matter are grey placeholder bars.
- **External systems** (Versand, Rechnung, Lager, Kafka): collapsed pools, square corners, name centred or top left; message flows end on their edge.
- **Code**: a text annotation holding the code in Geist Mono, associated with the process.
- **Lost connection**: the message flow tears: zigzag tear marks, the part behind it turns grey and drops slightly.

## How clicks move

- A click advances the instance: the token travels along its `offset-path` (the exact sequence-flow path in canvas coordinates) to the next rest point; `offset-distance` per `body[data-current-step]`, 950ms ease.
- Rest points: inside the start event, on the exit edge of a finished task, on the lower right of an end event (like a badge). A dead instance turns red where it stopped.
- What a step writes appears with `data-step` (a table row, the data store, the boundary event, an annotation). State changes are styled on `body[data-current-step]`: a task completes (blue tint), the transaction closes, elements that never run go grey and dashed, the broker turns red.
- Own transitions are declared only under `body.is-ready`, so `?step=N` and `?step=all` render the final state without animation.
- One token story per slide. No ambient motion.

## Rules for a slide

1. Ask first which BPMN element each object of the storyboard's **Picture** is; prefer the notation-correct element, simplify labels and layout only.
2. One diagram per stage, at least 16px from the canvas edge (except deliberate run-outs), elements aligned on a 10px grid.
3. Black contours, blue flows, green token, red only for failure with its word or icon.
4. No icon tiles, no gradient text, no glass, no shadows, no sparkles; hierarchy comes from size, weight and the notation itself.
5. Calm: generous whitespace on the canvas, at most one highlight per state.
