# Notes of block 7 (the bird, the mouse, the bear)
**The bird** `blend/cast/bird.py`: the bird of Choirbird as a toy. Hangs on one empty, so `size` can be anything. `pose(t, at, turn, pitch, roll, size, stretch, head, look (angles or a point), lids, pupil, mouth, flap (one angle or two), fold (1: wings on the body), sweep, fan, legs, crest)`. `Bird.beat(t, hz, big, mid)` is a good wing beat. It goes up with a voice and sinks without one, nothing else.
**The mouse** `blend/cast/mouse.py`: lilac, orange scarf. Extra: `ears` (1 wide awake, under 0 folded), `puff` (cheeks), `red` (no air left), `swing` (scarf). `M.roots()` for carrying all of her (see `carry` in `blend/neighbour.py`: a posed character is taken somewhere else by one matrix, he can hang sideways).
**The bear** `blend/cast/bear.py`: the neighbour, blue dressing gown, pink sleeping mask on his forehead, slippers. `root=` a matrix makes him as big as you like, he is 4.2 times the mouse in his film. `bow=1` with `show(True, bow=True)`: the bow tie. For `look` at a point when he is big: take the point back with the inverse of the root.
**Props, free for the others**, `blend/birdprops.py`: `picmat` and `sheet` (a picture as wallpaper, `img/bird-wall.png`, `img/bird-stripe.png`), `Phone` (with the evening of the game), `Cup` (tea with rings), `cactus`, `clock`, `portrait` (witnesses with eyes who turn away), `Splash`, `lathe`. In `blend/birdnote.py`: a whole way up to space (roof, clouds, balloon with a sheep, rocket with a penguin), also seen from above for the fall. In `blend/neighbour.py`: `Saturn`, a street whose roofs pop, an Earth that sings.
**New: our voices can sing**, `day/2026-12-28/singvoice.py` (pip install pyworld): takes a phrase of a recording, stretches a vowel and puts any melody on it. No credits. v_hum1, v_opera1, v_bearask, v_bearlull and operachoir are made like this, so the bird follows exactly the notes that you hear.

**Voices**: the bear is "Bear" (`yU0EHuTjuZhsJiFqbAVB`), the mouse is Georgia K, a thriller voice in a tiny mouse (`SnONAtavs5NAyREX85gC`), Saturn is Grimblewood (`ouL9IsyrSnUkCmfnD02u`). v_bear1, v_mouse1, v_saturn1: about 240 credits for both reels.

**Things that happened, they stay true**
- The bird has said good evening to the Earth. It lives in the teacup now.
- The mouse made everybody turn round, the camera too. We saw nothing.
- No house in the bear's street has a roof. The sheep like it.
- Saturn wears a sleeping mask. He knows now that "Quiet?" makes the bird go up.

**Traps**
- A preview of a 17 s film with three characters takes 9 minutes alone: start it with `setsid nohup`, and nothing else beside it.
- A long sung note hides every hit from the sound check: 0.1 s of `hush` just before the bang helps, and it sounds better.
- "ALONE?" is too wide for "big", and nothing "big" may stand higher than y 330.
- The two brows of a planet: turning them the wrong way makes an angry face sad.

**Where it stopped (day paused at 17:09)**: both scenes are finished and `node check.mjs` says "all good" for both.
- bird-note: its drawing was already started on GitHub before the pause was seen. The finished film was not looked at, and `done` was not run.
- bird-neighbour: not drawn. To finish it: `python3 day.py draw bird-neighbour`, look at the film, then `done`.
