exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#5577d8', strength=.42, exposure=.4); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/squadbook/common.py').read())
stock('ball', 'bally', 'tree0', 'tree1', 'tree2', 'cone', 'hedge')
mat('lett', '#ffffff', .3, coat=.4, emit=.0); mat('lett2', '#ffe100', .35, coat=.3, emit=.28); mat('seatb', '#1450dd', .45, coat=.2); mat('seatw', '#f4f7ff', .45, coat=.2); mat('seaty', '#ffdc00', .45, coat=.2); mat('roof', '#0B41C4', .4, coat=.3); mat('under', '#dfe7f8', .8); mat('step1', '#9fb0d4', .85); mat('ntw1', '#5470c8', .7, emit=.10); mat('ntw2', '#4059b0', .7, emit=.10); mat('ntw3', '#7488d6', .7, emit=.10); mat('nhill', '#1c3486', .95); mat('nhill2', '#3a56b4', .95, emit=.12); mat('bunty', '#ffdc00', .7); mat('buntw', '#ffffff', .7); mat('podw', '#ffffff', .4, coat=.3)
LAMP = mat('lampf', '#fff6dd', .4, emit=.2); LE = LAMP.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
WIN = mat('winl', '#ffd98a', .5, emit=2.4); ROOFL = mat('roofl', '#fff1cf', .5, emit=.1); RE_ = ROOFL.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
# ---- evening over Hong Kong
sky(((0, '#ffcf8a'), (.3, '#ffb48c'), (.42, '#c49be6'), (.58, '#4f7df0'), (1, '#1240c0')), y=130, top=36, power=1.25)
lawn('p_name', -60, 60, -12.4, 40, [(-19, 19, -12.3, -2.6, 95), (-20, -13, -2.6, 8, 70), (13, 20, -2.6, 8, 70), (-30, -20, -6, 8, 34), (20, 30, -6, 8, 34), (-13, 13, 1.8, 8, 55), (-28, 28, 8, 25, 26)], .32, .055, bright=1.95); box(300, 100, .1, 0, 85, -.12, 'leafc', 0)
ridge(112, [(-100, 12), (-70, 17), (-44, 12), (-18, 13), (6, 16), (30, 15), (58, 20), (100, 15)], 'nhill2')
TW = [(f'nt{k}', *a) for k, a in enumerate(((4.4, 3.4, 26, 'ntw1', 'nhill', 3), (5.4, 3.4, 20, 'ntw2', 'nhill', 4), (3.8, 3.4, 31, 'ntw3', 'nhill', 3), (5.0, 3.6, 23, 'ntw1', 'nhill', 4), (4.2, 3.4, 17, 'ntw3', 'nhill', 3)))]
for t in TW: proto(t[0], _tower, *t[1:], lit='winl', sd=len(t[0]) + TW.index(t))
q = random.Random(12); x = -64
while x < 64: k = q.choice((0, 1, 2, 3, 4)); s = q.uniform(.52, .70) * (1.0 + .28 * math.exp(-((abs(x) - 20) / 10) ** 2)); put(f'nt{k}', x, 66 + q.uniform(-3, 5), 0, q.uniform(-.1, .1), s); x += q.uniform(2.7, 4.2) + (1.6 if q.random() < .25 else 0)
# ---- stands: steps, seats, roof
SEATM = ('seatb', 'seatw', 'seaty')
def seat(g, m): rrect(.92, .8, .16, .16, m, 0, 0, .34, g, bev=.05, n=3); o = rrect(.92, .86, .22, .15, m, 0, .42, .44, g, (pi / 2 - .16, 0, 0), .05, 3); o.location = (0, .46, .84); box(.18, .5, .36, 0, .1, 0, 'night', 0, g)
for m in SEATM: proto('st_' + m, seat, m)
WORD = {}   # pattern in the seats: a white band and a big tick
def stand(g, n=22, rows=8, tick=True):
    w = n * 1.12
    for r in range(rows): box(w + 1.2, 1.5, .72 * (r + 1) + .5, 0, r * 1.45, 0, 'concrete' if r % 2 else 'concrete2', .03, g)
    T = [(.36, .42), (.43, .22), (.68, .86)]; L = []
    for r in range(rows):
        for c in range(n):
            if c in (int(n * .25), int(n * .75)): continue
            u = (c + .5) / n; v = (r + .5) / rows; d = 9
            if tick:
                for (a, b), (e, f_) in zip(T, T[1:]):
                    ax, ay, bx, by = a * w, b * rows * 1.1, e * w, f_ * rows * 1.1; px, py = u * w, v * rows * 1.1; t = cl(((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); d = min(d, math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)))
            m = 'seaty' if d < .75 else ('seatw' if not tick and (c + r) % 7 == 0 else 'seatb'); put('st_' + m, (c + .5) * 1.12 - w / 2, r * 1.45 - .1, .72 * (r + 1) + .5, 0, 1, g)
    H = .72 * rows + 4.4; D = rows * 1.45; box(w + 2, .5, H, 0, D - .4, 0, 'roof', .05, g); box(w + 2.4, D * .92, .34, 0, D * .56, H, 'roof', .08, g, (.07, 0, 0)); box(w + 2.4, .3, .95, 0, D * .10, H - .55, 'yellow', .08, g); box(w + 1.6, .24, .16, 0, D * .10 + .5, H - .5, 'roofl', .03, g)
    for x in np.linspace(-w / 2 + .6, w / 2 - .6, 6): rods([[(x, D * .5, H * .1), (x, D * .5, H - .1)]], .13, 'chalk', 8, parent=g); rods([[(x, D * .5, H - 2.0), (x, D * .16, H - .3)]], .09, 'chalk', 8, parent=g)
    rods([[(-w / 2 - .5, -1.05, 1.75), (w / 2 + .5, -1.05, 1.75)]] + [[(x, -1.05, .2), (x, -1.05, 1.75)] for x in np.linspace(-w / 2 - .5, w / 2 + .5, 12)], .07, 'chalk', 6, parent=g)
