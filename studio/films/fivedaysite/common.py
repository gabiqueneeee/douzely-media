"""FiveDaySite film: a bright building site in a grey card city. A pottery studio has opened; next to it stands an empty steel frame shaped like a browser window, and in five days the website is built inside it.
Grey, black and white, as on the site. Blue / red / yellow / magenta / green belong to Monday ... Friday. A model is built once, fused into one mesh, then placed with put()."""
import numpy as np
FD = '/home/claude/biz/films/fivedaysite/'; BIG = FD + 'fonts/big.ttf'; S6 = FD + 'fonts/sans6.ttf'; S7 = FD + 'fonts/sans7.ttf'; SER = FD + 'fonts/serif6.ttf'
exec(open(FD + 'helpers.py').read())
DAYS = (('MON', 'd1', '#2450ff'), ('TUE', 'd2', '#ea3a22'), ('WED', 'd3', '#ffbb00'), ('THU', 'd4', '#d42a9c'), ('FRI', 'd5', '#00a557'))
for _, k, c in DAYS: mat(k, c, .4, coat=.25)
for n, a in dict(ink=('#0c0d0f', .4, 0, 0, .3), inkm=('#17191b', .6), pure=('#fbfbf8', .5, 0, 0, .15), card=('#fdfdfb', .75), cob=('#1a3fb0', .4, 0, 0, .3), cobg=('#1b41b5', .14, 0, 0, .8), cobl=('#5d88f2', .4, 0, 0, .25), coblg=('#5d88f2', .14, 0, 0, .8), pale=('#d3e0ff', .55), pale2=('#aac1fa', .55), navy=('#0f1c3c', .4, 0, 0, .3), navyg=('#0f1c3c', .14, 0, 0, .8), whg=('#fbfaf5', .12, 0, 0, .8),
                 c1=('#e2e5e4', .9), c2=('#d6dad9', .9), c3=('#ebedec', .9), cw=('#b9c1c2', .8), hill1=('#a6bfca', .95), hill2=('#bacdd8', .95), slab1=('#c6c9c6', .9), slab2=('#bfc2bf', .9), slab3=('#cdd0cd', .9), joint=('#9a9d9a', .95), kerb=('#dcdedb', .85), dirt=('#a58a70', .95), dirt2=('#8f7359', .95),
                 plaster=('#f4f3ee', .85), inwall=('#f4d9ae', .85), infloor=('#c9955c', .5), warm=('#ffdca0', .5, 0, 2.6), bulbw=('#fff0cf', .5, 0, 7), offlamp=('#e9e7df', .3, 0, 0, .5), lampg=('#12c868', .4, 0, 2.2), lampo=('#5d6460', .3, 0, 0, .5), pane=('#cfe0ea', .08, 0, 0, 1),
                 galv=('#b9c0c4', .38, .75), galv2=('#8f989d', .45, .7), chrome=('#d9dde0', .16, 1), rubber=('#1c1d1f', .75), brick=('#c8694a', .85), brick2=('#b5583b', .85), brick3=('#d67c5a', .85), sand=('#dcbf8e', .95), sack=('#e4dccb', .9), kraft=('#d6a570', .85), kraft2=('#be8b57', .85), tape=('#e9d9b8', .6),
                 clay=('#c98f66', .8), stone=('#e9e2d4', .5), leafa=('#4c8f4a', .55), leafb=('#83bb58', .55), leafc=('#34733f', .55), pig=('#8d98a3', .7), pigl=('#b4bdc6', .7), pigd=('#49535f', .65), pign=('#3f7f74', .3, .2, 0, .5), pigp=('#8a5a94', .3, .2, 0, .5), eyeo=('#f07a1a', .3), beak=('#3c4046', .5), rope=('#ece4d2', .85), woodh=('#c98f55', .5)).items(): mat(n, *a)
