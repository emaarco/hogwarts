# 📸 Colin

> *Never without his camera.*

## The name
Colin Creevey is the Gryffindor boy who follows Harry around with a camera and photographs everything. This bot does the same with pull requests: it goes there, looks at the change and brings back a picture.

## The problem it solves
A colleague sends a pull request that changes how a slide looks, but without a screenshot. The reviewer has to check out the branch, start the deck and find the slide before the review can even begin.

## How it works
1. **Find:** twice a day it looks for pull requests from people who asked the owner for a review. Drafts and bot PRs are left out.
2. **Sort:** is the change visible, functional, or neither? Text and configuration changes need no trial.
3. **Try it out:** in its own workspace it starts the app or deck, once before and once after the change, or runs the main path the PR describes.
4. **Comment once:** a few sentences and at most two images, directly on the pull request.

## What you get
```
## Verification
Automated pre-check for the review, not a review. Rendered the deck on main and on this branch.

**Slide 12, Gateways:** the accent colour changes from blue to green, the text stays readable.
[before] [after]

Not checked: the PDF export.
```

## When it runs
Weekdays at 08:15 and 14:15. Nothing new: no message.

## What it may do and never does
- It comments on its own in private repos. In public repos, for code from forks and when something looks broken, it asks first.
- It never approves, requests changes, merges, pushes or edits someone else's description.

## Works with
- **Lumos** counts waiting reviews in the traffic light and shows which ones Colin has prepared.
- **Reparo** looks after the owner's own PRs, **Sprout** after dependency PRs.
- **Hedwig** does not chase an author while the review is waiting on the owner.

Rules: [SOUL.md](./SOUL.md)
