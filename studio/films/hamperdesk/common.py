"""HamperDesk film: materials and hand-made models shared by the four shots. A model is built once, fused into one mesh and then placed many times with put()."""
import numpy as np
from mathutils import noise as mnoise
FD = '/home/claude/biz/films/hamperdesk/'; YOUNG = FD + 'fonts/young.ttf'; FIG = FD + 'fonts/fig7.ttf'; FIG5 = FD + 'fonts/fig5.ttf'
# ---------- materials
for n, a in dict(bottle=('#123a2b', .5), bottle2=('#24543f', .5), bottlegloss=('#0f4230', .28, 0, 0, .5), ribbon=('#b3182c', .36, 0, 0, .12), ribbon_in=('#7d1020', .45), ribbon2=('#1c5a43', .36, 0, 0, .12), ribbon2_in=('#0f3a2a', .45), ribbon3=('#e8c25a', .36, 0, 0, .1), ribbon3_in=('#b98d2c', .45),
                 celadon=('#bcd8c5', .75), celadon2=('#9cc2ab', .75), cream=('#f4ead2', .75), card=('#fbfaf2', .7), manila=('#f2d68a', .7), kraft=('#c99a63', .85), kraft2=('#b1814d', .85), cel=('#a9cdb6', .4), cel_in=('#7fa78f', .5), rind=('#c98f3c', .75), rind2=('#8d7a63', .9), paste=('#f3cf74', .5), paste2=('#f7e6b8', .5), hole=('#d8a842', .6), crust=('#c47a30', .7), crumb=('#f0cf98', .85),
                 gl_g=('#16351f', .07, 0, 0, .8), gl_w=('#8fa653', .07, 0, 0, .8), gl_c=('#0e2a1c', .07, 0, 0, .8), gl_o=('#7a1f16', .08, 0, 0, .7), foil_r=('#9c1526', .3, .5), foil_g=('#d8ab45', .25, 1), foil_k=('#1a1c1a', .35, .3), cork=('#caa06c', .9), gold=('#e0b353', .22, 1),
                 jam=('#5a0d1c', .1, 0, 0, .7), honey=('#d98a12', .1, 0, 0, .7), corn=('#5f7d2e', .1, 0, 0, .7), quince=('#d9641c', .1, 0, 0, .7), olive=('#3f4a1c', .1, 0, 0, .7), lid=('#d0a447', .3, .9), tw_w=('#fdf8ea', .9), tw_r=('#b3182c', .85), string=('#d9bd8b', .9),
                 grape=('#5b2350', .25, 0, 0, .4), grape2=('#a9bb4d', .25, 0, 0, .4), stem=('#6a5a2c', .8), fig=('#4a2140', .45), pear=('#d8bd3d', .5), lemon=('#efc52c', .5), meat=('#a5413a', .5), leather=('#8a4a24', .5), nightb=('#1c3550', .7), rubber=('#17191a', .8), glassy=('#0c1614', .05, 0, 0, .8)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    """two-tone material with streaks: wood (stretched) or wicker"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .32; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .68; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('oak', '#c08a52', '#96612f', (.35, 5, 5), .42); grain('walnut', '#7a4a2a', '#4c2a16', (.35, 5, 5), .38, .15); grain('oak_v', '#c99660', '#a4703c', (5, 5, .35), .45); grain('walnut_v', '#6e4226', '#462714', (5, 5, .35), .4)
grain('wick', '#d3a263', '#a06a30', (4, 4, 4), .6, dist=.4); grain('wick2', '#b98146', '#8a5626', (4, 4, 4), .6, dist=.4)
_P = {}
def tex(n, **k):
    if n not in _P: _P[n] = picmat(FD + f'tex/{n}.png', **k)
    return _P[n]
# ---------- mesh helpers
def cons(name): pass
def fuse(g):
    """all children of a group -> one mesh (keeps materials, picture coordinates and shading)"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); inv = g.matrix_world.inverted(); A = [[] for _ in range(7)]; mats = []; nv = 0; src = [o for o in g.children_recursive if o.type in ('MESH', 'CURVE', 'FONT')]
    for o in src:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg)
        if not me.vertices: continue
        me.transform(inv @ o.matrix_world); a, b, c = len(me.vertices), len(me.loops), len(me.polygons)
        co = np.empty(a * 3, np.float32); me.vertices.foreach_get('co', co); li = np.empty(b, np.int32); me.loops.foreach_get('vertex_index', li); lt = np.empty(c, np.int32); me.polygons.foreach_get('loop_total', lt); mi = np.empty(c, np.int32); me.polygons.foreach_get('material_index', mi); sm = np.empty(c, bool); me.polygons.foreach_get('use_smooth', sm)
        nn = np.empty(b * 3, np.float32); me.corner_normals.foreach_get('vector', nn); uv = np.zeros(b * 2, np.float32)
        if me.uv_layers.active: me.uv_layers.active.data.foreach_get('uv', uv)
        rm = []
        for q in (me.materials or [None]):
            q = q.original if q else None
            if q not in mats: mats.append(q)
            rm.append(mats.index(q))
        mi = np.array(rm)[np.minimum(mi, len(rm) - 1)]
        for k, v in zip(A, (co, li + nv, lt, mi, sm, nn, uv)): k.append(v)
        nv += a; bpy.data.meshes.remove(me)
    co, li, lt, mi, sm, nn, uv = (np.concatenate(q) for q in A); me = bpy.data.meshes.new('fused'); me.vertices.add(nv); me.vertices.foreach_set('co', co); me.loops.add(len(li)); me.loops.foreach_set('vertex_index', li); me.polygons.add(len(lt)); me.polygons.foreach_set('loop_start', np.concatenate([[0], np.cumsum(lt)[:-1]]).astype(np.int32)); me.polygons.foreach_set('loop_total', lt)
    for q in mats: me.materials.append(q)
    me.polygons.foreach_set('material_index', mi.astype(np.int32)); me.polygons.foreach_set('use_smooth', np.ones(len(lt), bool)); u = me.uv_layers.new(); u.data.foreach_set('uv', uv); me.update(); me.normals_split_custom_set(nn.reshape(-1, 3)); 
    for o in list(g.children_recursive) + [g]: bpy.data.objects.remove(o)
    return me
PRO = {}
def proto(name, fn, *a, **k):
    if name not in PRO: g = grp(); fn(g, *a, **k); PRO[name] = fuse(g)
    return PRO[name]
def put(name, x=0, y=0, z=0, rot=0, s=1, parent=None):
    """place a finished model"""
    o = link(bpy.data.objects.new(name, PRO[name]), parent, (x, y, z), rot if isinstance(rot, (tuple, list)) else (0, 0, rot)); o.scale = s if isinstance(s, (tuple, list)) else [s] * 3; return o
