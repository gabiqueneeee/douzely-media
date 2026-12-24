exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcecfa', strength=.46, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/opendaykit/common.py').read())
# ---- the school office in the morning. desk top at z = 0
mat('wall', '#cfe8f7', .92); mat('dado', '#fffaf0', .6, coat=.1); WY = 8.6
box(90, .5, 34, 0, WY + .25, -8, 'wall', 0); panels(-32, 32, WY - .25, -6, 3.6, 'dado', 1.5); box(70, .5, .34, 0, WY - .3, 3.6, 'dado', .08)
boards(-24, 24, -7.2, 7.6, 0, 'oakt', 6, .6)
# cork board with the children's drawings
CB = grp(5.4, WY - .1, 8.9); box(16.4, .3, 9.9, 0, 0, -4.95, 'beech', .1, CB); pic(15.4, 8.9, tex('cork', rough=.95), 0, -.17, 0, CB, (pi / 2, 0, 0))
for i, (x, z, w, r) in enumerate(((-5.4, 2.35, 4.3, .04), (-.6, 2.75, 4.0, -.05), (4.9, 2.4, 4.5, .03), (-5.6, -1.4, 4.2, -.06), (5.5, -1.3, 4.1, .06), (-.9, -.7, 4.4, .02), (2.0, -2.9, 3.8, -.04))):
    o = surf([[((a / 8 - .5) * w, (.5 - b / 6) * w * .75, .02 + .16 * (b / 6) ** 3 + .09 * (2 * a / 8 - 1) ** 4) for b in range(7)] for a in range(9)], tex(f'd{i}', rough=.8), CB, .015, lambda a, b: (a / 8, 1 - b / 6)); link(o, CB, (x, -.2 - .015 * i, z), (pi / 2, r, 0)); cyl(.14, .16, x + .1, -.3 - .015 * i, z + w * .33, ('pinr', 'piny', 'pinb')[i % 3], CB, rot=(pi / 2, 0, 0)); ball(.17, x + .1, -.5 - .015 * i, z + w * .33, ('pinr', 'piny', 'pinb')[i % 3], CB, seg=16)
# coat pegs and little shoes by the wall
box(10.8, .3, .8, -8.75, WY - .3, 7.0, 'beech', .08); proto('cR', _coat, 'cl_r', seed=2); proto('cY', _coat, 'cl_y', seed=5); proto('cB', _coat, 'cl_b', seed=9); proto('bag', _bag, 'leaf', 'sun')
for i, (n, x) in enumerate((('cY', -12.75), ('cB', -9.7), ('cR', -6.65))): put(n, x, WY - .75, 7.32, 0, 1.0)
for x in (-12.75, -9.7, -6.65, -4.2): cyl(.11, .55, x, WY - .42, 7.4, 'beech', rot=(pi / 2, 0, 0)); ball(.2, x, WY - 1.0, 7.4, 'pure', seg=16)
put('bag', -4.15, WY - .95, 4.75, 0, 1.0)
for i, m in enumerate((('tom', 'pure', 'sun'), ('skyd', 'pure', 'sky'), ('sun', 'pure', 'tom'))):
    for s in (0, 1): proto(f's{i}{s}', _shoe, m[0], m[1], (-1, 1)[s], m[2]); put(f's{i}{s}', -13.0 + i * 2.95 + s * 1.34, 5.9, 0, (.04, -.05)[s] + .1 * (i - 1), 1.0)
