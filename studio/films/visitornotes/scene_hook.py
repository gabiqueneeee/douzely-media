exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#a9d6ee', strength=.36, exposure=.1); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/visitornotes/common.py').read())
stock('bushA', 'bushB', 'bushC', 'palm', 'palmY', 'treeA', 'treeB', 'cl0', 'cl1', 'table', 'chair', 'aboard', 'post3', *CASES, 'tlA', 'tlB', 'tlC', 'tlD', 'tlE', 'frA')
daysky(power=1.12); [put(n, x, 105, z, 0, k) for n, x, z, k in (('cl0', -34, 21, .7), ('cl1', -8, 25, .7), ('cl0', 4, 13, .6))]
ridge(112, [(-100, 10), (-70, 15), (-44, 9), (-20, 12), (6, 8), (30, 13), (58, 16), (100, 10)], 'hill2'); ridge(98, [(-100, 6), (-60, 8), (-34, 5), (-12, 7), (12, 4), (40, 8), (100, 6)], 'hill1'); towers(100, -66, 30, .30, 0, 5)
x = -52
for i, n in enumerate(('tlD', 'tlC', 'tlA', 'tlE', 'tlB', 'tlD', 'tlA', 'tlC')): w = dict(A=9, B=8.4, C=9.6, D=7.6, E=9)[n[-1]] * .52; put(n, x + w / 2, 68 + i % 3, 0, 0, (.52, .52, .52 * (.86 if n in ('tlE',) else .92))); x += w + (.1 if i % 3 else 1.6)
# ---- pavement, kerb, road with a tram track
def gr(g): paving(g, -34, 34, 2.4, 10.4, 0, 1.6, tact=0); paving(g, -34, 1.2, 10.4, 30, 0, 1.6, 4); kerb(g, -34, 34, 2.1)
proto('gr', gr); put('gr'); box(140, 26, .1, 0, -11.2, -.54, 'road', 0); box(160, 5, .1, 0, 31.5, -.06, 'pav2', 0); box(160, 1.2, .9, 0, 34.4, -.06, 'kerb', .05); w_ = water('#5fb4d6', 0, 10, .10, .2); w_.scale = (30, 3.4, 1); w_.location = (0, 50, -1.0); box(200, 60, .1, 0, 94, -.06, 'hill1', 0); box(200, 1, 1.6, 0, 64, -1.2, 'kerb', .05); g = grp(); rails(g, -40, 40, -4.4); [box(2.2, .22, .012, -30 + i * 5, 1.1, -.44, 'rwhite', 0, g) for i in range(14)]
CX, CY = 7.6, 10.2; cf = cafe(CX, CY, 2)
for x in (17.9,): put('tlB', x + .4, CY, 0); put('frA', x + .4, CY - .1, 0)
LN = laundry(CX - .6, CY - 1.5, 9.95 + .55, [('tee', 1.5, 1.5, 'cly', None), ('towel', 1.0, 1.7, 'clw', 'clb'), ('tee', 1.4, 1.4, 'clb', None), ('towel', .9, 1.4, 'clc', None)], None)
# ---- empty tables and chairs
for x, y, r in ((2.6, 7.6, .2), (6.3, 7.5, 1.0)): put('table', x, y, 0, r); put('chair', x - 1.35, y + .1, 0, pi / 2 - .15); put('chair', x + 1.35, y - .05, 0, -pi / 2 + .25)
put('palm', CX + 1.95, CY - .9, 0, .5, .95); put('palmY', CX + 6.0, CY - .9, 0, 1.5, .95); put('bushB', .5, 9.0, 0, 1, .95); put('bushA', -.5, 9.7, 0, 2, .8); put('bushC', CX + 6.3, CY - 2.4, 0, 1, .8); put('aboard', 9.9, 6.6, 0, .22)
put('post3', -5.6, 8.2, 0, .12, 1.15)
def hedge(g):
    q = random.Random(4); box(15, 1.6, .9, 0, 0, 0, 'whitem', .1, g); box(15.2, 1.8, .16, 0, 0, .85, 'trimw', .05, g); P = []; box(14.6, 1.1, .8, 0, 0, .9, 'leafd', .3, g)
    for i in range(1500): x = q.uniform(-7.3, 7.3); t = q.random(); P.append(((x, -.55 + q.uniform(-.1, .05), 1 + t * .75), (0, -1, .4)) if q.random() < .5 else ((x, q.uniform(-.6, .6), 1.78 + q.uniform(-.05, .15)), (0, -.2, 1)))
    _leafs(g, P, .2, 4); [ball(.12, q.uniform(-7.2, 7.2), q.uniform(-.7, .3), 1.8 + q.uniform(0, .15), q.choice(('pet1', 'pet2', 'pet3')), g, seg=8) for _ in range(70)]
proto('hedge', hedge); put('hedge', -9.6, 19.5); put('hedge', -27, 19.5)
put('treeA', -9, 22, 0, 0, .95); put('treeB', -16, 26, 0, 2, 1); put('treeA', -3.4, 30, 0, 1, .8); put('treeB', -23, 21, 0, 4, 1.0); put('treeB', -12.6, 14, 0, 3, .8)
light('SUN', (-15, -9, 10.5), (0, 4, 3), 5.2, .045, '#ffdca6'); light('AREA', (18, -16, 12), (4, 3, 3), 900, 9, '#bfe4ff'); light('AREA', (CX - 1, CY + 2.6, 5.0), (CX - 1, CY + 3.2, 0), 620, 5, '#ffd9a0')
# ---- suitcases roll past: start frame, line on the pavement, speed
RUN = [('c0', -14, 5.0, .235, 1.06), ('c1', -30, 6.0, .25, 1.0), ('c2', -46, 4.2, .25, 1.1), ('c3', -34, 4.6, .25, 1.0), ('c5', -5, 5.6, .24, 1.05), ('c4', -51, 5.9, .25, 1.0)]; CS = [(put(n, 0, y, 0, 0, s), x, y, v) for n, x, y, v, s in RUN]
def pose(f):
    for i, (o, x, y, v) in enumerate(CS): X = x * .62 + v * f; j = math.sin(X * 3.93 + i); o.location = (X, y + .08 * math.sin(X * .5 + i), .012 * abs(j)); o.rotation_euler = (.008 * j, .035 + .012 * j, .16 * math.sin(X * .35 + i * 1.9))
    [c.at(f) for c in LN]; cf['fish'].rotation_euler.y = .05 * math.sin(f * .09)
    c = smooth(f / 125); view(-96 + 6 * c, 7.5 - .6 * c, 32.5 - 1.8 * c, (2.0, 7, 5.15), 0, 0, 42)
light_cheaply(); run('hook', 126, pose)
