"""BestBits film: a podcast studio at night that turns into a yellow stage. Black, canary, white paper, one coral accent, walnut and night blue.
The long white ribbon printed with black bars is one hour of talk. Yellow stretches = the good bits. A model is built once, fused into one mesh, then placed with put()."""
import numpy as np
BB = '/home/claude/biz/films/bestbits/'; UN = BB + 'fonts/un8.ttf'; IT = BB + 'fonts/it8.ttf'; UP = (pi / 2, 0, 0)
exec(open(BB + 'helpers.py').read())
for n, a in dict(sun=('#FFCB00', .42, 0, 0, .25), sund=('#e0a800', .5), ink=('#101216', .42, 0, 0, .3), inkm=('#17191e', .75), ink2=('#2b2f37', .6), grill=('#0a0b0d', .8), coral=('#ff4f3b', .42, 0, 0, .3), pap=('#fffdf6', .7), pure=('#fbfaf5', .5, 0, 0, .15), foamk=('#23262e', .95), foamk2=('#2f333d', .95), foamy=('#f2bd00', .95), wallb=('#1d5470', .92), wallb2=('#174761', .9), wally=('#ffc800', .92, 0, .28),
                 chrome=('#d9dde2', .2, 1), alu=('#c3c8ce', .34, .85), alud=('#878d96', .42, .8), brs=('#d9a441', .28, 1), rub=('#1a1b1f', .8), tape=('#5a3322', .35, 0, 0, .4), leat=('#24262c', .5, 0, 0, .25), rug1=('#1b3147', .98), rug2=('#f4c21a', .98), rug3=('#24405a', .98), leafa=('#3f8a58', .5), leafb=('#8fc06a', .5), pot=('#f6efe0', .5), coffee=('#3a2116', .2), warmw=('#ffe6b8', .5, 0, 5), ledg=('#5fe08a', .4, 0, 3), ledo=('#ffc400', .4, 0, 3), ledr=('#ff5a47', .4, 0, 3), blank=('#0b0d10', .28), sk=('#2f77a0', .6)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2, p=(.32, .68)):
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    cr.color_ramp.elements[0].position = p[0]; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = p[1]; cr.color_ramp.elements[1].color = lin(c1); L(tc.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('nut', '#a8693c', '#7d4825', (.35, 4, 4), .42, .2); grain('nutv', '#a8693c', '#7d4825', (4, 4, .35), .45, .15); grain('plank', '#7a4c30', '#56321f', (.25, 3.2, 3.2), .5, .12); grain('oak', '#d9ab72', '#c08d55', (.35, 4, 4), .5, .1)
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(BB + f'tex/{n}.png', **k)
    return _P[key]
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
AX = (0, pi / 2, 0)   # rot that turns a standing cylinder to lie along X
def rev(pts, x, y, z, m, g, seg=48, rot=(0, 0, 0)):
    """turned shape without lids: rings, lampshades, cones"""
    t = np.linspace(0, 2 * pi, seg + 1); q = grp(x, y, z, g, rot); return surf([[(r * math.cos(a), r * math.sin(a), h) for r, h in pts] for a in t], m, q)
# ---------- the ribbon: paper on a fixed path; L = how much of it has come out. The print moves with the paper
def ribmat(gold='gold_hook', glow=.35):
    """white paper, black bars, stretches that can turn yellow; returns (material, value input 0..1)"""
    m = bpy.data.materials.new('rib'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .55; b.inputs['Specular IOR Level'].default_value = .25
    im = []
    for n in ('wave', gold): t = N('ShaderNodeTexImage'); t.image = bpy.data.images.load(BB + f'tex/{n}.png'); im.append(t)
    im[1].image.colorspace_settings.name = 'Non-Color'; v = N('ShaderNodeValue'); v.outputs[0].default_value = 0; mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L(im[1].outputs[0], mu.inputs[0]); L(v.outputs[0], mu.inputs[1])
    a = N('ShaderNodeMix'); a.data_type = 'RGBA'; a.inputs[6].default_value = lin('#fffcf4'); a.inputs[7].default_value = lin('#ffc800'); L(mu.outputs[0], a.inputs[0]); c = N('ShaderNodeMix'); c.data_type = 'RGBA'; c.blend_type = 'MULTIPLY'; c.inputs[0].default_value = 1; L(a.outputs[2], c.inputs[6]); L(im[0].outputs[0], c.inputs[7]); L(c.outputs[2], b.inputs['Base Color'])
    L(c.outputs[2], b.inputs['Emission Color']); g = N('ShaderNodeMath'); g.operation = 'MULTIPLY'; g.inputs[1].default_value = glow; L(mu.outputs[0], g.inputs[0]); L(g.outputs[0], b.inputs['Emission Strength']); return m, v.outputs[0]
class Ribbon:
    def __init__(s, P, W, w, m, ulen=128., thick=.03):
        s.P, s.W, s.w, s.ulen = np.asarray(P, float), np.asarray(W, float), w, ulen; n = s.n = len(P); s.S = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(s.P, axis=0), axis=1))]); s.total = s.S[-1]
        s.o = mesh([(0, 0, 0)] * (2 * n), [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n - 1)], m, smooth=True); s.me = s.o.data; s.uv = s.me.uv_layers.new(); s.li = np.empty(len(s.me.loops), np.int32); s.me.loops.foreach_get('vertex_index', s.li); d = s.o.modifiers.new('s', 'SOLIDIFY'); d.thickness = thick; d.offset = 0; s.set(s.total)
    def at(s, x): return np.stack([np.interp(x, s.S, s.P[:, k]) for k in range(3)], -1), np.stack([np.interp(x, s.S, s.W[:, k]) for k in range(3)], -1)
    def set(s, L, sway=None):
        x = np.minimum(s.S, L); P, W = s.at(x)
        if sway is not None: P = P + sway(x, P)
        v = np.stack([P - W * s.w / 2, P + W * s.w / 2], 1).reshape(-1, 3).astype(np.float32); s.me.vertices.foreach_set('co', v.ravel()); u = np.repeat((L - x) / s.ulen, 2); w = np.tile([0., 1.], s.n); s.uv.data.foreach_set('uv', np.stack([u[s.li], w[s.li]], 1).ravel().astype(np.float32)); s.me.update()
