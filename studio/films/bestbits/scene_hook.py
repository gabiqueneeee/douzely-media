exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#6f86c9', strength=.30, exposure=.45); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/bestbits/common.py').read())
# ---- the room at night
WY = 10; [box(9.96, 2.36, .3, -45 + 10 * i + (5 if j % 2 else 0), -26 + 2.4 * j, -.3, 'plank', .03) for i in range(10) for j in range(16)]
box(140, 80, .2, 0, 0, -.32, 'inkm', 0)   # underlay
box(90, .4, 34, 0, WY + .2, 0, 'wallb', 0); box(90, .3, .9, 0, WY - .1, 0, 'ink', .06)
foamwall(-2.2, WY - .2, 9.0, 7, 4, lambda i, j: 'foamy' if (i + j) % 4 == 1 else ('foamk2' if (i * 3 + j) % 3 else 'foamk')); slats(-2.3, 15.9, WY - .1, .9, 8.7)
# window
NX, NZ = 21.6, 13.2; pic(8.2, 10.0, tex('night', emit=1.0, rough=.9), NX, WY - .06, NZ, None, UP); [box(.4, .7, 10.8, NX + s * 4.2, WY - .2, NZ - 5.4, 'pure', .06) for s in (-1, 0, 1)]; [box(8.8, .7, .4, NX, WY - .2, NZ + z, 'pure', .06) for z in (-5.4, -.2, 5.0)]; box(9.4, 1.3, .3, NX, WY - .5, NZ - 5.6, 'pure', .06)
# clock, sign
proto('clock', _clock); CX, CZ = -5.7, 9.7; put('clock', CX, WY, CZ); setclock = clockhands(CX, WY, CZ)
SG = grp(-5.7, WY - .1, 14.1); box(5.0, .7, 1.75, 0, 0, -.87, 'ink', .12, SG); sgn = tex('onair', emit=1.0, rough=.4); pic(4.6, 1.43, sgn, 0, -.36, 0, SG, UP); SE = sgn.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']; SL = light('AREA', (-5.7, WY - 1.6, 14.1), (-5.7, WY, 13.6), 0, 2, '#ff5a40')
# speakers on stands, plant, shelf
proto('spk', _spk); proto('snake', _snake); proto('snake2', _snake, 5, 'sun', 12, 3.8)
for x, r in ((-13.6, .35), (17.6, -.35)): cyl(1.3, .2, x, 6.8, 0, 'ink', seg=36); cyl(.2, 4.5, x, 6.8, .2, 'ink', seg=16); box(2.4, 2.2, .16, x, 6.8, 4.6, 'ink', .04, rot=r); o = put('spk', x + math.sin(r) * 1.1, 6.8 - math.cos(r) * 1.1, 4.76, r, 1.12)
put('snake2', -18.6, 5.6, 0, .4, 1.9); put('snake', 23.0, 5.0, 0, 1.2, 1.8)
# rug, table, chairs
for i, (m, a_, b_) in enumerate((('rug2', 19.5, 10.8), ('rug1', 18.9, 10.3), ('rug3', 15.2, 8.0), ('rug1', 14.8, 7.7), ('rug3', 9.4, 4.6), ('rug1', 9.0, 4.35))): cyl(1, .1, .6, -6.6, .012 * i, m, seg=128, bev=0).scale = (a_, b_, 1)
proto('table', _table); TX, TY, TZ = 3.0, 1.0, 5.2; put('table', TX, TY, 0); proto('chair', _chair, 'sun'); put('chair', TX - 11.8, .4, 0, pi / 2 + .25, 1.25); put('chair', TX + 11.8, .4, 0, -pi / 2 - .25, 1.25)
# tape machine
proto('deck', _deck); DX, DY = TX, 1.6; put('deck', DX, DY, TZ + .14); proto('reel', _reel); proto('reel2', _reel, 1.6, 'alu', .5); RL = [put('reel', DX - 2.0, DY - .45, TZ + 5.05), put('reel2', DX + 2.0, DY - .45, TZ + 5.05)]; proto('ndl', _needle); ND = [put('ndl', DX + s * 2.75, DY - .24, TZ + 1.72) for s in (-1, 1)]
# microphones on arms, one for each chair
proto('micY', _mic, 'sun'); proto('micK', _mic, 'pure'); proto('shock', _shock)
for s, m in ((-1, 'micY'), (1, 'micK')):
    e = (TX + s * 6.1, -.9, TZ + 5.3); g = grp(*e, None, (0, -s * .55, 0)); put(m, 0, 0, 0, 0, 1.18, g); put('shock', 0, 0, 0, 0 if s < 0 else pi, 1.18, g); boom((TX + s * 6.9, 2.6, TZ), (TX + s * 9.0, 2.0, TZ + 5.4) if 0 else (TX + s * 4.9, 2.3, TZ + 6.6), (TX + s * 5.2, -.85, TZ + 4.5)); cable([(TX + s * 5.9, -.8, TZ + 2.4), (TX + s * 5.4, 0, TZ + 1.6), (TX + s * 6.0, 1.2, TZ + .1), (TX + s * 5.0, 2.6, TZ + .08), (TX + s * 4.6, 3.4, TZ + .08)], .06, 'ink')
