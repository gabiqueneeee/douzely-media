"""SquadBook film: materials and hand-made models shared by the four shots. A model is built once, fused into one mesh, then placed many times with put()."""
import numpy as np
FD = '/home/claude/biz/films/squadbook/'; BC7 = FD + 'fonts/bc7.ttf'; BC8 = FD + 'fonts/bc8.ttf'; B6 = FD + 'fonts/b6.ttf'
exec(open(FD + 'helpers.py').read())
for n, a in dict(cobalt=('#0B41C4', .42, 0, 0, .3), cobalt2=('#1c57dd', .5, 0, 0, .1), deep=('#09339B', .45, 0, 0, .2), night=('#0a1f63', .45, 0, 0, .2), chalk=('#f4f6fa', .5), chalkg=('#fbfcff', .3, 0, 0, .5), yellow=('#ffdc00', .4, 0, 0, .3), yellow2=('#f0c000', .5), yelg=('#ffdf00', .22, 0, 0, .7), red=('#c8202f', .45, 0, 0, .3), orange=('#ff7a1a', .5, 0, 0, .1),
                 chrome=('#d5d9df', .2, 1), alu=('#c4cad2', .35, .8), rubber=('#1b1f28', .75), black=('#10131c', .4), tw_w=('#fdfdfb', .85), tw_r=('#0B41C4', .8), net=('#f7f8f4', .8), card=('#fdfdfb', .75), cloth=('#ffe000', .8), clothb=('#0B41C4', .8), clothg=('#0d6b46', .8), clothin=('#c99a00', .9),
                 leafd=('#2f6a35', .7), leafa=('#4f9a45', .55), leafb=('#86c257', .55), leafc=('#35803d', .55), trunk=('#8a5d3b', .8), hedge=('#2c6433', .8), cloud=('#ffffff', .95, 0, .12), tw1=('#eef1f4', .85), tw2=('#f3d9c4', .85), tw3=('#c9d8ee', .85), tw4=('#f6e5b4', .85), glassb=('#7fa6d6', .3), glassd=('#5d86bd', .3), hill1=('#86b59a', .95), hill2=('#a9cbc4', .95),
                 water_=('#a9d3f5', .15, 0, 0, .5), bottleb=('#2a66ea', .25, 0, 0, .5), concrete=('#cfd3d8', .85), concrete2=('#b7bdc6', .85), lit=('#ffe9b0', .5, 0, 2.2), cord=('#ffdc00', .7), hard=('#a8713f', .5, 0, 0, .15), foam=('#ffd84a', .85)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    """two-tone wood"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .32; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .68; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('pine', '#e0ab6b', '#c08345', (.35, 5, 5), .45, .1); grain('pine_v', '#dba564', '#bd8143', (5, 5, .35), .5); grain('floorw', '#d9ab78', '#c08d58', (.3, 4, 4), .4, .25)
_P = {}
def tex(n, **k):
    if n not in _P: _P[n] = picmat(FD + f'tex/{n}.png', **k)
    return _P[n]
def alpha(n, emit=0):
    """chalk mark with see-through ground"""
    m = tex(n, rough=.9); nt = m.node_tree; t = [q for q in nt.nodes if q.type == 'TEX_IMAGE'][0]; b = nt.nodes['Principled BSDF']; nt.links.new(t.outputs['Alpha'], b.inputs['Alpha']); b.inputs['Emission Color'].default_value = (1, 1, 1, 1); b.inputs['Emission Strength'].default_value = emit; return m
# ---------- grass: a painted ground (picture seen from above) and real blades that take their colour from the same picture
def lawn(img, x0, x1, y0, y1, zones, h=.3, w=.05, z=0, sd=2, bright=1.0):
    """zones = [(xa, xb, ya, yb, blades per square unit)]"""
    def m_(name, tip):
        m = mat(name, '#ffffff', .75, spec=.15); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; b = nt.nodes['Principled BSDF']; t = N('ShaderNodeTexImage'); t.image = bpy.data.images.load(FD + f'tex/{img}.png', check_existing=True); t.extension = 'EXTEND'; mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; L(t.outputs[0], mx.inputs[6])
        if tip: c = N('ShaderNodeVertexColor'); c.layer_name = 'tip'; L(c.outputs[0], mx.inputs[7])
        else: mx.inputs[7].default_value = (.62, .62, .62, 1)
        L(mx.outputs[2], b.inputs['Base Color']); return m
    g = pic(x1 - x0, y1 - y0, m_('ground', 0), (x0 + x1) / 2, (y0 + y1) / 2, z); r = np.random.default_rng(sd); P = []
    for a, b, c, d, n in zones: k = int((b - a) * (d - c) * n); P.append(np.stack([r.uniform(a, b, k), r.uniform(c, d, k)], 1))
    P = np.concatenate(P).astype(np.float32); k = len(P); an = r.uniform(0, 2 * pi, k); wd = np.stack([np.cos(an), np.sin(an)], 1) * w * r.uniform(.8, 1.3, (k, 1)) / 2; hh = h * r.uniform(.6, 1.15, k); le = np.stack([-np.sin(an), np.cos(an)], 1) * (h * r.uniform(-.1, .55, k))[:, None]
    V = np.zeros((k, 5, 3), np.float32); V[:, 0, :2] = P - wd; V[:, 1, :2] = P + wd; V[:, 2, :2] = P + wd * .8 + le * .35; V[:, 3, :2] = P - wd * .8 + le * .35; V[:, 4, :2] = P + le; V[:, 2, 2] = V[:, 3, 2] = hh * .6; V[:, 4, 2] = hh; V[..., 2] += z
    me = bpy.data.meshes.new('blades'); me.vertices.add(k * 5); me.vertices.foreach_set('co', V.ravel()); o = np.arange(k)[:, None] * 5; li = np.concatenate([o + [0, 1, 2, 3], o + [3, 2, 4]], 1).ravel().astype(np.int32); me.loops.add(len(li)); me.loops.foreach_set('vertex_index', li)
    ls = (np.arange(k)[:, None] * 7 + [0, 4]).ravel().astype(np.int32); me.polygons.add(2 * k); me.polygons.foreach_set('loop_start', ls); me.polygons.foreach_set('loop_total', np.tile([4, 3], k).astype(np.int32)); me.update()
    uv = np.repeat(((P - (x0, y0)) / (x1 - x0, y1 - y0)).astype(np.float32), 7, 0); me.uv_layers.new().data.foreach_set('uv', uv.ravel()); q = r.uniform(.88, 1.12, (k, 1)) * bright; T = (np.array([.62, .62, 1.0, 1.0, 1.0, 1.0, 1.22])[None] * q).astype(np.float32); c = np.ones((k, 7, 4), np.float32); c[..., :3] = T[..., None]; me.color_attributes.new('tip', 'FLOAT_COLOR', 'CORNER').data.foreach_set('color', c.ravel())
    nn = np.zeros((k * 5, 3), np.float32); nn[:, 2] = 1; nn[:, :2] = np.repeat(le / h * .5, 5, 0); nn /= np.linalg.norm(nn, axis=1)[:, None]; me.polygons.foreach_set('use_smooth', np.ones(2 * k, bool)); me.normals_split_custom_set_from_vertices(nn); me.materials.append(m_('blade', 1)); print('blades', k); return link(bpy.data.objects.new('blades', me))
# ---------- football: 32 stitched panels
def _ico():
    p = (1 + 5 ** .5) / 2; v = np.array([(0, a, b * p) for a in (-1, 1) for b in (-1, 1)] + [(a, b * p, 0) for a in (-1, 1) for b in (-1, 1)] + [(b * p, 0, a) for a in (-1, 1) for b in (-1, 1)], float); return v / np.linalg.norm(v[0])
def _ball(g, r=1, m1='chalkg', m2='cobalt', seam='night', e=5):
    v = _ico(); D = np.linalg.norm(v[:, None] - v[None], axis=2); el = np.min(D[D > .01]); nb = [[j for j in range(12) if abs(D[i, j] - el) < .01] for i in range(12)]; FA = [([v[i] + (v[j] - v[i]) / 3 for j in nb[i]], 1) for i in range(12)]
    for i in range(12):
        for j in nb[i]:
            for k in nb[i]:
                if i < j < k and k in nb[j]: a, b, c = v[i], v[j], v[k]; FA.append(([a + (b - a) / 3, a + (b - a) * 2 / 3, b + (c - b) / 3, b + (c - b) * 2 / 3, c + (a - c) / 3, c + (a - c) * 2 / 3], 0))
    V, F, I = [], [], []; un = lambda q: q / np.linalg.norm(q); RG = ((.45, 1), (.78, 1), (.9, .998), (.96, .985), (1, .955))
    for p, k in FA:
        c = un(np.mean(p, 0)); t = np.cross(c, (0, 0, 1) if abs(c[2]) < .9 else (1, 0, 0)); t = un(t); s = np.cross(c, t); p = sorted(p, key=lambda q: math.atan2(np.dot(q, s), np.dot(q, t))); B = [un(p[i] + (p[(i + 1) % len(p)] - p[i]) * j / e) for i in range(len(p)) for j in range(e)]; n = len(B); o = len(V); V.append(c * r)
        for q, h in RG: V += [un(c + (b - c) * q) * r * h for b in B]
        F += [(o, o + 1 + i, o + 1 + (i + 1) % n) for i in range(n)]; I += [k] * n
        for q in range(len(RG) - 1): F += [(o + 1 + q * n + i, o + 1 + (q + 1) * n + i, o + 1 + (q + 1) * n + (i + 1) % n, o + 1 + q * n + (i + 1) % n) for i in range(n)]; I += [2 if q == len(RG) - 2 else k] * n
    o = mesh([tuple(q) for q in V], F, m1, g, smooth=True); [o.data.materials.append(_m(q)) for q in (m2, seam)]; o.data.polygons.foreach_set('material_index', I)
# ---------- things a coach carries
def _cone(g, m='orange', h=2.6, r=.95):
    rrect(r * 2.5, r * 2.5, .35, .16, m, 0, 0, 0, g, bev=.05); lathe([(r, .16), (r * .96, .2), (r * .26, h - .08), (r * .2, h), (r * .12, h), (r * .1, h - .1), (0, h - .12)], 0, 0, 0, m, g, 40); f = lambda z: r * .96 + (r * .26 - r * .96) * (z - .2) / (h - .28) + .012; lathe([(f(h * .42), h * .42), (f(h * .66), h * .66)], 0, 0, 0, 'chalk', g, 40)
def _disc(g, m='yellow'): lathe([(1.0, 0), (1.02, .05), (.52, .52), (.44, .56), (.36, .54), (.36, .48), (.9, .03)], 0, 0, 0, m, g, 40)
def _discs(g, n=9, ms=('yellow', 'orange', 'cobalt2')): 
    q = random.Random(3)
    for i in range(n): o = grp(q.uniform(-.05, .05), q.uniform(-.05, .05), i * .15, g, (q.uniform(-.03, .03), q.uniform(-.03, .03), 0)); _disc(o, ms[i % len(ms)])
def _bottle(g, m='bottleb', cap='yellow', img=None):
    lathe([(0, 0), (.62, 0), (.7, .08), (.7, 1.5), (.64, 1.7), (.6, 1.95), (.64, 2.2), (.7, 2.4), (.7, 3.0), (.62, 3.25), (.5, 3.35)], 0, 0, 0, m, g, 36); lathe([(.56, 3.3), (.58, 3.34), (.58, 3.72), (.5, 3.84), (.3, 3.9), (.24, 4.1), (.28, 4.14), (.28, 4.4), (.2, 4.46), (0, 4.46)], 0, 0, 0, cap, g, 32)
    for z in (.25, 1.4): torus(.705, .03, 0, 0, z, 'chalk', g, k=6, seg=36)
    n = 16; surf([[(.715 * math.sin(a), -.715 * math.cos(a), z) for z in (.42, 1.22)] for a in [(-.9 + 1.8 * i / n) for i in range(n + 1)]], 'chalk', g)
def _crate(g, w=5.2, d=2.4, h=1.5):
    """carrier with six bottles"""
    for y in (-d / 2, d / 2): box(w, .16, .5, 0, y, .1, 'yellow', .05, g); box(w, .16, .34, 0, y, h - .3, 'yellow', .05, g)
    for x in (-w / 2 + .08, w / 2 - .08): box(.16, d, .5, x, 0, .1, 'yellow', .05, g); box(.16, d, .34, x, 0, h - .3, 'yellow', .05, g)
    for x in (-w / 2 + .1, 0, w / 2 - .1):
        for y in (-d / 2, d / 2): box(.24, .2, h, x, y, .02, 'yellow', .05, g)
    box(w, d, .12, 0, 0, .06, 'yellow2', .03, g); tube([(-w / 2, 0, h - .1), (-w / 2, 0, 4.6), (-w * .42, 0, 5.1), (w * .42, 0, 5.1), (w / 2, 0, 4.6), (w / 2, 0, h - .1)], .11, 'chrome', g); cyl(.2, 1.7, -.85, 0, 5.12, 'black', g, rot=(0, pi / 2, 0))
    for i in range(6): o = grp((i % 3 - 1) * 1.68, (i // 3 - .5) * 1.15, .18, g, (0, 0, i * .7)); o.scale = [.8] * 3; _bottle(o, *(('bottleb', 'yellow'), ('chalkg', 'cobalt'), ('yelg', 'cobalt'))[(i * 2 + i // 3) % 3])
def _whistle(g, m='yelg', r=1.0, t=1.0):
    """pea whistle, lying with its side up would be rot=(pi/2,0,0); built standing on its belly, mouthpiece to +X"""
    P = [(math.cos(a), math.sin(a)) for a in np.linspace(.5 * pi, 1.92 * pi, 30)] + [(1.05, .1), (1.3, .2), (2.55, .24), (2.62, .3), (2.62, .78), (2.55, .86), (1.62, .92), (1.55, .62), (1.02, .48), (.96, 1.02), (.6, 1.06)]; q = grp(0, t / 2, r, g, (pi / 2, 0, 0)); poly([(a * r, b * r) for a, b in P[::1]], t, m, 0, 0, 0, q, bev=.1)
    cyl(.62, .05, 0, 0, t - .01, 'yellow2', q, bev=.02); cyl(.5, .06, 0, 0, t + .005, m, q, bev=.03); ball(.42, .55, .52, t / 2, 'orange', q, seg=16); box(.08, .4, .3, 2.6, .52, t / 2 - .15, 'black', 0, q); box(.5, .03, t * .72, 1.28 * r, .59 * r, t * .14, 'black', 0, q, (0, 0, .25))
    torus(.3, .07, -1.2, .35, t / 2, 'chrome', q, seg=28, k=8); cyl(.13, .5, -.95, .3, t / 2, m, q, rot=(0, -pi / 2, 0), bev=.04)
def _watch(g, sec=8):
    """stopwatch lying on its back, 12 o'clock to +Y"""
    cyl(1.5, .5, 0, 0, 0, 'cobalt', g, seg=72, bev=.14); torus(1.38, .1, 0, 0, .5, 'chrome', g, seg=72, k=10); n = 48; flat([(1.3 * math.cos(2 * pi * i / n), 1.3 * math.sin(2 * pi * i / n)) for i in range(n)], tex('watch', rough=.3), .53, g); cyl(.24, .42, 0, 1.85, .26, 'chrome', g, rot=(pi / 2, 0, 0)); cyl(.32, .3, 0, 2.1, .26, 'yellow', g, rot=(pi / 2, 0, 0), bev=.06)
    for s in (-1, 1): o = grp(0, 0, .26, g, (0, 0, s * .62)); cyl(.17, .4, 0, 1.82, 0, 'chrome', o, rot=(pi / 2, 0, 0))
    torus(.42, .07, 0, 2.42, .26, 'chrome', g, seg=36, k=8); a = -sec / 60 * 2 * pi; h = grp(0, 0, .56, g, (0, 0, a)); box(.07, 1.35, .03, 0, .42, 0, 'red', .01, h); cyl(.13, .08, 0, 0, 0, 'red', h)
def _board(g, w=3.7, h=4.9, n=7, top='f0'):
    """clipboard with a stack of sheets, lying flat, clip to +Y"""
    rrect(w, h, .3, .16, 'hard', 0, 0, 0, g, bev=.05); q = random.Random(2)
    for i in range(n): rrect(w - .5, h - .75, .05, .02, 'card', q.uniform(-.05, .05), -.18 + q.uniform(-.04, .04), .165 + i * .024, g, (0, 0, q.uniform(-.02, .02)), 0, 2)
    pic(w - .5, h - .75, tex(top, rough=.7), 0, -.18, .17 + n * .024, g); _clip(g, h)
def _clip(g, h): 
    rrect(1.9, .62, .18, .16, 'chrome', 0, h / 2 - .3, .16, g, bev=.05); rrect(1.3, .8, .3, .1, 'chrome', 0, h / 2 - .02, .3, g, bev=.04); tube([(-.42, h / 2 + .28, .36), (-.35, h / 2 + .5, .4), (.35, h / 2 + .5, .4), (.42, h / 2 + .28, .36)], .06, 'chrome', g)
def _netbag(g, R=2.35, H=4.6):
    """net bag full of footballs, gathered at the top"""
    B = [(-.98, -.72, 1.0), (1.02, -.6, 1.0), (0, .98, 1.0), (-.05, -1.05, 2.62), (-1.05, .5, 2.7), (1.05, .55, 2.66), (.05, .02, 4.15)]
    for i, (x, y, z) in enumerate(B): o = link(bpy.data.objects.new('b', PRO['ball' if i != 3 else 'bally']), g, (x, y, z), (i * 1.3 + .4, i * .7, i * 2.1)); o.scale = [1.0] * 3
    pr = curve([(.35, -.02), (1.2, -.03), (1.88, .35), (2.13, 1.05), (2.13, 1.9), (2.06, 2.7), (1.82, 3.5), (1.3, 4.5), (.72, 5.15), (.2, 5.6), (.14, 5.75), (.34, 6.1)], 8); pr = np.array(pr); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]); t = np.linspace(0, d[-1], 70); rr = np.interp(t, d, pr[:, 0]); zz = np.interp(t, d, pr[:, 1]); L = []
    for s in (-1, 1):
        for k in range(18): a = 2 * pi * k / 18 + s * np.linspace(0, 3.3, 70); L.append(np.stack([rr * np.cos(a), rr * np.sin(a), zz + .02], 1))
    rods(L, .032, 'net', 5, parent=g); torus(.2, .09, 0, 0, 5.68, 'cobalt', g, k=8, seg=24); rods([dense([(.1, -.1, 5.7), (.6, -.5, 5.9), (1.2, -.9, 5.2), (1.5, -1.6, 4.0), (1.9, -1.9, 2.8)], .1), dense([(0, -.1, 5.7), (.3, -.7, 6.1), (.6, -1.4, 5.3), (.7, -1.95, 4.3), (.6, -2.3, 3.3)], .1)], .06, 'cobalt', 6, parent=g)
