# Direction B: Blueprint

**Concept**: Every slide is one sheet from the engineering drawing set of the order system: the architecture drawn in white and cyan ink on blueprint paper, and every failure marked the way an engineer marks a defect, with an orange revision cloud.

## Palette

| Role | Value | Use |
|---|---|---|
| Ground | `#0d3c70` | the paper; a soft lighter centre and darker vignette |
| Grid | `rgba(238,246,255,.08)` every 120px, `.035` every 24px | engineering grid, never stronger |
| Ink | `#eef6ff` | objects (databases, tables, boxes), headlines |
| Ink dim / faint | `rgba(238,246,255,.5)` / `.2` | secondary objects, construction and hidden lines, dimensions |
| Cyan | `#5fd6ff` | what flows and what holds: events, the commit, identifiers, the active row |
| Warning orange | `#ff8c2b` | failure only: breaks, crash, empty broker, overflow, revision clouds |
| Signal green | `#7dffb2` | a single check mark where the storyboard asks for one |
| Plate | `#114783` | opaque fill for cards that sit on top of a drawing |

Orange never decorates. If nothing fails on a slide, there is no orange on it.

## Typefaces

- **Display**: Avenir Next Condensed (fallback Avenir Next, Helvetica Neue), weight 500–700. Headlines, labels, the big number. Condensed reads like technical lettering.
- **Mono**: SF Mono / Menlo. Code, identifiers (`#4711`, `id`, `COMMIT`), table cells, zone labels, sheet number.
- Sizes at 1920×1080: big title or number 170–270px, headline 84–88px, label 56–76px, code and cells 34–44px, header cells and zone labels never below 28px.

## Motif

- **The sheet**: a double drawing frame (inset 24px and 64px) with zone numbers 1–8 and letters A–D in the band, centring triangles on each edge, and a title block bottom right (envelope glyph, sheet number `NN / 12`). The frame script in every slide draws it from `data-sheet`; `data-frame-gap="x1,x2"` opens the bottom edge where something grows off the sheet.
- **Drawing conventions**: oblique or orthographic views; dash-dot centre lines through symmetric objects; dashed hidden lines for what is inside or not there yet; dimension lines with extension lines and arrowheads or ticks; detail frames with corner brackets; the section number in a circled balloon.
- **Recurring objects**: the database is always a cylinder with faint disk arcs; Kafka is a tall segmented log; the order is a plate-filled card `#4711` in mono; a table is a ruled grid with mono cells and faint bars for columns that do not matter.
- **Revision cloud**: a scalloped orange outline (`class="cloud" data-cloud="cx,cy,rx,ry,bumps"`) around the place where it breaks.
- Words: only the storyboard's **On the slide** words; zone letters, numbers and the sheet number are the drawing's furniture.

## How clicks move

- A click **drafts** the next piece onto the sheet: elements with `data-step` fade in (300ms), and lines with `class="pen" pathLength="100"` draw themselves like a pen stroke (1.1s).
- A click that breaks something changes state with `body[data-current-step="n"]`: the intact cyan line turns into a faint dashed ghost, a break symbol (two zig-zags) and a revision cloud appear, the dead element greys to 30% opacity.
- Order inside a slide follows time: first what succeeds (cyan), then what fails (orange), then the consequence.
- `?step=all` must show the complete drawing with every annotation.

## Rules for a slide

1. One SVG layer, 1920×1080 user units, inside the inner frame (64px to 1856px, 64px to 1016px); keep the title block corner (1536–1856 × 936–1016) clear.
2. The picture is a drawing of the system, never bullet text. Each slide shows one object or one flow at a scale that fills the sheet.
3. Stroke weights: 5px for flows and emphasis, 3px for objects, 1.5px for dimensions, centre and hidden lines.
4. Cyan for what holds, orange for what fails, white for what simply exists. No other colours.
5. An identifier keeps its look everywhere: `#4711` in mono, cyan in a headline, white on a card.
6. A slide built on an earlier one keeps the earlier objects at the same place and scale (slide 7 leaves the right side as faint dashed placeholders for the relay and Kafka of slide 8).
7. Text below 28px is not allowed; zone labels are the smallest text at 28px.
8. No network resources: system fonts, inline SVG and CSS, small inline scripts for repeated geometry only.