# on the table
proto('mugK', _mug, 'pure'); proto('mugC', _mug, 'coral'); put('mugC', TX - 4.6, -1.6, TZ, 2.6, .92); put('mugK', TX + 4.3, -1.2, TZ, .4, .92); proto('cans', _cans, 'sun'); proto('cst', _canstand)
put('cans', TX + 7.2, .2, TZ + 1.08, (-1.45, 0, .5), .9); lp = lines_page(2.3, 3.2, 'paper', 'dark', 'coral', 10, None, 4); lp.location = (TX - 6.7, -1.2, TZ + .01); lp.rotation_euler.z = .3
pendant(TX - 4.0, -.6, 16.4, 5200, 2.2, 'sun'); pendant(TX + 6.2, -.6, 16.4, 5200, 2.2, 'sun')
# ---- the ribbon: out of the machine, over the edge, all over the floor
RW = 1.85; XL, YH = TX, -3.35; y0 = DY - .3; ze = TZ + .06; T = [(XL, y0 + .2, TZ + .74), (XL, y0 - .3, TZ + .74), (XL, y0 - .8, TZ + .66), (XL, y0 - 1.5, TZ + .3), (XL, y0 - 2.2, TZ + .1), (XL, y0 - 3.2, TZ + .06), (XL, YH + .5, TZ + .06)]
a = np.linspace(0, pi / 2, 12); top = dense(T, .12); over = np.stack([0 * a + XL, YH + .5 - .62 * np.sin(a), TZ - .56 + .62 * np.cos(a)], 1); yh = over[-1][1]; RR = 1.35; zc = RW / 2 + .07; down = np.array([(XL, yh, TZ - .6), (XL, yh, zc + RR)]); trn = np.stack([XL - RR * (1 - np.cos(a)), 0 * a + yh, zc + RR - RR * np.sin(a)], 1)
FL = [(XL - RR, yh), (-2, -4.1), (-6.4, -4.9), (-10.8, -3.8), (-14.2, -5.0), (-13.4, -7.0), (-9.8, -6.6), (-6.2, -5.9), (-3.0, -6.4), (-3.0, -7.7), (-6.2, -8.1), (-7.6, -9.4), (-5.4, -10.4), (-2.2, -9.4), (-.2, -7.4), (1.6, -5.5), (4.2, -4.9), (5.9, -6.2), (4.8, -7.8), (2.7, -8.5), (2.5, -10.0), (4.8, -10.7), (7.2, -9.4), (8.1, -7.2), (9.9, -5.4), (13.0, -5.2), (15.2, -6.8), (14.0, -8.6), (11.0, -8.9), (9.9, -10.3), (11.6, -11.6), (13.6, -12.4), (11.8, -13.6), (7.6, -12.6), (3.6, -12.4), (0, -12.0), (-3.4, -12.2), (-7.4, -12.0), (-10.6, -10.8), (-10.4, -9.0), (-13.0, -8.8), (-14.4, -10.6)]
fl = np.array(curve(FL, 14)); fl = np.concatenate([fl, 0 * fl[:, :1] + zc], 1); parts = [top, over[1:], even(np.concatenate([over[-1:], down[1:]]))[1:], trn[1:], fl[1:]]; P = np.concatenate(parts); W = np.concatenate([np.tile((1., 0, 0), (len(top) + len(over) - 1 + len(parts[2]), 1)), np.stack([np.cos(a), 0 * a, -np.sin(a)], 1)[1:], np.tile((0, 0, -1.), (len(fl) - 1, 1))])
d_ = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); t_ = np.linspace(0, d_[-1], int(d_[-1] / .13)); P, W = (np.stack([np.interp(t_, d_, q[:, k]) for k in range(3)], 1) for q in (P, W)); W /= np.linalg.norm(W, axis=1)[:, None]
rm, GOLD = ribmat(); RB = Ribbon(P, W, RW, rm); print('ribbon', RB.total)
light('AREA', (-16, -20, 16), (0, -5, 2), 1500, 9, '#ffe2bd'); light('AREA', (22, -14, 14), (4, -3, 3), 900, 8, '#a9c4ff'); light('AREA', (2, -18, 20), (3, -7, 0), 900, 7, '#fff0d8')
def pose(f):
    RB.set(RB.total - 10 + .08 * f); setclock(8 + smooth((f - 2) / 108)); v = 1 if f > 5 else 0; SE.default_value = .05 + 1.5 * v; SL.data.energy = 260 * v
    for i, r in enumerate(RL): r.rotation_euler.y = f * (.05, .066)[i]
    for i, n in enumerate(ND): n.rotation_euler.y = .1 + .42 * math.sin(f * .19 + i * 1.7) * math.sin(f * .071 + i)
    GOLD.default_value = smooth((f - 64) / 12); k = smooth(f / 125); view(-93 + 6 * k, 18 + 2 * k, 50 - 4 * k, (-1.9 + .2 * k, 0, 7.4 - 1.0 * k), 0, 0, 44)
S.cycles.adaptive_threshold = .12; light_cheaply(); run('hook', 126, pose)