# ---------- pitch furniture
def _bench(g, w=15, seat=3.5):
    for y in (-1.0, 0, 1.0): box(w, .88, .28, 0, y, seat - .28, 'pine', .07, g)
    for i, z in enumerate((seat + 1.35, seat + 2.4)): o = box(w, .24, .86, 0, 1.75 + i * .16, z, 'pine', .07, g, (-.13, 0, 0))
    for x in (-w / 2 + 1.4, 0, w / 2 - 1.4):
        rods([dense([(x, -1.35, .05), (x, -1.25, 1.6), (x, -1.2, seat - .5), (x, -.9, seat - .36), (x, 1.0, seat - .36), (x, 1.62, seat + .1), (x, 1.9, seat + 1.8), (x, 2.12, seat + 3.3)], .15)], .15, 'cobalt', 10, parent=g); rods([dense([(x, 1.75, .05), (x, 1.5, 1.6), (x, 1.2, seat - .4)], .15)], .15, 'cobalt', 10, parent=g); rods([[(x, -1.27, 1.2), (x, 1.56, 1.2)]], .1, 'cobalt', 8, parent=g)
        for y in (-1.35, 1.75): cyl(.3, .12, x, y, 0, 'night', g)
        for y in (-1.0, 0, 1.0): ball(.09, x, y, seat + .01, 'chrome', g, (1, 1, .4), 12)
    rods([[(-w / 2 + 1.4, 1.56, 1.2), (w / 2 - 1.4, 1.56, 1.2)]], .09, 'cobalt', 8, parent=g)
