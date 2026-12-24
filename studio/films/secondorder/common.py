"""SecondOrder film: the app's street, built as a miniature. Materials and models shared by the four shots. A model is built once, fused into one mesh, then placed with put()."""
import numpy as np
FD = '/home/claude/biz/films/secondorder/'; BIG = FD + 'fonts/big.ttf'; BIGW = FD + 'fonts/bigw.ttf'; SMALL = FD + 'fonts/small.ttf'
exec(open(FD + 'helpers.py').read())
for n, a in dict(navy=('#16184d', .45, 0, 0, .25), navyd=('#0d0f36', .6), navyg=('#191c5e', .22, 0, 0, .7), tomato=('#dc321e', .42, 0, 0, .25), tomg=('#e0331d', .16, 0, 0, .8), deep=('#a81f10', .5), green=('#1e6b52', .4, 0, 0, .3), greeng=('#1e6b52', .15, 0, 0, .8), white2=('#fbf9ff', .6), whiteg=('#fbf8f2', .14, 0, 0, .8), violet=('#6a54bf', .5, 0, 0, .1), lil=('#c3b1f0', .75), lil2=('#ab97e2', .75), lil3=('#ddd1f8', .8), lil4=('#8f7bd0', .7), pale=('#efe9fd', .8),
                 wallw=('#f3effc', .85), wallp=('#d2c2f5', .85), wallv=('#a08add', .85), walln=('#2b2d78', .8), roofn=('#23256b', .7), roofv=('#7b67c4', .7), rooft=('#c23a28', .7), brass2=('#e0b04a', .22, 1), iron=('#14163f', .38, .3), glassd=('#2a2d73', .08, 0, 0, .9), glassl=('#b9c6f7', .08, 0, 0, .9), lit=('#ffcf73', .5, 0, 1.6), lit2=('#ffb95a', .5, 0, 1.1), curt=('#fff3da', .9, 0, .5), card=('#fdfcff', .75), kraft=('#d3a471', .85), kraft2=('#bd8a57', .85), string=('#fdf8ea', .9), tw_w=('#fdf8ea', .9), tw_r=('#dc321e', .85),
                 stone=('#cfc4e6', .85), stone2=('#bfb2dc', .85), stone3=('#ddd4ef', .85), cob=('#8c80b8', .7), cob2=('#7a6dab', .7), cob3=('#9f94c8', .7), kerb=('#e9e3f7', .8), clay=('#c98f66', .8), claybody=('#d9b48f', .85), ochre=('#f0b429', .2, 0, 0, .7), celad=('#a9cdb9', .15, 0, 0, .8), blush=('#f3a58f', .2, 0, 0, .7), tea=('#5a2f16', .12), rubber=('#1b1d33', .75), leafd=('#2b6140', .7), leafa=('#3f8a55', .55), leafb=('#7fbf6a', .55), leafc=('#2f7348', .55), aut1=('#e8a02c', .7), aut2=('#dc5a2a', .7), aut3=('#f2c64d', .7), petal=('#ee4b33', .6), petal2=('#ffd25e', .6), petal3=('#fff4f7', .6), petal4=('#b295f2', .6), inwall=('#f6d9a4', .85), inwall2=('#efc686', .8), pink=('#f2a7a0', .6)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    """two-tone material with streaks: wood or wicker"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .32; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .68; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('oak', '#d9a468', '#b67c42', (.35, 5, 5), .42, .1); grain('oak_v', '#d9a468', '#b67c42', (5, 5, .35), .45); grain('walnut', '#8a5733', '#5b341b', (.35, 5, 5), .38, .15); grain('wick', '#dcaa68', '#a86f33', (4, 4, 4), .6, dist=.4); grain('wick2', '#c08848', '#8f5a28', (4, 4, 4), .6, dist=.4)
def speckle(name, c1, c2, sc=26, cut=.36, rough=.16, coat=.8):
    """stoneware glaze with small dark specks"""
    m = grain(name, c1, c2, (sc, sc, sc), rough, coat, 0); e = [n for n in m.node_tree.nodes if n.type == 'VALTORGB'][0].color_ramp.elements; e[0].position = cut - .03; e[1].position = cut; return m
speckle('speck', '#faf5ea', '#9a7f68'); speckle('speckl', '#cdbdf3', '#6a54bf'); speckle('speckr', '#e2361f', '#8e1a0c')
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(FD + f'tex/{n}.png', **k)
    return _P[key]
def ink(n, bump=0):
    """printed ink with see-through ground"""
    m = tex(n, rough=.8); nt = m.node_tree; t = [q for q in nt.nodes if q.type == 'TEX_IMAGE'][0]; nt.links.new(t.outputs['Alpha'], nt.nodes['Principled BSDF'].inputs['Alpha']); return m
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
# ---------- pottery: raw clay foot, glaze above
def _cup(g, gl='tomg', r=.95, h=1.7, inside='whiteg', tea_=False):
    lathe(C([(.0, .04), (r * .7, 0), (r * .86, .1), (r * .95, .3)]), 0, 0, 0, 'claybody', g, 40); lathe(C([(r * .95, .28), (r * 1.0, .5), (r, h * .7), (r * 1.02, h - .04), (r * .99, h + .03), (r * .93, h), (r * .9, h * .7), (r * .86, .4), (0, .32)]), 0, 0, 0, gl, g, 44)
    if inside: lathe(C([(r * .925, h - .06), (r * .885, h * .6), (r * .84, .45), (0, .36)]), 0, 0, 0, inside, g, 40)
    if tea_: cyl(r * .9, .02, 0, 0, h * .8, 'tea', g, bev=0)
    rods([dense([(r * .97, 0, h * .8), (r * 1.45, 0, h * .84), (r * 1.72, 0, h * .55), (r * 1.45, 0, h * .25), (r * .97, 0, h * .3)], .07)], .15, gl, 10, parent=g)
def _bowl(g, gl='speck', r=1.25, h=1.0, inside='celad'):
    lathe(C([(0, .02), (r * .42, 0), (r * .45, .12), (r * .62, .24)]), 0, 0, 0, 'claybody', g, 40); lathe(C([(r * .6, .22), (r * .85, h * .5), (r * .99, h * .92), (r, h), (r * .95, h)]), 0, 0, 0, gl, g, 44); lathe(C([(r * .96, h - .01), (r * .8, h * .5), (r * .5, .3), (0, .24)]), 0, 0, 0, inside, g, 40)
def _teapot(g, gl='speckl', lid='tomg'):
    lathe(C([(0, .03), (.8, 0), (.9, .1), (1.02, .28)]), 0, 0, 0, 'claybody', g, 44); lathe(C([(1.0, .26), (1.32, .7), (1.42, 1.15), (1.25, 1.65), (.85, 1.98), (.72, 2.02), (.6, 2.0)]), 0, 0, 0, gl, g, 48); lathe(C([(.76, 0), (.7, .1), (.45, .26), (.14, .33), (.12, .42), (.2, .54), (.14, .66), (0, .69)]), 0, 0, 2.0, lid, g, 36)
    rods([dense([(1.15, 0, .85), (1.75, 0, 1.05), (2.0, 0, 1.6), (2.35, 0, 1.95)], .08)], .17, gl, 10, parent=g); rods([dense([(-.98, 0, 1.75), (-1.7, 0, 1.95), (-2.05, 0, 1.4), (-1.7, 0, .8), (-1.2, 0, .75)], .08)], .13, gl, 10, parent=g)
def _vase(g, gl='celad', k=1.0, neck=.32):
    lathe(C([(0, .03), (.55, 0), (.62, .1), (.74, .28)]), 0, 0, 0, 'claybody', g, 40); lathe(C([(.72, .26), (1.0, .85), (1.02, 1.3), (.7, 1.95), (neck, 2.4), (neck * .95, 2.75 * k), (neck * 1.35, 3.0 * k), (neck * 1.15, 3.0 * k), (neck * .8, 2.6), (0, 2.5)]), 0, 0, 0, gl, g, 44)
def _jug(g, gl='ochre'):
    lathe(C([(0, .03), (.7, 0), (.78, .1), (.88, .3)]), 0, 0, 0, 'claybody', g, 40); lathe(C([(.86, .28), (1.05, .9), (.95, 1.5), (.66, 1.95), (.72, 2.35), (.66, 2.36), (.58, 1.95), (0, 1.8)]), 0, 0, 0, gl, g, 44); rods([dense([(.68, 0, 2.1), (1.4, 0, 2.15), (1.6, 0, 1.4), (.98, 0, .85)], .07)], .13, gl, 10, parent=g)
def _plate(g, gl='speck'): lathe(C([(0, 0), (.7, 0), (1.35, .18), (1.45, .24), (1.4, .28), (.75, .1), (0, .08)]), 0, 0, 0, gl, g, 44)
def shelf_pots(x0, x1, y, z, seed=1, s=1, kinds=('cupR', 'cupL', 'cupW', 'cupN', 'bowlW', 'bowlR', 'pot', 'vaseC', 'vaseN', 'jugO', 'plates')):
    q = random.Random(seed); x = x0; W = dict(cupR=2.8, cupL=2.8, cupW=2.8, cupN=2.8, cupC=2.8, bowlW=2.6, bowlR=2.6, pot=4.5, vaseC=2.2, vaseN=2.2, vaseR=2.2, jugO=2.8, plates=3.0); last = None; r = []
    while True:
        k = q.choice([k_ for k_ in kinds if k_ != last]); last = k; w = W[k] * s
        if x + w > x1: break
        o = put(k, x + w / 2 - (.22 * s if k[:3] in ('cup', 'jug') else 0), y + q.uniform(-.1, .1), z, q.uniform(-.25, .25) if k[:3] != 'cup' else q.choice((0, .3, -.35)), s); r.append(o); x += w + s * q.uniform(.1, .5)
        if k[:4] == 'bowl' and q.random() < .7: put(q.choice(('bowlW', 'bowlR')), o.location.x, o.location.y, z + .55 * s, q.random(), s * .93)
    return r
# ---------- basket, tag, envelope, parcels
def rr2(w, d, r, s):
    """point and outward direction on a rounded rectangle at s in 0..1"""
    a, b = w / 2 - r, d / 2 - r; L = [2 * b, pi * r / 2, 2 * a, pi * r / 2] * 2; t = s % 1 * sum(L)
    for i, l in enumerate(L):
        if t <= l or i == 7:
            q = i // 2 * pi / 2
            if i % 2 == 0: return [(r + a, -b + t), (a - t, r + b), (-a - r, b - t), (-a + t, -b - r)][i // 2], (math.cos(q), math.sin(q))
            c = [(a, b), (-a, b), (-a, -b), (a, -b)][i // 2]; e = q + t / r; return (c[0] + r * math.cos(e), c[1] + r * math.sin(e)), (math.cos(e), math.sin(e))
        t -= l
def _basket(g, w=4.6, d=3.3, h=2.1, r=1.3, rows=9, liner='ging'):
    """woven shopping basket with a lining and one tall handle"""
    per = 2 * (w + d) - 8 * r + 2 * pi * r; st = int(per / .46) // 2 * 2; N = st * 6; dz = h / rows; Sx = [rr2(w, d, r, i / N) for i in range(N)]; X = np.array([s[0] for s in Sx]); O = np.array([s[1] for s in Sx]); P = [[], []]; fl = .5
    for k in range(rows): z = (k + .5) * dz; f = fl * (z / h) - .32; a = .075 * np.sin(pi * np.arange(N) / 6 + pi * k); q = X + O * (f + a)[:, None]; P[k in (3, 6)].append(np.column_stack([q, np.full(N, z)]))
    rods(P[0], dz * .54, 'wick', 6, True, g); rods(P[1], dz * .54, 'wick2', 6, True, g); rods([[(*(X[i * 6 + 3] + O[i * 6 + 3] * (fl * (z / h) - .32)), z) for z in np.linspace(0, h, 5)] for i in range(st)], .07, 'wick2', 6, parent=g)
    for ph in (0, pi):
        for zz, ff, R in ((h + .02, fl - .32, .1), (.06, -.32, .09)): t = np.arange(N) / N * 2 * pi * (st / 2); q = X + O * (ff + .075 * np.cos(t + ph))[:, None]; rods([np.column_stack([q, zz + .07 * np.sin(t + ph)])], R, 'wick', 7, True, g)
    poly([tuple(p * .9) for p in X[::3]], .06, 'wick2', 0, 0, .06, g, bev=0); f2 = fl - .32
    if liner: surf([[(*(X[i % N] + O[i % N] * (e + .035 * math.sin(i * .5) * (z > h * .8))), z) for e, z in ((-.5, h * .3), (-.12, h * .9), (f2 - .02, h + .15), (f2 + .2, h + .1), (f2 + .25, h - .3 + .08 * math.sin(i * .5)), (f2 + .24, h - .55 + .12 * math.sin(i * .31)))] for i in range(0, N + 1, 2)], tex(liner, rough=.9), g, .015, uv=lambda i, j: (i * 2 / N * per / 2.4, j * .22))
    H = 2.75; a = np.linspace(0, pi, 40); hx = (w / 2 + f2 - .05); hp = np.stack([hx * np.cos(a) * (1 - .12 * np.sin(a)), np.zeros(40), h - .1 + H * np.sin(a) ** .8], 1)
    for ph in (0, 2 * pi / 3, 4 * pi / 3): t = np.linspace(0, 40, 160); q = np.stack([np.interp(np.linspace(0, 39, 160), range(40), hp[:, i]) for i in range(3)], 1); q[:, 1] += .1 * np.cos(t + ph); rad = q.copy(); rad[:, 1] = 0; rad[:, 2] -= h; n = np.linalg.norm(rad, axis=1)[:, None] + 1e-6; q += rad / n * (.1 * np.sin(t + ph))[:, None]; rods([q], .1, 'wick' if ph else 'wick2', 7, parent=g)
def _tissue(g, w=3.4, d=2.2, m='lil3', sd=2, n=60, k=9):
    """crumpled tissue paper"""
    q = random.Random(sd); P = [q.uniform(0, 6.3) for _ in range(8)]
    surf([[((i / n - .5) * w, (j / 30 - .5) * d, .38 * abs(math.sin(i * .37 + P[0] + 1.2 * math.sin(j * .3))) + .3 * abs(math.sin(j * .5 + P[1] + math.sin(i * .21 + P[2]))) - 1.1 * (max(abs(i / n - .5), abs(j / 30 - .5)) * 2) ** 5) for j in range(31)] for i in range(n + 1)], m, g, .01)
def _tag(g, img='tag', w=1.5):
    """price tag hanging from the origin; front to -Y"""
    h = w * 760 / 600; c = w * .22; z0 = -.55 - h; P = [(-w / 2, z0), (w / 2, z0), (w / 2, z0 + h - c), (w / 2 - c, z0 + h), (-w / 2 + c, z0 + h), (-w / 2, z0 + h - c)]; q = grp(0, 0, 0, g, (pi / 2, 0, 0)); poly(P, .06, 'pale', parent=q, bev=.012); flat([(a * .985, z0 + h / 2 + (b - z0 - h / 2) * .985) for a, b in P], tex(img, rough=.7), .064, q, (-w / 2, w / 2, z0, z0 + h)); hz = z0 + h - w * .17; torus(w * .075, w * .03, 0, hz, .07, 'brass2', q, k=8, seg=24); cyl(w * .055, .012, 0, hz, .064, 'navyd', q, seg=20, bev=0); twine([(0, -.03, hz), (-.05, -.14, hz + .02), (-.16, -.1, hz + .3), (-.08, 0, -.08), (0, .04, 0), (.1, .04, -.1), (.13, .02, hz + .3), (.03, .06, hz + .1)], .04, g)
def _env(g, img='e1', w=3.0):
    """envelope standing upright, centre at the origin, address side to -Y"""
    h = w * 2 / 3; q = grp(0, 0, 0, g, (pi / 2, 0, 0)); rrect(w, h, .07, .1, 'card', 0, 0, -.05, q, bev=.03); pic(w * .985, h * .985, tex(img, rough=.7), 0, 0, .0525, q); pic(w * .985, h * .985, tex('eback', rough=.7), 0, 0, -.0525, q, (pi, 0, pi)); poly([(-w / 2 + .06, h / 2 - .04), (0, -h * .1), (w / 2 - .06, h / 2 - .04)], .03, 'pale', 0, 0, -.056, q, (pi, 0, pi), .008)
def _parcel(g, w=3, d=2.2, h=1.8, m='kraft', label=True, tw=True, st='b1'):
    box(w, d, h, 0, 0, 0, m, .07, g); box(w * .16, d + .02, .015, 0, 0, h - .004, 'kraft2', 0, g); box(w * .16, .015, h * .34, 0, -d / 2 - .004, h * .66, 'kraft2', 0, g)
    if label: lw = min(w * .5, h * .95); q = grp(-w * .06, -d / 2 - .012, h * .42, g, (pi / 2, 0, 0)); pic(lw, lw * 2 / 3, tex('label', rough=.75), 0, 0, .005, q)
    if st: s = h * .36; perf(grp(w * .34, -d / 2 - .01, h * .68, g, (pi / 2, 0, 0)), s, st, .02, 6)
    if tw: e = .03; twine([(-w * .32, -d / 2 - e, .02), (-w * .32, -d / 2 - e, h * .5), (-w * .32, -d / 2 - e, h + e), (-w * .32, 0, h + e + .02), (-w * .32, d / 2 + e, h + e), (-w * .32, d / 2 + e, 0)], .045, g); twine([(-w / 2 - e, .1, 0), (-w / 2 - e, .1, h * .5), (-w / 2 - e, .1, h + e), (0, .1, h + e + .02), (w / 2 + e, .1, h + e), (w / 2 + e, .1, 0)], .045, g)
def perf(g, w, img, th=.12, n=9, edge='white2'):
    """real postage stamp with bitten edges, lying flat in g (centre at the origin), w wide. The picture is 64 : 88"""
    W = w; iw = W * .8; ih = iw * 88 / 64; H = ih + (W - iw); st = W / n; m = round(H / st); sy = H / m; r = st * .29; P = []
    def side(x0, y0, dx, dy, k, s):
        nx, ny = -dy, dx
        for i in range(k):
            cx, cy = x0 + dx * s * (i + .5), y0 + dy * s * (i + .5)
            for a in np.linspace(pi, 0, 7): P.append((cx + dx * r * math.cos(a) + nx * r * math.sin(a), cy + dy * r * math.cos(a) + ny * r * math.sin(a)))
    side(-W / 2, -H / 2, 1, 0, n, st); side(W / 2, -H / 2, 0, 1, m, sy); side(W / 2, H / 2, -1, 0, n, st); side(-W / 2, H / 2, 0, -1, m, sy)
    poly(P, th, edge, parent=g, bev=min(.03, th * .2)); pic(iw, ih, tex('st_' + img, rough=.55), 0, 0, th + .003, g); return H
# ---------- street furniture
def _pillar(g):
    """round post box, slot and door to -Y, 8 tall"""
    lathe(C([(0, 0), (1.95, 0), (1.95, .1), (1.95, .95), (1.86, 1.05), (1.72, 1.1)], 3), 0, 0, 0, 'navy', g, 64); lathe([(1.7, 1.0), (1.7, 6.1), (1.78, 6.14), (1.78, 6.36), (1.7, 6.4), (1.7, 6.72), (0, 6.72)], 0, 0, 0, 'tomg', g, 64); lathe(C([(1.7, 0), (2.12, .06), (2.18, .2), (2.12, .42), (1.7, .72), (.9, 1.02), (.3, 1.12), (0, 1.13)], 5), 0, 0, 6.68, 'tomg', g, 64)
    for i in range(24): a = 2 * pi * i / 24; o = ball(.13, 2.1 * math.cos(a), 2.1 * math.sin(a), 6.9, 'tomg', g, (.7, .7, 1), 12)
    def bent(w, h, z, r, m, th, a0=0, uvm=None): return surf([[((r + th * 0) * math.sin((i / 24 - .5) * w / r + a0), -r * math.cos((i / 24 - .5) * w / r + a0), z + j * h) for j in (0, 1)] for i in range(25)], uvm or m, g, th, uv=(lambda i, j: (i / 24, j)) if uvm else None)
    bent(2.1, .95, 5.0, 1.74, 'tomg', .14); bent(1.75, .42, 5.27, 1.815, 'navyd', .02); bent(1.95, .16, 5.74, 1.95, 'tomg', .3)
    bent(2.3, 3.2, 1.45, 1.73, 'tomg', .1); bent(1.5, 1.2, 3.0, 1.80, 'white2', .04); bent(1.46, 1.16, 3.02, 1.826, 'white2', 0, uvm=tex('plate', rough=.4)); ball(.13, .95 * .9, -1.62, 2.55, 'brass2', g, seg=16); [bent(.16, .5, z, 1.80, 'deep', .1, -.68) for z in (1.75, 3.9)]
def _lampost(g, h=11):
    """cast iron street lamp; lantern centre at z = h"""
    lathe(C([(0, 0), (.95, 0), (.95, .25), (.72, .4), (.7, 1.3), (.5, 1.55), (.34, 1.9), (.3, 2.6), (.22, h - 2.4), (.3, h - 2.2), (.2, h - 2.0), (.18, h - 1.35), (.5, h - 1.15), (0, h - 1.1)], 3), 0, 0, 0, 'iron', g, 24); [torus(R, .07, 0, 0, z, 'iron', g, k=8, seg=24) for R, z in ((.33, 2.7), (.28, 6.0), (.3, h - 2.3))]
    tube([(-1.1, 0, h - 2.6), (1.1, 0, h - 2.6)], .07, 'iron', g); [ball(.13, x, 0, h - 2.6, 'iron', g, seg=12) for x in (-1.15, 1.15)]
    for k in range(4):   # four sided lantern, wider at the top
        a = pi / 4 + k * pi / 2; b = a + pi / 2; p = lambda r, an, z: (r * math.cos(an), r * math.sin(an), h + z); rods([[p(.62, a, -1.05), p(1.08, a, .8)], [p(.62, a, -1.05), p(.62, b, -1.05)], [p(1.08, a, .8), p(1.08, b, .8)]], .07, 'iron', 6, parent=g)
    lathe([(1.25, .78), (1.2, .9), (.55, 1.4), (.5, 1.62), (.3, 1.7), (.1, 1.85), (.09, 2.15), (0, 2.2)], 0, 0, h, 'iron', g, 4, rot=(0, 0, pi / 4)); ball(.14, 0, 0, h + 2.2, 'iron', g, seg=12)
def _bench(g, w=6):
    for x in (-w / 2 + .5, w / 2 - .5): rods([dense([(x, -.9, 0), (x, -.75, .9), (x, -.8, 1.75), (x, .3, 1.7), (x, .75, 2.6), (x, .95, 3.7)], .1), dense([(x, .3, 1.7), (x, .6, .8), (x, .95, 0)], .1), dense([(x, -.8, 1.75), (x, -.85, 2.6), (x, .55, 2.65)], .1)], .1, 'iron', 8, parent=g)
    for i in range(4): box(w, .34, .13, 0, -.68 + i * .39, 1.8, 'oak', .04, g)
    for i in range(3): box(w, .13, .36, 0, .52 + i * .13, 2.35 + i * .5, 'oak', .04, g, (-.27, 0, 0))
def _bike(g):
    """old bicycle, side view, facing +X, 1.7 radius wheels, basket in front"""
    R = 1.55; A, B = (-2.35, 0, R), (2.45, 0, R)
    for x, y, z in (A, B):
        torus(R, .1, x, y, z, 'rubber', g, (pi / 2, 0, 0), 48, 10); torus(R - .11, .055, x, y, z, 'white2', g, (pi / 2, 0, 0), 48, 8); cyl(.13, .34, x, .17, z, 'steel', g, rot=(pi / 2, 0, 0), seg=16); rods([[(x, 0, z), (x + (R - .12) * math.cos(a), 0, z + (R - .12) * math.sin(a))] for a in np.linspace(0, 2 * pi, 17)[:-1]], .016, 'steel', 4, parent=g)
        a = np.linspace(.15 * pi, .95 * pi, 24) if x < 0 else np.linspace(.1 * pi, .85 * pi, 24); rods([np.stack([x + (R + .17) * np.cos(a), np.zeros(24), z + (R + .17) * np.sin(a)], 1)], .07, 'tomg', 8, parent=g)
    BB, SE, HE = (-.25, 0, 1.35), (-.95, 0, 3.9), (1.75, 0, 3.95); rods([[BB, SE], [BB, HE], dense([(-.8, 0, 3.35), (.5, 0, 2.5), (1.65, 0, 3.55)], .1), [A, BB], [A, (-.8, 0, 3.4)], [B, (2.0, 0, 3.3), HE, (1.7, 0, 4.4)]], .1, 'tomg', 10, parent=g)
    rods([dense([(1.2, -.95, 4.35), (1.45, -.6, 4.55), (1.72, 0, 4.4), (1.45, .6, 4.55), (1.2, .95, 4.35)], .08)], .06, 'steel', 8, parent=g); [cyl(.09, .5, 1.42 - .45, y, 4.33 - .02, 'walnut', g, rot=(0, pi / 2, 0)) for y in (-.95, .95)]
    o = ball(.45, -1.05, 0, 4.05, 'walnut', g, (1.25, .62, .34), 20); cyl(.42, .06, -.25, -.12, 1.35, 'steel', g, rot=(pi / 2, 0, 0), seg=24); rods([[(-.25, -.15, 1.35), (.15, -.2, .75)], [(-.25, .1, 1.35), (-.65, .16, 1.95)]], .05, 'steel', 6, parent=g); box(.4, .3, .1, .18, -.32, .68, 'rubber', .03, g)
    q = grp(2.55, 0, 3.55, g); q.scale = [.42] * 3; _basket(q, 4.4, 3.4, 2.2, 1.0, 7, None)
def _flower(q, g, x, y, z, m, k=5, s=.16, sp=.3):
    """one small bunch: several balls of petals"""
    for i in range(k): a = q.uniform(0, 6.3); r = q.uniform(0, sp); ball(s * q.uniform(.8, 1.25), x + r * math.cos(a), y + r * math.sin(a) * .7, z + q.uniform(-.08, .16), m, g, (1, 1, .85), 8)
def _leafs(g, pts, s=.17, sd=3, ms=('leafa', 'leafb', 'leafc')):
    q = random.Random(sd); V, F, I = [], [], []
    for c, n in pts:
        n = Vector(n).normalized(); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector(c); up = n * s * .5; k = len(V); e = s * q.uniform(.75, 1.3); V += [tuple(c - t * e), tuple(c - b * e * .5 + up * .5), tuple(c + t * e + up), tuple(c + b * e * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.choice((0, 0, 1, 2)))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def _wbox(g, w=3, col='green', fl=('petal', 'petal3', 'petal2'), sd=1):
    """window box full of flowers; back edge at y = 0"""
    q = random.Random(sd); box(w, .75, .62, 0, -.42, 0, col, .05, g); box(w + .12, .87, .12, 0, -.42, .55, col, .04, g); pts = []
    for i in range(int(70 * w)): x, y = q.uniform(-w / 2, w / 2), q.uniform(-.85, -.05); pts.append(((x, y, .62 + q.uniform(0, .5) - .5 * max(0, -.72 - y) * 4), (q.uniform(-.6, .6), q.uniform(-1, .1), 1)))
    _leafs(g, pts, .17, sd)
    for i in range(int(3.4 * w)): _flower(q, g, -w / 2 + (i + .5) / 3.4 + q.uniform(-.08, .08), q.uniform(-.75, -.25), 1.08 + q.uniform(-.08, .28), fl[i % len(fl)], 5, .13, .2)
def _bucket(g, m='white2', fl='petal', n=13, sd=1, h=1.5, col='steel'):
    """zinc bucket of tulips"""
    lathe([(.62, 0), (.66, .04), (.86, h - .06), (.92, h), (.86, h), (.8, h - .2), (0, h - .2)], 0, 0, 0, col, g, 32); torus(.88, .05, 0, 0, h, col, g, k=8, seg=32); q = random.Random(sd); S_, pts = [], []
    for i in range(n):
        a = i * 2.4; r = .1 + .62 * math.sqrt(i / n); x, y = r * 1.25 * math.cos(a), r * 1.0 * math.sin(a); z = h + 1.25 + q.uniform(-.3, .45) - .3 * r; S_.append([(x * .4, y * .4, h - .3), (x * .75, y * .75, h + .5), (x, y, z)]); o = lathe(C([(0, 0), (.2, .08), (.27, .3), (.2, .52), (.1, .56), (0, .5)], 3), x, y, z - .06, fl if isinstance(fl, str) else fl[i % len(fl)], g, 10, (q.uniform(-.2, .2), q.uniform(-.2, .2), 0))
        for _ in range(2): pts.append(((x * .8 + q.uniform(-.2, .2), y * .8, h + q.uniform(.1, .8)), (math.cos(a), math.sin(a), .4)))
    rods(S_, .035, 'leafa', 5, parent=g); _leafs(g, pts * 2, .3, sd)
def _tree(g, sd=3, ms=('aut1', 'aut2', 'aut3'), r=2.2, h=5.2, n=1300):
    q = random.Random(sd); lathe([(.42, 0), (.28, .4), (.22, 1.4), (.18, h)], 0, 0, 0, 'walnut', g, 14); B = [(0, 0, h + 1.2, r), (r * .7, .2, h + .4, r * .66), (-r * .72, .1, h + .5, r * .7), (.1, -r * .5, h + .2, r * .6), (.1, .2, h + 2.4, r * .7)]; pts = []; [ball(b[3] * .9, b[0], b[1], b[2], ms[1], g, seg=16) for b in B]
    for i in range(n): b = q.choices(B, [k[3] ** 2 for k in B])[0]; z = q.uniform(-.8, 1); a = q.uniform(0, 6.283); rr = math.sqrt(1 - z * z); nn = (rr * math.cos(a), rr * math.sin(a), z); k = b[3] * q.uniform(.92, 1.1); pts.append(((b[0] + nn[0] * k, b[1] + nn[1] * k, b[2] + nn[2] * k), nn))
    _leafs(g, pts, .26, sd, ms)
def _cloud(g, k=0):
    for x, y, z, r in (((0, 0, 0, 2.2), (2.3, .2, -.4, 1.6), (-2.4, 0, -.3, 1.7), (4.0, .3, -.8, 1.0), (-4.1, .2, -.8, 1.1), (1.1, -.4, .9, 1.5)), ((0, 0, 0, 1.6), (1.8, 0, -.3, 1.2), (-1.7, 0, -.4, 1.1), (3.1, 0, -.6, .7)))[k]: ball(r, x, y, max(z, -1.6 + r * .8), 'cloud', g, (1.15, .8, .82), 28)
mat('cloud', '#fff7fb', .95, emit=.25)
# ---------- houses
def _win(g, x, z, w=1.7, h=2.6, m='glassd', arch_=False, trim='white2', y=0, curtain=False, sill=True, bars=True):
    """sash window on a wall at y, facing -Y"""
    box(w + .36, .22, h + .36, x, y - .06, z - .18, trim, .04, g); box(w, .1, h, x, y - .15, z, m, .01, g)
    if arch_: q = 14; hc = lambda R: [(R * math.cos(pi * i / q), R * math.sin(pi * i / q)) for i in range(q + 1)]; poly(hc((w + .36) / 2), .22, trim, x, y + .05, z + h + .1, g, (pi / 2, 0, 0), .03); poly(hc(w / 2), .05, m, x, y - .165, z + h - .02, g, (pi / 2, 0, 0), .005)
    if curtain: [surf([[(x + s * (w / 2 - .02 - i / 10 * w * .26), y - .205 - .02 * math.sin(i * 2.2), z + .02 + j * (h - .04)) for j in (0, 1)] for i in range(11)], 'curt', g) for s in (-1, 1)]
    if bars: box(.09, .09, h, x, y - .2, z, trim, .015, g); box(w, .09, .09, x, y - .2, z + h * .52, trim, .015, g)
    if sill: box(w + .7, .5, .18, x, y - .2, z - .34, trim, .04, g)
def _door(g, x, w=2.2, h=5, m='navy', trim='white2', y=0, glass='lit2'):
    box(w + .5, .24, h + .3, x, y - .06, 0, trim, .04, g); box(w, .14, h, x, y - .16, 0, m, .04, g); [box(w * .32, .06, h * .3, x + s * w * .23, y - .24, h * .12, m, .03, g) for s in (-1, 1)]; box(w * .66, .05, h * .3, x, y - .22, h * .55, glass, .02, g); ball(.11, x + w * .36, y - .32, h * .47, 'brass2', g, seg=14); box(w + 1, 1.0, .3, x, y - .5, -.02, 'kerb', .05, g)
def _house(g, w=9, h=14, wall='wallp', trim='white2', roof='roofn', gable='step', lit=.5, sd=1, cols=3, door=True, d=6, glass='glassd', shutter=None, arched=False, flowers=0, z0=6.6, fh=4.3):
    """tall narrow town house, front at y = 0"""
    q = random.Random(sd); box(w, d, h, 0, d / 2, 0, wall, .06, g); st = w / cols; box(w + .16, .3, .8, 0, 0, 0, 'lil2' if wall != 'walln' else 'navyd', .05, g); box(w + .3, .34, .3, 0, -.02, 5.6, trim, .05, g); box(w + .5, .5, .4, 0, -.05, h - .3, trim, .07, g)
    for i in range(int(h * 1.6)):   # a few raised bricks
        bx, bz = q.uniform(-w / 2 + .6, w / 2 - .6), q.uniform(1, h - 1); box(.62, .1, .24, bx, -.01, bz, wall, .02, g)
    if gable == 'step':
        for k in range(4): box(w * (1 - k * .25), d, 1.25, 0, d / 2, h + k * 1.2, wall, .05, g); box(w * (1 - k * .25) + .2, d + .1, .2, 0, d / 2, h + (k + 1) * 1.2 - .04, trim, .04, g)
        _win(g, 0, h + 1.0, 1.2, 1.7, 'lit' if q.random() < lit else glass, True, trim)
    if gable == 'tri': poly([(-w / 2 - .3, 0), (w / 2 + .3, 0), (0, w * .62)], d, wall, 0, d, h, g, (pi / 2, 0, 0), .05); L_ = math.hypot(w / 2 + .6, w * .62 + .35); an = math.atan2(w * .62, w / 2 + .3); [box(L_ + .3, d + .8, .3, s * (w / 4 + .12), d / 2 - .15, h + w * .31 - .02, roof, .06, g, (0, s * an, 0)) for s in (-1, 1)]; _win(g, 0, h + .8, 1.3, 1.5, 'lit' if q.random() < lit else glass, True, trim)
    if gable == 'mans':
        poly([(-w / 2, 0), (w / 2, 0), (w / 2 - 1.0, 3.6), (-w / 2 + 1.0, 3.6)], d - .6, roof, 0, d, h + .08, g, (pi / 2, 0, 0), .05); box(w - 1.6, d - 1, .25, 0, d / 2 + .2, h + 3.6, trim, .05, g)
        for x in ((-w * .22, w * .22) if w > 6 else (0,)): box(1.9, 1.6, 2.5, x, 1.0, h + .35, trim, .05, g); poly([(-1.2, 0), (1.2, 0), (0, .85)], 1.9, roof, x, 1.95, h + 2.8, g, (pi / 2, 0, 0), .04); box(1.2, .1, 1.7, x, .16, h + .7, 'lit' if q.random() < lit else glass, .01, g); box(.08, .08, 1.7, x, .1, h + .7, trim, .01, g); box(1.2, .08, .08, x, .1, h + 1.5, trim, .01, g)
    H_ = h + dict(step=2.6, tri=w * .36, mans=3.4)[gable]
    for x in (-w * .3,): box(1.3, 1.2, 2.8, x, d * .62, H_ - .4, 'rooft' if wall != 'walln' else 'roofv', .06, g); box(1.55, 1.45, .25, x, d * .62, H_ + 2.3, trim, .05, g); [lathe([(.24, 0), (.2, .7), (.26, .75), (.17, .75), (.15, .1)], x + e, d * .62, H_ + 2.5, 'clay', g, 14) for e in (-.32, .32)]
    k = 0; z = z0
    while z + 2.8 < h - .4:
        for c in range(cols):
            x = -w / 2 + st * (c + .5); on = q.random() < lit; _win(g, x, z, min(1.7, st * .55), 2.5, ('lit' if q.random() < .7 else 'lit2') if on else glass, arched, trim, curtain=on or q.random() < .4)
            if shutter: [box(min(1.7, st * .55) * .42, .12, 2.6, x + s * min(1.7, st * .55) * .86, -.16, z - .05, shutter, .03, g) for s in (-1, 1)]
            if flowers and k in (0, 1) and q.random() < flowers: b = grp(x, -.22, z - .62, g); _wbox(b, min(1.7, st * .55) + .3, 'navy' if wall != 'walln' else 'tomato', q.choice((('petal', 'petal3'), ('petal2', 'petal4'), ('petal3', 'petal4'))), q.randrange(99))
        z += fh; k += 1
    if door:
        dx = -w / 2 + st * .5; _door(g, dx, 2.0, 4.6, 'navy' if wall != 'walln' else 'tomato', trim, glass='lit2' if lit > .1 else glass)
        for c in range(1, cols): _win(g, -w / 2 + st * (c + .5), 1.9, min(1.7, st * .55), 2.6, 'lit' if q.random() < lit else glass, False, trim, curtain=True)
def paving(x0, x1, y0, y1, z=0, s=2.4, mats=('stone', 'stone2', 'stone3'), g=None):
    q = random.Random(9); k = 0; y = y0
    while y < y1 - .1:
        x = x0 - (k % 2) * s * .6
        while x < x1: w = s * q.uniform(.85, 1.35); box(w - .06, s * .9 - .06, .3, x + w / 2, y + s * .45, z - .3 + q.uniform(-.015, .015), q.choice(mats), .04, g); x += w
        y += s * .9; k += 1
def cobbles(g, x0, x1, y0, y1, z=0, s=1.0):
    q = random.Random(6); k = 0; y = y0
    while y < y1:
        x = x0 - (k % 2) * s * .55
        while x < x1: w = s * q.uniform(.9, 1.35); box(w - .1, s * .8 - .1, .4, x + w / 2, y + s * .4, z - .4 + q.uniform(-.05, .03), q.choice(('cob', 'cob2', 'cob3')), .13, g); x += w
        y += s * .8; k += 1
def awning(x0, x1, y, z, out_=3.2, drop_=2.0, n=None, a='white2', b='green', parent=None):
    """striped shop awning with a scalloped edge"""
    n = n or int((x1 - x0) / 1.1); w = (x1 - x0) / n; U = [0, .12, .3, .5, .7, .88, 1]
    for i in range(n): xa = x0 + i * w; surf([[(xa + w * u, y - out_ * t, z - drop_ * t - .18 * math.sin(pi * t)) for u in U] for t in (0, .25, .5, .75, 1)] + [[(xa + w * u, y - out_ - .02, z - drop_ - .4 - .36 * math.sin(pi * u) ** .7) for u in U]], (a, b)[i % 2], parent, .05)
    cyl(.06, x1 - x0, x0, y - out_, z - drop_, 'brass2', parent, rot=(0, pi / 2, 0)); [tube([(x, y, z - drop_ - .5), (x, y - out_ + .05, z - drop_ - .05)], .05, 'brass2', parent, smooth=False) for x in (x0 + .1, x1 - .1)]
# ---------- the shop: Fog Lane Pottery. Origin = middle of the front, on the pavement; front face at y = 0; window left, door right
SW = 17.; WX0, WX1, WZ0, WZ1 = -7.6, 2.6, 2.3, 8.0; DX, DW, DH = 5.3, 2.9, 7.3
def _shopfront(g):
    x0, x1 = -SW / 2, SW / 2; T = .9; W_ = 'green'
    for a, b in ((x0, WX0), (WX1, DX - DW / 2), (DX + DW / 2, x1)): box(b - a, T, 8.4, (a + b) / 2, T / 2, 0, W_, .05, g); box((b - a) - .5, .1, 6.2, (a + b) / 2, -.03, 1.6, W_, .06, g); box((b - a) - .1, .2, .9, (a + b) / 2, -.06, 0, 'navy', .05, g)
    box(WX1 - WX0, T, WZ0, (WX0 + WX1) / 2, T / 2, 0, W_, .04, g); n = 4; pw = (WX1 - WX0) / n; [box(pw - .4, .1, 1.35, WX0 + pw * (i + .5), -.03, .55, W_, .06, g) for i in range(n)]; box(WX1 - WX0 + .5, 1.5, .2, (WX0 + WX1) / 2, .25, WZ0 - .02, 'white2', .06, g)
    box(SW + .1, T, .5, 0, T / 2, 8.0, W_, .04, g); box(DW, T, 8.3 - DH, DX, T / 2, DH, W_, .03, g)
    box(SW + .5, 1.0, 2.0, 0, .2, 8.35, W_, .08, g); box(SW + .9, 1.35, .3, 0, .1, 10.3, 'white2', .08, g); box(SW + .5, 1.12, .12, 0, .18, 8.32, 'white2', .03, g); text('Fog Lane Pottery', 1.62, 0, -.32, 9.33, 'white2', g, ext=.06, bev=.015, ft=SMALL)
    w = (WX1 - WX0) / 3; [box(.2, .3, WZ1 - WZ0, WX0 + w * i, .42, WZ0, 'white2', .04, g) for i in (0, 1, 2, 3)]; box(WX1 - WX0, .3, .2, (WX0 + WX1) / 2, .42, WZ0 + 4.4, 'white2', .04, g); box(DW + .6, 1.6, .34, DX, -.4, -.02, 'kerb', .06, g)
def _shopdoor(g):
    """hinge at the origin (left edge), opens to the inside; front to -Y"""
    w, h = DW - .1, DH - .1
    for x in (.22, w - .22): box(.44, .22, h, x, 0, 0, 'navy', .04, g)
    for z, k in ((0, 1.9), (h - .5, .5), (3.0, .16)): box(w - .7, .22, k, w / 2, 0, z, 'navy', .03, g)
    box(w - 1.0, .06, 1.2, w / 2, -.12, .35, 'navy', .05, g); box(.14, .3, 1.3, w - .24, -.2, 2.7, 'brass2', .05, g)
def _shopin(g):
    """what one sees through the window: warm wall, shelves of pots, counter, floor"""
    box(SW - .4, .2, 9, 0, 6.6, 0, 'inwall', 0, g); [box(.2, 6, 9, s * (SW / 2 - .3), 3.6, 0, 'inwall2', 0, g) for s in (-1, 1)]; box(SW - .4, 6, .1, 0, 3.6, .1, 'oak', 0, g); box(SW - .4, 6, .1, 0, 3.6, 8.3, 'inwall', 0, g)
    for z in (3.9, 6.1): box(12.5, 1.1, .16, -1.6, 6.0, z - .16, 'oak', .03, g); [box(.12, .9, .4, x, 6.05, z - .5, 'brass2', .03, g) for x in (-7, -3.4, .2, 4)]
    box(WX1 - WX0, 1.9, .2, (WX0 + WX1) / 2, 1.8, WZ0 - .05, 'oak', .03, g)
def shop(x, y, lit=3.0):
    """the whole shop, with the parts that move: sh (shutter), door, sign, bell, glow (lights)"""
    g = grp(x, y, 0); r = dict(g=g); proto('shopfront', _shopfront); proto('shopin', _shopin); proto('shopdoor', _shopdoor); put('shopfront', parent=g); put('shopin', parent=g)
    for o in shelf_pots(-7.4, 4.4, 5.95, 3.9, 11, .62) + shelf_pots(-7.4, 4.4, 5.95, 6.1, 5, .62, ('vaseC', 'jugO', 'vaseN', 'pot', 'plates', 'vaseR', 'bowlR')): o.parent = g
    for o in shelf_pots(WX0 + .2, WX1 - .1, 1.7, WZ0 + .15, 8, .8, ('pot', 'cupR', 'bowlW', 'vaseC', 'cupL', 'jugO', 'cupN')): o.parent = g
    for o in list(S.collection.objects):   # the bowls stacked on others
        if o.parent is None and o.name.startswith('bowl') and o.location.y > 1 and o.location.y < 6.6 and not o.get('fix'): o.parent = g
    box(2.5, .1, 3.3, 5.7, 6.45, 3.6, 'navy', .04, g); pic(2.3, 3.07, tex('poster', rough=.6), 5.7, 6.38, 5.25, g, (pi / 2, 0, 0)); d = grp(DX - DW / 2 + .05, .5, 0, g); put('shopdoor', parent=d); r['door'] = d; gl = box(DW - .8, .03, DH - .6, DW / 2 - .05, .02, .2, 'doorgl', 0, d); s = grp(DW / 2 - .05, -.22, 5.0, d); r['sign'] = s
    box(1.7, .07, 1.02, 0, 0, -.95, 'navy', .03, s); pic(1.68, 1.0, tex('open', rough=.5), 0, -.045, -.44, s, (pi / 2, 0, 0)); pic(1.68, 1.0, tex('closed', rough=.5), 0, .045, -.44, s, (pi / 2, 0, pi)); rods([[(-.6, 0, .05), (0, 0, .5)], [(.6, 0, .05), (0, 0, .5)]], .02, 'brass2', 5, parent=s)
    b = grp(DX + 2.05, -.15, 5.3, g); proto('bellarm', lambda q: (rods([dense([(0, .2, .1), (0, -.35, .25), (0, -.95, .15), (0, -1.0, -.02)], .06), dense([(0, .1, -.55), (0, -.3, -.3), (0, -.6, .2)], .06)], .06, 'brass2', 8, parent=q), box(.4, .1, 1.1, 0, .1, -.7, 'brass2', .04, q))); proto('bell', _bell); put('bellarm', parent=b); be = grp(0, -1.0, 0, b); put('bell', 0, 0, 0, 0, 1, be); r['bell'] = be
    return r
mat('doorgl', '#ffd694', .1, coat=.7, emit=.55)
def _bell(g): lathe(C([(.62, -1.2), (.66, -1.14), (.5, -.95), (.38, -.6), (.32, -.3), (.18, -.12), (.06, -.08), (.06, .05)], 4), 0, 0, 0, 'brass2', g, 32); lathe(C([(.55, -1.18), (.42, -.95), (.3, -.5), (0, -.2)], 3), 0, 0, 0, 'walnut', g, 24); ball(.15, 0, 0, -1.22, 'brass2', g, seg=14); rods([[(0, 0, -.3), (0, 0, -1.2)]], .03, 'brass2', 5, parent=g)
def _shutter(g, w, h, m='lil4'):
    """roller shutter, bottom edge at z = 0"""
    n = int(h / .36); R = []
    for i in range(n): z = i * .36; R += [(-.02, z + .02), (-.13, z + .09), (-.15, z + .18), (-.13, z + .27), (-.02, z + .34)]
    surf([[(x, y, z + .3) for y, z in R] for x in (-w / 2, w / 2)], m, g, .03); box(w, .34, .34, 0, -.05, 0, 'navy', .06, g); box(1.1, .16, .16, 0, -.27, .1, 'brass2', .05, g)
# ---------- small things for table and counter
def _hstamp(g):
    """round hand stamp standing on its rubber, 3.6 tall"""
    lathe([(1.0, 0), (1.0, .12)], 0, 0, 0, 'deep', g, 40); lathe(C([(1.08, .1), (1.12, .18), (1.12, .5), (1.0, .6), (.45, .7), (.3, .85)], 3), 0, 0, 0, 'brass2', g, 40); lathe(C([(.3, .8), (.34, 1.2), (.26, 1.7), (.36, 2.2), (.62, 2.75), (.66, 3.15), (.45, 3.5), (0, 3.6)], 5), 0, 0, 0, 'walnut', g, 36)
def _pad(g): box(3.0, 2.1, .34, 0, 0, 0, 'navy', .1, g); box(2.6, 1.7, .08, 0, 0, .32, 'tomato', .03, g); q = grp(0, 1.05, .34, g, (1.95, 0, 0)); box(3.0, 2.1, .16, 0, 1.05, 0, 'navy', .06, q) if False else box(3.0, .16, 2.0, 0, 1.12, .3, 'navy', .07, g, (-.32, 0, 0))
def _twball(g, r=.85):
    q = random.Random(3); ball(r * .94, 0, 0, r, 'string', g, seg=20); P = []; t = np.linspace(0, 2 * pi, 40)
    for i in range(26): n = Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1))).normalized(); a = n.orthogonal().normalized(); b = n.cross(a); P.append(np.array([tuple((a * math.cos(u) + b * math.sin(u)) * r) for u in t]) + [0, 0, r])
    rods(P, .05, 'tw_w', 6, True, g, 'tw_r', lambda i, j: int((i + j) % 8 < 3))
def _scis(g):
    for k in (-1, 1): q = grp(0, 0, .06 + .03 * k, g, (0, 0, k * .2)); poly([(-.1, 0), (.1, 0), (.09, 1.2), (.0, 1.75), (-.1, 1.2)], .04, 'steel', parent=q, bev=.01); tube([(-.02 * k, 0, .03), (-.12 * k, -.5, .03), (-.3 * k, -.8, .03)], .07, 'steel', q); torus(.33, .085, -.36 * k, -1.12, .03, 'tomato', q, k=8, seg=28).scale = (.85, 1.15, 1)
    cyl(.1, .16, 0, .04, 0, 'brass2', g, seg=16)
def _roll(g, r=1.15, w=1.35):
    """roll of stamps on a brass holder, with a tongue of three stamps"""
    lathe([(.3, -w / 2), (r, -w / 2), (r, w / 2), (.3, w / 2)], 0, 0, r + .45, 'white2', g, 40, (pi / 2, 0, pi / 2)); [torus(r * k, .012, s * w / 2, 0, r + .45, 'lil2', g, (pi / 2, 0, pi / 2), 40, 5) for k in (.45, .6, .75, .9) for s in (-1, 1)]; cyl(.14, w + .8, -w / 2 - .4, 0, r + .45, 'brass2', g, rot=(0, pi / 2, 0)); [box(.12, 1.3, r + .6, s * (w / 2 + .28), 0, 0, 'walnut', .05, g) for s in (-1, 1)]; box(w + .8, 2.0, .2, 0, 0, 0, 'walnut', .05, g)
def letterbox(x, y, z, rot=0, s=1.0, post=4.0):
    """the letterbox of the app: rounded red box on a post, mouth to the left (-X), flag. Returns parts lid, flag, env"""
    g = grp(x, y, z, None, (0, 0, rot)); g.scale = [s] * 3; L, W_, H_ = 3.6, 2.1, 1.25; r = W_ / 2; A = [(-r, 0), (r, 0)] + [(r * math.cos(a), H_ + r * math.sin(a)) for a in np.linspace(0, pi, 15)]
    def body(q, L_, m, x0): poly(A, L_, m, x0, 0, post, q, (pi / 2, 0, pi / 2), .06)
    def fix(q): body(q, L, 'tomg', -L / 2); poly([(a * .86, .12 + b * .9) for a, b in A], .02, 'navyd', -L / 2 - .015, 0, post, q, (pi / 2, 0, pi / 2), 0); box(.5, .5, post, 0, 0, 0, 'navy', .06, q); box(1.6, 1.4, .3, 0, 0, post - .28, 'navy', .06, q); box(2.6, 2.4, .3, 0, 0, 0, 'navy', .1, q); poly([(-.62, 0), (.62, 0), (.62, .3), (-.62, .3)], .02, 'white2', .5, -r - .012, post + .75, q, (pi / 2, 0, 0), 0)
    proto('lbox', fix); put('lbox', parent=g); lid = grp(-L / 2, 0, post + .02, g); proto('llid', lambda q: poly(A, .14, 'tomg', -.16, 0, 0, q, (pi / 2, 0, pi / 2), .05)); put('llid', parent=lid); fl = grp(.75, -r - .1, post + 1.0, g); proto('lflag', lambda q: (box(.16, .1, 2.3, 0, 0, 0, 'navy', .03, q), box(1.0, .1, .75, .5, 0, 1.6, 'navy', .04, q), cyl(.18, .16, 0, .08, .05, 'brass2', q, rot=(pi / 2, 0, 0), seg=16))); put('lflag', parent=fl)
    return dict(g=g, lid=lid, flag=fl)
def stock(*names):
    """build only the models a shot needs"""
    A = dict(cupR=(_cup, 'speckr'), cupL=(_cup, 'speckl'), cupW=(_cup, 'speck', .95, 1.7, 'celad'), cupN=(_cup, 'navyg'), cupC=(_cup, 'celad', .95, 1.7, 'speck'), cupT=(_cup, 'speckr', .95, 1.7, 'whiteg', True), bowlW=(_bowl,), bowlR=(_bowl, 'blush', 1.25, 1.0, 'speck'), pot=(_teapot,), potR=(_teapot, 'speckr', 'speck'), vaseC=(_vase,), vaseN=(_vase, 'navyg', .85, .42), vaseR=(_vase, 'blush', 1.1, .28), jugO=(_jug,), plates=(lambda g: [_plate(grp(0, 0, i * .2, g), ('speck', 'celad', 'speckl')[i % 3]) for i in range(5)],),
             basket=(_basket,), tissue=(_tissue,), tag=(_tag,), env1=(_env, 'e1'), env2=(_env, 'e2'), env3=(_env, 'e3'), env4=(_env, 'e4'), env5=(_env, 'e5'), env6=(_env, 'e6'), parA=(_parcel,), parB=(_parcel, 2.4, 2.0, 1.3, 'white2', True, True, 'c1'), parC=(_parcel, 3.6, 2.6, 2.4, 'kraft', True, True, 'w1'), parD=(_parcel, 2.0, 1.8, 1.9, 'lil', False, True, 'w3'), parE=(_parcel, 2.8, 2.2, .9, 'kraft2', False, True, 'b2'),
             pillar=(_pillar,), lampost=(_lampost,), bench=(_bench,), bike=(_bike,), buckT=(_bucket, 'white2', 'petal'), buckY=(_bucket, 'white2', ('petal2', 'petal3'), 13, 2), buckV=(_bucket, 'white2', 'petal4', 11, 3), wboxL=(_wbox, 10, 'white2', ('petal', 'petal3', 'petal2', 'petal4'), 4), treeA=(_tree,), treeB=(_tree, 5, ('aut2', 'aut1', 'petal'), 1.8, 4.6), treeG=(_tree, 3, ('leafa', 'leafb', 'leafc')), hstamp=(_hstamp,), pad=(_pad,), twball=(_twball,), scis=(_scis,), roll=(_roll,),
             hA=(_house, 9, 15.5, 'wallp', 'white2', 'roofn', 'step'), hB=(_house, 8, 13, 'walln', 'lil3', 'roofn', 'mans', .75, 4), hC=(_house, 7.4, 14.5, 'wallw', 'lil3', 'roofv', 'tri', .5, 7, 2), hD=(_house, 10, 12.5, 'wallv', 'white2', 'roofn', 'mans', .55, 9), hE=(_house, 7, 16.5, 'wallw', 'lil', 'roofv', 'step', .6, 12, 2),
             dA=(_house, 9, 15.5, 'wallp', 'white2', 'roofn', 'step', 0, 1, 3, True, 6, 'glassl', None, False, .6), dB=(_house, 8, 13, 'walln', 'lil3', 'roofn', 'mans', .1, 4, 3, True, 6, 'glassl', None, False, .6), dC=(_house, 7.4, 14.5, 'wallw', 'lil3', 'roofv', 'tri', 0, 7, 2, True, 6, 'glassl', 'violet', False, .8), dD=(_house, 10, 12.5, 'wallv', 'white2', 'roofn', 'mans', 0, 9, 3, True, 6, 'glassl', None, False, .5), dE=(_house, 7, 16.5, 'wallw', 'lil', 'roofv', 'step', 0, 12, 2, True, 6, 'glassl', 'lil4', False, .5))
    for n in names: proto(n, *A[n])
POTS = ('cupR', 'cupL', 'cupW', 'cupN', 'cupC', 'bowlW', 'bowlR', 'pot', 'vaseC', 'vaseN', 'vaseR', 'jugO', 'plates')
def _bk(g, what='cupR', tis='lil3', s=1.35):
    """basket with its one product, on tissue paper"""
    _basket(g); _tissue(grp(0, 0, 1.55, g), 3.5, 2.3, tis); put(what, -.15, -.1, 1.75, (.03, -.06, -.25), s, g)
def _shopup(g, lit=False, fl=False):
    """the storey above the shop"""
    box(SW, 6.5, 12, 0, 3.25, 10.2, 'wallw', .06, g); [box(.8, .2, 12, s * (SW / 2 - .4), -.05, 10.5, 'lil3', .05, g) for s in (-1, 1)]; q = random.Random(4)
    for i in range(4): x = -SW / 2 + SW / 4 * (i + .5); _win(g, x, 12.6, 2.1, 3.8, ('lit' if i in (1, 2) else 'glassd') if lit else 'glassl', False, 'white2', curtain=True); [box(.85, .14, 3.9, x + s * 1.75, -.12, 12.55, 'violet', .04, g) for s in (-1, 1)]; (_wbox(grp(x, -.25, 11.75, g), 2.6, 'green', ('petal', 'petal3'), i) if fl else None)
def ground(x0=-34, x1=34, kerb=-1.4, back=12.6, far=40):
    """pavement, kerb, cobbled road, and the quiet square behind"""
    g = grp(); paving(x0, x1, kerb + .7, back, 0, 2.5, g=g); [box(3.1, .7, .7, x0 + 1.6 + i * 3.2, kerb + .35, -.68, 'kerb', .08, g) for i in range(int((x1 - x0) / 3.2))]; PRO['pave'] = fuse(g); put('pave'); g = grp(); cobbles(g, x0 + 8, x1 - 8, kerb - 9.6, kerb - .02, -.42, 1.15); PRO['cob'] = fuse(g); put('cob'); box(300, 60, .1, 0, kerb - 25, -.72, 'cob2', 0); box(300, 160, .1, 0, back + 78, -.06, 'stone2', 0)
def wall_(x0, x1, y, h=2.6, m='wallv'):
    """low garden wall with a hedge behind"""
    def f(g):
        w = x1 - x0; box(w, .9, h, 0, 0, 0, m, .06, g); box(w + .3, 1.25, .28, 0, 0, h, 'lil3', .06, g); q = random.Random(3); [box(.8, .06, .3, q.uniform(-w / 2 + .5, w / 2 - .5), -.46, q.uniform(.3, h - .5), 'lil4', .02, g) for _ in range(int(w * 1.3))]; box(w - .4, 1.7, h + 1.3, 0, 1.6, 0, 'leafd', .3, g); pts = []
        for i in range(int(w * 110)): x = q.uniform(-w / 2, w / 2); t = q.random(); pts.append(((x, .72 + q.uniform(-.1, .05), h + .2 + t * 1.2), (0, -1, .4)) if q.random() < .55 else ((x, .75 + q.random() * 1.6, h + 1.35 + q.uniform(-.05, .15)), (0, -.2, 1)))
        _leafs(g, pts, .22, 4)
    k = f'wall{x0}{x1}'; proto(k, f); return put(k, (x0 + x1) / 2, y)
def row(y, x0, x1, k, names, seed=1, z=0):
    """a row of far houses, wall to wall, sizes a little different"""
    W = dict(A=9, B=8, C=7.4, D=10, E=7); q = random.Random(seed); x = x0; last = None
    while x < x1: n = q.choice([m for m in names if m != last]); last = n; s = k * q.uniform(.9, 1.1); w = W[n[-1]] * s; put(n, x + w / 2, y + q.uniform(-.5, .5), z, 0, s); x += w + .05
def light_cheaply():
    """call just before run(): lamps light the set, small glowing things only glow"""
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
