exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#cfe2ff', strength=.55, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/squadbook/common.py').read())
stock('ball', 'bally', 'cone', 'discs', 'bottle', 'bottlew', 'crate', 'whistle', 'watch', 'netbag', 'bench', 'tree0', 'tree1', 'tree2', 'hedge', 'cloud0', 'cloud1', 'towA', 'towB', 'towC', 'towD')
# ---- the corner of the pitch on a Saturday morning
sky(((0, '#c2e6ff'), (.28, '#8cc6ff'), (.55, '#3f8df4'), (1, '#1556dc')), y=120, top=38, power=1.2)
lawn('p_hook', -45, 45, -25, 40, [(-13, 16, -17, -7, 105), (-20, 22, -7, 5, 75), (-24, 28, 5, 14, 34)], .32, .055, bright=1.42)
box(300, 100, .1, 0, 85, -.12, 'leafb', 0)
ridge(100, [(-90, 5), (-60, 5.5), (-38, 4), (-14, 6), (8, 14), (30, 19), (52, 14), (90, 18)], 'hill2'); ridge(84, [(-90, 4), (-50, 6), (-25, 4), (0, 6), (24, 11), (46, 9), (90, 12)], 'hill1')
for n, x, y, s in (('towA', 5, 58, .8), ('towC', 9.5, 62, .82), ('towB', 14.5, 57, .85), ('towD', 20.5, 60, .92), ('towC', 25.5, 63, .8), ('towA', 30, 58, .9), ('towB', 36, 60, 1.0), ('towB', -1.5, 63, .55), ('towD', -27, 66, .42), ('towA', -32, 66, .4)): put(n, x, y, 0, .06, s)
for n, x, y, z, s in (('cloud1', -75, 92, 20, 1.2), ('cloud0', -3.5, 90, 23, 1.0), ('cloud1', 42, 92, 29, 1.6)): put(n, x, y, z, 0, s)
for n, x, y, s in (('tree2', -25, 24, 1.15), ('tree0', -19.5, 26, .8), ('tree2', -14, 24, 1.0), ('tree1', -9.4, 25, .72), ('tree2', -4, 26, .95), ('tree0', 1.5, 25, .95), ('tree1', 6.2, 23.5, .95), ('tree0', 11.6, 25, 1.15), ('tree2', 17, 23, 1.25), ('tree0', 22.2, 24, 1.2), ('tree1', 27, 25, 1.1), ('tree2', -31, 26, 1.1)): put(n, x, y, 0, x * 1.7, s)
for i in range(8): put('hedge', -29 + i * 8.0, 17.6 + .1 * (i % 2), 0, 0, (1.02, 1.1, 1.75))
for i, b in enumerate(('b_zh', 'b_u8', 'b_tiger', 'b_sat', 'b_zh')): hoarding(-24 + i * 11.4, 14.6, b)
# ---- the coach's bench
BX, BY = 3.9, 4.6; put('bench', BX, BY); put('crate', BX + 4.6, BY, 3.5, .06, .92); put('netbag', -7.0, 3.4, 0, .3, 1.02); put('ball', -3.6, 1.2, 1.0, (.4, .9, 0)); put('bally', 12.0, 6.6, 1.0, (.2, .5, 1))
put('watch', BX - 5.6, BY - .75, 3.62, (.62, 0, .16), .95); put('whistle', BX + .9, BY - .85, 3.5, .35, .82)
rods([dense([(BX - .2, BY - 1.1, 4.3), (BX - .9, BY - 1.5, 3.65), (BX - .5, BY - 1.62, 3.2), (BX + .3, BY - 1.62, 2.1), (BX + 1.1, BY - 1.6, 1.75), (BX + 1.7, BY - 1.6, 2.4), (BX + 1.5, BY - 1.55, 3.4), (BX + 1.2, BY - 1.3, 3.62)], .1)], .075, 'cobalt', 8)
put('discs', 10.0, .9, 0, .4, 1.05); put('cone', -11.6, -1.0, 0, .2, 1.1); put('cone', -9.4, .9, 0, -.2, 1.0); put('cone', -13.6, 2.2, 0, .5, 1.05); put('bottlew', 7.6, 1.6, 0, .2, .95)
q = random.Random(8)
for i in range(5): put('ball' if i % 3 else 'bally', -16.5 + i * 1.9 + q.uniform(-.4, .4), 9.5 + q.uniform(-1.2, 1.2), 1, (i, i * 2, 0))
FG, wave = flag(13.0, -2.6, 9.4); FG.rotation_euler.z = pi - .12
# ---- clipboard on the bench, sheets under its clip
CB = grp(BX - 2.55, BY + 1.0, 3.62, None, (1.36, 0, -.05)); W, H = 3.8, 5.0; q0 = grp(0, H / 2, 0, CB); rrect(W, H, .3, .16, 'hard', 0, 0, 0, q0, bev=.05); _clip(q0, H); bpy.context.view_layer.update(); MB = q0.matrix_world.copy(); RB = MB.to_euler()
IM = ['f1', 's0', 'f2', 'f3', 's1', 'f4', 's2', 'f5', 'f0', 's3', 'f1', 'f2', 's0', 'f0', 'f3']; PS = []; N = len(IM)
# landing spots on the grass, chosen by hand; first ones far left, last ones near the bench
LAND = [(-12.5, -5.6, .5), (-6.4, -9.2, -.35), (-2.2, -4.6, .25), (3.2, -9.6, .2), (-9.2, -2.0, -.6), (-4.6, -6.6, .7), (6.6, -5.2, -.3), (.6, -7.2, -.15), (-15.5, -2.4, .3), (2.4, -2.2, .5), (9.8, -8.4, .35), (-1.0, -.6, -.4), (7.0, -1.2, .15)]
for i, n in enumerate(IM):
    sl = n[0] == 's'; p = Paper(n, 3.2, 3.38 if sl else 4.2); k = N - 1 - i; p.k = k; p.t0 = 5 + i * 4.6; p.i = i; p.y0 = (H - .55 - p.h) / 2 - .1 + .0; p.s0 = MB @ Vector(((i % 3 - 1) * .05, H / 2 - .5 - p.h / 2, .175 + k * .022)); PS.append(p)