def even(P, step=.12):
    P = np.asarray(P, float); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); t = np.linspace(0, d[-1], max(3, int(d[-1] / step))); return np.stack([np.interp(t, d, P[:, i]) for i in range(P.shape[1])], 1)
# ---------- microphone: head up along +Z, origin in the middle of the body
def _mic(g, body='sun', r=.62):
    H = [(r * .98, 0), (r * 1.02, .3), (r * 1.02, .95), (r * .92, 1.35), (r * .62, 1.62), (0, 1.72)]; prof = np.array(C(H, 8)); lathe([(a * .93, b) for a, b in prof], 0, 0, 0, 'grill', g, 40)
    rods([np.stack([prof[:, 0] * math.cos(a), prof[:, 0] * math.sin(a), prof[:, 1]], 1) for a in np.linspace(0, 2 * pi, 31)[:-1]], .017, 'chrome', 4, parent=g)
    z = np.linspace(.08, 1.6, 13); rr = np.interp(z, prof[:, 1], prof[:, 0]); t = np.linspace(0, 2 * pi, 41)[:-1]; rods([np.stack([q * np.cos(t), q * np.sin(t), 0 * t + h], 1) for q, h in zip(rr, z)], .017, 'chrome', 4, True, g)
    torus(r * 1.02, .07, 0, 0, .0, 'chrome', g, k=10, seg=44); torus(r * 1.04, .045, 0, 0, .92, 'chrome', g, k=8, seg=44)
    lathe(C([(r * .96, -.02), (r * .98, -.3), (r * .98, -1.7), (r * .8, -2.1), (r * .5, -2.25), (0, -2.26)][::-1], 6), 0, 0, 0, body, g, 40); cyl(r * .3, .3, 0, 0, -2.5, 'chrome', g, seg=20)
    cyl(.13, .06, 0, -r * .955, -.75, 'ink', g, rot=UP, seg=20); cyl(.07, .1, 0, -r * .955, -1.15, 'coral', g, rot=UP, seg=16)
