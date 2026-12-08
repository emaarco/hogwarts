# F: Farbfeld

**Concept:** A Swiss poster per slide, built only from the brand's own surfaces: hard-edged full-bleed fields of Miragon blue, #F9F7F7, white and black split every slide, and the split itself is the story (database side vs. broker side, saved vs. waiting, number vs. table).

## How it uses the CI and the deck template

- `brand.css` is linked on every slide (`/brand/brand.css`): Geist, Geist Mono, the palette variables and `.mesh`.
- The template's two worlds stay recognisable: content slides live on light ground (#F9F7F7, white) with black text, and the animated mesh is reserved for one brand moment. In this direction the light ground is not a backdrop but one of the fields, set against a blue field.
- The mesh appears **only on the chapter slide "Die Outbox" (6)**, and only through the silhouette of a mailbox: the slide stays light like the template's section layout, the mesh is the picture. No other slide uses the mesh, the gradient or glass.
- Wordmark: unchanged file, white on a blue field (opening, slide 1) or blue on light (chapter slide 6). Content slides carry no logo; they are posters, not documents.

## Palette

| Field / role | Colour | Rule |
|---|---|---|
| The system that holds data (database) | Blue `#335DE5` | Blue leads: every slide has one blue field, usually the largest. |
| The other side, empty space, code | Grau `#F9F7F7`, Weiß | The counter-field. Text on it is black. |
| A second system or heavy object | Schwarz `#1D1D1D` | Broker field, table frames, arrows on light, highlight bars. Never `#000`. |
| The one thing that matters | Grün `#00E676` | One element per slide: a check, a bracket, one word or number **on blue**, a bar. Never text on white or grey. |
| Failure | Rot `#CD1839` | Only for a failure state, always with a word ("Crash") or an icon (the white ✕ in the empty slot). |

No tints, no opacity washes as decoration, no foreign hue. The only reduced opacity is the "greyed out" state of a step that never runs (`send()` on slide 3).

## Type

- Geist 700, tight tracking (−0.03 to −0.055em), line-height 0.8–1.0. Type is the main visual: hero numbers and words at 160–520px, labels at 56–128px.
- Geist Mono 500/700 for code, table rows and ids (40–84px).
- Nothing on a slide below 40px; the On-the-slide words only. Sentence case, no uppercase eyebrows, except `COMMIT` which is a keyword.
- Rotated type is allowed for one label that sits on a vertical element (slide 7: "ein Commit" along the bracket).

## Motif

1. **The field edge is the system boundary.** Split the 1920×1080 slide into two or three hard-edged rectangles (no gutters, no radius, no shadow). Whatever crosses the edge is a message between systems: the event arrow is white on blue and black on grey, one bar that changes colour at the edge.
2. **Thick geometry instead of icons:** bars of 16–32px, outlines of 12–24px, squares for services and broker slots, a white rectangle for the order card `#4711`, a polygon lightning, a bracket. No Lucide tiles, no illustrations.
3. **`#4711` travels:** the order appears as huge type (1), as a white card in the blue field (3), as `id = 4711` / `aggregate_id = 4711` rows (7).

## How clicks move

- Clicks change **fields and geometry**, not text: a station fills blue (COMMIT), a field turns red (broker), a bar breaks and its end falls (slide 1), a bracket closes and turns green (slide 7).
- Use `data-step` for what appears (card, lightning, rows, the break, the label) and `body[data-current-step="n"]` for colour and transform changes. Every own transition is scoped to `body.is-ready` so `?step=all` screenshots show the final state.
- Motion is short and physical: 300–700ms, ease-out for things arriving, ease-in for things falling. Continuous motion only where it carries meaning (slide 11: rows keep arriving in the table).

## Rules for a slide

1. One composition of 2–3 fields; the largest field is blue unless the slide is a chapter slide.
2. Put the claim in type at poster size; the diagram is the field layout plus at most a handful of thick shapes.
3. Exactly one green element. Green text only on blue and only at ≥ 88px bold.
4. Red only when something fails, always with its word or icon.
5. Margins: 96–140px from the slide edge for type; shapes may bleed off the edge when they mean "more than fits" (table on 11, mailbox post on 6).
6. Only the words of the storyboard's "On the slide" line, plus code, table rows and `#4711` where the picture names them.
7. No mesh outside the chapter slide, no gradient text, no glass, no shadows, no rounded cards, no icon grids.
