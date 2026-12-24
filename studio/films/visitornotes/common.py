"""VisitorNotes film: a Hong Kong street in miniature, in the colours of the site. 1 unit = about half a metre. A model is built once, fused into one mesh, then placed with put()."""
import numpy as np
FD = '/home/claude/biz/films/visitornotes/'; O8 = FD + 'fonts/o800.ttf'; O7 = FD + 'fonts/o700.ttf'; O6 = FD + 'fonts/o600.ttf'; ZH = FD + 'fonts/zh.otf'
exec(open(FD + 'helpers.py').read())
for n, a in dict(tram=('#00694c', .38, 0, 0, .35), tramg=('#006046', .18, 0, 0, .7), deep=('#00402f', .45, 0, 0, .2), lampy=('#ffb91c', .42, 0, 0, .25), lampg=('#ffba20', .2, 0, 0, .7), paperw=('#fdf0cc', .7), ticket=('#f4dc98', .75), whitee=('#fbfaf4', .3, 0, 0, .5), whitem=('#fbf8ee', .75), inkm=('#0d2b23', .5), airb=('#7cc6e6', .45, 0, 0, .2), skyb=('#bfe3f2', .7),
                 wmint=('#a4d6bd', .85), wsalm=('#f2b092', .85), wblue=('#a3d0e6', .85), wbut=('#f6d684', .85), wcream=('#f8ebcb', .85), wsage=('#6fb39a', .85), trimw=('#fffaf0', .7), trimd=('#e4d3a4', .8),
                 glassd=('#2b6470', .1, 0, 0, .9), glassl=('#9fd4e8', .1, 0, 0, .9), glassm=('#5fa6bd', .1, 0, 0, .9), curt1=('#fdf3d6', .9), curt2=('#ffd98a', .9), curt3=('#cfe9dd', .9), acw=('#f1f0e8', .55), acd=('#53686a', .6), iron=('#1d4a3f', .4, .2), bamboo=('#d9a94c', .5, 0, 0, .15), bamboo2=('#a87a34', .5), brass2=('#d9a23a', .24, 1), chrome=('#d5d9df', .2, 1), rubber=('#1e2a2b', .75), pipe=('#c9bd98', .7),
                 pav1=('#efdcae', .85), pav2=('#e7cf9b', .85), pav3=('#f5e6c0', .85), pavy=('#ffc238', .75), kerb=('#faf1da', .8), road=('#6b9299', .85), road2=('#7ba1a7', .85), rail=('#c7d2d2', .25, .9), rwhite=('#f6f3e6', .8), inwall=('#ffe2a4', .85), inwall2=('#f5c878', .85), lit=('#ffd489', .5, 0, 1.3), bulb=('#ffdc92', .4, 0, 5), coffee=('#5b3216', .2), latte=('#c58b52', .35), foam=('#fff2dc', .5), sesame=('#3a3532', .7), crust=('#d99a4e', .7),
                 coral=('#ef7a58', .4, 0, 0, .35), corald=('#c9583a', .5), navy=('#1f5a73', .4, 0, 0, .35), mintc=('#7fcbb0', .4, 0, 0, .35), clay=('#d98a5e', .8), leafd=('#2f6a45', .7), leafa=('#4f9a50', .55), leafb=('#8fc75c', .55), leafc=('#357f4c', .55), trunk=('#94673f', .8), pet1=('#ff9a7a', .6), pet2=('#ffd04a', .6), pet3=('#fffaf0', .6), cloud=('#ffffff', .95, 0, .18), hill1=('#6fb39a', .95), hill2=('#a5d2cf', .95), hill3=('#c4e2e6', .95), sw1=('#dcecef', .85), sw2=('#bfdce4', .85), sw3=('#f1e6cb', .85), sw4=('#a9d0dc', .85), farw=('#86bccd', .4),
                 clw=('#fffaf0', .9), cly=('#ffc43a', .9), clg=('#1f8a68', .9), clb=('#69b8dc', .9), clc=('#f59376', .9)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .32; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .68; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('oak', '#e2ad6c', '#c18746', (.35, 5, 5), .42, .15); grain('oak_y', '#e2ad6c', '#c18746', (5, .35, 5), .45); grain('oak_v', '#d9a262', '#b67c40', (5, 5, .35), .45)
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(FD + f'tex/{n}.png', **k)
    return _P[key]
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
UP = (pi / 2, 0, 0)
def zh(t, s, x, z, y, m='whitee', parent=None, ext=.05, ft=ZH): return text(t, s, x, y, z, m, parent, ext=ext, bev=.012, ft=ft)
# ---------- leaves and pots
def _leafs(g, pts, s=.17, sd=3, ms=('leafa', 'leafb', 'leafc')):
    q = random.Random(sd); V, F, I = [], [], []
    for c, n in pts:
        n = Vector(n).normalized(); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector(c); up = n * s * .5; k = len(V); e = s * q.uniform(.75, 1.3); V += [tuple(c - t * e), tuple(c - b * e * .5 + up * .5), tuple(c + t * e + up), tuple(c + b * e * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.choice((0, 0, 1, 2)))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def blob(q, b, n):
    r = []
    for i in range(n): z = q.uniform(-.8, 1); a = q.uniform(0, 6.283); e = math.sqrt(1 - z * z); nn = (e * math.cos(a), e * math.sin(a), z); k = b[3] * q.uniform(.92, 1.1); r.append(((b[0] + nn[0] * k, b[1] + nn[1] * k, b[2] + nn[2] * k), nn))
    return r
def _bush(g, pot='clay', r=.62, h=1.0, sd=1, fl=None, n=230):
    q = random.Random(sd); lathe([(.36, 0), (.4, .03), (.52, .78), (.58, .8), (.58, .95), (.5, .95), (.47, .8), (0, .78)], 0, 0, 0, pot, g, 28); B = [(0, 0, .95 + h * .55, r), (r * .5, -.1, .95 + h * .3, r * .7), (-r * .5, .05, .95 + h * .35, r * .7)]; [ball(b[3] * .86, *b[:3], 'leafd', g, seg=14) for b in B]; P = []
    for b in B: P += blob(q, b, n // 3)
    _leafs(g, P, .15, sd)
    if fl: [ball(.1, *p, q.choice(fl), g, (1, 1, .8), 8) for p, nn in q.sample([k for k in P if k[1][2] > .1 and k[1][1] < .4], 22)]
def _palm(g, pot='tram', n=11, h=2.6, sd=2):
    q = random.Random(sd); lathe([(.5, 0), (.55, .04), (.66, 1.0), (.72, 1.02), (.72, 1.2), (.62, 1.2), (.6, 1.0), (0, 1.0)], 0, 0, 0, pot, g, 28); V = []
    for i in range(n):
        a = i * 2.4; l = h * q.uniform(.75, 1.1); e = q.uniform(.5, .95); sp = [(.06 * math.cos(a), .06 * math.sin(a), 1.0)]
        for t in (.35, .7, 1): sp.append((e * t ** 1.5 * math.cos(a), e * t ** 1.5 * math.sin(a), 1 + l * t * (1 - .22 * t)))
        rods([dense(sp, .2)], .03, 'leafc', 5, parent=g); P = dense(sp, .16); m = len(P); R = []
        for k in range(int(m * .35), m): t = (k - m * .35) / (m * .65); w = .34 * math.sin(pi * min(1, .1 + .9 * t)) ** .8 + .01; R.append([tuple(P[k] + np.array([-math.sin(a), math.cos(a), 0]) * w * s + np.array([0, 0, -.12 * abs(s)])) for s in (-1, 0, 1)])
        surf(R, ('leafa', 'leafb', 'leafc')[i % 3], g, .012)
def _tree(g, sd=3, r=2.0, h=4.6, n=1100):
    q = random.Random(sd); lathe([(.42, 0), (.28, .4), (.22, 1.4), (.18, h)], 0, 0, 0, 'trunk', g, 14); B = [(0, 0, h + 1.1, r), (r * .7, .2, h + .4, r * .66), (-r * .72, .1, h + .5, r * .7), (.1, -r * .5, h + .2, r * .6), (.1, .2, h + 2.2, r * .7)]; [ball(b[3] * .9, *b[:3], 'leafd', g, seg=16) for b in B]; P = []
    for i in range(n): P += blob(q, q.choices(B, [k[3] ** 2 for k in B])[0], 1)
    _leafs(g, P, .27, sd)
def _cloud(g, k=0):
    for x, y, z, r in (((0, 0, 0, 2.2), (2.3, .2, -.4, 1.6), (-2.4, 0, -.3, 1.7), (4.0, .3, -.8, 1.0), (-4.1, .2, -.8, 1.1), (1.1, -.4, .9, 1.5)), ((0, 0, 0, 1.6), (1.8, 0, -.3, 1.2), (-1.7, 0, -.4, 1.1), (3.1, 0, -.6, .7)))[k]: ball(r, x, y, max(z, -1.6 + r * .8), 'cloud', g, (1.15, .8, .82), 28)
# ---------- cloth on the line: moves in the wind with w(f)
class Cloth:
    def __init__(s, w, h, m, parent, x=0, y=0, z=0, kind='towel', ph=0., m2=None):
        s.w, s.h, s.ph = w, h, ph; U = np.linspace(-1, 1, 19); V = np.unique(np.concatenate([np.linspace(0, 1, 13), [.34, .355]])) if kind == 'tee' else np.linspace(0, 1, 13); s.u, s.v = np.meshgrid(U, V, indexing='ij'); hw = np.ones_like(s.v)
        if kind == 'tee': hw = np.where(s.v < .35, 1 - .10 * np.clip(s.v / .34, 0, 1), .60 + .05 * s.v)
        s.hw = hw; s.kind = kind; k = len(V); s.o = surf([[(0, 0, 0)] * k for _ in U], m, parent, .035); s.o.location = (x, y, z)
        if m2:
            s.o.data.materials.append(_m(m2)); I = [0] * len(s.o.data.polygons)
            for i in range(len(U) - 1):
                for j in range(k - 1):
                    v = V[j]; I[i * (k - 1) + j] = int((.62 < v < .74 or .8 < v < .86) if kind != 'tee' else (abs(U[i] + .05) < .26 and v < .06))
            s.o.data.polygons.foreach_set('material_index', I)
        s.at(0)
    def at(s, f):
        t = f * .11 + s.ph; u, v = s.u, s.v; drop_ = .34 * np.abs(u) ** 1.6 * .5 * s.h * (s.kind == 'tee') * (1 - v * .3); sag = .10 * (1 - np.cos(u * pi * 2)) * .5 * (1 - v) if s.kind != 'tee' else 0
        y = v ** .8 * (.13 * np.sin(u * 5.5 + s.ph * 3 + .5 * np.sin(t)) + .07 * np.sin(u * 11 + s.ph + t * .8)) + v * (.16 * np.sin(t) + .10 * np.sin(t * 1.7 + u * 1.5)); x = u * s.hw * s.w / 2 * (1 - .05 * v) + .06 * v * np.sin(t * .9)
        z = -v * s.h - drop_ - sag + .05 * v * np.sin(u * 5.5 + s.ph * 3); s.o.data.vertices.foreach_set('co', np.stack([x, y, z], 2).astype(np.float32).ravel()); s.o.data.update()
def laundry(x, y, z, items, parent=None, rot=0):
    """bamboo pole with clothes, on two brackets. items = [(kind, width, height, colour, second colour), ...]"""
    g = grp(x, y, z, parent, (0, 0, rot)); tot = sum(i[1] for i in items) + .22 * (len(items) + 1); rods([[(-tot / 2 - .5, 0, .03), (0, 0, 0), (tot / 2 + .5, 0, .05)]], .07, 'bamboo', 8, parent=g); [cyl(.085, .05, -tot / 2 - .3 + (tot + .6) * i / 5, 0, .02, 'bamboo2', g, rot=(0, pi / 2, 0), seg=12) for i in range(6)]
    for s in (-1, 1): rods([[(s * (tot / 2 + .15), 1.3, -.35), (s * (tot / 2 + .15), -.08, -.09)]], .05, 'iron', 6, parent=g)
    r = []; p = -tot / 2 + .22
    for i, (k, w, h, m, m2) in enumerate(items): r.append(Cloth(w, h, m, g, p + w / 2, 0, -.05 if k != 'tee' else -.14, k, x + i * 1.7, m2)); [box(.07, .12, .26, p + w / 2 + e * w * (.38 if k != 'tee' else .2), 0, -.14, 'bamboo2', .02, g) for e in (-1, 1)]; p += w + .22
    return r
# ---------- houses
def outl(w, d, rl, rr, o, n=9):
    P = []
    for cx, r, a0, k in ((-w / 2 + rl, rl, pi, n if rl else 2), (w / 2 - rr, rr, 1.5 * pi, n if rr else 2)): P += [(cx + (r + o) * math.cos(a), r + (r + o) * math.sin(a)) for a in np.linspace(a0, a0 + pi / 2, k)] if r else [(cx + (-o if a0 < 4 else o), -o)]
    return P + [(w / 2 + o, d), (-w / 2 - o, d)]
def along(w, d, rl, rr, o, st):
    """places along the front, from the left side round to the right: (x, y, turn, step)"""
    P = outl(w, d, rl, rr, o, 24); P = np.array([P[-1]] + P[:-1]); D = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); n = max(1, round(D[-1] / st)); r = []
    for i in range(n): t = (i + .5) * D[-1] / n; k = min(len(P) - 2, int(np.searchsorted(D, t) - 1)); u = (t - D[k]) / (D[k + 1] - D[k]); p = P[k] + (P[k + 1] - P[k]) * u; dx, dy = P[k + 1] - P[k]; r.append((p[0], p[1], math.atan2(dy, dx), D[-1] / n))
    return r
def _ac(g, x, y, z, rot=0):
    q = grp(x, y, z, g, (0, 0, rot)); box(1.25, .62, .82, 0, -.31, 0, 'acw', .06, q); cyl(.32, .03, -.18, -.62, .41, 'acd', q, rot=UP, seg=24, bev=0); [torus(k, .018, -.18, -.65, .41, 'acw', q, UP, 24, 5) for k in (.12, .23, .33)]; [box(.24, .02, .05, .4, -.63, .2 + i * .13, 'acd', 0, q) for i in range(4)]; [box(.07, .6, .07, s * .45, -.3, -.07, 'iron', 0, q) for s in (-1, 1)]
def _pane(q, w, h, m, trim='trimw'):
    """one window: frame, glass, cross bar, front to -Y"""
    box(w, .16, h, 0, 0, 0, trim, .03, q); box(w - .22, .06, h - .24, 0, -.07, .12, m, 0, q); box(w - .1, .1, .08, 0, -.09, h * .66, trim, .01, q)
def _modern(g, w=9, d=8, rl=0, rr=2.6, G=5.6, F=4.0, n=3, wall='wmint', band='trimw', sd=1, acs=5, plants=5, z0=None, roof=True):
    """tenement with round corner and long balconies"""
    q = random.Random(sd); H = G + n * F
    for k in range(n):
        z = G + k * F; poly(outl(w, d, rl, rr, .55), .34, band, 0, 0, z, g, bev=.06); poly(outl(w, d, rl, rr, .45), 1.35, wall, 0, 0, z + .3, g, bev=.05); poly(outl(w, d, rl, rr, .56), .16, band, 0, 0, z + 1.6, g, bev=.05); poly(outl(w, d, rl, rr, .475), .12, band, 0, 0, z + .8, g, bev=.02)
        poly(outl(w, d, rl, rr, -.35), F, 'inkm', 0, 0, z, g, bev=0)
        for i, (x, y, a, s) in enumerate(along(w, d, rl, rr, -.12, 1.15)):
            if y > d - 1: continue
            p = grp(x, y, z + 1.55, g, (0, 0, a)); _pane(p, s + .04, 1.95, q.choice(('glassm', 'glassd', 'glassl', 'glassm', 'curt1', 'curt3', 'curt2')))
            if i % 3 == 0: box(.3, .3, 2.0, -s / 2, -.05, 0, wall, .03, p)
        poly(outl(w, d, rl, rr, .12), .55, wall, 0, 0, z + F - .52, g, bev=.03)
        L = [p for p in along(w, d, rl, rr, .47, 1.6) if p[1] < d * .55]; q.shuffle(L)
        for x, y, a, s in L[:acs]: _ac(g, x, y, z + .42, a)
        for x, y, a, s in L[acs:acs + plants]: _bushy(g, x - .2 * math.sin(a), y + .42, z + 1.72, q)
    if roof:
        poly(outl(w, d, rl, rr, .5), .4, band, 0, 0, H, g, bev=.07); poly(outl(w, d, rl, rr, .3), 1.1, wall, 0, 0, H + .35, g, bev=.06); poly(outl(w, d, rl, rr, .4), .16, band, 0, 0, H + 1.4, g, bev=.05); box(w * .35, d * .4, 1.9, w * .12, d * .55, H + 1.4, wall, .06, g); cyl(.8, 1.3, -w * .22, d * .5, H + 1.7, 'airb', g, seg=28); [cyl(.06, .5, -w * .22 + a, d * .5 + b, H + 1.3, 'iron', g, seg=8, bev=0) for a in (-.5, .5) for b in (-.5, .5)]; rods([[(w * .2, d * .5, H + 3.2), (w * .2, d * .5, H + 5.4)], [(w * .2 - .6, d * .5, H + 4.9), (w * .2 + .6, d * .5, H + 4.9)], [(w * .2 - .4, d * .5, H + 4.4), (w * .2 + .4, d * .5, H + 4.4)]], .035, 'iron', 5, parent=g)
def _bushy(g, x, y, z, q):
    """little pot plant on a balcony"""
    m = q.choice(('clay', 'whitem', 'airb')); cyl(.17, .34, x, y, z, m, g, .23, 14, bev=.01); b = (x, y, z + .55, q.uniform(.26, .4)); ball(b[3] * .85, *b[:3], 'leafd', g, seg=10); _leafs(g, blob(q, b, 46), .12, q.randrange(999))
    if q.random() < .5: [ball(.07, *p, q.choice(('pet1', 'pet2', 'pet3')), g, seg=8) for p, nn in blob(q, (x, y, z + .6, b[3]), 7) if nn[2] > -.1]
def _flat(g, w=8.4, d=7, G=5.6, F=3.9, n=4, wall='wsalm', band='trimw', sd=1, cols=3, bal=1):
    """tenement with single windows, one column of small balconies and pipes"""
    q = random.Random(sd); H = G + n * F; box(w, d, H, 0, d / 2, 0, wall, .06, g); st = w / cols
    for k in range(n):
        z = G + k * F; box(w + .2, .24, .2, 0, 0, z - .06, band, .04, g)
        for c in range(cols):
            x = -w / 2 + st * (c + .5)
            if c == bal: box(st * .86, 1.0, .2, x, -.5, z + .25, band, .04, g); box(st * .8, .14, 1.1, x, -.93, z + .4, wall, .04, g); [box(.14, .9, 1.1, x + s * st * .4, -.5, z + .4, wall, .04, g) for s in (-1, 1)]; box(st * .9, .26, .13, x, -.93, z + 1.48, band, .03, g); _pane(grp(x, -.06, z + .5, g), st * .66, 2.7, q.choice(('glassd', 'glassm', 'curt2'))); (_bushy(g, x + q.uniform(-.6, .6), -.9, z + 1.6, q) if q.random() < .75 else None)
            else:
                _pane(grp(x - st * .17, -.06, z + 1.0, g), st * .36, 2.1, q.choice(('glassd', 'glassm', 'glassl', 'curt1'))); _pane(grp(x + st * .19, -.06, z + 1.0, g), st * .36, 2.1, q.choice(('glassd', 'glassm', 'curt3'))); box(st * .86, .62, .12, x, -.28, z + 3.3, band, .03, g)
                if q.random() < .6: _ac(g, x + q.choice((-.3, .3)) * st * .5, 0, z + .1)
                elif q.random() < .7: _bushy(g, x + .3, -.3, z + .95, q); box(1.0, .5, .08, x + .3, -.26, z + .88, 'iron', .02, g)
    rods([[(w / 2 - .3, -.14, 3), (w / 2 - .3, -.14, H)], [(w / 2 - .62, -.14, 3), (w / 2 - .62, -.14, H - 1.6)]], .1, 'pipe', 8, parent=g); box(w + .4, d + .2, .4, 0, d / 2, H, band, .06, g); box(w + .1, .3, 1.0, 0, .1, H + .3, wall, .05, g); box(w * .4, d * .4, 1.8, w * .15, d * .6, H + .3, wall, .05, g); cyl(.7, 1.2, -w * .2, d * .5, H + .7, 'whitem', g, seg=24)
def _front(g, w=8, t='面包店', en='Bakery', fas='airb', ink='whitee', a='airb', b='whitem', sd=1, G=5.6):
    """ground floor of a neighbour: sign, awning, window with goods, door"""
    q = random.Random(sd); box(w, .4, 1.25, 0, -.1, G - 1.35, fas, .06, g); L = zh(t, .86, -w * .16 if en else 0, G - .74, -.32, ink, g); (text(en, .5, w * .24, -.32, G - .74, ink, g, ext=.04, ft=O7) if en else None); box(w, .3, G - 1.3, 0, .1, 0, 'whitem', .04, g); box(w * .5, .1, 2.2, -w * .18, -.06, 1.4, 'inwall', .02, g); box(w * .54, .5, .16, -w * .18, -.2, 1.28, fas, .04, g); box(1.7, .12, 3.7, w * .3, -.08, 0, fas, .04, g); box(1.25, .08, 2.5, w * .3, -.13, .9, 'glassl', .02, g)
    for i in range(9): x = -w * .18 + (i - 4) * w * .052; m = q.choice(('crust', 'latte', 'coral', 'mintc', 'lampy')); (ball(.2, x, -.2, 1.62, m, g, (1.1, .8, .8), 12) if i % 2 else cyl(.16, q.uniform(.4, .8), x, -.2, 1.44, m, g, seg=14))
    awning(g, -w / 2 + .15, w / 2 - .15, -.1, G - 1.3, 1.7, .75, None, a, b)
def awning(g, x0, x1, y, z, out_=2.2, drop_=1.0, n=None, a='lampy', b='whitem'):
    """striped awning with a scalloped edge"""
    n = n or max(5, int((x1 - x0) / .85) // 2 * 2 + 1); w = (x1 - x0) / n; U = [0, .12, .3, .5, .7, .88, 1]
    for i in range(n): xa = x0 + i * w; surf([[(xa + w * u, y - out_ * t, z - drop_ * t - .14 * math.sin(pi * t)) for u in U] for t in (0, .25, .5, .75, 1)] + [[(xa + w * u, y - out_ - .02, z - drop_ - .3 - .3 * math.sin(pi * u) ** .7) for u in U]], (a, b)[i % 2], g, .05)
    rods([[(x0, y - out_, z - drop_), (x1, y - out_, z - drop_)]] + [[(x, y, z - drop_ - .6), (x, y - out_ + .05, z - drop_ - .04)] for x in (x0 + .1, x1 - .1)], .05, 'brass2', 6, parent=g)
# ---------- the café: Lanternfish Coffee. Origin = middle of the front on the pavement; round corner on the left
CW, CR = 13.0, 3.0; WX0, WX1, WZ0, WZ1 = -3.9, 1.7, 1.55, 4.75; DX, DW, DH = 4.0, 2.1, 4.7
def _cafe(g):
    x0, x1 = -CW / 2, CW / 2
    for a, b in ((WX1, DX - DW / 2), (DX + DW / 2, x1)): box(b - a, .6, 5.3, (a + b) / 2, .3, 0, 'paperw', .04, g); box(b - a - .02, .7, .9, (a + b) / 2, .3, 0, 'tram', .04, g)
    box(WX1 - WX0, .6, WZ0, (WX0 + WX1) / 2, .3, 0, 'tram', .04, g); [box(1.2, .08, .8, WX0 + .93 + i * 1.87, -.02, .38, 'tramg', .05, g) for i in range(3)]; box(x1 - WX0, .6, .7, (x1 + WX0) / 2, .3, 4.72, 'paperw', .03, g); box(WX1 - WX0 + .3, 1.0, .16, (WX0 + WX1) / 2, .1, WZ0 - .02, 'whitee', .05, g); [box(.13, .2, WZ1 - WZ0, WX0 + (WX1 - WX0) * i / 3, .25, WZ0, 'tram', .03, g) for i in range(4)]; box(WX1 - WX0, .2, .12, (WX0 + WX1) / 2, .25, 3.9, 'tram', .02, g)
    # round glass corner
    q = [p for p in outl(CW, 9, CR, 0, 0, 13)[:13]]; poly([(WX0 + .1, 1.2)] + [(-CW / 2, 8.8)] + q, WZ0, 'tram', 0, 0, 0, g, bev=.03) if False else None
    for x, y, a, s in along(CW, 9, CR, 0, 0, .95):
        if x > WX0 - .1 and y < .1 or x > 0: continue
        p = grp(x, y, 0, g, (0, 0, a)); box(s + .06, .5, WZ0, 0, .25, 0, 'tram', .02, p); box(s + .1, .7, .16, 0, .15, WZ0 - .02, 'whitee', .03, p); box(.13, .2, WZ1 - WZ0, -s / 2, .2, WZ0, 'tram', .03, p); box(s + .06, .5, .7, 0, .25, 4.72, 'paperw', 0, p); box(s, .04, WZ1 - WZ0, 0, .22, WZ0, 'cglass', 0, p)
    poly(outl(CW, 9, CR, 0, .25), 1.5, 'tram', 0, 0, 5.35, g, bev=.08); poly(outl(CW, 9, CR, 0, .4), .2, 'whitee', 0, 0, 6.8, g, bev=.06); poly(outl(CW, 9, CR, 0, .36), .14, 'whitee', 0, 0, 5.28, g, bev=.04)
    zh('灯笼鱼咖啡', 1.05, -1.75, 6.1, -.3, 'whitee', g, .06); text('Lanternfish Coffee', .6, 3.75, -.3, 6.08, 'lampy', g, ext=.05, bev=.01, ft=O7)
    box(DW + .5, 1.2, .2, DX, -.35, -.02, 'whitee', .05, g); awning(g, WX0 - .5, x1 - .15, -.2, 5.35, 2.3, .95, 13)
def _cafein(g):
    """warm room behind the window"""
    box(CW - .3, .2, 6, 0, 6.6, 0, 'inwall', 0, g); box(.2, 6, 6, CW / 2 - .2, 3.6, 0, 'inwall2', 0, g); box(CW - .4, 6.2, .1, 0, 3.6, .06, 'oak', 0, g); box(CW - .4, 6.2, .1, 0, 3.7, 5.2, 'inwall', 0, g)
    for z in (2.7, 3.9): box(8.6, .8, .12, -.8, 6.2, z, 'oak', .02, g); q = random.Random(int(z * 10)); [(cyl(.17, .34, -4.8 + i * .5, 6.1, z + .12, q.choice(('whitee', 'tramg', 'lampg', 'airb', 'whitee')), g, .2, 14, bev=0) if q.random() < .75 else cyl(.16, .7, -4.8 + i * .5, 6.1, z + .12, q.choice(('inkm', 'latte', 'tram')), g, seg=12)) for i in range(17)]
    box(6.4, 1.3, 1.9, -1.2, 3.9, 0, 'tram', .05, g); box(6.7, 1.5, .16, -1.2, 3.85, 1.9, 'oak', .04, g); box(1.9, .9, 1.0, -2.6, 3.9, 2.06, 'chrome', .1, g); box(1.96, .5, .3, -2.6, 3.8, 3.0, 'lampg', .06, g); [cyl(.11, .3, -3.0 + i * .8, 3.4, 2.1, 'whitee', g, .14, 14, bev=0) for i in range(2)]; lathe([(.3, 0), (.36, .02), (.4, .5), (0, .52)], -.4, 3.8, 2.06, 'glassl', g, 20); ball(.3, 1.0, 3.8, 2.3, 'crust', g, (1.3, 1, .7), 14); ball(.28, 1.5, 3.7, 2.26, 'crust', g, (1.2, 1, .7), 14)
    for x in (-3.4, -1.1, 1.0): rods([[(x, 2.0, 4.0), (x, 2.0, 5.2)]], .025, 'iron', 5, parent=g); lathe([(.5, 0), (.46, .06), (.16, .46), (.1, .5), (0, .5)], x, 2.0, 3.62, 'lampg', g, 24); ball(.15, x, 2.0, 3.66, 'bulb', g, seg=12)
    pic(1.5, 2.08, tex('menu', rough=.7), 3.9, 6.45, 3.3, g, UP)
def _cdoor(g):
    """hinge at the left, front to -Y"""
    w, h = DW - .08, DH - .06; [box(.3, .16, h, x, 0, 0, 'lampy', .04, g) for x in (.15, w - .15)]; [box(w - .5, .16, k, w / 2, 0, z, 'lampy', .03, g) for z, k in ((0, 1.15), (h - .32, .32), (2.7, .12))]; box(.09, .24, .9, w - .16, -.16, 1.9, 'brass2', .04, g); box(w - .56, .03, h - 1.4, w / 2, .02, 1.1, 'cglass', 0, g)
def _fish(g, s=1.0):
    """hanging sign: a lantern fish of enamel with its own small lamp; hook = origin"""
    B = curve([(-1.15, -.05), (-.95, .42), (-.35, .74), (.35, .66), (.85, .3), (1.05, .12), (.92, -.02), (.6, -.12), (.86, -.3), (.7, -.55), (.1, -.78), (-.6, -.62), (-1.0, -.3), (-1.15, -.05)], 5)[:-1]; q = grp(0, .09, -1.5, g, UP); q.scale = [s] * 3; poly([(a, b) for a, b in B][::-1], .18, 'lampg', 0, 0, 0, q, bev=.05)
    for P, z in (([(-1.0, .0), (-1.75, .55), (-1.62, .05), (-1.75, -.5)], .04), ([(-.55, .6), (-.1, 1.12), (.3, .98), (.25, .62)], .04), ([(-.45, -.1), (-.7, -.38), (-.3, -.42), (.05, -.2), (-.05, .05)], .17)): poly(P if sum((P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1]) for i in range(len(P))) > 0 else P[::-1], .1, 'tramg', 0, 0, z, q, bev=.03)
    cyl(.2, .06, .42, .24, .17, 'whitee', q, seg=24); cyl(.11, .06, .46, .24, .2, 'inkm', q, seg=20); tube([(.35, .6, .09), (.55, 1.15, .09), (1.1, 1.3, .09), (1.42, .95, .09)], .04, 'brass2', q); ball(.21, 1.44, .74, .09, 'bulb', q, seg=16); [tube([(x, .55, .09), (x, 1.5 / s, .09)], .025, 'iron', q) for x in (-.5, .2)]
    rods([[(-1.4 * s, 0, .02), (1.2 * s, 0, .02)]], .06, 'iron', 8, parent=g)
# ---------- things in front of the café
def _table(g):
    cyl(1.0, .09, 0, 0, 1.55, 'whitee', g, seg=48, bev=.03); torus(1.0, .05, 0, 0, 1.59, 'brass2', g, seg=48, k=8); cyl(.07, 1.5, 0, 0, .06, 'tram', g, seg=16); lathe([(.55, 0), (.55, .06), (.14, .16), (.08, .3)], 0, 0, 0, 'tram', g, 28)
def _chair(g, m='tram', seat='lampy'):
    """bistro chair, faces -Y"""
    cyl(.5, .1, 0, 0, .92, seat, g, seg=32, bev=.04); torus(.5, .045, 0, 0, .94, m, g, seg=32, k=8); L = [[(s * .36, y * .34, .92), (s * .46, y * .48, .02)] for s in (-1, 1) for y in (-1, 1)]; rods([np.array(p) for p in L], .045, m, 8, parent=g); torus(.4, .03, 0, 0, .45, m, g, seg=28, k=6)
    rods([dense([(-.42, .34, .92), (-.46, .5, 1.5), (-.4, .6, 1.95), (0, .64, 2.12), (.4, .6, 1.95), (.46, .5, 1.5), (.42, .34, .92)], .08), dense([(-.22, .42, .95), (-.26, .54, 1.5), (0, .6, 1.82), (.26, .54, 1.5), (.22, .42, .95)], .08)], .042, m, 8, parent=g)
def _cup(g, m='whitee', art=True):
    lathe(C([(0, .0), (.46, .02), (.52, .08), (.5, .06), (.3, .05), (0, .05)], 3), 0, 0, 0, m, g, 32); lathe(C([(.14, .05), (.2, .08), (.32, .28), (.35, .52), (.33, .53), (.3, .4)], 4), 0, 0, 0, m, g, 32); cyl(.325, .01, 0, 0, .44, 'latte', g, seg=28, bev=0); rods([dense([(.33, 0, .42), (.52, 0, .42), (.5, 0, .22), (.27, 0, .2)], .05)], .035, m, 7, parent=g)
    if art: poly([(.0, -.15), (.13, .02), (.12, .13), (.04, .14), (0, .09), (-.04, .14), (-.12, .13), (-.13, .02)], .008, 'foam', 0, 0, .449, g, bev=0)
def _tart(g):
    cyl(.52, .05, 0, 0, 0, 'airb', g, seg=32); lathe([(.3, .05), (.4, .28), (.36, .3), (.3, .22), (0, .22)], 0, 0, 0, 'crust', g, 24); cyl(.35, .05, 0, 0, .22, 'sesame', g, seg=24)
class Steam:
    """three soft curls over a cup: at(f, 0..1)"""
    def __init__(s, x, y, z, parent=None, k=1.):
        if 'steam' not in M: mat('steam', '#ffffff', .9, alpha=.42, emit=.35)
        s.g = grp(x, y, z, parent); s.k = k; s.o = [surf([[(0, 0, 0)] * 3 for _ in range(15)], 'steam', s.g) for _ in range(3)]
    def at(s, f, a):
        hide(s.g, a <= .01)
        for i, o in enumerate(s.o):
            t = np.linspace(0, 1, 15); h = s.k * a * (1.15 + .25 * i % .4); c = s.k * (.2 * (i - 1) + .13 * np.sin(t * 6 - f * .13 + i * 2.1) * t ** .7); w = s.k * .075 * np.sin(pi * np.clip(t * .94 + .06, 0, 1)) ** .7; o.data.vertices.foreach_set('co', np.stack([np.stack([c + e * w, np.full(15, .02 * i) + .05 * np.sin(t * 4 + i), t * h], 1) for e in (-1, 0, 1)], 1).astype(np.float32).ravel()); o.data.update()
def _aboard(g):
    """menu board, front leaf to -Y"""
    for k in (-1, 1): q = grp(0, k * .42, 0, g, (k * .17, 0, 0)); box(1.75, .1, 2.6, 0, 0, 0, 'tram', .04, q); (pic(1.5, 2.08, tex('menu', rough=.7), 0, -.056, 1.32, q, UP) if k < 0 else None)
    cyl(.05, 1.5, -.75, 0, 2.52, 'brass2', g, rot=(0, pi / 2, 0), seg=12)
def _case(g, m='lampy', dk='brass2', w=1.2, h=1.65, d=.66, ext=1.0, st=0):
    """hard suitcase on four wheels, handle pulled out; wide side to -Y"""
    z = .26; q = grp(0, d / 2, z + h / 2, g, UP); rrect(w, h, .24, d, m, 0, 0, 0, q, bev=.15, n=7); rrect(w + .035, h + .035, .25, .07, dk, 0, 0, d / 2 - .035, q, bev=.02, n=7)
    for y in (-d / 2, d / 2):
        for i in range(5): o = box(.1, .07, h * .72, (i - 2) * w * .165, y, z + h * .14, m, .03, g)
    for sx in (-1, 1):
        for sy in (-1, 1): box(.14, .14, .14, sx * w * .36, sy * d * .28, z - .1, 'rubber', .03, g); cyl(.12, .1, sx * w * .36 - .05, sy * d * .28, .12, 'rubber', g, rot=(0, pi / 2, 0), seg=16)
    tube([(-.2, 0, z + h), (-.17, 0, z + h + .1), (.17, 0, z + h + .1), (.2, 0, z + h)], .045, 'rubber', g); rods([[(s * w * .25, d * .3, z + h - .1), (s * w * .25, d * .3, z + h + ext)] for s in (-1, 1)], .04, 'chrome', 8, parent=g); box(w * .5 + .26, .16, .15, 0, d * .3, z + h + ext - .03, 'rubber', .06, g)
    if st == 1: cyl(.2, .02, w * .14, -d / 2 - .025, z + h * .66, 'whitee', g, rot=UP, seg=24); cyl(.13, .03, w * .14, -d / 2 - .025, z + h * .66, 'tram', g, rot=UP, seg=20); box(.42, .02, .24, -w * .18, -d / 2 - .045, z + h * .3, 'airb', .01, g, (0, .2, 0))
    if st == 2: poly([(.24 * math.cos(a) * (1 if i % 2 else .5), .24 * math.sin(a) * (1 if i % 2 else .5)) for i, a in enumerate(np.linspace(0, 2 * pi, 11)[:-1])], .02, 'lampy', -w * .15, -d / 2 - .035, z + h * .62, g, UP, .004)
    t = grp(w * .22, -d * .1, z + h + .06, g, (0, .5, .3)); rrect(.26, .4, .05, .03, 'paperw', .1, 0, -.36, t, UP, .005, 4); tube([(0, 0, .02), (.06, 0, -.08), (.1, 0, -.18)], .015, 'rubber', t)
CASES = dict(c0=('lampy', 'brass2', 1.25, 1.7, .68, .95, 1), c1=('airb', 'navy', 1.05, 1.4, .6, 1.1, 0), c2=('coral', 'corald', 1.3, 1.85, .72, .85, 2), c3=('whitee', 'tram', 1.1, 1.5, .62, 1.05, 1), c4=('mintc', 'tram', 1.0, 1.3, .58, 1.1, 0), c5=('navy', 'airb', 1.25, 1.75, .68, .9, 2))
# ---------- way: stop plates and ring marks
def _post(g, i=0, h=4.2, w=3.0):
    """enamel plate on a green post"""
    cyl(.1, h, 0, 0, 0, 'tram', g, seg=16); cyl(.34, .14, 0, 0, 0, 'tram', g, seg=24); ball(.17, 0, 0, h + .1, 'brass2', g, seg=14); q = grp(0, -.14, h - w * .2 - .15, g, UP); rrect(w, w * .4, .16, .1, 'whitee', 0, 0, -.05, q, bev=.03); o = pic(w * .955, w * .4 * .93, tex(f'stop{i}', rough=.35), 0, 0, .053, q); q2 = grp(0, .1, h - w * .2 - .15, g, UP); rrect(w, w * .4, .16, .08, 'tram', 0, 0, -.04, q2, bev=.02)
def _ring(g, last=False): cyl(.78, .16, 0, 0, 0, 'inkm' if last else 'tramg', g, seg=40, bev=.05); cyl(.46, .06, 0, 0, .14, 'lampg' if last else 'whitee', g, seg=32, bev=.02)
def _card(g, n='way', w=4.2):
    """one note cover as a thick card, standing, bottom at the origin"""
    h = w * 4 / 3; q = grp(0, 0, h / 2, g, UP); rrect(w, h, w * .05, .16, 'whitee', 0, 0, -.08, q, bev=.04); pic(w * .945, h * .96, tex('cover_' + n, rough=.45), 0, 0, .083, q)
# ---------- ground
def paving(g, x0, x1, y0, y1, z=0, s=1.6, sd=9, tact=None):
    q = random.Random(sd); ny = max(1, round((y1 - y0) / s)); nx = round((x1 - x0) / s); a, b = (x1 - x0) / nx, (y1 - y0) / ny
    for j in range(ny):
        for i in range(nx): box(a - .04, b - .04, .3, x0 + (i + .5) * a, y0 + (j + .5) * b, z - .3 + q.uniform(-.012, .012), 'pavy' if tact == j else ('pav3' if (i + j) % 2 else q.choice(('pav1', 'pav2', 'pav1'))), .025, g)
def kerb(g, x0, x1, y, z=0): n = int((x1 - x0) / 3); s = (x1 - x0) / n; [box(s - .05, .5, .62, x0 + (i + .5) * s, y, z - .6, 'kerb', .07, g) for i in range(n)]
def rails(g, x0, x1, y, z=-.44): [box(x1 - x0, .16, .05, (x0 + x1) / 2, y + s * 1.0, z, 'rail', .01, g) for s in (-1, 1)]; [box(x1 - x0, .5, .02, (x0 + x1) / 2, y + s * 1.0, z, 'road2', 0, g) for s in (-1, 1)]
# ---------- tram and train, our own designs
def _tram(g, L=10.5, W=2.9):
    pl = lambda o: [(a, b - W / 2) for a, b in outl(L, W, 1.0, 1.0, o)][:-2] + [(a, W / 2 - b) for a, b in outl(L, W, 1.0, 1.0, o)][:-2][::-1]
    S_ = lambda o, z, h, m, b=.04: poly(pl(o), h, m, 0, 0, z, g, bev=b)
    S_(-.25, .25, .4, 'rubber'); S_(0, .55, 1.6, 'tramg', .08); S_(.05, 1.95, .14, 'lampg'); S_(-.1, 2.05, 1.6, 'glassl', 0); S_(.02, 3.6, 1.45, 'tramg', .05); S_(.06, 3.62, .12, 'lampg'); S_(.06, 4.92, .12, 'lampg'); S_(-.1, 5.0, 1.45, 'glassl', 0); S_(.05, 6.4, .35, 'tramg', .08); S_(-.2, 6.7, .16, 'whitee', .06); S_(.06, .55, .1, 'lampg')
    P = pl(-.04); P.append(P[0]); P = np.array(P); D = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); n = 20
    for i in range(n):
        t = D[-1] * (i + .5) / n; x, y = np.interp(t, D, P[:, 0]), np.interp(t, D, P[:, 1]); k = min(len(P) - 2, int(np.searchsorted(D, t) - 1)); a = math.atan2(*(P[k + 1] - P[k])[::-1]); [box(.17, .16, h, x, y, z, 'tramg', .02, g, a) for z, h in ((2.05, 1.6), (5.0, 1.45))]; 
    [box(L - 2.4, .05, .07, 0, s * (W / 2 - .06), z, 'tramg', 0, g) for s in (-1, 1) for z in (3.15, 6.0)]
    for s in (-1, 1): pic(7.3, 1.02, tex('band', rough=.4), 0, s * (W / 2 + .036), 4.33, g, UP if s < 0 else (pi / 2, 0, pi))
    for s in (-1, 1): box(1.25, .06, 2.75, s * (L / 2 - 1.75), -W / 2 - .02, .85, 'lampg', .03, g); box(.95, .04, 1.4, s * (L / 2 - 1.75), -W / 2 - .06, 1.95, 'glassl', .02, g); cyl(.26, .14, s * (L / 2 + .02), 0, 1.35, 'brass2', g, rot=(0, s * pi / 2, 0), seg=24); cyl(.2, .05, s * (L / 2 + .15), 0, 1.35, 'bulb', g, rot=(0, s * pi / 2, 0), seg=20); box(.3, 1.6, .22, s * (L / 2 + .02), 0, .5, 'rubber', .05, g); [cyl(.42, .2, s * 2.6 + e, -W / 2 + .2, .42, 'iron', g, rot=UP, seg=24) for e in (-.75, .75)]
    rods([[(-.6, 0, 6.85), (1.4, 0, 8.9)], [(1.1, 0, 6.85), (1.4, 0, 8.9)], [(1.4, -.6, 8.9), (1.4, .6, 8.9)]], .055, 'iron', 6, parent=g); box(2.2, 1.2, .14, .3, 0, 6.8, 'iron', .04, g)
def _train(g, L=9.0, nose=4.2):
    """end car of a high-speed train, nose to +X"""
    J = 32; X = [-L] + [-L + (L) * i / 6 for i in range(1, 7)] + [nose * t for t in (.08, .18, .3, .42, .54, .66, .77, .86, .93, .975, .995, 1)]; R = []; W, H = 1.35, 2.7
    for x in X:
        t = max(0, x / nose); wz = W * (1 - t ** 2.6) ** .55 if t < 1 else .02; top = H * (1 - .80 * t ** 1.55) if t < 1 else H * .28; bot = .28 + .12 * t; c = (top + bot) / 2; hh = max(.02, (top - bot) / 2) * (1 if t < .9 else (1 - ((t - .9) / .1) ** 2) ** .5 if t < 1 else .02)
        R.append([(x, wz * abs(math.cos(a)) ** .62 * (1 if math.cos(a) > 0 else -1), c + hh * abs(math.sin(a)) ** .75 * (1 if math.sin(a) > 0 else -1)) for a in [2 * pi * j / J for j in range(J + 1)]])
    o = surf(R, 'whitee', g); [o.data.materials.append(M[m]) for m in ('tramg', 'lampg', 'inkm')]; I = []
    for i in range(len(R) - 1):
        for j in range(J):
            z = (R[i][j][2] + R[i][j + 1][2]) / 2; a = (j + .5) / J * 360; I.append(1 if z < .85 else 2 if z < 1.08 and i < 15 else 3 if X[i] >= nose * .17 and X[i] < nose * .6 and 38 < a < 142 and z > 1.3 else 0)
    o.data.polygons.foreach_set('material_index', I)
    for s in (-1, 1):
        for i in range(6): rrect(.92, .72, .2, .04, 'inkm', -L + 1.1 + i * 1.38, s * (W + .0), 1.72, g, UP if s < 0 else (-pi / 2, 0, 0), .01, 5)
        ball(.13, nose * .9, s * .52, .98, 'bulb', g, (1.6, .8, .6), 12)
# ---------- far towers, hills
def _tower(g, w=4.2, d=3.4, h=20, m='sw1', bay=3, sd=1):
    box(w, d, h, 0, 0, 0, m, .08, g); st = w / bay; Q = []
    for i in range(bay):
        x = -w / 2 + st * (i + .5); box(st * .62, .4, h - .8, x, -d / 2 - .1, .4, m, .04, g)
        for k in range(int((h - 1.4) / .95)): z = .8 + k * .95; Q.append([(x - st * .23, -d / 2 - .315, z), (x + st * .23, -d / 2 - .315, z), (x + st * .23, -d / 2 - .315, z + .52), (x - st * .23, -d / 2 - .315, z + .52)])
    quads(Q, 'farw', g); box(w * .9, d * .8, .3, 0, 0, h, m, .05, g); box(w * .3, d * .4, 1.1, -w * .15, 0, h, m, .05, g); cyl(.05, 2.4, -w * .15, 0, h + 1.1, 'sw4', g, bev=0)
def ridge(y, pts, m, z=0, d=6):
    P = curve(pts, 10); surf([[(x, y - d * (1 - t), z + h * math.sqrt(max(0, 1 - (1 - t) ** 2))) for t in (0, .1, .25, .45, .7, 1)] for x, h in P], m)
def towers(y, x0, x1, k=.6, peak=0, sd=4, z=0, gap=(2.4, 4.0)):
    for i, a in enumerate(((4.4, 3.4, 26, 'sw1', 3), (5.4, 3.4, 19, 'sw2', 4), (3.8, 3.4, 31, 'sw3', 3), (5.0, 3.6, 22, 'sw4', 4), (4.2, 3.4, 16, 'sw3', 3))): proto(f'tw{i}', _tower, *a, i)
    q = random.Random(sd); x = x0
    while x < x1: s = k * q.uniform(.8, 1.15) * (1 + peak * math.exp(-((x - (x0 + x1) / 2) / 14) ** 2)); put(f'tw{q.randrange(5)}', x, y + q.uniform(-3, 4), z, q.uniform(-.1, .1), (k, k, s)); x += q.uniform(*gap) * k / .6
def daysky(y=130, top=46, power=1.0): return sky(((0, '#fbeed0'), (.16, '#dff0ee'), (.42, '#b4dff2'), (1, '#6fbfe6')), y=y, top=top, power=power)
def cafe(x, y, floors=3):
    """the whole café building with moving parts"""
    if 'cglass' not in M: mat('cglass', '#dff4f8', .05, alpha=.07, spec=.6)
    g = grp(x, y, 0); proto('cafe', _cafe); proto('cafein', _cafein); proto('cdoor', _cdoor); proto('cafeup', _modern, CW, 9, CR, 0, 6.95, 4.1, floors, 'wcream', 'trimw', 5, 5, 6); proto('fish', _fish, 1.15); [put(n, parent=g) for n in ('cafe', 'cafein', 'cafeup')]; box(WX1 - WX0, .03, WZ1 - WZ0, (WX0 + WX1) / 2, .3, WZ0, 'cglass', 0, g); d = grp(DX - DW / 2 + .04, .3, .05, g); put('cdoor', parent=d); f = grp(6.0, -1.55, 10.0, g, (0, 0, 0)); put('fish', parent=f); return dict(g=g, door=d, fish=f)
STOCK = dict(bushA=(_bush,), bushB=(_bush, 'airb', .6, 1.1, 5, ('pet1', 'pet3')), bushC=(_bush, 'lampy', .56, .9, 8, ('pet3', 'pet2')), palm=(_palm,), palmY=(_palm, 'lampy', 10, 2.2, 6), treeA=(_tree,), treeB=(_tree, 7, 1.7, 3.9), cl0=(_cloud, 0), cl1=(_cloud, 1), table=(_table,), chair=(_chair,), cup=(_cup,), cupg=(_cup, 'tramg'), cupy=(_cup, 'lampg'), tart=(_tart,), aboard=(_aboard,), post0=(_post, 0, 4.2, 3.4), post1=(_post, 1), post2=(_post, 2), post3=(_post, 3), post9=(_post, 9), low0=(_post, 0, 1.75, 3.4), low2=(_post, 2, 1.7), low3=(_post, 3, 1.7), ring=(_ring,), ringy=(_ring, True), cardw=(_card, 'way'), cardq=(_card, 'quiet'), cardh=(_card, 'half'), tram=(_tram,), train=(_train,),
             tlA=(_modern, 9, 8, 0, 2.6, 5.6, 4.0, 3, 'wmint', 'trimw', 2, 4, 5), tlB=(_flat, 8.4, 7, 5.6, 3.9, 4, 'wsalm', 'trimw', 3), tlC=(_modern, 9.6, 8, 2.6, 0, 5.6, 4.0, 4, 'wblue', 'trimw', 6, 4, 4), tlD=(_flat, 7.6, 7, 5.6, 3.9, 3, 'wbut', 'trimw', 8, 3, 0), tlE=(_flat, 9, 7, 5.6, 3.9, 5, 'wsage', 'trimw', 12, 4, 2),
             frA=(_front, 8.4, '面包店', 'Bakery', 'coral', 'whitee', 'coral', 'whitem', 2), frB=(_front, 8.0, '理发店', 'Hair salon', 'navy', 'whitee', 'airb', 'whitem', 3), frC=(_front, 8.8, '甜品店', 'Dessert shop', 'mintc', 'inkm', 'mintc', 'whitem', 4), frD=(_front, 7.2, '餐厅', 'Restaurant', 'lampy', 'inkm', 'lampy', 'whitem', 5), frE=(_front, 8.6, '手作工作室', '', 'tram', 'whitee', 'tram', 'whitem', 6), **{k: (_case, *v) for k, v in CASES.items()})
def stock(*names): [proto(n, *STOCK[n]) for n in names]
def light_cheaply():
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'

# ---------- things on the counter (1 unit = 10 cm there)
def _drip(g):
    """pour-over: glass server, white cone, wooden collar"""
    if 'jar' not in M: mat('jar', '#e9f7f8', .05, alpha=.22, coat=.4)
    lathe(C([(0, .06), (.95, .04), (1.08, .2), (1.1, .9), (.9, 1.55), (.55, 1.95), (.6, 2.15), (.72, 2.2)], 5), 0, 0, 0, 'jar', g, 40); lathe(C([(0, .1), (.9, .1), (1.0, .25), (1.02, .8), (.96, 1.0)], 4) + [(0, 1.0)], 0, 0, 0, 'coffee', g, 36); cyl(.68, .3, 0, 0, 1.86, 'oak_v', g, seg=32, bev=.05); cyl(1.05, .1, 0, 0, 2.2, 'whitee', g, seg=40, bev=.03); lathe(C([(.4, 2.25), (.62, 2.6), (1.22, 3.55), (1.26, 3.6), (1.16, 3.58), (.6, 2.75), (0, 2.6)], 4), 0, 0, 0, 'whitee', g, 40)
    lathe([(1.12, 3.5), (1.24, 3.78), (1.2, 3.78), (.5, 2.75), (0, 2.7)], 0, 0, 0, 'foam', g, 30); lathe([(.85, 3.12), (0, 3.02)], 0, 0, 0, 'coffee', g, 28); rods([dense([(1.0, 0, 3.2), (1.75, 0, 3.3), (1.8, 0, 2.7), (.85, 0, 2.7)], .08)], .1, 'whitee', 8, parent=g); rods([dense([(1.0, 0, 1.5), (1.75, 0, 1.55), (1.85, 0, .8), (1.08, 0, .5)], .08)], .09, 'jar', 8, parent=g)
def _ticketp(g, m='ticket', m2='tram', w=2.1, h=1.05):
    """paper ticket with two bites and the route line on it; no operator, no words"""
    P = []; r = .13
    P += [(-w / 2, -h / 2), (w * .22 - r, -h / 2)] + [(w * .22 + r * math.cos(a), -h / 2 + r * math.sin(a)) for a in np.linspace(pi, 0, 9)] + [(w / 2, -h / 2), (w / 2, h / 2)] + [(w * .22 + r * math.cos(a), h / 2 - r * math.sin(a)) for a in np.linspace(0, pi, 9)] + [(-w / 2, h / 2)]
    poly(P, .025, m, parent=g, bev=0); [box(.03, .06, .006, w * .22, -h * .3 + i * .16, .024, m2, 0, g) for i in range(5)]; box(1.0, .09, .008, -.35, .12, .024, m2, 0, g); [cyl(.12, .012, -.85 + i * .5, .12, .024, m2, g, seg=20, bev=0) for i in range(3)]; [cyl(.065, .016, -.85 + i * .5, .12, .024, 'whitee' if i < 2 else 'lampy', g, seg=16, bev=0) for i in range(3)]; box(.9, .05, .006, -.4, -.2, .024, m2, 0, g); box(.6, .05, .006, -.55, -.33, .024, m2, 0, g)
STOCK.update(drip=(_drip,), tickA=(_ticketp,), tickB=(_ticketp, 'whitem', 'coral'), tickC=(_ticketp, 'airb', 'inkm'))
class Route:
    """the green line, raised a little, that draws itself: at(0..1)"""
    def __init__(s, pts, r=.2, m='tramg', parent=None, flat_=.45):
        s.P = dense(pts, .12) if len(pts) > 2 else np.array(pts); s.o = tube([tuple(p) for p in s.P], r, m, parent, smooth=False); s.o.data.bevel_factor_mapping_end = 'SPLINE'; s.L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(s.P, axis=0), axis=1))]); s.o.scale.z = flat_; s.k = flat_
    def pos(s, t): d = cl(t) * s.L[-1]; return np.array([np.interp(d, s.L, s.P[:, i]) for i in range(3)])
    def at(s, t): s.o.data.bevel_factor_end = max(.0001, cl(t)); hide(s.o, t <= 0)
