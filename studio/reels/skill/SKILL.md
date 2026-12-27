---
name: wild-reels
description: Make one very funny, wild, high quality 3D animated reel (9 to 18 s, upright) that still sells an online business. Use for any reel, Short, TikTok or ad film of the douzely businesses, for ideas of jokes, sounds or effects for them, and to judge a reel before it goes out.
---
# Wild reels

A reel is a tiny film about one customer problem, blown up until the planet notices. It must be something you would send to a friend who does not care about the business. If it is only nice, it is not made.

Read in this order: `../FEEDBACK.md` (what the owner said, outranks everything), then this page, `jokes.md`, `selling.md`. Open `wow.md` and `sound.md` when you build. `study.md` says where the rules come from and how sure they are. `mistakes.md` is short and saves hours.

## The eight steps
1. **The problem, in one sentence, in the customer's words.** "I have been waiting for my website for a year." Not "web design is slow".
2. **Twelve ideas, then one.** Write twelve one-line jokes with at least five different structures from `jokes.md`. Push each one further: what is the most extreme true consequence? Keep the one you would send to a friend. Say in one line why it is funny. If you need two lines, take another one. Never the same animal, place and ending as the last three reels.
3. **The plan: 8 to 12 shots.** One line each: seconds, what we see, what we hear, what is new. The first picture is already the strange one. One big wow moment and at most two small ones. Silence before the punchline. The last sound runs into the first.
4. **Grey version.** `make.py`, then `still.sh` with ten pictures. Fix the timing and the cameras here, not later.
5. **Real pictures and sound.** `preview.py`, look at every strip. Then the words with `draw.mjs NAME stills ...`.
6. **The checker.** `node check.mjs NAME`. It refuses: a weak first instant, a shot that lasts too long, fewer than 6 shots, a hook that never changes, thin bass, a silent end, no silence before a joke, words outside the safe part, a claim that is not in `facts.json`, marks under 8.
7. **Cold viewing.** Look at the sheet as a stranger with the sound off. Write what happens and why it is funny, in one sentence, in the script (`"seen"`). Give the marks (`"marks"`): hook, clear, funny, wow, sound, moves. Compare with the best reel so far (`best.md`), not with nothing. Anything under 8: fix it or throw it away.
8. **Send or drop.** A day without a reel is better than a weak reel.

## The shape that works (sloth-lunch, 27 December 2026, 14.7 s, 12 shots)
| Seconds | What | Why |
|---|---|---|
| 0 to 1 | A giant eye snaps open. "DAY 364 of waiting for my website". Boom, choir | strange picture, the problem and a hit in the first instant |
| 1 to 2.9 | Two close shots, one sentence said much too seriously | tiny thing, end of the world |
| 2.9 to 3.4 | Macro: the finger moves. "+1 mm". A click, then nothing | the smallest possible event, then silence |
| 3.4 to 5.65 | Shockwave, letters fly, the Earth wakes up, the moon is gone | the most extreme consequence, two pictures nobody expects |
| 5.65 to 6.85 | Crash zoom on a snail chewing a leaf | someone who does not care |
| 6.85 to 9 | Red alarm, lightning, scream, everything floats | the second climb, higher than the first |
| 9 to 10.5 | All of it stops. "Lunch." Microwave ding | the drop: the punchline is the smallest word |
| 10.5 to 12 | He leaves through the wall, his exact shape stays | a wow on top of the laugh |
| 12 to 14.7 | The snail presses the button. The business, its promise, its address | the answer to the joke, 2.7 s, still moving, runs into the eye |

Climb, drop, climb higher, drop lower. Never climb twice to the same height.

## Hard numbers
- 9 to 18 s. 12 to 15 is best for one joke.
- 8 to 12 shots. A shot lasts 0.5 to 1.3 s. Only a joke that needs waiting, or the last shot, may last 2.7 s.
- Words on screen: at most 7 at once, at least 1 s for 5 words. The first words are gone by second 3.5.
- Silence before the punchline: 0.2 to 0.5 s, cut with a knife (`"hush"`), never a fade.
- Sound and picture hit on the same picture. If in doubt the sound comes one picture early, never late.
- One black-and-white impact picture (3 pictures long) in a reel, two at most. Never more than three flashes in a second.
- The business: named at the end for at least 2.2 s, while something still moves. And its problem is in the first second.
- About one reel in ten has the shout ("bomba", see `sound.md`), on its biggest disaster.
