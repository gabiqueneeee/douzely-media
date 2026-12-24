"""Ready-made objects in the style of the FlatQuote film. Load after studio.py and init(). Units: 1 = 10 cm on a desk set.
Every function returns a group you can move, turn and animate. Colours: give material names you made with mat()."""
def need(**k):
    for n, a in k.items():
        if n not in M: mat(n, *a) if isinstance(a, tuple) else mat(n, a)
need(brass=('#c99a3a', .28, 1), steel=('#c9c6c6', .25, 1), dark=('#1d1a20', .35), linen=('#fbf6f1', .85), paper=('#fffaf4', .8), ceramic=('#ffffff', .12, 0, 0, .6), leaf1=('#4f7a45', .6), leaf2=('#6f9a55', .6), wood=('#bd9068', .42), wood2=('#a87449', .4), wood3=('#c79f78', .42), soil=('#4a3328', .95))
def glow(name, col, power): m = mat(name, col, .5, emit=power); return m
def plant(x, y, z=0, pot='wood', s=1, n=13, parent=None):
    g = grp(x, y, z, parent); g.scale = [s] * 3; cyl(.55, 1.1, 0, 0, 0, pot, g, .7); cyl(.62, .03, 0, 0, 1.03, 'soil', g)
    for k in range(n): a = k * 2.4; h = 1.6 + .17 * k; r = .3 + .05 * k; o = ball(.6, r * math.cos(a), r * math.sin(a), h, 'leaf1' if k % 2 else 'leaf2', g, (.42, .12, 1), 20); o.rotation_euler = (.55 * math.sin(a), .55 * math.cos(a), a); tube([(0, 0, 1), (r * .5 * math.cos(a), r * .5 * math.sin(a), h * .6), (r * math.cos(a), r * math.sin(a), h - .3)], .025, 'leaf1', g)
    return g
def tree(x, y, z=0, s=1, m='leaf2', parent=None):
    g = grp(x, y, z, parent); g.scale = [s] * 3; cyl(.12, 1.2, 0, 0, 0, 'wood2', g, .09)
    for a, b, c, r in ((0, 0, 1.75, .85), (.5, .1, 1.45, .6), (-.45, .15, 1.5, .62), (.1, -.4, 1.4, .55), (.05, .1, 2.35, .55)): ball(r, a, b, c, m, g, seg=20)
    return g
def mug(x, y, z=0, m='ceramic', rot=0, inside='soil', parent=None, s=1):
    g = grp(x, y, z, parent, (0, 0, rot)); g.scale = [s] * 3; lathe([(.82, 0), (.95, .12), (.95, 1.9), (.83, 1.9), (.82, .3)], 0, 0, 0, m, g); cyl(.82, .02, 0, 0, 1.6, inside, g, bev=0); tube([(-.9, 0, 1.5), (-1.55, 0, 1.5), (-1.6, 0, .55), (-.9, 0, .45)], .14, m, g); return g
def lamp(x, y, z=0, shade='wood', rot=0, power=5200, parent=None):
    """desk lamp that really lights the desk"""
    g = grp(x, y, z, parent, (0, 0, rot)); cyl(1.5, .3, 0, 0, 0, shade, g, 1.4, bev=.08); cyl(.13, 6.6, 0, 0, .3, 'brass', g, rot=(0, -.18, 0)); cyl(.13, 5.2, -1.2, 0, 6.7, 'brass', g, rot=(0, -1.15, 0)); ball(.28, -1.2, 0, 6.75, 'brass', g)
    h = grp(-6, 0, 8.6, g, (0, .35, 0)); lathe([(1.75, -1.4), (1.72, -1.42), (.55, .5), (.5, .52), (.0, .55)], 0, 0, 0, shade, h); glow('bulb_', '#ffd08a', 16); ball(.55, 0, 0, -.9, 'bulb_', h)
    d = bpy.data.lights.new('s', 'SPOT'); d.energy = power; d.color = (1, .74, .45); d.spot_size = 2.25; d.spot_blend = .8; d.shadow_soft_size = .9; link(bpy.data.objects.new('s', d), h, (0, 0, -1.6), (0, -.2, 0)); return g
