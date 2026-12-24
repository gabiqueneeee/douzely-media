"""BienDit film: a French classroom and a French breakfast table. Materials and models shared by the four shots. A model is built once, fused into one mesh, then placed with put()."""
import numpy as np, json as _j
FD = '/home/claude/biz/films/biendit/'; SP = FD + 'fonts/sp7.ttf'; SP8 = FD + 'fonts/sp8.ttf'; KA = FD + 'fonts/ka7.ttf'; UP = (pi / 2, 0, 0)
exec(open(FD + 'helpers.py').read()); sys.path.insert(0, FD); from marks import marks
for n, a in dict(vio=('#43278e', .3, 0, 0, .5), viog=('#48259a', .16, 0, 0, .8), viod=('#2b1a62', .5, 0, 0, .15), vio2=('#6547b6', .45, 0, 0, .2), lil=('#cfc6ee', .8), lil2=('#b3a6e2', .75), lil3=('#ece8fb', .8), red=('#b00016', .34, 0, 0, .35), redm=('#c80f28', .45, 0, 0, .15), redd=('#850018', .4, 0, 0, .3), pink=('#f2647e', .5), inkr=('#c8001e', .35, 0, 0, .3), page=('#fdfdff', .8), pagee=('#eae7f6', .85), white2=('#fbfaff', .55, 0, 0, .1), porc=('#fbfaf6', .1, 0, 0, .8), inkv=('#20124f', .06, 0, 0, .9), yel=('#f4b52b', .5, 0, 0, .15), yeld=('#c98a14', .5), coal=('#211c38', .42, 0, 0, .25), coal2=('#151126', .6), rubber=('#3a3654', .75),
                 chrome=('#d9dbe6', .16, 1), brass2=('#dca93f', .22, 1), brassd=('#a87a26', .35, 1), cone=('#efcf9f', .7), kraft=('#d0a06c', .85), kraft2=('#b98651', .85), chalkw=('#fbfaff', .95), chalkp=('#f7a3b4', .95), chalky=('#f7dc7e', .95), sponge=('#f2c155', .95), leafa=('#3f8a4e', .55), leafb=('#7fb75d', .55), leafc=('#2c6b3d', .55), stemm=('#5a4326', .8), eras=('#ef7f93', .8), eras2=('#5f7fc4', .8), clay=('#c9774a', .8), clay2=('#b4623a', .85), clay3=('#d98d5c', .8),
                 crust=('#cb8237', .55, 0, 0, .15), crumb=('#f2d49b', .85), crois=('#d18a3a', .4, 0, 0, .3), croisd=('#a85f20', .45, 0, 0, .25), coffee=('#7d4a28', .16), milk=('#b98252', .25), jamr=('#8c0f22', .1, 0, 0, .8), tw_w=('#fdfbff', .9), tw_r=('#cb1433', .85), string=('#e9dcc0', .9), zinc=('#8f9ab8', .45, .25), zinc2=('#a5afc9', .45, .25), zincd=('#66708f', .5, .2), stonec=('#f3e6d3', .85), stoned=('#dfcdb4', .85), glassw=('#51608f', .12, 0, 0, .8), iron=('#1d1a30', .4, .4), lit=('#ffd58c', .5, 0, 1.4), petal=('#e0213e', .6), petal2=('#ff6d80', .6), butter=('#fbe08a', .5), fur=('#f4a950', .9), furw=('#fff6ea', .9), nose=('#d9687a', .5), eyeb=('#17122b', .06, 0, 0, 1)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    """two-tone wood"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .3; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .7; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('desk', '#d99a58', '#b8733a', (.22, 3.6, 3.6), .38, .22); grain('deskv', '#d99a58', '#b8733a', (3.6, 3.6, .22), .4, .15); grain('oak', '#e6b67a', '#c98f50', (.3, 5, 5), .45, .12); grain('oakv', '#e6b67a', '#c98f50', (5, 5, .3), .45, .12); grain('nut', '#8f5a34', '#6a3d20', (.3, 4, 4), .4, .2); grain('floorw', '#c98f58', '#a86f3e', (4, .25, 4), .5, .1); grain('baked', '#d98f3c', '#b5661f', (1.6, 1.6, 1.6), .42, .3, .6); grain('applem', '#d6172c', '#e8432f', (1.2, 1.2, .35), .16, .7, .8)
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(FD + f'tex/{n}.png', **k)
    return _P[key]
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
def wipeink(n):
    """red handwriting that appears from left to right: returns (material, value node 0..1)"""
    m = picmat(FD + f'tex/{n}.png', rough=.5); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; t = [q for q in nt.nodes if q.type == 'TEX_IMAGE'][0]; uv = N('ShaderNodeTexCoord'); sp = N('ShaderNodeSeparateXYZ'); L(uv.outputs['UV'], sp.inputs[0]); v = N('ShaderNodeValue'); c = N('ShaderNodeMath'); c.operation = 'LESS_THAN'; L(sp.outputs[0], c.inputs[0]); L(v.outputs[0], c.inputs[1]); mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L(c.outputs[0], mu.inputs[0]); L(t.outputs['Alpha'], mu.inputs[1]); L(mu.outputs[0], nt.nodes['Principled BSDF'].inputs['Alpha']); return m, v.outputs[0]
def boards(x0, x1, y0, y1, z, m='desk', n=6, th=.5, parent=None, bev=.05): d = (y1 - y0) / n; return [box(x1 - x0, d - .03, th, (x0 + x1) / 2, y0 + d * (i + .5), z - th, m, bev, parent) for i in range(n)]
# ---------- things on the desk
def _open(g, L='page_l', R='page_r', w=9, h=11.4, cover='vio'):
    """open exercise book lying flat, centre fold along Y; w = one page"""
    rrect(2 * w + .5, h + .4, .35, .1, cover, 0, 0, 0, g, bev=.03); X = [0, .12, .3, .55, .9, 1.4, 2.2, 3.4, 5, 7, w]; prof = lambda x: .13 + .52 * (1 - math.exp(-x * 2.4)) - .2 * (x / w) ** 1.5
    for s, im in ((-1, L), (1, R)):
        surf([[(s * x, y * h, prof(x)) for y in np.linspace(-.5, .5, 5)] for x in (X if s > 0 else X[::-1])], tex(im, rough=.85), g, uv=(lambda i, j, s=s: ((X[i] if s > 0 else w - X[::-1][i]) / w, j / 4)))
        for k in (-1, 1): v = [(s * x, k * h / 2, prof(x)) for x in X] + [(s * w, k * h / 2, .1), (0, k * h / 2, .1)]; mesh(v, [tuple(range(len(v)))[::(-1 if s * k > 0 else 1)]], 'pagee', g)
        mesh([(s * w, -h / 2, .1), (s * w, h / 2, .1), (s * w, h / 2, prof(w)), (s * w, -h / 2, prof(w))], [(0, 1, 2, 3)[::s]], 'pagee', g); rods([[(s * x, -h / 2 - .004, .1 + (prof(x) - .1) * q) for x in X[1:]] for q in (.3, .6)], .008, 'lil', 4, parent=g)
def _cahier(g, m='vio', im='cah0', w=6.6, h=8.6, t=.42, cloth='viod'):
    """closed exercise book, title up"""
    rrect(w, h, .22, t * .22, m, 0, 0, 0, g, bev=.02); box(w - .2, h - .24, t * .6, -.02, 0, t * .2, 'pagee', 0, g); rrect(w, h, .22, t * .22, m, 0, 0, t * .78, g, bev=.02); box(.9, h, t * .16, -w / 2 + .45, 0, t * .87, cloth, .02, g); cyl(t / 2, h, -w / 2 + .06, h / 2, t / 2, cloth, g, rot=UP, seg=16, bev=0); pic(w * .56, w * .56 * 460 / 760, tex(im, rough=.7), .35, h * .17, t * 1.0 + .012, g)
def _inkb(g, lab=True):
    """square bottle of violet ink"""
    loft_([(2.5, .45, 0), (2.7, .5, .12), (2.7, .5, 1.75), (2.45, .6, 2.05), (1.7, .7, 2.3), (1.3, .6, 2.42)], 'viog', g); cyl(.62, .3, 0, 0, 2.38, 'viog', g); cyl(.8, .72, 0, 0, 2.6, 'coal', g, .78, bev=.08); [cyl(.805, .05, 0, 0, 2.72 + i * .14, 'coal2', g, bev=0) for i in range(4)]
    if lab: pic(2.2, 1.37, tex('encre', rough=.7), 0, -1.362, .95, g, UP)
def ring_(w, d, r, z, n=48):
    P = []; a, b = w / 2 - r, d / 2 - r; k = n // 4
    for cx, cy, q in ((a, b, 0), (-a, b, 1), (-a, -b, 2), (a, -b, 3)): P += [(cx + r * math.cos((q + i / (k - 1)) * pi / 2), cy + r * math.sin((q + i / (k - 1)) * pi / 2), z) for i in range(k)]
    return P + [P[0]]
def loft_(S_, m, g, d=None):
    R = [ring_(w, w if d is None else w * d, min(r, w * .49 * min(1, d or 1)), z) for w, r, z in S_]; o = surf([[r[j] for r in R] for j in range(len(R[0]))], m, g); mesh(R[-1][:-1], [tuple(range(len(R[-1]) - 1))], m, g); return o
def _well(g):
    """porcelain inkwell sunk in the desk"""
    lathe(C([(.0, -.6), (.66, -.6), (.7, -.1), (1.02, .02), (1.05, .1), (.92, .15), (.62, .1), (.56, -.1), (.55, -.25)], 4), 0, 0, 0, 'porc', g, 40); cyl(.57, .02, 0, 0, -.12, 'inkv', g, bev=0)
def _apple(g):
    lathe(C([(0, .16), (.35, .02), (.75, .12), (1.18, .62), (1.32, 1.25), (1.18, 1.85), (.8, 2.16), (.42, 2.14), (.14, 1.92), (0, 1.84)], 6), 0, 0, 0, 'applem', g, 40); tube([(0, 0, 1.85), (.04, 0, 2.2), (.2, .05, 2.62)], .06, 'stemm', g); o = surf([[(u * 1.0, (1 - (2 * u - 1) ** 2) * .32 * v, .18 * math.sin(u * 2.6) + .1 * abs(v)) for v in (-1, -.5, 0, .5, 1)] for u in np.linspace(0, 1, 11)], 'leafa', g, .02); o.location = (.1, .05, 2.3); o.rotation_euler = (.3, -.35, .5)
def _pen(g, L=15, r=.62):
    """the big red pen of the site: point at the origin, body along +Z"""
    lathe([(0, 0), (.05, .03), (.15, .42)], 0, 0, 0, 'inkr', g, 24); lathe([(.15, .42), (r * .98, 2.35)], 0, 0, 0, 'cone', g, 24); v = [(r * 1.06 * math.cos(k * pi / 3), r * 1.06 * math.sin(k * pi / 3)) for k in range(6)]; poly(v, L * .68, 'red', 0, 0, 2.2, g, bev=.09); z = 2.2 + L * .68
    lathe([(0, 0), (r * 1.1, 0), (r * 1.14, .06), (r * 1.14, 1.0), (r * 1.1, 1.06), (0, 1.06)], 0, 0, z, 'white2', g, 36); lathe(C([(r * 1.08, 0), (r * 1.06, 1.3), (r * .8, 1.9), (r * .3, 2.2), (0, 2.22)], 5), 0, 0, z + 1.06, 'redd', g, 36); rrect(.34, 4.6, .16, .1, 'chrome', 0, 0, 0, grp(0, -r * 1.3, z - .6, g, UP), bev=.03); box(.3, .4, .3, 0, -r * 1.1, z + 1.35, 'chrome', .05, g)
def _pencil(g, m='vio', L=5.2, r=.2): v = [(r * math.cos(k * pi / 3), r * math.sin(k * pi / 3)) for k in range(6)]; poly(v, L, m, 0, 0, 0, g, bev=.012); cyl(r * .97, .7, 0, 0, L, 'cone', g, r * .3, 6, bev=0); cyl(r * .31, .22, 0, 0, L + .68, m, g, .02, 12, bev=0)
def _nib(g, m='redm'):
    """old school pen holder with a steel nib: point at the origin, along +Z"""
    lathe([(0, 0), (.03, .1), (.16, .6), (.15, .95), (.1, 1.0)], 0, 0, 0, 'chrome', g, 16); lathe(C([(.15, .9), (.2, 1.2), (.24, 2.2), (.17, 3.4), (.13, 5.6), (.09, 6.6), (0, 6.65)], 4), 0, 0, 0, m, g, 20)
def _ruler(g, w=11): box(w, 1.1, .16, 0, 0, 0, 'oak', .03, g); pic(w * .985, .69, tex('ruler', rough=.45), 0, .18, .163, g)
def _eraser(g): loft2(g, 1.0, 'eras2'); 
def loft2(g, L, m): rrect(1.15, .8, .12, .5, 'eras2', -.55, 0, 0, g, bev=.07); rrect(1.15, .8, .12, .5, 'eras', .55, 0, 0, g, bev=.07); rrect(1.25, .84, .06, .54, 'white2', 0, 0, -.01, g, bev=.02)
def _sharp(g): poly([(-.5, 0), (.5, 0), (.36, .62), (-.36, .62)], .55, 'chrome', 0, .28, 0, g, UP, .04); box(.7, .4, .03, 0, 0, .63, 'chrome', .01, g, (.0, .0, .1)); ball(.07, .1, 0, .68, 'brass2', g, seg=10)
def _plumier(g, w=8.4, d=2.7, h=1.25):
    """wooden pencil case, lid half open to the right"""
    box(w, d, .18, 0, 0, 0, 'nut', .04, g); [box(w, .2, h, 0, s * (d / 2 - .1), 0, 'nut', .05, g) for s in (-1, 1)]; [box(.2, d - .3, h - (.18 if s > 0 else 0), s * (w / 2 - .1), 0, 0, 'nut', .05, g) for s in (-1, 1)]; box(w * .72, d - .42, .13, w * .40, 0, h - .2, 'oak', .04, g); cyl(.3, .04, w * .12, 0, h - .08, 'nut', g, bev=.01, seg=24)
    for i, (m, y, L) in enumerate((('redm', -.75, 5.6), ('vio2', -.28, 5.2), ('yel', .2, 5.9), ('leafa', .68, 5.0))): o = grp(3.4, y, .55, g, (0, -pi / 2, .02 * (i - 1))); _pencil(o, m, L, .19)
def _pot(g, seed=3, m='porc', n=9):
    """pot of pens and pencils"""
    lathe([(0, .02), (1.05, 0), (1.15, .1), (1.18, 2.7), (1.1, 2.78), (1.03, 2.7), (1.0, .3), (0, .3)], 0, 0, 0, m, g, 44); [lathe([(1.182, z), (1.186, z + .1)], 0, 0, 0, 'pink' if z == .5 else 'vio2', g, 44) for z in (.5, 2.0, 2.2)]; q = random.Random(seed); ms = ('redm', 'vio', 'yel', 'leafa', 'redm', 'vio2', 'pink', 'redd', 'yeld')
    for i in range(n): a = i * 2.4 + .4; rr = .78 * math.sqrt((i + .5) / n); x, y = rr * math.cos(a), rr * math.sin(a); o = grp(x * .5, y * .5, .35, g, (-y * .28 + q.uniform(-.05, .05), x * .28 + q.uniform(-.05, .05), i)); (_pencil(o, ms[i % 9], q.uniform(3.6, 4.7)) if i % 4 else _nibup(o, ms[i % 9]))
def _nibup(g, m): o = grp(0, 0, 6.6, g, (pi, 0, 0)); _nib(o, m)
def _boat(g, L=1.35, H=.85, W=.5):
    """paper boat folded from a page of the exercise book"""
    t = tex('boat', rough=.85); u = lambda o: ([setattr(q, 'uv', ((o.data.vertices[o.data.loops[i].vertex_index].co.x + o.data.vertices[o.data.loops[i].vertex_index].co.y * .3) * .30 + .5, o.data.vertices[o.data.loops[i].vertex_index].co.z * .30 + .2)) for i, q in enumerate((o.data.uv_layers.new()).data)], o)[1]; tl, tr = (-L, 0, H), (L, 0, H)
    for s in (-1, 1): u(mesh([tl, (-.72, s * .16, 0), (.72, s * .16, 0), tr, (.45, s * W, H * .72), (-.45, s * W, H * .72)], [((0, 1, 2, 3, 4, 5) if s < 0 else (5, 4, 3, 2, 1, 0))], t, g)); u(mesh([tl, (-.45, s * W, H * .72), (0, s * .1, H * .55), (.45, s * W, H * .72), tr], [((0, 1, 2), (2, 1, 3), (2, 3, 4))[k] if s > 0 else ((2, 1, 0), (3, 1, 2), (4, 3, 2))[k] for k in range(3)], t, g)); u(mesh([(-.78, 0, H * .5), (0, s * .24, H * .5), (.78, 0, H * .5), (0, 0, 1.85)], [(0, 1, 3), (1, 2, 3)] if s < 0 else [(1, 0, 3), (2, 1, 3)], t, g))
    mesh([(-.72, -.16, 0), (.72, -.16, 0), (.72, .16, 0), (-.72, .16, 0)], [(3, 2, 1, 0)], t, g)
def _globe(g, r=2.1, turn=2.2):
    cyl(1.5, .22, 0, 0, 0, 'nut', g, 1.3, bev=.06); lathe(C([(.6, .2), (.24, .5), (.2, .9), (.34, 1.1), (.14, 1.3)], 4), 0, 0, 0, 'nut', g, 24); z = 1.45 + r; o = grp(0, 0, z, g, (0, .4, 0)); n, k = 24, 48
    surf([[(r * math.sin(pi * j / n) * math.cos(2 * pi * i / k + turn), r * math.sin(pi * j / n) * math.sin(2 * pi * i / k + turn), -r * math.cos(pi * j / n)) for j in range(n + 1)] for i in range(k + 1)], tex('globe', rough=.35), o, uv=lambda i, j: (i / k, j / n)); a = np.linspace(-pi / 2, pi / 2, 40); rods([np.stack([(r + .22) * np.cos(a), 0 * a, (r + .22) * np.sin(a)], 1)], .09, 'brass2', 8, parent=o); [ball(.14, 0, 0, s * (r + .16), 'brass2', o, seg=14) for s in (-1, 1)]
def _lantern(g, on='lampg'):
    """the invented camping lantern Tibolu L3, 5.3 tall with its handle up; switch to -Y"""
    lathe(C([(0, 0), (1.35, 0), (1.5, .1), (1.52, .9), (1.42, 1.15), (1.25, 1.25), (0, 1.25)], 4), 0, 0, 0, 'coal', g, 48); torus(1.5, .07, 0, 0, .28, 'yel', g, k=10); lathe(C([(1.16, 1.2), (1.2, 1.3), (1.2, 3.0), (1.12, 3.15), (0, 3.15)], 3), 0, 0, 0, on, g, 48); [rods([[(1.3 * math.cos(a), 1.3 * math.sin(a), 1.15), (1.32 * math.cos(a), 1.32 * math.sin(a), 2.1), (1.25 * math.cos(a), 1.25 * math.sin(a), 3.2)]], .07, 'coal', 8, parent=g) for a in (pi / 4, 3 * pi / 4, 5 * pi / 4, 7 * pi / 4)]
    lathe(C([(1.3, 3.05), (1.45, 3.15), (1.42, 3.4), (1.1, 3.72), (.6, 3.86), (0, 3.9)], 4), 0, 0, 0, 'coal', g, 48); torus(1.42, .05, 0, 0, 3.24, 'yel', g, k=8); lathe([(0, 0), (.3, 0), (.3, .2), (0, .25)], 0, 0, 3.86, 'yel', g, 20)
    a = np.linspace(0, pi, 30); rods([np.stack([1.42 * np.cos(a), 0 * a, 3.5 + 1.75 * np.sin(a)], 1)], .075, 'chrome', 8, parent=g); lathe([(.13, -.75), (.17, -.7), (.17, .7), (.13, .75)], 0, 0, 5.25, 'rubber', g, 14, (0, pi / 2, 0)); [ball(.15, s * 1.42, 0, 3.5, 'coal2', g, seg=14) for s in (-1, 1)]; cyl(.3, .12, 0, -1.46, .66, 'yel', g, rot=UP, bev=.03, seg=24); torus(.13, .025, 0, -1.6, .66, 'coal', g, UP, 20, 6)
def lampmat(p=.25): m = mat('lampg', '#fff1cf', .4, coat=.3); m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = lin('#ffc768'); s = m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']; s.default_value = p; return s
BW, BH, BD = 8.8, 11.5, 5.2; LBW, LBH = 7.6, 8.6; LBZ = 4.95   # box; label width, height, centre height
def _pbox(g, open_=False):
    """the product box, front to -Y"""
    box(BW, BD, BH, 0, 0, 0, 'yel', .06, g); pic(BW - .1, BH - .1, tex('box_f', rough=.5), 0, -BD / 2 - .006, BH / 2, g, UP); [pic(BD - .1, BH - .1, tex('box_s', rough=.5), s * (BW / 2 + .006), 0, BH / 2, g, (pi / 2, 0, s * pi / 2)) for s in (-1, 1)]; box(BW * .985, .03, .02, 0, -BD * .1, BH, 'yeld', 0, g); rrect(1.6, .55, .1, .03, 'white2', 0, -BD * .1, BH, g, bev=0)
def labgrp(parent): return grp(0, -BD / 2 - .02, LBZ, parent, UP)
lx = lambda x: (x / 1140 - .5) * LBW; ly = lambda y: (.5 - y / 1290) * LBH
def _tag(g, w=2.0, im='price'):
    """price tag hanging from the origin; front to -Y"""
    h = w * 520 / 760; P = [(-w / 2, -.7 - h), (w / 2, -.7 - h), (w / 2, -.7 - .0), (w * .22, -.42), (-w * .22, -.42), (-w / 2, -.7)]; q = grp(0, 0, 0, g, UP); poly(P, .06, 'page', parent=q, bev=.012); pic(w * .95, h * .95, tex(im, rough=.7), 0, -.72 - h / 2 + .06, .064, q); torus(.1, .035, 0, -.58, .07, 'brass2', q, k=8, seg=24); twine([(0, -.03, -.58), (-.05, -.12, -.5), (-.14, -.08, -.2), (-.06, 0, 0), (.06, .05, 0), (.12, .02, -.25), (.03, .06, -.55)], .035, g)
def _chalks(g):
    for i, (x, r, m, L) in enumerate(((-1.6, .2, 'chalkw', 1.3), (-.2, -.1, 'chalkp', 1.0), (1.1, .35, 'chalkw', .7), (2.0, -.3, 'chalky', 1.2))): cyl(.13, L, x, 0, .14, m, g, rot=(0, pi / 2, r), seg=16, bev=.03)
def _duster(g): box(2.6, 1.0, .55, 0, 0, .5, 'nut', .12, g); box(2.5, .95, .5, 0, 0, 0, 'lil2', .1, g)
def _equerre(g, s=5.2):
    """wooden set square for the blackboard, standing in the XZ plane"""
    q = grp(0, 0, 0, g, UP); d = bpy.data.curves.new('e', 'CURVE'); d.dimensions = '2D'; d.fill_mode = 'BOTH'; d.extrude = .1; d.bevel_depth = .025
    for P in ([(0, 0), (s, 0), (0, s * 1.45)], [(s * .16, s * .15), (s * .16, s * .85), (s * .62, s * .15)]):
        k = d.splines.new('POLY'); k.points.add(2); k.use_cyclic_u = True
        for a, b in zip(k.points, P): a.co = (*b, 0, 1)
    d.materials.append(M['oak']); link(bpy.data.objects.new('e', d), q)
def _cat(g):
    """ginger cat, sitting, seen from behind and a little from the side; about 4.4 tall; tail is separate"""
    from_ = [(0, 0, .95, 1.05, 1.15, .95), (0, -.1, 1.7, .86, .92, .95), (0, -.25, 2.45, .62, .64, .7), (0, -.35, 3.35, .72, .66, .6), (.62, .1, .5, .5, .8, .5), (-.62, .1, .5, .5, .8, .5), (.33, -.85, .8, .2, .2, .85), (-.33, -.85, .8, .2, .2, .85), (.33, -1.0, .14, .24, .34, .16), (-.33, -1.0, .14, .24, .34, .16), (0, -.88, 3.18, .34, .24, .24)]
    sculpt(from_, g, 'furc', .055, 7)
    for s in (-1, 1): lathe([(.3, 0), (.2, .32), (.03, .66), (0, .68)], s * .42, -.3, 3.72, 'furc', g, 14, (0, s * .22, 0)); lathe([(.17, 0), (.1, .24), (0, .46)], s * .42, -.42, 3.74, 'nose', g, 12, (0, s * .22, 0)); o = ball(.12, s * .29, -.94, 3.46, 'eyeb', g, (1, .55, 1.15), 14)
    ball(.08, 0, -1.12, 3.28, 'nose', g, (1.2, .7, .8), 10); [rods([[(s * .2, -1.05, 3.18 + k * .05), (s * .75, -1.05, 3.12 + k * .17)]], .012, 'furw', 4, parent=g) for s in (-1, 1) for k in (0, 1, 2)]; torus(.56, .07, 0, -.3, 2.83, 'red', g, (.12, 0, 0), 36, 8); ball(.13, 0, -.92, 2.68, 'brass2', g, seg=14)
def furcat():
    m = mat('furc', '#efa14a', .9); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); w = N('ShaderNodeTexWave'); w.bands_direction = 'Z'; w.inputs['Scale'].default_value = 1.15; w.inputs['Distortion'].default_value = 3; w.inputs['Detail'].default_value = 1; w.inputs['Detail Scale'].default_value = .8; cr = N('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = .25; cr.color_ramp.elements[0].color = lin('#d9782a'); cr.color_ramp.elements[1].position = .5; cr.color_ramp.elements[1].color = lin('#f2ab58'); L(tc.outputs['Object'], w.inputs['Vector']); L(w.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
furcat()
def sculpt(blobs, parent, m, vox=.05, it=8):
    """soft shapes melted together (method from the MendMyApp film)"""
    V, F = [], []; n, k = 14, 20
    for x, y, z, a, c, d in blobs:
        o = len(V); V += [(a * math.sin(pi * i / n) * math.cos(2 * pi * j / k) + x, c * math.sin(pi * i / n) * math.sin(2 * pi * j / k) + y, -d * math.cos(pi * i / n) + z) for i in range(n + 1) for j in range(k)]; F += [(o + i * k + j, o + i * k + (j + 1) % k, o + (i + 1) * k + (j + 1) % k, o + (i + 1) * k + j) for i in range(n) for j in range(k)]
    t = mesh(V, F, m); r = t.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; s = t.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = it; bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t); me.materials.clear(); me.materials.append(_m(m)); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); return link(bpy.data.objects.new('s', me), parent)
def _leafs(g, pts, s=.17, sd=3, ms=('leafa', 'leafb', 'leafc')):
    q = random.Random(sd); V, F, I = [], [], []
    for c, n in pts: n = Vector(n).normalized(); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector(c); up = n * s * .5; k = len(V); e = s * q.uniform(.75, 1.3); V += [tuple(c - t * e), tuple(c - b * e * .5 + up * .5), tuple(c + t * e + up), tuple(c + b * e * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.choice((0, 0, 1, 2)))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def _geranium(g, sd=1, pot='clay', fl=('petal', 'petal2')):
    lathe([(0, 0), (.8, 0), (1.05, 1.3), (1.16, 1.32), (1.16, 1.62), (.98, 1.62), (.94, 1.4), (0, 1.4)], 0, 0, 0, pot, g, 32); q = random.Random(sd); pts = []
    for i in range(330): a, r = q.uniform(0, 6.28), 1.45 * math.sqrt(q.random()); pts.append(((r * math.cos(a), r * math.sin(a), 1.7 + q.uniform(0, 1.3) * (1 - .35 * r)), (math.cos(a) * .6, math.sin(a) * .6, 1)))
    ball(.95, 0, 0, 1.95, 'leafc', g, (1.15, 1.15, .7), 16); _leafs(g, pts, .3, sd)
    for i in range(9):
        a, r = i * 2.4, .35 + .95 * math.sqrt(i / 9); x, y, z = r * math.cos(a), r * math.sin(a), 3.15 + q.uniform(-.25, .35) - .4 * r; rods([[(x * .6, y * .6, 2.0), (x, y, z)]], .035, 'leafa', 5, parent=g)
        for k in range(11): b, e = k * 2.4, 1 - 2 * (k + .5) / 13; ball(.14, x + .24 * math.sqrt(1 - e * e) * math.cos(b), y + .24 * math.sqrt(1 - e * e) * math.sin(b), z + .2 * e, fl[i % len(fl)], g, (1, 1, .8), 8)
def _plant(g, pot='porc', sd=1, n=15):
    lathe([(0, 0), (.85, 0), (1.05, .15), (1.15, 1.7), (1.05, 1.75), (1.0, 1.55), (0, 1.5)], 0, 0, 0, pot, g, 40); cyl(1.0, .02, 0, 0, 1.52, 'soil', g); q = random.Random(sd)
    for i in range(n):
        a = i * 2.4; L = q.uniform(1.6, 2.5); el = .35 + .9 * (i / n); hx, hy = math.cos(a), math.sin(a); base = Vector((0, 0, 1.5)); tip = base + Vector((hx * math.cos(el), hy * math.cos(el), math.sin(el))) * q.uniform(1.4, 3.2); rods([dense([tuple(base), tuple(base * .5 + tip * .5 + Vector((0, 0, .3))), tuple(tip)], .15)], .045, 'leafa', 5, parent=g); s = Vector((-hy, hx, 0)); R = []
        for u in np.linspace(0, 1, 9): w = .62 * math.sin(pi * u ** .75) * L / 2; c = tip + Vector((hx, hy, 0)) * u * L * .8 + Vector((0, 0, .35 * math.sin(u * 2.4) - .55 * u * u)); R.append([tuple(c + s * w * v + Vector((0, 0, .16 * abs(v)))) for v in (-1, -.5, 0, .5, 1)])
        surf(R, ('leafa', 'leafb', 'leafc')[i % 3], g, .02)
def hoop(r0, r1, z0, z1, m, g, n=56): return surf([[(r * math.cos(2 * pi * i / n), r * math.sin(2 * pi * i / n), z) for r, z in ((r0, z0), (r1, z1))] for i in range(n + 1)], m, g)
# ---------- the breakfast
def _croissant(g, R=1.35, r=.62):
    n, k = 84, 22; A = np.linspace(-.12 * pi, 1.12 * pi, n + 1); rows = []
    for i, a in enumerate(A): u = i / n; t = 2 * u - 1; env = max(.03, 1 - abs(t) ** 2.3) ** .72; s = (u * 7) % 1; seg = .90 + .26 * (s ** .55) * (1 - .3 * abs(t)); q = r * env * seg; rr = R - .12 * (1 - abs(t)); rows.append([((rr + q * math.cos(b)) * math.cos(a), (rr + q * math.cos(b)) * math.sin(a), q * .92 * math.sin(b) + r * .78 * env ** .8) for b in [2 * pi * j / k for j in range(k + 1)]])
    surf(rows, 'baked', g)
def _baguette(g, L=9.5, r=.62):
    n, k = 90, 20; surf([[((i / n - .5) * L, r * max(.02, 1 - abs(2 * i / n - 1) ** 6) ** .55 * (1 + .05 * math.sin(i * .75)) * math.cos(2 * pi * j / k), r * .8 * max(.02, 1 - abs(2 * i / n - 1) ** 6) ** .55 * math.sin(2 * pi * j / k) + r * .76) for j in range(k + 1)] for i in range(n + 1)], 'baked', g)
    for i in range(6): o = ball(1, (-.36 + .144 * i) * L, -.03, r * 1.42, 'crumb', g, (.75, .17, .13), 16); o.rotation_euler = (.05, .04, .38)
def _bowl(g, m='porc'):
    """breakfast bowl of milky coffee"""
    lathe(C([(0, .08), (.62, 0), (.68, .12), (.72, .3), (1.25, .75), (1.62, 1.5), (1.72, 2.05), (1.64, 2.08), (1.5, 1.5), (0, 1.2)], 5), 0, 0, 0, m, g, 56); hoop(1.712, 1.742, 1.86, 1.98, 'redm', g); hoop(1.675, 1.70, 1.66, 1.74, 'redm', g); cyl(1.585, .02, 0, 0, 1.72, 'milk', g, bev=0, seg=48)
def _plate(g, r=2.7, m='porc'): lathe(C([(0, .06), (r * .55, 0), (r * .62, .06), (r * .95, .3), (r, .36), (r * .95, .38), (r * .62, .16), (0, .14)], 4), 0, 0, 0, m, g, 64); lathe([(r * .955, .384), (r * .985, .372)], 0, 0, 0, 'vio2', g, 64)
def _jam(g, r=.95, h=2.0):
    lathe(C([(0, .05), (r * .88, 0), (r, .1), (r, h * .75), (r * .96, h * .88), (r * .8, h * .97), (r * .78, h * 1.04)], 5), 0, 0, 0, 'jamr', g, 40); wrap(r + .012, h * .5, h * .2, tex('jam', rough=.7), 900 / 480, g); n = 72; R = []; ht = h + .28; cyl(r * .86, .3, 0, 0, h - .02, 'brass2', g)
    for i in range(n + 1): a = 2 * pi * i / n; w = .085 * math.sin(a * 11) + .035 * math.sin(a * 5 + 1); R.append([(k * r * (1 + w * f) * math.cos(a), k * r * (1 + w * f) * math.sin(a), ht - d - .06 * math.cos(a * 11) * f) for k, d, f in ((.02, -.02, 0), (.5, -.015, 0), (.86, 0, 0), (.95, .08, 0), (.94, .22, .1), (1.04, .36, .7), (1.24, .5, 1.3))])
    o = surf(R, tex('vichy', rough=.9), g, .015); u = o.data.uv_layers.new(); [setattr(u.data[l], 'uv', (o.data.vertices[o.data.loops[l].vertex_index].co.x * .3 + .5, o.data.vertices[o.data.loops[l].vertex_index].co.y * .3 + .5)) for l in range(len(u.data))]; a = np.linspace(0, 2 * pi, 60); twine(np.stack([r * .975 * np.cos(a), r * .975 * np.sin(a), np.full(60, ht - .2)], 1), .04, g, raw=True)
def _moka(g):
    """aluminium stove-top coffee pot, spout to -X"""
    def oct_(S_, m): R = [[(r * math.cos(pi / 4 * k + pi / 8), r * math.sin(pi / 4 * k + pi / 8), z) for k in range(8)] for r, z in S_]; mesh([p for q in R for p in q], [(i * 8 + k, i * 8 + (k + 1) % 8, (i + 1) * 8 + (k + 1) % 8, (i + 1) * 8 + k) for i in range(len(R) - 1) for k in range(8)] + [tuple(range(8))[::-1], tuple(range(len(R) * 8 - 8, len(R) * 8))], m, g, bev=.03)
    oct_([(1.35, 0), (1.4, .1), (1.02, 2.0)], 'chrome'); cyl(1.1, .3, 0, 0, 1.95, 'chrome', g, seg=48, bev=.05); oct_([(1.0, 2.2), (1.32, 4.1)], 'chrome'); oct_([(1.36, 4.1), (1.3, 4.3), (.4, 4.75)], 'chrome'); ball(.24, 0, 0, 4.95, 'coal', g, seg=18); poly([(-1.15, 3.2), (-1.85, 4.12), (-1.0, 4.12)][::-1], .5, 'chrome', 0, .25, 0, g, UP, .05); rods([dense([(1.15, 0, 4.0), (2.0, 0, 4.05), (2.25, 0, 3.4), (2.05, 0, 2.5)], .1)], .17, 'coal', 10, parent=g)
def _butter(g): rrect(3.2, 2.0, .4, .14, 'porc', 0, 0, 0, g, bev=.05); box(1.9, 1.05, .75, -.1, 0, .14, 'butter', .06, g); rods([[(.4, -.2, .95), (2.0, -.5, 1.05)]], .07, 'nut', 8, parent=g); surf([[(x, -.17 + .12 * s + (.4 - x) * .02, .93) for s in (-1, 1)] for x in (-1.1, -.6, 0, .45)], 'chrome', g, .03)
def _glassj(g): lathe(C([(0, .05), (.62, 0), (.68, .1), (.78, 1.75), (.72, 1.78), (.66, 1.55), (0, 1.5)], 3), 0, 0, 0, 'oj', g, 36)
mat('oj', '#ffa52e', .1, coat=.7)
# ---------- roofs of Paris
def _immeuble(g, w=9, h=9, seed=1, n=4, dorm=True):
    """stone front, zinc mansard with dormers, chimney stacks with clay pots; front y = 0"""
    q = random.Random(seed); d = 7; box(w, d, h, 0, d / 2, 0, 'stonec', .03, g); [box(w + .3, .5, .22, 0, -.05, z, 'stoned', .03, g) for z in (h - .25, h - 3.3)]; st = w / n
    for i in range(n):
        x = -w / 2 + st * (i + .5)
        for z in (h - 2.75, h - 6.0): box(1.0, .1, 2.0, x, -.01, z, 'lit' if q.random() < .16 else 'glassw', 0, g); box(1.2, .14, .14, x, -.04, z + 2.0, 'stoned', .02, g); [box(.5, .1, 2.0, x + s * .78, -.06, z, 'white2', .02, g) for s in (-1, 1)]; box(1.15, .16, .5, x, -.12, z, 'iron', 0, g) if i % 2 else None; box(.07, .13, 2.0, x, -.02, z, 'white2', 0, g)
    H = 3.0; mesh([(-w / 2, 0, h), (w / 2, 0, h), (w / 2, d, h), (-w / 2, d, h), (-w / 2 + .1, .95, h + H), (w / 2 - .1, .95, h + H), (w / 2 - .1, d - .9, h + H), (-w / 2 + .1, d - .9, h + H)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], 'zincd', g); mesh([(-w / 2, .8, h + H), (w / 2, .8, h + H), (w / 2, d - .8, h + H), (-w / 2, d - .8, h + H), (-w / 2, d / 2, h + H + 1.0), (w / 2, d / 2, h + H + 1.0)], [(0, 1, 5, 4), (2, 3, 4, 5), (3, 0, 4), (1, 2, 5)], 'zinc2', g); box(w + .1, .25, .2, 0, .8, h + H - .1, 'zinc', .03, g); rods([[(x, .8, h + H + .02), (x, d / 2, h + H + 1.02)] for x in np.arange(-w / 2 + .5, w / 2, .8)], .035, 'zinc', 4, parent=g)
    if dorm:
        for i in range(n):
            if q.random() < .85: x = -w / 2 + st * (i + .5); box(1.25, 1.3, 1.9, x, .75, h + .25, 'zinc2', .03, g); box(.85, .1, 1.45, x, .07, h + .4, 'lit' if q.random() < .3 else 'glassw', 0, g); box(.06, .12, 1.45, x, .05, h + .4, 'white2', 0, g); cyl(.72, 1.5, x, 1.5, h + 2.05, 'zinc', g, rot=UP, seg=24, bev=0).scale = (1, .45, 1)
    for s in (-1, 1):
        if q.random() < .9:
            k = q.randint(3, 5); L = k * .5 + .3; y = d / 2 + q.uniform(-1, .3); x = s * (w / 2 - L / 2 - .2); z = h + H + q.uniform(1.1, 2.0); box(L, .8, z - h - H + .6, x, y, h + H - .4, 'stonec' if q.random() < .6 else 'clay3', .03, g); box(L + .16, .96, .16, x, y, z + .1, 'stoned', .02, g); [cyl(.17, q.uniform(.5, .8), x - L / 2 + .4 + i * .5, y, z + .24, q.choice(('clay', 'clay2', 'clay3')), g, .13, 14, bev=0) for i in range(k)]
def light_cheaply():
    """call just before run(): lamps light the set, small glowing things only glow"""
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
# ---------- paper that peels: a label as a grid whose points are set again for every frame
class Peel:
    def __init__(s, im, parent, w=LBW, h=LBH, n=34, back='lil3', z=.04):
        s.w, s.h, s.n, s.z = w, h, n, z; X, Y = np.meshgrid(np.linspace(-w / 2, w / 2, n + 1), np.linspace(-h / 2, h / 2, n + 1), indexing='ij'); s.X, s.Y = X.ravel(), Y.ravel(); k = n + 1
        s.o = mesh([(a, b, z) for a, b in zip(s.X, s.Y)], [(i * k + j, (i + 1) * k + j, (i + 1) * k + j + 1, i * k + j + 1) for i in range(n) for j in range(n)], tex(im, rough=.7), parent, smooth=True); u = s.o.data.uv_layers.new(); [setattr(u.data[l], 'uv', (divmod(s.o.data.loops[l].vertex_index, k)[0] / n, divmod(s.o.data.loops[l].vertex_index, k)[1] / n)) for l in range(len(u.data))]
        d = s.o.modifiers.new('s', 'SOLIDIFY'); d.thickness = .025; d.offset = -1; s.o.data.materials.append(M[back]); d.material_offset = 1; d.material_offset_rim = 1
    def set(s, t, e, R, A, lift=True, R2=1e6):
        """t 0..1; e = direction in which the line travels; lift: what the line has passed comes off. lift=False: what it has passed lies flat"""
        e = np.array(e, float); e /= np.linalg.norm(e); p = s.X * e[0] + s.Y * e[1]; lo, hi = p.min() - .01, p.max() + .01; L = lo + (hi - lo) * t; q = (L - p) if lift else (p - L); q = np.maximum(q, 0)
        G_ = np.linspace(0, 14, 561); th = np.where(G_ < R * A, G_ / R, A + (G_ - R * A) / R2); st = G_[1]; al = np.concatenate([[0], np.cumsum(np.cos(th))[:-1] * st]); ou = np.concatenate([[0], np.cumsum(np.sin(th))[:-1] * st]); along = np.interp(q, G_, al); out = np.interp(q, G_, ou); d = np.where(q > 0, (L - along if lift else L + along) - p, 0); out = out + np.where(q > 0, .10 * np.sin(q * 1.5 + (s.X * e[1] - s.Y * e[0]) * .55) * np.minimum(1, q / 2) + .02 * q * (s.X * e[1] - s.Y * e[0]) * .5, 0); co = np.stack([s.X + d * e[0], s.Y + d * e[1], np.maximum(s.z, s.z + out)], 1).astype(np.float32); s.o.data.vertices.foreach_set('co', co.ravel()); s.o.data.update(); return co
def ringline(parent, cx, cy, rx, ry, seed=5, r=.05, z=.06):
    from marks import _ring
    P = [(lx(x), ly(y), z) for x, y in _ring(cx, cy, rx, ry, seed)]; d = bpy.data.curves.new('s', 'CURVE'); d.dimensions = '3D'; d.bevel_depth = r; d.use_fill_caps = True; s = d.splines.new('POLY'); s.points.add(len(P) - 1); [setattr(a, 'co', (*b, 1)) for a, b in zip(s.points, P)]; d.materials.append(M['inkr']); return link(bpy.data.objects.new('s', d), parent)
def redword(parent, n, x, y, h, z=.06):
    im = bpy.data.images.load(FD + f'tex/{n}.png'); w = h * im.size[0] / im.size[1]; m, v = wipeink(n); return pic(w / 1140 * LBW, h / 1290 * LBH, m, lx(x + w / 2), ly(y + h / 2), z, parent), v
