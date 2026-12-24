"""OpenDayKit film: materials and hand-made models shared by the four shots (a kindergarten made of wood, paper and paint). A model is built once, fused into one mesh, then placed with put()."""
import numpy as np
FD = '/home/claude/biz/films/opendaykit/'; B7 = FD + 'fonts/bal7.ttf'; B8 = FD + 'fonts/bal8.ttf'; HK = FD + 'fonts/hk.otf'; SC = FD + 'fonts/sc.otf'
exec(open(FD + 'helpers.py').read())
for n, a in dict(tom=('#e0361f', .42, 0, 0, .2), tomd=('#a82a18', .5), sun=('#ffc01c', .42, 0, 0, .2), sund=('#e09a12', .5), sky=('#62b9ec', .42, 0, 0, .2), skyd=('#1b679d', .42, 0, 0, .2), leaf=('#4bab64', .42, 0, 0, .2), leafd=('#1f7a40', .42, 0, 0, .2), ink=('#1f2b4a', .5), pure=('#fdfcf8', .45, 0, 0, .15), cream=('#fff3d8', .7), card=('#fffdf6', .75), skin=('#efc79a', .5), hair1=('#232c45', .5), hair2=('#7a4525', .5), hair3=('#c98a3a', .5), blush=('#f0917a', .7),
                 w_sky=('#c4e6f8', .85), w_sun=('#ffe08e', .85), w_tom=('#f9c9bc', .85), w_leaf=('#c6e8c3', .85), w_att=('#fff0c4', .85), trim=('#fffdf7', .5, 0, 0, .15), clap=('#bfe2f6', .7), clapy=('#ffcb45', .6), boardg=('#2c5b4c', .8), frame=('#b07c45', .5), tw_w=('#fdfdfb', .85), tw_r=('#e0361f', .8), pinr=('#e0361f', .25, 0, 0, .6), piny=('#ffc01c', .25, 0, 0, .6), pinb=('#1b679d', .25, 0, 0, .6), chrome=('#d5d9df', .2, 1), brassy=('#e2b04a', .28, 1), rubber=('#2a2d36', .7), glassp=('#d9f0fb', .08, 0, 0, .8), paving=('#f1e4cf', .85), paving2=('#e9d8bd', .85), paving3=('#f6ecdb', .85),
                 leaf_d=('#2f6a35', .7), leafa=('#4f9a45', .55), leafb=('#86c257', .55), leafc=('#35803d', .55), trunk=('#8a5d3b', .8), fur=('#c98d52', .95), fur2=('#f0d3a4', .95), wool=('#fff6e4', .95), cl_r=('#d93a26', .85), cl_y=('#ffbf24', .85), cl_b=('#2a7fbd', .85), cl_g=('#3f9f59', .85), cl_in=('#fff0d0', .9), lead=('#33364a', .4)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    """two-tone wood"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .3; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .7; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('beech', '#f0cb97', '#d9a868', (.4, 5, 5), .45, .12); grain('beech_v', '#f0cb97', '#d9a868', (5, 5, .4), .45, .12); grain('oakt', '#e3b277', '#c88f50', (.25, 4, 4), .4, .2); grain('floorb', '#e6bd88', '#cf9f66', (.3, 4, 4), .42, .15)
_P = {}
def tex(n, **k):
    if n not in _P: _P[n] = picmat(FD + f'tex/{n}.png', **k)
    return _P[n]
HUE = ('tom', 'sun', 'skyd', 'leaf', 'sky', 'leafd')
def ring(w, d, r, z, x=0, y=0, n=48):
    """rounded rectangle as a closed row of points"""
    P = []; a, b = w / 2 - r, d / 2 - r; k = n // 4
    for cx, cy, q in ((a, b, 0), (-a, b, 1), (-a, -b, 2), (a, -b, 3)):
        for i in range(k): t = (q + i / (k - 1)) * pi / 2; P.append((x + cx + r * math.cos(t), y + cy + r * math.sin(t), z))
    return P + [P[0]]
def loft(R, m, g, cap=True):
    """skin over a stack of rings"""
    o = surf([[r[j] for r in R] for j in range(len(R[0]))], m, g)
    if cap: mesh(R[-1][:-1], [tuple(range(len(R[-1]) - 1))], m, g)
    return o
def boards(x0, x1, y0, y1, z, m='oakt', n=6, th=.4, parent=None, bev=.04):
    d = (y1 - y0) / n; return [box(x1 - x0, d - .03, th, (x0 + x1) / 2, y0 + d * (i + .5), z - th, m, bev, parent) for i in range(n)]
def clap(x0, x1, y, z0, z1, m='clap', h=.95, parent=None, holes=()):
    """painted weatherboards, each one leaning over the next"""
    n = int(round((z1 - z0) / h)); V, F = [], []
    for i in range(n):
        a, b = z0 + i * h, z0 + (i + 1) * h; k = len(V); V += [(x0, y - .13, a), (x1, y - .13, a), (x1, y, b), (x0, y, b), (x0, y, a), (x1, y, a)]; F += [(k, k + 1, k + 2, k + 3), (k + 4, k + 5, k + 1, k)]
    return mesh(V, F, m, parent)
# ---------- wooden peg dolls (no faces of real people: two dots and a cap of paint)
def _peg(g, h=3, col='tom', hair='hair1', trim='pure', k=0):
    r = h * .235; b = h * .6; prof = [(0, 0), (r * .94, 0), (r, .05 * h), (r, b * .55), (r * .93, b * .75), (r * .74, b * .9), (r * .42, b * .985), (0, b)]; lathe([(max(0, a), c) for a, c in curve(prof[1:], 5)] + [(0, b)], 0, 0, 0, col, g, 32); torus(r * .5, h * .035, 0, 0, b * .965, trim, g, seg=28, k=8)
    q = h * .205; z = b + q * .78; ball(q, 0, 0, z, 'skin', g, seg=28); c = grp(0, 0, z, g, (-.32, 0, 0)); a0 = 1.22 if k == 0 else 1.45; lathe([(q * 1.045 * math.sin(a), q * 1.045 * math.cos(a)) for a in [a0 * (1 - i / 10) for i in range(11)]], 0, 0, 0, hair, c, 28)
    if k == 1: [ball(q * .42, s * q * 1.05, q * .15, z + q * .15, hair, g, seg=16) for s in (-1, 1)]
    if k == 2: ball(q * .45, 0, q * .35, z + q * 1.12, hair, g, seg=16)
    for s in (-1, 1): ball(q * .115, s * q * .36, -q * .915, z - q * .06, 'ink', g, (1, .5, 1.15), 10); ball(q * .17, s * q * .6, -q * .8, z - q * .32, 'blush', g, (1, .35, .8), 10)
    [ball(h * .021, 0, -r * (1.0 - .12 * i) + .0, b * (.45 + .17 * i), trim, g, seg=8) for i in (0, 1)]
def flagon(name, n, x, y, z, h=3.2, parent=None, w=1.5, side=1):
    """little name flag on a stick; returns the group (turn it to make it nod)"""
    g = grp(x, y, z, parent); cyl(.05, h, 0, 0, 0, 'beech_v', g, bev=0, seg=12); ball(.1, 0, 0, h + .05, 'sun', g, seg=12); H = w * 300 / 520; N = 12
    surf([[(side * .04 + (i / N if side > 0 else i / N - 1) * w, .09 * math.sin(i / N * 5.5 + n) * (i / N if side > 0 else 1 - i / N), h - H + j * H - .05 * math.sin(i / N * 3)) for j in (0, .5, 1)] for i in range(N + 1)], tex(name, rough=.8), g, .02, lambda i, j: (i / N, j / 2)); return g
# ---------- the office
def _tel(g):
    """old desk telephone without its handset; front to -Y"""
    loft([ring(5.6, 5.0, .7, 0), ring(5.8, 5.2, .8, .12), ring(5.8, 5.2, .8, .42), ring(5.5, 4.95, .8, .62), ring(5.1, 4.3, .8, 1.15, 0, .3), ring(4.6, 3.3, .75, 1.95, 0, .72), ring(4.25, 2.35, .7, 2.6, 0, 1.08), ring(4.15, 1.95, .7, 2.95, 0, 1.18), ring(3.95, 1.75, .65, 3.08, 0, 1.18)], 'telr', g); box(5.2, 4.6, .16, 0, 0, -.1, 'ink', .05, g)
    for s in (-1, 1):   # cradle
        for y in (.62, 1.72): loft([ring(.5, .3, .13, 2.95, s * 1.62, y), ring(.42, .26, .12, 3.5, s * 1.62, y), ring(.4, .24, .11, 3.62, s * 1.62, y)], 'telr', g)
        cyl(.16, .2, s * 1.0, 1.18, 3.02, 'pure', g)
    a = grp(0, -1.28, 1.86, g, (.70, 0, 0)); a.scale = [.94] * 3; cyl(1.62, .16, 0, 0, .1, 'teld', a, seg=64, bev=.05); cyl(1.46, .16, 0, 0, .2, 'pure', a, seg=64, bev=.05); torus(1.5, .05, 0, 0, .28, 'chrome', a, k=8); cyl(.62, .1, 0, 0, .34, 'telr', a, bev=.03); cyl(.5, .05, 0, 0, .42, 'card', a, bev=0)
    b = grp(0, 0, .48, a); poly([(-.36, -.02), (.36, -.02), (.2, -.2), (-.2, -.2)][::-1], .02, 'tom', 0, 0, 0, b, bev=0); poly([(-.03, .02), (-.03, .32), (-.24, .02)], .02, 'sun', 0, 0, 0, b, bev=0); poly([(.03, .02), (.24, .02), (.03, .32)], .02, 'sky', 0, 0, 0, b, bev=0)
    for i in range(10): t = 1.05 + i * .5; x, y = 1.04 * math.cos(t), 1.04 * math.sin(t); cyl(.215, .03, x, y, .355, 'ink', a, seg=24, bev=0); text(str((i + 1) % 10), .27, x, y - .01, .39, 'pure', a, (0, 0, 0), .004, ft=B7)
    box(.12, .3, .1, 1.18, -.62, .4, 'chrome', .03, a, .9)
def _hand(g):
    """handset, along X, resting height 0 at the bar's underside"""
    P = curve([(-2.35, 0, -.05), (-1.9, 0, .5), (-1.0, 0, .82), (0, 0, .9), (1.0, 0, .82), (1.9, 0, .5), (2.35, 0, -.05)], 8); n = len(P); R = []
    for i, p in enumerate(P): t = Vector(P[min(n - 1, i + 1)]) - Vector(P[max(0, i - 1)]); t.normalize(); u = Vector((-t.z, 0, t.x)); w = .36 + .1 * abs(i / (n - 1) * 2 - 1) ** 3; R.append([(p[0] + u.x * .3 * math.sin(a), w * math.cos(a), p[2] + u.z * .3 * math.sin(a)) for a in [2 * pi * k / 20 for k in range(21)]])
    surf([[r[j] for r in R] for j in range(21)], 'telr', g)
    for s in (-1, 1): o = grp(s * 2.42, 0, -.02, g, (0, s * .28, 0)); lathe([(0, -.62), (.52, -.62), (.68, -.56), (.74, -.42), (.74, -.2), (.62, .08), (.42, .26), (0, .32)], 0, 0, 0, 'telr', o, 36); cyl(.5, .04, 0, 0, -.65, 'teld', o)
mat('telr', '#dd2f1c', .22, coat=.6); mat('teld', '#9c2013', .3, coat=.4)
def coil(pts, r=.17, w=.05, turns=9, m='teld', parent=None):
    """curly cord"""
    q = dense(pts, .02); d = len(q); T = np.gradient(q, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; u = np.cross(T, (0, 0, 1)); u /= np.linalg.norm(u, axis=1)[:, None] + 1e-9; v = np.cross(T, u); a = np.arange(d) * .02 * turns; return rods([(q + r * (np.cos(a)[:, None] * u + np.sin(a)[:, None] * v))[::2]], w, m, 6, parent=parent)
def _pencil(g, m='tom', L=4.6, r=.17):
    """hexagonal colouring pencil standing on its flat end, point up"""
    v = [(r * math.cos(k * pi / 3), r * math.sin(k * pi / 3)) for k in range(6)]; poly(v, L, m, 0, 0, 0, g, bev=.012); cyl(r * .97, .62, 0, 0, L, 'beech_v', g, r * .3, 6, bev=0); cyl(r * .31, .2, 0, 0, L + .6, m, g, .02, 12, bev=0); cyl(r * .5, .012, 0, 0, L + .0, 'beech', g, bev=0)
PENC = ('tom', 'sun', 'skyd', 'leaf', 'sky', 'leafd', 'orange', 'plumv'); mat('orange', '#f5852a', .42, coat=.2); mat('plumv', '#8560b5', .42, coat=.2)
def _jar(g, m='pure', n=13, seed=2):
    lathe([(0, .02), (1.0, 0), (1.08, .08), (1.08, 2.5), (1.02, 2.56), (.96, 2.5), (.96, .3), (0, .3)], 0, 0, 0, m, g, 48); [lathe([(1.095, z), (1.095, z + .26)], 0, 0, 0, c, g, 48) for z, c in ((.45, 'tom'), (.95, 'sun'), (1.45, 'sky'))]; q = random.Random(seed)
    for i in range(n): a = i * 2.4; rr = .72 * math.sqrt((i + .5) / n); x, y = rr * math.cos(a), rr * math.sin(a); o = grp(x * .5, y * .5, .35, g, (-y * .3 + q.uniform(-.05, .05), x * .3 + q.uniform(-.05, .05), i)); _pencil(o, PENC[i % 8], q.uniform(3.3, 4.6))
def _boat(g, m='card', s2='card'):
    """folded paper boat, 2.6 long"""
    L, H, W = 1.35, .85, .5; tl, tr = (-L, 0, H), (L, 0, H)
    for s in (-1, 1): mesh([tl, (-.72, s * .16, 0), (.72, s * .16, 0), tr, (.45, s * W, H * .72), (-.45, s * W, H * .72)], [((0, 1, 2, 3, 4, 5) if s < 0 else (5, 4, 3, 2, 1, 0))], m, g); mesh([tl, (-.45, s * W, H * .72), (0, s * .1, H * .55), (.45, s * W, H * .72), tr], [((0, 1, 2), (2, 1, 3), (2, 3, 4))[k] if s > 0 else ((2, 1, 0), (3, 1, 2), (4, 3, 2))[k] for k in range(3)], s2, g); mesh([(-.78, 0, H * .5), (0, s * .24, H * .5), (.78, 0, H * .5), (0, 0, 1.85)], [(0, 1, 3), (1, 2, 3)] if s < 0 else [(1, 0, 3), (2, 1, 3)], m, g)
    mesh([(-.72, -.16, 0), (.72, -.16, 0), (.72, .16, 0), (-.72, .16, 0)], [(3, 2, 1, 0)], m, g)
mat('pap_b', '#8fcdf0', .8); mat('pap_y', '#ffd25a', .8); mat('pap_r', '#ec6a52', .8)
def _pad(g, img, w=1.9, n=6):
    """pad of sticky notes"""
    for i in range(n): box(w, w, .055, 0, 0, i * .058, ('card', 'w_sun')[i % 2], 0, g, .02 * math.sin(i * 2.3))
    stick(img, 0, 0, n * .058, w, g)
def stick(img, x=0, y=0, z=0, w=1.9, parent=None, rot=0, lift=.28, wall=False):
    """one sticky note: glued at the top, the free edge curls up. wall=True: on a wall, facing the camera"""
    n = 7; o = surf([[((i / n - .5) * w, (.5 - j / n) * w, .012 + lift * (j / n) ** 2.6 * (1 + .25 * (i / n - .5))) for j in range(n + 1)] for i in range(n + 1)], tex(img, rough=.8), parent, .012, lambda i, j: (i / n, 1 - j / n))
    return link(o, parent, (x, y, z), (pi / 2, rot, 0) if wall else (0, 0, rot))
def _shoe(g, m='tom', sole='pure', side=1, strap='sun'):
    """child's canvas shoe, toe to -Y, 2.1 long"""
    S_ = [(0, .32, .46, .92, .1), (.06, .42, .56, 1.0, .06), (.2, .48, .58, .98, .02), (.36, .49, .56, .86, .02), (.5, .53, .6, .72, .02), (.66, .6, .66, .58, .0), (.8, .58, .62, .48, .0), (.92, .44, .46, .38, .02), (.98, .25, .27, .26, .08), (1, .08, .08, .16, .12), (1.004, .0, .0, .02, .2)]; L = 2.1; R = []; n = 22
    for t, wb, wm, h, z0 in S_:
        row = []; off = side * .07 * math.sin(pi * t)
        for j in range(n + 1): a = 2 * pi * j / n; c, s = math.cos(a), math.sin(a); wx = (wb if s < 0 else wm * (1 - .25 * max(0, s))) * .98; row.append((off + wx * (abs(c) ** .75) * (1 if c > 0 else -1), L / 2 - t * L, .12 + z0 + (h * .5 + h * .5 * (abs(s) ** .8) * (1 if s > 0 else -1))))
        R.append(row)
    A = np.array(R); fine = np.array([curve([tuple(p) for p in A[:, j]], 4) for j in range(n + 1)]); surf([[tuple(p) for p in r] for r in fine.transpose(1, 0, 2)], m, g)
    q = [(side * .07 * math.sin(pi * t) + s * wb * 1.06, (L / 2 - t * L) * 1.03) for s, Q in ((1, S_), (-1, S_[::-1])) for t, wb, *_ in Q]; poly(q[::-1], .24, sole, 0, 0, 0, g, bev=.07)
    ball(1, 0, .62, 1.04, 'cl_in', g, (.31, .42, .08), 20); torus(1, .17, 0, .62, 1.04, sole, g, seg=36, k=10).scale = (.34, .46, .45); ball(.5, side * .06, -.78, .24, sole, g, (1.12, .62, .62), 20)
    for t in (.42, .56): y = L / 2 - t * L; z = np.interp(t, [s[0] for s in S_], [s[3] + s[4] for s in S_]) + .12; surf([[(x, y + e, z + .03 - .36 * abs(x / .56) ** 2.4) for e in (-.12, .12)] for x in np.linspace(-.56, .6, 14)], strap, g, .05)
def _welly(g, m='sun', side=1, trim='pure'):
    """rubber boot, toe to -Y"""
    L = 2.2; S_ = [(0, .4, .75), (.08, .5, .95), (.25, .54, 1.2), (.42, .5, 1.1), (.56, .53, .86), (.72, .58, .7), (.86, .52, .58), (.96, .32, .42), (1.0, .1, .26), (1.004, .004, .02)]; R = []
    for t, w, h in S_: R.append([(side * .06 * math.sin(pi * t) + w * abs(math.cos(a)) ** .8 * (1 if math.cos(a) > 0 else -1), L / 2 - t * L, .14 + h / 2 + h / 2 * abs(math.sin(a)) ** .8 * (1 if math.sin(a) > 0 else -1)) for a in [2 * pi * j / 20 for j in range(21)]])
    A = np.array(R); f = np.array([curve([tuple(p) for p in A[:, j]], 3) for j in range(21)]); surf([[tuple(p) for p in r] for r in f.transpose(1, 0, 2)], m, g); q = [(side * .06 * math.sin(pi * t) + s * w * 1.08, (L / 2 - t * L) * 1.03) for s, Q in ((1, S_), (-1, S_[::-1])) for t, w, h in Q]; poly(q[::-1], .2, trim, 0, 0, 0, g, bev=.05)
    o = lathe([(.52, .3), (.55, .9), (.54, 1.5), (.6, 2.35), (.64, 2.6), (.58, 2.62), (.52, 2.3), (.45, 1.2), (0, 1.1)], 0, .55, 0, m, g, 32); o.scale = (.92, 1.05, 1); [setattr(torus(.63, .06, 0, .55, z, trim, g, seg=36, k=8), 'scale', (.92, 1.05, 1)) for z in (2.58, 2.2)]
def _coat(g, m='cl_y', lin_='cl_in', but='pure', seed=1, L=3.1, W=2.0):
    """small coat hanging from its loop; loop = origin, front to -Y, back to the wall"""
    nu, nv = 30, 22; q = random.Random(seed); ph = [q.uniform(0, 6) for _ in range(5)]; top = -.42
    def P(u, v, s):
        a = abs(u); sh = top - .62 * a ** 1.3; w = W / 2 * (.72 + .2 * v ** .7 + .13 * v ** 2); z = sh + (top - L - sh) * v + .06 * math.sin(u * 4 + ph[0]) * v ** 2; e = math.sqrt(max(0, 1 - a ** 2.8)); fo = v ** 1.1 * (.13 * math.sin(u * 6.5 + ph[1]) + .06 * math.sin(u * 13 + ph[2])) + .05 * math.sin(v * 7 + u * 3 + ph[3]) * (1 - a); return (u * w, s * (.2 + .2 * math.sin(pi * min(1, v * 1.15)) + .1 * v) * e + fo * e * (1 if s < 0 else -.3), z)
    U = [(-math.cos(pi * i / nu)) for i in range(nu + 1)]; V_ = [j / nv for j in range(nv + 1)]
    for s in (-1, 1): surf([[P(u, v, s) for v in V_] for u in U[::-s]], m, g)
    surf([[P(u, 1, s) if t == 0 else tuple(np.array(P(u, .93, s)) * (.95, .85, 1)) for t in (0, 1)] for s in (-1, 1) for u in U[::-s]], lin_, g)
    f = lambda u, v, d: tuple(np.array(P(u, v, -1)) + (0, -d, 0)); surf([[f(u, v, .025) for u in (-.02, .05, .11)] for v in V_[2:]], lin_, g, .02)   # the opening
    for v in (.24, .44, .64, .84): c = f(.16, v, .05); cyl(.1, .06, *c, but, g, rot=(pi / 2, 0, 0), seg=18)
    for s in (-1, 1): surf([[f(s * .52 + e * .24, v, .03 + .02 * math.sin(pi * (e + .5))) for v in (.6, .66, .72, .78, .84)] for e in np.linspace(-.5, .5, 7)], m, g, .05); surf([[f(s * .52 + e * .27, v, .07) for v in (.585, .62, .65)] for e in np.linspace(-.5, .5, 7)], lin_, g, .04)
    for s in (-1, 1):   # sleeves hang down, a little bent
        a0 = np.array([s * W * .335, -.02, top - .5]); R = []; B = [a0, a0 + (s * .3, -.03, -.75), a0 + (s * .44, -.16, -1.45), a0 + (s * .46, -.32, -1.95)]; C = np.array(curve([tuple(b) for b in B], 5)); n = len(C)
        for i, c in enumerate(C): t = i / (n - 1); r = .36 - .05 * t + .02 * math.sin(i * 1.3 + ph[4]); R.append([(c[0] + r * math.cos(b), c[1] + r * .85 * math.sin(b), c[2] + s * r * .32 * math.cos(b)) for b in [2 * pi * j / 20 for j in range(21)]])
        surf(R, m, g, .02); surf([[tuple((np.array(p) - C[-1]) * (1.08, 1.08, 1) + C[-1] + (0, 0, k * .22)) for p in R[-1]] for k in (0, 1)], lin_, g, .04)
    o = ball(1, 0, -.16, top - .16, m, g, (.62, .34, .42), 24); torus(1, .22, 0, -.36, top - .12, lin_, g, (1.15, 0, 0), 36, 10).scale = (.42, .34, .5); ball(1, 0, -.3, top - .14, 'cl_in', g, (.36, .16, .28), 20)
    rods([dense([(-.1, 0, top + .05), (-.09, 0, -.06), (0, 0, .03), (.09, 0, -.06), (.1, 0, top + .05)], .04)], .03, but, 6, parent=g)
def _bag(g, m='tom', m2='sun', trim='pure'):
    """small school bag, hanging or standing: base at 0, front -Y"""
    loft([ring(1.9, .9, .3, 0), ring(2.1, 1.05, .35, .15), ring(2.1, 1.05, .35, 1.5), ring(1.95, .95, .33, 1.95), ring(1.5, .7, .28, 2.2), ring(.8, .4, .18, 2.28)], m, g); loft([ring(1.35, .34, .16, .22, 0, -.62), ring(1.42, .4, .18, .34, 0, -.64), ring(1.42, .4, .18, 1.0, 0, -.64), ring(1.3, .3, .14, 1.1, 0, -.62)], m2, g)
    P = [(.98, 2.12, -.1), (.98, 1.98, -.52), (.96, 1.6, -.62), (.9, 1.22, -.64)]; surf([[(k * x, y - .02, z) for x, z, y in P] for k in np.linspace(-1, 1, 11)], m2 if m2 != m else trim, g, .06)
    for s in (-1, 1): box(.2, .05, .6, s * .5, -.72, .95, trim, .02, g); box(.3, .08, .24, s * .5, -.76, .9, 'brassy', .03, g)
    tube([(-.3, .1, 2.2), (-.24, .1, 2.6), (.24, .1, 2.6), (.3, .1, 2.2)], .07, trim, g); cyl(.2, .04, 0, -.86, .62, trim, g, rot=(pi / 2, 0, 0), seg=20)
# ---------- furniture and toys
def _chair(g, m='sun', h=1.9, leg='beech_v'):
    """child's chair, front to -Y, seat height h"""
    w = 1.9
    for s in (-1, 1): rods([[(s * .82, -.78, 0), (s * .72, -.66, h)], [(s * .82, .86, 0), (s * .74, .7, h), (s * .74, .86, h * 2.0)]], .13, leg, 10, parent=g)
    rrect(w, 1.8, .3, .2, m, 0, 0, h - .05, g, bev=.07); o = rrect(w * .96, .95, .3, .17, m, 0, .98, h * 1.72, g, (pi / 2 - .09, 0, 0), .06); rods([[(-.76, 0, h * .45), (.76, 0, h * .45)]], .08, leg, 8, parent=g)
def _table(g, w=5, d=2.6, h=2.9, m='tom', leg='beech_v'): rrect(w, d, .4, .24, m, 0, 0, h - .24, g, bev=.08); [rods([[(sx * (w / 2 - .3), sy * (d / 2 - .3), 0), (sx * (w / 2 - .45), sy * (d / 2 - .45), h - .2)]], .15, leg, 10, parent=g) for sx in (-1, 1) for sy in (-1, 1)]
def _cube(g, ch='A', m='tom', s=1.7):
    """letter block with painted frames"""
    box(s, s, s, 0, 0, 0, m, .1, g)
    for rx, rz in ((pi / 2, 0), (pi / 2, pi / 2), (pi / 2, -pi / 2), (0, 0)):
        o = grp(0, 0, s / 2, g, (rx, 0, rz)); rrect(s * .74, s * .74, .1, .03, 'cream', 0, 0, s / 2 - .012, o, bev=.01); text(ch, s * .66, 0, -s * .02, s / 2 + .03, m, o, (0, 0, 0), .015, ft=B8)
def _archb(g, m='skyd', w=3.4, h=1.7, d=1.7): n = 20; r = w * .27; P = [(-w / 2, 0), (-r, 0)] + [(-r * math.cos(pi * i / n), r * math.sin(pi * i / n)) for i in range(1, n)] + [(r, 0), (w / 2, 0), (w / 2, h), (-w / 2, h)]; poly(P, d, m, 0, d / 2, 0, g, (pi / 2, 0, 0), .06)
def _wedgeb(g, m='tom', w=1.7, h=1.25, d=1.7): poly([(-w / 2, 0), (w / 2, 0), (0, h)], d, m, 0, d / 2, 0, g, (pi / 2, 0, 0), .06)
def _rings(g):
    lathe([(0, 0), (1.35, 0), (1.45, .12), (1.45, .3), (1.35, .4), (.2, .4), (.18, 4.2), (0, 4.3)], 0, 0, 0, 'beech', g, 40); [torus(1.42 - k * .19, .36, 0, 0, .72 + k * .64, m, g, k=16, seg=44) for k, m in enumerate(('tom', 'sun', 'leaf', 'sky', 'skyd'))]; ball(.42, 0, 0, 4.2, 'tom', g, seg=20)
def _abacus(g):
    for s in (-1, 1): box(.35, .9, 4.4, s * 2.3, 0, 0, 'beech_v', .08, g); box(.6, 1.9, .3, s * 2.3, 0, 0, 'tom', .08, g)
    box(4.95, .8, .35, 0, 0, 4.3, 'beech', .08, g); q = random.Random(4)
    for r in range(5): z = .85 + r * .76; rods([[(-2.3, 0, z), (2.3, 0, z)]], .045, 'chrome', 6, parent=g); k = q.randint(2, 6); [lathe([(.05, -.17), (.24, -.15), (.33, 0), (.24, .15), (.05, .17)], -2.0 + i * .37 if i < k else 2.0 - (8 - i) * .37, 0, z, HUE[r], g, 20, (0, pi / 2, 0)) for i in range(9)]
def _books(g, n=8, seed=1, w=5, hmax=2.3, ms=HUE + ('cream', 'orange')):
    """row of picture books, spines to -Y"""
    q = random.Random(seed); x = 0
    for i in range(n):
        t = q.uniform(.26, .5); h = hmax * q.uniform(.72, 1); m = q.choice(ms); o = grp(x + t / 2, 0, 0, g); box(t, 1.6, h, 0, 0, 0, m, .03, o); box(t * .8, 1.56, h - .1, 0, .05, .05, 'card', 0, o); box(t * .7, .02, h * .12, 0, -.81, h * .72, 'cream' if m != 'cream' else 'tom', 0, o); x += t + .03
        if x > w: break
def _globe(g): cyl(.9, .2, 0, 0, 0, 'beech', g, .8); cyl(.12, .7, 0, 0, .2, 'beech_v', g); ball(1.15, 0, 0, 2.05, 'sky', g, seg=32); [setattr(ball(1, 1.02 * math.cos(a) * math.cos(e), 1.02 * math.sin(a) * math.cos(e), 2.05 + 1.02 * math.sin(e), 'leaf', g, (s, s * .8, s * 1.1), 14), 'rotation_euler', (0, 0, a)) for a, e, s in ((-1.9, .4, .38), (-1.5, -.1, .3), (-1.0, .5, .32), (-2.4, -.4, .26), (-.7, -.3, .34))]; torus(1.32, .07, 0, 0, 2.05, 'brassy', g, (pi / 2, .4, 0), arc=.55)
def _bear(g):
    ball(1.25, 0, 0, 1.25, 'fur', g, (1, .85, 1.08)); ball(.86, 0, -.5, 1.2, 'fur2', g, (.9, .8, 1)); ball(1.0, 0, -.08, 3.0, 'fur', g, (1.05, .92, .95)); ball(.42, 0, -.88, 2.78, 'fur2', g, (1.1, .8, .85), 20); ball(.13, 0, -1.22, 2.92, 'ink', g, (1.3, .8, .9), 12)
    for s in (-1, 1): ball(.4, s * .78, 0, 3.72, 'fur', g, (1, .6, 1), 20); ball(.25, s * .78, -.18, 3.72, 'fur2', g, (1, .4, 1), 16); ball(.09, s * .36, -.9, 3.14, 'ink', g, seg=10); o = ball(.42, s * 1.25, -.35, 1.75, 'fur', g, (1, 1, 1.9), 20); o.rotation_euler = (.5, -s * .5, 0); o = ball(.52, s * .85, -1.15, .5, 'fur', g, (.95, 1.7, .95), 20); o.rotation_euler = (0, 0, s * .3); ball(.36, s * 1.05, -1.95, .52, 'fur2', g, (1, .35, 1), 16)
    torus(.72, .16, 0, -.05, 2.2, 'cl_r', g, k=10); [setattr(ball(.34, s * .36, -.85, 2.12, 'cl_r', g, (1.1, .5, .75), 16), 'rotation_euler', (0, s * .3, 0)) for s in (-1, 1)]; ball(.15, 0, -.95, 2.12, 'cl_r', g, seg=12)
def _horse(g):
    """rocking horse, side view (head to -X)"""
    B = curve([(-1.9, 3.1), (-2.5, 4.4), (-3.25, 5.0), (-3.75, 4.75), (-3.95, 5.15), (-3.2, 6.1), (-2.55, 6.75), (-2.35, 7.15), (-2.1, 6.7), (-1.45, 6.0), (-.85, 4.95), (.1, 4.6), (1.4, 4.75), (2.2, 4.6), (2.65, 3.9), (2.55, 3.1), (1.5, 2.75), (0, 2.65), (-1.2, 2.75), (-1.9, 3.1)], 5)[:-1]; poly(B[::-1], 1.15, 'pure', 0, .575, 0, g, (pi / 2, 0, 0), .2)
    for x, l, y in ((-1.55, -.75, -.66), (2.0, .75, -.66), (-1.35, -.55, .66), (1.8, .55, .66)): poly([(x - .42, 3.5), (x + l - .24, .75), (x + l + .24, .75), (x + .45, 3.5)], .4, 'pure', 0, y + .2, 0, g, (pi / 2, 0, 0), .09); box(.6, .5, .32, x + l, y, .62, 'ink', .06, g)
    for y in (-.95, .95): a = np.linspace(-1.02, 1.02, 30); strip([(4.6 * math.sin(t), 5.0 - 4.75 * math.cos(t)) for t in a], .42, 'tom', grp(0, y, 0, g), thick=.42)
    for x in (-2.35, 0, 2.6): box(.45, 2.2, .22, x, 0, .5 + .05 * abs(x), 'beech', .05, g)
    surf([[(x, y, 4.72 + .3 * abs(x - .5) ** 1.8 * .5 - .55 * (abs(y) / .75) ** 3) for y in np.linspace(-.78, .78, 9)] for x in np.linspace(-.55, 1.5, 10)], 'cl_r', g, .16); surf([[(x, y, 4.62 - .62 * (abs(y) / .75) ** 3) for y in np.linspace(-.84, .84, 9)] for x in np.linspace(-.75, 1.7, 6)], 'cl_y', g, .08); cyl(.13, 2.2, -1.75, 1.1, 5.35, 'beech', g, rot=(pi / 2, 0, 0)); [ball(.2, -1.75, s * 1.1, 5.35, 'sun', g, seg=14) for s in (-1, 1)]
    q = random.Random(3); M_ = curve([(-2.45, 7.2), (-1.75, 6.55), (-1.15, 5.7), (-.7, 5.0)], 6)
    for i, (x, z) in enumerate(M_): o = ball(.3, x + .1, 0, z + .1, 'sun', g, (.75, 2.0, 1.25), 14); o.rotation_euler.y = .7
    for k in range(5): tube([(2.5, (k - 2) * .1, 4.3), (3.2, (k - 2) * .18, 4.5), (3.6, (k - 2) * .22, 3.7), (3.5 + .1 * (k % 2), (k - 2) * .24, 2.7)], .16, 'sun', g)
    for y in (-.6, .6): cyl(.13, .06, -3.0, y + (.03 if y > 0 else .03), 5.75, 'ink', g, rot=(pi / 2, 0, 0)); rods([dense([(-3.5, y * 1.06, 5.75), (-3.1, y * 1.08, 5.2), (-2.55, y * 1.08, 4.8)], .1), dense([(-3.3, y * 1.08, 5.45), (-2.5, y * 1.12, 5.6), (-1.75, y * 1.1, 5.35)], .1)], .06, 'skyd', 6, parent=g)
    for x, z, r in ((1.9, 4.0, .28), (1.45, 3.5, .2), (2.1, 3.35, .18), (-1.5, 4.0, .2)): cyl(r, .03, x, -.565, z, 'sky', g, rot=(pi / 2, 0, 0), bev=0)
def bunt(p0, p1, sag, n, parent=None, s=1., ms=('tom', 'sun', 'skyd', 'leaf', 'pure'), y=0, r=.035):
    """string of cloth flags; swing them by turning rotation_euler.x around pi/2"""
    P = np.array([(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, p0[2] + (p1[2] - p0[2]) * t - sag * 4 * t * (1 - t)) for t in np.linspace(0, 1, 60)]); rods([P], r, 'pure', 5, parent=parent); O = []
    for i in range(n):
        t = (i + .5) / n; j = t * 59; a = int(j); c = P[a] + (P[min(59, a + 1)] - P[a]) * (j - a); d = P[min(59, a + 1)] - P[a]; h = 1.3 * s; w = 1.0 * s
        o = surf([[((u - .5) * w * (1 - v), -v * h, .1 * s * math.sin(v * 3.2 + i) * v + .07 * s * math.sin(u * 6 + i * 2) * (1 - v * .5)) for v in (0, .2, .4, .6, .8, .97)] for u in np.linspace(0, 1, 7)], ms[i % len(ms)], parent, .02); link(o, parent, tuple(c), (pi / 2, -math.atan2(d[2], d[0]), 0)); O.append(o)
    return O
def _leaves(g, blobs, n, ms=('leafa', 'leafb', 'leafc'), s=.2, sd=2):
    q = random.Random(sd); V, F, I = [], [], []; W = [b[3] ** 2 for b in blobs]
    for b in blobs: ball(b[3] * .93, b[0], b[1], b[2], 'leaf_d', g, (1, 1, b[4] if len(b) > 4 else .92), 20)
    for i in range(n):
        b = q.choices(blobs, W)[0]; z = q.uniform(-.75, 1); a = q.uniform(0, 6.283); r = math.sqrt(1 - z * z); nn = Vector((r * math.cos(a), r * math.sin(a), z)); t = nn.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); bb = nn.cross(t); sz = (1, 1, b[4] if len(b) > 4 else .92)
        p = nn * b[3] * q.uniform(.95, 1.1); c = Vector((b[0] + p.x * sz[0], b[1] + p.y * sz[1], b[2] + p.z * sz[2])); up = nn * s * .5; k = len(V); V += [tuple(c - t * s), tuple(c - bb * s * .45 + up * .5), tuple(c + t * s + up), tuple(c + bb * s * .45 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(0 if z < .1 and q.random() < .6 else (1 if z > .3 and q.random() < .65 else q.choice((0, 0, 2))))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def _topiary(g, pot='tom', h=4.2, r=1.7): lathe([(0, 0), (1.05, 0), (1.3, 1.6), (1.42, 1.62), (1.42, 1.95), (1.2, 1.95), (1.15, 1.7), (0, 1.7)], 0, 0, 0, pot, g, 40); cyl(1.15, .02, 0, 0, 1.72, 'soil', g); cyl(.16, h, 0, 0, 1.6, 'trunk', g); _leaves(g, [(0, 0, h + r + .6, r, 1)], 900, s=.24)
def _woodtree(g, k=0):
    """toy tree of painted wood"""
    cyl(.22, 1.6, 0, 0, 0, 'beech_v', g); 
    if k == 0: lathe([(0, 1.2), (.9, 1.3), (1.25, 2.1), (1.1, 3.0), (.6, 3.6), (0, 3.8)], 0, 0, 0, 'leaf', g, 32)
    else: [cyl(1.15 - .28 * i, 1.35, 0, 0, 1.0 + i * .85, ('leafd', 'leaf')[i % 2], g, .06, 32, bev=.05) for i in range(3)]
def plate(x, y, z, w, h, d, m, img, parent=None, r=.2, rot=(pi / 2, 0, 0), emit=0, inset=.0):
    """standing board with a picture on its front"""
    g = grp(x, y, z, parent, rot); rrect(w, h, r, d, m, 0, 0, -d, g, bev=.03); pic(w - inset * 2, h - inset * 2, tex(img, rough=.6, emit=emit), 0, 0, .008, g); return g
def bubble(t, w, bg, ink, ft=B7, size=1.25, h=2.15, left=True, dy=0):
    """speech bubble facing the camera, centre = origin"""
    q = grp(); o = grp(0, 0, 0, q, (pi / 2, 0, 0)); rrect(w, h, .62, .34, bg, 0, 0, -.17, o, bev=.1); s = -1 if left else 1; P = [(-w / 2 + .5, -h / 2 + .3), (-w / 2 + .1, -h / 2 - .72), (-w / 2 + 1.7, -h / 2 + .3)]; poly(P if left else [(-a, b) for a, b in P[::-1]], .3, bg, 0, 0, -.15, o, bev=.08); text(t, size, 0, dy, .18, ink, o, (0, 0, 0), .035, ft=ft, bev=.008); return q
def light_cheaply():
    """call just before run(): lamps light the set, small glowing things only glow"""
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