def rods(paths, r, m, k=6, closed=False, parent=None, mats=None, pick=None):
    """many round tubes in one mesh; paths = list of (n, 3) arrays. mats + pick(i, j) -> stripes"""
    V, F, I = [], [], []; b = 0
    for P in paths:
        P = np.asarray(P, float); n = len(P); T = (np.roll(P, -1, 0) - np.roll(P, 1, 0)) if closed else np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9
        u = np.cross(T[0], (0, 0, 1) if abs(T[0][2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); U = []
        for t in T: u = u - t * np.dot(u, t); u /= np.linalg.norm(u) + 1e-9; U.append(u)
        U = np.array(U); W = np.cross(T, U)
        for j in range(k): a = 2 * pi * j / k; V.append(P + r * (math.cos(a) * U + math.sin(a) * W))
        ring = np.stack(V[-k:], 1).reshape(-1, 3); V[-k:] = [ring]
        for i in range(n if closed else n - 1):
            for j in range(k): i2 = (i + 1) % n; F.append((b + i * k + j, b + i * k + (j + 1) % k, b + i2 * k + (j + 1) % k, b + i2 * k + j)); I.append(pick(i, j) if pick else 0)
        if not closed: F += [tuple(b + j for j in range(k))[::-1], tuple(b + (n - 1) * k + j for j in range(k))]; I += [0, 0]
        b += n * k
    o = mesh([tuple(v) for v in np.concatenate(V)], F, m, parent, smooth=True)
    if mats: o.data.materials.append(_m(mats)); o.data.polygons.foreach_set('material_index', I)
    return o
def dense(pts, step=.06):
    """points -> smooth evenly spaced points"""
    q = np.array(curve(pts, 14)); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]); n = max(3, int(d[-1] / step)); t = np.linspace(0, d[-1], n); return np.stack([np.interp(t, d, q[:, i]) for i in range(q.shape[1])], 1)
def twine(pts, r=.05, parent=None, raw=False):
    """red and white bakers' twine through 3D points"""
    return rods([pts if raw else dense(pts, r * 1.1)], r, 'tw_w', 8, parent=parent, mats='tw_r', pick=lambda i, j: int((i + j) % 8 < 4))
def surf(rows, m, parent=None, thick=0, uv=None, m2=None):
    """sheet through a grid of points rows[i][j]"""
    n, k = len(rows), len(rows[0]); o = mesh([tuple(p) for r in rows for p in r], [(i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j) for i in range(n - 1) for j in range(k - 1)], m, parent, smooth=True)
    if uv: u = o.data.uv_layers.new(); [setattr(u.data[l], 'uv', uv(*divmod(o.data.loops[l].vertex_index, k))) for l in range(len(u.data))]
    if thick:
        d = o.modifiers.new('s', 'SOLIDIFY'); d.thickness = thick; d.offset = 0
        if m2: o.data.materials.append(_m(m2)); d.material_offset = 1; d.material_offset_rim = 1
    return o
def wrap(r, h, z, m, asp, parent, n=28):
    """printed label round a bottle or jar, facing the camera (-Y). asp = width / height of the picture"""
    a = min(asp * h / r, 6.1); return surf([[(r * math.sin((i / n - .5) * a), -r * math.cos((i / n - .5) * a), z + q * h) for q in (0, 1)] for i in range(n + 1)], m, parent, uv=lambda i, j: (i / n, j))
def flat(pts, m, z, parent, box_=None):
    """flat outline with a picture on it (facing up)"""
    o = mesh([(a, b, z) for a, b in pts], [tuple(range(len(pts)))], m, parent); x0, x1, y0, y1 = box_ or (min(p[0] for p in pts), max(p[0] for p in pts), min(p[1] for p in pts), max(p[1] for p in pts)); u = o.data.uv_layers.new()
    for l in range(len(u.data)): v = pts[o.data.loops[l].vertex_index]; u.data[l].uv = ((v[0] - x0) / (x1 - x0), (v[1] - y0) / (y1 - y0))
    return o
def sheet(w, h, m, curl=.25, parent=None, n=8, ax=0, wave=0):
    """paper lying flat, printed side up, a little curled"""
    return surf([[((i / n - .5) * w, (.5 - j / n) * h, .01 + curl * (2 * ((i, j)[ax] / n - .5)) ** 4 + wave * math.sin((i + 2 * j) * .7)) for j in range(n + 1)] for i in range(n + 1)], m, parent, .012, lambda i, j: (i / n, 1 - j / n), 'card')
# ---------- food and drink
def _bot(g, body, foil, lab, asp, shape='burg'):
    if shape == 'burg': pr = [(.0, .1), (.6, 0), (.7, .1), (.71, 1.4), (.7, 2.65), (.62, 3.1), (.44, 3.6), (.3, 4.05), (.24, 4.5), (.225, 5.1), (.225, 5.2)]; r, z, lh, f0 = .715, .7, 1.5, 4.35
    if shape == 'bord': pr = [(.0, .1), (.58, 0), (.67, .1), (.68, 1.5), (.68, 3.1), (.62, 3.45), (.36, 3.8), (.25, 4.05), (.235, 4.6), (.225, 5.2), (.225, 5.3)]; r, z, lh, f0 = .685, .8, 1.42, 4.2
    if shape == 'champ': pr = [(.0, .12), (.7, 0), (.82, .12), (.83, 1.3), (.8, 2.3), (.66, 3.1), (.45, 3.8), (.31, 4.3), (.27, 4.8), (.27, 5.1)]; r, z, lh, f0 = .835, .65, 1.35, 3.45
    c = [p for p in curve(pr, 5)]; lathe([(max(0, a), b) for a, b in c], 0, 0, 0, body, g, 40); q = [(a + .014, b) for a, b in c if b >= f0]; top = q[-1][1]; lathe([(.02, f0)] + q + [(q[-1][0] + .03, top + .02), (q[-1][0] + .03, top + .16), (q[-1][0], top + .2), (0, top + .22)], 0, 0, 0, foil, g, 32); wrap(r, lh, z, tex(lab, rough=.7), asp, g)
    if shape == 'champ': lathe([(.0, 0), (.3, .02), (.33, .2), (.26, .42), (.0, .5)], 0, 0, top + .12, foil, g, 28); torus(.31, .025, 0, 0, top + .1, 'gold', g, k=6); wrap(.36, .28, 4.22, 'ribbon', 4, g)
    else: torus(q[0][0] + .005, .018, 0, 0, f0 + .03, 'gold', g, k=6, seg=32)
