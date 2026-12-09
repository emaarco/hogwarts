# Phase 1: Storyboard

Turn the speaker's topic and material into an approved `STORYBOARD.md`: the story arc, every slide with its purpose and picture idea, the timing and the sources. No slide is designed in this phase.

## 1. Collect the brief

Read what the speaker handed over: `$ARGUMENTS`, files or folders they named, linked repos or documents. Then ask with `AskUserQuestion` for what is still missing of these, in one round where possible:

- **Audience**: who sits there and what they already know.
- **Length**: the talk's minutes, and whether questions come during or after it.
- **Takeaway**: the one sentence the audience should repeat afterwards.
- **Occasion**: knowledge sharing, conference talk, workshop, pitch.
- **Language** of the slides and of the speaker notes.
- **Sources**: material the talk must use or cite.
- **Brand**: the corporate design or deck template the slides must fit, if any.

## 2. Draft the storyboard

Draft it yourself in the main conversation, the strongest model of the run, from the template in [`../assets/storyboard-template.md`](../assets/storyboard-template.md). Write it to `STORYBOARD.md` in the workspace with `status: storyboard-draft`.

- **Arc first.** Pick the arc that fits the takeaway (problem, attempt, insight, result; or question, journey, answer) and name its sections before you list slides.
- **Frame slides** where the template has them: a cover, a section break per section, a closing.
- **One idea per slide**: a **title** of at most five words and a **claim**, one sentence of at most twelve words that states the slide's point.
- **A picture idea per slide**: what the audience sees, described as a scene (a diagram, a contrast, a number, a before/after), not as a layout. One picture that changes across slides, its parts in fixed positions, beats a new picture per slide; a concrete example (one order, one click, one team) beats an abstraction.
- **On-slide words** stay at a handful; the speaker-notes gist holds the explanation.
- **Timing** per slide adds up to the talk's length minus questions, with a buffer of about ten percent.
- **Sources** are listed per slide here and shown together on a references slide at the end. Open every link; on a 403 (often bot protection) or a 404 (perhaps a private repo) ask the speaker.

## 3. Review loop with personas

Each round launches four **fresh** reviewer agents in parallel, one per persona below. Each gets exactly: its persona brief, the absolute path of `STORYBOARD.md`, the brief from step 1, and the finding format. It gets no earlier findings and no round number.

**Personas:**

- **Newcomer**: belongs to the audience with the least prior knowledge. Flags every jump the story does not explain, every term used before it is introduced, and every slide where they would lose the thread.
- **Domain expert**: knows the subject deeply. Flags wrong or weakened claims, missing caveats, outdated facts, sources that do not support their slide, and the question they would ask in the Q&A that the talk should answer first.
- **Didactics coach**: judges the learning path. Flags a missing hook, an arc that does not build to the takeaway, slides carrying more than one idea, too little repetition of the core message, and timing that crams the important part.
- **Designer**: judges whether each slide can become a picture. Flags slides whose picture idea is really a bullet list, slides that would need a paragraph on screen, and runs of slides that would look the same.

**Finding format** (each reviewer returns a list, empty if it finds nothing):

- **id**: the persona and a number (`newcomer-1`)
- **severity**: `High` (the talk fails its audience here), `Medium` (clearly weaker than it should be), `Low` (polish)
- **where**: the slide number or section
- **problem**: one sentence
- **proposal**: the concrete change

After each round:

1. Show the speaker the findings of the round, grouped by slide, High first.
2. Apply High and Medium findings that serve the takeaway. When two personas contradict each other, decide by the brief from step 1 and note the call. Findings that change the arc (a section added, cut or reordered) go to the speaker first.
3. Record the round in the **Review log** of `STORYBOARD.md`: each applied finding in one line, each rejected one with its reason.

**Consensus** is a round where no persona returns a High or Medium finding. Stop at consensus, at the speaker's word, or after **4 rounds**. At the cap, tell the speaker plainly which findings stay open.

## 4. Gate

Present the story arc, the slide count and the total timing, and link `STORYBOARD.md`. Ask with `AskUserQuestion`: approve, revise (the speaker says what), or stop. On approval set `status: storyboard-approved`.