def pedestal(x, y, r=3.6, m1='wood2', m2='wood', z=0): g = grp(x, y, z); cyl(r, .7, 0, 0, 0, m1, g, seg=96, bev=.1); cyl(r * .8, .45, 0, 0, .7, m2, g, seg=96, bev=.08); return g   # top is at z + 1.15
def arch(x, y, r, h, th, m): g = grp(x, y); box(2 * r, th, h, 0, 0, 0, m, .05, g); cyl(r - .004, th - .012, 0, th / 2 + .012, h, m, g, rot=(pi / 2, 0, 0), seg=96, bev=.05); return g
def lines_page(w=3, h=4.25, m='paper', ink='dark', head=None, n=11, parent=None, seed=1, d=.03):
    """a printed sheet with a heading and lines, lying flat"""
    r = random.Random(seed); g = grp(0, 0, 0, parent); rrect(w, h, .06, d, m, 0, 0, 0, g, bev=0, n=3); t = d + .002
    if head: box(w * .84, h * .09, .012, 0, h * .4, t, head, 0, g)
    for i in range(n): a = w * r.uniform(.45, .8); box(a, h * .012, .008, -w * .41 + a / 2, h * .28 - i * h * .058, t, ink, 0, g)
    return g
def clock(x, y, z, r=2.1, rim='wood', face='linen', hand='dark', parent=None):
    """wall clock facing the camera; g['h'], g['m'] = hands: set with set_clock(g, 6.5)"""
    g = grp(x, y, z, parent); cyl(r, .3, 0, .1, 0, rim, g, rot=(pi / 2, 0, 0), bev=.08); cyl(r * .88, .34, 0, .1, 0, face, g, rot=(pi / 2, 0, 0))
    for i in range(12): a = i * pi / 6; cyl(r * .043, .1, r * .74 * math.sin(a), -.22, r * .74 * math.cos(a), hand, g, rot=(pi / 2, 0, 0))
    a, b = grp(0, -.35, 0, g), grp(0, -.42, 0, g); box(r * .08, .06, r * .45, 0, 0, 0, hand, .02, a); box(r * .052, .06, r * .69, 0, 0, 0, hand, .02, b); cyl(r * .076, .15, 0, -.35, 0, 'brass', g, rot=(pi / 2, 0, 0)); g['h'], g['m'] = a.name, b.name; return g
def set_clock(g, hour): bpy.data.objects[g['h']].rotation_euler.y = hour / 12 * 2 * pi; bpy.data.objects[g['m']].rotation_euler.y = (hour % 1) * 2 * pi
def quads(q, m, parent=None):
    V, F = [], []
    for a in q: n = len(V); V += a; F.append((n, n + 1, n + 2, n + 3))
    return mesh(V, F, m, parent)
def tower(x, y, w, d, h, m, lit, parent=None, style=0, p=.46, z=0):
    g = grp(x, y, z, parent); box(w, d, h, 0, 0, 0, m, .06, g); k = 0; Q = []
    if style == 1: box(w * .7, d * .7, h * .12, 0, 0, h, m, .05, g); cyl(.05, h * .2, 0, 0, h * 1.12, 'brass', g)
    if style == 2: cyl(w * .5, h * .16, 0, 0, h, m, g, .05, 4, (0, 0, pi / 4))
    nx = max(2, int(w / .48)); st = w / nx
    for i in range(nx):
        for k in range(int(h / .62)):
            if random.random() < p: cx = -w / 2 + st * (i + .5); zz = .4 + k * .6; a = st * .3; Q.append([(cx - a, -d / 2 - .02, zz), (cx + a, -d / 2 - .02, zz), (cx + a, -d / 2 - .02, zz + .34), (cx - a, -d / 2 - .02, zz + .34)])
    if Q: quads(Q, lit, g)
    return g
def skyline(y=48, x0=-46, x1=46, h=(6, 12), mats=('dark',), lit='brass', p=.46, peak=3.5, z=0, parent=None):
    """a row of Hong Kong-like towers with lit windows"""
    x = x0; r = []
    while x < x1: w = random.uniform(2.2, 4); r.append(tower(x + w / 2, y + random.uniform(-3, 4), w, 3, random.uniform(*h) + peak * math.exp(-(x / 18) ** 2), random.choice(mats), lit, parent, random.choice((0, 0, 1, 2)), p, z)); x += w + .2
    return r
def water(col='#6b2f57', y=60, size=260, bump=.14, rough=.12):
    m = mat('water', col, rough, coat=.3); n = m.node_tree; a = n.nodes.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 1.6; tc = n.nodes.new('ShaderNodeTexCoord'); mp = n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.35, 2.2, 1); b = n.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump
    n.links.new(tc.outputs['Object'], mp.inputs[0]); n.links.new(mp.outputs[0], a.inputs['Vector']); n.links.new(a.outputs[0], b.inputs['Height']); n.links.new(b.outputs[0], n.nodes['Principled BSDF'].inputs['Normal']); s = size / 2; return mesh([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0)], [(0, 1, 2, 3)], m, None, (0, y, 0))
