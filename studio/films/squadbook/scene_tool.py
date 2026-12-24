exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#cfe2ff', strength=.55, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/squadbook/common.py').read())
stock('ball', 'bally', 'cone', 'discs', 'bottle', 'bottlew', 'whistle', 'watch', 'tree0', 'tree1', 'tree2', 'hedge', 'cloud0', 'cloud1', 'towA', 'towB', 'towC', 'towD', 'netbag')
G = -3.0   # the grass lies lower than the bench seat (z = 0)
sky(((0, '#c2e6ff'), (.28, '#8cc6ff'), (.58, '#3f8df4'), (1, '#1556dc')), y=130, top=44, power=1.2)
lawn('p_tool', -60, 60, 0, 60, [(-26, 22, 4, 14, 46), (-34, 30, 14, 34, 30)], .34, .06, z=G, bright=1.42); box(300, 100, .1, 0, 105, G - .12, 'leafb', 0)
ridge(112, [(-100, 7), (-64, 7), (-40, 5.5), (-14, 7.5), (10, 16), (34, 22), (56, 17), (100, 20)], 'hill2', G); ridge(96, [(-100, 5), (-50, 7), (-25, 5), (0, 7), (26, 13), (50, 10), (100, 12)], 'hill1', G)
for n, x, y, s in (('towC', 14, 78, .95), ('towA', 20.5, 76, .9), ('towB', 27, 77, 1.05), ('towD', 34, 78, 1.1), ('towC', 41, 80, 1.05), ('towA', 47, 77, 1.1), ('towB', -38, 82, .5), ('towA', -43, 82, .45)): put(n, x, y, G, .04, s)
for n, x, y, z, s in (('cloud0', -8, 104, 25, 1.25), ('cloud1', 24, 102, 33, 1.7), ('cloud1', -44, 104, 28, 1.3)): put(n, x, y, z, 0, s)
for n, x, y, s in (('tree2', -38, 46, 1.1), ('tree0', -32, 48, .82), ('tree2', -26, 46, 1.05), ('tree1', -21, 47, .8), ('tree2', -15.5, 48, 1.0), ('tree0', -9.5, 48, .85), ('tree2', -4, 46, 1.1), ('tree1', 1.5, 47, .95), ('tree0', 7.5, 47, 1.05), ('tree0', 15, 45, 1.25), ('tree2', 21.5, 44, 1.35), ('tree1', 27.5, 45, 1.2), ('tree0', 34, 46, 1.3)): put(n, x, y, G, x * 1.7, s)
for i in range(10): put('hedge', -38 + i * 8.0, 39.6 + .1 * (i % 2), G, 0, (1.02, 1.1, 1.75))
for i, b in enumerate(('b_zh', 'b_tiger', 'b_sat', 'b_u8', 'b_zh', 'b_tiger')): hoarding(-32 + i * 12.4, 36.4, b, w=12, h=2.6, z=G)
goal(-9, 30, 18, 7.2, 5, G)
for i, (x, y) in enumerate(((-24, 24), (-26.5, 27), (13.5, 25), (16.5, 27.5))): put('cone', x, y, G, i, 1.25)
put('netbag', 19.5, 20, G, .4, 1.15)
# ---- the bench seat in front, with the phone on it
for i, y in enumerate((-9.6, -6.6, -3.6, -.6, 2.4)): box(70, 2.85, .8, 0, y, -.8, 'pine', .14)
for x in (-15.5, 15.5): [cyl(.2, .06, x, y, 0, 'chrome', bev=.03) for y in (-3.6, -.6, 2.4)]
PX, PY = 5.6, .6; ph = phone(PX, PY, .42, (-.07, 0, -.10), h=11.3)
ST = grp(PX, PY, 0, None, (0, 0, -.10)); rrect(5.0, 3.0, .7, .42, 'yelg', 0, .25, 0, ST, bev=.1); box(4.2, .42, .62, 0, -.72, .3, 'yelg', .12, ST); box(3.2, .5, 4.2, 0, 1.0, .2, 'yelg', .16, ST, (-.2, 0, 0))
put('ball', 12.6, 1.0, 2.05, (.5, .25, .4), 2.05); put('bottle', -13.6, 1.9, 0, .1, 1.32); put('bottlew', -11.2, 2.7, 0, -.2, 1.32); put('discs', 11.6, -3.2, 0, .3, 1.0)
put('watch', -7.6, .9, 1.0, (.72, 0, .22), 1.12); box(1.5, 1.2, .9, -7.4, 1.7, 0, 'cobalt', .1, rot=.22); put('whistle', -3.0, -1.2, 0, .5, 1.18)
rods([dense([(-4.3, -1.7, .95), (-5.4, -2.6, .16), (-7.6, -3.4, .12), (-9.8, -2.6, .12), (-10.6, -1.2, .12), (-9.4, -.4, .14), (-8.0, -1.4, .2), (-6.4, -2.7, .3), (-4.6, -2.4, .4), (-4.2, -1.75, .95)], .1)], .11, 'cobalt', 10)
# ---- one ball on the pitch for each child who is here
TK = (26, 36, 46, 56, 76, 86, 96, 106); BL = []
for i, t in enumerate(TK): g = grp(-19.0 + i * 2.92, 25.2, G + 1.4); o = put('ball' if i != 2 else 'bally', 0, 0, 0, (i * 1.1, i * .8, i), 1.4, g); BL.append((g, o, t + 2, i))
light('SUN', (-10, -12, 15), (0, 2, 3), 3.9, .08, '#fff0d6'); light('AREA', (20, -14, 14), (2, 2, 4), 1700, 9, '#dbe8ff')
def pose(f):
    for g, o, t0, i in BL:
        t = (f - t0) / 16; hide(g, t <= 0); g.location.z = G + 1.4 + 6 * (1 - bounce(t)); g.rotation_euler = (0, 0, 0); q = 1 - .10 * math.exp(-max(0, f - t0 - 6) / 3) * (t > .36) ; g.scale = (1 / q ** .5, 1 / q ** .5, q)
    k = smooth(f / 118); view(-95.5 + 6 * k, 5.6 + .8 * k, 33 - 3 * k, (.1 + .7 * k, 0, 5.75), 0, 0, 43)
light_cheaply(); run('tool', 120, pose)
