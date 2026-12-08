# Phase 3: Deck

Translate the approved prototype into the Slidev deck built on the speaker's template. The prototype says what each slide looks like; the template says how to build it. Every slide of the deck ends as close to its prototype screenshot as the template allows, with the explanation in the speaker notes.

## 1. Find the deck and its rules

1. Ask the speaker where the deck lives, if `$ARGUMENTS` does not say: an existing Slidev deck, or a new one to scaffold from their template. Scaffold a new one with the template's own scaffolder (its README names it); fall back to `npm init slidev@latest` only when the speaker has no template.
2. Read the template's **rendering truth** before you write a slide: its `CLAUDE.md` or `README.md`, its slide-authoring skill if it ships one (for example a `slides` skill), its layouts, its components and its validator. The layouts, components, brand rules and checks you may use are whatever those files list now.
3. Note the template's commands for the dev server, the production build and the validator (`package.json` scripts).

## 2. Map pictures to components

The prototype's frames map to the template's own layouts (cover, section, the content layout with its title), so only the stage needs mapping. Write `prototype/deck/mapping.md` before you migrate a slide. List every **recurring picture** in the prototype (a motif used on several slides: a timeline, a big-number reveal, a before/after split, an annotated diagram) and map each to one of:

1. **A template layout or component** that renders it faithfully.
2. **A new reusable Vue component** in the place the template reserves for deck-specific components, taking the slide's content as props and slots and its click states from Slidev's `v-click`. Build one component per picture, used by every slide that shows it.
3. **A diagram file** (an SVG, an Excalidraw or Mermaid diagram if the template supports them) for a one-off picture.

When the template's rules rule a picture out, the template wins: pick the closest form it allows, note the loss in `mapping.md`, and show it to the speaker at the gate.

## 3. Build section by section

Build one section of the storyboard at a time and close it before the next:

1. For each slide, pick the layout and components from `mapping.md`, put the on-slide words from `STORYBOARD.md`, and turn every `data-step` of the prototype into a Slidev click.
2. Write the speaker notes from the slide's **Speaker notes** in `STORYBOARD.md` into Slidev's note comment at the end of the slide. Text that the prototype left out of the slide stays in the notes.
3. Run the template's production build and its validator. A section is **closed** when both are green.
4. Screenshot each slide of the section from the dev server at 1920×1080 in its last click state and compare it with `prototype/deck/screenshots/`. Fix slides whose picture lost its message; note smaller differences for the gate.

## 4. Gate

Summarise for the speaker: the deck's path and how to run it, the components added, the pictures the template changed (from `mapping.md`), and the build and validator results. Ask with `AskUserQuestion`: approve, revise (the speaker names slides), or stop. On approval set `status: deck-done` in `STORYBOARD.md`.
