---
name: sonorus
description: "Builds a talk in three gated phases: a persona-reviewed storyboard, clickable HTML prototypes of the whole deck, then the Slidev deck in your template. Resumes from the phase its files show."
disable-model-invocation: true
allowed-tools: Agent, Read, Write, Edit, Glob, Grep, Bash, AskUserQuestion
---

# Skill: sonorus

Build a talk in the order that produces good slides: the story first, then the pictures, then the template. Each phase ends on a **gate**, an explicit approval by the speaker, and writes a file the next phase starts from, so a run can stop after any gate and resume later.

| Phase | Writes | Gate |
|---|---|---|
| 1. Storyboard | `STORYBOARD.md` | the speaker approves the story arc and slide list |
| 2. Prototype | `prototype/` (clickable HTML deck) | the speaker approves the pictures in a browser |
| 3. Deck | the Slidev deck | the deck builds, validates and matches the prototype |

The template's layouts and components come in only in phase 3, since they pull a first draft towards text and cards. Its brand and slide frame (title, eyebrow, footer) shape phase 2, so the approved pictures fit the template.

## Step 1: Find the workspace and the phase

The workspace is the folder that holds `STORYBOARD.md` and `prototype/`: a path from `$ARGUMENTS`, else the current directory. Read the `status` in the frontmatter of `STORYBOARD.md` and resume where it points:

| Found | Resume at |
|---|---|
| no `STORYBOARD.md` | phase 1, from the start |
| `status: storyboard-draft` | phase 1, at the review loop |
| `status: storyboard-approved` | phase 2; with `prototype/directions/` present, at the direction review |
| `status: prototype-approved` | phase 3 |
| `status: deck-done` | report that the talk is done and ask what to change |

Tell the speaker in one line which phase you resume. A speaker who asks for a phase gets it once its input file exists.

## Step 2: Run the phase

Read the phase's reference in full before you start it, and only that one. Each ends on its gate.

- **Phase 1**: [`references/storyboard.md`](references/storyboard.md)
- **Phase 2**: [`references/prototype.md`](references/prototype.md)
- **Phase 3**: [`references/deck.md`](references/deck.md)

At a gate, ask the speaker with `AskUserQuestion` whether to approve, revise or stop. On approval, set the new `status` in `STORYBOARD.md`, then offer the next phase. Stopping after a gate is a normal end of a run.

## Rules for every phase

- **`STORYBOARD.md` is the single source of truth for content.** Slide order, titles and claims, the words on a slide, speaker notes and sources live there. When a later phase changes the story (a slide cut, merged or moved), change `STORYBOARD.md` first and the prototype or deck after it.
- **The speaker owns the talk.** Reviewers and subagents propose; the speaker decides. Every proposal that changes the story arc goes to the speaker before it lands.
- **Title, claim, picture.** The title names the slide, the claim states its point in one sentence, the picture shows it, and the speaker explains it. What would be a paragraph on a slide goes into the speaker notes.
- **Nothing invented.** Code, facts and names come verbatim from a source that was read; an example value or an own assessment is marked as one.
- **Material stays local.** The talk may be internal: build pictures from HTML, CSS, SVG and the speaker's own assets, and send nothing to image generation or other external services.
- **Subagents get a brief, not the conversation**: the files and rules they need by path, and the exact output to return.

## Summary

End every run with the phase reached, the files written, what the speaker approved, and the open points the next run starts from.
