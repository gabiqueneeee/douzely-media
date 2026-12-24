exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe8f1', strength=.4, exposure=.25); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/mendmyapp/common.py').read()); stock('sdO', 'sdK', 'sdS', 'hammer', 'spanner', 'spanS', 'pliers', 'saw', 'drill', 'vise', 'layers', 'pot', 'mugW', 'hatW', 'tape', 'coil', 'coilK', 'cone', 'toolbox', 'meter', 'pad', 'padO', 'padK', 'shk', 'key', 'keyc', 'ring', 'screw', 'screwb', 'rplant', 'hook')
mat('lett', '#fffdf8', .26, coat=.5, emit=.12); mat('lett2', '#ff7c14', .24, coat=.6, emit=.06); mat('board', '#122a4b', .3, coat=.4); mat('front', '#13294a', .45, coat=.2); mat('front2', '#18335a', .45, coat=.15)
# ---- bench: ply top (z = 0), one stripe of warning tape, blue drawers below (calm: the words)
def bench(g):
    for i in range(5): box(70, 1.95, .5, 0, -4.4 + 2 * i + 1, -.5, 'ply', .05, g)
    box(70, .4, .74, 0, -4.5, -.78, 'enamel', .05, g); box(70, 1, 14, 0, -3.95, -15, 'front', 0, g); box(70, .5, .12, 0, -4.42, -.94, 'chrome', .03, g)
    for i in range(-3, 4): [box(8.0, .22, 1.95, i * 8.3, -4.5, -3.3 - k * 2.15, 'front2', .08, g) for k in range(4)]
proto('bench', bench); put('bench')
for i in range(40): x = -26 + i * 1.32; poly([(x, 0), (x + .66, 0), (x + 1.1, .64), (x + .44, .64)], .05, 'orange' if i % 2 else 'ink', 0, -4.7, -.73, None, (pi / 2, 0, 0), .01)
# ---- pegboard wall, everything in its place
WY = 9.4; pm = tex('peg', rough=.8); [pic(27, 18, pm, x, WY, z, None, (pi / 2, 0, 0)) for x in (-27, 0, 27) for z in (13.0, -5.0)]
[put('hook', x, WY - .12, z + .15, 0, .8) for x, z in ((-15.6, 13.6), (-12.6, 13.6), (-9.8, 13.6), (12.2, 13.4), (15.4, 13.4))]
for n, x, z, r, s in (('spanner', -15.6, 9.6, 0, .95), ('spanS', -13.9, 10.5, .05, .95), ('hammer', -11.6, 9.4, 0, .95), ('pliers', -9.4, 10.6, 0, .95), ('saw', 9.6, 11.0, 0, 1.0), ('sdK', 7.6, 9.9, 0, 1.0), ('sdO', 6.2, 9.2, 0, 1.0), ('hammer', 16.7, 9.5, 0, .9)): put(n, x, WY - .45, z, (0, r, 0), s)
# ---- the step behind the sign
ST = 7.75; box(33, 4.2, .45, 0, 5.2, ST - .45, 'ply', .08); box(32.4, 3.6, ST - .5, 0, 5.4, 0, 'steeld', .05); [box(.4, 4, ST - .4, x, 5.1, 0, 'steelb2', .05) for x in (-16.2, 16.2)]
put('vise', -11.6, 4.7, ST, .12, 1.12); pc = grp(-4.9, 4.6, ST, None, (-.16, 0, .10)); box(3.5, .22, 4.6, 0, 0, 0, 'ink', .05, pc); pic(3.1, 3.1 * 4 / 3, tex('poster', rough=.6), 0, -.115, 2.3, pc, UP); put('cone', -8.0, 4.4, ST, .3, .92); put('toolbox', 10.9, 5.0, ST, -.16, 1.0); put('pot', 6.5, 5.2, ST, .2, .95); put('rplant', -15.2, 5.2, ST, .4, .75); put('hatW', 15.6, 4.8, ST, -.3, .85); dg = Dog(1.3, 4.4, ST, .05, 1.22)
q = grp(-2.0, 4.1, ST + 1.0); put('padO', 0, 0, .05, .2, 1.05, q); put('shk', 0, 0, .05, .2, 1.05, q)
# ---- the sign
BW, BH, BY, BZ = 28.0, 6.5, 1.9, .55; sg = grp(0, BY, BZ + BH / 2, None, (pi / 2, 0, 0)); rrect(BW, BH, .55, .4, 'steelb3', 0, 0, -.2, sg, bev=.1); rrect(BW - .36, BH - .36, .42, .1, 'board', 0, 0, .18, sg, bev=.03); FRY = BY - .28
for x in (-1, 1):
    for z in (-1, 1): cyl(.24, .12, x * (BW / 2 - .55), z * (BH / 2 - .55), .28, 'chrome', sg, seg=24, bev=.03); box(.34, .055, .03, x * (BW / 2 - .55), z * (BH / 2 - .55), .395, 'ink', 0, sg, .6 * x + z)
