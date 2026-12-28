# A mug that was left in a basket, in love. At the window, in the fridge, under the duvet, in the sky. She buys it. The next night the whole shelf stands in the rain.
from room import *; from wow import *; from racprops import yoghurt, one; from cast import mug, rabbit
W0, W1, Z0, Z1 = -1.0, 1.0, 2.1, 3.8; GL = 2.3  # the window, and where its glass is
K, M = V(60, 0, 0), V(220, 0, 0)  # the kitchen, the street
def plan(F): P = {k: F.a(k) for k in ('glass', 'bed', 'dark', 'fridge', 'lump', 'miss', 'moon', 'buy', 'day', 'night', 'crowd', 'end')}; P['over'] = F.b('end'); P['open'] = P['fridge'] - .02; P['turn'] = P['fridge'] + .28; P['up'] = P['miss'] + .3; P['roll'] = P['moon'] + .22; P['eyes'] = P['moon'] + .52; P['flash'] = P['crowd'] + .2; return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {'gain': 1.1}], [0, 'thunder', {'gain': .5}], [.02, 'squeak', {'pitch': .55, 'gain': .5}], [0, 'rain', {'to': p['dark'], 'gain': .3, 'out': .01}]]
    o += [[p['bed'], 'punch', {'gain': .55}], [p['bed'] + .15, 'squeak', {'pitch': .42, 'gain': .55}], [p['bed'] + .42, 'squeak', {'pitch': .37, 'gain': .55}], [p['bed'] + .74, 'squeak', {'pitch': .33, 'gain': .6}], [p['bed'] + .3, 'cloth', {'gain': .7}], [p['bed'] + .8, 'thunder', {'gain': .3, 'pitch': .8}]]
    o += [[p['dark'], 'rumble', {'dur': .8, 'gain': .2}], [p['dark'] + .1, 'tick', {'gain': .7}], [p['dark'] + .38, 'tick', {'gain': .9}], [p['dark'] + .5, 'creak', {'gain': .8}]]
    o += [[p['open'], 'boom', {'gain': .9, 'pitch': 1.05}], [p['open'], 'choir', {'dur': 1.5, 'gain': .4}], [p['turn'], 'zoom', {'dur': .13, 'gain': .7}], [p['turn'] + .02, 'creak', {'gain': .5, 'pitch': 1.4}], [p['turn'] + .14, 'punch', {'gain': .5}]]
    o += [[p['lump'], 'heart', {'gain': .8}], [p['lump'] + .4, 'heart', {'gain': .9}], [p['lump'] + .72, 'heart', {'gain': 1}], [p['lump'] + .95, 'heart', {'gain': 1, 'pitch': 1.1}], [p['lump'], 'doom', {'dur': 1.2, 'gain': .45}], [p['lump'] + .1, 'cloth', {'gain': .5}], [p['lump'] + .5, 'cloth', {'gain': .5, 'pitch': .8}], [p['up'], 'pop', {'gain': 1}], [p['up'] + .9, 'gasp', {'from': .3, 'to': .7, 'gain': .5}]]
    o += [[p['moon'], 'swish', {'gain': .5}], [p['moon'], 'riser', {'dur': .5, 'gain': .5}], [p['eyes'], 'nuke', {'gain': 1.1}], [p['eyes'], 'choirbig', {'to': 1.9, 'gain': .42, 'out': .01}], [p['roll'], 'creak', {'pitch': .4, 'gain': .8}], [p['eyes'] + .1, 'cityquake', {'to': 1.6, 'gain': .3, 'out': .01}], [p['eyes'] + .02, 'glass', {'gain': .3}]]
    o += [[p['buy'], 'boom', {'gain': .8}], [p['buy'], 'alarm', {'dur': 1.2, 'gain': .16}], [p['buy'] + .1, 'riser', {'dur': 1.15, 'gain': .45}]] + [[p['buy'] + .12 + .14 * i, 'punch', {'pitch': .9 + .05 * i, 'gain': .55}] for i in range(8)] + [[p['buy'] + .13 + .14 * i, 'cash', {'pitch': 1 + .06 * i, 'gain': .2}] for i in range(8)]
    o += [[p['day'] + .3, 'choir', {'dur': 1., 'gain': .3, 'pitch': 1.26}]] + [[p['day'] + .3 + .17 * i, 'bird', {'pitch': .9 + .35 * rnd(i), 'gain': .6}] for i in range(6)] + [[p['day'] + .9, 'sip', {'to': .5, 'gain': .5}]]
    o += [[p['night'], 'boom', {'gain': .55, 'pitch': .8}], [p['night'], 'cricket', {'gain': .8}], [p['night'] + .5, 'cricket', {'gain': .8}], [p['night'] + .05, 'snore', {'to': .7, 'gain': .5}], [p['night'] + .4, 'squeak', {'pitch': .4, 'gain': .5}], [p['night'] + .78, 'squeak', {'pitch': .5, 'gain': .5}]]
    o += [[p['flash'], 'boom', {'gain': 1.1}], [p['flash'], 'thunder', {'gain': .8}], [p['flash'], 'rain', {'to': 3, 'gain': .28, 'out': .01}]] + [[p['flash'] + .1 + .11 * i, 'squeak', {'pitch': .4 + .3 * rnd(i), 'gain': .3}] for i in range(6)] + [[p['end'] + 1.25, 'logo_secondorder', {'gain': 1}], [p['end'], 'thunder', {'gain': .45}], [p['end'], 'boom', {'gain': .6, 'pitch': 1.1}], [p['end'] + .75, 'heart', {'gain': .7}], [p['end'] + 1.6, 'heart', {'gain': .7}], [p['over'] - .72, 'riser', {'dur': .72, 'gain': .5}]]
    return o