def _shock(g, r=.62):
    """elastic mount round the body, joint at the side (+X)"""
    for z in (-.55, -1.45): torus(r * 1.62, .06, 0, 0, z, 'ink', g, k=8, seg=44); torus(r * 1.08, .05, 0, 0, z, 'ink', g, k=8, seg=40)
    P = [[(r * 1.62 * math.cos(a), r * 1.62 * math.sin(a), z), (r * 1.08 * math.cos(a + .45), r * 1.08 * math.sin(a + .45), z)] for z in (-.55, -1.45) for a in np.linspace(0, 2 * pi, 9)[:-1]]; rods(P, .028, 'coral', 5, parent=g)
    [rods([[(r * 1.62 * math.cos(a), r * 1.62 * math.sin(a), -.55), (r * 1.62 * math.cos(a), r * 1.62 * math.sin(a), -1.45)]], .05, 'ink', 6, parent=g) for a in (0, 2.1, 4.2)]; cyl(.16, .5, r * 1.62, 0, -1.0, 'chrome', g, rot=AX, seg=18)
def boom(A, B, D, m='ink', base=True):
    """sprung arm: A = clamp on the table, B = elbow, D = end. Returns nothing; all static"""
    g = grp(); A, B, D = map(np.array, (A, B, D))
    for p, q in ((A + (0, 0, .9), B), (B, D)):
        d = (q - p) / np.linalg.norm(q - p); s = np.cross(d, (0, 1, 0)); s /= np.linalg.norm(s) + 1e-9
        rods([[p + s * .13, q + s * .13], [p - s * .13, q - s * .13]], .07, m, 10, parent=g); a = np.linspace(0, 26 * 2 * pi, 26 * 9); t = np.linspace(.12, .5, len(a))[:, None]; e = np.cross(d, s); rods([p + (q - p) * t + (np.cos(a)[:, None] * s + np.sin(a)[:, None] * e) * .1], .022, 'chrome', 4, parent=g)
    for q in (A + (0, 0, .9), B, D): cyl(.24, .34, q[0], q[1] + .17, q[2], 'chrome' if q is not B else 'coral', g, rot=UP, seg=24, bev=.03)
    if base: cyl(.62, .16, *A, m, g, seg=32); cyl(.17, .8, A[0], A[1], A[2] + .12, 'chrome', g, seg=16)
    return put_(g)
def put_(g): me = fuse(g); return link(bpy.data.objects.new('one', me))
def cable(pts, r=.05, m='ink', parent=None): return rods([dense(pts, .1)], r, m, 7, parent=parent)
# ---------- headphones: standing, band on top, cups at x = +-1.45, seen from the front
def _cans(g, m='sun', m2='ink', pad='leat', R=1.55, hk=1.08, cs=1.):
    a = np.linspace(-.06 * pi, 1.06 * pi, 40); P = np.stack([R * np.cos(a), 0 * a, 1.0 + R * hk * np.sin(a)], 1)
    def band(r0, w, t, mm, A):
        rows = []
        for b in A:
            c, s = math.cos(b), math.sin(b); row = []
            for u in np.linspace(0, 2 * pi, 17)[:-1]: x, y = (abs(math.cos(u)) ** .5) * math.copysign(t / 2, math.cos(u)), (abs(math.sin(u)) ** .5) * math.copysign(w / 2, math.sin(u)); row.append(((r0 + x) * c, y, 1.0 + (r0 + x) * hk * s))
            rows.append(row + [row[0]])
        surf(rows, mm, g)
    band(R + .06, .5, .1, m2, a); band(R - .1, .62, .26, pad, np.linspace(.16 * pi, .84 * pi, 30))
    for s in (-1, 1):
        q = grp(s * R * .98, 0, .72, g, (0, s * .08, 0)); box(.12, .3, 1.1 if hk > 1 else .62, s * .06, 0, -.1, 'chrome', .04, q)
        u = grp(s * .05, 0, -.25, q, (0, s * pi / 2, 0)); u.scale = [cs] * 3; lathe(C([(.3, .42), (.62, .4), (.86, .26), (.92, .05), (.92, -.1), (.7, -.12)], 5)[::-1], 0, 0, 0, m, u, 44); cyl(.5, .05, 0, 0, .4, m2, u, seg=36, bev=.02); cyl(.2, .05, 0, 0, .44, m, u, seg=24, bev=.02); torus(.64, .27, 0, 0, -.26, pad, u, k=14, seg=44); cyl(.5, .04, 0, 0, -.2, 'rub', u, seg=30)
