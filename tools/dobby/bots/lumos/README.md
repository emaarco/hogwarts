# 💡 Lumos

> *"Lumos!": a small light at the tip of the wand.*

## The name
*Lumos* lights the tip of the wand: just enough to see the next step in a dark corridor, not the whole castle. With dozens of open PRs and hundreds of issues, another long list doesn't help. Lumos shows the **one** thing that is worth doing now.

## The problem it solves
*In short: Lumos is about the owner's own work ("what do I do today?"). What other people left lying in the owner's repos is Hedwig's.*

Starting something new feels productive, but every half-finished PR and workspace slows everything else down. Waiting reviews pile up, and issues stay open long after a PR fixed them. Lumos weighs the current workload before it suggests anything, and prefers finishing over starting.

## How it works
1. **Take stock** every weekday morning:
   - the owner's own open PRs (red, conflicting, waiting for review, approved but not merged)
   - reviews requested from the owner
   - assigned issues and active Orca workspaces
   - open questions from the other bots
2. **Traffic light** ([memory/wip-policy.md](./memory/wip-policy.md)): it counts what *waits on the owner* (requested changes, red CI, conflicts, reviews older than 2 days, unanswered bot questions) and what is *in progress*. Red means finish things, green means something new is fine. The trend against last week shows whether the pile is shrinking.
3. **One recommendation:** in this order:
   - an approved, green PR that only needs the merge click
   - the oldest thing someone else is waiting for
   - something almost done
   - at most one thing that has been lying around for more than 60 days and is small: "this has been here forever, let's finish or close it"
   - only on green: a new small issue

   Drafts are left out on purpose: draft PRs and issues marked as ideas or work in progress are neither counted nor recommended. Only their number is shown.
4. **Offer the next step:**
   - A PR that needs work can be handed to Reparo with one yes.
   - One of the owner's PRs that has waited on someone else for 3 weeks (typically a PR from a fork into another project) gets a follow-up offer. Reparo makes it fresh and asks the maintainers once whether it can help get it merged; the owner approves the exact wording first.
   - A small issue can get a worker.
5. **Monday triage:** a rotating batch of up to 20 issues (assigned or authored, no drafts). For each one it checks the linked PRs:
   - **Done:** a *merged* PR covers everything the issue asks for. It proposes closing with a short comment.
   - **Partly done:** it proposes a comment that lists what is left.
   - **In progress:** only an open PR exists. That is not done, so it stays open and quiet.
   - **Outdated:** the code it talks about is gone. It proposes closing with the reason.

   It acts only on a yes, one question per issue.

## What you get
```
Ampel: Rot · wartet auf dich 4 · in Arbeit 17 PRs (dazu 30 Drafts, nicht bewertet) · Δ 7 Tage −3
Jetzt: repo-a#285 – approved und grün, nur mergen (S)
Danach: repo-b#23 – ein Review-Kommentar offen
Liegt ewig: repo-c#131 seit 127 Tagen – fertig machen oder schließen?
```
Nothing changed since yesterday: no message.

## When it runs
Focus on weekdays at 08:45; issue triage on Mondays at 09:00.

## What it may do and never does
- It may comment on or close an issue after a yes, hand a PR to Reparo, and start a worker for a small issue.
- It never merges, pushes, pings people or changes labels.
- It never suggests new work while the light isn't green.

## Works with
- **Reparo** gets the PRs that need work.
- **Other bots:** it leaves dependency PRs (Sprout), exceptions (Evanesco), security alerts (Protego), CI (Moody), forks (Gred & Forge), other people's leftovers (Hedwig) and workspace cleanup (Filch) to them, and only shows their open questions.

Rules: [SOUL.md](./SOUL.md)
