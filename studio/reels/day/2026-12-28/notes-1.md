# Notes of block 1 (the raccoon)
**The raccoon** `blend/cast/raccoon.py`: orange waistcoat, bow tie, a bowler hat too small for him. Extra in `pose`: `wag` (tail), `curl` (0 hangs, 1 straight up), `ears` (under 0 folded back). `C.all()` gives everything you must hide. `C.hat` can be lifted or thrown (put it back to `(0, -.03, .5)`, turn `(RAD(-6), RAD(5), 0)`, on every other picture). He looks along -Y: `turn=math.pi` when the camera stands on the +Y side. Hand 0 is his own right (x under 0).

**Props** `blend/racprops.py`, free for the others: `sky_` (what the camera sees and what lights the scene are separate), `ribbon` (a path), `grass`, `tree`, `Sheep`, `yoghurt`, `spoon`, `binder`, `Case`, `Bar` (the health bar of a boss, fixed to the camera, works with any lens). In `blend/ask.py`: `Paper` (hundreds of sheets in one mesh, one numpy line moves them all, 2600 sheets cost nothing), `Granny` (the database).

**New sound** `snd/baa.mp3`: our own sheep.

**Voices**: v_door1 (Joe, final boss), v_raccoon2 and v_raccoon3 (Dan), v_database1 (Poppy). 247 credits for both reels.

**Things that happened, they stay true**
- The door still thinks that nobody got in. It has a tenth lock, as a nose.
- The raccoon has the customer list, and he eats yoghurt with the spoon from his briefcase.
- The Earth wears a paper coat with three buttons and a paper hat. The moon was not there: it has not come back.

**Traps**
- `Planet`: its ring lies at (0, 0, 0) and shows in every other shot. Hide `E.ring.r` when you are not in space.
- `obj.children[0]` is not the first thing you hung there. Look for it by name.
- A camera that flies round something: walk its circle first, a tree stood exactly in the way.
- Eyes in a thin wall come out at the back. Put them further forward.
- The card needs y 296 to 715. Put big eyes under 760, otherwise the address lies on them.
- `sayAt` over 1246 is outside the safe part. "big" takes about 7 letters.
- Red light that is strong looks pink: lasers at 1.3 to 2.4, not 7.
- A preview started with `setsid nohup ... &` was not stopped here, so you can build the next scene meanwhile.
- `sayAt` is copied into the time file: run make.py again after you move a caption.