def sky(stops=((0, '#ffc48c'), (.22, '#f58f7c'), (.45, '#c4577c'), (.72, '#7d3a78'), (1, '#4a2a6a')), y=110, top=62, power=.85):
    """big glowing card with a vertical colour gradient"""
    m = bpy.data.materials.new('sky'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; o = N('ShaderNodeOutputMaterial'); e = N('ShaderNodeEmission'); g = N('ShaderNodeNewGeometry'); s = N('ShaderNodeSeparateXYZ'); r = N('ShaderNodeMapRange'); r.inputs[1].default_value = 0; r.inputs[2].default_value = top; c = N('ShaderNodeValToRGB'); L = nt.links.new
    L(g.outputs['Position'], s.inputs[0]); L(s.outputs[2], r.inputs[0]); L(r.outputs[0], c.inputs[0]); L(c.outputs[0], e.inputs[0]); L(e.outputs[0], o.inputs[0]); e.inputs[1].default_value = power; el = c.color_ramp.elements; el[0].color = lin(stops[0][1]); el[1].position = 1; el[1].color = lin(stops[-1][1])
    for p, col in stops[1:-1]: el.new(p).color = lin(col)
    return box(420, .5, 120, 0, y, -10, m, 0)
def confetti(x, y, z, mats, n=110, seed=5, floor=.06):
    """burst; call burst(c, f, t0) in pose()"""
    r = random.Random(seed); return dict(o=(x, y, z), fl=floor, p=[(box(r.uniform(.25, .5), .04, r.uniform(.35, .7), 0, 0, 0, r.choice(mats), .01), r.uniform(0, 6.28), r.uniform(3, 11), r.uniform(6, 13), [r.uniform(-7, 7) for _ in range(3)], r.uniform(-3, 1)) for _ in range(n)])
def burst(c, f, t0):
    for o, a, r, v, w, dy in c['p']:
        q = (f - t0) / 30; hide(o, q <= 0)
        if q > 0: z = c['o'][2] + v * q - 5.2 * q * q; o.location = (c['o'][0] + math.cos(a) * r * q * .9, c['o'][1] + dy * q, max(c['fl'], z)); o.rotation_euler = [k * q for k in w] if z > c['fl'] else (pi / 2, 0, w[2])
def word(t, size, x, y, z, mats, gap=.3, ext=.45, bev=.05, ft=None, parent=None):
    """a word as separate standing 3D letters, centred on x; returns [(group, letter)] to drop them in one by one. mats: one material or a list (one per letter)"""
    r = []; W = []
    for i, ch in enumerate(t):
        if ch == ' ': W.append((None, 0, size * .3)); continue
        o = text(ch, size, 0, 0, 0, mats if isinstance(mats, str) else mats[i % len(mats)], ext=ext, align='LEFT', bev=bev, ay='BOTTOM_BASELINE', ft=ft); bpy.context.view_layer.update(); xs = [q[0] for q in o.bound_box]; W.append((o, min(xs), max(xs)))
    tot = sum(b - a for _, a, b in W) + gap * (len(W) - 1); p = x - tot / 2
    for o, a, b in W:
        if o: g = grp(p + (b - a) / 2, y, z, parent); o.parent = g; o.location = (-a - (b - a) / 2, 0, 0); r.append((g, o))
        p += b - a + gap
    return r
def rise(letters, f, t0, z, each=4.2, hop=.9):
    """letters jump up one after another"""
    for i, (g, _) in enumerate(letters): t = (f - t0 - i * each) / 15; hide(g, t <= 0); g.scale = (1, 1, max(.01, back(t))); g.location.z = z + (hop * math.sin(pi * cl(t)) if t < 1 else 0)
def envelope(w=3.2, h=2.1, m='paper', flap='linen', seal=None, parent=None, x=0, y=0, z=0, rot=(0, 0, 0)):
    """closed envelope, front facing up"""
    g = grp(x, y, z, parent, rot); rrect(w, h, .08, .12, m, 0, 0, 0, g, bev=.03); poly([(-w / 2 + .05, h / 2 - .05), (0, -h * .08), (w / 2 - .05, h / 2 - .05)], .03, flap, 0, 0, .121, g, bev=.008)
    if seal: cyl(h * .13, .06, 0, -h * .06, .14, seal, g, bev=.02)
    return g
def carton(w=2, d=1.5, h=1.4, m='wood3', tape='wood', x=0, y=0, z=0, parent=None, rot=0): g = grp(x, y, z, parent, (0, 0, rot)); box(w, d, h, 0, 0, 0, m, .05, g); box(w * .16, d * 1.01, .02, 0, 0, h, tape, 0, g); box(w * .16, .02, h * .3, 0, -d / 2 - .005, h * .7, tape, 0, g); box(w * .3, .02, h * .3, w * .22, -d / 2 - .005, h * .15, 'paper', 0, g); return g
def curve(pts, n=8):
    """smooth 2D or 3D points (Catmull-Rom) for strip() and tube()"""
    P = [pts[0]] + list(pts) + [pts[-1]]; r = []
    for i in range(1, len(P) - 2):
        for k in range(n):
            u = k / n; r.append(tuple(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3) for a, b, c, d in zip(P[i - 1], P[i], P[i + 1], P[i + 2])))
    return r + [tuple(pts[-1])]
