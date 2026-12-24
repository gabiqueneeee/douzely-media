exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#ffffff', strength=.45, exposure=.3); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/bestbits/common.py').read())
mat('lett', '#0d0e11', .3, 0, 0, .5); mat('sty', '#ffc400', .5); mat('bulbs', '#fff0c0', .5, 0, 5)
# ---- yellow stage
strip([(-7.6, 0), (9, 0)] + [(9 + 7 * math.sin(a), 7 - 7 * math.cos(a)) for a in np.linspace(.1, pi / 2, 14)] + [(16, 60)], 200, 'wally', axis='x', thick=.01); FZ = 1.6; rrect(46, 17, 1.6, FZ - .1, 'ink', 0, 1.6, 0, bev=.12); rrect(45.2, 16.4, 1.5, .12, 'sty', 0, 1.6, FZ - .1, bev=.03)
YF = 1.6 - 8.5; box(90, .5, 14, 0, YF - .8, -13.4, 'ink', .08); box(90, .75, .18, 0, YF - .8, .6, 'brs', .04); [ball(.24, x, YF - 1.12, .98, 'bulbs', None, (1, 1, 1), 14) for x in np.arange(-27, 27.1, 1.8)]; [cyl(.27, .16, x, YF - 1.12, .76, 'brs', seg=14) for x in np.arange(-27, 27.1, 1.8)]
# ---- equaliser: rounded white bars with a coral cap that floats above
EQ = []; NB = 27
for i in range(NB): x = (i - (NB - 1) / 2) * 1.3; g = grp(x, 5.6, FZ); box(.84, .84, 1, 0, 0, 0, 'pure', .02, g); c = grp(x, 5.6, FZ); box(.84, .84, .26, 0, 0, 0, 'ink', .06, c); EQ.append((g, c, i))
def eqh(i, f):
    e = .35 + .65 * math.exp(-((i - 13) / 9.5) ** 2); return 2.2 + 12.2 * e * (.28 + .72 * abs(.5 + .28 * math.sin(f * .115 + i * 1.9) + .22 * math.sin(f * .071 + i * 3.7 + 1)))
# ---- speaker towers, microphones, lights
proto('spkB', _spk, 2.5, 4.1, 2.2, 'ink', 'pure'); proto('spkW', _spk, 2.5, 4.1, 2.2, 'nutv', 'sun')
for s in (-1, 1): put('spkB', s * 20.6, 3.4, FZ, -s * .3, 1.55); put('spkW', s * 20.6, 3.5, FZ + 4.1 * 1.55, -s * .3, 1.35)
proto('micP', _mic, 'pure'); proto('mst', lambda g: (cyl(1.0, .2, 0, 0, 0, 'ink', g, seg=40, bev=.05), cyl(.12, 4.6, 0, 0, .2, 'chrome', g, seg=14), cyl(.2, .5, 0, 0, 3.0, 'ink', g, seg=16)))
for s in (-1, 1): put('mst', s * 17.7, 1.2, FZ); put('micP', s * 17.7, 1.2, FZ + 7.4, (0, -s * .12, s * .3), 1.12)
def _can(g): q = grp(0, 0, 0, g, (0, 0, 0)); cyl(.75, 1.7, 0, 0, 0, 'ink', q, .55, 32, bev=.05); cyl(.68, .06, 0, 0, -.04, 'bulbs', q, seg=32); torus(.78, .07, 0, 0, .02, 'inkm', q, k=8, seg=36); rods([dense([(-.85, 0, .9), (-.9, 0, 2.0), (0, 0, 2.6), (.9, 0, 2.0), (.85, 0, .9)], .1)], .06, 'inkm', 6, parent=q)
def _truss(g, L=44):
    P = [[(-L / 2, y, z), (L / 2, y, z)] for y, z in ((-.45, 0), (.45, 0), (0, .8))]; n = int(L / 1.1); 
    for i in range(n): x0 = -L / 2 + i * 1.1; P += [[(x0, -.45, 0), (x0 + .55, 0, .8)], [(x0 + .55, 0, .8), (x0 + 1.1, -.45, 0)], [(x0, .45, 0), (x0 + .55, 0, .8)]]
    rods(P, .07, 'inkm', 5, parent=g)