def _canstand(g, h=4.3): cyl(1.15, .22, 0, 0, 0, 'nut', g, seg=44, bev=.06); cyl(.13, h, 0, 0, .2, 'brs', g, seg=16); o = cyl(.42, .9, 0, .45, h + .05, 'nut', g, rot=UP, seg=30, bev=.06); o.scale = (1.5, 1, 1)
# ---------- tape machine
def _reel(g, r=1.6, m='alu', pack=.78):
    """axis along Y, front to -Y"""
    q = grp(0, 0, 0, g, UP); cyl(r * pack, .3, 0, 0, -.15, 'tape', q, seg=64, bev=.01); cyl(r * .3, .5, 0, 0, -.25, 'ink', q, seg=36, bev=.03); cyl(r * .12, .54, 0, 0, -.27, 'chrome', q, seg=6, bev=.02)
    for z in (.18, -.22):
        rev([(r * .86, 0), (r, 0), (r * 1.01, .02), (r, .04), (r * .86, .04), (r * .85, .02), (r * .86, 0)], 0, 0, z, m, q, 72); cyl(r * .4, .04, 0, 0, z, m, q, seg=48, bev=.01)
        for k in range(3):
            a0 = k * 2 * pi / 3; w0, w1 = .62, .36; P = [(r * .38 * math.cos(a0 - w0), r * .38 * math.sin(a0 - w0))] + [(r * .88 * math.cos(a0 + t), r * .88 * math.sin(a0 + t)) for t in np.linspace(-w1, w1, 9)] + [(r * .38 * math.cos(a0 + w0), r * .38 * math.sin(a0 + w0))]; poly(P, .04, m, 0, 0, z, q, bev=.01)
    for k in range(3): a = k * 2 * pi / 3; cyl(.05, .03, r * .62 * math.cos(a), r * .62 * math.sin(a), .22, 'coral', q, seg=12)