def pie(g, r, h, a0, a1, top, rind, inner, holes=0, seed=1):
    """cheese wheel with a piece cut out: from angle a0 to a1 (radians)"""
    n = max(8, int((a1 - a0) * 14)); A = [a0 + (a1 - a0) * i / n for i in range(n + 1)]; full = a1 - a0 > 6.28; pr = [(.93, 0), (.985, .06), (1, .25), (1, .75), (.985, .94), (.93, 1)]
    surf([[(r * k * math.cos(a), r * k * math.sin(a), h * z) for k, z in pr] for a in A], rind, g); P = [(r * .93 * math.cos(a), r * .93 * math.sin(a)) for a in A]
    if not full: P = [(0, 0)] + P
    flat(P, top, h, g, (-r, r, -r, r)); mesh([(a, b, 0) for a, b in P], [tuple(range(len(P)))[::-1]], rind, g)
    if not full:
        for a, s in ((a0, 1), (a1, -1)):
            v = [(0, 0, 0)] + [(r * k * math.cos(a), r * k * math.sin(a), h * z) for k, z in pr] + [(0, 0, h)]; mesh(v, [tuple(range(len(v)))[::s]], inner, g); q = random.Random(seed + s)
            for _ in range(holes): u, zz, rr = q.uniform(.15, .85), q.uniform(.2, .8), q.uniform(.03, .085); d = (math.sin(a) * s, -math.cos(a) * s); o = cyl(rr * r, .012, r * u * math.cos(a) + d[0] * .004, r * u * math.sin(a) + d[1] * .004, h * zz, 'hole', g, seg=16, bev=0); o.rotation_euler = Vector((d[0], d[1], 0)).to_track_quat('Z', 'Y').to_euler()
def _jar(g, body, lab, cloth=None, r=.62, h=1.35):
    c = [(max(0, a), b) for a, b in curve([(.0, .05), (r * .88, 0), (r, .1), (r, h * .75), (r * .96, h * .88), (r * .8, h * .97), (r * .78, h * 1.06)], 5)]; lathe(c, 0, 0, 0, body, g, 36); lathe([(r * .8, 0), (r * .87, .02), (r * .87, .24), (r * .82, .28), (0, .29)], 0, 0, h * 1.0, 'lid', g, 36); wrap(r + .012, h * .52, h * .17, tex(lab, rough=.7), 700 / 420, g)
    if cloth:
        n = 72; R = []; ht = h + .3
        for i in range(n + 1): a = 2 * pi * i / n; w = .09 * math.sin(a * 11) + .03 * math.sin(a * 5 + 1); R.append([(k * r * (1 + (w * f)) * math.cos(a), k * r * (1 + (w * f)) * math.sin(a), ht - d - (.06 * math.cos(a * 11) * f)) for k, d, f in ((.02, -.02, 0), (.5, -.015, 0), (.84, 0, 0), (.93, .08, 0), (.92, .2, .1), (1.02, .3, .7), (1.2, .4, 1.3))])
        o = surf(R, tex(cloth, rough=.9), g, .015); u = o.data.uv_layers.new(); [setattr(u.data[l], 'uv', (o.data.vertices[o.data.loops[l].vertex_index].co.x * .42 + .5, o.data.vertices[o.data.loops[l].vertex_index].co.y * .42 + .5)) for l in range(len(u.data))]
        a = np.linspace(0, 2 * pi, 60); twine(np.stack([r * .955 * np.cos(a), r * .955 * np.sin(a), np.full(60, ht - .19)], 1), .035, g, raw=True)
def _bag(g, L=5.4, r=.44, sleeve=True):
    n, k = 60, 20; R = []
    for i in range(n + 1): u = i / n; q = r * max(.02, (1 - abs(2 * u - 1) ** 5)) ** .55 * (1 + .06 * math.sin(u * 28)); R.append([((u - .5) * L, q * math.cos(2 * pi * j / k), q * .82 * math.sin(2 * pi * j / k) + r * .8) for j in range(k + 1)])
    surf(R, 'crust', g)
    for i in range(6): x = (-.36 + .144 * i) * L; o = ball(1, x, -.05, r * 1.48, 'crumb', g, (.44, .13, .1), 16); o.rotation_euler = (.1, .06, .42)
    if sleeve: surf([[(x, (r + .07 + s) * math.cos(2 * pi * j / 24), (r * .85 + .05 + s) * math.sin(2 * pi * j / 24) + r * .8) for j in range(25)] for x, s in ((-.02 * L, .05), (.1 * L, .02), (.3 * L, .02), (.52 * L, .0))], 'cream', g, .02); [surf([[(x, (r + .14) * math.cos(2 * pi * j / 24), (r * .85 + .12) * math.sin(2 * pi * j / 24) + r * .8) for j in range(25)] for x in (a, a + .16)], 'ribbon', g) for a in (.12 * L, .18 * L)]
def _sauc(g, L=2.7, r=.36):
    n, k = 36, 18; prof = lambda u: r * max(.02, (1 - abs(2 * u - 1) ** 3.2)) ** .5; surf([[((i / n - .5) * L, prof(i / n) * math.cos(2 * pi * j / k), prof(i / n) * math.sin(2 * pi * j / k) + r) for j in range(k + 1)] for i in range(n + 1)], 'meat', g); a = np.linspace(0, 2 * pi, 24)
    rods([np.stack([np.full(24, x * L), (prof(x + .5) + .012) * np.cos(a), (prof(x + .5) + .012) * np.sin(a) + r], 1) for x in np.linspace(-.43, .43, 9)] + [np.stack([np.linspace(-.48, .48, 24) * L, (np.array([prof(q) for q in np.linspace(.02, .98, 24)]) + .012) * math.cos(b), (np.array([prof(q) for q in np.linspace(.02, .98, 24)]) + .012) * math.sin(b) + r], 1) for b in (0, 1.05, 2.1, 3.14, 4.2, 5.2)], .02, 'tw_w', 5, parent=g); ball(.13, L * .5, 0, r, 'string', g, seg=12); surf([[(x, (r + .025) * math.cos(2 * pi * j / 24), (r + .025) * math.sin(2 * pi * j / 24) + r) for j in range(25)] for x in (-.35, .35)], 'cream', g); surf([[(x, (r + .032) * math.cos(2 * pi * j / 24), (r + .032) * math.sin(2 * pi * j / 24) + r) for j in range(25)] for x in (-.35, -.25)], 'bottle', g)
