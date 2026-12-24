"""look at the models"""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe8ec', strength=.62); exec(open('/home/claude/biz/tools/film/props.py').read()); exec(open('/home/claude/biz/films/fivedaysite/common.py').read())
import time as _t; t0 = _t.time(); daylight(); box(80, 60, .2, 0, 10, -.2, 'conc', 0)
proto('shop', _shop); put('shop', -9, 6); proto('door', _door); put('door', -9 + 2.0, 6.05, .16, -1.1); proto('frame', _frame); put('frame', 5, 6); proto('scaf', _scaf); put('scaf', 5, 9)
L = [('bay', _bay), ('carton', _carton), ('cartono', lambda g: _carton(g, open_=True)), ('bike', _bike), ('ladder', _ladder), ('cone', _cone), ('bucket', _bucket), ('brush', _brush), ('tin', _tin), ('bricks', _bricks), ('sacks', _sacks), ('mixer', _mixer), ('barrow', _barrow), ('shovel', _shovel), ('barrier', _barrier), ('hat', _hat), ('wl', _worklight), ('spool', _spool), ('roll', _roll), ('hook', _hook), ('tick', _tick)]
x = -15; y = -1.5
for n, f in L:
    proto(n, f); w = PRO[n]; xs = [v.co.x for v in w.vertices]; k = max(xs) - min(xs)
    if x + k > 14: x = -13.5; y -= 4
    put(n, x - min(xs), y, 2 if n in ('hook', 'brush', 'tick') else 0); x += k + .5
for i, k in enumerate(('cob', 'li', 'wh', 'y')): put('ball_' + k, -13 + i * 1.2, 5, 11.6)
P = Pigeon(12.5, 0, 0, .5, 1.6); P2 = Pigeon(12.5, -4, 0, .2, 1.6); print('built', _t.time() - t0, {n: len(PRO[n].polygons) for n in PRO})
def pose(f): P.pose(f); P2.pose(3, flap=1, d=(0, 0, 1)); view(-90, 22, 44, (0, 1, 3.5), lens=42) if f == 0 else view(-80, 12, 20, (-9 if f == 1 else 6, 4, 5), lens=36)
run('props', 3, pose)