def _deck(g, w=8.2, h=7.0, d=2.4):
    """upright tape machine: walnut case, black face. Reels are separate (they turn); origin = middle of the front, bottom"""
    box(w, d, h, 0, d / 2, 0, 'nut', .16, g); box(w - .5, .16, h - .5, 0, -.02, .25, 'ink', .06, g); [box(w - .42, .06, .05, 0, -.11, z, 'brs', .01, g) for z in (h - .3, 2.75, .3)]
    cyl(.3, .34, 0, -.02, 3.15, 'chrome', g, rot=UP, seg=24, bev=.03); [cyl(.13, .5, x, -.02, 3.2, 'chrome', g, rot=UP, seg=18, bev=.02) for x in (-.85, .85)]; box(1.3, .3, .42, 0, -.2, 2.82, 'alu', .06, g)
    for x in (-2.75, 2.75): box(1.9, .1, 1.1, x, -.12, 1.45, 'alu', .05, g); pic(1.7, .91, tex('vu', emit=.55, rough=.3), x, -.18, 2.0, g, UP)
    for i in range(5): box(.42, .24, .3, -1.05 + i * .525, -.18, 2.1, ('pure', 'pure', 'sun', 'pure', 'coral')[i], .05, g)
    for i in range(4): cyl(.2, .26, -.95 + i * .63, -.08, 1.62, 'alu', g, rot=UP, seg=22, bev=.03); box(.03, .04, .16, -.95 + i * .63, -.35, 1.63, 'ink', 0, g)
    box(3.2, .5, .22, 0, -.3, 1.02, 'alu', .06, g); box(3.2, .5, .16, 0, -.3, .36, 'alu', .06, g); box(2.8, .12, .5, 0, -.1, .52, 'grill', 0, g); [box(.2, .5, .7, s * 1.55, -.3, .4, 'alu', .05, g) for s in (-1, 1)]
    for i in range(8): cyl(.05, .04, 1.55 + i * .0, -.1, 1.0, 'ledg', g, rot=UP, seg=8) if i == 0 else None
    [cyl(.07, .05, 2.05 + i * .22, -.1, .75, ('ledg', 'ledg', 'ledg', 'ledg', 'ledo', 'ledo', 'ledr')[i], g, rot=UP, seg=10, bev=0) for i in range(7)]; [box(1.4, .5, .22, s * 2.6, 1.1, h, 'ink', .08, g) for s in ()]; [cyl(.3, .16, s * (w / 2 - .7), y, -.14, 'rub', g, seg=18) for s in (-1, 1) for y in (.5, d - .5)]
def _needle(g): box(.045, .03, .78, 0, 0, 0, 'coral', 0, g)
# ---------- furniture and room
def _spk(g, w=2.5, h=4.1, d=2.2, case='nutv', cone='sun'):
    box(w, d, h, 0, d / 2, 0, case, .12, g); box(w - .24, .1, h - .24, 0, -.02, .12, 'ink', .05, g)
    for z, r in ((1.42, .98), (3.1, .44)):
        q = grp(0, -.24, z, g, UP); cyl(r * 1.06, .2, 0, 0, -.22, 'ink', q, seg=48); torus(r, .09 * r + .02, 0, 0, .02, 'chrome', q, k=10, seg=48); rev(C([(r * .3, -.2), (r * .7, -.04), (r * .8, .06), (r * .88, .1), (r * .97, .02)], 5), 0, 0, 0, cone, q, 48); ball(r * .32, 0, 0, -.1, 'ink', q, seg=20)
    cyl(.05, .05, .85, -.06, .3, 'ledo', g, rot=UP, seg=10, bev=0)
def _table(g, w=17, d=7.6, h=5.2):
    rrect(w, d, 1.5, .34, 'nut', 0, 0, h - .34, g, bev=.09); rrect(w - 1.6, d - 1.6, 1.0, .24, 'ink', 0, 0, h - .56, g, bev=.02)
    for sx in (-1, 1): rods([[(sx * (w / 2 - 1.7), sy * (d / 2 - 1.5), h - .5), (sx * (w / 2 - 1.0), sy * (d / 2 - .7), .06)] for sy in (-1, 1)], .17, 'ink', 12, parent=g); [cyl(.2, .1, sx * (w / 2 - 1.0), sy * (d / 2 - .7), 0, 'brs', g, seg=16) for sy in (-1, 1)]
