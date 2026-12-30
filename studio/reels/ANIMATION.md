# The animation plan (26 December 2026). This replaces the picture style.

Every reel is a real 3D animation made in Blender, one toy world, like a small animated film: soft rounded vinyl toys, warm light, a moving camera. No realistic fur or skin. Choirbird stays real gameplay. No AI pictures, no still photos, no reel that is only a chat or only a receipt (a phone or a receipt may be a moving object inside a 3D scene).

## The cast, built once and reused (blend/cast/)
| Business | Character | First scene |
|---|---|---|
| FiveDaySite | the sloth web designer | he reaches for one key while the seasons pass at the window and cobwebs grow |
| MendMyApp | the polite raccoon | he walks round a gate with nine locks, because there is no fence |
| BestBits | the goose | he tells his story, giant scissors cut him off each time |
| SecondOrder | the mug left behind | it hops after a shopper, all the way home |
| LighterShop | the little shop (pile.py exists) | app boxes crash onto it until it bends |
| BienDit | the serious label tester, any toy animal | a phone case under a running tap, because the label says it does not drip |
| Choirbird | the bird, the mouse, the bear next door | real gameplay, and since 28 December 3D films too |

Each character can: blink and look around, open its mouth with the voice (use the loudness curve in the time file), nod, shake its head, point or hold, walk or hop, look surprised, and never stands still: breathing, small weight shifts, ears or tail following late. Moves are functions that take a time, so they can be combined and every picture can be drawn on its own.

## Good movement
Get ready before a big move, overshoot, settle. Arcs, not straight lines. Squash on landing, stretch in the air. One thing moves at a time when the viewer must look at it. The camera has a reason to move. Hold the funny face for a beat before the cut.

## Order of work
Since 27 December, evening, every film follows `skill/SKILL.md` (wild, several shots, our own big sounds).
1. [x] 2026-12-27. Engine: one Blender timeline behind all the beats of a script (today "@blend" only covers one beat), the voice curve passed to the scene, a quick small preview film, and a motion check in check.mjs: a reel where nothing but the captions moves for one second is refused (the last card is the exception).
2. [x] 2026-12-27. The sloth (and a snail), and one finished reel, sloth-key. Send it to him.
2b. [x] 2026-12-27. The skill, 60 own sounds (`sfx.py`), the wow moments (`blend/wow.py`), a stricter checker, and the proof: sloth-lunch.
3. [x] 2026-12-28. Raccoon and goose, one reel each, by the skill. The raccoon first: nine locks, no wall.
4. [x] 2026-12-28. Mug, label tester, a better little shop, one reel each.
5. [ ] All six exist: 1 reel a day for each business.
6. [ ] Three days in a row with nothing dropped and drawing under two hours: 2 reels a day for each business, which is what he asked for.
Tick a line with its date when it is really done.


## Notes for the next day
- 27 December: sloth-key took 9 minutes of drawing, 11 to 14 seconds a picture at 70%. Use `resolution_percentage = 62` for the next films, it looks the same on a phone.
- Marks given to sloth-key: hook 8, clear 9, funny 8, looks 9, movement 8. Better next time: nothing may fly in front of the face while it speaks; fewer small things moving at once; the snow on his hat should keep the shape of the hat when it hangs in the air.
- `blend/lunch.py` shows how a room, a planet and twelve cameras live in one scene. Building it takes about a minute, a picture 3 to 6 seconds at 62%.
- Next: raccoon and goose, each as a small file on top of `Biped`, model sheet first (`cast.py`).

## 28 December 2026: the cast is complete
Twelve reels made in one day (names in `queue.json`). Characters ready in `blend/cast/`: sloth, snail, raccoon, goose, mole, mug, rabbit, shop, frog, cat, penguin; bird, mouse and bear (films: bird-note, bird-neighbour). He then paused the day at 12 of 20.
Next for the daily reel, jokes ready in `day/2026-12-28/PLAN.md`: ~~bird-note~~ (2026-12-28), ~~bird-neighbour~~ (2026-12-29), ~~raccoon-cake~~ (2026-12-30), **next: goose-escape**, then mug-stadium, shop-walls, snail-race, lion-hair. The file PAUSED only stops `day.py` for that day.