proto('truss', _truss); put('truss', 0, 1.0, 18.1); proto('can', _can); [put('can', x, 1.0, 15.7, (-.45, x * .018, 0), .95) for x in (-14, -8.4, -2.8, 2.8, 8.4, 14)]
# ---- the name
LY = -1.9; SZ = 7.15; PZ = FZ + 1.55; rrect(37, 4.4, 1.0, 1.0, 'ink', 0, LY + .3, FZ, bev=.1); rrect(35.6, 3.6, .8, .55, 'coral', 0, LY + .3, FZ + 1.0, bev=.08); LT = word('BestBits', SZ, 0, LY, PZ + .02, 'lett', gap=.36, ext=.85, bev=.06, ft=UN); bpy.context.view_layer.update()
xs = [(min((o.matrix_world @ Vector(q)).x for q in o.bound_box), max((o.matrix_world @ Vector(q)).x for q in o.bound_box), max((o.matrix_world @ Vector(q)).z for q in o.bound_box)) for _, o in LT]; print('letters', [[round(v, 2) for v in q] for q in xs])
k_ = 1.85; B0 = LT[0][0].location.x + .5; [setattr(g.location, 'x', g.location.x + .5) for g, _ in LT[1:]]; BW = xs[0][1] - xs[0][0]; BX = (xs[0][0] + xs[0][1]) / 2 - k_; BT = xs[0][2]
proto('cans', _cans, 'pure', 'ink', 'coral', 1.55, .56, .88); HS = (BW / 2 + .2) / 1.15; HP = grp(BX, LY - .1, 0); put('cans', 0, 0, 0, 0, HS, HP); HZ = PZ + .02 + .88 * .92 * HS - .47 * HS; print('headphones', HS)
# ---- the playhead that passes along the name
PHD = grp(0, LY + 3.0, FZ); box(.32, .32, 13.6, 0, 0, 0, 'coral', .06, PHD); q = grp(0, 0, 13.6, PHD, UP); poly([(-.8, .95), (-.8, 0), (0, -.75), (.8, 0), (.8, .95)], .3, 'coral', 0, 0, -.15, q, bev=.06)
# ---- the ribbon on the stage floor, in front
RW = 1.25; FL = [(-30, 3), (-22, -1.6), (-17.4, -4.6), (-14.0, -5.7), (-12.0, -5.2), (-10.2, -5.9), (-7.0, -5.7), (-3.6, -5.2), (0, -5.9), (3.6, -5.3), (7.2, -5.9), (10.4, -5.2), (12.0, -5.9), (14.2, -5.7), (17.0, -4.6), (22, -1.6), (30, 3)]
fl = np.array(curve(FL, 14)); P = even(np.concatenate([fl, 0 * fl[:, :1] + FZ + .03 + RW / 2], 1), .13); rm, GOLD = ribmat('gold_name'); RB = Ribbon(P, np.tile((0, 0, -1.), (len(P), 1)), RW, rm, ulen=128 * RW / 2.0); print('ribbon', RB.total)
light('SUN', (-10, -16, 18), (0, 0, 4), 2.7, .09, '#fff4e4'); light('AREA', (18, -14, 12), (0, 0, 5), 900, 9, '#fff2da'); light('SPOT', (0, -14, 22), (0, 1, 5), 2200, 1.2, '#fff3dc')
E0, E1 = 6, 46
def pose(f):
    for g, c, i in EQ: h = eqh(i, f) * smooth((f + 6 - abs(i - 13) * .5) / 14); g.scale = (1, 1, max(.02, h)); c.location.z = FZ + h - .01
    u = (f - E0) / (E1 - E0); X = -19 + 38 * smooth(u) ** .95; PHD.location.x = X; hide(PHD, f >= E1 + 14); PHD.location.z = FZ - 15.5 * smooth((f - E1) / 13)
    for i, (g, _) in enumerate(LT):
        t0 = next(t for t in range(E0, E1 + 1) if -19 + 38 * smooth((t - E0) / (E1 - E0)) ** .95 >= g.location.x - 1.2); t = (f - t0) / 14; hide(g, t <= 0); g.scale = (1, 1, max(.01, back(t))); g.location.z = PZ + .02 + (.7 * math.sin(pi * cl(t)) if t < 1 else 0)
    LT[0][0].location.x = B0 - (k_ + .5) * smooth((f - 53) / 7); t = cl((f - 52) / 13); hide(HP, f <= 52); HP.location.z = HZ + 7.5 * (1 - bounce(t)); GOLD.default_value = smooth((f - 66) / 10); RB.set(RB.total - 9 + .07 * f)
    k = smooth(f / 149); view(-94.5 + 6 * k, 9.5 - 1.5 * k, 50 - 4 * k, (0, 0, 5.3), 0, 0, 41)
S.cycles.adaptive_threshold = .12; daycolours(-.12); light_cheaply(); run('name', 150, pose)