def _chair(g, m='sun', leg='ink'):
    """round studio chair, open side to -Y"""
    lathe(C([(0, 0), (1.35, .02), (1.75, .2), (1.85, .5), (1.6, .72), (0, .78)], 5), 0, 0, 2.5, m, g, 48)
    A = np.linspace(-.02 * pi, 1.02 * pi, 44); rows = []
    for a in A:
        k = math.sin(max(0, min(pi, a))) ** .6; top = 3.9 + 1.7 * k; c, s = math.cos(a), math.sin(a); row = []
        for u in np.linspace(0, 1, 9): r = 1.62 + .22 * u; row.append((r * c, r * s * .98, 2.75 + (top - 2.75) * u))
        for u in np.linspace(0, 1, 5)[1:]: r = 1.84 + .2 * math.sin(u * pi) + .24 * u; row.append((r * c, r * s * .98, top + .1 * math.sin(u * pi)))
        for u in np.linspace(1, 0, 9)[1:]: r = 1.98 + .1 * u; row.append((r * c, r * s * .98, 2.55 + (top - 2.55) * u))
        rows.append(row)
    surf(rows, m, g); [ball(.24, 1.86 * math.cos(a), 1.82 * math.sin(a), 3.3, m, g, (1, .5, 2.9), 14) for a in (A[0], A[-1])]
    cyl(.18, 2.3, 0, 0, .3, 'chrome', g, seg=18); rods([[(0, 0, .5), (1.6 * math.cos(a), 1.6 * math.sin(a), .16)] for a in np.linspace(0, 2 * pi, 6)[:-1]], .13, leg, 8, parent=g); [ball(.2, 1.6 * math.cos(a), 1.6 * math.sin(a), .2, 'rub', g, seg=12) for a in np.linspace(0, 2 * pi, 6)[:-1]]
def _foam(g, m='foamk', n=4, s=2.5, hh=.55):
    """acoustic tile with pyramids, face to -Y, corner at the origin"""
    e = s / n; V, F = [], []
    for i in range(n):
        for j in range(n):
            x, z = i * e, j * e; k = len(V); V += [(x, 0, z), (x + e, 0, z), (x + e, 0, z + e), (x, 0, z + e), (x + e * .5, -hh, z + e * .5)]; F += [(k, k + 1, k + 4), (k + 1, k + 2, k + 4), (k + 2, k + 3, k + 4), (k + 3, k, k + 4)]
    mesh(V, F, m, g); box(s, .25, s, s / 2, .12, 0, m, 0, g)
def foamwall(x, y, z, cols, rows, pick, s=2.5, gap=.08):
    for k in ('foamk', 'foamk2', 'foamy'): proto(k + '_t', _foam, k)
    for i in range(cols):
        for j in range(rows):
            m = pick(i, j)
            if m: put(m + '_t', x + i * (s + gap), y, z + j * (s + gap))
def slats(x0, x1, y, z0, z1, m='nutv', w=.42, gap=.2):
    box(x1 - x0, .1, z1 - z0, (x0 + x1) / 2, y + .1, z0, 'inkm', 0); n = int((x1 - x0) / (w + gap)); [box(w, .34, z1 - z0, x0 + (i + .5) * (w + gap), y - .1, z0, m, .05) for i in range(n)]
def _mug(g, m='sun', liquid=True): lathe([(0, .04), (.72, 0), (.84, .1), (.86, 1.7), (.82, 1.76), (.76, 1.7), (.74, .3), (0, .24)], 0, 0, 0, m, g, 44); cyl(.75, .02, 0, 0, 1.42, 'coffee', g, bev=0); rods([dense([(.8, 0, 1.42), (1.3, 0, 1.45), (1.42, 0, .85), (1.2, 0, .42), (.8, 0, .4)], .06)], .12, m, 10, parent=g)
def _pend(g, m='sun', cord=16): rev(C([(.2, 1.25), (.32, 1.2), (.55, 1.0), (1.45, .22), (1.9, 0)], 5), 0, 0, 0, m, g, 56); rev(C([(.2, 1.1), (.5, .92), (1.38, .2), (1.84, .02)], 5), 0, 0, 0, 'pure', g, 56); torus(1.9, .05, 0, 0, 0, m, g, k=8, seg=56); cyl(.2, .4, 0, 0, 1.2, 'brs', g, seg=18); cyl(.035, cord, 0, 0, 1.6, 'ink', g, seg=8, bev=0); ball(.42, 0, 0, .38, 'warmw', g, seg=20)
def pendant(x, y, z, power=5200, size=2.3, m='sun'):
    proto('pend_' + m, _pend, m); put('pend_' + m, x, y, z); d = bpy.data.lights.new('s', 'SPOT'); d.energy = power; d.color = (1, .78, .5); d.spot_size = size; d.spot_blend = .8; d.shadow_soft_size = .7; return link(bpy.data.objects.new('s', d), None, (x, y, z - .1))
