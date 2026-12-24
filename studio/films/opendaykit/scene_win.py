exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#d9ebf8', strength=.42, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/opendaykit/common.py').read()); exec(open(FD + 'house.py').read())
# ---- playroom: wall, low table, the painted board the house stands on
WY = 13; mat('wall', '#aedcf7', .92); mat('grass', '#7cc47f', .7); mat('grass2', '#5fb06c', .7); mat('path', '#f7e2b8', .75)
box(120, .5, 50, 0, WY + .25, -14, 'wall', 0); mat('dado', '#fffaf0', .6, coat=.1); panels(-42, 42, WY - .25, -8, 1.6, 'dado', 1.9); box(90, .5, .4, 0, WY - .3, 1.6, 'dado', .08)
boards(-34, 34, -11, 9.5, -.6, 'oakt', 6, .8)
X0 = 6.0; rrect(35, 13.4, 2.2, .6, 'grass2', 1.2, -.6, -.6, bev=.14); rrect(34.2, 12.6, 1.9, .08, 'grass', 1.2, -.6, -.03, bev=.03)
HS = grp(X0, 0, .05)
def body(g): shell(g); sign_(g)
proto('shell', body); put('shell', 0, 0, 0, 0, 1, HS); FR = []
for s in (-1, 1): proto(f'fr{s}', lambda g: front(g, s)); g = grp(-s * -HW, 0, 0, HS); g.location.x = s * HW; o = put(f'fr{s}', 0, 0, 0, 0, 1, g); o.location.x = 0; FR.append((g, s))
# ---- rooms
for i, (h, c, hr, k) in enumerate(((2.9, 'tom', 'hair1', 0), (3.1, 'skyd', 'hair2', 0), (2.0, 'sun', 'hair1', 1), (1.85, 'leaf', 'hair2', 2), (2.9, 'leafd', 'hair1', 2), (3.0, 'sky', 'hair3', 0), (1.9, 'orange', 'hair3', 1), (1.8, 'skyd', 'hair1', 0))): proto(f'p{i}', _peg, h, c, hr, k=k)
R = grp(0, 0, 0, HS); BK = HD - .16
# hall
box(3.0, .1, .26, -5.1, BK - .05, 3.3, 'beech', .03, R); proto('cR', _coat, 'cl_r', seed=2); proto('cB', _coat, 'cl_b', seed=5); proto('cG', _coat, 'cl_g', seed=9)
for i, n in enumerate(('cR', 'cB')): put(n, -5.95 + i * 1.4, BK - .25, 3.42, 0, .46, R); ball(.09, -5.95 + i * 1.4, BK - .24, 3.45, 'pure', R, seg=12)
CAL = grp(-1.95, BK - .06, 2.36, R); CAL.scale = [1.1] * 3; box(2.7, .1, 2.9, 0, 0, -1.45, 'trim', .03, CAL); pic(2.6, 2.79, tex('cal', rough=.7), 0, -.06, 0, CAL, (pi / 2, 0, 0)); ST = []
CELL = lambda c, r: ((40 + c * 155 + 69) / 840 * 2.6 - 1.3, 1.395 - (245 + r * 160 + 82) / 900 * 2.79)
STAR = [((.21 if k % 2 == 0 else .10) * math.sin(k * pi / 5), (.21 if k % 2 == 0 else .10) * math.cos(k * pi / 5)) for k in range(10)][::-1]
for i, (c, r) in enumerate(((1, 0), (3, 0), (0, 1), (2, 1), (4, 1), (1, 2), (3, 2), (0, 3), (2, 3), (4, 3), (4, 0), (1, 1), (2, 2), (3, 3))): x, z = CELL(c, r); g = grp(x + .03, -.07, z - .02, CAL, (pi / 2, 0, 0)); (poly(STAR, .05, ('sun', 'tom')[i // 3 % 2], 0, 0, 0, g, bev=.01) if i % 3 == 0 else cyl(.17, .05, 0, 0, 0, HUE[i % 6], g, seg=24, bev=.01)); ST.append(g)
bunt((-6.6, 4.4, 4.5), (-.3, 4.4, 4.5), .12, 13, R, .42)
box(2.2, .8, .16, -5.3, 3.9, 1.1, 'beech', .04, R); [box(.16, .7, .8, -5.3 + s * .9, 3.9, F0, 'beech_v', .03, R) for s in (-1, 1)]
# front door room
_door(R, 4.9, BK - .02, F0, 1.9, 3.35); clock(2.0, BK - .12, 3.7, .62, 'pure', 'linen', 'ink', R); cyl(.42, 1.0, 3.2, 3.9, F0, 'skyd', R, .46); [(cyl(.05, 1.7, 3.2 + dx, 3.9, F0 + .3, 'frame', R, bev=0), lathe([(.05, 0), (.17, .15), (.1, 1.0), (.03, 1.25)], 3.2 + dx, 3.9, F0 + .75, m, R, 16)) for dx, m in ((-.16, 'tom'), (.17, 'sun'))]
put('p5', 1.35, 2.2, F0, .25, 1, R); rrect(.72, .95, .08, .08, 'frame', 1.95, 1.45, F0 + 1.05, R, (pi / 2 - .1, 0, .25)); rrect(.58, .78, .04, .03, 'card', 1.95, 1.385, F0 + 1.05, R, (pi / 2 - .1, 0, .25)); rrect(2.4, 1.3, .3, .06, 'cl_g', 4.9, 3.4, F0 + .04, R)
# classroom
o = grp(-2.95, BK - .06, F1 + 2.52, R); box(3.9, .14, 2.72, 0, 0, -1.36, 'frame', .05, o); pic(3.6, 2.45, tex('board', rough=.85, emit=.12), 0, -.08, 0, o, (pi / 2, 0, 0)); box(3.4, .3, .1, 0, -.18, -1.45, 'frame', .03, o); box(.5, .12, .1, .8, -.22, -1.36, 'pure', .03, o)
proto('tab', _table, 5, 2.6, 2.6, 'tom'); [proto(f'ch{m}', _chair, m) for m in ('sun', 'skyd', 'leaf')]; put('tab', -4.5, 1.3, F1, 0, .56, R)
for m, x, y, r in (('sun', -5.2, 2.55, 0), ('skyd', -3.9, 2.55, 0), ('leaf', -6.05, 1.1, pi / 2), ('sun', -2.95, 1.2, -pi / 2)): put('ch' + m, x, y, F1, r, .5, R)
proto('cubA', _cube, 'A', 'sun'); proto('cubB', _cube, 'B', 'tom'); proto('arb', _archb); proto('wed', _wedgeb); put('cubA', -5.6, 1.3, F1 + 1.46, .2, .34, R); put('arb', -4.65, 1.3, F1 + 1.46, 0, .34, R); put('wed', -4.65, 1.3, F1 + 2.04, 0, .34, R); put('p0', -.85, 1.6, F1, -.15, .92, R); put('p3', -1.95, .9, F1, .1, .92, R)
# library
box(3.3, 1.2, 3.75, 5.0, 4.0, F1, 'beech_v', .04, R)
for r in range(3): z = F1 + .2 + r * 1.2; box(3.0, .1, 1.05, 5.0, 3.38, z, 'frame', 0, R); proto(f'bk{r}', _books, 9, r + 3, 3.4, 1.9); put(f'bk{r}', 3.62, 3.5, z, 0, (.72, .5, .5), R)
proto('glo', _globe); put('glo', 2.75, 3.5, F1 + .95, 0, .5, R); cyl(.5, .95, 2.75, 3.5, F1, 'sun', R); ball(1, 1.25, 2.4, F1 + .35, 'cl_g', R, (1.0, .95, .5)); put('p6', 1.25, 2.3, F1 + .5, 0, .85, R); AK = []
for i in range(3): g = grp(.84 + i * .9, BK - .06, F1 + 3.28, R, (0, (-.07, .05, -.03)[i], 0)); box(.82, .05, .98, 0, 0, -.49, 'trim', .02, g); pic(.78, .94, tex('ask', rough=.7), 0, -.03, 0, g, (pi / 2, 0, 0)); t = grp(.2, -.12, -.12, g, (pi / 2, 0, 0)); cyl(.42, .06, 0, 0, 0, 'leafd', t, seg=28, bev=.02); rods([dense([(-.2, .0, .1), (-.06, -.15, .1), (.22, .17, .1)], .03) if False else np.array([(-.2, .02, .09), (-.06, -.14, .09), (.21, .16, .09)])], .05, 'pure', 8, parent=t); AK.append(t)
# office under the roof
proto('desk', _table, 5.2, 2.2, 2.7, 'beech'); put('desk', -2.2, 2.2, F2, 0, .62, R); LP = grp(-1.9, 2.0, F2 + 1.68, R); box(1.15, .75, .07, 0, 0, 0, 'ink', .02, LP); q = grp(0, .36, .05, LP, (-.25, 0, 0)); box(1.15, .06, .78, 0, 0, 0, 'ink', .02, q); mat('lapl', '#bfe6fb', .4, emit=1.2); box(1.02, .02, .64, 0, -.035, .06, 'lapl', 0, q); put('p4', -3.05, 3.75, F2, .3, .95, R)
PG = grp(1.85, 3.9, F2 + .55, R); box(3.0, .9, 2.0, 0, 0, 0, 'frame', .04, PG); [box(.1, .6, .55, s * 1.2, 0, -.55, 'frame', 0, PG) for s in (-1, 1)]; LET = []
for i in range(6): x, z = (i % 3 - 1) * .95, 1.05 - (i // 3) * .93; box(.86, .1, .82, x, -.42, z, 'w_sun', 0, PG); LET.append([envelope(.7, .46, 'pure', 'cream', None, PG, x + k * .035, -.55 - k * .07, z + .26 + k * .06, (pi / 2 - .1, 0, 0)) for k in range((2, 3, 2, 3, 2, 1)[i])])
# lamps, one switch per room: hall, door, class, library, office
L = [lampset(-3.6, 1.7, F1 - T_ - .02, 'leafd', 420, parent=R), lampset(3.55, 1.7, F1 - T_ - .02, 'sund', 420, parent=R), lampset(-5.6, 1.7, F2 - T_ - .02, 'sun', 420, parent=R), lampset(5.2, 1.7, F2 - T_ - .02, 'skyd', 420, parent=R), lampset(.0, 1.7, 13.5, 'leafd', 480, parent=R)]
ON = (22, 31, 40, 48, 56)
# ---- families: in the hall and on the path, each with its name flag
FA = []
def fam(x, y, z, a, c, img, t0, s=1, par=HS, side=1, fh=3.6):
    g = grp(x, y, z, par); put(a, -.5, 0, 0, .1, s, g); put(c, .85 * s, -.35, 0, -.1, s, g); f = flagon(img, len(FA), 1.52 * s, -.45, 0, fh, g, 1.75, side); FA.append((g, f, t0)); return g
fam(-5.6, 1.5, F0, 'p1', 'p2', 'name1', 46, .9, fh=2.9)
for x, y, a, c, n, t0 in ((-8.0, -4.2, 'p0', 'p3', 'name0', 55), (3.3, -4.7, 'p5', 'p6', 'name3', 63), (8.6, -4.3, 'p4', 'p2', 'name2', 71)): fam(x - X0, y, 0, a, c, n, t0, 1.12, fh=4.0)
# ---- garden: slide, trees, fence, sandpit
SL = grp(-11.6, 1.9, .05, None, (0, 0, -.12)); PR = np.array(curve([(-1.4, 4.7), (-.6, 4.6), (1.2, 3.0), (3.0, 1.2), (4.2, .62), (5.2, .55)], 8))
surf([[(x, y, z + (.42 if abs(y) > .85 else 0)) for y in (-.95, -.9, -.8, 0, .8, .9, .95)] for x, z in PR], 'sun', SL, .1); [rods([np.array([(x, s * .93, z + .44) for x, z in PR])], .1, 'tom', 8, parent=SL) for s in (-1, 1)]
for s in (-1, 1): rods([[(-2.6, s * .8, 0), (-1.5, s * .8, 6.2)], [(-.6, s * .85, 0), (-.75, s * .85, 6.2)], [(3.4, s * .7, 0), (3.4, s * .7, 1.0)]], .13, 'skyd', 10, parent=SL); rods([dense([(-1.5, s * .8, 6.2), (-1.1, s * .82, 6.45), (-.75, s * .85, 6.2)], .1)], .13, 'skyd', 10, parent=SL)
for i in range(6): x, z = -2.5 + i * .175, .7 + i * .8; rods([[(x + .02, -.8, z), (x + .02, .8, z)]], .1, 'skyd', 8, parent=SL)
KID = grp(0, 0, 0, SL); put('p7', 0, 0, 0, pi / 2, .92, KID)
proto('wt0', _woodtree, 0); proto('wt1', _woodtree, 1)
for n, x, y, s in (('wt0', -14.6, 3.6, 1.35), ('wt1', -8.3, 4.2, 1.5), ('wt1', 15.0, 3.8, 1.7), ('wt0', -4.0, 4.6, 1.3), ('wt0', 16.4, -.8, 1.0)): put(n, x, y, .04, x, s)
def pick(g): poly([(-.3, 0), (.3, 0), (.3, 1.4), (0, 1.75), (-.3, 1.4)], .16, 'pure', 0, .08, 0, g, (pi / 2, 0, 0), .03)
def fence(g, n):
    for i in range(n): poly([(-.3, 0), (.3, 0), (.3, 1.4), (0, 1.75), (-.3, 1.4)], .16, 'pure', i * .85, .08, 0, g, (pi / 2, 0, 0), .03)
    for z in (.4, 1.05): box(n * .85, .12, .2, (n - 1) * .425, .12, z, 'pure', .03, g)
proto('fen', fence, 13); put('fen', -15.6, 5.2, .04); put('fen', -5.3, 5.2, .04)
poly([(-1.0, 0), (1.0, 0), (2.0, -4.0), (3.4, -6.6), (-.2, -6.6), (-.6, -4.0)][::-1], .06, 'path', X0 + 3.0, -.4, .03, bev=.02)
for i, (ch, x, y, r) in enumerate((('C', -14.3, -4.3, -.25), ('B', -12.05, -4.8, .3), ('A', -13.2, -4.5, .1))): proto('cb' + ch, _cube, ch, ('leaf', 'tom', 'skyd')[i], 1.7); put('cb' + ch, x, y, .05 + (1.75 if i == 2 else 0), r, 1)
def cloud(g): [cyl(r, .3 + .07 * k, x, .035 * k, z, 'pure', g, rot=(pi / 2, 0, 0), bev=.08) for k, (x, z, r) in enumerate( ((0, 0, .95), (1.1, -.2, .7), (-1.1, -.22, .72), (.4, .5, .7), (-.5, .35, .6)))]
proto('cld', cloud); CL = []
for x, z, s in ((-1.9, 15.6, 1.0), (15.6, 14.9, 1.35), (18.2, 17.4, .9)): g = grp(x, 10.5, z); put('cld', 0, 0, 0, 0, s, g); rods([[(0, .1, .5), (0, .1, 14)]], .025, 'pure', 5, parent=g); CL.append(g)
CF = [confetti(x, -1.5, 8, ('sun', 'tom', 'sky', 'leaf', 'pure'), 26, 5 + i, floor=.12) for i, x in enumerate((3.5, 15.5))]
light('SUN', (-12, -16, 17), (2, 0, 4), 3.9, .08, '#ffe2b4'); light('AREA', (20, -16, 14), (4, 0, 6), 2000, 9, '#d6e6ff')
def pose(f):
    a = back((f - 5) / 34, .9)
    for g, s in FR: g.rotation_euler.z = s * (1.86 if s < 0 else 2.12) * a
    for sw, t0 in zip(L, ON): t = f - t0; sw(0 if t < 0 else .7 if t < 2 else .3 if t < 3 else smooth((t - 2) / 5) * .5 + .5)
    for g, fl, t0 in FA: pop(g, f, t0, 13); fl.rotation_euler = (0, .16 * math.exp(-max(0, f - t0) / 16) * math.sin((f - t0) * .55) + .03 * math.sin(f * .12 + t0), 0)
    for i, s in enumerate(ST): pop(s, f, 58 + i * 3.4, 8)
    for i, t in enumerate(AK): pop(t, f, 74 + i * 7, 10)
    u = cl((f - 74) / 26); u = u * u * (1.6 - .6 * u); j = u * (len(PR) - 1); a_ = min(len(PR) - 2, int(j)); p = PR[a_] + (PR[a_ + 1] - PR[a_]) * (j - a_); d = PR[a_ + 1] - PR[a_]; KID.location = (p[0], 0, p[1] + .04); KID.rotation_euler.y = math.atan2(-d[1], d[0]) * .75
    for i, g in enumerate(CL): g.rotation_euler = (0, 0, .25 * math.sin(f * .03 + i))
    [burst(c, f, 84 + 6 * i) for i, c in enumerate(CF)]
    k = smooth(f / 118); view(-93 + 5 * k, 10.5 - 1.5 * k, 45 - 3.2 * k, (.6 + .2 * k, 0, 7.95), 0, 0, 43)
S.cycles.adaptive_threshold = .14; light_cheaply(); run('win', 120, pose)
