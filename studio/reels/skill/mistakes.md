# Mistakes, so that nobody makes them twice
## His words
"Pure slop", about flat cartoons with a cheerful narrator. "The text is incomprehensible." "There's no hook." "The reels with only pictures aren't good." "It doesn't have that gen z humour, brainrot, wow effect, special sound effect." "Joke should be wilder and extreme."

## From building
- One camera for 16 seconds. Cut.
- The hook text stayed from start to end. It must go.
- An end card of three silent seconds. The end moves, sounds and runs into the start.
- Voice under the choir: +3 dB at least, `make.py` prints it.
- Letters thrown with power 8 leave the picture in 0.3 s: 4 to 5.
- Colours burned out: when a red object looks pink, there is too much light. Start with key 430, fill 110, back 360, world 0.42.
- A pupil made smaller by scaling disappears inside the eye: `Eye.wide(k)`.
- Holes made of overlapping pieces: each layer (edge, brick, sky) needs its own depth, more than all pieces of one layer together.
- White puffs in front of a body look like a body. Many small ones.
- Clouds or letters in front of a face hide the joke. Keep faces free.
- A film must build in about a minute and draw in under 12 s a picture.
- Words that jump in at 1.5 times their size are cut off on the first picture, and that picture is the cover: start at 1.03.
- Captions over a word in the picture (the key says PUBLISH): move one of them.
- Run `node draw.mjs NAME check` before you push: a drawing on GitHub takes 12 to 15 minutes.
- A scene must be able to start with its last picture: GitHub gives every machine another piece.
- Look at the strips. The numbers never saw a joke.

## From the day of twelve reels, 28 December 2026
Read `day/2026-12-28/notes-1.md` to `notes-6.md` before you build: every trap, prop and sound of that day is there, with what happened to each character.

## 29 December 2026
- A small character hanging in front of a big face, seen from the front, is a dark tangle at phone size. Put the camera at the side, so that the two shapes stand apart against the wall, and give the small one its own lamp, switched on and off on the cuts (`lm` in `blend/neighbour.py`).
- Somebody small who watches with her back to us hides exactly what she looks at (the bow tie). Move her a whole head to the side.
- The checker said "all good" for both of these. Look at every shot with somebody small in it at 540 wide (`still.sh`), not only at the strips.
- A film that was drawn after a stop is not finished: look at the finished file and put it in the queue, or it is forgotten.

## 30 December 2026
- A film took ten minutes to build because `blob` asked Blender for every ball anew: 37 s for one collar. Since today it copies numbers (`_ball` in `toy.py`): a raccoon is built in 3 s instead of 53. If building is slow again, measure each `make()` first.
- Something enormous looks ordinary when it stands alone. The giant cake became giant when small houses with frightened eyes stood in front of it.
- A face that looks up needs a **negative** x turn of `E.face`; plus makes the planet blow at its own feet.
- A list from `new(...)` has no fixed order: never write `L[1]` for one special thing in it, keep the thing itself (a flame stayed one metre wide and hid the raccoon's head).
- Things that are only posed in one place stand at the origin in all other shots: the sheep's legs came out of the bathtub. Hide first, for every shot, then show.
- Blinks come from the clock: at the one picture where somebody must be horrified, pass `lids` over 2.
- Real hits (a landing, the lens, the match) are not faults: name their seconds in `"cuts"` of the script.
- The caption lay on the sheep's face in the finished film. A caption at 1246 is only right when nobody is there: check every spoken shot with `node draw.mjs NAME stills ...` before drawing, and move `sayAt` into the sky.
