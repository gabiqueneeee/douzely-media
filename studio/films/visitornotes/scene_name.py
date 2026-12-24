exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#a9d6ee', strength=.38, exposure=.1); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/visitornotes/common.py').read())
stock('tram', 'ring', 'ringy', 'cl0', 'cl1', 'c0', 'c1', 'c2', 'c5', 'palm', 'palmY', 'bushA', 'bushB', 'bushC', 'cardw', 'cardq', 'cardh', 'treeA'); mat('letw', '#fffaf0', .3, coat=.45); mat('lety', '#ffb612', .32, coat=.4)
daysky(power=1.12, top=52); ridge(118, [(-100, 14), (-72, 21), (-46, 14), (-22, 17), (4, 23), (30, 16), (56, 21), (100, 13)], 'hill2', -1.5); ridge(104, [(-100, 8), (-64, 12), (-36, 7), (-8, 9), (20, 12), (46, 8), (74, 13), (100, 8)], 'hill1', -1.5)
towers(84, -62, 62, .50, .35, 7, -1.5, (2.0, 3.2)); box(200, 8, 1.4, 0, 84, -2.2, 'kerb', .1); w_ = water('#4fb3d6', 0, 10, .13, .16); w_.scale = (40, 40, 1); w_.location = (0, 199, -1.9); [put(n, x, 100, z, 0, k) for n, x, z, k in (('cl0', -30, 34, .75), ('cl1', 24, 37, .9), ('cl0', 46, 31, .6))]
# ---- the pier: planks, tram track, railing, green front
def pier(g):
    q = random.Random(4); x = -30
    while x < 30: w = q.uniform(1.15, 1.5); box(w - .04, 7.6, .3, x + w / 2, -.2, -.3 + q.uniform(-.012, .012), 'oak_y', .03, g); x += w
    paving(g, -30, 30, 3.6, 10.4, 0, 1.7, 3); [box(60, .16, .05, 0, 7 + s * .95, .0, 'rail', .01, g) for s in (-1, 1)]; [box(60, .5, .02, 0, 7 + s * .95, 0, 'road2', 0, g) for s in (-1, 1)]
    box(60, .5, .5, 0, -4.15, -.42, 'lampg', .08, g); box(60, .3, 7, 0, -4.1, -7.4, 'tram', .03, g); box(60, .4, .16, 0, -4.2, -.9, 'whitee', .04, g); [cyl(.42, 6.5, x, -4.25, -7.4, 'tramg', g, seg=24) for x in (-16.4, -13.2, 13.2, 16.4)]; box(60, .6, .6, 0, 10.6, -.3, 'kerb', .08, g)
    P = [[(x, 10.5, .2), (x, 10.5, 1.75)] for x in np.arange(-29, 29.1, 2)] + [[(-30, 10.5, z), (30, 10.5, z)] for z in (.95, 1.75)]; rods(P, .075, 'tram', 6, parent=g); [ball(.13, x, 10.5, 1.85, 'brass2', g, seg=10) for x in np.arange(-29, 29.1, 2)]
proto('pier', pier); put('pier')
def lampp(g):
    lathe(C([(.6, 0), (.6, .15), (.42, .3), (.32, 1.0), (.18, 1.3), (.13, 7.6), (.2, 7.7), (0, 7.75)], 3), 0, 0, 0, 'tram', g, 20); rods([dense([(0, 0, 7.4), (.7, 0, 8.2), (1.5, 0, 8.0), (1.6, 0, 7.6)], .1), dense([(0, 0, 7.4), (-.7, 0, 8.2), (-1.5, 0, 8.0), (-1.6, 0, 7.6)], .1)], .08, 'tram', 8, parent=g)
    for s in (-1, 1): lathe([(.62, 0), (.58, .05), (.2, .5), (.1, .62), (0, .62)], s * 1.6, 0, 7.05, 'lampg', g, 24); ball(.28, s * 1.6, 0, 7.02, 'bulb', g, seg=14)
proto('lampp', lampp); [put('lampp', x, 9.6) for x in (-13.4, 13.4)]
exec(open(FD + 'boat.py').read()); proto('junk', junk); JK = [put('junk', -15, 48, -1.8, -.2, 1.15), put('junk', 21, 60, -1.8, .3, 1.2)]
LT = word('VisitorNotes', 4.75, 0, .2, 0, ['letw'] * 7 + ['lety'] * 5, gap=.2, ext=.62, bev=.09, ft=O8); TR = grp(0, 7, 0); put('tram', parent=TR, s=1.06)
RT = Route([(-13.6, -2.4, .05), (-9, -2.4, .05), (-4, -2.55, .05), (2, -2.4, .05), (8, -2.5, .05), (12.3, -2.4, .05)], .17, flat_=1); RG = [put('ring', *RT.pos(t), 0, .72) for t in (.02, .27, .52, .77)] + [put('ringy', *RT.pos(1), 0, .85)]
CS = [(put('c2', 0, 1.5, 0, -.2, 1.05), 15.2), (put('c1', 0, -.5, 0, .18, 1.0), 13.95)]; put('palm', -14.4, .9, 0, 0, 1.1); put('bushB', -13.2, -.9, 0, 1, .9); put('palmY', 13.3, 3.0, 0, 1, 1.05); put('bushC', -15.6, -1.0, 0, 2, .9)
light('SUN', (-14, -11, 13), (0, 3, 3), 5.0, .045, '#ffdca6'); light('AREA', (18, -16, 10), (4, 0, 2), 1100, 8, '#bfe4ff')
def pose(f):
    rise(LT, f, 6, 0, 3.4, 1.0); x = 27 - 27.5 * (1 - (1 - cl((f + 8) / 104)) ** 1.8); TR.location.x = x; TR.rotation_euler.x = .006 * math.sin(f * .5) * (1 - cl((f + 8) / 104))
    k = cl((f - 40) / 34); RT.at(k); [pop(o, f, 40 + 34 * t - 1, 10) for o, t in zip(RG, (.0, .27, .52, .77, 1))]
    for i, (o, x1) in enumerate(CS): u = out((f - 46 - i * 6) / 34, 2.2); o.location.x = x1 + 9 * (1 - u); o.rotation_euler.y = -.05 * (1 - u)
    [o.location.__setattr__('x', a + .02 * f) for o, a in zip(JK, (-15, 21))]; c = smooth(f / 132); view(-95 + 5 * c, 8.2 - 1.2 * c, 39.5 - 2.6 * c, (0, 0, 2.55), 0, 0, 42)
light_cheaply(); run('name', 138, pose)
