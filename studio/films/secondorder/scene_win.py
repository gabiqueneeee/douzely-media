exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#cdbcff', strength=.36, exposure=.1); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/secondorder/common.py').read()); stock(*POTS, 'potR', 'basket', 'tag', 'pillar', 'env1', 'env2', 'env3', 'env4', 'env5', 'buckT', 'buckY', 'buckV', 'wboxL', 'treeG', 'dA', 'dB', 'dC', 'dD', 'dE', 'bench')
[n.inputs['Emission Strength'].__setattr__('default_value', v) for k, v in (('lit', .5), ('lit2', .5), ('doorgl', .35), ('curt', .1)) for n in [M[k].node_tree.nodes['Principled BSDF']]]
# ---- the same street next morning, seen from further left: shop on the right with its door, square and houses on the left
sky(((0, '#ffd9c2'), (.16, '#f3bfdc'), (.42, '#bda2f5'), (1, '#8468e0')), y=130, top=34, power=.95); proto('cl0', _cloud, 0); proto('cl1', _cloud, 1); [put(n, x, 100, z, 0, k) for n, x, z, k in (('cl0', -2.6, 12.2, .5), ('cl1', -42, 5.0, .6))]
ground(); SX, SY = 8.4, 12.0; sh = shop(SX, SY); proto('shopup', _shopup, False, True); put('shopup', SX, SY); proto('shut', _shutter, WX1 - WX0 - .04, WZ1 - WZ0 + .1); SH = put('shut', (WX0 + WX1) / 2, .2, WZ0 + .2, 0, 1, sh['g']); awning(SX - SW / 2 + .4, SX + SW / 2 - .4, SY - .3, 8.5, 2.9, 1.5, 15)
put('dC', 21, 13, 0); wall_(-32, -3.4, 15.5)
row(80, -62, 9, .22, ('dA', 'dB', 'dC', 'dD', 'dE'), 9)
put('treeG', -20, 22, 0, 0, .55); put('treeG', -6.4, 23, 0, 2, .62); put('treeG', -28, 23, 0, 1, .55); [put('treeG', x, y, 0, x, k) for x, y, k in ((-34, 54, .42), (-25, 57, .4), (-16, 52, .36), (-9, 56, .42), (-2, 58, .4), (-44, 56, .42))]; put('bench', -7.4, 13.2, 0, -.02, 1.1)
put('wboxL', SX + (WX0 + WX1) / 2, SY - .52, WZ0 - .75); [put(n, x, y, 0, r, s) for n, x, y, r, s in (('buckT', 16.4, 9.9, 0, 1.15), ('buckY', 17.9, 10.4, 1, 1.0), ('buckV', -.6, 10.6, 2, 1.0), ('buckT', -1.9, 9.9, 1, .85))]
# ---- the post box, and five baskets that wait on the pavement
PX, PY = -9.8, 2.6; PB = put('pillar', PX, PY, 0, .5, 1.12); WH = ('cupR', 'potR', 'bowlW', 'vaseC', 'cupN', 'jugO', 'cupL', 'potR', 'cupC'); SC = (1.35, .95, 1.25, .95, 1.35, 1.1, 1.35, .95, 1.35); BK = []
for i, w in enumerate(WH): proto(f'bk{i}', _bk, w, 'lil3', SC[i]); g = grp(); put(f'bk{i}', parent=g); BK.append(g)
E = [grp() for _ in range(9)]; [put(f'env{i % 5 + 1}', parent=e) for i, e in enumerate(E)]
light('SUN', (-11, -11, 12), (0, 4, 3), 4.9, .06, '#ffdfb8'); light('AREA', (18, -14, 12), (4, 3, 3), 1000, 9, '#cfc6ff'); light('AREA', (SX - 2.4, SY + 3.4, 8.0), (SX - 2.4, SY + 3.2, 0), 700, 6, '#ffdca8')
START = [(12.28, 7.44), (8.15, 3.18), (12.55, .53), (5.35, .32), (-.37, 5.52), (-.61, 1.31), (-5.34, 7.39), (-5.41, 4.31), (-5.3, .31)]; DOOR = (SX + DX, SY + 1.2); SZ = .7
T0 = (3, 13, 23, 34, 46, 60, 76, 90, 104)   # an envelope leaves the box
def pose(f):
    k = smooth(f / 14); SH.location.z = WZ0 + .2 + 1.2 + 4.4 * smooth(f / 26); sh['sign'].rotation_euler = (0, .16 * math.exp(-max(0, f - 16) / 14) * math.sin((f - 16) * .45) * (f > 16), pi * (1 - smooth((f - 12) / 14))); sh['sign'].location.y = -.24 - 1.0 * math.sin(pi * smooth((f - 12) / 14))
    sw = 0; op = 0
    for i, (g, e) in enumerate(zip(BK, E)):
        t0 = T0[i]; x, y = START[i]; a = (f - t0) / 20; b = (f - t0 - 21); hide(e, a <= 0 or b > 0); s0 = (PX + .9, PY - 1.7, 6.1); s1 = (x, y - .1, 3.1 * SZ + 1.0)
        if 0 < a and b <= 0: u = cl(a); u2 = u * .8 + .2 * u * u; e.location = [p + (q - p) * u2 for p, q in zip(s0, s1)]; e.location.z += 4 * 3.1 * u2 * (1 - u2); e.scale = [.35 + .5 * min(1, u * 4)] * 3; e.rotation_euler = (.25 * math.sin(u * 6), -.45 + 1.1 * u, .35 * (1 - u))
        L_ = math.hypot(DOOR[0] - x, DOOR[1] - y); n = 5; d = 8.0; q = b / d; j = min(n, max(0, q)); m = int(min(n - 1, j)); w = j - m if j < n else 1; mv = (m + smooth(w * 1.15)) / n if j < n else 1; hop = math.sin(pi * cl(w * 1.0)) * 1.35 if 0 < j < n else 0
        bump = .13 * math.exp(-max(0, b) / 3) * math.sin(b * .9 + 1.2) if 0 < b < 9 else 0; sq = 1 + .10 * math.cos(2 * pi * w) * (-1) * (0 < j < n) - bump; ang = math.atan2(DOOR[1] - y, DOOR[0] - x)
        cx, cy = DOOR[0] - .6, 6.4; v = 1 - mv; g.location = (v * v * x + 2 * v * mv * cx + mv * mv * DOOR[0], v * v * y + 2 * v * mv * cy + mv * mv * DOOR[1], hop * (1 - .4 * mv) + .3 * (mv > .82)); zs = SZ - .27 * smooth((mv - .5) / .4); g.scale = [zs / sq ** .5, zs / sq ** .5, zs * sq]; g.rotation_euler = (0, .16 * math.sin(2 * pi * w) * (0 < j < n), .15 * math.sin(i * 2.1) + .10 * math.sin(pi * mv * 5)); hide(g, mv >= 1)
        z = b - n * d + 7; sw += .55 * math.exp(-max(0, z) / 16) * math.sin(max(0, z) * .42) * (z > 0); op = max(op, smooth((b - 26) / 10) * (1 - .0 * smooth((b - 46) / 10)))
    sh['door'].rotation_euler.z = 1.25 * op; sh['bell'].rotation_euler.y = max(-.8, min(.8, sw))
    PB.scale = (1.12, 1.12, 1.12 * (1 + sum(.035 * math.exp(-(f - t) / 4) * math.sin((f - t) * 1.1) for t in T0 if f > t)))
    c = smooth(f / 119); view(-99 + 7 * c, 8.8 - .8 * c, 37 - 1.6 * c, (1.1 - .3 * c, 5, 5.55), 0, 0, 42)
light_cheaply(); run('win', 120, pose)