def _snake(g, sd=1, pot='pot', n=13, h=3.4):
    q = random.Random(sd); lathe(C([(0, .02), (.85, 0), (.95, .1), (1.15, 1.5), (1.18, 1.62), (1.05, 1.62), (1.0, 1.4), (0, 1.38)], 3), 0, 0, 0, pot, g, 44); cyl(1.0, .04, 0, 0, 1.36, 'soil', g, bev=0)
    for k in range(n):
        a = k * 2.4; r = .12 + .062 * k; H = h * q.uniform(.6, 1) * (1.1 - .03 * k); tw = q.uniform(-.7, .7); lean = .1 + .035 * k; w = q.uniform(.2, .27); rows = []; b = a + 1.57 + q.uniform(-.5, .5)
        for u in np.linspace(0, 1, 11): ww = w * (.75 + .9 * u - 1.65 * u ** 3.2) if u < 1 else .004; t = b + tw * u; cx, cy = (r + lean * H * u * u) * math.cos(a), (r + lean * H * u * u) * math.sin(a); rows.append([(cx + ww * v * math.cos(t) - .07 * (1 - v * v) * math.sin(t), cy + ww * v * math.sin(t) + .07 * (1 - v * v) * math.cos(t), 1.3 + H * u) for v in (-1, -.72, 0, .72, 1)])
        o = surf(rows, 'leafb', g, .04); o.data.materials.append(M['leafa']); [setattr(p, 'material_index', int(p.index % 4 in (1, 2))) for p in o.data.polygons]
def _clock(g, r=1.75):
    q = grp(0, 0, 0, g, UP); lathe([(0, 0), (r, 0), (r * 1.02, .1), (r * 1.02, .42), (r * .93, .46), (r * .9, .36), (r * .9, .3), (0, .3)], 0, 0, 0, 'ink', q, 72); cyl(r * .9, .03, 0, 0, .29, 'pure', q, seg=72, bev=0)
    for i in range(60): a = i * pi / 30; L = .3 if i % 5 == 0 else .12; box((.1 if i % 5 == 0 else .035), L * r / 1.75, .02, (r * .86 - L * r / 3.5) * math.sin(a), (r * .86 - L * r / 3.5) * math.cos(a), .32, 'ink', 0, q, (0, 0, -a))
def clockhands(x, y, z, r=1.75):
    """returns set(hours). The coral sector shows the time that has passed"""
    h = grp(x, y - .42, z); m = grp(x, y - .46, z); box(.16, .04, r * .5, 0, 0, -.18, 'ink', .02, h); box(.1, .04, r * .78, 0, 0, -.2, 'ink', .02, m); cyl(.14, .06, x, y - .47, z, 'coral', rot=UP, seg=20)
    def s(t): h.rotation_euler.y = t / 12 * 2 * pi; m.rotation_euler.y = (t % 1) * 2 * pi
    return s
def _scis(g, m='coral', L=4.6):
    """one half of the scissors, blade up along +Z, pivot at the origin; the other half is its mirror"""
    poly([(-.16, -.9), (.34, -.55), (.42, .2), (.3, L * .55), (.05, L), (-.03, L), (-.08, .3), (-.42, -.5)], .09, 'chrome', 0, 0, 0, grp(0, 0, 0, g, UP), bev=.02)
