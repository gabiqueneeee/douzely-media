# Notes of block 4 (the little shop)
**The shop** `blend/cast/shop.py`: warm walls, a red and white awning for a fringe, windows for eyes, a sign that says OPEN whatever happens. Everything lives in its own space (1 = its height), like the mug. `pose(t, at, turn, lean, roll, size, squash, look, lids, tilt, awn, mouth, smile, hands, feet, hatch, legs, root)`. `squash` .3 is a pancake, then give `awn=1.15`, otherwise the fringe hides its eyes. `S.roof()` is the place on its roof, also when it is flat. `S.hatch` / `hatch=0..1`: a small door in its right side (for whoever lives in the walls, block 9). `hide(S.tagparts, True)` takes the OPEN sign away.
**Props** `blend/shopprops.py`, free for the others: `Stack` (boxes with app names on a roof, `set(M, sway, gap=function, k)`), `app`, `Hand` (white glove, pink sleeve, as long as you like: `set(at, root, size)`), `tiny` (one tiny app), `Set` (`with Set() as A:` everything built inside belongs together, `A.show(on)`, lamps too), `rounded_box`.
**The frog** `blend/cast/frog.py`: the customer, a very polite one. `Frog('gent' | 'bride' | 'kid' | 'stone')`, `show(on, old=True)` gives moustache and white brows, `Beard` grows along a path. In `blend/wait.py`: `Wheel` (the loading wheel, also on an eye), a computer, a museum, a sock, a pop-up.
**In `blend/sink.py`**: the Earth cut open like an egg, with a face (new big picture), a metro with sheep who read the news, a bed for Rex, the living room at the centre of the Earth, `flow` (lava that rushes past).

**Voices**: the hand is Clyde, an old radio announcer (`QMJTqaMXmGnG8TCm8WQG`), the shop is Little Dude II (`fBD19tfE58bkETeiwUoC`), the frog is Tarquin (`7cOBG34AiHrAzs842Rdi`). v_onemore1, v_shop1 ("Okay!", "Almost!", "Two percent!"), v_frog1: 181 credits for both reels. "One more!" can be used again.

**Things that happened, they stay true**
- The shop is at the centre of the Earth, flat, and it said "Okay!" to one more app.
- The mole lives there now. He was having tea. Rex was asleep under a chequered quilt and is not pleased.
- The sheep did not miss their metro. They read the news in the lava too.
- The frog waited so long for a sock that he is in a museum. He has five children. He is stone again.

**Traps**
- Two drawings of the same reel at once: both want the same number and the second one is lost ("Reels drawn" fails, the run still says success). Wait for the first, then `draw` again.
- `Planet` hides everything with `E.all`, but not its ring: hide `[q for q, _ in E.ring.r]` too.
- Many `blob`s cost 3 s each. A family of the same animal: melt each piece once and copy the mesh (see `blob` in frog.py), 6 minutes became 1.
- `box` is slow by the hundred: `bx` in wait.py makes a plain box without an operator.
- An area lamp just in front of a screen cuts everything on it into a light and a dark half. Hide it when the camera looks at the screen.
- One beat with two cameras counts as a jump: give each camera its own beat.
- A caption at 1246 lies on the face when the character stands low in the picture. Look at the sheet, not only at the checker.
