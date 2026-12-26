# Reels

Funny 14 to 19 second upright cartoons (1080x1920, 30 fps), one joke each. Every picture is drawn by code from the time alone, so GitHub can cut the work in pieces.

| File | What it is |
|---|---|
| `kit.js` | The drawing kit: `person`, `bubble`, `scissors`, `captions`, `endCard`, moves (`pop`, `drop`, `ease`, `at`) |
| `NAME/scene.js` | One reel. Exports `SECONDS` and `make(canvas, cap, stage)`, which returns `draw(frame)` |
| `NAME/sound.json` | The sound: `[second, "file in snd/ or small sound", {from, to, gain, pan}]` |
| `mix.py` | `python3 mix.py NAME` writes `NAME/sound.flac`. Small sounds made here: pop thud slam whoosh snip ding tick boing creak |
| `draw.mjs` | `node draw.mjs NAME stills 1 5 9` writes `/tmp/st_1.jpg`... Look at them before anything else |
| `../REELS` | The names to draw. Pushing this file starts "Draw reels" on GitHub: `m/reels/NAME-1.mp4` after about 4 minutes |
| `queue.json` | The posting line: words for each reel, and where and when it was posted |

First time: `npm ci` here and in `../choirbird`, `pip install librosa soundfile scipy`.

## What makes one good
1. The first second is already strange or funny. No logo, no hello.
2. One joke, told with the drawing. It must be understood with the sound off.
3. A character has a problem the customer knows. We never laugh at the customer.
4. The turn comes near second 8 to 10, the business appears only at the end (`endCard`, last 3.5 seconds).
5. Another place, another character, another sort of joke than the last three reels.
6. The colours and the letter of the business's own site.
7. Words stay inside x 120 to 888 and y 288 to 1248. Pictures may go outside.

## Never
Invented clients, reviews, numbers or results. Names of people, schools or real firms. A price that is not on the site. Sample figures without the word "sample". Known characters, songs or logos.
