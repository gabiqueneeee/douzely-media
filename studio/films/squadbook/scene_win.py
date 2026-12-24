exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfeaff', strength=.62, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/squadbook/common.py').read())
stock('ball', 'bally', 'bottle', 'bottlew', 'crate', 'whistle', 'watch', 'discs', 'cone', 'netbag', 'bootL', 'bootR', 'bootLy', 'bootRy')
mat('plast', '#bcd4ff', .9); mat('tilew', '#f8fafd', .18, 0, 0, .6); mat('grout', '#c9d2e2', .9); mat('trimw', '#ffffff', .4, coat=.2); mat('towel', '#ffffff', .95); mat('kit', '#0B41C4', .8); mat('kit2', '#ffdc00', .8); mat('gold', '#e6b93a', .2, 1)
# ---- the changing room: white wall above, blue boards behind the shirts, white tiles below, wooden floor
WY = 8.0; box(120, 1, 30, 0, WY + .52, 0, 'plast', 0); panels(-36, 36, WY - .22, 5.9, 12.0, 'cobalt', 1.2); box(80, .55, .34, 0, WY - .2, 11.9, 'trimw', .08); box(80, .5, .3, 0, WY - .2, 5.75, 'trimw', .08)
box(80, .1, 6, 0, WY - .02, 0, 'grout', 0)
def tiles(g):
    for r in range(5):
        for c in range(38): box(1.13, .12, 1.08, -22.8 + c * 1.2 + (.6 if r % 2 else 0), WY - .1, .25 + r * 1.14, 'tilew', .05, g)
proto('tiles', tiles); put('tiles'); box(80, .3, .5, 0, WY - .2, 0, 'cobalt', .06)
def floor(g):
    q = random.Random(4)
    for r in range(17):
        x = -30 + q.uniform(-4, 0)
        while x < 30: w = q.uniform(5, 9); box(w - .04, 1.16, .2, x + w / 2, -10.5 + r * 1.2, -.2, 'floorw', .025, g); x += w
floor(None)
# ---- hook rail, team sheet, bench
P_ = 2.44; X = [(i - 5) * P_ for i in range(11)]; HZ = 11.05; box(29.2, .3, .62, 0, WY - .5, HZ - .1, 'pine', .06)
for x in X: cyl(.26, .12, x, WY - .66, HZ + .2, 'chrome', rot=(pi / 2, 0, 0)); rods([dense([(x, WY - .7, HZ + .2), (x, WY - 1.05, HZ + .1), (x, WY - 1.22, HZ + .22), (x, WY - 1.24, HZ + .42)], .05)], .07, 'chrome', 8); ball(.12, x, WY - 1.24, HZ + .46, 'chrome', seg=12)
SW, SH = 11 * P_, 11 * P_ * 470 / 3300; SZ = 3.35; SY = WY - 1.0; SL = grp(0, SY, SZ, None, (-.12, 0, 0)); box(SW + .7, .3, SH + .7, 0, .17, -.35, 'pine', .08, SL); pic(SW, SH, tex('sheet', rough=.85), 0, -.01, SH / 2, SL, (pi / 2, 0, 0)); box(SW + .2, .5, .16, 0, -.2, -.42, 'pine', .05, SL); [box(.8, .16, .14, x, -.28, -.26, 'chalk', .06, SL, r) for x, r in ((6, .2), (-9.7, -.1))]
TKS = []
for i, x in enumerate(X):
    o = pic(1.75, 1.75, alpha(('m_here1', 'm_here2', 'm_here3')[i % 3], .15), x + .06, -.05 - .002 * i, SH * .36 + .04 * (i % 2), SL, (pi / 2, 0, 0)); TKS.append(o)
def draw(o, g):
    """the chalk goes from left to right"""
    hide(o, g <= 0); g = max(.02, cl(g)); w = 1.75; me = o.data; X1 = -w / 2 + w * g; me.vertices.foreach_set('co', np.array([(-w / 2, -w / 2, 0), (X1, -w / 2, 0), (X1, w / 2, 0), (-w / 2, w / 2, 0)], np.float32).ravel()); me.uv_layers.active.data.foreach_set('uv', np.array([(0, 0), (g, 0), (g, 1), (0, 1)], np.float32).ravel()); me.update()
def bench(g):
    for y in (4.0, 5.1): box(30, 1.0, .3, 0, y, 2.35, 'pine', .08, g)
    for x in (-13.6, -6.8, 0, 6.8, 13.6): rods([dense([(x, 3.7, 0), (x, 3.7, 1.9), (x, 3.9, 2.25), (x, 5.2, 2.25), (x, 5.5, 1.9), (x, 5.5, 0)], .12)], .13, 'cobalt', 10, parent=g); box(.5, .5, .1, x, 3.7, 0, 'cobalt', .03, g); box(.5, .5, .1, x, 5.5, 0, 'cobalt', .03, g)
    rods([[(-13.6, 4.6, .7), (13.6, 4.6, .7)]], .1, 'cobalt', 8, parent=g)
proto('benchw', bench); put('benchw')
# ---- shirts and boots
SHS = []; BTS = []
for k in range(1, 12): proto(f'sh{k}', _shirt, k)
for i, x in enumerate(X):
    g = grp(x, WY - 1.12, HZ + .12); put(f'sh{i + 1}', 0, 0, 0, 0, 1.14, g); SHS.append(g); y = i in (3, 8); b = []
    for s in (-1, 1): h = grp(x + s * .47, 2.15 - .1 * (i % 3), 0, None, (0, 0, s * .10 + .12 * math.sin(i * 2.3))); put(('bootLy' if s < 0 else 'bootRy') if y else ('bootL' if s < 0 else 'bootR'), 0, 0, 0, 0, .92, h); b.append(h)
    BTS.append(b)
