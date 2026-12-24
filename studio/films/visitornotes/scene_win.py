exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#a9d6ee', strength=.38, exposure=.1); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/visitornotes/common.py').read())
stock('bushA', 'bushB', 'bushC', 'palm', 'palmY', 'treeA', 'treeB', 'table', 'chair', 'cup', 'cupg', 'tart', 'aboard', 'low0', 'post1', 'low2', 'low3', 'ring', 'ringy', 'cardw', 'cardq', 'cardh', 'train', 'c0', 'c1', 'c2', 'c3', 'c5', 'c4', 'tlB', 'frA')
# ---- harbour behind, square in front, cross street under the footbridge
WY = 21.5; w_ = water('#7fd3f4', 0, 10, .07, .42); w_.scale = (90, 120, 1); w_.location = (0, WY + 599, -2.2)
def gr(g):
    for a, b in ((-46, -16), (-7, 40)): paving(g, a, b, 2.4, WY - 1, 0, 1.6, int(a) + 60, 0); kerb(g, a, b, 2.1); kerb(g, a, b, WY - .8)
    for x in (-16.1, -6.9):
        for i in range(6): box(.5, 3.0, .62, x, 3.6 + i * 3.1, -.6, 'kerb', .07, g)
    P = [[(x, WY - .9, 0), (x, WY - .9, 1.6)] for x in np.arange(-45, 40, 1.5)] + [[(-46, WY - .9, z), (40, WY - .9, z)] for z in (.8, 1.6)]; rods(P, .06, 'tram', 6, parent=g)
proto('gr', gr); put('gr'); box(100, 30, .1, 0, -12.9, -.54, 'road', 0); box(9.3, 19.0, .1, -11.5, 11.7, -.54, 'road', 0); box(100, 1.4, 2.4, 0, WY - .2, -2.6, 'kerb', .06)
g = grp(); rails(g, -50, 50, -4.4); [box(.3, 1.8, .012, -11.5, 4 + i * 3.6, -.44, 'rwhite', 0, g) for i in range(5)]; [box(2.2, .22, .012, -30 + i * 5, 1.1, -.44, 'rwhite', 0, g) for i in range(14)]
# ---- station: curved roof on yellow columns, the train comes in underneath
def station(g):
    box(20, 6.5, .5, -9, 4.6, 0, 'pav3', .06, g); box(20, .3, .52, -9, 1.5, 0, 'lampy', .04, g); R = [[(x, 1.0 + 9.0 * t, 5.9 + 1.35 * math.sin(pi * (t * .8 + .1)) - .3 * t) for t in np.linspace(0, 1, 13)] for x in (-20, 1.6)]; surf(R, 'whitee', g, .22)
    for x in np.arange(-18.5, 1.7, 2.8): rods([np.array([(x, 1.0 + 9.0 * t, 6.06 + 1.35 * math.sin(pi * (t * .8 + .1)) - .3 * t) for t in np.linspace(0, 1, 13)])], .12, 'tram', 6, parent=g); rods([[(x, 5.4, .5), (x, 5.4, 6.6)], [(x, 5.4, 4.6), (x, 2.2, 6.2)], [(x, 5.4, 4.6), (x, 8.6, 6.3)]], .13, 'tram', 8, parent=g)
    rods([[(-20, 1.0, 6.3), (1.6, 1.0, 6.3)]], .16, 'lampg', 8, parent=g); [box(24, .16, .06, -8, y, .02, 'rail', 0, g) for y in (-.8, .8)]; box(24, 3.0, .04, -8, 0, 0, 'road2', 0, g); box(.5, 2.4, 1.1, 4.6, 0, 0, 'tram', .1, g); box(.2, 2.0, .3, 4.35, 0, .5, 'lampg', .05, g); [box(2.2, .7, .18, x, 3.6, 1.1, 'oak', .04, g) for x in (-3, -9)]; [box(.14, .6, .6, x + s, 3.6, .5, 'iron', .03, g) for x in (-3, -9) for s in (-.8, .8)]
