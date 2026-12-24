exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#5b57b4', strength=.33, exposure=.55); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/secondorder/common.py').read()); stock(*POTS, 'basket', 'tag', 'lampost', 'bench', 'bike', 'treeA', 'treeB', 'hA', 'hB', 'hC', 'hD', 'hE')
# ---- dusk over a small street. The shop is on the right, a little square opens on the left (calm: the words go into the sky)
sky(((0, '#ffb58a'), (.07, '#f08a92'), (.16, '#a96cc0'), (.3, '#5b4bab'), (1, '#262a78')), y=130, top=36, power=.8)
ground(); SX, SY = 7.2, 12.0; sh = shop(SX, SY); proto('shopup', _shopup, True); put('shopup', SX, SY)
proto('shut', _shutter, WX1 - WX0 - .04, WZ1 - WZ0 + .1); SH = put('shut', (WX0 + WX1) / 2, .2, WZ0 + .2, 0, 1, sh['g']); awning(SX - SW / 2 + .4, SX + SW / 2 - .4, SY - .3, 8.5, 2.9, 1.5, 15)
put('hC', 19.6, 13, 0); wall_(-30, -4.2, 14.5)
row(72, -52, 9, .27, ('hA', 'hB', 'hC', 'hD', 'hE'), 5)
put('treeA', -18.5, 21, 0, 0, .6); put('treeB', -11.6, 23, 0, 1, .58); put('treeB', -5.4, 24, 0, 2, .62)
def _moon(g): R, n = 2.1, 28; a = np.linspace(-.5 * pi, .5 * pi, n); o_ = [(R * math.cos(t), R * math.sin(t)) for t in a]; i_ = [(R * .52 * math.cos(t), R * math.sin(t)) for t in a[::-1][1:-1]]; poly(o_ + i_, .3, 'moon', 0, 0, 0, g, (pi / 2, 0, 0), 0)
mat('moon', '#ffedbd', .5, emit=2.2); proto('moon', _moon); put('moon', -8.6, 100, 18.0, (0, -.5, 0), .85); qs = random.Random(8); ST_ = [(qs.uniform(.09, .2), qs.uniform(-58, 0), qs.uniform(6, 26)) for _ in range(40)]; [ball(r, x, 105, z, 'moon', None, seg=8) for r, x, z in ST_ if x > -19 or z > 21.5]
LX, LY = -3.7, 6.0; proto('lamplow', _lampost, 9.2); put('lamplow', LX, LY); put('bench', -16.6, 10.2, 0, .06, 1.15); bk = put('bike', -9.9, 12.4, 0, (-.12, 0, .04), 1.0)
mat('flame', '#ffe2a0', .5, emit=1.0); mat('lampgl', '#ffd993', .2, emit=.1); fl = ball(.42, LX, LY, 9.15, 'flame', None, (1, 1, 1.3), 20); lathe([(.6, -1.0), (1.04, .78)], LX, LY, 9.2, 'lampgl', None, 4, (0, 0, pi / 4))
FE, GE = (M[k].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'] for k in ('flame', 'lampgl')); DE = M['doorgl'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
# ---- the basket she filled
proto('bk', _bk); BX, BY = -.1, 1.3; bg = grp(BX, BY, 0, None, (0, 0, .16)); put('bk', 0, 0, 0, 0, 1.28, bg); tg = put('tag', .75, -2.72, 2.95, (-.04, .1, -.05), 1.12, bg)
put('buckN', 0) if 'buckN' in PRO else None
# ---- leaves: some lie, some drift
q = random.Random(12); LV = []
def _leaf(g, m): surf([[((i / 6 - .5) * .62, s * .17 * math.sin(pi * (i / 6 * .92 + .04)) ** .8, .07 * math.sin(i) + .05 * abs(s)) for s in (-1, 0, 1)] for i in range(7)], m, g, .012)
for k, m in enumerate(('aut1', 'aut2', 'aut3')): proto(f'leaf{k}', _leaf, m)
for i in range(46): put(f'leaf{i % 3}', q.uniform(-17, 16), q.uniform(-.4, 11), .05, (q.uniform(-.25, .25), q.uniform(-.25, .25), q.uniform(0, 6)), q.uniform(.9, 1.5))
for i in range(13): LV.append((put(f'leaf{i % 3}', 0, 0, 0, 0, q.uniform(1.0, 1.5)), q.uniform(-15, -2), q.uniform(-4, 7), q.uniform(6.5, 13), q.uniform(-8, 34), q.uniform(0, 6), q.uniform(.7, 1.2)))
for i in (0, 1, 2, 6, 7, 10, 11): a = list(LV[i]); a[1] += 13.5; LV[i] = tuple(a)   # keep the words clear
# ---- light: shop window, lamp, the last of the day
def L_(kind, loc, tgt, e, size, col): o = light(kind, loc, tgt, e, size, col); return o.data
IN = L_('AREA', (SX - 2.4, SY + 3.4, 8.0), (SX - 2.4, SY + 3.2, 0), 900, 6, '#ffcf8c'); SP = L_('AREA', (SX - 2.4, SY + .9, 6.6), (SX - 4.5, SY - 10, 0), 1500, 4.6, '#ffc27a'); SP.shape = 'RECTANGLE'; SP.size = 9.6; SP.size_y = 3.2
LP = L_('SPOT', (LX - 1.4, 1.2, 9.6), (.4, .6, 0), 9000, 2.7, '#ffcb80'); LQ = bpy.data.lights.new('pt', 'POINT'); LQ.color = lin('#ffcb80')[:3]; LQ.shadow_soft_size = .5; link(bpy.data.objects.new('pt', LQ), None, (LX, LY - 1.6, 9.0))
FI = L_('AREA', (-16, -20, 17), (0, 4, 3), 2000, 12, '#a9a4ff'); light('SUN', (-22, 40, 9), (4, 4, 3), 1.1, .2, '#ff9f8a'); light('AREA', (15, -16, 10), (3, 2, 2), 600, 8, '#ffb7b0')
FL = {30: 1, 31: .7, 32: .1, 33: .05, 34: .05, 35: .05, 36: .9, 37: .5, 38: .1, 39: .1, 40: .7}
WS = S.world.node_tree.nodes['Background'].inputs[1]
CAPBOX = None
def pose(f):
    WS.default_value = .33 - .12 * smooth(f / 100)
    FI.energy = 2000 - 1000 * smooth(f / 100); on = FL.get(f, 0 if f < 30 else min(1, .7 + (f - 40) / 10)); LP.energy = 21000 * on; LQ.energy = 900 * on; FE.default_value = .3 + 13 * on; GE.default_value = .06 + 1.5 * on
    k = cl((f - 44) / 50); k = k ** 1.15; b = .018 * math.sin(f * 1.9) * (0 < k < 1); hit = max(0, f - 94); SH.location.z = WZ0 + .2 + (WZ1 - WZ0 - .3) * (1 - k) + b + (.22 * math.exp(-hit / 4) * abs(math.sin(hit * .55)) if hit else 0)
    dim = 1 - smooth((f - 92) / 10); IN.energy = 900 * (.05 + .95 * dim); SP.energy = 3400 * (1 - .93 * k) * (.1 + .9 * dim); DE.default_value = .03 + .6 * dim
    t = smooth((f - 84) / 16); sh['sign'].rotation_euler = (0, .05 * math.sin(f * .3) * math.exp(-max(0, f - 100) / 12), pi * t); sh['sign'].location.y = -.24 - 1.0 * math.sin(pi * t)
    tg.rotation_euler = (-.04, .1 + .07 * math.sin(f * .13), -.05 + .08 * math.sin(f * .1))
    for o, x, y, z, t0, p, v in LV:
        u = max(0, (f - t0)) / 30; zz = z - 2.3 * u * v; a = u * 2.6 + p; hide(o, f < t0 - 1)
        if zz > .07: o.location = (x + 2.6 * u * v + .9 * math.sin(a), y + .3 * math.sin(a * .7), zz); o.rotation_euler = (.9 * math.sin(a * 1.1), .8 * math.cos(a), p + u)
        else: tl = (z - .07) / (2.3 * v); a = tl * 2.6 + p; o.location = (x + 2.6 * tl * v + .9 * math.sin(a), y + .3 * math.sin(a * .7), .07); o.rotation_euler = (0, 0, p + tl)
    c = smooth(f / 119); view(-97 + 8 * c, 8.6 - 1.4 * c, 34.5 - 4 * c, (.1 + .5 * c, 4, 5.3 - .3 * c), 0, 0, 42)
light_cheaply(); run('hook', 120, pose)