def bow(x, y, z, m, s=1, parent=None):
    """ribbon bow"""
    g = grp(x, y, z, parent); g.scale = [s] * 3
    for k in (-1, 1): strip(curve([(0, .05), (.45 * k, .5), (1.0 * k, .62), (1.25 * k, .32), (.8 * k, .06), (0, .05)]), .42, m, g, 'y', .03); strip(curve([(0, .05), (.35 * k, -.12), (.7 * k, -.45), (.95 * k, -.95)]), .34, m, g, 'y', .025)
    ball(.2, 0, 0, .12, m, g, (1, 1.1, .8), 20); return g
def bottle(x, y, z=0, m='leaf1', cap='brass', label='paper', h=5, parent=None, rot=0):
    g = grp(x, y, z, parent, (0, 0, rot)); k = h / 5; lathe([(0, .02), (.6 * k, 0), (.68 * k, .1 * k), (.68 * k, 2.9 * k), (.55 * k, 3.35 * k), (.24 * k, 3.75 * k), (.22 * k, 4.75 * k), (.26 * k, 4.78 * k), (.26 * k, 4.95 * k), (0, 5 * k)], 0, 0, 0, m, g, 40); cyl(.27 * k, 1.0 * k, 0, 0, 4.05 * k, cap, g, .27 * k, bev=.01); cyl(.695 * k, 1.5 * k, 0, 0, .9 * k, label, g, bev=0); return g
def basket(x, y, z=0, w=6, d=4, h=2.2, m='wood', parent=None):
    """woven basket with handle"""
    g = grp(x, y, z, parent); n = 7
    for r in range(n): zz = .15 + r * h / n; k = .86 + .14 * r / n; torus(1, .055, 0, 0, zz, m if r % 2 else 'wood3', g, seg=72, k=8).scale = (w / 2 * k, d / 2 * k, 3.2)
    for i in range(30): a = 2 * pi * i / 30; box(.16, .1, h, w / 2 * .93 * math.cos(a), d / 2 * .93 * math.sin(a), .05, 'wood3' if i % 2 else m, .02, g, (0, 0, a))
    cyl(1, .1, 0, 0, .02, m, g).scale = (w / 2 * .86, d / 2 * .86, 1); torus(1, .09, 0, 0, h + .1, m, g, seg=72, k=10).scale = (w / 2 * 1.0, d / 2 * 1.0, 1.4); tube([(-w / 2, 0, h), (-w * .42, 0, h + 2.3), (0, 0, h + 3.3), (w * .42, 0, h + 2.3), (w / 2, 0, h)], .13, m, g); return g
def rig(kind='day', tgt=(0, 2, 3), warm='#ffe6cc', cool='#ffd1cc', power=1):
    """light like the FlatQuote film. 'day' = soft sun from the front left; 'evening' = dim room, add lamp(); 'dusk' = low sun from behind for skylines"""
    if kind == 'day': light('SUN', (-9, -12, 15), tgt, 2.6 * power, .16, warm); light('AREA', (18, -10, 9), tgt, 1500 * power, 8, cool)
    if kind == 'evening': light('AREA', (10, 9, 14), (0, -2, 0), 700 * power, 7, '#cbc9ff'); light('AREA', (-15, -14, 12), (-4, 10, 6), 2600 * power, 9, '#ffcdc9')
    if kind == 'dusk': light('SUN', (-14, 40, 9), tgt, 2.2 * power, .1, '#ffcb9f'); light('AREA', (-9, -14, 13), tgt, 5200 * power, 9, '#ffedd9'); light('AREA', (14, -8, 5), tgt, 900 * power, 6, '#ffc3cd')