def _grapes(g, m, n=34):
    q = random.Random(4)
    for i in range(n): u = i / n; R = .62 * (1 - u) ** .6 + .08; a = i * 2.4; ball(.2 * q.uniform(.9, 1.1), R * math.cos(a) * q.uniform(.4, 1) + u * 1.1 - .4, R * math.sin(a) * q.uniform(.4, 1), .2 + .34 * q.random() * (1 - u * .6), m, g, seg=14)
    tube([(-.5, 0, .4), (-.85, .05, .62), (-1.05, .1, .6)], .05, 'stem', g)
def _box(g, img, w, d, h, m, asp=None):
    box(w, d, h, 0, 0, 0, m, .04, g); pic(w * .94, h * .94, tex(img, rough=.6), 0, -d / 2 - .006, h / 2, g, (pi / 2, 0, 0))
def _tin(g, img, m, r=.85, h=.5):
    cyl(r, h, 0, 0, 0, m, g, bev=.03); cyl(r * 1.03, h * .34, 0, 0, h * .7, m, g, bev=.03); torus(r * 1.03, .02, 0, 0, h * .72, 'gold', g, k=6); n = 48; flat([(r * .97 * math.cos(2 * pi * i / n), r * .97 * math.sin(2 * pi * i / n)) for i in range(n)], tex(img, rough=.35), h * 1.045, g)
# ---------- ribbon, tags, baskets
def _bow(g, m, mi, L=1.25, w=.62, tail=1.35, D=.34):
    """real ribbon bow seen from the front (-Y): two hollow loops, a knot, two tails with a notch"""
    for k in (-1, 1):
        for q, (t, l2, w2, dy) in enumerate(((.30, 1, 1, 0),)):
            R = []; n = 30
            for i in range(n + 1):
                u = i / n; s = math.sin(pi * u); W = w * w2 * (.3 + .7 * s ** .7); o = L * l2 * s ** .72; y = -D * math.sin(2 * pi * u) * (1 if u < .5 else .8) + dy - .1 * s; lift = .2 * w * (u > .5) * s; row = []
                for j, e in enumerate((-.5, -.25, 0, .25, .5)): cr = (.05 * (1 - s) + .02) * math.cos(e * 2 * pi); row.append((k * (o * math.cos(t) - (e * W + lift) * math.sin(t)), y - cr, o * math.sin(t) + (e * W + lift) * math.cos(t)))
                R.append(row if k > 0 else row[::-1])
            surf(R, m, g, .022, m2=mi)
        R = []; n = 22
        for i in range(n + 1):
            u = i / n; W = w * (.34 + .5 * u ** .6); x = k * (.06 + .62 * u ** .85) * L; z = -.05 - tail * u; y = -.16 - .1 * math.sin(u * 5 + k) - .06 * u; c = .32 * k; row = []
            for j, e in enumerate((-.5, 0, .5)): up = (.3 * w if j == 1 and i == n else 0); row.append((x + e * W * math.cos(c), y - .03 * (j == 1) + .05 * e * math.sin(u * 6), z + e * W * math.sin(c) + up))
            R.append(row)
        surf(R, m, g, .022, m2=mi)
    rrect(w * .6, w * .72, w * .2, .3, m, 0, -.12, 0, g, (pi / 2, 0, 0), .09, 5); 
def _tag(g, img, w=1.4, bg='card', edge='celadon2'):
    """gift tag, hanging from the origin (top of the twine); front to -Y"""
    h = w * 1.25; c = w * .24; z0 = -.75 - h; P = [(-w / 2, z0), (w / 2, z0), (w / 2, z0 + h - c), (w / 2 - c, z0 + h), (-w / 2 + c, z0 + h), (-w / 2, z0 + h - c)]; q = grp(0, 0, 0, g, (pi / 2, 0, 0)); poly(P, .05, edge, parent=q, bev=.012); flat([(a * .975, z0 + h / 2 + (b - z0 - h / 2) * .98) for a, b in P], tex(img, rough=.75), .054, q, (-w / 2, w / 2, z0, z0 + h))
    hz = z0 + h - w * .22; torus(w * .085, w * .035, 0, hz, .06, 'celadon2', q, k=8, seg=28); cyl(w * .06, .012, 0, hz, .056, 'bottle', q, seg=20, bev=0); twine([(0, -.03, hz), (-.05, -.13, hz + .02), (-.2, -.1, hz + .35), (-.13, 0, -.12), (0, .02, 0), (.13, .04, -.12), (.17, .02, hz + .4), (.03, .06, hz + .1)], .042, g)
