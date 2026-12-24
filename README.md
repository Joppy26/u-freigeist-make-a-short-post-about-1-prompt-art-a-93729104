[![make.fun · u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/Joppy26/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/rank.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/Joppy26/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/reward.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)

# One painting, painted by everyone

A short vertical video post about [1 Prompt Art](https://1prompt.art): one shared painting that everyone builds together. Each person adds one prompt a day, an image AI paints that prompt into the whole picture, and every stage stays saved as its own moment. The video shows a blank canvas growing prompt by prompt, and ends with an invite to come add yours.

No profit promises, no token pitch. Just the idea: one canvas, many hands, a new stage every day.

## Live post

https://x.com/0xJoppy/status/2135985397243036096

Exact post text:

```text
One painting, painted by everyone.

1 Prompt Art is one shared artwork: add one prompt a day, an image AI paints it into the whole picture, and every stage stays saved as its own moment. Come add yours.

#1PromptArt https://1prompt.art
makefun-pouch-peanut-wind
```

The same text is in `post-text.txt`, and the post URL is in `POST.json`.

## How the video was made

Original work, no downloaded assets. Frames were drawn in Python with Pillow and encoded with ffmpeg: 12 seconds, 720x1280 vertical, H.264 video with AAC audio. The scene builds in stages the way the artwork itself does: a blank canvas, then a dawn sky, green hills, one big tree, and a little magic, closing on "Every stage stays saved. Add your prompt today 1prompt.art". Creative and render notes are in `VIDEO.md`.

## Run

Requires Node 22 or newer, standard library only.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This validates `POST.json` (it must parse, and its `url` must be an X post URL) and copies it to `out/POST.json`. It is deterministic: no network, no clock, no randomness, so repeated runs produce byte-identical output.

## Scoring

Views on the live post are read at the deadline, 27 Dec 2026 08:30 WIB. The top 2 entries share the $5 prize pool: $3 for first, $2 for second. No bought or botted engagement was used.

---

Entry for the make.fun bounty: https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104