def flag(x, y, h=8.6, m='yellow', z=0):
    """corner flag; wave it with g['w'](f, wind)"""
    g = grp(x, y, z); n = 9
    for i in range(n): cyl(.14, h / n + .002, 0, 0, i * h / n, 'chalk' if i % 2 == 0 else 'cobalt', g, bev=0, seg=20)
    ball(.24, 0, 0, h + .1, 'yellow', g, seg=18); cyl(.42, .16, 0, 0, 0, 'cobalt', g); W, H = 3.5, 2.5; NX, NZ = 20, 8; o = surf([[(i / NX * W, 0, j / NZ * H) for j in range(NZ + 1)] for i in range(NX + 1)], m, g, .035); u = np.arange(NX + 1) / NX; v = np.arange(NZ + 1) / NZ; U, VV = np.meshgrid(u, v, indexing='ij')
    def wave(f, wind=1.):
        t = f * .42; A = .16 + 1.0 * wind; y_ = A * U ** .8 * np.sin(U * 7.5 - t + VV * .8) + .12 * wind * U * np.sin(U * 13 - t * 1.7 + VV * 2); dr = (1 - wind) * 1.5 * U ** 1.3; sq = 1 - .10 * wind - (1 - wind) * .28; hh = H * (1 - .5 * U)
        co = np.stack([.12 + U * W * sq, y_, h - H - .1 + (H - hh) / 2 + VV * hh - dr + .16 * wind * U * np.sin(t * .6)], 2); o.data.vertices.foreach_set('co', co.astype(np.float32).ravel()); o.data.update()
    return g, wave
