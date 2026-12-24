"""LighterShop film: a small shop hangs from a coral balloon on a brass spring scale, high in a pale sky.
Every app is a crate that pulls it down. Sky blue, navy, white, pale wood and brass; coral belongs to the balloon (and to the red end of the dial).
A model is built once, fused into one mesh, then placed with put()."""
import numpy as np
LSD = '/home/claude/biz/films/lightershop/'; S6, S7, S8 = (LSD + f'fonts/s{i}.ttf' for i in (6, 7, 8))
exec(open(LSD + 'helpers.py').read())
for n, a in dict(ink=('#12304c', .42, 0, 0, .3), ink2=('#1d4266', .5, 0, 0, .2), pure=('#fbfaf5', .5, 0, 0, .15), wall=('#f6f3ea', .75), wall2=('#e6ecee', .8), blue=('#74b6dc', .5), blue2=('#a5d0e8', .55), blue3=('#4b8db8', .5), slate1=('#5d86a6', .7), slate2=('#4f7796', .7), slate3=('#6f98b6', .7), cloud=('#ffffff', .95), bras=('#d9a441', .24, 1), bras2=('#b98328', .34, 1),
                 coral=('#ff4f38', .22, 0, 0, .7), coral2=('#e63f2a', .3, 0, 0, .4), rope=('#eadcbd', .9), rope2=('#cdb68c', .9), inwall=('#f9dda2', .85, 0, .45), infl=('#c9955c', .5), bulbw=('#ffe2a8', .5, 0, 9), glassw=('#ffffff', .1, 0, 0, .8), glassb=('#8cc3e2', .12, 0, 0, .8), glassn=('#1d4b74', .14, 0, 0, .8), glasy=('#eebf55', .14, 0, 0, .8),
                 stone=('#cfd6da', .85), brick=('#e9ecec', .85), brickd=('#cdd6db', .85), leafa=('#4e9456', .55), leafb=('#8cc163', .55), leafc=('#37784a', .55), dry1=('#a79a64', .8), dry2=('#8c8a5a', .8), petw=('#ffffff', .6), pety=('#ffcf4a', .6), petb=('#7ea6ea', .6), gull=('#fdfdfb', .7), gullw=('#c3ced8', .7), gulld=('#33475c', .65), beak=('#f2ac2c', .4), iron=('#2a4259', .45, .5), linen=('#fbf6ea', .85), hillA=('#b5d3e4', .95), hillB=('#c8dfeb', .95), hillC=('#a3c7d8', .95), roofA=('#8fb4cc', .9), roofB=('#a9c6d8', .9)).items(): mat(n, *a)
