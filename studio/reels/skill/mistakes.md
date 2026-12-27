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
- Look at the strips. The numbers never saw a joke.
