---
name: clipboard
description: "Copy text to the macOS clipboard, one clipboard-history entry per item. Use whenever the user asks to copy something to the clipboard (also in German: ins Clipboard, in die Zwischenablage, kopier mir)."
allowed-tools: Bash, Write
---

# Skill: clipboard

Puts text on the macOS clipboard so a clipboard manager such as [Maccy](https://maccy.app) records **one entry per item**, and the user pastes the entries one after another.

An **item** is one unit the user pastes into one **paste target**: a field, a chat, a terminal, a document.

## 1. Cut the content into items

Decide the cut from what the user wants to do with the text, not from how it was asked for:

- Split where the content lands in different paste targets: an issue's title and its body go into two fields, so they are two items; three prompts for three agents are three items.
- Keep one item where the content lands in one paste target, even when it has several sections: a prompt with context, task and constraints is one item.
- Follow the user's own cut when they name one ("each as its own entry", "all in one").

When the paste targets are unclear, take the cut that matches the user's stated goal and name it in the report, so they can ask for a different one.

Done when every item maps to exactly one paste target.

## 2. Write each item to a file

Write every item with the Write tool to its own file, numbered in reading order: `1.txt`, `2.txt`, … in the session's scratchpad directory, or in a fresh `mktemp -d` folder when there is none.

A file holds exactly the item's text, ready to paste: no commentary, no code fence around the whole text, no leading or trailing blank lines. Writing through a file keeps backticks, `$` and quotes intact.

Done when every item has its own file and no file holds two items.

## 3. Copy the files in reading order

One `pbcopy` per file, first item first, with a 1-second pause between two copies. Clipboard managers poll the clipboard, so two copies without the pause can merge into one history entry. `LC_CTYPE=UTF-8` keeps umlauts and other non-ASCII text intact.

```bash
dir=<absolute path of the folder from step 2>
LC_CTYPE=UTF-8 pbcopy < "$dir/1.txt"
sleep 1
LC_CTYPE=UTF-8 pbcopy < "$dir/2.txt"
LC_CTYPE=UTF-8 pbpaste | cmp -s - "$dir/2.txt" && echo "verified: last item is on the clipboard"
```

The last `pbcopy` has no `sleep` after it. The final line checks that the clipboard holds exactly the last item.

Done when the check prints `verified`. When it does not, copy the last file again and re-run the check.

## 4. Report

List the entries in copy order, one short label each, and mark the last one: the clipboard manager shows the newest entry on top.

```
Copied 3 entries:
1. Issue title
2. Issue body
3. Prompt for the reviewer ← on top
```

A single entry gets one line: `Copied: issue body`.

Below the list, add a line on the cut when it was your call, and the absolute file path of every item longer than about 20 lines, so the user can recover it when the clipboard gets overwritten.