mat('pane', '#dff0fa', .05, alpha=.13, spec=.8); mat('labg', '#fffdf8', .8)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2, p=(.32, .68)):
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = p[0]; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = p[1]; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('pine', '#e2b071', '#c08546', (.5, 7, 7), .55); grain('pinev', '#e8c08a', '#cd9a60', (7, 7, .5), .55); grain('piney', '#e6bd88', '#c99860', (7, .5, 7), .55); grain('pined', '#c9925a', '#a87443', (.5, 7, 7), .5); grain('pinedv', '#c9925a', '#a87443', (7, 7, .5), .5)
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(LSD + f'tex/{n}.png', **k)
    return _P[key]
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
UP = (pi / 2, 0, 0)
def ltr(t, size, x, y, z, m='ink', parent=None, ft=S7, ext=.05, align='CENTER', bev=0, rot=UP, sp=1): o = text(t, size, x, y, z, m, parent, rot, ext, align, bev, 'BOTTOM_BASELINE', ft); o.data.space_character = sp; return o
def sculpt(blobs, parent, m, vox=.05, it=8, paint=None):
    """round shapes melted together. blobs: (x, y, z, rx, ry, rz[, turn x, y, z]); paint = [(material, test(x, y, z))]"""
    V, F = [], []; n, k = 12, 18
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
        n = Vector(n).normalized(); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector(c); up = n * s * .5; k = len(V); e = s * q.uniform(.75, 1.3); V += [tuple(c - t * e), tuple(c - b * e * .5 + up * .5), tuple(c + t * e + up), tuple(c + b * e * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.randrange(len(ms)))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def twist(pts, r=.07, parent=None, raw=False):
    """laid rope through 3D points"""
    return rods([np.asarray(pts, float) if raw else dense(pts, r * 1.25)], r, 'rope', 8, parent=parent, mats='rope2', pick=lambda i, j: int((i + j) % 4 < 1))
line = lambda a, b, r=.07: np.linspace(a, b, max(3, int(math.dist(a, b) / (r * 1.25))))
# ---------- sky and clouds
def _cloud(g, sd=1, w=10, h=3.4, d=4.5, vox=.2):
    """fair-weather cloud: flat below, heaped above. Base at z = 0"""
    q = random.Random(sd); B = []; n = int(w * 1.3)
    for i in range(n):
        u = (i + .5) / n * 2 - 1; k = math.sqrt(max(.05, 1 - u * u)); r = h * (.26 + .2 * k) * q.uniform(.85, 1.15); B.append((u * w * .46, q.uniform(-.3, .3) * d * k, r * .62, r * 1.15, r * 1.1, r * .8))
    for i in range(int(n * .75)):
        u = q.gauss(q.choice((-.28, .12, .3)), .2); u = max(-.75, min(.75, u)); k = 1 - abs(u); r = h * q.uniform(.2, .34); B.append((u * w * .46, q.uniform(-.28, .2) * d, h * (.28 + .52 * k * q.uniform(.6, 1.05)), r * 1.05, r, r))
    for i in range(len(B)):
        x, y, z, a, b, c = B[i][:6]
        for _ in range(8): t, p = q.uniform(.1, 1.8), q.uniform(-pi - .3, .3); s = a * q.uniform(.24, .5); B.append((x + a * .86 * math.sin(t) * math.cos(p), y + b * .86 * math.sin(t) * math.sin(p), z + c * .86 * math.cos(t), s, s, s))
    B = [b for b in B if b[2] - b[5] > -h * .2]; sculpt(B, g, 'cloud', vox, 2)
def clouds(vox=.2):
    for i, (sd, w, h, d) in enumerate(((3, 11, 3.6, 4.5), (8, 8, 3.0, 4), (5, 14, 4.2, 5), (12, 6, 2.2, 3), (21, 18, 4.4, 6))): proto(f'cl{i}', _cloud, sd, w, h, d, vox * w / 10)
def heavens(top=64, power=1.0, y=130, stops=((0, '#8fd2fa'), (.1, '#b9e6ff'), (.26, '#7ccbfb'), (.5, '#3ca6f2'), (.76, '#1b80e4'), (1, '#0f60cc'))): o = sky(stops, y, top, power); o.scale = (1.4, 1, 1.8); o.location.z = -90
def daylight(tgt=(0, 0, 6), power=1, az=-1): light('SUN', (az * 17, -14, 11), tgt, 7.2 * power, .035, '#ffdba8'); light('AREA', (10, -30, 14), tgt, 2600 * power, 14, '#a9d2ff')
def sea(z=-6, y0=8, rows=6, sd=2, x=60, s0=1.0, dy=11):
    """a sea of clouds that goes back to the horizon"""
    q = random.Random(sd); r = []
    for j in range(rows):
        s = s0 * (1.0 + j * .3); w = 9.5 * s; n = int(2 * (x + j * 14) / w)
        for i in range(n + 1): r.append(put(f'cl{q.randrange(5)}', -(x + j * 14) + i * w + q.uniform(-2, 2), y0 + j * dy + q.uniform(-2.5, 2.5), z + q.uniform(-.8, .5) - s * .8 + j * .25, q.uniform(-.25, .25) + q.choice((0, pi)), s * q.uniform(.85, 1.2)))
    return r
# ---------- wares
def _teapot(g, m='glassb'): lathe(C([(0, 0), (.3, 0), (.52, .2), (.55, .42), (.36, .68), (.2, .72), (.2, .76), (.08, .8), (.09, .9), (0, .93)], 4), 0, 0, 0, m, g, 28); rods([dense([(.48, 0, .3), (.72, 0, .42), (.8, 0, .68)], .05)], .065, m, 8, parent=g); rods([dense([(-.45, 0, .6), (-.8, 0, .62), (-.8, 0, .22), (-.48, 0, .2)], .05)], .05, m, 8, parent=g)
def _plates(g, n=6):
    for i in range(n): lathe([(0, 0), (.32, 0), (.6, .07), (.6, .1), (.3, .05), (0, .05)], .02 * math.sin(i * 2.3), 0, i * .085, ('glassw', 'glassb')[i % 2], g, 28)
def _cup(g, m='glassw'): lathe(C([(0, .03), (.2, 0), (.25, .06), (.3, .42), (.26, .43), (.2, .1), (0, .08)], 3), 0, 0, 0, m, g, 22); rods([dense([(.27, 0, .34), (.44, 0, .34), (.44, 0, .14), (.24, 0, .12)], .05)], .035, m, 6, parent=g)
def _vase(g, m='glassn'): lathe(C([(0, 0), (.22, 0), (.4, .35), (.36, .7), (.14, .95), (.15, 1.08), (.2, 1.14), (.12, 1.14), (.08, .9), (0, .85)], 4), 0, 0, 0, m, g, 26)
def _dish(g, a='glassw', b='glassb', r=.62): q = grp(0, 0, r, g, (pi / 2 - .16, 0, 0)); lathe(C([(0, 0), (r * .5, 0), (r, .1), (r * .97, .15), (r * .5, .06), (0, .06)], 3), 0, 0, 0, a, q, 36); torus(r * .8, r * .06, 0, 0, .1, b, q, k=6, seg=36); torus(r * .28, r * .05, 0, 0, .06, b, q, k=6, seg=28)
def _flowers(g, w=3.2, d=.6, n=150, live=True, sd=3, hang=.35):
    """planter with blossoms"""
    q = random.Random(sd); box(w, d, .46, 0, 0, 0, 'ink2', .05, g); box(w + .08, d + .08, .1, 0, 0, .4, 'ink2', .03, g); cyl(.2, .02, 0, 0, .4, 'soil', g).scale = (w * 2.3, d * 2.1, 1)
    if live:
        _leafs(g, [((q.uniform(-.5, .5) * w, q.uniform(-.55, .4) * d, .5 + q.uniform(0, .42)), (q.uniform(-.7, .7), q.uniform(-1, .2), 1)) for _ in range(n)] + [((q.uniform(-.5, .5) * w, -d * .56 - q.uniform(0, .1), .48 - q.uniform(0, hang)), (q.uniform(-.4, .4), -1, .3)) for _ in range(n // 3)], .17, sd)
        for i in range(int(w * 11)):
            x, y, z = q.uniform(-.48, .48) * w, q.uniform(-.7, .3) * d, .62 + q.uniform(0, .42); m = q.choice(('petw', 'petw', 'pety', 'petb'))
            for a in range(5): ball(.085, x + .085 * math.cos(a * 1.257), y - .03, z + .085 * math.sin(a * 1.257), m, g, (1, .55, 1), 6)
            ball(.055, x, y - .07, z, 'pety' if m != 'pety' else 'petw', g, seg=6)
    else:
        for i in range(int(w * 4)):   # dry stalks that hang their heads
            x = (i / (w * 4) - .45) * w; s = q.choice((-1, 1)); h = q.uniform(.4, .75); rods([dense([(x, 0, .4), (x + .06 * s, -.1, .4 + h), (x + .28 * s, -.3, .45 + h * .8), (x + .36 * s, -.42, .3 + h * .4)], .08)], .022, 'dry1', 5, parent=g); ball(.075, x + .36 * s, -.42, .27 + h * .4, 'dry2', g, (1, 1, 1.3), 8)
        _leafs(g, [((q.uniform(-.48, .48) * w, q.uniform(-.7, .3) * d, .48 + q.uniform(0, .2)), (q.uniform(-.7, .7), -1, .4)) for _ in range(n // 4)], .15, sd, ('dry1', 'dry2'))
# ---------- the shop. Front at y = 0, 8.4 wide, 5 deep; flat roof with a slate skirt at z = 6.1
SW, RZ = 8.4, 6.1
def _shingles(g, a, b, c, d, rows=4, w=.46, sd=1):
    """slates on a sloping quad a b (bottom left, right) c d (top right, left)"""
    q = random.Random(sd); a, b, c, d = (np.array(p, float) for p in (a, b, c, d)); n_ = np.cross(b - a, d - a); n_ /= np.linalg.norm(n_); Q = [[], [], []]
    for r in range(rows):
        l0, l1 = a + (d - a) * r / rows, b + (c - b) * r / rows; u0, u1 = a + (d - a) * min(1, (r + 1.25) / rows), b + (c - b) * min(1, (r + 1.25) / rows); n = max(1, round(np.linalg.norm(b - a) / w)); o = .5 * (r % 2)
        for i in range(-1, n + 1):
            s, e = max(0, (i + o) / n + .004), min(1, (i + 1 + o) / n - .004)
            if e - s < .01: continue
            P = [l0 + (l1 - l0) * s + n_ * .1, l0 + (l1 - l0) * e + n_ * .1, u0 + (u1 - u0) * e + n_ * .02, u0 + (u1 - u0) * s + n_ * .02]; k = q.randrange(3); Q[k] += [[tuple(p) for p in P], [tuple(p) for p in (P[0] - n_ * .1, P[1] - n_ * .1, P[1], P[0])]]
    for k in range(3): quads(Q[k], ('slate1', 'slate2', 'slate3')[k], g) if Q[k] else None
def _siding(g, x0, x1, y, z0, z1, m='wall', h=.42):
    n = max(1, round((z1 - z0) / h)); h = (z1 - z0) / n; P = []
    for i in range(n): P += [(y - .1, z0 + i * h), (y - .035, z0 + (i + 1) * h)]
    v = [(x, a, z) for x in (x0, x1) for a, z in P]; k = len(P); mesh(v, [(i, k + i, k + i + 1, i + 1) for i in range(k - 1)], m, g)
def awn_y(t): return -.06 - 2.0 * t, 4.42 - .86 * t - .16 * math.sin(pi * t)      # sagging cloth: t 0 at the wall, 1 at the edge
def _shop(g, sign='Pots & Plates', c1='blue'):
    a = SW / 2; box(SW + .5, 5.3, .3, 0, 2.4, 0, 'stone', .05, g); box(.2, 5, 5.1, -a + .1, 2.5, .2, 'wall', .02, g); box(.2, 5, 5.1, a - .1, 2.5, .2, 'wall', .02, g); box(SW, .2, 5.1, 0, 4.9, .2, 'wall', 0, g)
    for s in (-1, 1): q = grp(s * a, 2.5, 0, g, (0, 0, s * pi / 2)); _siding(q, -2.5, 2.5, 0, .3, 5.2)
    for x0, x1, z0, z1 in ((-a, a, 3.75, 5.2), (-a, -3.72, .3, 3.75), (.62, 1.3, .3, 3.75), (3.42, a, .3, 3.75), (-3.72, .62, .3, 1.15)): box(x1 - x0, .3, z1 - z0, (x0 + x1) / 2, .12, z0, 'wall', 0, g); _siding(g, x0, x1, 0, z0, z1)
    for x in (-a + .05, a - .05): box(.34, .4, 4.95, x, .05, .3, 'pure', .04, g)
    # shop window
    [box(w, .26, h, x, -.04, z, 'ink', .025, g) for w, h, x, z in ((.16, 2.7, -3.7, 1.1), (.16, 2.7, .6, 1.1), (4.46, .16, -1.55, 1.02), (4.46, .16, -1.55, 3.66), (.09, 2.6, -2.27, 1.12), (.09, 2.6, -.83, 1.12), (4.3, .09, -1.55, 3.0))]; box(4.7, .62, .13, -1.55, -.22, .98, 'pure', .03, g)
    # room behind it
    box(8, .1, 4.2, 0, 2.7, .3, 'inwall', 0, g); box(8, 2.6, .06, 0, 1.4, .3, 'infl', 0, g); box(8, 2.6, .06, 0, 1.4, 4.5, 'inwall', 0, g); box(4.5, .9, .1, -1.55, .72, 1.12, 'pine', .02, g); box(4.5, .5, .08, -1.55, 2.4, 2.3, 'pine', .02, g); box(4.5, .5, .08, -1.55, 2.4, 3.05, 'pine', .02, g)
    put('dish', -3.1, .85, 1.22, 0, 1.1, g); put('teapot', -2.1, .6, 1.22, .1, 1.05, g); put('plates', -1.05, .62, 1.22, 0, 1, g); put('teapoty', -.1, .65, 1.22, pi - .2, .9, g)
    for i, (n, x) in enumerate((('vase', -3.2), ('cup', -2.5), ('cupb', -1.9), ('dish2', -1.1), ('vaseb', -.2))): put(n, x, 2.35, 2.38, .3 * i, .6, g)
    for i, (n, x) in enumerate((('cupb', -3.3), ('cup', -2.7), ('teapot', -1.8), ('cup', -1.0), ('vase', -.3))): put(n, x, 2.35, 3.13, .3 * i, .58, g)
    for x in (-2.6, -.5): rods([[(x, 1.2, 4.5), (x, 1.2, 3.75)]], .015, 'ink', 5, parent=g); lathe([(.05, .3), (.32, 0), (.3, 0), (.04, .26)], x, 1.2, 3.5, 'bras', g, 24); ball(.12, x, 1.2, 3.52, 'bulbw', g, seg=12)
    # door
    [box(w, .28, h, x, -.03, z, 'ink', .025, g) for w, h, x, z in ((.15, 3.5, 1.36, .3), (.15, 3.5, 3.36, .3), (2.1, .15, 2.36, 3.66))]; box(1.85, .14, 1.15, 2.36, .02, .3, 'blue', .03, g); [box(.2, .14, 3.35, x, .02, .3, 'blue', .03, g) for x in (1.53, 3.19)]; box(1.85, .14, .22, 2.36, .02, 3.45, 'blue', .03, g); box(1.2, .06, .7, 2.36, -.06, .52, 'blue3', .03, g); ball(.1, 3.16, -.13, 1.75, 'bras', g, seg=14); box(.12, .05, .4, 3.16, -.06, 1.58, 'bras', .02, g)
    q = grp(2.36, -.12, 2.35, g); pic(.95, .54, tex('open', rough=.6), 0, 0, 0, q, UP); box(1.0, .03, .59, 0, .03, -.295, 'ink', .01, q); rods([[(-.4, 0, .27), (0, 0, .62), (.4, 0, .27)]], .014, 'ink', 5, parent=q); box(2.2, 1.0, .16, 2.36, -.45, .06, 'stone', .04, g); box(1.5, .75, .04, 2.36, -.5, .22, 'ink2', .01, g)
    # cloth awning in stripes, with a rolled front edge
    n = 11; W = SW + .5
    for i in range(n): x0, x1 = -W / 2 + W * i / n, -W / 2 + W * (i + 1) / n; surf([[(x0 + (x1 - x0) * u, awn_y(t)[0], awn_y(t)[1] - .05 * math.sin(pi * u) * math.sin(pi * t)) for t in np.linspace(0, 1, 9)] for u in (0, .25, .5, .75, 1)], c1 if i % 2 == 0 else 'pure', g, .035)
    for s in (-1, 1): mesh([(s * W / 2, awn_y(t)[0], awn_y(t)[1]) for t in np.linspace(0, 1, 9)] + [(s * W / 2, -.06, awn_y(1)[1])], [tuple(range(10))], 'blue2', g); rods([[(s * (W / 2 - .15), -.1, 3.0), (s * (W / 2 - .15), -2.0, 3.5)]], .035, 'bras', 6, parent=g)
    rods([[(-W / 2, -2.06, 3.56), (W / 2, -2.06, 3.56)]], .055, 'bras', 8, parent=g)
    # sign, cornice, slate skirt, flat roof with a low railing
    box(SW - .5, .16, .82, 0, -.1, 4.52, 'ink', .04, g); [box(SW - .62, .05, .045, 0, -.19, z, 'bras', 0, g) for z in (4.58, 5.24)]; ltr(sign, .72, 0, -.2, 4.69, 'pure', g, S7, .03, bev=.006, sp=1.06)
    box(SW + .5, 5.4, .2, 0, 2.45, 5.36, 'pure', .05, g); box(SW + .25, 5.2, .14, 0, 2.45, 5.24, 'pure', .03, g); [box(.13, .16, .13, -4.0 + i * .5, -.22, 5.23, 'pure', .02, g) for i in range(17)]
    z0, z1, k = 5.56, RZ + .02, .5; A, B, C_, D = (-a - .15, -.12, z0), (a + .15, -.12, z0), (a - k, k, z1), (-a + k, k, z1); E, F = (-a - .15, 5.0, z0), (a + .15, 5.0, z0); G_, H_ = (-a + k, 4.5, z1), (a - k, 4.5, z1)
    _shingles(g, A, B, C_, D, 3); _shingles(g, E, A, D, G_, 3, sd=2); _shingles(g, B, F, H_, C_, 3, sd=3); _shingles(g, F, E, G_, H_, 3, sd=4); box(SW - 2 * k + .06, 4.1, .1, 0, 2.5, RZ - .06, 'pure', .02, g)
    P = [(-a + k, k), (a - k, k), (a - k, 4.5), (-a + k, 4.5)]
    for (x0, y0), (x1, y1) in zip(P, P[1:] + P[:1]):
        L = math.dist((x0, y0), (x1, y1)); n = round(L / .37); rods([[(x0, y0, RZ + .3), (x1, y1, RZ + .3)]] + [[(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, RZ), (x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, RZ + .3)] for i in range(n)], .022, 'ink', 5, parent=g); ball(.07, x0, y0, RZ + .38, 'bras', g, seg=10)
def _chimney(g, h=1.5):
    q = random.Random(2); n = int(h / .2)
    for i in range(n):
        for s in range(3): box(.38, 1.0, .18, -.4 + s * .4 + (.1 if i % 2 else -.05), 0, i * .2, q.choice(('brick', 'brick', 'brickd')), .02, g)
    box(1.4, 1.25, .14, 0, 0, h, 'stone', .03, g); [cyl(.2, .5, x, 0, h + .14, 'slate3', g, .16, 20) for x in (-.32, .32)]
def _lantern(g): box(.42, .42, .07, 0, 0, 0, 'ink', .02, g); box(.3, .3, .5, 0, 0, .07, 'bulbw', .02, g); [box(.05, .05, .52, x * .17, y * .17, .06, 'ink', 0, g) for x in (-1, 1) for y in (-1, 1)]; lathe([(.3, .57), (.06, .78), (.06, .84), (0, .86)], 0, 0, 0, 'ink', g, 4, (0, 0, pi / 4)); torus(.1, .02, 0, 0, .92, 'ink', g, UP, 18, 6)
for n, f, a in (('teapot', _teapot, ()), ('teapoty', _teapot, ('glasy',)), ('plates', _plates, ()), ('cup', _cup, ()), ('cupb', _cup, ('glassb',)), ('vase', _vase, ()), ('vaseb', _vase, ('glassb',)), ('dish', _dish, ()), ('dish2', _dish, ('glassb', 'glassw')), ('chimney', _chimney, ()), ('lantern', _lantern, ())): proto(n, f, *a)
def valance(parent, z=3.55, y=-2.06, W=SW + .5, n=11):
    """scalloped edge of the awning that moves in the wind: v(t)"""
    V, F, I = [], [], []; K = 8; R = 5
    for i in range(n):
        for k in range(K + 1):
            u = k / K; h = .17 + .27 * math.sqrt(max(0, 1 - (2 * u - 1) ** 2))
            for r in range(R + 1): V.append((-W / 2 + W * (i + u) / n, 0, -h * r / R))
        o = i * (K + 1) * (R + 1); F += [(o + k * (R + 1) + r, o + (k + 1) * (R + 1) + r, o + (k + 1) * (R + 1) + r + 1, o + k * (R + 1) + r + 1) for k in range(K) for r in range(R)]; I += [i % 2] * (K * R)
    o = mesh(V, F, 'blue', parent, (0, y, z), smooth=True); o.data.materials.append(M['pure']); o.data.polygons.foreach_set('material_index', I); d = o.modifiers.new('s', 'SOLIDIFY'); d.thickness = .03; B = np.array(V, np.float32)
    def pose_(t, amp=1): q = B.copy(); s = -B[:, 2] / .44; q[:, 1] = -(amp * .13 * s ** 1.4) * (np.sin(B[:, 0] * 1.7 - t * .23) + .6 * np.sin(B[:, 0] * 3.1 - t * .31 + 1) + .5); o.data.vertices.foreach_set('co', q.ravel()); o.data.update()
    pose_(0); return pose_
# ---------- deck, yoke, ropes: everything that hangs from the hook. Hook ring at the origin, deck top at z = -HK
HK, DX, DY0, DY1, YZ = 11.6, 6.75, -4.7, 5.2, 10.05
def _deck(g):
    q = random.Random(5); n = 21; w = 2 * DX / n
    for i in range(n): box(w - .03, DY1 - DY0 + q.uniform(-.06, .06), .24, -DX + w * (i + .5), (DY0 + DY1) / 2, -.24 + q.uniform(-.01, .01), 'piney', .025, g)
    box(2 * DX + .16, .22, .5, 0, DY0 - .06, -.46, 'ink', .05, g); box(2 * DX + .16, .22, .5, 0, DY1 + .06, -.46, 'ink', .05, g); [box(.22, DY1 - DY0 + .2, .5, s * (DX + .06), (DY0 + DY1) / 2, -.46, 'ink', .05, g) for s in (-1, 1)]; [box(2 * DX - .3, .4, .42, 0, y, -.66, 'pined', .04, g) for y in (-3.4, 0, 3.6)]; [box(.4, DY1 - DY0 - .4, .36, x, .25, -.98, 'pined', .04, g) for x in (-5, 5)]
    for x in (-1, 1):
        for y in (DY0, DY1): cyl(.3, .12, x * (DX - .35), y + (.35 if y < 0 else -.35), 0, 'bras', g, seg=20); torus(.17, .06, x * (DX - .35), y + (.35 if y < 0 else -.35), .28, 'bras', g, (0, pi / 2, 0), 22, 8)
    for x in (-1, 1):       # rope railing at the sides and behind
        Y = np.linspace(DY0 + 1.6, DY1 - .4, 4); [(cyl(.09, 1.25, x * (DX - .3), y, 0, 'pure', g, seg=12), ball(.13, x * (DX - .3), y, 1.3, 'bras', g, seg=12)) for y in Y]
        for y0, y1 in zip(Y, Y[1:]): twist([(x * (DX - .3), y0, 1.12), (x * (DX - .3), (y0 + y1) / 2, .86), (x * (DX - .3), y1, 1.12)], .05, g)
def _yoke(g):
    """beam under the hook; z is measured from the deck"""
    X, Ya, Yb = DX - .35, DY0 + .35, DY1 - .35; ym = 0; z = YZ
    box(2 * X + .9, .52, .5, 0, ym, z, 'pined', .07, g); [box(.34, .6, .58, s * (X + .4), ym, z - .04, 'bras', .04, g) for s in (-1, 1)]; [box(.3, .62, .6, s * 1.7, ym, z - .05, 'bras', .03, g) for s in (-1, 1)]
    for s in (-1, 1):
        box(.38, Yb - Ya + .6, .36, s * X, (Ya + Yb) / 2, z - .36, 'pined', .05, g); [box(.44, .2, .42, s * X, y, z - .39, 'bras', .03, g) for y in (Ya - .26, Yb + .26)]
        twist(line((s * 1.7, ym, z + .5), (0, ym, HK), .085), .085, g, True)
        for y in (Ya, Yb): twist(line((s * X, y, .2), (s * X, y, z - .1), .075), .075, g, True); torus(.13, .055, s * X, y, .5, 'rope2', g, seg=18, k=6); torus(.13, .055, s * X, y, .62, 'rope', g, seg=18, k=6); torus(.13, .055, s * X, y, z - .5, 'rope', g, seg=18, k=6)
    torus(.3, .075, 0, ym, HK, 'bras', g, UP, 30, 10)
# ---------- brass scale, spring, balloon
def _drum(g, face='dial_apps', r=2.0):
    """round scale, centre at the origin, face to -Y"""
    lathe(C([(0, -.6), (r * .8, -.6), (r * .97, -.45), (r, -.2), (r, .3), (r * 1.09, .36), (r * 1.1, .46), (r * 1.03, .56), (r * .95, .56), (r * .93, .44), (0, .44)], 3), 0, 0, 0, 'bras', g, 72, UP); flat([(r * .94 * math.cos(a), r * .94 * math.sin(a)) for a in np.linspace(0, 2 * pi, 65)[:-1]], tex(face, rough=.45), 0, (q := grp(0, -.452, 0, g, UP)))
    [ball(.075, r * 1.04 * math.cos(a), -.55, r * 1.04 * math.sin(a), 'bras2', g, seg=10) for a in np.linspace(0, 2 * pi, 13)[:-1]]
    for s in (-1, 1): box(.7, .5, .45, 0, 0, s * (r + .12) - .22, 'bras', .1, g); torus(.24, .085, 0, 0, s * (r + .5), 'bras', g, (0, pi / 2, 0) if s > 0 else UP, 28, 10)
def _needle(g, r=2.0): poly([(-.05 * r, -.2 * r), (.05 * r, -.2 * r), (.012 * r, .72 * r), (-.012 * r, .72 * r)], .05, 'ink', 0, 0, 0, g, UP, .01); cyl(.11 * r, .1, 0, .02, 0, 'bras', g, rot=UP, seg=28, bev=.03); cyl(.05 * r, .13, 0, .02, 0, 'ink', g, rot=UP, seg=20, bev=.02)
def _balloon(g, R=4.6, m='coral'):
    """toy balloon, knot at the origin, filled upwards"""
    lathe(C([(.1 * R, 0), (.14 * R, .08 * R), (.36 * R, .3 * R), (.74 * R, .72 * R), (.97 * R, 1.24 * R), (.98 * R, 1.66 * R), (.78 * R, 2.1 * R), (.42 * R, 2.35 * R), (0, 2.42 * R)], 7), 0, 0, 0, m, g, 72); lathe(C([(.16 * R, -.16 * R), (.13 * R, -.13 * R), (.06 * R, -.03 * R), (.1 * R, .02 * R)], 4), 0, 0, 0, 'coral2' if m == 'coral' else m, g, 32); [torus(.075 * R, .022 * R, 0, 0, z * R, 'rope', g, seg=24, k=8) for z in (-.045, -.015, .015)]
class Spring:
    """brass coil between two heights, stretched for real"""
    def __init__(s, parent, turns=7, R=.55, r=.095, k=8):
        s.n = turns * 22; s.k = k; s.R, s.r, s.t = R, r, turns; n = s.n + 1; F = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]; s.o = mesh([(0, 0, 0)] * (n * k), F, 'bras', parent, smooth=True)
    def set(s, z0, z1):
        u = np.linspace(0, 1, s.n + 1); e = np.clip(np.minimum(u, 1 - u) * 14, 0, 1); a = u * s.t * 2 * pi; R = s.R * (.12 + .88 * e); P = np.stack([R * np.cos(a), R * np.sin(a), z0 + (z1 - z0) * u], 1); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.stack([np.cos(a), np.sin(a), 0 * a], 1); B = np.cross(T, N); V = np.stack([P + s.r * (math.cos(2 * pi * j / s.k) * N + math.sin(2 * pi * j / s.k) * B) for j in range(s.k)], 1); s.o.data.vertices.foreach_set('co', V.reshape(-1).astype(np.float32)); s.o.data.update()
# ---------- crates: one for each app
CW, CD, CH = 2.3, 1.7, 1.55
def _crate(g, name, w=CW, d=CD, h=CH):
    box(w - .1, d - .1, h - .06, 0, 0, .03, 'pine', .02, g); t = .2
    for y in (-d / 2 + .03, d / 2 - .03): [box(w, .1, t, 0, y, z, 'pined', .02, g) for z in (0, h - t)]; [box(t, .11, h - 2 * t + .02, s * (w / 2 - t / 2), y, t - .01, 'pinedv', .02, g) for s in (-1, 1)]
    for s in (-1, 1): [box(.1, d - .1, t, s * (w / 2 - .03), 0, z, 'piney', .02, g) for z in (0, h - t)]; [box(.1, .1, h - .3, s * (w / 2 - .03), y, .15, 'pinedv', .02, g) for y in (-d * .22, d * .22)]
    [box(w - .06, d / 4 - .03, .07, 0, -d / 2 + d / 4 * (i + .5), h - .05, 'pine', .015, g) for i in range(4)]
    for x in (-1, 1):
        for z in (0, h - .32): box(.34, .03, .32, x * (w / 2 - .165), -d / 2 - .035, z, 'iron', .01, g); [cyl(.03, .03, x * (w / 2 - .09 - .14 * i), -d / 2 - .04, z + .16, 'bras', g, rot=UP, seg=8, bev=0) for i in (0, 1)]
    lw = w - 2 * t - .06; lh = h - .16; pic(lw + .2, (lw + .2) * 440 / 720, tex('l_' + name, rough=.7), 0, -d / 2 - .066, h / 2, g, UP); box(lw + .2, .05, (lw + .2) * 440 / 720, 0, -d / 2 - .038, h / 2 - (lw + .2) * 440 / 1440, 'labg', 0, g)
def crates(names): [proto('c_' + n, _crate, n) for n in names]
def _chute(g, R=2.5, n=10, H=4.2):
    """parachute above a crate; the crate's top is at z = 0"""
    a0 = 2 * pi / n
    for i in range(n):
        rows = []
        for u in np.linspace(0, 1, 7):
            col = []
            for t in np.linspace(.04, 1, 10): th = t * 1.36; a = (i + u) * a0; bil = 1 + .055 * math.sin(pi * u) * t; r = R * math.sin(th) * bil; z = H + R * .92 * math.cos(th) * bil - R * .2 - (.0 if t < .99 else -.16 * math.sin(pi * u)); col.append((r * math.cos(a), r * math.sin(a), z))
            rows.append(col)
        surf(rows, 'blue' if i % 2 else 'pure', g, .03)
    zr = H + R * .92 * math.cos(1.36) - R * .2; rr = R * math.sin(1.36); rods([[(rr * math.cos(i * a0), rr * math.sin(i * a0), zr), (.9 * (1 if math.cos(i * a0) > 0 else -1), .5 * (1 if math.sin(i * a0) > 0 else -1), .02)] for i in range(n)], .018, 'rope', 4, parent=g); ball(.12, 0, 0, H + R * .72, 'bras', g, seg=12)
# ---------- things in the air
def _gullb(g):
    """gull, looks to +X, centre at the origin"""
    sculpt([(0, 0, 0, .62, .24, .23, 0, -.08, 0), (.52, 0, .12, .24, .17, .17), (-.6, 0, .0, .34, .14, .07, 0, .05, 0)], g, 'gull', .035, 6, [('gulld', lambda x, y, z: x < -.82)]); lathe([(.06, 0), (.045, .14), (0, .25)], .72, 0, .1, 'beak', g, 10, (0, pi / 2 + .12, 0)); [ball(.032, .62, s * .125, .19, 'ink', g, seg=8) for s in (-1, 1)]
def _gulla(g, s=1): surf([[(.3 - .5 * u - .12 * v, s * v * 1.0, .05 * math.sin(pi * u) + .1 * v) for u in (0, .3, .6, 1)] for v in np.linspace(0, 1, 6)], 'gullw', g, .04)
def _gullt(g, s=1): surf([[(.18 - (.5 - .3 * v) * u - .55 * v ** 1.5, s * v * 1.15, .04 * math.sin(pi * u) - .06 * v) for u in (0, .3, .6, 1)] for v in np.linspace(0, .72, 5)], 'gullw', g, .035); surf([[(.18 - (.5 - .3 * v) * u - .55 * v ** 1.5, s * v * 1.15, .04 * math.sin(pi * u) - .06 * v) for u in (0, .3, .6, 1)] for v in np.linspace(.7, 1, 4)], 'gulld', g, .035)
class Gull:
    def __init__(s, k=1.0, ph=0):
        proto('gb', _gullb)
        for q in (-1, 1): proto(f'ga{q}', _gulla, q); proto(f'gt{q}', _gullt, q)
        s.g = grp(); s.g.scale = [k] * 3; s.ph = ph; put('gb', parent=s.g); s.w = []
        for q in (-1, 1): a = grp(0, q * .16, .1, s.g); put(f'ga{q}', parent=a); b = grp(-.12, q * 1.0, .1, a); put(f'gt{q}', parent=b); s.w.append((q, a, b))
    def fly(s, f, p, h, flap=1, sp=.42, bank=0):
        """at p, heading h (0 = to the right)"""
        t = f * sp + s.ph; s.g.location = p; s.g.rotation_euler = (bank, 0, h)
        for q, a, b in s.w: a.rotation_euler = (q * (.12 + .55 * flap * math.sin(t)), 0, 0); b.rotation_euler = (q * (-.18 + .5 * flap * math.sin(t - .9)), 0, 0)
def _kite(g, h=3.2, w=2.4):
    """kite, flat in XZ, face to -Y, centre at the crossing"""
    a, b = .38 * h, .62 * h
    for p, m in ((((0, 0), (0, a), (-w / 2, 0)), 'pure'), (((0, 0), (w / 2, 0), (0, a)), 'blue'), (((0, 0), (-w / 2, 0), (0, -b)), 'blue'), (((0, 0), (0, -b), (w / 2, 0)), 'pure')): mesh([(x, -.16 * (1 - abs(x) / (w / 2)), z) for x, z in p], [(0, 1, 2)], m, g).modifiers.new('s', 'SOLIDIFY').thickness = .03
    rods([[(0, -.1, a + .05), (0, -.1, -b)], [(-w / 2, .02, 0), (0, -.12, .02), (w / 2, .02, 0)]], .035, 'pinev', 6, parent=g)
def bunting(p, q, n=9, sag=1.0, parent=None, s=.55, ms=('blue', 'pure', 'ink2')):
    p, q = np.array(p, float), np.array(q, float); u = np.linspace(0, 1, 40); P = p + (q - p) * u[:, None]; P[:, 2] -= sag * 4 * u * (1 - u); rods([P], .025, 'rope', 6, parent=parent)
    for i in range(n): c = P[int((i + .5) / n * 39)]; d = (q - p); d[2] = 0; d /= np.linalg.norm(d); o = surf([[tuple(c + d * s * (v - .5) * (1 - r) + np.array([0, -.05 * math.sin(r * 3 + i), -r * s * 1.25])) for v in (0, .5, 1)] for r in np.linspace(0, .97, 6)], ms[i % len(ms)], parent, .02)
# ---------- the whole hanging shop
def _tuft(g): _flowers(g, 4.1, .55, 190, True, 4)
class Hang:
    """balloon, scale, spring, yoke, deck and shop. set(z, stretch, needle 0..1, tilt, sway) places it; children of s.d use deck coordinates"""
    def __init__(s, live=True, face='dial_apps', R=4.0):
        proto('shop', _shop); proto('deck', _deck); proto('yoke', _yoke); proto('drum_' + face, _drum, face); proto('needle', _needle); proto('balloon', _balloon, R); proto('fl_live', _tuft); proto('fl_dry', lambda g: _flowers(g, 4.1, .55, 120, False, 4))
        s.top = grp(); s.b = put('balloon', 0, 0, 0, parent=s.top); s.dr = grp(0, 0, 0, s.top); put('drum_' + face, parent=s.dr); s.nd = put('needle', 0, -.5, 0, parent=s.dr); s.sp = Spring(s.top); s.h = grp(0, 0, 0, s.top); s.d = grp(0, 0, -HK, s.h); s.R = R
        put('shop', parent=s.d, y=-.2); put('deck', parent=s.d); put('yoke', parent=s.d); put('chimney', 2.55, 3.6, RZ - .2, 0, 1, s.d); s.val = valance(s.d, y=-2.26); put('fl_live' if live else 'fl_dry', -1.55, -.62, .72, 0, 1, s.d); put('lantern', 1.0, -.34, 2.75, 0, .85, s.d); box(.06, .4, .06, 1.0, -.2, 3.56, 'ink', 0, s.d)
        c = tex(face, rough=.45)
    def set(s, z, stretch, needle, tilt=0, sway=0, t=0, wind=1):
        """z = height of the hook ring"""
        s.top.location.z = z; s.h.rotation_euler = (0, tilt, 0); s.sp.set(.3, stretch - .3); s.dr.location.z = stretch + 2.5; s.nd.rotation_euler = (0, math.radians(-135 + 270 * needle), 0); s.b.location.z = stretch + 5.2 + .16 * s.R; s.b.rotation_euler = (0, sway, 0); s.val(t, wind)
def ring(t, w=.42, z=.16):
    """answer of a spring to a sudden pull at t = 0 (frames): 0 -> 1 with a swing"""
    return 0 if t <= 0 else 1 - math.exp(-z * w * t) * (math.cos(w * t) + z * math.sin(w * t))

def mini(x, y, z, s=1, m='blue2', rot=0):
    """another shop far away, light, under its own balloon"""
    proto('ball_' + m, _balloon, 3.6, m); proto('fl_live', _tuft); n = {'blue2': 'Tea Room', 'pure': 'Hats'}.get(m, 'Books'); proto('shop_' + m, _shop, n, 'blue3'); g = grp(x, y, z, None, (0, 0, rot)); g.scale = [s] * 3; put('shop_' + m, 0, -2.4, 0, 0, 1, g); put('ball_' + m, 0, 0, 14.5, 0, 1, g); box(9.6, 6.6, .4, 0, 0, -.4, 'ink', .05, g); put('fl_live', -1.55, -2.85, .72, 0, 1, g); rods([[(a, b, 0), (0, 0, 14.2)] for a in (-4.7, 4.7) for b in (-3.2, 3.2)], .07, 'rope', 5, parent=g); return g

# ---------- grocer's scale for the workbench: cast body, dial in front, brass pan that sinks
def _gbody(g):
    box(4.6, 2.7, .28, 0, 0, 0, 'ink', .1, g); box(3.5, 1.9, 1.5, 0, 0, .28, 'ink', .25, g); [ball(.16, x, y, .02, 'bras', g, seg=12) for x in (-2, 2) for y in (-1.1, 1.1)]; cyl(1.5, 1.35, 0, .4, 1.5, 'ink', g, rot=UP, seg=64, bev=.08)
    lathe([(0, 0), (1.44, 0), (1.5, .06), (1.5, .16), (1.43, .24), (1.34, .22), (1.31, .05), (0, .05)], 0, -.93, 1.5, 'bras', g, 72, UP); flat([(1.31 * math.cos(a), 1.31 * math.sin(a)) for a in np.linspace(0, 2 * pi, 65)[:-1]], tex('dial_usd', rough=.45), 0, grp(0, -1.0, 1.5, g, UP)); [box(3.6, .05, .06, 0, -.97, z, 'bras', 0, g) for z in (.42,)]
def _gpan(g): cyl(.34, 1.2, 0, .55, -1.2, 'bras', g, seg=24); box(1.1, 1.1, .16, 0, .5, -.16, 'ink', .05, g); rrect(6.5, 3.5, .7, .1, 'bras', 0, .1, 0, g, bev=.03); P = [(x * (3.25 - .7) + .7 * math.cos(a), .1 + y * (1.75 - .7) + .7 * math.sin(a), .12) for x, y, a0 in ((1, 1, 0), (-1, 1, pi / 2), (-1, -1, pi), (1, -1, 1.5 * pi)) for a in np.linspace(a0, a0 + pi / 2, 9)]; rods([P], .075, 'bras', 8, True, g)
def _bay(g, r=.95, h=2.3):
    """clipped tree in a navy tub"""
    lathe([(0, 0), (.62, 0), (.8, 1.3), (.86, 1.32), (.86, 1.46), (.74, 1.46), (.7, 1.3), (0, 1.3)], 0, 0, 0, 'ink', g, 36); torus(.755, .035, 0, 0, .95, 'bras', g, k=6, seg=36); cyl(.09, h, 0, 0, 1.2, 'pined', g, seg=10); q = random.Random(4); ball(r * .9, 0, 0, 1.3 + h, 'leafc', g, seg=16); P = []
    for i in range(560): z = q.uniform(-1, 1); a = q.uniform(0, 6.283); k = math.sqrt(1 - z * z); n = (k * math.cos(a), k * math.sin(a), z); e = r * q.uniform(.93, 1.08); P.append(((n[0] * e, n[1] * e, 1.3 + h + n[2] * e), n))
    _leafs(g, P, .19, 5)
def _bollard(g):
    lathe(C([(.85, 0), (.85, .14), (.5, .24), (.42, .5), (.42, 1.3), (.72, 1.5), (.74, 1.7), (.5, 1.86), (0, 1.92)], 4), 0, 0, 0, 'ink', g, 40); a = np.linspace(0, 6 * pi, 150); rods([np.stack([.52 * np.cos(a), .52 * np.sin(a), .52 + .1 * a / (2 * pi) * 1.5], 1)], .085, 'rope', 8, parent=g, mats='rope2', pick=lambda i, j: int((i + j) % 4 < 1))
def _coil(g):
    for r, z, n in ((1.0, .1, 4), (.98, .3, 4), (.94, .5, 3)): [torus(r - k * .2, .1, .02 * k, 0, z, ('rope', 'rope2')[(k + int(z * 5)) % 2], g, seg=48, k=8) for k in range(n)]
    twist([(1.0, 0, .1), (1.25, -.5, .1), (1.9, -.75, .1), (2.6, -.4, .1), (3.3, -.7, .1)], .1, g)
def _gstand(g):
    """gull at rest, looks to -X, feet at z = 0"""
    sculpt([(0, 0, .78, .55, .27, .29, 0, -.25, 0), (-.42, 0, 1.12, .17, .16, .3, 0, .3, 0), (-.5, 0, 1.38, .22, .175, .175), (.55, 0, .62, .34, .13, .08, 0, .22, 0)], g, 'gull', .035, 6)
    for s in (-1, 1):
        o = ball(.5, .13, s * .235, .8, 'gullw', g, (1.05, .22, .42), 20); o.rotation_euler = (0, .3, s * .06); o = ball(.3, .62, s * .15, .6, 'gulld', g, (1.05, .2, .22), 14); o.rotation_euler = (0, .3, -s * .1); ball(.032, -.62, s * .135, 1.45, 'ink', g, seg=8); rods([[(-.02, s * .12, .55), (-.02, s * .12, .04), (-.24, s * .12, .03)], [(-.02, s * .12, .04), (-.2, s * .2, .03)]], .028, 'beak', 6, parent=g)
    lathe([(.062, 0), (.05, .16), (0, .28)], -.68, 0, 1.36, 'beak', g, 10, (0, -pi / 2 - .15, 0))