proto('standM', stand, 30, 7, True); put('standM', 0, 30.5, 1.7, 0, 1.0); box(37, 12, 2, 0, 36.2, -.25, 'roof', .05); proto('standS', stand, 16, 7, False); put('standS', -30, 21, .6, .72, 1); put('standS', 30, 21, .6, -.72, 1)
for i, b in enumerate(('b_zh', 'b_tiger', 'b_sat', 'b_u8', 'b_zh')): hoarding(-24.8 + i * 12.4, 27.4, b, w=12, h=2.3)
goal(-23.5, 11, 13, 5.6, 3.6, 0, pi / 2); goal(23.5, 11, 13, 5.6, 3.6, 0, -pi / 2)
# scoreboard above the stand
SB_ = grp(0, 38, 11.7); box(11.5, .8, 5.0, 0, 0, 0, 'night', .15, SB_); pic(10.8, 4.46, tex('score', emit=1.6, rough=.4), 0, -.42, 2.5, SB_, (pi / 2, 0, 0)); [box(.5, .5, 9, s * 4, .3, -8.6, 'alu', .05, SB_) for s in (-1, 1)]
# ---- floodlights
PH = 11.0
def pylon(g, h=PH):
    a = 1.0; L = [];
    for sx in (-1, 1):
        for sy in (-1, 1): L.append([(sx * a, sy * a, 0), (sx * .45, sy * .45, h)])
    for i in range(9):
        z0, z1 = h * i / 9, h * (i + 1) / 9; r0, r1 = a - .55 * i / 9, a - .55 * (i + 1) / 9; s = 1 if i % 2 else -1; L += [[(-s * r0, -r0, z0), (s * r1, -r1, z1)], [(-s * r0, r0, z0), (s * r1, r1, z1)], [(r0, -s * r0, z0), (r1, s * r1, z1)], [(-r0, -s * r0, z0), (-r1, s * r1, z1)]]
    rods(L, .10, 'chalk', 6, parent=g); H = grp(0, -.5, h, g, (.28, 0, 0)); box(7.0, .4, 4.4, 0, 0, 0, 'night', .1, H)
    for i in range(5):
        for j in range(3): cyl(.58, .35, -2.7 + i * 1.35, -.2, .8 + j * 1.4, 'chrome', H, rot=(pi / 2, 0, 0), bev=.03)
def lamps(g):
    H = grp(0, -.5, PH, g, (.28, 0, 0))
    for i in range(5):
        for j in range(3): cyl(.5, .12, -2.7 + i * 1.35, -.52, .8 + j * 1.4, 'lampf', H, rot=(pi / 2, 0, 0), bev=.03)
