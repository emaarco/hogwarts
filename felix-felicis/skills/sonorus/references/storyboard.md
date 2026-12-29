# Phase 1: Storyboard

Turn the speaker's topic and material into an approved `STORYBOARD.md`: the story arc, every slide with its claim and picture idea, the timing and the sources. No slide is designed in this phase.

## 1. Collect the brief

Read what the speaker handed over: `$ARGUMENTS`, named files or folders, linked repos or documents. Then ask with `AskUserQuestion`, in one round where possible, for what is missing: **audience** and what they know, **length** and when questions come, the **takeaway** (the one sentence the audience repeats afterwards), the **occasion**, the **language** of slides and notes, the **sources** to use, and the **brand** or deck template.

## 2. Draft the storyboard

Draft it yourself, in the main conversation, from [`../assets/storyboard-template.md`](../assets/storyboard-template.md), and write it to `STORYBOARD.md` with `status: storyboard-draft`.

- **Arc first.** Pick the arc that fits the takeaway and name its sections before listing slides. Before a talk proposes a change, one slide shows what today costs and the next names the solution; then each step from A to B gets its own slide.
- **Frame slides** where the template has them: cover, section breaks, closing.
- **One idea per slide**: a **title** of at most five words and a **claim**, one sentence of at most twelve words. A slide that repeats the next one is merged into it.
- **One continuous picture.** Name the talk's core idea in the speaker's words and find one picture that shows it, with a **legend** (which part stands for which concept). Its first slide builds it part by part; later slides change it in place. Every element, the running example too, is a part of that picture's own kind. A concrete example (one order, one team) beats an abstraction.
- **Few words.** The **On the slide** line holds a handful; the explanation goes into the speaker notes. Numbers say what the audience or company gains, not only the output. Names are written exactly as in the source (a tool as its repository).
- **Timing** adds up to the length minus questions, with about ten percent buffer.
- **Sources** are listed per slide and shown together on a closing references slide as pictures (screenshot or cover, kind, title, short link). Open every link; on a 403 or 404 ask the speaker.

## 3. Review loop with personas

Each round launches four **fresh** reviewer agents in parallel. Each gets its persona, the path of `STORYBOARD.md`, the brief from step 1 and the finding format, and no earlier findings.

- **Newcomer**: flags every jump the story does not explain and every term used before it is introduced.
- **Domain expert**: flags wrong or weakened claims, missing caveats, sources that do not back their slide, and the Q&A question the talk should answer first.
- **Didactics coach**: flags a missing hook, an arc that does not build to the takeaway, slides with more than one idea, and timing that crams the important part.
- **Designer**: flags slides whose picture is really a bullet list, slides that need a paragraph on screen, and runs that would look the same.

**Finding**: `id` (`newcomer-1`), `severity` (`High`: the talk fails its audience here; `Medium`: clearly weaker than it should be; `Low`: polish), `where`, `problem` in one sentence, `proposal`.

After each round, show the findings by slide, High first. Apply High and Medium findings that serve the takeaway; findings that change the arc go to the speaker first; between contradicting personas the brief decides. Log each applied finding in one line and each rejected one with its reason in the **Review log**.

Stop at **consensus** (no High or Medium), at the speaker's word, or after **4 rounds**, and name the findings that stay open.

## 4. Gate

Present the arc, the slide count and the timing, and link `STORYBOARD.md`. Ask with `AskUserQuestion`: approve, revise or stop. On approval set `status: storyboard-approved`.
