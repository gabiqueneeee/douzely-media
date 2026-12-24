exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#a9d6ee', strength=.36, exposure=.1); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/visitornotes/common.py').read())
stock('drip', 'cup', 'cupg', 'tart', 'tickA', 'tickB', 'train', 'tram', 'post0', 'post0', 'ring', 'ringy', 'cardw', 'cardq', 'cardh', 'palm', 'bushB', 'bushC', 'treeA', 'treeB', 'cl0', 'tlA', 'tlB', 'tlC', 'tlD', 'tlE', 'c0', 'c2')
# ---- the street behind the café window
daysky(power=1.12); [put(n, x, 105, z, 0, k) for n, x, z, k in (('cl0', -30, 30, .7), ('cl0', 22, 33, .6))]; ridge(112, [(-100, 5), (-70, 7), (-44, 3), (-20, 5.5), (6, 4), (30, 9), (58, 11), (100, 6)], 'hill2')
SZ = -10; x = -62; box(240, 70, .1, 0, 66, SZ - .1, 'road', 0); box(240, 9, .3, 0, 66, SZ, 'pav1', 0); g = grp(); rails(g, -70, 70, 40, SZ + .04); q = random.Random(3)
for i, n in enumerate(('tlC', 'tlB', 'tlD', 'tlA', 'tlE', 'tlB', 'tlC', 'tlD', 'tlA', 'tlB', 'tlE', 'tlC', 'tlD', 'tlB')): w = dict(A=9, B=8.4, C=9.6, D=7.6, E=9)[n[-1]]; put(n, x + w / 2, 76 + i % 2, SZ, 0, (1, 1, dict(A=.74, B=.64, C=.60, D=.80, E=.52)[n[-1]] * q.uniform(.95, 1.06) * (1.14 if x > 2 else 1))); x += w + .15
[put(n, a, 63, SZ + .2, i, 1.2) for i, (n, a) in enumerate((('treeA', -41), ('treeB', -29), ('treeA', -15), ('treeB', -2), ('treeA', 13), ('treeB', 25), ('treeA', 37)))]; TR = grp(-20, 40, SZ + .05); put('tram', parent=TR, s=1.5)
# ---- window frame, sill, counter
for a, b, c, d, z, m in ((60, .7, 1.3, 0, -1.4, 'tram'), (60, 1.5, .3, 0, -.2, 'whitee')): box(a, b, c, d, 8.2, z, m, .08)
for X in (-19, 3.9, 27): box(.55, .5, 22, X, 8.4, 0, 'tram', .08)
def counter(g):
    q = random.Random(5); y = -7.6
    while y < 6.9: w = q.uniform(1.7, 2.3); box(60, w - .03, .7, q.uniform(-2, 2), y + w / 2, -.7, 'oak', .05, g); y += w
    box(60, .3, 1.5, 0, -7.7, -1.6, 'tram', .05, g)
for i, (y, w) in enumerate(((-6.6, 2.1), (-4.5, 2.1), (-2.3, 2.3), (0, 2.3), (2.25, 2.2), (4.5, 2.3), (6.75, 2.2))): box(60, w - .035, .7, i * 3.1 % 5, y, -.7, 'oak', .05)
# ---- phone on its stand at the end of the line
PX, PY = 4.3, 1.2; cyl(3.0, .32, PX, PY + .2, 0, 'tram', seg=96, bev=.1); cyl(2.55, .22, PX, PY + .2, .32, 'lampg', seg=96, bev=.07); box(2.6, .5, .5, PX, PY + .1, .5, 'tram', .12); ph = phone(PX, PY, .62, (-.05, 0, -.06), 'inkm', h=8.5)
# ---- the way on the counter: a little train, stops, plates
LN = Route([(-5.3, .75, .06), (-4.6, .7, .06), (-3.9, .1, .06), (-3.3, -.7, .06), (-2.2, -.9, .06), (-.9, -.85, .06), (.2, -.6, .06), (1.0, .2, .06), (1.6, .7, .06)], .17); ST = [LN.pos(.02), LN.pos(.5)]; RG = [put('ring', p[0], p[1], .02, 0, .55) for p in ST]
T = grp(-8, 1.9, .1, None, (0, 0, -.04)); put('train', parent=T, s=.6); box(12, 2.1, .12, -12.0, 1.95, 0, 'tram', .04); PO = [put('post0', -4.5, 2.5, 0, .1, .66)]
# ---- on the counter
CD = [grp(-2.05, 3.7, 0, None, (0, 0, .10)), grp(.55, 3.3, 0, None, (0, 0, -.06))]; put('cardq', parent=grp(0, 0, 0, CD[0], (-.14, 0, 0)), s=.62); put('cardh', parent=grp(0, 0, 0, CD[1], (-.14, 0, 0)), s=.62)
put('drip', 9.5, 4.2, 0, .3, 1.05); put('cup', 8.35, -.9, 0, -.5, 1.9); STM = Steam(8.35, -.9, .95, k=1.6); put('tart', -5.6, -1.6, 0, 0, 1.55); put('bushB', -8.6, 5.6, 0, 1, 1.35)
[put(n, x, y, z, r, 1.0) for n, x, y, z, r in (('tickA', -.2, 1.55, .0, .16), ('tickB', -1.9, 1.5, .03, -.14))]
light('SUN', (-13, 12, 13), (0, 2, 2), 4.4, .05, '#ffdca6'); light('AREA', (-10, -14, 13), (2, 2, 3), 1800, 8, '#ffeccd'); light('AREA', (16, -10, 8), (4, 2, 3), 600, 7, '#cfeaff'); light('SUN', (-6, -14, 14), (0, 40, 0), 2.2, .1, '#ffe9c4')
def pose(f):
    LN.at(smooth((f - 12) / 66)); [pop(o, f, t, 11) for o, t in zip(RG, (10, 40))]; o = PO[0]; k = (f - 14) / 12; hide(o, k <= 0); o.scale = (.66, .66, .66 * max(.001, back(k)))
    TR.location.x = -31 + .16 * f; STM.at(f, 1); T.location.x = -9.6 + 2.6 * out((f + 8) / 34)
    c = smooth(f / 119); view(-93 + 5 * c, 8.5 - 1 * c, 25.2 - 1.7 * c, (-.2 + .5 * c, 1.5, 4.35), 0, 0, 42)
light_cheaply(); run('tool', 120, pose)