proto('pyl', pylon); FL = []
for k, (x, y, rz, s) in enumerate(((-19.6, 26.4, .30, 1.08), (19.6, 26.4, -.30, 1.08))):
    if k < 2: put('pyl', x, y, 0, rz, s)
    m = mat(f'lamp{k}', '#fff3d2', .4, emit=.1); m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = lin('#fff0c8'); M['lampf'] = m; proto(f'lmp{k}', lamps); (put(f'lmp{k}', x, y, 0, rz, s) if k < 2 else None)
    l = light('SPOT', (x * .9, y - 3, 17), (x * -.05, -2, 1), 0, 1.5, '#fff1d2'); l.data.shadow_soft_size = 1.6; FL.append((l, m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'], (9000, 9000, 6000, 6000)[k], (20, 34, 20, 34)[k]))
for n, x, y, s in (('tree0', -24, 33, 1.1), ('tree2', -19.4, 36, 1.2), ('tree1', 20, 36, 1.2), ('tree0', 24.5, 33, 1.15), ('tree1', -44, 24, 1.3), ('tree1', 44, 24, 1.3), ('tree0', -39, 30, 1.3), ('tree0', 39, 30, 1.3)): put(n, x, y, 0, x * 1.7, s)
# ---- bunting between the pylons, in front of the stand
def bunt(p0, p1, sagz, n):
    P = np.array([(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, p0[2] + (p1[2] - p0[2]) * t - sagz * 4 * t * (1 - t)) for t in np.linspace(0, 1, 60)]); rods([P], .04, 'chalk', 5); r = []
    for i in range(n): t = (i + .5) / n; j = t * 59; a = int(j); c = P[a] + (P[min(59, a + 1)] - P[a]) * (j - a); r.append(poly([(-.5, 0), (0, -1.25), (.5, 0)], .03, ('bunty', 'buntw', 'cobalt2')[i % 3], c[0], c[1], c[2] - .02, None, (pi / 2, 0, 0), 0))
    return r
BU = bunt((-19, 26, 11.4), (0, 29.6, 10.9), 1.5, 14) + bunt((0, 29.6, 10.9), (19, 26, 11.4), 1.5, 14)
# ---- the name on a winners' step on the centre circle
BZ = 2.45; LY = -1.25; LT = word('SquadBook', 7.3, -.95, LY, BZ, ['lett'] * 5 + ['lett2'] * 4, gap=.34, ext=.52, bev=.045, ft=BC7); bpy.context.view_layer.update()
QX = LT[1][0].location.x; QW = 1.62; xl, xr = -13.6, 13.6   # the step has a gap in front, where the tail of the q hangs down
rrect(29.0, 5.4, 1.0, .72, 'podw', 0, 0, 0, bev=.1); box(xr - xl, 2.2, BZ - .72, 0, 1.0, .72, 'cobalt', .1)
for a_, b_ in ((xl, QX - QW), (QX + QW, xr)): rrect(b_ - a_, 2.5, .35, BZ - .72, 'cobalt', (a_ + b_) / 2, -1.05, .72, bev=.1); box(b_ - a_ - .7, .06, .13, (a_ + b_) / 2, -2.31, BZ - .34, 'yellow', .02)
xe = LT[-1][0].location.x; FB = grp(xe + 2.75, LY + .1, BZ + 1.0); FBO = put('ball', 0, 0, 0, (.5, .4, .2), 1.0, FB)
for x, y, r in ((-12.4, -5.4, .3), (14.0, -4.6, -.2), (-14.2, -4.2, 1)): put('cone', x, y, 0, r, .8)
put('ball', -10.2, -6.2, .85, (.4, .8, .3), .85); put('bally', 9.9, -6.4, .85, (.2, .3, .7), .85); put('ball', 11.4, -7.3, .85, (.7, .1, .7), .85)
# ---- the board along the touchline in front: the words go there
box(90, .5, 12.4, 0, -12.6, -10.0, 'cobalt', .08); box(90, .7, .16, 0, -12.6, 2.4, 'podw', .04)
C1 = confetti(-13.5, -1.5, 3.2, ('yellow', 'chalk', 'cobalt2', 'yellow', 'orange'), 55, 5); C2 = confetti(13.5, -1.5, 3.2, ('yellow', 'chalk', 'cobalt2', 'yellow', 'orange'), 55, 9)
KEY = light('AREA', (-15, -13, 13), (0, 0, 3), 2600, 5, '#fff0d8'); FILL = light('AREA', (14, -14, 9), (0, 0, 3), 900, 6, '#c9d8ff'); light('AREA', (0, 20, 26), (0, 31, 3), 1500, 10, '#dfe8ff')
def flick(f, t0):
    """a big lamp starts: two short flashes, then full"""
    t = f - t0; return 0 if t < 0 else (.55 if t < 2 else .15 if t < 4 else .8 if t < 6 else .55 if t < 7 else smooth((t - 6) / 8) * .3 + .7)
def pose(f):
    rise(LT, f, 3, BZ, 3.4, 1.0); a = 0
    for l, e, p, t0 in FL: v = flick(f, t0); l.data.energy = p * v * 4.6; e.default_value = .12 + 13 * v; a += v / 2
    RE_.default_value = .3 + 5 * a; KEY.data.energy = 1500 + 1500 * a
    t = (f - 40) / 24; hide(FB, t <= 0); u = cl(t); FB.location = (xe + 2.75 + 6 * (1 - u) ** 1.5, LY + .1, BZ + 1.0 + 9 * (1 - bounce(u))); FBO.rotation_euler = (.35, .4 + 4 * (1 - u) ** 1.5, .2)
    for i, o in enumerate(BU): o.rotation_euler.x = pi / 2 + .22 * math.sin(f * .16 + i * .9)
    burst(C1, f, 58); burst(C2, f, 62)
    k = smooth(f / 129); view(-94 + 7 * k, 9.6 - 1.0 * k, 38 - 2.6 * k, (.15, 0, 4.9), 0, -.026, 37.2)
S.cycles.adaptive_threshold = .14; S.cycles.diffuse_bounces = 1; light_cheaply(); run('name', 130, pose)