proto('station', station); SX, SY = -29.5, 8.4; put('station', SX, SY); T = grp(SX, SY, .12); put('train', parent=T, s=1.12)
# ---- footbridge with stairs
BZ, BY = 4.6, 5.0
def bridge(g):
    n = 13; box(11.0, 2.9, .4, -11.5, BY, BZ - .4, 'whitem', .06, g); box(11.0, .2, .5, -11.5, BY - 1.42, BZ - .5, 'tram', .04, g); box(11.0, .2, .5, -11.5, BY + 1.42, BZ - .5, 'tram', .04, g)
    for s, x0 in ((-1, -17.0), (1, -6.0)):
        for i in range(n): box(.46, 2.8, BZ * (1 - i / n) - .02 if i else BZ - .05, x0 + s * (i + .5) * .45, BY, 0, 'whitem' if i % 2 else 'pav3', .03, g)
        for y in (BY - 1.42, BY + 1.42): rods([[(x0, y, BZ + 1.3), (x0 + s * n * .45, y, 1.4), (x0 + s * n * .45, y, 0)], [(x0, y, BZ + .7), (x0 + s * n * .45, y, .75)]] + [[(x0 + s * i * .9, y, BZ * (1 - i * 2 / n)), (x0 + s * i * .9, y, BZ * (1 - i * 2 / n) + 1.3)] for i in range(1, 7)], .055, 'tram', 6, parent=g)
        box(.7, 2.3, BZ - .4, x0 - s * .5, BY, 0, 'whitem', .06, g)
    for y in (BY - 1.42, BY + 1.42): rods([[(-17, y, BZ + z), (-6, y, BZ + z)] for z in (.7, 1.3)] + [[(x, y, BZ), (x, y, BZ + 1.3)] for x in np.arange(-17, -5.9, 1.1)], .055, 'tram', 6, parent=g)
proto('bridge', bridge); put('bridge')
# ---- the café and its neighbour, as in the first shot
CX, CY = 13.6, 11.4; cf = cafe(CX, CY, 2); put('tlB', CX + 10.7, CY, 0); put('frA', CX + 10.7, CY - .1, 0); LN = laundry(CX - .6, CY - 1.5, 10.5, [('tee', 1.5, 1.5, 'cly', None), ('towel', 1.0, 1.7, 'clw', 'clb'), ('tee', 1.4, 1.4, 'clb', None), ('towel', .9, 1.4, 'clc', None)], None); STM = []
for x, y, r in ((CX - 4.0, 8.9, .2), (CX - .3, 8.8, 1.0)):
    put('table', x, y, 0, r); put('chair', x - 1.35, y + .1, 0, pi / 2 - .15); put('chair', x + 1.35, y - .05, 0, -pi / 2 + .25); put('cup', x - .4, y - .2, 1.64, -.4, 1.0); put('cupg', x + .45, y + .15, 1.64, .6, 1.0); put('tart', x + .1, y - .6, 1.64, 0, .8); STM += [Steam(x - .4, y - .2, 2.15, k=1.15), Steam(x + .45, y + .15, 2.15, k=1.05)]
put('palm', CX + 1.95, CY - .9, 0, .5, .95); put('palmY', CX + 6.0, CY - .9, 0, 1.5, .95); put('bushB', CX - 7.1, CY - 1.2, 0, 1, .95); put('bushA', CX - 8.2, CY - .5, 0, 2, .8); put('bushC', CX + 6.3, CY - 2.4, 0, 1, .8); put('aboard', CX + 1.9, 8.3, 0, .22)
[put(n, x, y, 0, x, s) for n, x, y, s in (('treeA', -3.6, 17.6, .8), ('treeB', 3.9, 17.0, .85), ('treeB', -18.4, 17.8, .8), ('treeA', -22.5, 19.0, .7), ('bushC', -18.6, 7.6, .8), ('bushB', -5.6, 13, .9))]
exec(open(FD + 'boat.py').read())
proto('junk', junk); JK = [put('junk', 13, 58, -2.1, -.25, 1.25), put('junk', 27, 84, -2.1, .3, 1.15)]
# ---- the line, its stops, the notes
RT = Route([(-23.6, BY, .05), (-22.9, BY, .1), (-22.6, BY, .35), (-17.3, BY, BZ + .02), (-16.6, BY, BZ + .06), (-11.5, BY, BZ + .06), (-6.4, BY, BZ + .06), (-5.7, BY, BZ + .02), (-.4, BY, .35), (.2, BY, .06), (3, BY - .2, .05), (8, BY - 1.0, .05), (13, BY - 1.2, .05), (16.6, BY - .9, .05), (17.6, BY + .6, .05), (17.6, CY - 1.6, .05)], .25, flat_=1)
def tx(x): return float(np.interp(x, RT.P[:, 0], RT.L / RT.L[-1]))
SP = [(0, -23.6), (1, -11.5), (2, .9), (3, 6.4)]; RG = [put('ring', *RT.pos(tx(x) if i else 0) + np.array([0, 0, -.02]), 0, 1.0) for i, x in SP] + [put('ringy', 17.6, CY - 1.6, .02, 0, 1.15)]
PO = [put('low0', -23.4, BY - 1.9, 0, .06, 1.2), put('post1', -11.5, BY + 1.1, BZ, .06, 1.1), put('low2', 1.0, BY - 1.75, 0, .04, 1.15), put('low3', 6.0, BY - 2.0, 0, -.04, 1.15)]
CD = [(put(n, x, y, 0, r, s), s) for n, x, y, r, s in (('cardw', -20.2, 11.8, .06, 1.35), ('cardq', -3.9, 11.6, .05, 1.35), ('cardh', 3.3, 11.9, -.04, 1.35))]
T0 = 6; T1 = 78; at_ = lambda t: T0 + (T1 - T0) * t      # frame at which the line has reached t (even speed)
# ---- five suitcases follow the line and park
CS = []
for i, (n, px, s) in enumerate((('c0', 16.3, 1.12), ('c2', 14.8, 1.14), ('c1', 11.45, 1.12), ('c5', 7.5, 1.12), ('c3', 6.0, 1.12))): CS.append((put(n, 0, 0, 0, 0, s), px, 6.6 + .12 * (i % 2), i, s))
# ---- lamps over the tables
def string(g): 
    P = dense([(CX - 6.6, 8.0, 6.6), (CX - 3.6, 7.2, 5.75), (CX - .4, 7.0, 6.35), (CX + 2.6, 7.2, 5.75), (CX + 6.4, 8.0, 6.5)], .2); rods([P], .035, 'iron', 6, parent=g); return P
