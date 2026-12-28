# Notes of block 2 (the goose)
**The goose** `blend/cast/goose.py`: white, yellow headphones, black roll collar, feathers that can point, a neck that can grow. `G.pose(t, at, turn, lean, neck=how much longer, bow=(sideways, forward) of the head, head=(yaw,pitch,roll), look, lids, brow, frown, mouth, pupil, wings=(left,right), feet=None or 'sit' or two dict(at, up, way))`. A wing is None (folded) or `dict(at, way, up, bend, long, point=0..1, fan=0..1)`. Sitting: his belly is at `at`. Standing: his feet are. `G.show(on)` and `G.allof()` for hiding him. `G.H` is his head. Keep `head` pitch under .15 when the camera is low, otherwise the beak hides his eyes.
**His place** `blend/goosestudio.py`, free for block 8: `Studio(hole=None or a window, top)`, with `st.chair`, `st.micset(at, way, root, up)`, `st.panels`, `st.onair`; `SEAT`; `Robot` (the editor: pink, always delighted, `pose(t, at, turn, tilt, bounce, hands, k, cut, scale)`), `Scissors`, `confetti`, `cone` (a beam of light), `sky_`.
**Also new**: `blend/cast/mole.py` (the explorer), in `blend/dig.py` `Tortoise` (the polite guest) and `Rex`. **New wow moment: the video is cut in two**, `blend/meaning.py` with `blend/cutpicture.py`: the last picture of a shot is drawn once as linear EXR (`img/goose-cut.exr`), so the paper has exactly the colours of the film before it. Run cutpicture.py again when that shot changes.

**Voices**: v_goose2, v_goose3 (Miller), v_editor1 (Pico, the robot). 297 credits for both reels.

**Things that happened, they stay true**
- Nobody has heard the meaning of life yet.
- The robot editor is happy every time. It has yellow scissors.
- The tortoise is still nodding, a million years later. The mole has gone back into the ground.
- The Earth has a purple nightcap.

**Traps**
- A mix of light and transparent darkens what is behind it: for beams use `clear` over .96.
- Scissors near a neck look cruel. The robot stands in front, looks at us, and snips in the air.
- Metal in a black room is black: blades with metallic .25.
- Yellow walls turn orange or peach under a warm lamp: white lamp, colour #e0ae00.
- A voice needs `gain` 2.5 to 3.5 next to these sounds, look at the +dB of make.py.
- Hook lines over about 27 letters wrap into a third line, the checker does not see it.