class Duvet:  # one soft sheet, all its bumps are worked out for every picture
    def __init__(s, m, nx=70, ny=84):
        s.u, s.v = np.meshgrid(np.linspace(-1.85, 1.85, nx), np.linspace(0, 1, ny)); vs = [(0, 0, 0)] * (nx * ny); fs = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]
        s.o = one('duvet', vs, fs, m, True); q = s.o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .07; q.offset = -1; w = s.o.modifiers.new('b', 'BEVEL'); w.width = .03; w.segments = 3; w.limit_method = 'ANGLE'; w.angle_limit = 1.2
    def set(s, t, pull=.3, edge=.86, lump=None, shake=0., cx=0.):  # pull: how high it is drawn over her. lump: (x, y, height)
        y = -1.95 + s.v * (edge + 1.95); ax = np.abs(s.u); x = np.where(ax < 1.24, s.u, np.sign(s.u) * (1.24 + (ax - 1.24) * .25)); drop = np.clip(ax - 1.24, 0, None); front = np.clip(-1.72 - y, 0, None)
        r = np.clip((y + .35) / 1.0, 0, 1); r = r * r * (3 - 2 * r); z = .84 + pull * np.exp(-((s.u - cx) / .62) ** 4) * r * (1 + .02 * math.sin(t * 2)) + .2 * (np.exp(-((s.u - .2) / .17) ** 2 - ((y + 1.0) / .22) ** 2) + np.exp(-((s.u + .22) / .17) ** 2 - ((y + 1.05) / .22) ** 2)) + .06 * np.exp(-(s.u / .5) ** 2) * (y < .5)
        z = z + .022 * np.sin(s.u * 7 + 2.2 * np.sin(y * 3.1)) * np.sin(y * 5 + s.u * 2) + .012 * np.sin(s.u * 17 + y * 9)
        if lump: d = ((s.u - lump[0]) ** 2 + (y - lump[1]) ** 2); z = z + lump[2] * np.exp(-(d / .115) ** 2) + .05 * np.exp(-((s.u - lump[0]) / .16) ** 2) * (y < lump[1]) * np.exp(-(lump[1] - y) * 1.6) * (lump[2] > .02)
        if shake: z = z + shake * np.sin(t * 70 + s.u * 6) * r
        z = z - drop * 1.5 - front * 3.2; y = np.where(front > 0, -1.72 - front * .15, y); s.o.data.vertices.foreach_set('co', np.stack([x, y, z], -1).astype(np.float32).ravel()); s.o.data.update()
class Rain:  # many streaks in one mesh
    def __init__(s, n, at, wide, m, long=.34, thin=.006): s.n = n; s.a = V(at); s.w = wide; s.l = long; s.t = thin; r = np.random.default_rng(3); s.r = r.uniform(0, 1, (n, 5)); s.o = one('rain', [(0, 0, 0)] * (4 * n), [(4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 3) for i in range(n)], m)
    def set(s, t):
        r = s.r; u = (r[:, 0] + t * (1.5 + .8 * r[:, 1])) % 1; x = s.a.x + (r[:, 2] - .5) * s.w[0]; y = s.a.y + r[:, 3] * s.w[1]; z = s.a.z + s.w[2] * (.5 - u); k = s.l * (.6 + .8 * r[:, 4]); P = np.stack([np.stack([x + d, y, z + e * k], -1) for d, e in ((-s.t, 0), (s.t, 0), (s.t + .02, 1), (.02 - s.t, 1))], 1); s.o.data.vertices.foreach_set('co', P.astype(np.float32).ravel()); s.o.data.update()
def fog(at, r):  # breath on the glass: soft in the middle, gone at the edge
    m = bpy.data.materials.new('fog'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc('#cfe0ff'), 1); e.inputs[1].default_value = .5; tr = N.new('ShaderNodeBsdfTransparent'); x = N.new('ShaderNodeMixShader'); g = N.new('ShaderNodeTexCoord'); l = N.new('ShaderNodeVectorMath'); l.operation = 'LENGTH'; n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.; a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = .5; mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 1.15; mr.inputs['From Max'].default_value = .45; mr.inputs['To Max'].default_value = .5
    L.new(g.outputs['Object'], l.inputs[0]); L.new(g.outputs['Object'], n.inputs['Vector']); L.new(n.outputs[0], a.inputs[0]); L.new(l.outputs['Value'], a.inputs[2]); L.new(a.outputs[0], mr.inputs[0]); L.new(mr.outputs[0], x.inputs[0]); L.new(tr.outputs[0], x.inputs[1]); L.new(e.outputs[0], x.inputs[2]); L.new(x.outputs[0], o.inputs[0]); q = one('fog', [(-1, 0, -1), (1, 0, -1), (1, 0, 1), (-1, 0, 1)], [(0, 1, 2, 3)], m); q.location = at; q.scale = (r, 1, r * .8); q.visible_shadow = False
    return q, lambda k: setattr(mr.inputs['To Max'], 'default_value', k)
def halo_(h, power):  # light in the mist: strong in the middle, nothing at the edge
    m = bpy.data.materials.new('halo'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc(h), 1); e.inputs[1].default_value = power; tr = N.new('ShaderNodeBsdfTransparent'); x = N.new('ShaderNodeMixShader'); g = N.new('ShaderNodeTexCoord'); l = N.new('ShaderNodeVectorMath'); l.operation = 'LENGTH'; mr = N.new('ShaderNodeMapRange'); mr.interpolation_type = 'SMOOTHSTEP'; mr.inputs['From Min'].default_value = 1.; mr.inputs['From Max'].default_value = .2; mr.inputs['To Max'].default_value = .8
    L.new(g.outputs['Object'], l.inputs[0]); L.new(l.outputs['Value'], mr.inputs[0]); L.new(mr.outputs[0], x.inputs[0]); L.new(tr.outputs[0], x.inputs[1]); L.new(e.outputs[0], x.inputs[2]); L.new(x.outputs[0], o.inputs[0]); q = one('halo', [(-1, 0, -1), (1, 0, -1), (1, 0, 1), (-1, 0, 1)], [(0, 1, 2, 3)], m); q.visible_shadow = False; return q, lambda k: setattr(mr.inputs['To Max'], 'default_value', k)