def goal(x, y, w=16, h=6.6, d=4.6, z=0, rot=0, r=.2, cell=.62):
    g = grp(x, y, z, None, (0, 0, rot)); a = w / 2; rods([dense([(-a, 0, 0), (-a, 0, h * .5), (-a, 0, h)], .4)], r, 'chalkg', 14, parent=g); rods([dense([(a, 0, 0), (a, 0, h * .5), (a, 0, h)], .4)], r, 'chalkg', 14, parent=g); rods([[(-a - r, 0, h), (a + r, 0, h)]], r, 'chalkg', 14, parent=g)
    for s in (-1, 1): rods([dense([(s * a, .1, h), (s * a, 1.4, h - .15), (s * a, d * .8, h * .42), (s * a, d, .1)], .3), np.array([(s * a, 0, .1), (s * a, d, .1)])], .09, 'chalk', 8, parent=g)
    rods([[(-a, d, .1), (a, d, .1)]], .09, 'chalk', 8, parent=g); prof = np.array(curve([(.1, h), (1.4, h - .2), (d * .8, h * .42), (d, .1)], 10)); dd = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(prof, axis=0), axis=1))]); L = []; sag = lambda q: .22 * np.sin(np.pi * np.clip(q, 0, 1))
    for i in range(int(w / cell) + 1): X = -a + i * cell; L.append(np.stack([np.full(len(prof), X), prof[:, 0] + sag(dd / dd[-1]), prof[:, 1]], 1))
    for k in range(int(dd[-1] / cell) + 1): q = k * cell; X = np.linspace(-a, a, 9); L.append(np.stack([X, np.full(9, np.interp(q, dd, prof[:, 0]) + sag(q / dd[-1])), np.full(9, np.interp(q, dd, prof[:, 1]))], 1))
    for s in (-1, 1):
        for k in range(int(h / cell)): Z = .1 + k * cell; Y = np.interp(Z, prof[::-1, 1], prof[::-1, 0]); L.append(np.array([(s * a, 0, Z), (s * a, Y, Z)]))
        for k in range(1, int(d / cell) + 1): Y = k * cell; Z = np.interp(Y, prof[:, 0], prof[:, 1]); L.append(np.array([(s * a, Y, .1), (s * a, Y, Z)]))
    rods(L, .024, 'net', 4, parent=g); return g