# ---- round the edges: window with sun, shelf with a cup, kit bag, towels, bottles
def cup(g): lathe([(.7, 0), (.72, .3), (.5, .4), (.22, .7), (.2, 1.0), (.5, 1.3), (.95, 1.9), (1.05, 2.8), (1.1, 2.95), (1.0, 2.9), (.85, 1.95), (.3, 1.35), (0, 1.3)], 0, 0, 0, 'gold', g, 40); lathe([(.85, 0), (.85, .55), (0, .56)], 0, 0, -.5, 'night', g, 40); [rods([dense([(s * .98, 0, 2.7), (s * 1.6, 0, 2.6), (s * 1.6, 0, 1.9), (s * .85, 0, 1.6)], .1)], .09, 'gold', 8, parent=g) for s in (-1, 1)]
proto('cup', cup); box(9.6, 1.9, .26, 11.6, WY - .9, 13.0, 'pine', .06); [box(.2, 1.4, .8, x, WY - .75, 12.2, 'cobalt', .05) for x in (8, 15)]
put('cup', 8.9, WY - 1, 13.68, 0, .82); put('ball', 11.1, WY - 1, 14.18, (.5, .3, .2), .92); put('discs', 13.1, WY - 1, 13.26, 0, .8); put('bally', 15.0, WY - 1, 14.14, (.2, .9, 1), .88)
def towels(g): [rrect(2.3, 1.5, .5, .42, ('towel', 'kit', 'towel', 'kit2')[i], .04 * (i % 2), 0, i * .43, g, bev=.14) for i in range(4)]
proto('towels', towels); put('towels', 12.2, 4.6, 2.66, .1, 1.0); put('bottle', -14.7, 4.4, 2.66, .2, .76); put('bottlew', -13.7, 4.9, 2.66, -.3, .76); put('whistle', 9.2, 4.2, 2.66, .5, .62)
def bag(g):
    S = [(-3.1, .85), (-2.95, 1.15), (-2.3, 1.32), (0, 1.38), (2.3, 1.32), (2.95, 1.15), (3.1, .85)]; surf([[(x, r * math.copysign(abs(math.cos(2 * pi * j / 28)) ** .75, math.cos(2 * pi * j / 28)), 1.3 + r * .95 * math.copysign(abs(math.sin(2 * pi * j / 28)) ** .75, math.sin(2 * pi * j / 28))) for j in range(29)] for x, r in S], 'kit', g)
    for s in (-1, 1): cyl(1.0, .12, s * 3.1, 0, 1.3, 'kit2', g, rot=(0, s * pi / 2, 0), bev=.05); surf([[(s * 1.5 + a, 1.45 * math.cos(b), 1.32 + 1.4 * math.sin(b)) for a in (-.17, .17)] for b in np.linspace(0, 2 * pi, 40)], 'kit2', g, .05); rods([dense([(s * 1.5, -1.42, 1.9), (s * .9, -1.75, 2.9), (0, -1.75, 3.15)], .1)], .13, 'kit2', 8, parent=g)
    rods([[(-2.6, 0, 2.68), (2.6, 0, 2.68)]], .06, 'night', 6, parent=g)
proto('bag', bag); put('bag', -16.6, -.7, 0, .34, .95); put('netbag', 15.4, .6, 0, .5, .92); put('cone', 12.4, -1.6, 0, .3, .95)
R_ = .9; B = grp(0, 0, R_); BB = put('ball', 0, 0, 0, 0, R_, B)
# sun through a high window, on the wall
box(3.8, .2, 5, -40, 0, 0, 'plast', 0)
light('SUN', (-9, -11, 13), (0, 4, 4), 3.0, .1, '#fff0d8'); light('AREA', (17, -12, 13), (0, 5, 6), 1700, 9, '#dbe8ff')
E1 = 6.6
def pose(f):
    for i, (g, tk, bt) in enumerate(zip(SHS, TKS, BTS)):
        t0 = 2 + i * E1; t = (f - t0) / 11; hide(g, t <= 0); g.scale = [max(.05, smooth(t * 2.6))] * 3; u = cl(t); a = max(0, f - t0 - 11); g.location.z = HZ + .12 + 2.3 * (1 - u) ** 2 * (t < 1) + (.10 * math.exp(-a / 5) * abs(math.sin(a * .5)) if t >= 1 else 0); g.rotation_euler = (.10 * math.exp(-a / 10) * math.cos(a * .5) * (t >= 1), .17 * math.exp(-a / 11) * math.sin(a * .42) * (t >= 1), 0)
        draw(tk, (f - t0 - 11) / 6)
        for s, h in enumerate(bt): t1 = t0 + 7 + s * 3; v = (f - t1) / 9; hide(h, v <= 0); h.location.z = 2.2 * (1 - bounce(v)) if v < 1 else 0
    t = cl((f - 66) / 40); x = -19 + 21.6 * (1 - (1 - t) ** 2.2); B.location = (x, -1.5 + .9 * t, R_); B.rotation_euler = (0, (x + 19) / R_, 0); hide(B, f < 66)
    k = smooth(f / 121); view(-95 + 7 * k, 7.6 - .6 * k, 37.2 - 2.4 * k, (.15, 3, 7.35), 0, 0, 41)
light_cheaply(); run('win', 122, pose)