light('SUN', (-15, -9, 12), (0, 4, 3), 5.0, .045, '#ffdca6'); light('AREA', (20, -16, 14), (6, 3, 3), 1100, 9, '#bfe4ff'); IN = light('AREA', (CX - 1, CY + 2.6, 5.0), (CX - 1, CY + 3.2, 0), 300, 5, '#ffd08a'); BL = M['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
def pose(f):
    RT.at((f - T0) / (T1 - T0)); T.location.x = SX - 9 + 9 * out((f + 14) / 34)
    for (i, x), o, p in zip(SP + [(9, 0)], RG, PO + [None]):
        t = at_(tx(x) if i not in (0, 9) else (0 if i == 0 else 1)); pop(o, f, t - 1, 11)
        if p: k = (f - t - 2) / 13; hide(p, k <= 0); s = p.scale.x; p.scale.z = s * max(.001, back(k))
    for (o, s), x in zip(CD, (-19.6, -3.9, 3.0)): k = (f - at_(tx(x)) - 3) / 15; hide(o, k <= 0); o.scale = (s, s, s * max(.001, back(k, 1.5))); o.rotation_euler.x = -.9 * (1 - out(k)) if k < 1 else .012 * math.sin(f * .07 + x)
    for o, px, py, i, s in CS:
        a = (f - 14 - i * 5) / (80 - i * 1.0); q = cl(a); e = q * .82 + .18 * smooth(q) if q < 1 else 1; e = 1 - (1 - q) ** 1.25 if q < 1 else 1; t0 = -.004 - .036 * i; te = tx(px - 1.0); t = e * te; p = RT.pos(t) + np.array([-1.5 * i * (1 - e) if t < .02 else 0, 0, .0]); st = np.array([-24.6 - 1.7 * i, 4.2 - .3 * (i % 2), 0]); u = smooth(q / .07); p = st * (1 - u) + p * u; v = smooth((e - .80) / .2); p = p * (1 - v) + np.array([px, py, 0]) * v
        hop = .10 * abs(math.sin(e * 46 + i)) * (0 < q < 1) * (1 if .1 < p[2] < BZ - .1 else .1); o.location = (p[0], p[1], p[2] + hop); o.rotation_euler = (0, .05 * (0 < q < 1) * math.sin(e * 23), .15 * math.sin(i * 2.3) * v + .12 * math.sin(e * 14 + i) * (1 - v))
    [c.at(f) for c in LN]; cf['fish'].rotation_euler.y = .05 * math.sin(f * .09); on = smooth((f - 82) / 14); BL.default_value = .3 + 9 * on; IN.data.energy = 300 + 900 * on; cf['door'].rotation_euler.z = 1.2 * smooth((f - 76) / 16)
    [st.at(f, out((f - 84 - i * 4) / 22)) for i, st in enumerate(STM)]; [o.location.__setattr__('x', x + .02 * f) for o, x in zip(JK, (13, 27))]
    c = smooth(f / 124); view(-91 + 3 * c, 16.5 - 2.0 * c, 43 - 8 * c, (-16.5 + 24.3 * c, 7, 4.4 + .7 * c), 0, 0, 42)
light_cheaply(); run('win', 138, pose)
