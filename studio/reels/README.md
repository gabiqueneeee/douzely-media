# The reel factory

> **Since 26 December, evening: read ANIMATION.md first.** Every reel is animated 3D (or real gameplay). The picture, chat and receipt styles below are kept for their code only and are no longer made.

One reel = one short script in `scripts/NAME.json`. Everything else is worked out from it: timing, mouth, captions, sound, pictures, last card. GitHub draws it.

```
cd studio/reels && npm ci && (cd ../choirbird && npm ci) && pip install librosa soundfile scipy bpy==5.3.1
python3 make.py NAME        # timing and sound: scripts/NAME.time.json, scripts/NAME.flac
node check.mjs NAME         # strict editor. FAULT = fix it, no exceptions
./sheet.sh NAME             # ten pictures in /tmp/NAME.sheet.jpg. LOOK at them
echo NAME > ../REELS        # push: GitHub draws m/reels/NAME-1.mp4 in 3 to 10 minutes
node page.mjs 2026-12-27 NAME ...   # the day's watch page, douzely.com/m/reels/2026-12-27.html
```

## The five styles (`format`)
| Style | Good for | Costs |
|---|---|---|
| `beats` with pictures | an animal who talks (two pictures: mouth shut, mouth open), a label, a real screen | voice about 130 credits, new picture about 95 to 430 |
| `beats` with `"blend": "scene"` and `"pic": "@blend"` | weight, falling, building, breaking, seasons | nothing |
| `chat` | anyone who writes too much, too late or too honestly | nothing |
| `receipt` | a list that gets worse | nothing |
| `game` | Choirbird, real gameplay steered by a real recording | a sound, about 8 |

Copy the script nearest to your idea: `goose-cut`, `raccoon-app`, `sloth-site`, `cream-label` (beats), `mug-ex` (chat), `app-bill` (receipt), `no-buttons` (game), `app-pile` (Blender). Fields of a beat: `pic`, `talk`, `voice`+`from`+`to`+`say` or `sec`, `before`, `after`, `chop`, `zoom`, `focus`, `punch`, `shake`, `tag`, `notes`, `rows`, `counter`, `fake`+`sub`, `small`, `sayAt`, `sfx`. `python3 seg.py v_name` shows where the phrases of a recording start and stop.

New Blender scene: `blend/NAME.py` with `build(frames, args)` and, if it has impacts, `events(frames, args)`. Start from `pile.py`; `kit.py` has the toys, light, camera and falling things. Look at single pictures first: `python3 blend.py NAME 330 0 330 /tmp/x '{"_only":[20,150,300]}'`. About 20 s a picture on two processors.

Real screens: open `../../sites/NAME/app.html` with playwright-core at 720x1280, take pictures of the real tool at each step, save them in `img/` and use them as `pic`.

## What makes one good
1. **The hook says the whole situation in one sentence**, on the very first picture, and stays there. A stranger who sees any single picture knows what is going on.
2. **The first picture is already the strange one.** No build-up, no logo, no hello.
3. **One joke, and it gets worse.** Three steps, then the turn. The last line is the funniest.
4. **It is about something the customer lived through.** We laugh with them, never at them.
5. **It works with the sound off.** Every spoken word is written.
6. **The business comes at the very end**, one sentence, and it is the answer to the joke.
7. A chat has a picture behind it (`bg`) and its first message is there from the first picture.
8. Specific beats general: "key under the plant pot", not "personal data".

## The test before you push
Look at the sheet as someone who has never heard of us and write down, in one sentence, what happens and why it is funny. Then answer: would you send this to a friend who has nothing to do with the business? If the sentence is hard to write or the answer is no, throw the script away and write another. Give 1 to 10 for hook, clear, funny, looks. Nothing under 8 goes out.

## Never
Invented clients, reviews, numbers or results. A claim that is not in `facts.json`. Real people or firms, names of people, schools, known characters, songs or logos. Sample names and figures without the word "sample". Photos of people who don't exist: use animals and things. Words of an advert ("unlock", "game-changer", "say goodbye to"). The same style twice for one business on the same day.