mat('glassy', '#dfeaf2', .05, alpha=.12, spec=.8)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2, p=(.32, .68)):
    """two-tone material: wood, concrete"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = p[0]; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = p[1]; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('ply', '#e2ba85', '#c99a62', (.3, 5, 5), .5); grain('plyv', '#e2ba85', '#c99a62', (5, 5, .3), .5); grain('conc', '#c9ccc9', '#b7bab7', (.9, .9, .9), .9, dist=.6); grain('conc2', '#dadcd9', '#c9ccc9', (1.1, 1.1, 1.1), .88, dist=.6); grain('earth', '#b2967a', '#94785d', (1.4, 1.4, 1.4), .95, dist=1.5)
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(FD + f'tex/{n}.png', **k)
    return _P[key]
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
UP = (pi / 2, 0, 0)
def cap_(p, q, r0, r1, n=6): return [(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, p[2] + (q[2] - p[2]) * i / n) + (r0 + (r1 - r0) * i / n,) * 3 for i in range(n + 1)]
def sculpt(blobs, parent, m, vox=.05, it=8, paint=None):
    """round shapes melted together. blobs: (x, y, z, rx, ry, rz[, turn x, y, z]); paint = [(material, test(x, y, z))]"""
    V, F = [], []; n, k = 14, 20
    for b in blobs:
        x, y, z, a, c, d = b[:6]; R = Euler(b[6:9] if len(b) > 6 else (0, 0, 0)).to_matrix(); o = len(V)
        for i in range(n + 1):
            for j in range(k): t, p = pi * i / n, 2 * pi * j / k; v = R @ Vector((a * math.sin(t) * math.cos(p), c * math.sin(t) * math.sin(p), -d * math.cos(t))); V.append((v.x + x, v.y + y, v.z + z))
        F += [(o + i * k + j, o + i * k + (j + 1) % k, o + (i + 1) * k + (j + 1) % k, o + (i + 1) * k + j) for i in range(n) for j in range(k)]
    t = mesh(V, F, m); r = t.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; s = t.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = it; bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t); me.materials.clear(); me.materials.append(_m(m)); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if paint:
        [me.materials.append(_m(q)) for q, _ in paint]
        for p in me.polygons:
            for i, (_, f) in enumerate(paint):
                if f(*p.center): p.material_index = i + 1
    return link(bpy.data.objects.new('sc', me), parent)
def _leafs(g, pts, s=.17, sd=3, ms=('leafa', 'leafb', 'leafc')):
    q = random.Random(sd); V, F, I = [], [], []
    for c, n in pts:
        n = Vector(n).normalized(); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector(c); up = n * s * .5; k = len(V); e = s * q.uniform(.75, 1.3); V += [tuple(c - t * e), tuple(c - b * e * .5 + up * .5), tuple(c + t * e + up), tuple(c + b * e * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.choice((0, 0, 1, 2)))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def ltr(t, size, x, y, z, m='ink', parent=None, ft=BIG, ext=.05, align='CENTER', bev=0, rot=UP, sp=1): o = text(t, size, x, y, z, m, parent, rot, ext, align, bev, 'BOTTOM_BASELINE', ft); o.data.space_character = sp; return o
# ---------- the grey card city
def _city(g, x0=-70, x1=70, sd=1, h=(9, 20), gap=.5, d=5, mid=0):
    q = random.Random(sd); x = x0; W = []
    while x < x1:
        w = q.uniform(3.4, 6.5); H = q.uniform(*h) + mid * math.exp(-(x / 20) ** 2); y = q.uniform(-2, 3); m = q.choice(('c1', 'c2', 'c3')); box(w, d, H, x + w / 2, y, 0, m, .08, g); k = q.choice((0, 0, 1, 2, 3)); fy = y - d / 2 - .03; st = q.choice((0, 1, 2, 3))
        if st == 1: box(w * .66, d * .66, H * .1, x + w / 2, y, H, m, .06, g); cyl(.07, H * .14, x + w * .62, y, H * 1.1, 'c2', g, seg=8)
        if st == 2: [box(w * .18, d * .3, .7, x + w * a, y - .6, H, 'c2', .04, g) for a in (.3, .68)]
        if st == 3: mesh([(x + a, y + b, H + c) for a, b, c in ((0, -d / 2, 0), (w, -d / 2, 0), (w, d / 2, 0), (0, d / 2, 0), (w, -d / 2, 2.2), (w, d / 2, 2.2))], [(0, 1, 4), (2, 3, 5), (0, 4, 5, 3), (1, 2, 5, 4)], m, g)
        R = lambda a, b, c, e: W.append([(x + a, fy, c), (x + b, fy, c), (x + b, fy, e), (x + a, fy, e)])
        n = max(2, int(w / .95)); s = (w - .5) / n
        if k == 0: [R(.25 + s * i + s * .2, .25 + s * (i + 1) - s * .2, z, z + .62) for i in range(n) for z in np.arange(.8, H - .8, 1.1)]
        if k == 1: [R(.3, w - .3, z, z + .5) for z in np.arange(.8, H - .7, 1.05)]
        if k == 2: [R(.3 + s * i + s * .28, .3 + s * (i + 1) - s * .28, .8, H - .6) for i in range(n)]
        if k == 3: [R(a, a + w * .36, z, z + .62) for a in (w * .1, w * .54) for z in np.arange(.8, H - .8, 1.15)]
        x += w + q.uniform(.1, gap)
    quads(W, 'cw', g)
def hills(y=78, h=26, m='hill2', sd=2, x0=-150, x1=150, parent=None):
    q = random.Random(sd); P = [(x0, -4)] + [(x1, -4)]; X = np.linspace(x1, x0, 60); a, b, c = q.uniform(0, 6), q.uniform(0, 6), q.uniform(0, 6); P += [(x, h * (.62 + .22 * math.sin(x * .045 + a) + .12 * math.sin(x * .11 + b) + .04 * math.sin(x * .27 + c))) for x in X]; return poly(P, .6, m, 0, y, 0, parent, UP, 0)
def daylight(tgt=(0, 2, 4), power=1, top=60, az=-1):
    """clear morning: warm sun from the front left, cool sky"""
    sky(((0, '#f3f1ea'), (.2, '#e1e9ec'), (.55, '#bcd2de'), (1, '#93b3c6')), 112, top, .95); light('SUN', (az * 11, -15, 17), tgt, 3.5 * power, .06, '#ffe9cf'); light('AREA', (22, -16, 14), tgt, 1700 * power, 10, '#dfeaff')
def paving(g, x0, x1, y0, y1, s=2.6, z=0, sd=1, ms=('slab1', 'slab1', 'slab2', 'slab3')):
    q = random.Random(sd); ix, iy = int(round((x1 - x0) / s)), int(round((y1 - y0) / s)); [box(s - .06, s - .06, .3, x0 + s * (i + .5), y0 + s * (j + .5), z - .3 + q.uniform(-.012, .012), q.choice(ms), .03, g) for i in range(ix) for j in range(iy)]; box(x1 - x0, y1 - y0, .2, (x0 + x1) / 2, (y0 + y1) / 2, z - .42, 'joint', 0, g)
# ---------- pottery, like the picture on the site: dark, light and strong blue
def _bowl(g, gl='cobg', r=1.0, h=.62, foot=True):
    lathe(C([(0, .03), (r * .36, 0), (r * .38, .1), (r * .42, .14), (r * .7, h * .42), (r * .93, h * .78), (r, h), (r * .95, h + .01), (r * .9, h * .8), (r * .62, h * .46), (0, h * .28)], 5), 0, 0, 0, gl, g, 48)
def _plate(g, a='whg', b='cobg', r=1.5):
    """plate standing on its edge, face to -Y, centre at the origin"""
    q = grp(0, 0, 0, g, UP); lathe(C([(0, 0), (r * .55, 0), (r * .8, .12), (r, .2), (r * .985, .26), (r * .78, .19), (r * .55, .08), (0, .08)], 4), 0, 0, 0, a, q, 64); torus(r * .965, r * .055, 0, 0, .225, b, q, k=8, seg=72); torus(r * .56, r * .018, 0, 0, .1, b, q, k=6, seg=64)
def _vase(g, gl='cobg', k=1.0): lathe(C([(0, .03), (.42, 0), (.5, .1), (.78, .6), (.8, 1.05), (.55, 1.6), (.26, 1.95), (.25, 2.25 * k), (.36, 2.45 * k), (.3, 2.45 * k), (.2, 2.1), (0, 2.0)], 5), 0, 0, 0, gl, g, 40)
def _cup(g, gl='coblg'): lathe(C([(0, .03), (.42, 0), (.5, .08), (.54, .9), (.5, .92), (.46, .85), (.44, .15), (0, .12)], 4), 0, 0, 0, gl, g, 32); rods([dense([(.5, 0, .72), (.82, 0, .74), (.86, 0, .4), (.5, 0, .25)], .06)], .07, gl, 8, parent=g)
for n, m in (('cob', 'cobg'), ('li', 'coblg'), ('nv', 'navyg'), ('wh', 'whg')): proto('bowl_' + n, _bowl, m); proto('vase_' + n, _vase, m); proto('cup_' + n, _cup, m)
proto('plate', _plate); proto('plate2', _plate, 'coblg', 'whg'); proto('plate3', _plate, 'cobg', 'pale')
# ---------- the studio: opened today. Front at y = 0, 9.4 wide, about 11 high, door on the right
def _shop(g):
    W = 9.4; box(.5, 5, 10.9, -W / 2 + .25, 2.53, 0, 'plaster', .05, g); box(.5, 5, 10.9, W / 2 - .25, 2.53, 0, 'plaster', .05, g); box(W, .3, 11, 0, 4.9, 0, 'plaster', 0, g)   # sides, back
    box(.9, .5, 5.5, 1.35, .25, 0, 'plaster', .04, g); box(5.2, .55, 1.25, -1.6, .28, 0, 'cob', .04, g); box(W - .06, .5, 1.75, 0, .27, 5.4, 'plaster', .04, g)
    for i in range(4): box(1.08, .06, .8, -3.52 + i * 1.29, -.02, .22, 'cobl', .03, g)
    box(5.4, .75, .16, -1.6, .2, 1.22, 'pure', .04, g); [box(.12, .2, 4.0, x, .15, 1.38, 'cob', .02, g) for x in (-4.1, -2.4, -.75, .84)]; box(5, .2, .14, -1.6, .15, 4.55, 'cob', .02, g); box(5, .2, .14, -1.6, .15, 5.26, 'cob', .02, g)
    # room behind the window
    box(8.6, .1, 5.3, 0, 3.6, .1, 'inwall', 0, g); box(8.6, 3.6, .12, 0, 1.9, 0, 'infloor', 0, g); box(8.6, 3.6, .12, 0, 1.9, 5.4, 'inwall', 0, g)
    for z in (2.15, 3.6): box(4.9, .8, .12, -1.6, 3.1, z, 'ply', .02, g)
    for i, (n, x, z) in enumerate((('bowl_cob', -3.4, 2.27), ('vase_wh', -2.0, 2.27), ('bowl_li', -.7, 2.27), ('bowl_nv', .3, 2.27), ('cup_cob', -3.5, 3.72), ('cup_li', -2.5, 3.72), ('cup_nv', -1.6, 3.72), ('bowl_wh', -.2, 3.72))): put(n, x, 3.05, z, 0, .62, g)
    box(4.9, 1.0, .14, -1.6, .95, 1.55, 'ply', .03, g)   # window display
    put('bowl_nv', -3.3, .9, 1.69, 0, .78, g); put('bowl_li', -3.3, .9, 2.02, 0, .7, g); put('vase_cob', -2.0, 1.0, 1.69, 0, .75, g); put('plate', -.7, .95, 2.55, 0, .56, g); put('bowl_wh', .35, .85, 1.69, 0, .52, g)
    # door
    box(.18, .3, 5.2, 1.9, .2, .15, 'cob', .03, g); box(.18, .3, 5.2, 4.1, .2, .15, 'cob', .03, g); box(2.4, .3, .2, 3.0, .2, 5.2, 'cob', .03, g); box(2.8, 1.0, .16, 3.0, -.3, 0, 'conc2', .05, g)
    # sign band and awning
    box(W + .15, .24, 1.5, 0, -.12, 6.0, 'cob', .05, g); ltr('Ninefold Clay', 1.28, 0, -.27, 6.42, 'pure', g, S6, .06, bev=.012); box(W + .35, .5, .2, 0, -.1, 7.5, 'pure', .06, g)
    n = 9; a = W / n; y1 = -1.75
    for i in range(n):
        m = 'cob' if i % 2 == 0 else 'pure'; x = -W / 2 + a * (i + .5); mesh([(x - a / 2, -.24, 6.0), (x + a / 2, -.24, 6.0), (x + a / 2, y1, 5.25), (x - a / 2, y1, 5.25), (x - a / 2, -.24, 5.9), (x + a / 2, -.24, 5.9), (x + a / 2, y1, 5.15), (x - a / 2, y1, 5.15)], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 4, 7, 3), (2, 6, 5, 1)], m, g)
        P = [(-a / 2, .02), (-a / 2, -.28)] + [(a / 2 * -math.cos(t), -.28 - a * .26 * math.sin(t)) for t in np.linspace(.15, pi - .15, 9)] + [(a / 2, -.28), (a / 2, .02)]; poly(P, .07, m, x, y1 + .02, 5.25, g, UP, .01)
    [rods([[(s * (W / 2 - .1), -.2, 4.4), (s * (W / 2 - .1), y1 + .05, 5.15)]], .05, 'galv', 6, parent=g) for s in (-1, 1)]
    # upper floor
    box(W - .06, .5, 3.6, 0, .27, 7.1, 'plaster', .04, g); box(W + .4, 5.4, .45, 0, 2.5, 10.7, 'pure', .1, g); box(W - .3, 4.6, .3, 0, 2.6, 11.1, 'c2', .05, g)
    for x in (-2.35, 2.35):
        box(2.3, .16, 2.3, x, -.02, 8.05, 'pure', .04, g); [box(.86, .1, 1.9, x + s * .5, -.08, 8.25, 'warm', .02, g) for s in (-1, 1)]; [box(.86, .06, .07, x + s * .5, -.15, 9.15, 'pure', 0, g) for s in (-1, 1)]; box(2.6, .45, .14, x, -.18, 7.95, 'pure', .04, g)
        q = random.Random(int(x * 10)); box(2.2, .5, .42, x, -.36, 8.08, 'cob', .05, g); _leafs(g, [((x + q.uniform(-1.05, 1.05), -.36 + q.uniform(-.25, .2), 8.5 + q.uniform(-.02, .38)), (q.uniform(-.6, .6), q.uniform(-1, .1), 1)) for _ in range(110)], .15, 4); [ball(.12, x - .95 + i * .27, -.45 + .1 * math.sin(i * 2), 8.82 + .1 * math.sin(i * 5), 'pure' if i % 2 else 'cobl', g, seg=8) for i in range(8)]
    box(1.5, 1.2, 1.1, 2.6, 2.4, 11.4, 'galv', .06, g); [box(1.3, .04, .08, 2.6, 1.78, 11.55 + i * .2, 'galv2', 0, g) for i in range(4)]; cyl(.16, .5, -2.8, 2.2, 11.4, 'galv', g, seg=14); lathe([(.3, 0), (.34, .1), (0, .4)], -2.8, 2.2, 11.9, 'galv', g, 14)
def _door(g):
    """glazed door, hinge at x = 0, leaf to +X"""
    [box(.26, .16, 4.9, x, 0, 0, 'cob', .03, g) for x in (.13, 1.87)]; [box(2, .16, h, 1, 0, z, 'cob', .03, g) for z, h in ((0, .9), (2.35, .16), (4.6, .3))]; box(.07, .3, 1.0, 1.72, -.16, 2.0, 'galv', .03, g); box(1.25, .05, .83, 1.0, -.12, 3.1, 'pure', .02, g); pic(1.2, .8, tex('open', rough=.5), 1.0, -.148, 3.515, g, UP); rods([[(.55, -.12, 3.93), (1.0, -.1, 4.35), (1.45, -.12, 3.93)]], .02, 'rope', 5, parent=g)
def _balloon(g, m): lathe(C([(0, 0), (.1, .03), (.36, .4), (.62, .95), (.66, 1.4), (.42, 1.82), (0, 1.95)], 6), 0, 0, 0, m, g, 32); cyl(.1, .1, 0, 0, -.08, m, g, .04, 12)
for k, m in (('cob', 'cobg'), ('li', 'coblg'), ('wh', 'whg')): proto('ball_' + k, _balloon, m)
mat('yelg', '#ffbe0a', .16, coat=.7); proto('ball_y', _balloon, 'yelg')
def _bay(g, pot='cob', r=.95, h=2.6):
    """clipped tree in a square planter"""
    box(1.5, 1.5, 1.4, 0, 0, 0, pot, .08, g); box(1.66, 1.66, .2, 0, 0, 1.3, pot, .05, g); cyl(.1, h, 0, 0, 1.3, 'woodh', g, seg=10); q = random.Random(4); ball(r * .9, 0, 0, 1.3 + h, 'leafc', g, seg=16); P = []
    for i in range(520): z = q.uniform(-1, 1); a = q.uniform(0, 6.283); k = math.sqrt(1 - z * z); n = (k * math.cos(a), k * math.sin(a), z); P.append(((n[0] * r * q.uniform(.93, 1.07), n[1] * r * q.uniform(.93, 1.07), 1.3 + h + n[2] * r), n))
    _leafs(g, P, .19, 5)
def _carton(g, w=2.0, d=1.6, h=1.5, lab=True, open_=False):
    if open_:
        [box(w, .06, h, 0, s * d / 2, 0, 'kraft', .01, g) for s in (-1, 1)]; [box(.06, d, h, s * w / 2, 0, 0, 'kraft', .01, g) for s in (-1, 1)]; box(w, d, .06, 0, 0, 0, 'kraft2', 0, g)
        [box(w * .98, .05, d * .46, 0, s * (d / 2 + .17), h - .06, 'kraft', .01, g, (s * -.9, 0, 0)) for s in (1,)]; box(w * .98, .05, d * .46, 0, -d / 2, h - .02, 'kraft', .01, g, (2.3, 0, 0)); [box(.05, d * .96, w * .4, s * w / 2, 0, h - .04, 'kraft', .01, g, (0, s * 1.0, 0)) for s in (-1, 1)]
        q = random.Random(3); [ball(.24, q.uniform(-w * .38, w * .38), q.uniform(-d * .36, d * .36), h - .32, 'card', g, seg=8) for _ in range(26)]
    else: box(w, d, h, 0, 0, 0, 'kraft', .05, g); box(w * .14, d + .02, .02, 0, 0, h - .006, 'tape', 0, g); box(w * .14, .02, h * .3, 0, -d / 2 - .004, h * .7, 'tape', 0, g)
    if lab: pic(w * .5, w * .3, tex('label', rough=.7), -w * .14, -d / 2 - (.034 if open_ else .012), h * .38, g, UP)
def _bike(g, m='cob'):
    """bicycle seen from the side, front to +X, with a crate"""
    R = 1.3; A, B = (-2.0, 0, R), (2.1, 0, R)
    for x, y, z in (A, B):
        torus(R, .09, x, y, z, 'rubber', g, UP, 48, 10); torus(R - .1, .05, x, y, z, 'chrome', g, UP, 48, 8); cyl(.12, .3, x, .15, z, 'galv', g, rot=UP, seg=14); rods([[(x, 0, z), (x + (R - .1) * math.cos(a), 0, z + (R - .1) * math.sin(a))] for a in np.linspace(0, 2 * pi, 15)[:-1]], .016, 'chrome', 4, parent=g); a = np.linspace(.18 * pi, .95 * pi, 22) if x < 0 else np.linspace(.1 * pi, .8 * pi, 22); rods([np.stack([x + (R + .15) * np.cos(a), 0 * a, z + (R + .15) * np.sin(a)], 1)], .06, m, 8, parent=g)
    BB, HE = (-.2, 0, 1.15), (1.5, 0, 3.35); rods([[BB, (-.8, 0, 3.3)], [BB, HE], [(-.68, 0, 2.85), (1.42, 0, 3.05)], [A, BB], [A, (-.68, 0, 2.9)], [B, (1.7, 0, 2.8), HE, (1.44, 0, 3.75)]], .09, m, 10, parent=g); rods([dense([(1.0, -.8, 3.7), (1.25, -.5, 3.88), (1.46, 0, 3.74), (1.25, .5, 3.88), (1.0, .8, 3.7)], .08)], .05, 'chrome', 8, parent=g); [cyl(.08, .42, .6, y, 3.68, 'woodh', g, rot=(0, pi / 2, 0), seg=12) for y in (-.8, .8)]
    ball(.4, -.88, 0, 3.42, 'woodh', g, (1.25, .62, .34), 18); cyl(.36, .06, -.2, -.1, 1.15, 'chrome', g, rot=UP, seg=22); rods([[(-.2, -.14, 1.15), (.15, -.18, .62)], [(-.2, .1, 1.15), (-.55, .14, 1.68)]], .045, 'chrome', 6, parent=g); box(.36, .28, .09, .17, -.28, .56, 'rubber', .03, g); rods([[(-.2, .1, 1.1), (.05, .75, .02)]], .045, 'galv', 6, parent=g)
    box(1.3, 1.0, .08, 2.2, 0, 2.95, 'plyv', .02, g); [box(1.3, .07, .26, 2.2, s * .5, 3.03 + i * .32, 'ply', .02, g) for s in (-1, 1) for i in (0, 1)]; [box(.07, 1.0, .26, 2.2 + s * .65, 0, 3.03 + i * .32, 'ply', .02, g) for s in (-1, 1) for i in (0, 1)]
# ---------- building site
def ibeam(g, L, x, y, z, m='ink', w=.5, vert=False):
    q = grp(x, y, z, g, (0, 0, 0) if vert else (0, pi / 2, 0)); [box(w * .22, w, L, s * w * .39, 0, 0, m, .02, q) for s in (-1, 1)]; box(w * .7, w * .2, L, 0, 0, 0, m, 0, q)
FW, FH, FZ = 12.4, 10.6, 1.0   # opening of the big frame: width, height (with the browser bar), bottom edge
def _frame(g):
    """steel frame in the shape of a browser window, opening from x -6.2 to 6.2; front at y = 0"""
    a, z1 = FW / 2, FZ + FH; [ibeam(g, z1 + .5, s * (a + .28), .3, 0, 'ink', .56, True) for s in (-1, 1)]; box(FW + 1.12, .56, .5, 0, .3, z1, 'ink', .05, g); box(FW, .56, .42, 0, .3, FZ - .42, 'ink', .05, g)
    box(FW, .5, 1.0, 0, .3, z1 - 1.0, 'inkm', .04, g); [cyl(.2, .1, -a + .55 + i * .6, .06, z1 - .5, 'c2', g, rot=UP, seg=28, bev=.03) for i in range(3)]; q = grp(1.0, .06, z1 - .5, g, UP); rrect(9.6, .66, .3, .08, 'pure', 0, 0, 0, q, bev=.02)
    for s in (-1, 1):   # feet, bolts, back stays
        box(1.7, 1.7, .5, s * (a + .28), .3, 0, 'conc2', .06, g); box(1.0, 1.0, .1, s * (a + .28), .3, .5, 'galv2', .02, g); [cyl(.09, .14, s * (a + .28) + u * .36, .3 + v * .36, .6, 'chrome', g, seg=6, bev=0) for u in (-1, 1) for v in (-1, 1)]; [cyl(.08, .1, s * (a + .28) + u * .13, 0, z1 + .25 + v * .13, 'galv', g, rot=UP, seg=6, bev=0) for u in (-1, 1) for v in (-1, 1)]
        rods([[(s * (a + .28), .5, 8.6), (s * (a + .28), 5.2, .3)]], .16, 'inkm', 8, parent=g); box(1.2, 1.4, .6, s * (a + .28), 5.2, 0, 'conc2', .06, g)
def _scaf(g, bays=4, lv=(3.3, 6.6, 9.9), w=3.1, d=1.7, h=12.6, boards_=(1, 1, 1), lad=0):
    """tube scaffolding, front at y = 0"""
    X = [i * w - bays * w / 2 for i in range(bays + 1)]; P = [[(x, y, .1), (x, y, h)] for x in X for y in (0, d)]; e = .35
    for z in lv: P += [[(X[0] - e, y, z), (X[-1] + e, y, z)] for y in (0, d)] + [[(x, -e, z - .14), (x, d + e, z - .14)] for x in X] + [[(X[0] - e, 0, z + 1.5), (X[-1] + e, 0, z + 1.5)]]
    P += [[(X[i], d + .1, .3), (X[i + 1], d + .1, lv[0])] for i in range(0, bays, 2)] + [[(X[i + 1], d + .1, lv[0]), (X[i], d + .1, lv[1])] for i in range(0, bays, 2)]; rods(P, .085, 'galv', 8, parent=g); [box(.55, .55, .07, x, y, 0, 'galv2', .01, g) for x in X for y in (0, d)]
    V = [(x, y, z) for x in X for y in (0, d) for z in lv]; [box(.26, .26, .24, x, y, z - .16, 'galv2', .03, g) for x, y, z in V]
    for z, b in zip(lv, boards_):
        if b: [box(w - .08, d / 3 - .05, .12, X[i] + w / 2, d * (j + .5) / 3, z + .06, 'ply', .02, g) for i in range(bays) for j in range(3)]
    if lad is not None: x = X[lad] + .6; [rods([[(x + s, -.35, 0), (x + s, .15, lv[0] + 1.2)]], .07, 'ply', 6, parent=g) for s in (0, .85)]; rods([[(x, -.35 + .5 * k / 9 * .95, .45 + k * .48), (x + .85, -.35 + .5 * k / 9 * .95, .45 + k * .48)] for k in range(9)], .045, 'ply', 6, parent=g)
def _ladder(g, h=8.5, w=1.0): [box(.14, .3, h, s * w / 2, 0, 0, 'galv', .03, g) for s in (-1, 1)]; [cyl(.07, w, -w / 2, 0, .5 + i * .62, 'galv', g, rot=(0, pi / 2, 0), seg=10, bev=0) for i in range(int((h - .5) / .62))]; [box(.2, .36, .14, s * w / 2, 0, 0, 'rubber', .02, g) for s in (-1, 1)]
def _cone(g, h=1.9):
    box(1.3, 1.3, .13, 0, 0, 0, 'inkm', .05, g); f = lambda z: .5 - .38 * z; lathe(C([(.52, .13), (.47, .2), (.12, 1.0 * h), (.07, 1.03 * h), (0, 1.03 * h)], 2), 0, 0, 0, 'd2', g, 36)
    for a, b in ((.36, .56), (.7, .82)): r = lambda t: .47 - (.47 - .12) * (t * h - .2) / (h - .2) + .012; lathe([(r(a), a * h), (r(b), b * h)], 0, 0, 0, 'pure', g, 36)
def _bucket(g, m='d3', k=1.0, brush=True):
    lathe([(.52, 0), (.56, .04), (.68, 1.05), (.72, 1.08), (.72, 1.14), (.66, 1.14), (.63, .9), (0, .9)], 0, 0, 0, 'galv', g, 36); cyl(.635, .03, 0, 0, .9, m, g, seg=36, bev=0); surf([[((.6 + .115 * z / 1.0 + .012) * math.cos(a), (.6 + .115 * z / 1.0 + .012) * math.sin(a) , z) for z in (1.06, 1.06 - .16 - .28 * abs(math.sin(a * 2.3 + 1)) ** 3)] for a in np.linspace(-2.6, -.5, 40)], m, g, .02)
    a = np.linspace(0, pi, 20); rods([np.stack([.72 * np.cos(a), -.55 * np.sin(a) * .8, 1.05 - .3 * np.sin(a)], 1)], .025, 'galv2', 6, parent=g)
    if brush: q = grp(.45, .1, 1.1, g, (0, .95, .4)); box(.5, .16, .42, 0, 0, -.42, 'galv', .02, q); box(.48, .14, .5, 0, 0, -.9, m, .04, q); lathe(C([(.1, 0), (.12, .3), (.08, .7), (.13, 1.2), (0, 1.3)], 4), 0, 0, 0, 'woodh', q, 14)
def _brush(g, m='d3'): box(.62, .18, .5, 0, 0, 0, 'galv', .02, g); box(.6, .15, .62, 0, 0, -.6, m, .05, g); lathe(C([(.11, 0), (.14, .3), (.09, .9), (.16, 1.5), (0, 1.62)], 4), 0, 0, .5, 'woodh', g, 14)
def _tin(g, m='d1'): cyl(.62, 1.05, 0, 0, 0, 'galv', g, seg=36, bev=.03); torus(.62, .035, 0, 0, 1.03, 'galv', g, k=6, seg=36); cyl(.6, .02, 0, 0, 1.05, m, g, seg=36, bev=0); cyl(.63, .55, 0, 0, .25, m, g, seg=36, bev=0)
def _bricks(g, nx=3, ny=2, nz=4):
    for i in range(3): box(3.3, .3, .1, 0, -.75 + i * .75, .3, 'ply', .01, g); [box(.3, 1.8, .22, x, 0, .08, 'plyv', .01, g) for x in (-1.4, 0, 1.4)]; [box(3.3, .25, .08, 0, y, 0, 'ply', .01, g) for y in (-.75, 0, .75)]
    q = random.Random(2); [box(1.02, .84, .4, -1.06 + i * 1.06 + q.uniform(-.02, .02) + (.0 if k % 2 else .02), -.44 + j * .88, .42 + k * .42, q.choice(('brick', 'brick', 'brick2', 'brick3')), .03, g, q.uniform(-.02, .02)) for i in range(nx) for j in range(ny) for k in range(nz) if not (k == nz - 1 and i == 2)]
def _sacks(g, n=3):
    for i in range(n): sculpt([(0, 0, .28, .95, .6, .26), (-.62, 0, .27, .42, .56, .23), (.62, 0, .27, .42, .56, .23)], grp((.06, -.08, .05)[i % 3], 0, i * .46, g, (0, 0, (.05, -.08, .1)[i % 3])), 'sack', .05, 6)
def _mixer(g, m='d3'):
    """cement mixer, drum open to the front left"""
    rods([[(-1.1, -.9, .1), (-1.1, 0, 2.2)], [(-1.1, .9, .1), (-1.1, 0, 2.2)], [(1.1, -.9, .1), (1.1, 0, 2.2)], [(1.1, .9, .1), (1.1, 0, 2.2)], [(-1.1, -.9, .1), (1.1, -.9, .1)], [(-1.1, 0, 2.2), (1.1, 0, 2.2)]], .1, 'inkm', 8, parent=g); torus(.62, .16, -1.25, .75, .75, 'rubber', g, (0, pi / 2, 0), 32, 10); torus(.62, .16, 1.25, .75, .75, 'rubber', g, (0, pi / 2, 0), 32, 10); [cyl(.5, .1, x, .75, .75, 'galv', g, rot=(0, pi / 2, 0), seg=24) for x in (-1.3, 1.2)]
    q = grp(0, 0, 2.55, g, (.85, 0, .35)); lathe(C([(0, -1.3), (.75, -1.3), (1.15, -1.0), (1.28, -.2), (1.28, .1), (1.05, .8), (.72, 1.35), (.66, 1.35), (.95, .75), (1.1, 0), (0, -.6)], 4), 0, 0, 0, m, q, 40); torus(1.29, .09, 0, 0, -.08, 'inkm', q, k=8, seg=48); torus(.7, .06, 0, 0, 1.36, 'galv', q, k=8, seg=36); box(.9, .8, 1.0, 1.65, 0, 1.75, m, .1, g); torus(.5, .05, -1.75, 0, 2.2, 'galv', g, (0, pi / 2, 0), 28, 8); rods([[(-1.75, 0, 2.2), (-1.0, 0, 2.2)], [(-1.75, 0, 1.72), (-1.75, 0, 2.68)], [(-1.75, -.48, 2.2), (-1.75, .48, 2.2)]], .04, 'galv', 6, parent=g)
def _barrow(g, m='d5'):
    """wheelbarrow, wheel to -X"""
    V = [(-1.3, -.6, 1.0), (.7, -.6, .85), (.7, .6, .85), (-1.3, .6, 1.0), (-1.75, -.9, 1.85), (1.15, -.9, 1.75), (1.15, .9, 1.75), (-1.75, .9, 1.85)]; o = mesh(V, [(0, 3, 2, 1), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, g); d = o.modifiers.new('s', 'SOLIDIFY'); d.thickness = .08; rods([V[4:]], .05, m, 6, True, g); torus(.5, .16, -1.95, 0, .66, 'rubber', g, UP, 32, 10); cyl(.36, .12, -1.95, .06, .66, 'galv', g, rot=UP, seg=22); rods([[(-1.95, s * .28, .66), (-.8, s * .5, .92), (1.0, s * .72, .95), (2.7, s * .85, 1.35)] for s in (-1, 1)] + [[(.3, s * .62, .9), (.75, s * .66, .08), (1.0, s * .68, .95)] for s in (-1, 1)] + [[(-1.95, -.3, .66), (-1.95, .3, .66)]], .07, 'inkm', 8, parent=g); [rods([[(2.4, s * .83, 1.26), (3.0, s * .87, 1.44)]], .1, 'rubber', 8, parent=g) for s in (-1, 1)]
    q = random.Random(5); surf([[(-1.6 + 2.6 * i / 14, -.8 + 1.6 * j / 10, 1.55 + .62 * math.sin(pi * i / 14) * math.sin(pi * j / 10) + q.uniform(-.03, .03)) for j in range(11)] for i in range(15)], 'sand', g)
def _shovel(g): cyl(.075, 3.4, 0, 0, 1.0, 'woodh', g, seg=12); rods([dense([(-.32, 0, 4.7), (0, 0, 4.35), (.32, 0, 4.7)], .06), [(-.34, 0, 4.7), (.34, 0, 4.7)]], .06, 'd2', 8, parent=g); surf([[(u * .42 * (1 if v < .6 else 1 - (v - .6) * 1.6), .14 * u * u - .05, 1.15 - v * 1.25) for u in (-1, -.5, 0, .5, 1)] for v in (0, .2, .4, .6, .8, 1)], 'galv', g, .05)
def _barrier(g, w=4.6):
    """striped site barrier"""
    n = 6; s = w / n
    for z in (1.05, 1.9):
        box(w, .16, .62, 0, 0, z, 'pure', .04, g)
        for i in range(n): x = -w / 2 + s * i; poly([(x + .06, .02), (x + s * .5, .02), (x + s * .5 + .3, .6), (x + .36, .6)] if i < n - 1 or True else [], .02, 'd2', 0, -.082, z, g, UP, 0)
    [box(.18, .22, 2.75, s_ * (w / 2 - .5), .16, .1, 'inkm', .03, g) for s_ in (-1, 1)]; [box(.4, 1.5, .16, s_ * (w / 2 - .5), .1, 0, 'inkm', .04, g) for s_ in (-1, 1)]
def _hat(g, m='d3'): lathe(C([(0, .92), (.35, .9), (.68, .68), (.85, .3), (.88, .06), (.86, 0)], 5), 0, 0, 0, m, g, 40); o = cyl(.98, .06, 0, -.08, 0, m, g, seg=40, bev=.02); o.scale = (1, 1.14, 1); [ball(.5, x, 0, .42, m, g, (.12, 1.35, 1.1), 20) for x in (-.24, 0, .24)]
def _worklight(g, h=4.2):
    """lamp on a tripod, shines to -Y"""
    rods([[(0, 0, h * .62), (.95 * math.cos(a), .95 * math.sin(a), 0)] for a in (-pi / 2, pi / 6, 5 * pi / 6)] + [[(0, 0, h * .5), (0, 0, h)]], .06, 'inkm', 8, parent=g); q = grp(0, 0, h, g, (.18, 0, 0)); box(1.7, .4, 1.15, 0, 0, 0, 'd3', .1, q); box(1.45, .06, .9, 0, -.2, .125, 'bulbw', .03, q); [box(.05, .1, .95, x, -.26, .1, 'inkm', 0, q) for x in (-.4, 0, .4)]; box(1.5, .1, .05, 0, -.26, .55, 'inkm', 0, q)
def _spool(g): cyl(1.0, .14, 0, 0, 0, 'ply', g, seg=36); cyl(1.0, .14, 0, 0, 1.2, 'ply', g, seg=36); [torus(.72, .09, 0, 0, .24 + i * .175, 'd1', g, k=8, seg=36) for i in range(6)]; cyl(.6, 1.1, 0, 0, .12, 'ply', g, seg=24); cyl(.18, .02, 0, 0, 1.34, 'inkm', g, seg=16, bev=0)
def _roll(g, L=5, r=.22, m='card'): cyl(r, L, -L / 2, 0, r, m, g, rot=(0, pi / 2, 0), seg=22, bev=.01); [torus(r * .6, .02, s * L / 2, 0, r, 'c2', g, (0, pi / 2, 0), 20, 6) for s in (-1, 1)]; torus(r + .01, .03, -.6, 0, r, 'd2', g, (0, pi / 2, 0), 22, 6)
# ---------- tower crane: mast foot at the origin, top part turns; jib to -X, back jib to +X
def lattice(g, P, Q, w, n, m='d3', r=.075, tri=False):
    """square lattice between two points along X or Z"""
    P, Q = np.array(P, float), np.array(Q, float); ax = np.argmax(np.abs(Q - P)); A = np.array([(0, 1, 0), (1, 0, 0), (1, 0, 0)][ax], float) * w / 2; B = np.array([(0, 0, 1), (0, 0, 1), (0, 1, 0)][ax], float) * w / 2
    K = [A - B, -A - B, B * (1 if tri else 1)] if tri else [A + B, A - B, -A - B, -A + B]; R = [[P + k, Q + k] for k in K]; pt = lambda k, i: P + (Q - P) * i / n + K[k % len(K)]
    for i in range(n):
        for k in range(len(K)): R += [[pt(k, i), pt(k + 1, i)], [pt(k, i), pt(k + 1, i + 1)] if i % 2 else [pt(k + 1, i), pt(k, i + 1)]]
    rods(R[:len(K)], r * 1.5, m, 6, parent=g); rods(R[len(K):], r * .8, m, 5, parent=g)
def _mast(g, h=20, w=1.5): lattice(g, (0, 0, .6), (0, 0, h), w, int(h / 1.35)); box(3.4, 3.4, .7, 0, 0, 0, 'conc2', .08, g); [box(.4, .4, .3, a * w / 2, b * w / 2, .65, 'galv2', .03, g) for a in (-1, 1) for b in (-1, 1)]
def _jib(g, L=24, B=7, w=1.3):
    """turning part; z = 0 is the top of the mast"""
    cyl(1.0, .4, 0, 0, 0, 'galv2', g, seg=28); box(1.9, 1.9, .3, 0, 0, .4, 'd3', .06, g); lattice(g, (0, 0, .7), (0, 0, 4.6), 1.2, 3); lattice(g, (-1, 0, 1.6), (-L, 0, 1.6), w, int(L / 1.4), tri=True); lattice(g, (1, 0, 1.5), (B, 0, 1.5), w, int(B / 1.4)); [box(.75, 1.7, 1.7, B - .5 - i * .85, 0, .3, 'conc2', .05, g) for i in range(3)]; box(2.6, .9, .1, 4, 0, .9, 'galv2', 0, g)
    rods([[(0, 0, 4.7), (-L * .82, 0, 2.2)], [(0, 0, 4.7), (-L * .42, 0, 2.2)], [(0, 0, 4.7), (B - 1, 0, 2.1)]], .05, 'inkm', 6, parent=g); box(1.4, 1.3, 1.7, -.4, -1.35, .7, 'pure', .1, g); box(1.2, .06, .9, -.4, -2.0, 1.25, 'pane', .02, g); box(.06, 1.0, .9, -1.11, -1.35, 1.25, 'pane', .02, g); box(1.5, 1.4, .12, -.4, -1.35, 2.4, 'd3', .04, g)
def _hook(g):
    """trolley hook block, top at z = 0"""
    box(.7, .36, .7, 0, 0, -.7, 'd3', .06, g); [box(.12, .38, .74, x, 0, -.72, 'inkm', 0, g) for x in (-.16, .16)]; a = np.linspace(.5 * pi, 2.15 * pi, 24); rods([np.concatenate([[[0, 0, -.7]], np.stack([-.26 * np.cos(a), 0 * a, -1.2 + .26 * np.sin(a)], 1)])], .075, 'galv2', 8, parent=g)
# ---------- pigeon, looks to -X, feet at z = 0
def _pigb(g):
    sculpt([(0, 0, .62, .52, .30, .30, 0, -.35, 0), (-.28, 0, .78, .30, .25, .28), (-.42, 0, 1.02, .16, .15, .26), (.5, 0, .44, .30, .2, .12, 0, .1, 0)], g, 'pig', .035, 6, [('pign', lambda x, y, z: x < -.22 and .84 < z < 1.02), ('pigp', lambda x, y, z: x < -.2 and .74 < z <= .84), ('pigd', lambda x, y, z: x > .68)])
    for s in (-1, 1): rods([[(-.05, s * .11, .4), (-.05, s * .12, .04), (-.24, s * .12, .025)], [(-.05, s * .12, .04), (-.2, s * .2, .025)], [(-.05, s * .12, .04), (.1, s * .12, .025)]], .026, 'd2', 6, parent=g)
def _pigh(g):
    ball(.175, 0, 0, .06, 'pig', g, (1.08, .92, 1), 20); lathe([(.055, 0), (.04, .14), (0, .22)], -.15, 0, .03, 'beak', g, 12, (0, -pi / 2 - .15, 0)); ball(.04, -.17, 0, .085, 'card', g, (1, 1.2, .8), 8)
    for s in (-1, 1): ball(.045, -.06, s * .148, .09, 'eyeo', g, (1, .5, 1), 12); ball(.024, -.065, s * .166, .09, 'ink', g, (1, .5, 1), 8)
def _pigw(g, s=1):
    """wing, root at the origin, folded back along +X"""
    q = [(-.18, .05), (-.05, .17), (.25, .16), (.62, .02), (.84, -.16), (.5, -.17), (.05, -.16), (-.16, -.08)]; poly([(a, b) for a, b in q][::-1], .05, 'pigl', 0, .025, 0, g, UP, .015); [box(.05, .062, .26, x, 0, -.13, 'pigd', .01, g, (0, .35, 0)) for x in (.2, .4)]; poly([(.55, .035), (.86, -.15), (.6, -.16)][::-1], .056, 'pigd', 0, .028, 0, g, UP, .01)
class Pigeon:
    def __init__(s, x, y, z, rot=0, k=1.25):
        proto('pigb', _pigb); proto('pigh', _pigh); proto('pigw', _pigw); s.p = Vector((x, y, z)); s.r = rot; s.g = grp(x, y, z, None, (0, 0, rot)); s.g.scale = [k] * 3; put('pigb', parent=s.g); s.h = grp(-.47, 0, 1.24, s.g); put('pigh', parent=s.h); s.w = []
        for q in (-1, 1): e = grp(-.12, q * .27, .74, s.g); put('pigw', parent=e, rot=(0, .28, 0)); s.w.append((q, e))
    def pose(s, f, look=0, bob=0, flap=0, d=(0, 0, 0), turn=0):
        """flap 0..1 = wings open; d = moved by"""
        s.g.location = s.p + Vector(d); s.g.rotation_euler.z = s.r + turn; s.h.rotation_euler = (0, bob * .5, look); s.h.location.x = -.47 - .06 * bob
        for q, e in s.w: e.scale = [1 + .85 * flap] * 3; e.rotation_euler = (q * 1.35 * flap, (-.55 - .75 * math.sin(f * .85)) * flap, q * 1.05 * flap)   # wings lie flat, swing out, beat
# ---------- days, tick, tag
def _day(g, t, m, h=2.1):
    """standing day name with its colour bar, foot at z = 0"""
    o = ltr(t, h / .72, 0, 0, 0, 'ink', g, BIG, .28, bev=.03); bpy.context.view_layer.update(); w = o.dimensions.x; return w
def _tick(g, m='d4', r=.5): cyl(r, .12, 0, 0, 0, m, g, rot=UP, seg=40, bev=.04); rods([[(-.24 * r / .5, -.15, .0), (-.06 * r / .5, -.15, -.19 * r / .5), (.27 * r / .5, -.15, .2 * r / .5)]], .06 * r / .5, 'card', 8, parent=g)

def _board(g, w=8.6, h=3.7):
    """sign, hangs from its two upper corners; top edge at z = 0, centre x = 0, print to -Y"""
    box(w, .22, h, 0, 0, -h, 'd3', .06, g); n = 9; a = w / n
    for z in (-.62, -h + .1):
        box(w - .16, .04, .52, 0, -.115, z, 'ink', 0, g)
        for i in range(n): x = -w / 2 + .12 + a * i; poly([(x, 0), (x + a * .46, 0), (x + a * .46 + .3, .52), (x + .3, .52)], .02, 'd3', 0, -.13, z, g, UP, 0)
    ltr('WEBSITE', 1.32, 0, -.12, -1.72, 'ink', g, BIG, .03, sp=1.04); ltr('UNDER CONSTRUCTION', 1.32, 0, -.12, -2.95, 'ink', g, BIG, .03, sp=1.02); [cyl(.13, .1, s * (w / 2 - .3), -.1, -.32, 'galv', g, rot=UP, seg=12) for s in (-1, 1)]
def _chain(g, n=30, r=.17):
    for i in range(n): torus(r, r * .3, 0, 0, i * r * 1.42 + r, 'galv', g, (pi / 2, 0, (i % 2) * pi / 2), 14, 6).scale = (.75, 1.1, 1)
def town(front=30, sd=(1, 5), h=((5, 9.5), (9, 15)), mid=1):
    """backdrop: two rows of grey card towers, hills"""
    g = grp(); _city(g, -52, 52, sd[0], h[0], .4, 5, mid); link(bpy.data.objects.new('city1', fuse(g)), None, (0, front, 0)); g = grp(); _city(g, -80, 80, sd[1], h[1], 1.6, 6, mid * 1.6); link(bpy.data.objects.new('city2', fuse(g)), None, (0, front + 20, 0)); hills(front + 48, 27, 'hill2', 4); hills(front + 40, 20, 'hill1', 9)

# ---------- the website, built inside the frame. Page is 12.4 wide, 9.6 high; z = 0 is its lower edge, front to -Y
T_ = lambda t, s, ft=S6, m='ink', al='LEFT', g=None: ltr(t, s, 0, 0, 0, m, g, ft, .05, al)
class Site:
    def __init__(s, x, y, z=FZ):
        s.g = g = grp(x, y, z); a = FW / 2; s.pg = grp(0, .7, 0, g); box(FW, .14, 9.6, 0, .07, 0, 'pure', .03, s.pg); s.patch = None
        # open part for the picture: panel in pieces, a white cover in front until Tuesday
        for o in list(s.pg.children): bpy.data.objects.remove(o)
        box(FW, .14, 4.9, 0, .07, 0, 'page', .02, s.pg); box(FW, .14, 1.4, 0, .07, 8.2, 'page', .02, s.pg); s.cover = box(FW, .1, 3.32, 0, .05, 4.89, 'page', 0, s.pg)
        s.nic = grp(0, .7, 4.9, g); box(FW, .1, 3.3, 0, 1.1, 0, 'pale', 0, s.nic); box(FW, .12, 1.15, 0, 1.02, 0, 'pale2', 0, s.nic); box(FW, 1.1, .1, 0, .55, -.1, 'pale2', 0, s.nic); box(FW, 1.1, .1, 0, .55, 3.3, 'pale', 0, s.nic); [box(.1, 1.1, 3.3, k * (a - .05), .55, 0, 'pale', 0, s.nic) for k in (-1, 1)]
        s.x = grp(0, .66, 8.2, g); box(FW, .06, 3.3, 0, 0, -3.3, 'greyx', 0, s.x); L = math.hypot(FW, 3.3); [box(L, .03, .05, 0, -.04, -1.65 - .025, 'ink', 0, s.x, (0, k * math.atan2(3.3, FW), 0)) for k in (-1, 1)]; s.tube = cyl(.2, FW - .1, -FW / 2 + .05, .6, 8.13, 'galv', g, rot=(0, pi / 2, 0), seg=20)
        s.rail = [box(FW, .08, .07, 0, .64, z - .035, 'ink', 0, g) for z in (8.2, 4.9, 3.0, 1.25)]; s.rv = [box(.07, .08, 1.75, x, .64, 1.25, 'ink', 0, g) for x in (-2.07, 2.07)]
        s.band = box(FW, .06, 1.22, 0, .665, 0, 'pale', 0, g); q = s.btn0 = grp(4.35, .66, 8.88, g, UP); rrect(2.75, .86, .05, .05, 'ink', 0, 0, 0, q, bev=0); rrect(2.63, .74, .03, .07, 'pure', 0, 0, 0, q, bev=0); q = s.btn1 = grp(4.35, .66, 8.88, g, UP); rrect(2.8, .92, .06, .17, 'cob', 0, 0, 0, q, bev=.03)
        s.it = []; e = -a + .55
        def item(t0, z0, s0, p0, t1, p1, s1, m0='ink', m1='ink', al='LEFT'): q = grp(0, 0, 0, g); o0 = T_(t0, s0, SER, m0, 'LEFT', q); o1 = T_(t1, s1, S6, m1, al, q); s.it.append((q, o0, o1, (e + p0, z0), p1))
        item('Ninefold Clay', 8.5, 1.05, 0, 'Ninefold Clay', (e, 8.62), .84); item('Write to us', 7.65, .72, 0, 'Write to us', (4.35, 8.71), .5, 'cob', 'ink', 'CENTER')
        item('We make stoneware plates', 6.35, 1.04, 0, 'We make stoneware plates', (e, 3.98), .9); item('and bowls for restaurants.', 5.35, 1.04, 0, 'and bowls for restaurants.', (e, 3.2), .9)
        for i, (t, a_, b_) in enumerate((('Choose a shape and a glaze', 'Choose a shape', 'and a glaze'), ('Try one for a week', 'Try one', 'for a week'), ('Receive the full set', 'Receive', 'the full set'))): item(f'{i + 1}. {t}', 4.05 - i * .85, .72, 0, f'{i + 1}\n{a_}\n{b_}', (-a + .42 + i * 4.13, 1.52), .5); s.it[-1][2].data.space_line = .92
        item('From HK$180 a plate', .85, .72, 0, 'From HK$180 a plate', (e, .38), .7)
        s.btxt = T_('Write to us', .5, S6, 'pure', 'CENTER', g); s.btxt.location = (4.35, .47, 8.71)
        s.pots = [(put(n, x, .62, 0, 0, k, s.nic), z) for n, x, z, k in (('bowl_cob', -2.9, 0, (1.75, 1.0, 2.0)), ('bowl_li', -2.9, .82, (1.52, .92, 1.9)), ('bowl_nv', -2.9, 1.62, (1.3, .84, 1.8)), ('vase_cob', .1, 0, (.95, .9, 1.02)), ('cup_li', 5.1, 0, (.95, .9, .95)))]; s.pl = grp(2.75, .62, 1.52, s.nic); put('plate', parent=s.pl, s=.93); box(.9, .5, .14, 2.75, .7, 0, 'navy', .03, s.nic)
        s.ad = grp(.95, .02, 9.6 + .5, g); q = grp(0, 0, 0, s.ad, UP); s.w0 = grp(0, 0, 0, s.ad); s.adr = word('ninefoldclay.example', .62, 0, -.05, -.17, 'ink', .055, .03, 0, S6, s.w0); s.w1 = grp(0, 0, 0, s.ad); q = grp(0, 0, 0, s.w1, UP); rrect(9.7, .76, .34, .12, 'ink', 0, 0, 0, q, bev=.02); ltr('ninefoldclay.example', .62, .3, -.12, -.17, 'pure', s.w1, S6, .03, sp=1.02); s.lamp = ball(.24, -4.25, -.12, 0, 'lampg', s.w1, (1, .6, 1), 20)
        proto('tick', _tick, 'd4', .46); s.tk = [put('tick', x, y, z, 0, 1, g) for x, y, z in ((5.75, .4, 9.3), (5.6, .05, 5.45), (5.55, .5, 3.95), (5.55, .5, .62))]
    def pose(s, f, T):
        """T = first frame of Monday ... Friday"""
        m, tu, w, th, fr = T; k = (f - m) / 12; s.pg.location.z = 12 * (1 - bounce(k)) if k > 0 else 12; hide(s.pg, k <= 0); hide(s.cover, f > tu + 9 or k <= 0)
        for i, (q, a, b, p0, p1) in enumerate(s.it):
            u = (f - m - 6 - i * 1.05) / 9; t = cl((f - tu - 4 - (7 - i) * .9) / 12); e = smooth(t); hide(a, u <= 0 or t >= .5); hide(b, t < .5); a.rotation_euler = (pi / 2 - pi * e if t < .5 else 0, 0, 0); b.rotation_euler = (pi / 2 + pi * (1 - e), 0, 0); q.location = (p0[0] + (p1[0] - p0[0]) * e, .62 - .9 * math.sin(pi * t), p0[1] + (p1[1] - p0[1]) * e + .8 * (1 - out(u, 3)) * (u < 1)); q.scale = [1] * 3
        for i, r in enumerate(s.rail): t = out((f - tu - i * 2) / 12); hide(r, t <= 0); r.scale = (max(.001, t), 1, 1)
        for i, r in enumerate(s.rv): t = out((f - tu - 8 - i * 2) / 9); hide(r, t <= 0); r.scale = (1, 1, max(.001, t))
        t = back((f - tu - 1) / 13, .7); up = smooth((f - w - 1) / 9); hide(s.x, f <= tu + 1 or up >= 1); s.x.scale = (1, 1, max(.01, t * (1 - up))); hide(s.tube, f <= tu); pop(s.btn0, f, tu + 7, 9); hide(s.nic, f <= tu + 1)
        pop(s.btn1, f, w + 6, 10); hide(s.btn0, f <= tu + 7 or f > w + 14); hide(s.btxt, f < w + 10); hide(s.it[1][2], f >= w + 10 or f < tu + 10); hide(s.band, f <= w + 3); s.band.scale = (max(.001, out((f - w - 3) / 12)), 1, 1); s.band.location.x = -FW / 2 * (1 - s.band.scale[0])
        for i, (o, z) in enumerate(s.pots): t = (f - w - 8 - i * 2.6) / 9; hide(o, t <= 0); o.location.y = .62 - 5 * (1 - out(t)) ** 1.5; o.location.z = z + 1.6 * math.sin(pi * cl(t)) * .5 + .02
        t = out((f - w - 9) / 15, 3); hide(s.pl, f <= w + 9); s.pl.location = (2.75 + (1 - t) * 1.2, .62 - 3.4 * (1 - t), 1.52 + .8 * (1 - t)); s.pl.rotation_euler = (0, -2.2 * (1 - t), 0)
        for i, (g_, o) in enumerate(s.adr): t = (f - th - 2 - i * .7) / 9; hide(g_, t <= 0 or f >= fr + 5); g_.location.z = -.17 + .5 * (1 - bounce(t)) if t > 0 else -.17; g_.scale = [max(.01, cl(t * 2))] * 3
        for i, o in enumerate(s.tk): t = (f - th - 9 - i * 4) / 9; hide(o, t <= 0 or f > fr + 10); o.scale = [max(.001, back(t, 2.6) * (1 - smooth((f - fr - 1 - i) / 7)))] * 3
        t = cl((f - fr - 1) / 10); s.w1.rotation_euler = (-pi / 2 * (1 - back(t, 1.2)), 0, 0); hide(s.w1, t <= .1)
mat('greyx', '#dfe1df', .7)
mat('page', '#ffffff', .6, emit=.38)
for _n in ('page', 'warm', 'bulbw', 'lampg'): M[_n].cycles.emission_sampling = 'NONE'   # they glow, but need not be searched as lamps: quicker
