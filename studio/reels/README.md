# The reel factory

> **Since 27 December, evening: `skill/SKILL.md` is the method.** Read FEEDBACK.md, then the skill, then this page for the commands. `scripts/sloth-lunch.json` with `blend/lunch.py` is the film to copy, not sloth-key.

> **Since 26 December, evening: read ANIMATION.md first.** Every reel is animated 3D (or real gameplay). The picture, chat and receipt styles below are kept for their code only and are no longer made.

## How a film is made (since 27 December)
```
cd studio/reels && npm ci && (cd ../choirbird && npm ci) && pip install librosa soundfile scipy pillow bpy==5.3.1
python3 cast.py sloth            # model sheet of a character: front, side, walk, five faces. /tmp/sloth.cast.jpg
python3 make.py NAME             # when everything happens, the voice curve for the mouth, all the sound
./still.sh NAME 540 12 0 4.5 13  # single pictures of a scene, at these seconds. /tmp/NAME.stills.jpg
python3 preview.py NAME          # small film with sound, and strips of pictures every 0.2 s: /tmp/NAME.strip1.jpg ... About 5 minutes, start it in the background
node check.mjs NAME              # strict editor + motion.py (something always moves, no jumps, no flashing) + layout of the words
./sheet.sh NAME                  # ten pictures with the words on them (uses the preview until the film is drawn)
echo NAME > ../REELS             # push: 18 machines draw it
```
- **Many runs on one day** (`day.py`, `day/DATE/PLAN.md`): `claim` takes a block of reels, `save "message"` commits and pushes, `draw NAME` starts the drawing on GitHub, `wait NAME` waits for the film (9 minutes a call), `done NAME '{"title":..,"text":..,"tags":..}'` files it, `drop NAME reason`, `status`, `finish` puts the day into queue.json and makes the watch page. It solves races between runs by itself: never push `studio/REELS` or `queue.json` by hand on such a day.
- **Wild reels** (`skill/SKILL.md`): in the script `"loop": true, "endSeconds": 0, "problem", "seen", "marks", "hush", "hookFrom", "hookTo"`; on a beat `"cut": true` (a new shot starts), `big`, `bigSub`, `yell`, `impact`, `lines`, `linesTo`, `notes` with `size`, `card` on the last one. Cameras: `Cam` in `blend/wow.py`. Sounds: `sfx.py`; `python3 soundcheck.py NAME` listens with numbers.
- **Script** `scripts/NAME.json`: `"format":"beats", "film":true, "blend":"SCENE"`. Every beat has an `id` and either `voice`+`from`+`to`+`say`, or `sec`. No `pic`. Copy `sloth-key.json`. `music`, `musicGain`, `musicTo` (the second when it stops). Words at `"sayAt":1246` or higher up.
- **Scene** `blend/SCENE.py`: `build(frames, a)` returns `(scene, pose)`. `a['film']` knows the beats: `F['winter']` is (start, stop), `F.a('oh', .1)`, `F.b('oh')`, `F.loud(t)` for the mouth. `pose(t)` puts everything in place for one moment and may not remember the picture before: that is what lets 18 machines share a film. Put the moments of the story in `plan(F)`, used by the pictures and by `sounds(F)`. Copy `publish.py`.
- **Movement** `blend/move.py`: `track((0,1),(.5,2,'over'))` with `io in out over antic snap lin cut`, `follow` (late and swinging: bobbles, stalks), `wander`, `blink`, `nod`, `shake`, `shiver`, `hop`.
- **Bodies** `blend/cast/toy.py`: `Biped` has eyes with real lids, brows that lie on the skin, a painted face, a mouth that opens inwards, hose arms and legs, a walk (`step`). `pose(t, at, turn, lean, roll, drop, stretch, head=(yaw,pitch,roll), look=a point, lids, tilt, low, smile, wide, mouth, brow, frown, pupil, hands=(left,right), awake)`. A hand is `dict(at, way, up, bend, long)` or a function of the toy; `reach(tip, way)` puts the finger exactly somewhere. A new animal is one file: see `sloth.py`, 60 lines.
- **Sets** `blend/room.py`: wall with a window, sky, petals, leaves, snow, cobwebs, a calendar that tears off its days, letters that pile up, dust, heaps of snow.
- Traps found: Cycles keeps an old picture unless the face gets a new image each time (done in `mouth`). An eye that looks at something behind the character shows only its lid: let it look a little towards the camera instead. Material colours come out paler than written, so choose them darker. Never let day and night change more than once in a lapse: it flashes.

## The older way (one Blender beat, gameplay)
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
