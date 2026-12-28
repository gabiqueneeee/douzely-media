# Notes of block 3 (the mug and the rabbit)
**The mug** `blend/cast/mug.py`: `mug.Mug(col, lid, limbs=, shape='mug'|'cup'|'tall'|'shot', tag=, seed=, px=, brow=)`. Everything lives in its own space: `size` .3 is a cup on a shelf, 1.6 as tall as the others, 40 stands in for the moon. `hands` and `feet` are in its own space too (1 = its height). `flat` .82: pressed on a window. `tear` 0 to 1. `root=` a matrix instead of at and turn. `.nightcap()`, `.helmet()`. `show(on)` hides all of it. For a crowd: `limbs=False, px=256` (see `crowd` in `blend/window.py`, twelve of them cost nothing to draw).
**The shopper** `blend/cast/rabbit.py`: a rabbit in violet pyjamas, `make(suit=True)` in a space suit with a helmet for the ears. `ear=((out, back), (out, back))`, `up` 0 = flat on her back, `tremble`. After `legs=False` her legs stay where they were: hide `R.legs` and the feet yourself if they can be seen.
**Props, free for the others**: in `blend/window.py` `Duvet` (a sheet with bumps and a lump that swims under it), `Rain`, `fog` (breath on glass), `halo_` (soft light round a thing), the fridge; in `blend/moonmail.py` `Flock` (520 envelopes with wings in one mesh, flying, falling or lying), `plane_` (a paper plane), the flagship, a house that can fly, a Moon with craters.
**New sounds** (all ours): `rain.mp3`, `m_love.mp3` (a love waltz for something that does not deserve it, D minor, 11 s), `v_mugmoon` and `v_mugfleet` (the same voice made deeper).
**Voices**: the mug is Edward (`goT3UYdM9bhm0n2lmKQx`): a film star's voice in a tiny cup, never a child's voice. The rabbit is Jessica (`cgSgspJ2msm6clMCkdW9`). v_mug1, v_mug2, v_rabbit1: 325 credits for both reels. "OKAAAY!", "Finally." and "Quiet." can be used again.
**Things that happened, they stay true**
- The moon is still away. For one night a mug did its job.
- The rabbit bought the mug. It sleeps next to her in a nightcap. The rest of the shelf knows where she lives.
- She has moved to the Moon with her house. The mug has its own helmet.
**Traps**
- The stamp of a preview is made from ALL files in blend/: do not touch any of them between the end of the preview and `check.mjs`.
- The first line of the hook breaks after about 24 letters, although the checker allows 29.
- The card of the last beat appears at once. If the last shot is a surprise, give the surprise its own beat of one second first.
- `M + V(a).lerp(M + V(b), h)` is not what you mean: write `M + V(a).lerp(V(b), h)`.
- A lamp that is switched on in the middle of a shot counts as a jump: switch lamps on a cut.
- Clear glass has no shadow: `o.visible_shadow = False`, otherwise the face behind it is dark.
