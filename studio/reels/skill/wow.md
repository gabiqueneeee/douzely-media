# Wow moments (`blend/wow.py`)
One big and at most two small ones in a reel. They land **on** the joke, never beside it. If the reel is still funny without the effect, the effect is right. If it is only funny because of it, the joke is missing.

| Moment | In the code | Settings that worked |
|---|---|---|
| Film camera with cuts and shake | `Cam([(start, f), ...], hits=[(t, strength, length)])` | strength 0.3 a tap, 1.2 lightning, 2.6 to 3 an explosion; length 0.2 to 0.55. `lens` 22 to 27 low and close is heroic, 50 is calm |
| Crash zoom | `crash(t, at, 51, 232, .1)` | three pictures long, on a face that does nothing, sound "zoom" ends on the last of them |
| Shockwave | `Shock(colour, 3, way, thin)`, `.set(u, at, size, long)` | from the tip of the finger, 0.6 s, size 8 to 9 |
| Everything thrown | `Blast(objects, places, turns, from_, power, up)` | power 4 to 5 stays in the picture, 8 is gone at once |
| Everything floats, then falls | see letters in `lunch.py` | rise over 1.3 s, fall in 0.24 s, all together, in silence |
| The planet notices | `Planet`, `.set(t, touch)` | it sleeps, eyes pop open in 2 pictures, the moon leaves after 0.3 s. Black sky: hide the room |
| Hole in his exact shape | `Hole(shape(SLOTH, (x, z)), wall)`, `Rubble`, `Puff` | he is gone in 4 pictures, the hat stays in the air for 0.5 s, then falls slowly |
| Red alarm | light tracks in `lunch.py` | one change into red, one out of it. Pulse under 2 a second |
| Aura and lightning | `Aura`, `Bolt` | flames behind the body, a new bolt every 2 pictures |
| Giant eye | `eyecam` in `lunch.py`, `Eye.wide(k)` | shut to wide in 3 pictures, pupil from 1.5 to 0.55, veins, the button mirrored in it |
| Impact picture | beat `"impact": 3` | first picture reversed, two in hard black and white |
| Speed lines | beat `"lines": true`, `"linesTo": .13` | while he screams, or for the four pictures of a crash zoom |
| Giant word, shaking scream | beat `"big"`, `"bigSub"`, `"yell"` | "big" for one or two words |
| He breathes in the whole room | `LV` and the shot "inhale" in `neighbour.py`, `carry(M, matrix)` | papers fly on curves into the mouth in 0.74 s, somebody small hangs sideways on the nearest thing, camera from the side, then 0.25 s of nothing before the scream |
| Roofs pop off a whole street | `RFS`, `P['pop']` in `neighbour.py` | one every 0.19 s, each a tone higher, somebody sings under every roof |
| The camera is knocked over | `knock(u)` and `Splat(cam)` in `wow.py`, `c_rain` in `cake.py` | a thing flies at the lens for 0.7 s, slap and cream, 0.4 s of falling, then the world lies on its side and somebody looks in, chewing. Lens from 24 to 52 while it falls |
| The light goes out | `dark` in `cake.py`: every lamp off, the white of the eyes shines a little (`Emission Strength` .75) | 0.4 s of silence with nothing but two pairs of eyes, a tiny one and a giant one, blinking one after the other. Then one match |
| The Sun is blown out like a candle | `Coal` in `cakeprops.py`, `blow` in `cake.py` | 0.35 s of breathing in, 0.7 s of blowing, black on the cut. Afterwards she is grey, she smokes, she wears the party hat |

Still to build, one each week: a year in one second · someone grabs the edge of the screen · seen from inside a fridge or a letter box.

Drawing time: about 3 s a picture at 62% on this machine for `lunch`, plus a minute to build the scene. Stay under 12 s.