def scissors(m='coral', L=4.6, H=2.9):
    """big scissors: group with two halves; open_(a) turns them"""
    G = grp(); r = []
    for s in (-1, 1):
        def half(g):
            q = grp(0, 0, 0, g, UP); X = lambda P: [(s * a, b) for a, b in P][::s]
            poly(X([(-.34, -.75), (.12, -.95), (.36, -.2), (.4, .4), (.34, L * .6), (.04, L), (-.04, L), (-.06, .5), (-.22, .1)]), .1, 'chrome', 0, 0, .0, q, bev=.03)
            c = np.array((-s * 1.02, -H - .1)); a = np.linspace(0, 2 * pi, 49)[:-1]; ring = np.stack([c[0] + .82 * np.cos(a) * (1 + .08 * s * np.cos(a)), c[1] + 1.12 * np.sin(a), 0 * a + .05], 1); rods([ring], .2, m, 12, True, q); rods([dense([(-s * .1, -.7, .05), (-s * .22, -1.15, .05), (-s * .42, -1.7, .05), (-s * .72, -2.05, .05)], .08)], .21, m, 12, parent=q); ball(.215, -s * .1, -.7, .05, m, q, seg=14)
        proto(f'sc{s}', half); o = put(f'sc{s}', 0, .055 * s, 0, 0, 1, G); r.append((o, s))
    cyl(.22, .3, 0, .1, 0, 'brs', G, rot=UP, seg=24, bev=.04); box(.3, .03, .06, 0, -.21, -.03, 'ink', 0, G, (0, .6, 0))
    def open_(a): [setattr(o, 'rotation_euler', (0, s * a, 0)) for o, s in r]
    return G, open_
# ---------- phones that light up
def clipphone(name, x, y, z, h=8.4, n=7, rot=(0, 0, 0), body='ink'):
    """upright phone, z = bottom; show(k) = -1 dark, else picture k"""
    G = grp(x, y, z, None, rot); q = grp(0, 0, h / 2, G, UP); w = h * .487; t = h * .055; rrect(w, h, w * .16, t, body, 0, 0, -t / 2, q, bev=t * .3); sw = w * .925; sh = sw * 1688 / 780; r = sw * .125
    def face(m, z): P = []; [P.extend([(cx + r * math.cos(math.radians(a0 + 9 * i)), cy + r * math.sin(math.radians(a0 + 9 * i))) for i in range(11)]) for cx, cy, a0 in ((sw / 2 - r, sh / 2 - r, 0), (-sw / 2 + r, sh / 2 - r, 90), (-sw / 2 + r, -sh / 2 + r, 180), (sw / 2 - r, -sh / 2 + r, 270))]; return flat(P, m, z, q)
    face('blank', t / 2 + .006); F_ = [face(tex(f'{name}_{k}', emit=.55, rough=.4), t / 2 + .014) for k in range(n)]
    def show(k): [hide(o, i != k) for i, o in enumerate(F_)]
    return G, show
def _stand(g, w=4.4): rrect(w, 2.6, .5, .5, 'nut', 0, 0, 0, g, bev=.1); box(w * .82, .5, .3, 0, -.75, .48, 'nut', .06, g)
def _tapebox(g, w=3.2, h=3.2, t=.5): rrect(w, h, .06, t, 'pap', 0, 0, 0, g, bev=.03); pic(w * .97, h * .97, tex('box', rough=.7), 0, 0, t + .004, g)
def shelfrow(g, x0, x1, y, z, sd=1, ms=('sun', 'pure', 'ink', 'coral', 'sk', 'pap', 'sund')):
    q = random.Random(sd); x = x0
    while x < x1 - .5:
        w = q.uniform(.28, .5); h = q.uniform(1.7, 2.25); m = q.choice(ms); box(w, 1.5, h, x + w / 2, y, z, m, .03, g, 0 if q.random() < .86 else (0, .12, 0)); box(w * .5, .02, h * .3, x + w / 2, y - .76, z + h * .5, 'ink' if m not in ('ink',) else 'sun', 0, g) if q.random() < .7 else None; x += w + .03
def daycolours(e=0.):
    """yellow stage: a picture transform that keeps canary yellow canary"""
    S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.look = 'None'; S.view_settings.exposure = e
def light_cheaply():
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
