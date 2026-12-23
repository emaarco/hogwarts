# Bot avatars

One picture per bot in [`../bots/`](../bots), named after the bot's folder. They follow the style of Orca's built-in mascots.

| File | Use |
|---|---|
| `<name>.png` | 512×512, the file to upload |
| `<name>.svg` | The source to edit |

## Set an avatar

Pick the PNG in the bot's picture picker in Orca. The picker accepts only an uploaded PNG of 512–2000 px and at most 2 MB, so an SVG does not work there.

## Change an avatar

Edit the SVG, then render it again with [resvg](https://github.com/linebender/resvg), from this folder:

```bash
resvg <name>.svg <name>.png -w 512 -h 512
```

`dobby export` regenerates `../bots/` and never touches this folder, so keep the pictures here. When a bot is renamed, rename its two files by hand.