[(box(.7, 1.7, .55, x, BY - .1, 0, 'steeld', .07)) for x in (-9.5, 0, 9.5)]
LT = word('MendMyApp', 4.95, 0, FRY - .42, 2.68, ['lett'] * 6 + ['lett2'] * 3, gap=.16, ext=.42, bev=.045, ft=BLACK); bpy.context.view_layer.update(); print('width', LT[-1][0].location.x - LT[0][0].location.x)
G0 = []; proto('scr', lambda g: (cyl(.2, .1, 0, 0, 0, 'chrome', g, seg=24, bev=.03), box(.3, .055, .03, 0, 0, .09, 'ink', 0, g)))
for i, (g, o) in enumerate(LT):
    p = solid_spot(o); u, v = p; w = o.location.x + u; last = i == 8
    # turn every letter about its own screw
    g.location.x += w; g.location.z += v; o.location.x -= w; o.location.z -= v; s = put('scr', 0, -.46, 0, (pi / 2, 0, 0), 1.15, g); s.rotation_euler = (pi / 2, i * .7, 0); G0.append((g, tuple(g.location), s))
PX, PY, PZ = G0[-1][1]
# ---- in front of the sign
for n, x, y, z, r, s in (('tape', -10.6, -1.5, 0, -.12, .8), ('coilK', 12.7, -1.6, .02, 2.6, .8), ('mugW', -13.6, -1.2, 0, 2.8, .85), ('key', -4.6, -2.2, .09, (-pi / 2, 0, .25), .95), ('keyc', -2.7, -2.7, .09, (-pi / 2, 0, -.3), .8), ('spanS', 1.4, -2.4, .14, (pi / 2, 0, 1.35), .8), ('screw', 5.6, -2.0, .09, (pi / 2 - .1, 0, .6), .9), ('screwb', 6.5, -2.7, .09, (pi / 2 - .1, 0, 2.0), .9), ('screw', 7.3, -1.9, .09, (pi / 2 - .1, 0, -.8), .9), ('screwb', 4.7, -2.9, .09, (pi / 2 - .1, 0, 1.2), .9)): put(n, x, y, z, r, s)
DR = grp(); dq = put('sdO', 0, 0, 0, 0, 1.45, DR); AX_ = Vector((.62, -1, .62)).normalized()
light('AREA', (-11, -15, 14), (0, 1, 4), 3300, 6, '#ffe8cb'); light('AREA', (15, -12, 9), (2, 1, 4), 1200, 7, '#cfe0ff'); [light('AREA', (x, 1.5, 16.5), (x, 6.5, 8.5), 640, 3.4, '#ffe0b4') for x in (-10, 0, 10)]
HANG = .42
def pose(f):
    for i, (g, l, s) in enumerate(G0):
        t = (f - 3 - i * 3.6) / 11; hide(g, t <= 0); e = out(t); g.location = (l[0], l[1] - 8.5 * (1 - e), l[2] + 1.6 * math.sin(pi * cl(t)) * (1 - .4 * cl(t))); g.scale = [max(.01, .25 + .75 * back(t, 1.4))] * 3; g.rotation_euler = (.5 * (1 - e), .35 * (1 - e) * (-1) ** i, 0)
        if i == 8:
            h = f - 45; a = HANG * (1 - math.exp(-h / 9) * math.cos(h * .42)) if h > 0 else 0; g.location.y -= .42 * smooth(h / 5) * (1 - smooth((f - 74) / 13)); k = smooth((f - 74) / 13); a = a * (1 - k) - .07 * math.exp(-max(0, f - 87) / 4) * math.sin((f - 87) * .9) * (f > 87); g.rotation_euler.y += a; s.rotation_euler.y = 5.6 + 2.4 * pi * smooth((f - 74) / 13)
    a = smooth((f - 52) / 19); b = smooth((f - 90) / 15); tip = Vector((PX, PY - .58, PZ)); d = 13 * (1 - a) + 15 * b; DR.location = tip + AX_ * d + Vector((3 * (1 - a) + 4 * b, 0, 2.5 * (1 - a) + 3 * b)); DR.rotation_euler = (AX_.to_track_quat('Z', 'Y') @ Euler((0, 0, 2.4 * pi * smooth((f - 74) / 13))).to_quaternion()).to_euler(); hide(DR, a <= 0 or b >= 1)
    j = f - 88; e = smooth(j / 6); dg.pose(f, nod=.24 * smooth((f - 44) / 8) * (1 - e) + .05, turn=.55 * smooth((f - 44) / 8) * (1 - smooth((f - 98) / 10)), tilt=.24 * smooth((f - 50) / 8) * (1 - e), wag=.3 + .6 * e, hop=.45 * abs(math.sin(j * .33)) * (0 < j < 28.5), perk=e)
    k = smooth(f / 125); view(-95 + 7 * k, 7.6 - 1.0 * k, 40.2 - 1.8 * k, (0, 1, 2.95), 0, 0, 43)
light_cheaply(); run('name', 126, pose)