def hoarding(x, y, img, w=11, h=2.45, rot=0, z=0):
    g = grp(x, y, z, None, (0, 0, rot)); box(w, .22, h, 0, 0, .12, 'chalk', .05, g); pic(w - .16, h - .16, tex(img, rough=.55), 0, -.125, .12 + h / 2, g, (pi / 2, 0, 0)); [box(.2, 1.2, .16, s * (w / 2 - 1), .4, 0, 'night', .03, g) for s in (-1, 1)]; [rods([[(s * (w / 2 - 1), .12, h * .8), (s * (w / 2 - 1), .9, .1)]], .06, 'night', 6, parent=g) for s in (-1, 1)]; return g
# ---------- trees, hedge, clouds, hills, Hong Kong towers
def _leaves(g, blobs, n, ms=('leafa', 'leafb', 'leafc'), s=.2, sd=2):
    q = random.Random(sd); V, F, I = [], [], []; W = [b[3] ** 2 for b in blobs]
    for b in blobs: ball(b[3] * .93, b[0], b[1], b[2], 'leafd', g, (1, 1, b[4] if len(b) > 4 else .92), 20)
    for i in range(n):
        b = q.choices(blobs, W)[0]; z = q.uniform(-.75, 1); a = q.uniform(0, 6.283); r = math.sqrt(1 - z * z); nn = Vector((r * math.cos(a), r * math.sin(a), z)); t = nn.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); bb = nn.cross(t); sz = (1, 1, b[4] if len(b) > 4 else .92)
        p = nn * b[3] * q.uniform(.95, 1.1); c = Vector((b[0] + p.x * sz[0], b[1] + p.y * sz[1], b[2] + p.z * sz[2])); up = nn * s * .5; k = len(V); V += [tuple(c - t * s), tuple(c - bb * s * .45 + up * .5), tuple(c + t * s + up), tuple(c + bb * s * .45 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(0 if z < .1 and q.random() < .6 else (1 if z > .3 and q.random() < .65 else q.choice((0, 0, 2))))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def _tree(g, k=0):
    if k == 0: B = [(0, 0, 6.6, 2.3), (1.7, .2, 5.6, 1.6), (-1.7, .1, 5.7, 1.7), (.3, -1.2, 5.3, 1.5), (.2, .3, 8.2, 1.6), (-.9, -.6, 7.6, 1.4)]; H = 5
    if k == 1: B = [(0, 0, 6.2, 1.9, 1.35), (.2, 0, 8.2, 1.3, 1.3), (-.6, -.5, 4.7, 1.4), (.9, .3, 4.9, 1.3)]; H = 4
    if k == 2: B = [(0, 0, 4.6, 2.1, .8), (1.9, 0, 4.1, 1.4, .8), (-1.8, .2, 4.2, 1.5, .8), (.4, -1.0, 3.9, 1.3, .8)]; H = 3.4
    lathe([(.55, 0), (.34, .4), (.26, 1.4), (.24, H)], 0, 0, 0, 'trunk', g, 16); _leaves(g, B, 1500, s=.26, sd=k + 3)
def _hedge(g, w=8, h=2.2, d=1.6):
    q = random.Random(5); box(w, d * .85, h * .94, 0, 0, 0, 'hedge', .2, g); V, F, I = [], [], []
    for i in range(1500):
        f = q.choices((0, 1), (h, d))[0]; x = q.uniform(-w / 2, w / 2); p, n = (Vector((x, -d / 2 * .87, q.uniform(.05, h))), Vector((0, -1, .3))) if f == 0 else (Vector((x, q.uniform(-d / 2, d / 2) * .9, h * .95)), Vector((0, 0, 1))); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); s = .2; p += n * q.uniform(0, .12); up = n * q.uniform(.05, .2); k = len(V); V += [tuple(p - t * s), tuple(p - b * s * .5 + up * .5), tuple(p + t * s + up), tuple(p + b * s * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.choice((0, 0, 1, 2)) if f == 0 else q.choice((0, 1, 1)))
    o = mesh(V, F, 'leafa', g); [o.data.materials.append(M[m]) for m in ('leafb', 'leafc')]; o.data.polygons.foreach_set('material_index', I)
def _cloud(g, k=0):
    for x, y, z, r in (((0, 0, 0, 2.2), (2.3, .2, -.4, 1.6), (-2.4, 0, -.3, 1.7), (4.0, .3, -.8, 1.0), (-4.1, .2, -.8, 1.1), (1.1, -.4, .9, 1.5)), ((0, 0, 0, 1.6), (1.8, 0, -.3, 1.2), (-1.7, 0, -.4, 1.1), (3.1, 0, -.6, .7)))[k]: ball(r, x, y, max(z, -1.6 + r * .8), 'cloud', g, (1.15, .8, .82), 28)
def _tower(g, w=4.2, d=3.4, h=20, m='tw1', gl='glassb', bay=3, lit=None, sd=1):
    """Hong Kong housing tower: bays, window grid, rooftop tank"""
    q = random.Random(sd); box(w, d, h, 0, 0, 0, m, .08, g); st = w / bay; Q, L = [], []
    for i in range(bay):
        x = -w / 2 + st * (i + .5); box(st * .62, .4, h - .8, x, -d / 2 - .1, .4, m, .04, g)
        for k in range(int((h - 1.4) / .82)): z = .8 + k * .82; (L if lit and q.random() < .42 else Q).append([(x - st * .23, -d / 2 - .315, z), (x + st * .23, -d / 2 - .315, z), (x + st * .23, -d / 2 - .315, z + .46), (x - st * .23, -d / 2 - .315, z + .46)])
    for s in (-1, 1):
        for k in range(int((h - 1.4) / .82)):
            z = .8 + k * .82; X = s * (w / 2 + .012)
            for y0 in (-d * .3, d * .12): (L if lit and q.random() < .35 else Q).append([(X, y0, z), (X, y0 + d * .2, z), (X, y0 + d * .2, z + .46), (X, y0, z + .46)][::s])
    quads(Q, gl, g)
    if L: quads(L, lit, g)
    box(w * .9, d * .8, .3, 0, 0, h, m, .05, g); box(w * .3, d * .4, 1.1, -w * .15, 0, h, m, .05, g); cyl(.4, .8, w * .22, 0, h + .3, m, g); cyl(.05, 2.4, -w * .15, 0, h + 1.1, 'alu', g, bev=0)
def ridge(y, pts, m, z=0, d=6):
    """soft hills: silhouette with a rounded front"""
    P = curve(pts, 10); surf([[(x, y - d * (1 - t), z + h * math.sqrt(max(0, 1 - (1 - t) ** 2))) for t in (0, .1, .25, .45, .7, 1)] for x, h in P], m)
# ---------- shirt and boots
def _shirt(g, k):
    """child's shirt on a hanger; hook point = origin, front to -Y"""
    main, trim = ('clothg', 'clothg') if k == 1 else ('cloth', 'clothb'); W, H = 1.62, 2.55; nu, nv = 26, 20; q = random.Random(k * 7); ph = [q.uniform(0, 6) for _ in range(4)]; top = -.62
    def P(u, v, s):
        a = abs(u); sh = top - .34 * a ** 1.25 - (.32 if s < 0 else .12) * max(0, 1 - (a / .3) ** 2) ** .8; w = W / 2 * (1 - .06 * math.sin(pi * v) + .05 * v); z = sh + (top - H - sh) * v + (.05 * math.sin(u * 5 + ph[0]) * v ** 2); e = math.sqrt(max(0, 1 - a ** 2.6)); fo = v ** 1.2 * (.075 * math.sin(u * 8 + ph[1]) + .04 * math.sin(u * 15 + ph[2])) + .03 * math.sin(v * 9 + u * 4 + ph[3]) * (1 - a); return (u * w, s * (.2 + .12 * math.sin(pi * min(1, v * 1.3))) * e + fo * e * (1 if s < 0 else -.4), z)
    U = [(-math.cos(pi * i / nu)) for i in range(nu + 1)]; V = [j / nv for j in range(nv + 1)]; surf([[P(u, v, -1) for v in V] for u in U], tex(f'j{k}', rough=.85), g, uv=lambda i, j: (.5 + U[i] / 2, 1 - V[j])); surf([[P(u, v, 1) for v in V] for u in U[::-1]], main if k == 1 else 'clothb', g)
    surf([[P(u, 1, s) if t == 0 else tuple(np.array(P(u, 1, s)) + (0, -s * .03, .12)) for t in (0, 1)] for s in (-1, 1) for u in U[::-s]], 'clothin', g)
    for s in (-1, 1):   # sleeves
        a0 = np.array([s * W / 2 * .9, 0, top - .62]); dr = np.array([s * .62, -.04, -.6]); dr /= np.linalg.norm(dr); pv = np.array([dr[2], 0, -dr[0]]) * -s; R = []
        for i in range(8): t = i / 7; c = a0 + dr * (.82 * t - .12); rr = .40 - .02 * t; R.append([tuple(c + pv * rr * math.cos(b) + np.array([0, 1, 0]) * (.2 + .03 * math.sin(3 * b + ph[0]) * t) * math.sin(b)) for b in [2 * pi * j / 20 for j in range(21)]])
        surf(R[:7], 'clothg' if k == 1 else 'cloth', g, .02); surf([[tuple(np.array(p) * (1.0, 1.04, 1)) for p in r] for r in R[6:]], trim, g, .035)
    rods([np.array([P(u, 0, -1) for u in np.linspace(-.31, .31, 14)] + [P(u, 0, 1) for u in np.linspace(.31, -.31, 14)])], .055, trim, 8, closed=True, parent=g)
    rods([dense([(.0, 0, -.62), (0, 0, -.3), (.12, 0, -.12), (.1, 0, .04), (-.02, 0, .08), (-.12, 0, -.02)], .04)], .03, 'chrome', 6, parent=g); rods([dense([(-W * .36, .02, -.86), (-.2, .02, -.68), (0, .02, -.6), (.2, .02, -.68), (W * .36, .02, -.86)], .05)], .07, 'pine', 8, parent=g)
def _boot(g, m='chalkg', m2='cobalt', side=1):
    """football boot, toe to -Y, 2.3 long"""
    S = [(0, .32, .5, .92, .1), (.06, .42, .6, 1.0, .06), (.2, .47, .62, 1.0, .02), (.36, .45, .56, .92, .06), (.5, .5, .6, .78, .1), (.66, .58, .66, .62, .06), (.8, .55, .6, .5, .02), (.92, .4, .42, .38, .04), (.98, .22, .24, .26, .1), (1, .06, .06, .16, .14), (1.004, .0, .0, .02, .2)]; L = 2.3; R = []; n = 22
    for t, wb, wm, h, z0 in S:
        row = []; off = side * .07 * math.sin(pi * t) 
        for j in range(n + 1): a = 2 * pi * j / n; c, s = math.cos(a), math.sin(a); wx = (wb if s < 0 else wm * (1 - .25 * max(0, s))) * .98; row.append((off + wx * (abs(c) ** .75) * (1 if c > 0 else -1), L / 2 - t * L, .2 + z0 + (h * .5 + h * .5 * (abs(s) ** .8) * (1 if s > 0 else -1))))
        R.append(row)
    A = np.array(R); fine = []
    for j in range(n + 1): c = np.array(curve([tuple(p) for p in A[:, j]], 4)); fine.append(c)
    surf([[tuple(p) for p in r] for r in np.array(fine).transpose(1, 0, 2)], m, g); out_ = [(side * .07 * math.sin(pi * t) + s * wb * 1.0, L / 2 - t * L) for s, q in ((1, S), (-1, S[::-1])) for t, wb, *_ in q]; poly(out_[::-1], .14, m2, 0, 0, .16, g, bev=.05)
    for x, y in ((.24, .8), (-.24, .8), (.28, -.2), (-.28, -.2), (.3, -.62), (-.3, -.62), (0, -.92)): cyl(.09, .2, x + side * .05, y, 0, 'black', g, .12, 12)
    o = ball(1, 0, .72, 1.18, 'night', g, (.33, .46, .09), 20); torus(1, .16, 0, .72, 1.17, m2, g, seg=36, k=10).scale = (.36, .5, .5)
    for i in range(4): t = .42 + i * .075; y = L / 2 - t * L; z = np.interp(t, [q[0] for q in S], [q[3] + q[4] for q in S]) + .2; rods([dense([(-.27, y + .06, z - .1), (0, y, z + .035), (.27, y - .06, z - .1)], .05)], .04, m2, 6, parent=g)
    for s in (-1, 1): poly([(0, 0), (.5, .05), (1.0, .62), (.78, .62), (.42, .28), (.1, .24)], .03, m2, s * .54 + side * .05, .35, .42, g, (pi / 2, 0, -pi / 2 if s < 0 else pi / 2), .01) if False else None
# ---------- papers that fly
NPX, NPY = 7, 9
class Paper:
    """sheet that bends in the air. at(pos, rot, bend, phase)"""
    def __init__(s, img, w=2.5, h=3.4):
        s.w, s.h = w, h; s.o = surf([[((i / NPX - .5) * w, (.5 - j / NPY) * h, 0) for j in range(NPY + 1)] for i in range(NPX + 1)], tex(img, rough=.75), None, .014, lambda i, j: (i / NPX, 1 - j / NPY), 'card'); s.U, s.V = np.meshgrid(np.arange(NPX + 1) / NPX - .5, .5 - np.arange(NPY + 1) / NPY, indexing='ij')
    def at(s, pos, rot, bend=0., ph=0., pin=0.):
        z = pin * (.5 - s.V) ** 2 * (1 + .35 * np.sin(s.U * 7 + ph)) + bend * (.55 * np.sin(s.V * 4.2 + ph) + .28 * np.sin(s.U * 5 + s.V * 3 + ph * 1.4)); k = np.sqrt(np.maximum(.55, 1 - (bend * 1.1) ** 2 * .5)); s.o.data.vertices.foreach_set('co', np.stack([s.U * s.w, s.V * s.h * k, z], 2).astype(np.float32).ravel()); s.o.data.update(); s.o.location = pos; s.o.rotation_euler = rot
def stock(*names):
    """build only the models a shot needs"""
    A = dict(ball=(_ball,), bally=(_ball, 1, 'yelg', 'night', 'night'), ballk=(_ball, 1, 'chalkg', 'black', 'black'), cone=(_cone,), coneb=(_cone, 'cobalt2'), disc=(_disc,), discs=(_discs,), bottle=(_bottle,), bottlew=(_bottle, 'chalkg', 'cobalt'), bottley=(_bottle, 'yelg', 'cobalt'), crate=(_crate,), whistle=(_whistle,), watch=(_watch,), board=(_board,), netbag=(_netbag,), bench=(_bench,), tree0=(_tree, 0), tree1=(_tree, 1), tree2=(_tree, 2), hedge=(_hedge,), cloud0=(_cloud, 0), cloud1=(_cloud, 1),
             towA=(_tower, 4.2, 3.4, 22, 'tw1', 'glassb', 3), towB=(_tower, 5.2, 3.4, 17, 'tw2', 'glassd', 4), towC=(_tower, 3.6, 3.4, 26, 'tw3', 'glassd', 3), towD=(_tower, 5.0, 3.6, 19, 'tw4', 'glassb', 4), bootL=(_boot, 'chalkg', 'cobalt', -1), bootR=(_boot, 'chalkg', 'cobalt', 1), bootLy=(_boot, 'cobalt', 'yellow', -1), bootRy=(_boot, 'cobalt', 'yellow', 1))
    for n in names:
        if n == 'netbag': stock('ball', 'bally')
        proto(n, *A[n])
def light_cheaply():
    """call just before run(): lamps light the set, small glowing things only glow"""
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