# ---- desk: telephone, pencils, notes, paper boats
TX, TY = 6.2, .2; TG_ = grp(TX, TY, 0, None, (0, 0, -.14)); proto('tel', _tel); proto('hand', _hand); put('tel', 0, 0, .1, 0, 1.12, TG_); H = put('hand', 0, 1.32, 3.72, 0, 1.12, TG_)
coil([(3.0, 1.3, 3.0), (3.9, .9, 1.6), (4.2, -.6, .45), (3.6, -2.4, .3), (2.2, -3.1, .3), (.6, -3.0, .3)][:4] + [(2.9, -1.6, .35), (2.6, -1.0, .6)], .19, .055, 9, 'teld', TG_)
proto('jar', _jar, 'pure', 14); put('jar', -.6, 3.6, 0, .4, 1.15)
proto('boat', _boat, 'pap_y', 'pap_y'); proto('boat2', _boat, 'pap_b', 'pap_b'); put('boat', 12.0, 3.4, 0, .5, 1.1); put('boat2', -3.6, 2.0, 0, -.35, 1.0)
for i, ch in enumerate('ABC'): proto(f'cu{ch}', _cube, ch, ('leaf', 'tom', 'skyd')[i], 1.6)
put('cuA', 11.7, 6.2, 0, .2, 1.1); put('cuB', 14.05, 5.6, 0, -.3, 1.1); put('cuC', 12.8, 5.9, 1.76, .5, 1.0)
proto('pad', _pad, 'n0', 2.8, 9); put('pad', -4.9, -2.2, 0, .18, 1)
# notes that are already there, and one more after every call
NT = [('n1', -7.0, .9, .02, -.2), ('n3', -10.2, 1.5, .02, .12), ('n5', -11.6, -1.5, .33, -.1), ('n4', -8.4, -1.9, .1, .16), ('n6', -13.6, .4, .02, .2), ('n2', -9.9, -4.6, .14, -.12), ('n0', -13.0, -4.2, .1, .1)]
for n, x, y, z, r in NT: stick(n, x, y, z, 2.8, None, r)
NEW = []
for k, (n, x, y, z, r) in enumerate((('n7', -.9, -.9, .02, .16), ('n1', 1.1, -3.4, .05, -.14), ('n3', -1.85, -4.3, .36, .1), ('n2', -.5, -2.4, .7, .1))): o = stick(n, 0, 0, 0, 2.8); g = grp(x, y, z, None, (0, 0, r)); o.parent = g; NEW.append((g, z))
# ---- the same question, four times
BB = [bubble('Can we visit?', 8.6, 'pure', 'ink', B7, 1.26, 1.9, dy=.02), bubble('可以參觀嗎？', 8.6, 'sun', 'ink', HK, 1.15, 1.9, dy=-.05), bubble('可以参观吗？', 8.6, 'skyd', 'pure', SC, 1.15, 1.9, dy=-.05), bubble('On peut visiter ?', 9.3, 'tom', 'pure', B7, 1.16, 1.9, dy=.02)]
RING = (6, 32, 58, 84); BX = (6.5, 5.6, 7.3, 6.2); STEP = 2.06; Z0 = 5.75
light('SUN', (-13, -12, 13), (0, 3, 3), 4.5, .045, '#ffe4b8'); light('AREA', (17, -11, 10), (3, 2, 4), 1300, 8, '#dcebff')
# window outside the picture: its shadow falls across the wall and the desk
W0 = grp(-20.5, -18, 21.5); W0.rotation_euler = (Vector((-13, -12, 13)) - Vector((0, 3, 3))).to_track_quat('Z', 'Y').to_euler()
for x in (-9.2, -4.4, 0, 4.4, 9.2): box((.5, 3.2)[abs(x) > 9], 17, .2, x, 0, 0, 'white', 0, W0)
for y in (-7.8, 0, 7.8): box(20, (.5, 2.6)[abs(y) > 5], .2, 0, y, 0, 'white', 0, W0)
def pose(f):
    ring_ = 0
    for r in RING:
        t = f - r + 4
        if 0 <= t < 16: ring_ = math.sin(pi * t / 16)
    H.location = (0, 1.32, 3.72 + .16 * ring_ * abs(math.sin(f * 2.3))); H.rotation_euler = (.05 * ring_ * math.sin(f * 2.9), .055 * ring_ * math.sin(f * 2.1), 0); TG_.rotation_euler.z = -.14 + .012 * ring_ * math.sin(f * 2.6)
    for i, b in enumerate(BB):
        pop(b, f, RING[i], 12); up = sum(out((f - RING[j] + 2) / 11) for j in range(i + 1, 4)); b.location = (BX[i], -1.2 + .12 * i, Z0 + STEP * up + .05 * math.sin(f * .07 + i))
    for k, (g, z) in enumerate(NEW):
        t = (f - RING[k] - 11) / 12; hide(g, t <= 0); e = out(t); g.location.z = z + (1 - e) ** 1.4 * 5; g.rotation_euler = ((1 - e) * .8, (1 - e) * -.5, (.16, -.2, -.1, .1)[k] + (1 - e) * 1.2)
    k = smooth(f / 124); view(-94 + 7 * k, 15.5 - 1.5 * k, 35.5 - 2.0 * k, (.2 + .3 * k, 1, 6.0), 0, 0, 43)
S.cycles.adaptive_threshold = .14; light_cheaply(); run('hook', 126, pose)
