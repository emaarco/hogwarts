# A: Editorial

**Concept**: The talk as a printed poster series: the words themselves are the picture, set huge in a black condensed grotesque, and every diagram is drawn with a few thick ink lines, with one hot red marking the one place to look.

## Palette

| Role | Value | Use |
|---|---|---|
| Ink | `#0F0F0D` | type, lines, filled blocks; background of section breaks |
| Paper | `#EFEBE1` | background of content slides; type on ink |
| Accent | `#FF3B14` | exactly one idea per slide: the break, the crash, the empty broker, the commit that holds, the growth |
| Ghost | `#C9C5BB` (on paper), `#3A3935` (on ink) | what is waiting, planned, inactive or did not happen. Opaque, never rgba, so overlapping lines don't leave darker joints |

No other colours. The accent never fills a large area: it is a line, a slot, a bolt or a single word.

## Typefaces (system only)

- **Display**: Helvetica Neue Condensed Black (`local("HelveticaNeue-CondensedBlack")`, fallback DIN Condensed, Impact), `line-height: 0.82`. Headline words, numbers, labels. Sizes 96–600px.
- **Counter-voice**: Didot italic (fallback Bodoni 72, Georgia), weight 400. The word that carries mood or state: *gespeichert*, *wartet*, *Die*, *nach 30 Tagen*. 84–200px.
- **Code**: SF Mono / Menlo, 42–76px. Code, column names, `send()`.
- **Folio**: Helvetica Neue Bold 28px, letter-spaced, top left at 120/64, the storyboard number followed by a 64×8 rule. The only small text on any slide.

## Motif

**Type as the node, a thick rule as the wire.** Words and numbers stand where a diagram would put boxes; 14–18px square-ended ink lines connect them. Containers are minimal outline drawings in the same stroke weight: a cylinder is a database, a stack of bars is services, a row of cells is a Kafka log, an arch with a slot is the outbox. Scale contrast is extreme: one element per slide is very large (200–600px); everything else gets out of its way. Things that run off the page (a post, the table rows) mean "keeps going".

## Click states

- Clicks **add or break** something; they never rearrange the layout. Elements appear in place with the 300ms opacity fade from `steps.js`.
- State changes are colour and stroke changes on `body[data-current-step]`: ink → ghost for "did not happen", ink → accent for the moment that matters, a black inversion (paper type on an ink block) for "this happened" (COMMIT, `orders.save(order);`).
- A bracket or line that "closes" moves its halves together (400ms, ease-out) and then turns accent.
- The last click always carries the accent, so `?step=all` shows the slide's point in red.

## Rules for a slide

1. Paper background for content slides, ink background for section breaks (inverted palette).
2. Margins: 120px left and right, folio at top 64px; nothing closer than ~60px to an edge unless it deliberately runs off the page.
3. One dominant element at ≥ 200px; no text under 28px; only the words of the storyboard's **On the slide** line, plus the folio number and code that the line itself contains.
4. Exactly one accent idea per slide. Everything else is ink or ghost.
5. Diagrams are drawn with inline SVG in 12–22px strokes, square caps, miter joins, no shadows, no gradients, no rounded corners (except the arch and cylinder curves).
6. Recurring characters keep their form across slides: `#4711` in display type, the database as an outline cylinder, Kafka as a row of empty cells.
7. Every element that a later slide builds on (slide 7 → 8) keeps its position; leave the space empty rather than filling it.
