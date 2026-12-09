# C: Post office

**Concept**: The outbox is a real post office: orders are index cards, events are stamped envelopes, the database is a wooden sorting cabinet, Kafka is the delivery van, and every success or failure is a rubber stamp.

## Palette

| Role | Colour | Use |
|---|---|---|
| Paper | `#efe5cf`, light `#f8f1e2` | slide ground (with SVG grain), cards, envelopes, forms |
| Kraft | `#c19567`, dark `#7c5432` | section-break ground, index tabs, luggage tags (`#e3c58d`) |
| Wood | `#5b3a21` to `#8a5d36`, holes `#170e07` | the sorting cabinet (= database) |
| Ink | `#1d2742` | all text, outlines, postmarks |
| Postal red | `#c4302b` | routes, letterboxes, stamps, failure, the "ein Commit" clamp |
| Stamp green | `#2e6b45` | success stamps only (gespeichert, COMMIT, check marks) |
| Brass | `#c09a48` | label plates on drawers, slot rims, the highlight ring around a field |
| Muted | `#9a8a70` | dead routes, empty postmarks, greyed states |

Red means "broken or binding", green means "stored". Never both on one object.

## Typefaces (system only)

- **Display**: Rockwell Bold (fallback Georgia). Headlines, big numbers, stamp text, order numbers.
- **Typed**: American Typewriter. Tags and running words in German.
- **Code and columns**: Courier New Bold. Code, table names, column names and values, `send()`.
- **Stamp numerals**: DIN Condensed Bold. Short all-caps stamps like `COMMIT`.

Sizes: nothing below 38px; labels 50–60px, stamps 64–92px, big numbers 200px+.

## Motif

- **Airmail edge**: red/ink diagonal stripes, 20px top and bottom on every slide; all four sides (30px) on section breaks, so the slide reads as an envelope.
- **Sorting cabinet = database**: dark wooden pigeonholes; tables are compartments with brass label plates in Courier.
- **Index card = row in a business table** (`#4711`, red left edge, ruled lines).
- **Envelope = event / outbox row**: the postage stamp is the `id`, the address lines are the columns, the empty dashed postmark is `sent_at = null`.
- **Red letterboxes = consumers**, **delivery van = Kafka** (name painted on the side), **dashed red line = the mail route**.
- **Rubber stamps** carry verdicts: double border, slight rotation, ink texture from the `#ink` SVG filter (speckle + displacement). Postmarks (rings and wavy cancellation lines, no text) decorate section breaks.

## How clicks move

- Stamps **land**: class `lands` scales from 1.7 to 1 with a small overshoot, like a stamp hitting paper.
- Cards and envelopes **drop in** to their compartment: class `drops` slides down 70–90px into place.
- Breaks and failures change the scene through `body[data-current-step="n"]`: routes fade to muted, the van turns red, a falling envelope tumbles off the route, the clamp draws with `stroke-dashoffset`.
- Every state the last click needs must hang on an element with `data-step` (an invisible one if needed), or `?step=all` never reaches it.
- Each slide sets `body:not(.ready) * { transition: none }` and adds `.ready` two frames after `DOMContentLoaded`, so `?step=N` opens in its final look instead of mid-fade (screenshots otherwise catch the 300ms opacity transition from `steps.js`).

## Rules for a slide

1. One physical scene per slide, built from the motif objects above; the technical term sits *on* the object (plate, stamp, van side, address line), never in a caption beside it.
2. Only the words of the storyboard's "On the slide" line, plus the name painted on an object when the scene needs it to be readable (Kafka on the van).
3. The same object keeps the same look across slides: `#4711` is always a red-edged index card, the outbox row is always the stamped envelope.
4. Text stays horizontal and upright except stamps (±3–9°) and cards (±4°).
5. Keep at least 80px from the edges and the airmail stripes; leave negative space instead of filling it with decoration.
6. Copy the base `<style>` block and the `#ink` filter from an existing slide; no network, no images, only inline SVG and CSS.
