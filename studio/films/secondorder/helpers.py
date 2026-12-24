# ---------- mesh helpers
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
def panels(x0, x1, y, z0, z1, m, step=1.6, parent=None):
    """tongue and groove wall facing the camera"""
    n = int((x1 - x0) / step); P = [(x0, y + 3)]
    for i in range(n): a = x0 + i * step; P += [(a, y + .1), (a + .07, y), (a + step - .07, y), (a + step, y + .1)]
    P += [(x0 + n * step, y + 3)]; v = [(a, b, z) for z in (z0, z1) for a, b in P]; k = len(P); return mesh(v, [(i, i + 1, k + i + 1, k + i) for i in range(k - 1)], m, parent)
