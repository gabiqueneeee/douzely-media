# Notes of block 6 (the cat, the penguins, the Sun)
**The tester** `blend/cast/cat.py`: a violet cat in a white coat, round glasses, a bun with a pencil. Extra in `pose`: `ears` (1 folded back, -1 pricked), `droop` (wet whiskers and ears), `bun` (tilts it), `glasses` (slides down the nose), `curl` and `wag` of the tail, `tail` a list of points in the world. `K.reach(tip, way)` puts a paw exactly somewhere. `pupil=1.5` and `lids=1.05` is the look before she pushes something off a table. Call `K.all()` before you hang a prop on her head, otherwise `show(True)` shows the prop in every shot. On her back: `turn=2.5`.
**The penguin** `blend/cast/penguin.py`: `P.show(on, scarf, shades, mitts)`, `P.pose(t, at, turn, roll, lean, hands=(point, point), mouth, stretch, walk, shade)`. Four of them cost nothing.
**Props, free for the others**: `blend/testlab.py` `Drops` (hundreds of balls in one mesh), `Stream` (a rope of water or lava along any path), `Shards` (a thousand pieces), `Fly`, `drip`, `Fish` (the assistant, he writes everything down, `no=True` holds up a sign), `Globe` (an Earth that can be wrung out), `Lab`, `Phone`, `clipboard`. `blend/warmprops.py` `Jumper`, `Steam`, `Thermo`, `Dial`, `Rug` (a carpet with a volcano), `Store`, `palm`, `Sun` (she has a fan).
**New wow moments**: the Earth wrung out like a cloth, a view from inside the oven, the shop on a pillar of lava.
**Voices**: v_cat1, v_cat2 (Chloé), v_sun1 (David, the sports announcer). 229 credits for both reels.
**Things that happened, they stay true**
- The Earth is dry on one side. The fish lives in a bowl in the laboratory. We don't know if the bowl fell.
- The label sticks to her forehead.
- The Sun came to the shop once. It was too hot for her.
**Traps**
- Emission over 1.2 on orange or red turns pink here: lava is `shine('#ff4600', 1.15)`, never 3.
- Balls for `Drops`: k=3. With 1 or 2 the big drops have corners in the finished film, the small preview does not show it.
- "big" takes 6 or 7 letters: HOT SALE was too wide.
- A sudden burst of light things in a black picture counts as a jump: name the second in `"cuts"` if it is meant.
- `hookTo` must be a beat that starts before 3.6.
- `rsync` is not here, use tar.
