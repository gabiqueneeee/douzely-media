exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#b7a6f0', strength=.4, exposure=.3); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/secondorder/common.py').read()); stock(*POTS, 'potR', 'basket', 'tag', 'env1', 'env2', 'env3', 'env4', 'env5', 'env6', 'parA', 'parB', 'parC', 'parD', 'parE', 'hstamp', 'pad', 'twball', 'scis', 'roll', 'pillar')
mat('lett', '#fffaf2', .28, coat=.4, emit=.1); mat('lett2', '#e8351d', .24, coat=.6); mat('front', '#14164f', .4, coat=.3); mat('front2', '#1d2068', .45, coat=.2); mat('rack', '#c5b2f2', .6, coat=.05); mat('rackin', '#8d79cf', .85); mat('stepn', '#1b1d63', .5, coat=.15); mat('stepv', '#6a54bf', .5, coat=.15)
# ---- the post-office counter. top at z = 0, navy front below (calm: the words go there), one airmail stripe along the edge
box(70, 9, .5, 0, .2, -.5, 'oak', .08); box(70, .5, .62, 0, -4.45, -.62, 'white2', .06); box(70, 1, 12, 0, -3.95, -12.8, 'front', 0); box(70, .5, .16, 0, -4.4, -.80, 'brass2', .04)
for i in range(46): x = -26 + i * 1.16; poly([(x, 0), (x + .58, 0), (x + .86, .5), (x + .28, .5)], .05, 'tomato' if i % 2 else 'navy', 0, -4.69, -.57, None, (pi / 2, 0, 0), .01)
for i in range(-3, 4): box(7.0, .2, 5.4, i * 7.8, -4.5, -6.9, 'front2', .09)
# ---- sorting rack: pigeon holes full of post
RY, CW, CH = 9.0, 2.7, 2.15; q = random.Random(7)
def rack(g):
    box(44, .3, 16, 0, RY + 2.3, -1, 'rackin', 0, g)
    for i in range(-8, 9): box(.2, 2.4, 14, i * CW, RY + 1.1, 0, 'rack', .04, g)
    for k in range(7): box(44, 2.3, .2, 0, RY + 1.1, k * CH - .1, 'rack', .04, g)
proto('rack', rack); put('rack')
def pile(g, sd):
    r = random.Random(sd); n = r.randint(4, 8)
    for i in range(n): w = r.uniform(1.7, 2.2); box(w, 1.5, r.uniform(.07, .12), r.uniform(-.12, .12), 0, i * .13, r.choice(('white2', 'card', 'kraft', 'lil3', 'pale', 'white2')), .015, g, r.uniform(-.06, .06))
def stand(g, sd):
    r = random.Random(sd); x = -1.05
    while x < .7: a = r.uniform(.05, .16); h = r.uniform(1.2, 1.65); box(.06, 1.5, h, x, 0, 0, r.choice(('white2', 'card', 'lil3', 'kraft', 'white2', 'pink')), .01, g, (0, a, 0)); x += r.uniform(.12, .3)
[proto(f'pl{k}', pile, k) for k in range(4)]; [proto(f'sd{k}', stand, k) for k in range(4)]
for i in range(-7, 7):
    for k in range(6):
        x, z = (i + .5) * CW, k * CH + .1; u = q.random()
        if u < .33: put(f'pl{q.randrange(4)}', x, RY + .9, z)
        elif u < .62: put(f'sd{q.randrange(4)}', x, RY + .9, z)
        elif u < .74: put('env%d' % q.randint(1, 6), x + q.uniform(-.1, .1), RY + .5, z + .72, (-.22, 0, q.uniform(-.1, .1)), .7)
        elif u < .90: put(q.choice(('parA', 'parB', 'parD', 'parE')), x, RY + 1.0, z, q.uniform(-.15, .15), .68)
