# Video notes

Original short video for the 1 Prompt Art post. No downloaded assets, no stock footage, no bought or botted engagement. The video file itself is not in this repo; it lives on the live X post: https://x.com/0xJoppy/status/2135985397243036096

## Hook

"One painting, painted by everyone." The first frame is a blank canvas, so the viewer watches the picture get built instead of being told about it. That mirrors the product: the artwork only exists because people keep adding to it.

## Stages and timing

12 seconds total, one new layer roughly every 2 seconds, each stage held long enough to read as a saved moment:

| Time | Stage |
| --- | --- |
| 0-2s | Blank canvas with the hook line |
| 2-4s | Prompt 1: a dawn sky fills the canvas |
| 4-6s | Prompt 2: green hills roll in |
| 6-8s | Prompt 3: one big tree grows in the middle |
| 8-10s | Prompt 4: a little magic, sparkles over the scene |
| 10-12s | End card: "Every stage stays saved. Add your prompt today 1prompt.art" |

## Tools

- Python with Pillow for frame rendering: every frame drawn procedurally, stage by stage.
- ffmpeg to encode: libx264 video, AAC audio.

## Specs

- 720x1280 vertical (9:16)
- 12 seconds, 24 fps
- H.264 video + AAC audio

## On-screen lines

- "One painting, painted by everyone."
- Stage prompts as each layer appears (dawn sky, green hills, one big tree, a little magic).
- Closing line: "Every stage stays saved. Add your prompt today 1prompt.art"