def fly(p, f):
    i = p.i; wind = smooth((f + 4) / 14)
    if i >= len(LAND):   # two sheets stay under the clip and flap
        p.at(p.s0, RB, 0, f * .5 + i, wind * (.5 + .4 * math.sin(f * .55 + i * 1.3)) * (.6 + .5 * smooth((f - 60) / 30))); return
    t = (f - p.t0) / (44 + 5 * (i % 3)); x, y, rz = LAND[i]
    if t <= 0: p.at(p.s0, RB, 0, f * .5 + i, wind * (.12 + .10 * math.sin(f * .6 + i)) + .9 * smooth((f - p.t0 + 6) / 6)); return
    t = cl(t); e = t; a = Vector(p.s0); d = Vector((x, y, .36 + .02 * i)); s = 1 if i % 2 else -1; hi = 8.2 + 1.2 * math.sin(i * 2.1)
    b = a + Vector((-1.2 + .5 * s, -4.6, hi - a.z + 1.4)); c = Vector((d.x + 2.6 * s, d.y + .6, hi * .62)); u = 1 - e; pos = a * u ** 3 + b * (3 * u * u * e) + c * (3 * u * e * e) + d * e ** 3; pos.x += .7 * math.sin(e * 9 + i) * math.sin(pi * e); la = smooth((t - .74) / .26)
    rx = RB.x + (1.12 + .55 * math.sin(e * 8 + i * 1.7) - RB.x) * smooth(t / .2); ry = .5 * math.sin(e * 7 + i * 2.3) * math.sin(pi * e); r = (rx * (1 - la) + .03 * la, ry * (1 - la) + .02 * s * la, RB.z + (rz - RB.z) * smooth(t) + .35 * math.sin(e * 6 + i) * math.sin(pi * e))
    p.at(pos, r, 1.0 * smooth(t / .15) * (1 - la) + .10 * la, f * .33 + i * 1.9, .9 * (1 - smooth(t / .15)))
# a few leaves carried by the same wind
LV = [poly([(-.34, 0), (-.1, -.15), (.36, 0), (-.1, .15)], .02, m, bev=0) for m in ('leafb', 'yellow', 'leafa', 'leafb', 'leafa', 'yellow', 'leafb', 'leafa')]
light('SUN', (-10, -12, 15), (0, 2, 3), 3.9, .08, '#fff0d6'); light('AREA', (20, -14, 12), (2, 2, 3), 1700, 9, '#dbe8ff')
def pose(f):
    wave(f, .35 + .65 * smooth(f / 12))
    for p in PS: fly(p, f)
    for i, o in enumerate(LV): u = (f - i * 9) / 46; hide(o, u <= 0 or u >= 1); o.location = (18 - 38 * u, -6 + (i * 3.7) % 9, 3.5 + (i * 1.9) % 4 + 1.2 * math.sin(u * 7 + i)); o.rotation_euler = (f * .3 + i, f * .21, f * .13 + i)
    k = smooth(f / 125); view(-95 + 8 * k, 8.6 + 1.0 * k, 36.5 - 3 * k, (.2, 1.5, 4.5), 0, .012, 39)
light_cheaply(); run('hook', 126, pose)