def new(fn):  # everything that fn builds
    a = set(bpy.data.objects); r = fn(); return r, [o for o in bpy.data.objects if o not in a and o.type != 'EMPTY']
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=hexc('#1c2a5c')); bgw = s.world.node_tree.nodes['Background'].inputs; s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 10
    R = rabbit.make(); G = mug.Mug().nightcap(); capparts = [o for o in G.cap.children_recursive if o.type != 'EMPTY']
    # her bedroom: a window, a bed under it
    def bedroom():
        wall('#2b3a86', 2.2, (W0, W1, Z0, Z1), '#f4e9d8'); box((16, 14, .1), (0, -2, -.05), mat('#7a4a2e', .6), 0); rug = tube(1.9, .04, (0, -2.6, .02), mat('#de5a4a', .9), bevel=.015); rug.scale = (1, .6, 1)
        W = mat('#a8653a', .45); box((3.0, .22, 1.35), (0, 2.02, .85), W, .1); [box((.24, .3, 1.7), (1.5 * d, 2.0, .85), W, .1) for d in (-1, 1)]; [hang_(ball(.17, (1.5 * d, 2.0, 1.78), mat('#ffcf5a', .3))) for d in (-1, 1)]; box((2.72, 3.7, .5), (0, .1, .42), W, .1); box((2.36, 3.4, .36), (0, .16, .56), mat('#fff3e2', .8), .15); [box((.2, .2, .4), (1.3 * d, -1.7, .15), W, .05) for d in (-1, 1)]
        p = blob('pillow', [('s', (-.62, 0, 0), (.62, 0, 0), .26, .26), ('b', (0, 0, 0), (.8, .2, .4))], mat('#fffaf0', .85), .04, 8); p.location = (0, 1.66, 1.12); p.rotation_euler = (-.32, 0, 0)
        for d in (-1, 1):  # curtains
            c = one('curtain', [(d * (1.0 + .5 * i / 23) , 2.08 + .07 * math.sin(i * 1.25), z) for z in (1.75, 4.1) for i in range(24)], [(i, i + 1, 25 + i, 24 + i) for i in range(23)], mat('#c9b8f7', .8), True); q = c.modifiers.new('t', 'SOLIDIFY'); q.thickness = .05
        tube(.04, 3.4, (0, 2.06, 4.12), mat('#ffcf5a', .3, .5), (0, math.pi / 2, 0), .01); box((.62, .6, .8), (2.05, 1.7, .4), W, .06); l = lathe_([(0, 0), (.16, 0), (.17, .03), (.05, .06), (.04, .3)], '#ffcf5a'); l.location = (2.05, 1.7, .8); sh = lathe_([(.3, 0), (.16, .32)], '#fff0cf'); sh.location = (2.05, 1.7, 1.06)
    def hang_(o): return o
    def lathe_(Q, col): return mug.lathe('lathe', Q, mat(col, .5), 40)
    _, BED = new(bedroom); D, dob = new(lambda: Duvet(mat('#a892ee', .8))); BED += dob
    sm, sky = glow('#101a45'); sb = one('skyplane', [(-30, 16, -8), (30, 16, -8), (30, 16, 26), (-30, 16, 26)], [(0, 1, 2, 3)], sm); hm = own('#0c1330', .9); hills = [ball(1, (x, 13, -3.6), hm) for x in (-5, 4.5)]; [setattr(h, 'scale', (7, 2, 5.4 + .7 * i)) for i, h in enumerate(hills)]; BED += [sb] + hills; sun_ = tube(1.1, .1, (3.0, 15, 9.6), shine('#fff3b0', 3)[0], (math.pi / 2, 0, 0), .02); dayh = [ball(1, (x, 14, z), mat(c, .9)) for x, z, c in ((-3.5, 2.2, '#6cbb4a'), (3.2, 1.8, '#56a63c'))]; [setattr(h, 'scale', (6, 1.5, 4.6)) for h in dayh]; DAY = [sun_] + dayh
    rn = Rain(230, (0, 2.45, 3.0), (3.4, 1.6, 4.2), mat('#a9c4ff', .3, 0, .55)); wet = Rain(26, (0, GL + .01, 3.0), (2.0, .01, 2.6), mat('#b9cdf5', .05, 0, .2), .06, .007); RAIN = [rn.o, wet.o]; dm = mat('#9fb8e8', .04, 0, .1); drops = []
    for i in range(40): q = ball(1, (W0 + .06 + 1.88 * rnd(i), GL - .004, Z0 + .05 + 1.6 * rnd(i + 50)), dm); z = .006 + .012 * rnd(i + 9) ** 2; q.scale = (z, z * .5, z * 1.25); drops.append(q)
    RAIN += drops; f1, fg1 = fog((0, GL - .02, 2.5), .55); fogs = [fog((x, GL - .02, z), r) for x, z, r in ((-.6, 2.42, .32), (.05, 2.3, .34), (.66, 2.48, .3), (-.42, 3.12, .3), (.36, 3.1, .3))]; RAIN += [f1] + [q for q, _ in fogs]
    # the rest of the shelf
    col = [('#2a7fd6', '#1b5fa8', 'cup'), ('#eda60e', '#b97d04', 'tall'), ('#2f9e6a', '#1f7a4e', 'mug'), ('#e86aa0', '#c04a80', 'shot'), ('#f1ead9', '#d8cdb2', 'cup'), ('#7a55cf', '#5b3aa8', 'mug'), ('#ef7a2c', '#c2560f', 'mug'), ('#29a7b3', '#167f8a', 'tall'), ('#4a62d0', '#26347a', 'mug'), ('#e04a3a', '#a92a1c', 'cup'), ('#9ad04a', '#6f9e2c', 'mug')]
    at = [(-.68, 2.12, .72, .05), (.0, 2.12, .6, -.06), (.62, 2.1, .74, .07), (-.27, 2.1, .56, .1), (-.66, 2.7, .7, -.1), (-.02, 2.86, .72, .08), (.68, 2.78, .68, -.07), (.3, 2.1, .5, -.05), (.42, 3.32, .62, .12), (-.5, 3.24, .66, -.08), (-.04, 3.44, .5, .05)]
    crowd, CR = new(lambda: [mug.Mug(c, l, limbs=False, shape=sh, tag=i % 3 == 0, seed=11 + i, px=256, brow=l) for i, (c, l, sh) in enumerate(col)])
    # the kitchen at three in the morning
    def kitchen():
        c = K; box((16, .3, 12), (c.x, 1.6, 5), mat('#24506a', .8), 0); box((16, 14, .1), (c.x, -4, -.05), mat('#3a4f63', .5), 0); E, I = mat('#e9eef4', .3), mat('#f7fbff', .5); w, h = 2.3, 4.4
        for x in (-w / 2, w / 2): box((.16, 1.5, h), (c.x + x, .75, h / 2 + .1), E, .05)
        box((w + .16, 1.5, .2), (c.x, .75, h + .1), E, .05); box((w + .16, 1.5, .3), (c.x, .75, .2), E, .05); box((w, .1, h), (c.x, 1.45, h / 2 + .1), I, 0); sh = mat('#cfe2ee', .15); [box((w - .1, 1.2, .05), (c.x, .72, z), sh, .02) for z in (1.15, 2.15, 3.2)]
        lm, to = shine('#f4fbff', 7); box((1.7, .5, .06), (c.x, .7, h - .05), lm, .02); [box((3.2, .9, 1.2), (c.x + 2.95 * d, 1.0, .6), mat('#7c93a6', .6), .05) for d in (-1, 1)]
        # food
        b = lathe_([(0, 0), (.2, 0), (.21, .03), (.21, .5), (.1, .72), (.1, .82), (.12, .84)], '#ffffff'); b.location = (c.x - .8, .55, 2.18); q = tube(.125, .07, (c.x - .8, .55, 3.04), mat('#2a7fd6', .4)); ch = one('cheese', [(-.32, -.2, 0), (.32, -.2, 0), (.1, .3, 0), (-.32, -.2, .3), (.32, -.2, .3), (.1, .3, .3)], [(0, 2, 1), (3, 4, 5), (0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)], mat('#ffc928', .5)); ch.location = (c.x + .78, .5, 2.18); [ball(r, (c.x + .78 + x, .3, 2.18 + z), mat('#d99a10', .7)) for x, z, r in ((-.14, .17, .05), (.1, .1, .06), (.02, .22, .035))]
        [setattr(ball(1, (c.x - .78 + .23 * i, .4, 3.36), mat('#f6dcc0', .5)), 'scale', (.1, .1, .135)) for i in range(5)]; box((1.24, .3, .12), (c.x - .32, .42, 3.27), mat('#7d8a99', .8), .04); y, _ = yoghurt(); y.location = (c.x + .8, .4, 3.39); y.scale = (1.1,) * 3
        for i in range(4): k = blob('carrot', [('s', (0, 0, 0), (.04, -.5, -.02), .1, .03)], mat('#f07a1c', .5), .02, 4); k.location = (c.x - .75 + .2 * i, .75, 1.29); l = blob('leaf', [('s', (0, .05, 0), (.03 * (i - 1), .32, .1), .03, .06)], mat('#4a9e3a', .6), .015, 3); l.location = k.location
        br = blob('broccoli', [('s', (0, 0, 0), (0, 0, .2), .08, .1)] + [('b', (.16 * math.cos(j), .12 * math.sin(j), .3 + .05 * (j % 2)), (.13, .13, .12)) for j in range(7)], mat('#3e8f3a', .8), .025, 3); br.location = (c.x + .6, .5, 1.2); mel = ball(.3, (c.x + .12, .6, 1.47), mat('#5dae4e', .5))
    _, KIT = new(kitchen); door = empty('door', None, K + V(-1.2, -.02, 0))
    def doorf():
        E = mat('#e9eef4', .3); hang(box((2.42, .24, 4.4), (1.2, -.1, 2.32), E, .09), door); hang(tube(.045, 1.1, (2.2, -.33, 2.35), mat('#aeb9c6', .2, .8), bevel=.02), door); [hang(box((.07, .14, .07), (2.2, -.26, z), mat('#aeb9c6', .2, .8), .02), door) for z in (1.85, 2.85)]; hang(box((.95, .06, .42), (.95, -.22, 3.55), mat('#0a0f16', .3), .05), door); m, _ = shine('#5affc0', 2.6); hang(words('3:07', .34, (.95, -.255, 3.55), m, depth=.002), door)
        for i, (x, z, c) in enumerate(((.5, 2.75, '#de3321'), (.85, 2.55, '#ffc928'), (.45, 2.3, '#2a7fd6'))): hang(tube(.07, .05, (x, -.24, z), mat(c, .4), (math.pi / 2, 0, 0), .015), door)
        hang(box((.5, .012, .62), (1.25, -.226, 2.55), mat('#fff7ea', .7), .005), door); h = hang(mug.heart('h', .12, mat('#de3321', .5), .1), door); h.location = (1.25, -.24, 2.58)
    _, DR = new(doorf); KIT += DR; stm = [hose('steam', shine('#ffffff', .7, .78)[0], 14) for _ in range(3)]
    # the street, and what stands in for the moon
    def street():
        c = M; g = mat('#22315f', .9); [setattr(ball(1, (c.x + x, y, z), g), 'scale', k) for x, y, z, k in ((-26, 62, -14, (34, 10, 19)), (22, 64, -16, (36, 10, 20)), (0, 40, -14, (60, 26, 9)))]; hm_, _ = shine('#ffc95a', 2.2); cols = ('#3e4f94', '#51407f', '#35608c', '#6a4a7a')
        for i in range(17):
            x = -15 + 30 * rnd(i * 2.3 + 1); y = 12 + 24 * rnd(i + 5); k = 1.1 + .5 * rnd(i + 9); z = -5.2 + .02 * y; h = 2.4 + 1.6 * rnd(i + 2); box((2.2 * k, 2 * k, h), (c.x + x, y, z + h / 2), mat(cols[i % 4], .8), .06); one('roof', [(c.x + x + a * 1.35 * k, y + b * 1.25 * k, z + h) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))] + [(c.x + x, y, z + h + 1.3 * k)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], mat('#8a3b4a' if i % 2 else '#2a2f5e', .8)); [box((.42, .06, .5), (c.x + x + d * .5 * k, y - k - .02, z + h * .6), hm_, .02) for d in (-1, 1) if rnd(i + d) > .25]
        w = mat('#f4e9d8', .6); box((9, 2.6, .2), (c.x, -1.9, -.1), mat('#8d95b8', .7), .04); box((9, .16, .12), (c.x, -.72, 1.12), w, .04); [tube(.05, 1.1, (c.x - 3.9 + .55 * i, -.72, .55), w, bevel=.01) for i in range(15)]
        st, _ = shine('#ffffff', 2.4); [setattr(ball(1, (c.x + (rnd(i) - .5) * 150, 130, rnd(i + 3) * 110 - 6), st), 'scale', (.16 + .3 * rnd(i + 7),) * 3) for i in range(80)]
    _, ST = new(street); big = mug.Mug('#e2d6ae', '#c9ba8a', '#b3a57c', limbs=False, tag=False, seed=21, fill='#cabd92', brow='#8d7f52'); cr = mat('#bfb184', .9); BIGM = big.skinmat.node_tree.nodes['Principled BSDF'].inputs; BIGM['Coat Weight'].default_value = 0; BIGM['Emission Color'].default_value = (*hexc('#fff0c0'), 1); BIGM['Emission Strength'].default_value = .22
    for i, (an, z, r) in enumerate(((-1.15, .3, .07), (-1.0, -.12, .055), (1.0, .32, .06), (-.62, .37, .04), (.75, -.3, .045), (.0, .37, .05), (-.75, -.26, .06), (1.15, -.05, .06))): q = tube(r, .02, (.425 * math.sin(an), -.425 * math.cos(an), z), cr, (math.pi / 2, 0, an), .006); hang(q, big.head)
    for i, (x, y, r) in enumerate(((-.12, .1, .08), (.14, -.06, .06), (.03, -.2, .045), (-.2, -.1, .05), (.18, .16, .05), (.0, .02, .03))): hang(tube(r, .02, (x, y, -.476), cr, bevel=.006), big.head)
    big._all = [x for x in big.body.children_recursive if x.type != 'EMPTY']; halo, hto = halo_('#ffe2a0', .75); STREET = ST + big._all + [halo]
    def btn():
        c = M + V(-.05, -4.0, 0); box((1.5, .9, 1.2), c + V(0, 0, .55), mat('#16184d', .4), .12); w = words('BUY THE MUG', .2, c + V(0, -.462, .62), mat('#ffffff', .5, 0, .6)); f = empty('frame', None, c + V(0, -.05, 1.2)); f.rotation_euler = (.62, 0, 0); e = empty('btn', f); hang(tube(.62, .34, (0, 0, .1), own('#e01c10', .25), bevel=.1), e); w = words('BUY', .46, (0, .0, .275), mat('#ffffff', .5, 0, .8), rot=(0, 0, 0), parent=e); hang(tube(.74, .16, (0, 0, -.03), mat('#ffcf5a', .3, .4), bevel=.04), f); return e
    be, BT = new(btn); bm = be.children[0].data.materials[0].node_tree.nodes['Principled BSDF'].inputs; conf = Rubble(12, tuple(M + V(0, -2.0, 1.6)), (3.6, .3), ('#ffe23a', '#ffffff', '#57e389', '#ff7ab8', '#3aa8ff'), 11, 2.2, -.6, .3, 4.6)
    # light. Every place has its own lamps, the others are off
    L = dict(bed=[light((-2.8, -3.4, 5.2), (0, 1.2, 1.4), 200, 2.6, '#8fa8ff'), light((2.1, 1.1, 1.7), (0, .9, 1.3), 34, .5, '#ffb45a')], win=[light((-.2, .1, 4.3), (0, 2.6, 2.7), 60, 1.2, '#ffd9b0'), light((1.6, 4.4, 4.6), (0, 2.6, 2.8), 260, 1.6, '#9fc0ff')], flash=[light((-1.5, 5.2, 5.2), (0, 0, 1.4), 1, 3, '#dfe8ff'), light((-.8, -1.6, 4.2), (0, 2.6, 2.8), 1, 2, '#dfe8ff')], sun=[light((-4.5, 7.5, 7.5), (.1, .5, 1.1), 2600, 1.2, '#fff0c8'), light((2.5, -5, 5), (0, 1, 1.3), 420, 4, '#ffe9cf')],
             near=[light((.7, -1.6, 2.7), (.6, 1.1, 1.5), 95, 1.2, '#ffd2a0')],
             kit=[light(K + V(-3, -6, 5), K + V(0, 0, 2), 90, 3, '#5f7fd0')], cold=[light(K + V(0, .3, 4.0), K + V(-.2, -2.6, 1.4), 170, 1.5, '#eaf6ff'), light(K + V(.2, -1.2, 3.4), K + V(0, .6, 2.3), 60, 1.2, '#ffffff')],
             moon=[light(M + V(0, 20, 26), M + V(0, -2, 1), 9000, 14, '#ffe9b8'), light(M + V(-30, -10, 60), M + V(0, 60, 14), 210000, 26, '#fff2d0'), light(M + V(-3, -8, 5), M + V(0, -3, 1.6), 130, 3, '#8fa8ff')], face=[light(M + V(1.6, -8, 3.2), M + V(0, -3, 1.8), 330, 2, '#ffd9b0')])
    base = {id(l): l.data.energy for v in L.values() for l in v}
    def lamps(**k): [(setattr(l, 'hide_render', k.get(n, 0) <= 0), setattr(l.data, 'energy', base[id(l)] * k.get(n, 0))) for n, v in L.items() for l in v]
    up, dn = track((P['up'], 0), (P['up'] + .2, 1, 'over')), None; flash = track((0, 1), (.08, 1), (.14, .15), (.2, .8), (.5, 0), (P['bed'] + .78, 0), (P['bed'] + .82, .8), (P['bed'] + 1.1, 0), (P['flash'] - .001, 0), (P['flash'], 1, 'cut'), (P['flash'] + .12, .25), (P['flash'] + .18, .8), (P['flash'] + .75, .2), (P['end'] - .01, .2), (P['end'] + .02, .85), (P['end'] + .6, .2), (P['over'], .3))
    BIGC = M + V(0, 60, 15.5); BS = 40.
    def bigroot(t):
        q = track((P['roll'], -math.pi / 2), (P['roll'] + .42, 0, 'over'))(t); z = track((P['moon'], 0), (P['roll'], 0), (P['roll'] + .42, 1))(t); fall = track((P['eyes'] + .1, 0), (P['buy'], .55, 'lin'), (P['buy'] + 1.2, 1, 'lin'))(t); c = BIGC + V(3.5 * cl((P['buy'] - t) * 99), -8 * fall, 2.2 * (1 - z)); k = BS * (.86 + .1 * z + .22 * fall); return Matrix.Translation(c) @ Matrix.Rotation(q + .1 * fall, 4, 'X') @ Matrix.Rotation(.035 * math.sin(t * 1.6), 4, 'Y'), k
    scene = lambda t: 'kit' if P['dark'] <= t < P['lump'] else 'street' if P['moon'] <= t < P['day'] else 'bed'
    def glasscam(t): u = t / 1.2; return dict(at=V(.05, -1.35 + .22 * u, 2.62), look=V(.05, 2.3, 2.93), lens=43 + 2 * u, roll=-.05 + .05 * u)
    def bedcam(t): u = t - P['bed']; return dict(at=V(-.35, -6.6 + .3 * u, 2.1), look=V(-.02, 2, 2.55), lens=46, roll=.04)
    def frid(t): u = t - P['fridge']; return dict(at=K + V(.12, -7.3, 2.5), look=(K + V(0, 0, 2.35)).lerp(K + V(.02, .4, 2.5), cl((u - .2) / .1)), lens=crash(t, P['turn'] - .06, 47, 122, .12) + 6 * max(0, u - .4))
    def lumpc(t): u = t - P['lump']; return dict(at=V(1.5 - .2 * u, -4.4 + .5 * u, 2.3), look=V(-.02, .6, 1.12), lens=42, roll=-.07)
    def missc(t): u = t - P['miss']; return dict(at=V(.25, -2.6 + .1 * u, 1.75), look=V(.24, 1.3, 1.62), lens=38, roll=.03)
    def moonc(t): u = t - P['moon']; return dict(at=M + V(.1, -7.6 + .3 * u, 1.35), look=M + V(-.05, 30, 9.6), lens=25 + 1.6 * u, roll=.03 * u)
    def buyc(t): u = (t - P['buy']) / 1.25; return dict(at=M + V(.45 - .3 * u, -7.5 + .35 * u, 1.75), look=M + V(-.02, 0, 2.95), lens=33 + 2 * u, roll=.05 - .1 * u)
    def dayc(t): u = t - P['day']; return dict(at=V(-.55, -3.5 + .22 * u, 1.95), look=V(.1, 1.3, 1.62), lens=43, roll=-.03)
    def lastc(t): u = max(0, t - P['crowd']); w = cl((t - P['night']) / .95) if t < P['crowd'] else 1; return dict(at=V(.0, -8.3 + .1 * w + .22 * u, 1.75), look=V(0, 2, 2.95 + .05 * u), lens=59 + 4 * u)
    def endc(t): u = t - P['end']; return dict(at=V(.0, -8.0 + .12 * u, 1.75), look=V(0, 2, 3.36 + .03 * u), lens=71 + 2.6 * u)
    cam = Cam([(0, glasscam), (P['bed'], bedcam), (P['dark'], lambda t: dict(at=K + V(.3, -8.0 + .5 * (t - P['dark']), 2.3), look=K + V(0, 0, 2.25), lens=47 + 6 * (t - P['dark']), roll=.03)), (P['fridge'], frid), (P['lump'], lumpc), (P['miss'], missc), (P['moon'], moonc), (P['buy'], buyc), (P['day'], dayc), (P['night'], lastc), (P['end'], endc)], [(0, 1.0, .3), (P['bed'] + .8, .25, .2), (P['open'], .5, .25), (P['turn'] + .08, .5, .2), (P['up'], .35, .15), (P['eyes'], 2.2, .5)] + [(P['buy'] + .12 + .14 * i, .4, .12) for i in range(8)] + [(P['flash'], 1.1, .35)])
    bpy.context.view_layer.update()
    def pose(t):
        w = scene(t); b = w == 'bed'; day = P['day'] <= t < P['night']; end = t >= P['crowd']; fl = flash(t); sharp = V(0, 0, 0)
        for q, on in ((BED, b), (DAY, b and P['day'] <= t < P['night']), (KIT, w == 'kit'), (STREET, w == 'street'), (BT, w == 'street' and t >= P['buy'])): [setattr(o, 'hide_render', not on) for o in q]
        rainy = b and (t < P['dark'] or t >= P['flash'] or P['lump'] <= t < P['moon']); [setattr(o, 'hide_render', not rainy) for o in RAIN]
        if rainy: rn.set(t); wet.set(t * .12)
        # light and sky
        if day: lamps(sun=1); sky(hexc('#7fcbff'), 1.5); bgw[0].default_value = (*hexc('#bfe0ff'), 1); bgw[1].default_value = .6
        elif b: near = t < P['bed']; lamps(bed=.55 if near else 1, near=1 if P['miss'] <= t < P['moon'] else .5 if end else .22 if t >= P['night'] else 0, win=1.0 if t < P['dark'] else .9 if end else .3 if t >= P['night'] else .12); L['flash'][0].hide_render = L['flash'][1].hide_render = fl < .02; L['flash'][0].data.energy = 1500 * fl; L['flash'][1].data.energy = 170 * fl; sky(mix(hexc('#141f55'), hexc('#b9c8ff'), fl * .8), 1); bgw[0].default_value = (*hexc('#2a3a80'), 1); bgw[1].default_value = .42
        elif w == 'kit': op = cl((t - P['open']) / .1); lamps(kit=3.2, cold=op); bgw[0].default_value = (*hexc('#20306a'), 1); bgw[1].default_value = .3
        else: g = track((P['eyes'] - .1, .3), (P['eyes'] + .06, 1, 'out'))(t); lamps(moon=g, face=1 if t >= P['buy'] else 0); bgw[0].default_value = (*hexc('#101a4a'), 1); bgw[1].default_value = .55
        hm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*(hexc('#69b84a') if day else hexc('#0c1330')), 1)
        # the rabbit
        R.show(True); tr = 0; rk = dict(legs=False)
        if b:
            pull = .34; edge = .86; lump = None; tr = 0; at_ = V(-.05, 1.42, -.42)
            if t < P['dark']:
                u = t - P['bed']; pl = track((0, .3), (.22, .3), (.42, .52, 'over'))(u); pull = pl; tr = 1 * cl(u * 2); lk = track((0, 0), (.3, 0), (.5, 1), (.75, 1), (.95, 0))(u); at_ = V(-.05, 1.42, -.46 - .06 * cl((u - .22) * 5)) + V(shiver(t, .012, 12), 0, 0); rk.update(look=(.32 * math.sin(u * 7) * cl(u * 3), .32 * lk), lids=1.15, pupil=.5, brow=1.2, smile=-.7, frown=-.5, ear=((.25 + .5 * lk, .1), (.25 + .5 * lk, .1)), tremble=1, head=(0, .16 * lk, 0), awake=True)
            elif t < P['moon']:
                u = t - P['lump']; v = t - P['miss']; y = track((0, -1.55), (1.2, .1, 'lin'))(u); lx = .15 + .42 * math.sin(u * 5.2) if u < 1.2 else .62; lump = (lx if u < 1.2 else .64, y, .46 + .03 * math.sin(t * 30)) if v < .3 else (.62, .5, .12); pull = .36
                see = track((.62, 0), (.8, 1))(v); sc_ = track((.95, 0), (1.05, 1, 'out'))(v); rel = 1 if u < .5 else 0; lid = track((0, .06), (.45, .06), (.55, .7), (1.2, 1.15))(u) if v < 0 else 1.15; near = V(.7, .8, 1.75)
                rk.update(look=(cl(-.25 + .6 * u, -.3, .4), -.3) if v < 0 else (.55 * see, -.02), lids=lid, pupil=track((0, 1), (1.2, .6))(u) - .15 * sc_, smile=.9 * rel - .7 * (1 - rel), brow=.2 + .9 * (1 - rel) + .3 * sc_, frown=-.5 * (1 - rel), low=.5 * rel, mouth=.85 * sc_, wide=.8, ear=((.75 * rel + .1, .2 * rel), (.75 * rel + .1 - .1 * see, .2 * rel)), tremble=(1 - rel) * .5 + sc_, head=(.42 * see, -.05 * (1 - see), 0), awake=not rel); at_ = V(-.28, 1.42, -.42 + .1 * sc_); tr = .3 * (1 - rel)
            elif day:
                u = t - P['day']; at_ = V(-.2, 1.38, -.26); pull = .24; edge = .78; rk.update(lids=.0, low=.6, smile=1, brow=.5, ear=((.75 + .1 * math.sin(t * 3), .25), (.95 + .1 * math.sin(t * 3 + 1), .3)), head=(-.12, 0, .16 + .05 * math.sin(t * 2.6)), awake=True)
            else:
                u = t - P['flash']; wk = cl((u - .16) / .07) if end else 0; at_ = V(-.42, 1.42, -.5); pull = .36 + .06 * track((.35, 0), (.6, 1, 'over'))(u if end else 0); tr = wk; rk.update(lids=1.15 * wk, low=.5 * (1 - wk), smile=.9 - 1.6 * wk, brow=.2 + 1.1 * wk, pupil=1 - .55 * wk, look=(.05, .02), ear=((.95 - .45 * wk, .3 * (1 - wk)), (.75 - .55 * wk, .3 * (1 - wk))), tremble=wk, head=(0, -.04, -.1 * (1 - wk)), awake=True, mouth=0)
            D.set(t, pull, edge, lump, .008 * tr, at_.x if t >= P['night'] else 0); ez = .84 + pull; cx = at_.x
            hs = (dict(at=(cx - .4, edge - .12, ez - .05), way=(.1, -.5, -.55), up=(0, -.6, .8), bend=(-1, .2, -.3), long=1.1), dict(at=(cx + .4, edge - .12, ez - .05), way=(-.1, -.5, -.55), up=(0, -.6, .8), bend=(1, .2, -.3), long=1.1))
            if day: hs = (dict(at=(.06, .5, 1.2 + .02 * math.sin(t * 3)), way=(.75, -.35, .25), up=(0, -1, .2), bend=(-1, -.2, -.6), long=1.15), dict(at=(1.0, .7, 1.24 + .02 * math.sin(t * 3)), way=(-.85, -.3, .2), up=(0, -1, .2), bend=(1, -.2, -.6), long=1.15))
            R.show(t >= P['bed']); R.pose(t, at=at_, lean=-.16, hands=hs, **rk)
        elif w == 'kit':
            u = t - P['dark']; v = t - P['fridge']; pr = track((.2, 0), (.42, 1), (.68, 1.0))(u); hx = K + V(1.0, -.42, 2.0); st = track((P['turn'], 0), (P['turn'] + .1, 1, 'over'))(t); at_ = K + V(-.95 if v > 0 else -.35, -2.35 + .5 * cl(u * 2) if v < 0 else -2.6, 0)
            R.pose(t, at=at_, turn=math.pi - .15, lean=.06 - .16 * st, head=(0, .1 * st, 0), look=(0, 0), lids=.5, roll=.07 * math.sin(u * 11) * (u < .55), ear=((.7 - .6 * st + .15 * math.sin(u * 11), .2), (.9 - .8 * st + .15 * math.sin(u * 11), .3)), tremble=st, hands=(dict(at=hx, way=(.3, 1, .1), bend=(1, 0, -.6), long=2.5) if v < 0 else None, None), legs=True)
            if v < 0: h = R.B @ V(-.29, -.02, .8); p = V(-.35 + K.x + .5, -1.9, 1.5).lerp(hx, pr); place(R.paws[0], aim(p, V(.25, 1, .3))); lay(R.arms[0], limb(h, p, 2.1, (1, .2, -.6)), R.ARMR)
            R.show(not v > .22); door.rotation_euler = (0, 0, -track((P['dark'] + .5, 0), (P['dark'] + .72, .07), (P['open'] + .16, 1.95, 'out'))(t))
        else:
            v = t - P['buy']
            if v < 0: see = cl((t - P['eyes']) / .1); R.pose(t, at=M + V(-1.0 + shiver(t, .02 * see, 12), -2.3 - .35 * see, -.25 * see), turn=math.pi, lean=-.12 * see, head=(0, .3, 0), look=(0, 0), ear=((.15 + .3 * (1 - see), .1), (.15 + .3 * (1 - see), .1)), tremble=see, hands=(dict(at=M + V(-.7, -2.6, 1.3 + .2 * see), way=(0, .5, 1)), dict(at=M + V(-1.55, -2.6, 1.3 + .2 * see), way=(0, .5, 1))) if see > 0 else (None, None))
            else:
                hit = lambda i: abs(math.sin(math.pi * (v - .12 + .14 * i) / .28)); h0, h1 = hit(0), hit(1); bz = 1.62
                R.pose(t, at=M + V(-.05, -3.05, .62 + .06 * h0), lean=.2 + .05 * h1, roll=.08 * math.sin(v * 22), head=(.06 * math.sin(v * 22), -.05, .1 * math.sin(v * 11)), look=(0, -.12), lids=1.15, mouth=max(.55, F.loud(t)), wide=.95, smile=.1, brow=1.2, pupil=.45, frown=-.3, ear=((.5 + .3 * math.sin(v * 25), .1), (.5 + .3 * math.sin(v * 25 + 1), .1)), tremble=.6, awake=True, hands=tuple(dict(at=M + V(-.05 + d * .42, -4.05, 1.66).lerp(V(-.05 + d * 1.05, -3.75, 2.75), h), way=V(-.15 * d, -.8, -.6).lerp(V(.2 * d, -.1, 1), h), up=V(0, -.6, .8).lerp(V(0, -1, .1), h), bend=(d, .3, -.5), long=1.3) for d, h in ((-1, h0), (1, h1))))
        pr = cl((t - P['buy'] - .1) * 20); hz = 1 - min(abs(math.sin(math.pi * (t - P['buy'] - .12 + .14 * i) / .28)) for i in (0, 1)) if t >= P['buy'] else 0; be.location = V(0, 0, -.12 * hz * pr); gr = pr; bm['Base Color'].default_value = (*mix(hexc('#e01c10'), hexc('#0fae44'), gr), 1); bm['Emission Color'].default_value = (*mix(hexc('#ff2a10'), hexc('#35e070'), gr), 1); bm['Emission Strength'].default_value = .35 + .4 * hz * pr
        # the mug
        gk = dict(); hat = False; vis = True; ps = V(0, 0, 0)
        if t < P['dark']:
            u = t - P['bed']; sl = 0 if u < 0 else .42 * (cl((u - .12) / .2) * .3 + cl((u - .4) / .22) * .35 + cl((u - .72) / .3) * .35); ps = V(.0, GL + .52, 1.98 - sl); fg1(.18 + .4 * F.loud(t) + .1 * math.sin(t * 5)); f1.location = (.02, GL - .02, 2.62 - sl)
            gk = dict(at=ps, size=1.5, flat=.82, look=(-.02 + .05 * wander(t, 2), -.08 - .2 * cl(u * 3)), lids=.98, tilt=.32, brow=.6 + .2 * math.sin(t * 3), frown=-.5, smile=-.55, mouth=.8 * F.loud(t), tear=.2 + .55 * t, pupil=1.5, hands=(dict(at=(-.56, -.36, .72), way=(-.1, -.1, 1), up=(0, -1, 0), bend=(-1, .3, -.6)), dict(at=(.5, -.4, .24), way=(.3, -.1, 1), up=(0, -1, 0), bend=(1, .3, -.6))), roll=.05 * math.sin(t * 2.2), awake=t < .9)
        elif w == 'kit':
            q = track((P['turn'], 2.7), (P['turn'] + .22, .0, 'over'))(t); lv = t - P['turn']; gk = dict(at=K + V(.02, .5, 2.18), size=.86, turn=q, look=(-.12, .02), lids=track((.0, 1.1), (.35, 1.1), (.6, .62))(lv), low=.45 * cl((lv - .35) * 3), smile=.9, brow=.6, tilt=.15, mouth=.8 * F.loud(t), pupil=1.4, hands=(dict(at=(-.3, -.5, .3), way=(.6, -.3, .3), bend=(-1, -.2, -.6)), dict(at=(.3, -.5, .3), way=(-.6, -.3, .3), bend=(1, -.2, -.6))), roll=.05 * math.sin(lv * 4), awake=True); vis = t >= P['fridge'] - .3
        elif t < P['moon']: v = t - P['miss']; u = up(t); vis = v > .24; gk = dict(at=(.72, .98, .1 + 1.0 * u), size=.84, squash=1 + .12 * math.sin(cl((v - .3) / .4) * 9) * math.exp(-max(0, v - .3) * 6), turn=-.35, roll=-.1 + .06 * math.sin(v * 6), look=(-.45, .08), lids=.75, low=.4, tilt=.25, brow=.7, smile=.9, mouth=.8 * F.loud(t), pupil=1.6, awake=True)
        elif w == 'street': vis = False; gk = dict()
        elif day: gk = dict(at=(.5, .62, .93 + .02 * math.sin(t * 3)), size=.8, turn=-.1, roll=-.16 + .05 * math.sin(t * 2.6), look=(-.2, .3), lids=.02, low=.7, smile=1., brow=.6, mouth=.75 * F.loud(t), hands=(dict(at=(-.5, -.35, .5), way=(-.6, -.4, .4)), dict(at=(.45, -.4, .3), way=(.2, -.6, .4))), awake=True)
        else: hat = True; u = t - P['flash']; o = track((.45, 0), (.55, .85, 'over'), (2.2, .85), (2.32, .4))(u) if end else 0; gk = dict(at=(.55, 1.02, .98), size=.84, turn=-.08, roll=.06 + .02 * math.sin(t * 2), nod=0, look=track((0, (0, .3)), (1.3, (0, .3)), (1.45, (0, -.1)))(max(0, u)), lids=o, low=.3, smile=.9, brow=.3 + .5 * o, mouth=0, pupil=1.1, awake=True)
        G.show(vis); [setattr(o, 'hide_render', not hat) for o in capparts]
        if vis: G.pose(t, **gk)
        else: G.pose(t)
        if not vis: [setattr(o, 'hide_render', True) for o in G.tears]
        for i, o in enumerate(stm):
            on = P['fridge'] <= t < P['lump'] and t > P['turn'] + .1; o.hide_render = not on
            if on: lay(o, [K + V(-.12 + .14 * i + .05 * math.sin(j * .8 - t * 5 + i * 2) * j / 6, .5, 3.02 + .07 * j) for j in range(12)], (.012, .03, .035, .02, .004))
        # all the others
        on = t >= P['flash'] - .001 and end; one_ = track((P['night'] + .32, 0), (P['night'] + .62, 1, 'over'))(t) if P['night'] <= t and not on else 0; [setattr(o, 'hide_render', not on) for o in CR]; [setattr(q, 'hide_render', not on) for q, _ in fogs]; f1.hide_render = not t < P['dark']
        if on:
            for i, (c, (x, z, k, r)) in enumerate(zip(crowd, at)):
                u = t - P['flash']; d = i > 4; say = F.loud(t) * (.6 + .3 * math.sin(i * 3)); c.pose(t + i, at=(x + .015 * math.sin(t * 2 + i), GL + .05 - .05 * cl(u - 1.5) + .43 * k * mug.SHAPES[col[i][2]][0] * .9 + (.4 if i > 7 else 0), z + .02 * math.sin(t * 2.6 + i * 1.7)), size=k, flat=.9, roll=r + .04 * math.sin(t * 1.7 + i), look=(.0 - x * .12, -.3), lids=1.05 - .12 * (i % 3), tilt=.28, brow=.6, frown=-.4, smile=-.3 if i % 2 else .7, mouth=say, pupil=1.35)
            [q(.25 + .25 * F.loud(t) + .12 * math.sin(t * 3 + i * 2)) for i, (_, q) in enumerate(fogs)]
        if one_: x, z, k, _ = at[5]; crowd[5].show(True); crowd[5].pose(t, at=(x, GL + .4, z - .5 - 1.0 * (1 - one_)), size=k, look=(0, -.3), lids=1.1, pupil=.8, smile=.7, tilt=.2, brow=.6)
        # the moon that is not the moon
        if w == 'street':
            m, k = bigroot(t); u = t - P['eyes']; big.pose(t, root=m @ Matrix.Translation((0, 0, -.48 * k)), size=k, look=(0, -.28 - .12 * cl((t - P['buy']) * 4)), lids=0 if u < 0 else min(1.1, u * 14), pupil=.62 + .3 * cl(u - .4), smile=.8, brow=.7, tilt=.1, mouth=.9 * F.loud(t) if t < P['buy'] else .0, wide=1.15, awake=True); z = 46 * (1 + .03 * math.sin(t * 9)); halo.location = m.translation + V(0, 22, 0); halo.scale = (z, 1, z); hto(.35 + .5 * cl(u * 8))
        conf.set(t - P['buy'] - .14); [setattr(o, 'hide_render', o.hide_render or t >= P['day']) for o in conf.o]
        cam.set(t)
    return s, pose