def rr2(w, d, r, s):
    """point and outward direction on a rounded rectangle at s in 0..1"""
    a, b = w / 2 - r, d / 2 - r; L = [2 * b, pi * r / 2, 2 * a, pi * r / 2] * 2; t = s % 1 * sum(L); cs = [(a, -b, 0), (a, b, 0), (a, b, 1), (-a, b, 1), (-a, b, 2), (-a, -b, 2), (-a, -b, 3), (a, -b, 3)]
    for i, l in enumerate(L):
        if t <= l or i == 7:
            q = i // 2 * pi / 2
            if i % 2 == 0: nx, ny = math.cos(q), math.sin(q); p = [(r + a, -b + t), (a - t, r + b), (-a - r, b - t), (-a + t, -b - r)][i // 2]; return p, (nx, ny)
            c = [(a, b), (-a, b), (-a, -b), (a, -b)][i // 2]; e = q + t / r; return (c[0] + r * math.cos(e), c[1] + r * math.sin(e)), (math.cos(e), math.sin(e))
        t -= l
def _wicker(g, w=6, d=4, h=2.4, r=.8, rows=11, flare=.12, m='wick', m2='wick2', liner=None):
    """woven hamper: strands really go over and under the stakes"""
    per = 2 * (w + d) - 8 * r + 2 * pi * r; st = int(per / .46) // 2 * 2; N = st * 6; dz = h / rows; S = [rr2(w, d, r, i / N) for i in range(N)]; X = np.array([s[0] for s in S]); O = np.array([s[1] for s in S]); P = [[], []]
    for k in range(rows):
        z = (k + .5) * dz; f = flare * (z / h) ** 1.3; a = .075 * np.sin(pi * np.arange(N) / 6 + pi * k); q = X + O * (f + a)[:, None]; P[k % 5 == 3].append(np.column_stack([q, np.full(N, z)]))
    rods(P[0], dz * .54, m, 6, True, g); rods(P[1], dz * .54, m2, 6, True, g)
    rods([[(*(X[i * 6 + 3] + O[i * 6 + 3] * (flare * (z / h) ** 1.3)), z) for z in np.linspace(0, h, 5)] for i in range(st)], .07, m2, 6, parent=g)
    for ph in (0, pi):   # plaited rim and foot
        for zz, ff, R in ((h + .02, flare, .1), (.06, 0, .08)): t = np.arange(N) / N * 2 * pi * (st / 2); q = X + O * (ff + .075 * np.cos(t + ph))[:, None]; rods([np.column_stack([q, zz + .07 * np.sin(t + ph)])], R, m, 7, True, g)
    fl = [tuple(p) for p in X[::3]]; poly(fl, .06, m2, 0, 0, .04, g, bev=0)
    if liner: surf([[(*(X[i % N] + O[i % N] * (e + .03 * math.sin(i * .55) * (z > h * .9))), z) for e, z in ((-.12, h * .35), (-.02, h * .9), (flare - .02, h + .14), (flare + .2, h + .1), (flare + .24, h - .22 + .07 * math.sin(i * .55)), (flare + .25, h - .5 + .1 * math.sin(i * .37)))] for i in range(0, N + 1, 2)], tex(liner, rough=.9), g, .015, uv=lambda i, j: (i * 2 / N * per / 2.6, j * .24))
def _straw(g, w, d, m=('cream', 'manila'), n=170, h=.5, seed=3):
    """shredded paper"""
    q = random.Random(seed); T = [[], []]
    for i in range(n): x, y, a, l, z = q.uniform(-w / 2, w / 2), q.uniform(-d / 2, d / 2), q.uniform(0, 6.3), q.uniform(.4, .95), q.uniform(0, h); b = q.uniform(.1, .35); T[i % 2].append([(x + math.cos(a + u * 1.6) * l * (u - .5), y + math.sin(a + u * 1.6) * l * (u - .5), z + b * math.sin(pi * u) + .05 * math.sin(u * 14)) for u in (0, .2, .4, .6, .8, 1)])
    for k in (0, 1): rods(T[k], .032, m[k], 4, parent=g)
def _crate(g, w=5.4, d=3.4, h=1.7, m='oak', sign=True):
    for x in (-1, 1):
        for y in (-1, 1): box(.28, .28, h, x * (w / 2 - .26), y * (d / 2 - .26), 0, m, .03, g)
    n = 3; sh = h / n
    for k in range(n):
        for y in (-1, 1): box(w, .12, sh * .84, 0, y * (d / 2 - .06), k * sh + .06, m, .035, g)
        for x in (-1, 1): box(.12, d - .26, sh * .84, x * (w / 2 - .08), 0, k * sh + .06, m, .035, g)
    box(w - .3, d - .3, .12, 0, 0, .06, m, .02, g)
    for x in (-1, 1): [cyl(.045, .03, x * (w / 2 - .26), -d / 2 - .005, k * sh + .06 + sh * .42, 'lid', g, seg=12, rot=(pi / 2, 0, 0), bev=0) for k in range(n)]
    if sign: text('Quince & Lantern', .44, 0, -d / 2 - .012, sh * 1.5 + .04, 'bottle', g, ext=.004, ft=YOUNG)
def _gift(g, w=2, d=2, h=1.3, m='celadon', rb='ribbon', rbi='ribbon_in', bw=.36, bowz=.72):
    """tied box with lid"""
    box(w, d, h * .72, 0, 0, 0, m, .04, g); box(w * 1.06, d * 1.06, h * .32, 0, 0, h * .7, m, .05, g); t = h * 1.02
    for a in (0, 1): x, y = ((bw, d * 1.06 + .05) if a else (w * 1.06 + .05, bw)); box(x, y, .04, 0, 0, t - .015, rb, .01, g); x2, y2 = ((bw, d + .05) if a else (w + .05, bw)); box(x2, y2, h * .7, 0, 0, 0, rb, .01, g); box(x if a else w * 1.06 + .05, y if a else bw, h * .325, 0, 0, h * .7, rb, .01, g)
    q = grp(0, -.1, t + .16, g, (-.5, 0, 0)); q.scale = [bowz * w / 2] * 3; _bow(q, rb, rbi, tail=.32)
def _spool(g, m, r=1.05, w=.62, core='kraft'):
    """ribbon reel, axis along Y, resting on the ground; the wound ribbon shows on both sides"""
    for y in (-1, 1): cyl(r * .5, .05, 0, y * (w / 2 + .035) + .025, r, core, g, rot=(pi / 2, 0, 0), bev=.015); cyl(r * .3, .02, 0, y * (w / 2 + .07) + .01, r, 'card', g, rot=(pi / 2, 0, 0), bev=0); [torus(r * k, .014, 0, y * w / 2, r, m + '_in', g, (pi / 2, 0, 0), k=5, seg=40) for k in (.62, .74, .86)]
    lathe([(.16, -w / 2), (r * .97, -w / 2), (r, -w * .47), (r, w * .47), (r * .97, w / 2), (.16, w / 2)], 0, 0, r, m, g, rot=(pi / 2, 0, 0)); cyl(.16, w + .2, 0, w / 2 + .1, r, 'dark', g, rot=(pi / 2, 0, 0), bev=0)
def _scis(g):
    for k in (-1, 1): q = grp(0, 0, .06 + .03 * k, g, (0, 0, k * .2)); poly([(-.1, 0), (.1, 0), (.09, 1.2), (.0, 1.75), (-.1, 1.2)][::1], .04, 'steel', parent=q, bev=.01); tube([(-.02 * k, 0, .03), (-.12 * k, -.5, .03), (-.3 * k, -.8, .03)], .07, 'steel', q); torus(.33, .085, -.36 * k, -1.12, .03, 'ribbon', q, k=8, seg=28).scale = (.85, 1.15, 1)
    cyl(.1, .16, 0, .04, 0, 'gold', g, seg=16)
def _fig(g, m='fig'): lathe([(max(0, a), b) for a, b in curve([(0, 0), (.3, .04), (.42, .3), (.3, .6), (.1, .82), (.05, .95), (0, .97)], 5)], 0, 0, 0, m, g, 22)
def _bubble(g, t, w, bg='card', ink='bottle', left=True, size=.62):
    L = t.split('|'); h = .62 + len(L) * size * 1.12; k = -1 if left else 1; q = grp(0, 0, 0, g, (pi / 2, 0, 0)); rrect(w, h, .34, .26, bg, 0, 0, -.13, q, bev=.07); poly([(-w / 2 + .1, -h / 2 + .75), (-w / 2 - .34, -h / 2 - .02), (-w / 2 + .75, -h / 2 + .05)] if left else [(w / 2 - .75, -h / 2 + .05), (w / 2 + .34, -h / 2 - .02), (w / 2 - .1, -h / 2 + .75)], .2, bg, 0, 0, -.1, q, bev=.05)
    for i, s in enumerate(L): text(s, size, 0, (len(L) / 2 - .5 - i) * size * 1.12 - .02, .15, ink, q, (0, 0, 0), .02, ft=FIG)
def stock():
    """build every model that shelves and hampers use"""
    A = 900 / 620
    for n, a in dict(wineA=('gl_g', 'foil_r', 'w1', A), wineB=('gl_w', 'foil_g', 'w2', A), wineC=('gl_g', 'foil_g', 'w3', A, 'bord'), wineD=('gl_c', 'foil_g', 'w4', A, 'champ'), wineE=('gl_o', 'foil_k', 'w5', A, 'bord')).items(): proto(n, _bot, *a)
    for n, a in dict(jarA=('jam', 'j1', 'ging'), jarB=('honey', 'j2'), jarC=('corn', 'j3', 'ging2'), jarD=('quince', 'j4', 'ging'), jarE=('olive', 'j5')).items(): proto(n, _jar, *a)
    proto('wheel', pie, 1.75, .95, .55, 6.0, tex('c1', rough=.7), 'rind', 'paste', 9); proto('wheelfull', pie, 1.6, .9, 0, 2 * pi, tex('c2', rough=.7), 'rind2', 'paste2'); proto('comte', pie, 1.6, .9, 0, 2 * pi, tex('c1', rough=.7), 'rind', 'paste'); proto('wedge', pie, 1.9, .9, 1.2, 1.95, tex('c1', rough=.7), 'rind', 'paste', 7); proto('wedge2', pie, 1.6, .8, 1.1, 2.0, 'rind2', 'rind2', 'paste2', 3)
    proto('baguette', _bag); proto('loaf', _bag, 3.4, .62, False); proto('sauc', _sauc); proto('grapes', _grapes, 'grape'); proto('grapes2', _grapes, 'grape2'); proto('fig', _fig); proto('pear', _fig, 'pear'); proto('packA', _box, 'b1', 1.5, .7, 1.95, 'cream'); proto('packB', _box, 'b2', 1.3, .5, 1.7, 'foil_r'); proto('packC', _box, 'b3', 1.1, 1.1, 1.45, 'bottle'); proto('packD', _box, 'b4', 1.4, .8, 1.8, 'manila'); proto('tinA', _tin, 't1', 'bottlegloss'); proto('tinB', _tin, 't2', 'foil_r', .7, .55)
    proto('bow', _bow, 'ribbon', 'ribbon_in'); proto('bowG', _bow, 'ribbon2', 'ribbon2_in'); proto('bowS', _bow, 'ribbon', 'ribbon_in', tail=.85); proto('bowGS', _bow, 'ribbon2', 'ribbon2_in', tail=.85); proto('bowY', _bow, 'ribbon3', 'ribbon3_in'); [proto(f'tag{k}', _tag, f'tag{k}') for k in range(8)]
    proto('giftA', _gift); proto('giftB', _gift, 2.4, 1.8, 1.1, 'bottle2', 'ribbon3', 'ribbon3_in'); proto('giftC', _gift, 1.7, 1.7, 1.6, 'manila', 'ribbon2', 'ribbon2_in'); proto('giftD', _gift, 2.6, 2, .8, 'cream', 'ribbon', 'ribbon_in'); proto('giftE', _gift, 1.5, 1.5, 1, 'ribbon', 'ribbon3', 'ribbon3_in')
    proto('spoolR', _spool, 'ribbon'); proto('spoolG', _spool, 'ribbon2'); proto('spoolY', _spool, 'ribbon3', .85, .45); proto('spoolC', _spool, 'cel', .95, .5); proto('scis', _scis)
def full_hamper(g, seed=0, w=5.2, d=3.4, h=2.1, liner='ging', kind='wick'):
    """finished hamper: basket, straw, bottles, cheese, jars, bread (built from the stock)"""
    q = random.Random(seed); _wicker(g, w, d, h, .75, 10, liner=liner, m=kind); s = grp(0, 0, h * .55, g); _straw(s, w - .9, d - .9, n=130, h=.5)
    a, b = [('wineA', 'wineB'), ('wineD', 'wineC'), ('wineE', 'wineB'), ('wineC', 'wineA')][seed % 4]; put(a, -w * .27, .45, h * .22, (0, -.1, q.uniform(-.2, .2)), .8, g); put(b, -w * .02, .62, h * .2, (-.03, .07, q.uniform(-.2, .2)), .8, g); put(['comte', 'packA', 'wheelfull', 'packD'][seed % 4], w * .26, .35, h * .62, (.0, 0, .4) if seed % 2 else (1.05, 0, .0), .78 if seed % 2 == 0 else .9, g)
    put(['jarA', 'jarC', 'jarD', 'jarB'][seed % 4], w * .1, -.72, h * .55, (0, .06, .1), .85, g); put(['jarB', 'jarA', 'jarE', 'jarD'][seed % 4], w * .33, -.75, h * .5, (0, .1, -.1), .8, g); put(['grapes', 'sauc', 'grapes2', 'sauc'][seed % 4], -w * .22, -.85, h * .72, (0, 0, .25), .82, g)
    if seed % 2 == 0: put('baguette', w * .1, 1.05, h * 1.05, (0, -.95, -.15), .72, g)
def shelf_items(x0, x1, y, z, seed=1, kinds=None, s=1, gap=.16, top=3.2):
    """fill a shelf with goods, a little irregular"""
    q = random.Random(seed); x = x0; W = dict(wineA=1.42, wineB=1.42, wineC=1.38, wineD=1.66, wineE=1.38, jarA=1.45, jarB=1.28, jarC=1.45, jarD=1.45, jarE=1.28, packA=1.55, packB=1.35, packC=1.15, packD=1.45, tinA=1.8, tinB=1.5, wheelfull=3.3, wheel=3.5, giftA=2.2, giftB=2.6, giftC=1.9, giftE=1.6); r = []
    while True:
        k = q.choice(kinds); n = q.choice((1, 2, 2, 3)) if k[:3] in ('win', 'jar', 'pac') else 1
        for _ in range(n):
            w = W[k] * s
            if x + w > x1: return r
            r.append(put(k, x + w / 2, y + q.uniform(-.12, .12), z, q.uniform(-.14, .14), s, None)); x += w + gap * q.uniform(.5, 1.6)
            if k in ('tinA', 'tinB') and q.random() < .7: put(k, x - w / 2 - gap, y, z + .55 * s, q.uniform(-.3, .3), s)
        x += gap * q.uniform(0, 3)
def boards(x0, x1, y0, y1, z, m='oak', n=6, th=.4, parent=None):
    """table top of planks running left to right"""
    d = (y1 - y0) / n; return [box(x1 - x0, d - .03, th, (x0 + x1) / 2, y0 + d * (i + .5), z - th, m, .04, parent) for i in range(n)]
def panels(x0, x1, y, z0, z1, m, step=1.6, parent=None):
    """tongue and groove wall facing the camera"""
    n = int((x1 - x0) / step); P = [(x0, y + 3)]
    for i in range(n): a = x0 + i * step; P += [(a, y + .1), (a + .07, y), (a + step - .07, y), (a + step, y + .1)]
    P += [(x0 + n * step, y + 3)]; v = [(a, b, z) for z in (z0, z1) for a, b in P]; k = len(P); return mesh(v, [(i, i + 1, k + i + 1, k + i) for i in range(k - 1)], m, parent)

def pendant(x, y, z, power=5000, cord=20, m='bottlegloss', r=2.1, col=(1, .76, .48)):
    """enamel lamp hanging from the ceiling, really lights what is below"""
    g = grp(x, y, z); lathe([(r, 0), (r * 1.02, .03), (r * .98, .22), (r * .72, .75), (r * .34, 1.12), (r * .2, 1.5), (0, 1.52)], 0, 0, 0, m, g); lathe([(r * .97, .03), (r * .94, .2), (r * .68, .7), (0, 1.0)], 0, 0, 0, 'enamel', g); torus(r * 1.0, .035, 0, 0, .02, 'gold', g, k=8); cyl(.16, .4, 0, 0, 1.5, 'gold', g); cyl(.04, cord, 0, 0, 1.8, 'dark', g, bev=0); ball(.42, 0, 0, .3, 'bulbw', g, seg=20)
    d = bpy.data.lights.new('s', 'SPOT'); d.energy = power; d.color = col; d.spot_size = 2.35; d.spot_blend = .75; d.shadow_soft_size = .7; link(bpy.data.objects.new('s', d), g, (0, 0, -.25), (0, 0, 0)); return g
mat('enamel', '#fff3d6', .4, emit=.9); mat('bulbw', '#ffdc9c', .5, emit=14)

def dowel(x0, x1, y, z, reels, s=1, sd=2):
    """ribbon reels on a brass rod, tails hanging down"""
    q = random.Random(sd); cyl(.07, x1 - x0, x0, y, z, 'gold', rot=(0, pi / 2, 0)); st = (x1 - x0 - 1) / len(reels)
    for x in (x0 + .15, x1 - .15): box(.22, 1.4, .3, x, y + .6, z - .15, 'walnut', .04); ball(.13, x - (.25 if x < (x0 + x1) / 2 else -.25), y, z, 'gold', seg=14)
    for i, n in enumerate(reels):
        r = dict(spoolR=1.05, spoolG=1.05, spoolY=.85, spoolC=.95)[n] * s; w = dict(spoolR=.62, spoolG=.62, spoolY=.45, spoolC=.5)[n] * s; m = dict(spoolR='ribbon', spoolG='ribbon2', spoolY='ribbon3', spoolC='cel')[n]; x = x0 + .5 + st * (i + .5); put(n, x, y, z - r, pi / 2, s); l = q.uniform(1.2, 3.4); ph = q.uniform(0, 6)
        surf([[(x + a + .05 * math.sin(i2 * .5 + ph) * i2 / 10, y - r - .02 - .1 * math.sin(i2 * .55 + ph) * min(1, i2 / 5) - .02 * i2, z - l * i2 / 16 + (.2 * w if (i2 == 16 and a == 0) else 0)) for a in (-w / 2, 0, w / 2)] for i2 in range(17)], m, None, .02, m2=m + '_in')

def awning(x0, x1, y, z, out_=3.2, drop_=2.0, n=None, a='cream', b='ribbon', parent=None):
    """striped shop awning with a scalloped edge"""
    n = n or int((x1 - x0) / 1.1); w = (x1 - x0) / n
    for i in range(n):
        m = (a, b)[i % 2]; xa = x0 + i * w; R = [[(xa + w * u, y - out_ * t, z - drop_ * t - .18 * math.sin(pi * t)) for u in (0, .5, 1)] for t in (0, .25, .5, .75, 1)] + [[(xa + w * u, y - out_ - .02, z - drop_ - .42 - .34 * math.sin(pi * u)) for u in (0, .5, 1)]]
        U = [0, .12, .3, .5, .7, .88, 1]; R = [[(xa + w * u, y - out_ * t, z - drop_ * t - .18 * math.sin(pi * t)) for u in U] for t in (0, .25, .5, .75, 1)] + [[(xa + w * u, y - out_ - .02, z - drop_ - .4 - .36 * math.sin(pi * u) ** .7) for u in U]]; surf(R, m, parent, .05)
    cyl(.06, x1 - x0, x0, y - out_, z - drop_, 'gold', parent, rot=(0, pi / 2, 0))
def _van(g, L=11.4, W=5.2, H=6.9):
    """little delivery van, open at the back (x = 0), nose to +X, side towards the camera"""
    def ring(x, top, wd, bot=1.15, r=.8):
        P = []; a = wd / 2 - r
        for q in (0, 1): P += [(x, (1 - 2 * q) * a + r * math.cos(q * pi / 2 + e * pi / 12), top - r + r * math.sin(q * pi / 2 + e * pi / 12)) for e in range(7)]
        lo = min(3.02, top - r - .1); P += [(x, -wd / 2, lo), (x, -wd / 2, bot + .3), (x, -wd / 2 + .3, bot), (x, wd / 2 - .3, bot), (x, wd / 2, bot + .3), (x, wd / 2, lo)]; return P
    S = [(0, H, W), (.05, H, W), (3, H + .02, W), (6, H + .03, W), (8.2, H, W), (8.9, H - .12, W), (9.5, H - .55, W * .995), (10.05, H - 1.35, W * .985), (10.5, H - 2.2, W * .97), (10.75, H - 2.75, W * .95), (11.05, H - 3.0, W * .92), (11.25, H - 3.3, W * .86), (L, H - 3.7, W * .72)]
    R = [ring(*s) for s in S]; n = len(R[0]); V = [p for r in R for p in r]; F, I = [], []
    for i in range(len(R) - 1):
        for j in range(n): q = (i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n); F.append(q); I.append(1 if min(V[k][2] for k in q) > 3.0 or (j < 14 and min(V[k][2] for k in q) > 2.4 and i < 10) else 0)
    F.append(tuple((len(R) - 1) * n + j for j in range(n))); I.append(0); o = mesh(V, F, 'vang', g, smooth=True); o.data.materials.append(M['vanc']); o.data.polygons.foreach_set('material_index', I); d = o.modifiers.new('s', 'SOLIDIFY'); d.thickness = .16; d.offset = 1
    box(L - 1.2, W - .5, .2, (L - 1.2) / 2, 0, 1.5, 'walnut', .03, g); box(.25, W - .2, 5, 8.0, 0, 1.3, 'bottle', 0, g); f = -W / 2
    box(L - .5, .06, .13, (L - .5) / 2, f - .03, 3.02, 'gold', .02, g)
    poly([(8.55, 3.55), (10.35, 3.55), (9.72, 4.95), (9.3, 5.35), (8.55, 5.45)], .05, 'glassy', 0, f - .035 + .05, 0, g, (pi / 2, 0, 0), .015); box(.05, .06, 3.9, 8.2, f - .02, 1.35, 'bottle', 0, g); box(.05, .06, 2.1, 10.55, f + .02, 1.35, 'bottle', 0, g); box(.5, .12, .12, 8.6, f - .08, 2.7, 'gold', .04, g)
    text('Quince & Lantern', .98, 4.1, f - .02, 4.75, 'bottle', g, ext=.02, ft=YOUNG); text('Fine food and wine', .5, 4.1, f - .02, 3.92, 'ribbon', g, ext=.015, ft=FIG)
    for x in (2.2, 9.35):
        cyl(1.32, .1, x, f + .02, 1.12, 'dark', g, rot=(pi / 2, 0, 0), bev=0)
        for yy in (f - .16, W / 2 - .5): cyl(1.08, .62, x, yy + .62, 1.08, 'rubber', g, rot=(pi / 2, 0, 0), bev=.12); cyl(.66, .04, x, yy - .01, 1.08, 'vanc', g, rot=(pi / 2, 0, 0), bev=.01); cyl(.3, .1, x, yy - .03, 1.08, 'gold', g, rot=(pi / 2, 0, 0), bev=.03)
    box(.4, W * .96, .34, L - .1, 0, 1.25, 'steel', .1, g); box(.3, W * .98, .3, -.05, 0, 1.12, 'steel', .08, g); cyl(.36, .14, L - .22, f + .75, 2.55, 'steel', g, rot=(0, pi / 2, 0)); cyl(.3, .16, L - .2, f + .75, 2.55, 'lampg', g, rot=(0, pi / 2, 0)); box(.12, .1, .5, .12, f - .03, 2.2, 'ribbon', .03, g)
    q = grp(0, W / 2, 1.35, g, (0, 0, .5)); box(2.4, .16, 4.7, -1.2, 0, 0, 'vang', .08, q); box(2.0, .04, 2.6, -1.2, -.09, 2.0, 'vanc', .02, q); box(1.3, .05, 1.2, -1.25, -.12, 2.9, 'glassy', .05, q)   # open back door
    box(5.6, W - .9, .1, 4, 0, H + .28, 'walnut', .03, g)
    for x in (1.6, 4, 6.4): [box(.14, .14, .3, x, y, H - .02, 'gold', .02, g) for y in (-W / 2 + .7, W / 2 - .7)]
    for y in (-W / 2 + .6, W / 2 - .6): tube([(1.2, y, H + .7), (6.8, y, H + .7)], .06, 'gold', g, smooth=False)
mat('vang', '#15503b', .22, 0, 0, .7); mat('vanc', '#f6ecd2', .25, 0, 0, .6); mat('lampg', '#fff4d0', .1, emit=.6)
def paving(x0, x1, y0, y1, z=0, s=2.4, mats=('stone', 'stone2', 'stone3'), g=None):
    q = random.Random(9); k = 0; y = y0
    while y < y1:
        x = x0 - (k % 2) * s * .6
        while x < x1: w = s * q.uniform(.85, 1.35); box(w - .06, s * .9 - .06, .3, x + w / 2, y + s * .45, z - .3 + q.uniform(-.015, .015), q.choice(mats), .04, g); x += w
        y += s * .9; k += 1
def _bay(g, pot='ribbon2'):
    """clipped bay tree in a tub"""
    lathe([(.85, 0), (.95, .06), (1.15, 1.6), (1.22, 1.62), (1.22, 1.85), (1.05, 1.86), (1.0, 1.7), (0, 1.7)], 0, 0, 0, pot, g, 40); cyl(.11, 2.2, 0, 0, 1.6, 'wood2', g); q = random.Random(2); ball(1.15, 0, 0, 4.4, 'leafd', g, seg=24)
    V, F = [], []
    for i in range(900):
        z = q.uniform(-1, 1); a = q.uniform(0, 6.283); r = math.sqrt(1 - z * z); n = Vector((r * math.cos(a), r * math.sin(a), z)); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector((0, 0, 4.4)) + n * q.uniform(1.12, 1.3); up = n * .1; k = len(V); V += [tuple(c - t * .19), tuple(c - b * .08 + up * .5), tuple(c + t * .19 + up), tuple(c + b * .08 + up * .5)]; F.append((k, k + 1, k + 2, k + 3))
    o = mesh(V, F, 'leafa', g); o.data.materials.append(M['leafb']); o.data.polygons.foreach_set('material_index', [i % 3 == 0 for i in range(len(F))])
mat('leafd', '#24512f', .7); mat('leafa', '#3d7a3f', .5); mat('leafb', '#6a9f4a', .5); mat('stone', '#dccfb2', .85); mat('stone2', '#cdbf9f', .85); mat('stone3', '#e6dabf', .85)

def velvet(name, col, sh):
    m = mat(name, col, .85, spec=.1); i = m.node_tree.nodes['Principled BSDF'].inputs; i['Sheen Weight'].default_value = .8; i['Sheen Roughness'].default_value = .35; i['Sheen Tint'].default_value = lin(sh); return m
velvet('velvet', '#7e1323', '#ff9a8a'); velvet('velvetg', '#0f4434', '#b8f0cf')
def step(x, y, z, w, d, h, m, parent=None, r=.22):
    """velvet covered step with soft edges and a brass line"""
    box(w, d, h, x, y, z, m, r, parent); return box(w - .1, .05, .07, x, y - d / 2 - .01, z + .1, 'gold', .015, parent)
def _light(g): lathe([(0, 0), (.16, .05), (.2, .2), (.12, .36), (.1, .42), (0, .42)], 0, 0, 0, 'bulbs', g, 16)
mat('bulbs', '#ffcf80', .5, emit=5)
def light_cheaply():
    """call just before run(): lamps light the set, small glowing things only glow (a fifth faster, same picture)"""
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
