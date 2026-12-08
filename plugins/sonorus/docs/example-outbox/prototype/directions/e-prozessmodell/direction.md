# Direction E: Prozessmodell

**Concept**: The talk speaks BPMN: every content slide is a crisp section of a live Miragon modeler canvas, and the running instance, a green token, walks the sequence flow click by click, until it gets stuck, crashes or reaches its end event.

## CI and backgrounds

- Link `/brand/brand.css` in every slide (Geist, Geist Mono, palette variables, `.mesh`).
- **Content slides** are a modeler canvas: white ground with a dot grid (2px dots every 40px in `color-mix(in srgb, var(--blau) 22%, white)`), the green wordmark small (30px high) bottom right like a modeler's watermark (bottom left when the diagram fills the right edge).
- **Section breaks and big moments** sit on the template's animated `.mesh` (blue, black, green). There the diagram turns white, a single element fills the right half on a `#1D1D1D` disc so white lines keep their contrast over the green stops, the title is white Geist 800 on the left (the blue/black side), a short white bar sits above it (the template's section accent bar, in white because the gradient bar disappears on the mesh), the white wordmark bottom left. Cover and closing follow the same rule.
- Rhythm: canvas, canvas, mesh at each section start, canvas again, like the template alternates light content slides and mesh moments.

## Palette

| Role | Value | Use |
|---|---|---|
| Canvas | `#FFFFFF` + blue dot grid | ground of every content slide |
| Notation | `--blau` `#335DE5` | every shape and line: tasks, events, pools, flows, data stores, tables |
| Tint | blue mixed with white, 9–32% | a written row, the highlighted column, placeholder bars, the open (not yet closed) transaction |
| Text | `--schwarz` `#1D1D1D` | labels, code, numbers |
| Key word | `--blau-link` `#2447C2` | the one label that carries the claim (e.g. „ein Commit“), code keywords |
| Token | `--gruen` `#00E676` with a 5px `#1D1D1D` ring | the running instance, never text, never a line |
| Failure | `--fehler` `#CD1839` | only when something fails: error event, the word „Crash“, the dead token, the empty broker; always together with the lightning marker or the word |
| Never run | neutral grey (black mixed with white, 30–42%), dashed | tasks and flows that never execute after a failure |

Green appears only as tokens (plus the wordmark). Red appears only on slides where something breaks.

## Type

- Geist 700 for labels in shapes (40–52px), Geist 800 for big statements and numbers (150–240px), letter-spacing −0.02 to −0.045em on large sizes.
- Geist Mono for everything that is code or data: `COMMIT`, `send()`, `#4711`, table names, column names (min. 32px), cell values (36–38px), code annotations (48px).
- No text below 32px. Words are only the storyboard's **On the slide** words plus the names the **Picture** gives elements (pools, tables, Kafka).

## Motif: BPMN, simplified for a talk

- **Task / step** = rounded rectangle (rx 24–28, 4px blue stroke, white fill). A completed task may fill blue with white text.
- **Start event** thin circle, **end event** thick circle (8–9px), **intermediate event** double circle.
- **Sequence flow** solid 4px blue with a filled arrowhead; **message flow** dashed (14/10) with an open circle at the source and an open arrowhead at the target; **association** dotted.
- **Message event** = circle with an envelope: outlined when it catches (waiting), filled blue when it throws (sending).
- **The crash** = interrupting **error boundary event** (double circle in red with a lightning marker) on the edge of the task it kills, labelled in red.
- **„ein Commit“** = **transaction subprocess**: double border (outer 5px, inner 4px, 13px apart). Before it holds, it is a faint dashed outline.
- **Database, outbox growth** = **data store** (cylinder with three arcs). Tables are rounded boxes with a small data-store glyph in their header and mono cells; columns that do not matter are tinted bars.
- **External systems** (Kafka, Versand …) = pools: a rectangle with a name band on the left (horizontal label, a simplification of BPMN's rotated one) or a collapsed pool.
- **Code** = a BPMN **text annotation** (open bracket on the left) linked to the process with a dotted association.
- **Timer / time** = timer event (double circle with a clock face).
- **The token**: 44px green dot with a dark ring. A moving token is an HTML element with CSS `offset-path` along the exact sequence-flow path, so it travels the flow instead of jumping. It rests where the instance is: inside the start event, on the exit edge of a finished element, at the bottom left of an event it waits on (with a pulsing green ring). A dead instance turns red.
- On the mesh the notation is white on a black disc, one giant element (the outbox is a throwing message event: the „Postausgang“).

## How clicks move

- A click advances the instance: the token moves along its `offset-path` to the next rest point (`offset-distance` per `body[data-current-step]`, 900–1000ms ease).
- What the step writes appears with `data-step` (a row in a table, the „#4711“ in the data store, the boundary event).
- State changes are styled on `body[data-current-step="n"]`: a task completes (blue fill), flows tear (zigzag tear marks appear, the far part drops away and fades), a transaction closes (its double border draws itself via `stroke-dashoffset` on `pathLength="1"`), elements after a crash go grey and dashed, the broker turns red.
- Own transitions are only declared under `body.is-ready`, so `?step=N` and `?step=all` render the final state of that step without animation.
- Ambient motion only where it carries meaning: waiting tokens pulse, a growing data store scrolls its rows downward, the outbox's outgoing message flow crawls.

## Rules for a slide

1. Draw the slide's picture as a process fragment first; ask which BPMN element each object of the **Picture** is. Prefer the notation-correct element; simplify only labels and layout.
2. One diagram per slide on a 1920×1080 canvas, margins ≥ 100px, elements aligned to the 40px grid where possible.
3. Exactly one token story per slide (one moving token, or waiting tokens, never both moving).
4. Blue for everything drawn, black for words, green only for tokens, red only for failure with its marker or word.
5. No icon tiles, no gradient text, no glass, no shadows, no sparkles; hierarchy comes from size, weight and the notation itself.
6. Section breaks on the mesh, one giant white element, title left.