# ---- navy step behind the letters, and what stands on it
Z1 = 3.95; box(26.5, 3.2, Z1, 0, 3.0, 0, 'stepn', .16); box(26.3, .08, .09, 0, 1.38, Z1 - .42, 'brass2', .02); box(16.5, 2.6, 1.0, 0, 5.8, 0, 'stepv', .14)
LEAN = .13; EN = grp(0, 3.6, Z1 + .02, None, (-LEAN, 0, 0)); EW, EH = 9.3, 6.2; eq = grp(0, 0, EH / 2, EN, (pi / 2, 0, 0)); rrect(EW, EH, .14, .22, 'card', 0, 0, -.11, eq, bev=.06); pic(EW * .985, EH * .985, tex('ebig', rough=.7), 0, 0, .114, eq)
PM_ = pic(5.0, 3.0, ink('pm'), 1.05, .9, .122, eq); PM_.rotation_euler = (0, 0, .13)
def gst(x, y, w, k, tilt, turn): g = grp(x, y, Z1, None, (-.16, tilt, turn)); h = grp(0, 0, w * .8 * 88 / 64 / 2 + w * .1, g, (pi / 2, 0, 0)); perf(h, w, k, .26, 11); return g
GS = [gst(-7.7, 3.7, 4.5, 'w1', -.05, .10), gst(-11.5, 3.0, 3.7, 'c1', .07, .18), gst(7.7, 3.7, 4.5, 'c3', .05, -.10), gst(11.4, 3.0, 3.7, 'b2', -.07, -.18)]
for n, x, y, r, s in (('potR', -4.7, 2.3, .2, .62), ('cupN', 4.75, 2.2, 2.9, .68)): put(n, x, y, Z1, r, s)
# ---- sides and front of the counter
for n, x, y, z, r, s in (('parC', -15.9, 3.8, 0, .16, 1.35), ('parB', -15.8, 3.7, 3.26, -.12, 1.3), ('parD', -15.9, 3.7, 4.98, .2, 1.15), ('parC', 16.0, 4.0, 0, -.18, 1.35), ('parE', 16.0, 3.9, 3.26, .1, 1.35), ('jugO', 16.1, 3.7, 4.5, 0, 1.0),
                         ('scis', -9.6, -3.05, .08, 1.35, .8)): put(n, x, y, z, r, s)
for x, r, k, w in ((-3.9, .3, 'b1', 1.25), (-2.3, -.2, 'w3', 1.25), (-6.2, .12, 'c2', 1.25), (7.2, -.1, 'w2', 1.25), (8.9, .22, 'b2', 1.25)): perf(grp(x, -3.0, .02, None, (0, 0, r)), w, k, .035, 9) if w else None
put('env3', 1.6, -3.1, .06, (-pi / 2, 0, .16), .62); put('env5', 3.9, -2.9, .06, (-pi / 2, 0, -.2), .62)
# ---- the name
LT = word('SecondOrder', 5.0, 0, -1.2, 0, ['lett'] * 6 + ['lett2'] * 5, gap=.16, ext=.46, bev=.04, ft=BIG); print('width', LT[-1][0].location.x - LT[0][0].location.x)
# ---- the hand stamp, big, comes from above, hits the envelope and goes
HS = grp(); put('hstamp', 0, 0, 0, 0, 1.18, HS); HP = Vector(eq.matrix_world @ Vector((0, 0, 0)))
light('AREA', (-10, -15, 13), (0, 1, 3), 3000, 7, '#ffe2bd'); light('AREA', (14, -12, 9), (2, 1, 3), 1100, 7, '#cfc2ff')
for x in (-10, 0, 10): light('AREA', (x, 4.5, 14.6), (x, 6.5, 2), 620, 3.4, '#ffd8a4')
HIT = 72
def pose(f):
    bpy.context.view_layer.update(); rise(LT, f, 4, 0, 3.6, 1.1)
    c0 = eq.matrix_world @ Vector((1.05 - .99, .9 - .13, .13)); nrm = (eq.matrix_world.to_3x3() @ Vector((0, 0, 1))).normalized(); a = (f - HIT + 22) / 22; b = (f - HIT - 5) / 20
    if a < 1: u = smooth(min(1, a / .72)); d = 3.4 * u + 11 * (1 - u); dn = cl((a - .74) / .26) ** 2; off = Vector((9 * (1 - u), 0, 6.5 * (1 - u))); dist = d * (1 - dn); tl = 1.0 * (1 - dn)
    else: u = smooth(b); dist = 9 * u; off = Vector((10 * u, 0, 7 * u ** 1.3)); tl = 1.05 * smooth(b * 2.6)
    HS.location = c0 + nrm * dist + off; HS.rotation_euler = (nrm * math.cos(tl) + Vector((.72, 0, .69)) * math.sin(tl)).to_track_quat('Z', 'Y').to_euler(); hide(HS, a <= 0 or b >= 1); hide(PM_, f < HIT)
    j = math.exp(-max(0, f - HIT) / 4) * math.sin((f - HIT) * 1.4) * (f >= HIT); EN.rotation_euler.x = -LEAN - .035 * j
    for i, g in enumerate(GS): g.location.z = Z1 + .16 * abs(j) * (.6 + .4 * (i % 2))
    k = smooth(f / 125); view(-94.5 + 7.5 * k, 8.2 - 1.2 * k, 35.2 - 2.6 * k, (0, 1, 2.55), 0, 0, 43)
light_cheaply(); run('name', 126, pose)
