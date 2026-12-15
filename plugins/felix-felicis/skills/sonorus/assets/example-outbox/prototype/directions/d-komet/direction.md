# D: Komet

**Concept:** The event is a small green comet. It flies out of the database toward the services, gets lost in the crash, is stored safely in the outbox, and multiplies into millions of rows. The audience follows this one thing through the whole talk.

## CI frame and backgrounds

- Link `/brand/brand.css` for Geist, the palette variables and `.mesh`. The slide sets no other fonts or colours.
- **Big moments use the mesh** (`<div class="mesh">` as the first child of `body`): the opening (1), chapter openers (6) and the closing (12). On the mesh, objects are **solid `#1D1D1D` shapes with white line work** (4–6px). That keeps the comet and the text readable wherever the moving mesh turns green. The white wordmark (`/brand/logo/miragon-logo-weiss.svg`, unchanged, 40px high) sits bottom left at 140/76px.
- **Explanation slides are light**: white ground, black text, precise **blue line work** (`#335DE5`, 3–4px, round caps). Quiet surfaces such as code panels and database interiors use Grau `#F9F7F7`. The template's short gradient accent bar (72×7px, `--gradient-brand`) sits top left at 120/72px.
- Chapter openers on the mesh borrow the section layout's faint ghost chapter number (white, 6% opacity, top right) and a short white bar over the title.

## Palette use

| Colour | Role |
|---|---|
| Blau `#335DE5` | All line work on light slides, nodes, table frames, the highlighted key column. `--blau-link` for keywords in code and the key column header. |
| Grün `#00E676` | **Only the comet** and its traces (debris, docked comets). Never text, never a line or surface for anything else. |
| Schwarz `#1D1D1D` | Text on light slides; object fill on the mesh. |
| Grau `#F9F7F7` | Code panel, database interior. |
| Weiß | Text and line work on the mesh; cards. |
| Fehler `#CD1839` | Failure states only, always with a word ("Crash") or an icon (circle with ×). Tint `#FBEEF0` behind a failed store. |
| Greyed out | `color-mix(in srgb, #1D1D1D 30%, #FFF)` for something that never happens (e.g. `send()` after the crash). |

Blue tints are mixed from `--blau` with `color-mix()`, never a new hex.

## Type

- Geist 800 for big statements (210–250px, letter-spacing −0.035 to −0.045em), Geist 600–700 for labels (40–64px).
- Geist Mono for code (48px), table names (36px), column names and values (28px), and technical labels such as `COMMIT` and `send()` (40px bold).
- Nothing below 28px. Only the words of the slide's **On the slide** line, plus values the picture needs (`#4711`, a row's values).

## Motif: the comet

- Drawn in-line, not the logo file: a 240×48 SVG with a tapered tail (green gradient from transparent to solid) and a round head (r 14). Head at (214, 24) is the anchor.
- It moves with CSS motion paths: `offset-path: path(...)` in slide pixels on an element at `left: 0; top: 0`, `offset-anchor` on the head, `offset-rotate: auto` so the tail always trails. Scale with `--k` (1.6 on the opening, 1.25 on the mesh, 1 on light slides, 0.45–0.6 when docked in a table).
- At rest the tail breathes slightly (`scaleX` 0.9 to 1.04). It is the one thing that moves on a light slide.
- Its story states: **in flight** (on a line between systems), **lost** (falls away from a break, or bursts into fading green dots at a crash), **stored** (parked inside a box or a table row), **multiplied** (one per row, a stream of new ones arriving).

## How clicks move

- Every click moves the comet or changes what happened to it: it flies to the next station, breaks off, docks. The diagram around it changes only as a consequence: a node fills, a line goes dashed and grey, a bracket closes, a store turns red.
- State-driven motion uses transitions on `body[data-current-step="n"]` and is always gated by `body.is-ready`, so `?step=all` and screenshots show the end state without mid-animation frames. Never put your own transitions on an element with `data-step` (steps.js overrides its `transition`).
- Ambient loops (comet flying on slide 1, rows pushing down on slide 11) use negative `animation-delay` so that the first frame already shows a telling moment.
- Slides without clicks may play an arrival when opened by the player without `?step` (a `play-entrance` class on `<html>`). With `?step` they open in the resting state.

## Rules for a slide

1. Decide first where the comet is and what state it is in. If a slide has no comet, it needs a reason.
2. One picture, built from a few large shapes; the comet is the only green on the slide.
3. Light slide or mesh: mesh only for openings, chapter openers and the close; everything that explains is light.
4. Lines between systems are the comet's routes. They stay straight or gently curved; breaks are jagged, lost routes are dotted.
5. Red appears only when something fails, and always with "Crash", an × icon or a word from the storyboard.
6. Leave the space a later slide fills empty (slide 7 keeps its right third free for slide 8).
7. Check `?step=0` through `?step=all` at 1920×1080: nothing cut off or overlapping, no text below 28px.
