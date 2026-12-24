"""Pardon ?: one place only, a window covered with mist, in the evening. Mist, evening and handwriting come from the app itself (export_glass.py).
The pane is 28.8 x 16 (1440 x 800 of the app / 50), its bottom at z = 0, facing the camera at y = 0."""
import numpy as np
T = '/home/claude/biz/films/pardon/tex/'; S.view_settings.view_transform = 'Standard'; S.view_settings.look = 'None'; S.cycles.transparent_max_bounces = 24
PX = lambda x, y: ((x - 720) / 50, (800 - y) / 50); VAL = {}
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); M[name] = m; return m, t, t.nodes, lambda a, b: t.links.new(a, b)
def val(n, t, key, v):
    q = n.new('ShaderNodeValue'); q.outputs[0].default_value = v; VAL.setdefault(key, []).append(q); return q.outputs[0]
def put(key, v):
    for q in VAL[key]: q.outputs[0].default_value = v
def math_(n, l, op, a, b=0, clamp=False):
    q = n.new('ShaderNodeMath'); q.operation = op; q.use_clamp = clamp
    for i, x in enumerate((a, b)):
        if isinstance(x, (int, float)): q.inputs[i].default_value = x
        else: l(x, q.inputs[i])
    return q.outputs[0]
def glassmat(name, img, strength=1., alpha=None, slide=False, noncol=False):
    """light that comes through the pane: a picture placed by position in the room, so every shape shows its own part of it. alpha(n, l, x, z, uv) gives the holes"""
    m, t, n, l = nodes(name); g = n.new('ShaderNodeNewGeometry'); s = n.new('ShaderNodeSeparateXYZ'); l(g.outputs['Position'], s.inputs[0]); u = math_(n, l, 'ADD', math_(n, l, 'DIVIDE', s.outputs[0], 28.8), .5); v = math_(n, l, 'DIVIDE', s.outputs[2], 16.)
    u2 = math_(n, l, 'ADD', u, val(n, t, 'slide', 0.)) if slide else u; c = n.new('ShaderNodeCombineXYZ'); l(u2, c.inputs[0]); l(v, c.inputs[1]); i = n.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(T + img, check_existing=True); i.extension = 'EXTEND'; l(c.outputs[0], i.inputs[0])
    e = n.new('ShaderNodeEmission'); l(i.outputs[0], e.inputs[0]); e.inputs[1].default_value = strength; o = n.new('ShaderNodeOutputMaterial')
    if alpha:
        c0 = n.new('ShaderNodeCombineXYZ'); l(u, c0.inputs[0]); l(v, c0.inputs[1]); tr = n.new('ShaderNodeBsdfTransparent'); mx = n.new('ShaderNodeMixShader'); l(alpha(n, l, t, s.outputs[0], s.outputs[2], c0.outputs[0]), mx.inputs[0]); l(tr.outputs[0], mx.inputs[1]); l(e.outputs[0], mx.inputs[2]); l(mx.outputs[0], o.inputs[0])
    else: l(e.outputs[0], o.inputs[0])
    return m
def attr_alpha(key):
    def f(n, l, t, x, z, uv):
        a = n.new('ShaderNodeAttribute'); a.attribute_name = 'when'; return math_(n, l, 'MULTIPLY', math_(n, l, 'LESS_THAN', a.outputs['Fac'], val(n, t, key, 2.)), val(n, t, key + '_o', 1.))
    return f
def fog_alpha(key):
    """level 0..1 thickens the clouds; the hand (x position) wipes them from left to right"""
    def f(n, l, t, x, z, uv):
        i = n.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(T + 'fog.png', check_existing=True); i.image.colorspace_settings.name = 'Non-Color'; i.extension = 'CLIP'; l(uv, i.inputs[0]); lev = val(n, t, key, 0.)
        a = math_(n, l, 'MULTIPLY', math_(n, l, 'ADD', i.outputs[0], math_(n, l, 'MULTIPLY', math_(n, l, 'SUBTRACT', lev, 1.), 1.05)), 1.25, True); a = math_(n, l, 'MULTIPLY', a, .955)
        w = math_(n, l, 'DIVIDE', math_(n, l, 'SUBTRACT', math_(n, l, 'ADD', x, math_(n, l, 'MULTIPLY', z, .18)), val(n, t, key + '_x', -40.)), 3.2, True); return math_(n, l, 'MULTIPLY', a, w)
    return f
def ribbon(strokes, w, m, y, dx=0, dz=0, grow=0, key=None):
    """handwriting as flat ribbons, each point remembers when it was written"""
    V, F, Q = [], [], []; k = 0
    for s in strokes:
        P = np.array(s['pts']); X = (P[:, 0] - 720) / 50 + dx; Z = (800 - P[:, 1]) / 50 + dz; d = np.stack([np.gradient(X), np.gradient(Z)], 1); d /= np.maximum(np.hypot(*d.T), 1e-6)[:, None]; h = (w * (.74 + .42 * P[:, 3]) + grow) / 100; b = len(V)
        for i in range(len(P)):
            yy = y - k * 1e-5; k += 1; V += [(X[i] - d[i, 1] * h[i], yy, Z[i] + d[i, 0] * h[i]), (X[i] + d[i, 1] * h[i], yy, Z[i] - d[i, 0] * h[i])]; Q += [P[i, 2]] * 2
            if i: a = b + 2 * i; F.append((a - 2, a - 1, a + 1, a))
        for i in list(range(0, len(P), 3)) + [len(P) - 1]:   # round joints and ends
            c = len(V); n = 28; V += [(X[i] + math.cos(2 * pi * j / n) * h[i], y - k * 1e-5, Z[i] + math.sin(2 * pi * j / n) * h[i]) for j in range(n)]; Q += [P[i, 2]] * n; F.append(tuple(range(c, c + n)))
    me = bpy.data.meshes.new('r'); me.from_pydata(V, [], F); me.materials.append(M[m]); at = me.attributes.new('when', 'FLOAT', 'POINT'); at.data.foreach_set('value', Q); return link(bpy.data.objects.new('r', me))
def drip(x, y, ln, w, when, m, yy):
    c = [(q, w * (.5 - .3 * smooth(q * 3)) if q < .5 else w * (.2 + .16 * smooth((q - .5) * 2.4))) for q in [i / 24 for i in range(25)]]; r = c[-1][1]; end = [(math.pi / 2 * i / 8) for i in range(1, 9)]
    L = [(x - h, y + ln * q, q) for q, h in c] + [(x - r * math.cos(e), y + ln + r * math.sin(e), 1) for e in end]; R = [(x + h, y + ln * q, q) for q, h in c] + [(x + r * math.cos(e), y + ln + r * math.sin(e), 1) for e in end]; P = [p for z in zip(L, R) for p in z]
    me = bpy.data.meshes.new('d'); me.from_pydata([((a - 720) / 50, yy, (800 - b) / 50) for a, b, _ in P], [], [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(L) - 1)]); me.materials.append(M[m]); at = me.attributes.new('when', 'FLOAT', 'POINT'); at.data.foreach_set('value', [when + .08 * q for _, _, q in P]); return link(bpy.data.objects.new('d', me))
def window(ink=True):
    """pane, frame, sill, wall"""
    glassmat('mist', 'mist.jpg'); me = mesh([(-14.6, 0, -.2), (14.6, 0, -.2), (14.6, 0, 16.2), (-14.6, 0, 16.2)], [(0, 1, 2, 3)], 'mist')
    mat('frame', '#33505a', .42, coat=.25); mat('frame2', '#2a444d', .5); mat('wall', '#1b3a44', .95, spec=.1); mat('sill', '#6b4630', .5, coat=.15); mat('sill2', '#4f3322', .6)
    for x in (-15.1, 15.1): box(1.5, 1.5, 18.6, x, -.35, -1.2, 'frame', .16); box(.34, 1.1, 16.3, x - math.copysign(.86, x), -.2, -.1, 'frame2', .08)
    box(31.6, 1.5, 1.5, 0, -.35, 15.95, 'frame', .16); box(28.6, 1.1, .34, 0, -.2, 15.75, 'frame2', .08); box(28.6, 1.1, .34, 0, -.2, -.12, 'frame2', .08)
    box(60, 1, 40, -46, -.6, -14, 'wall', .02); box(60, 1, 40, 46, -.6, -14, 'wall', .02); box(40, 1, 20, 0, -.6, 17.4, 'wall', .02); box(40, 1, 20, 0, -.6, -21.2, 'wall', .02)
    box(36, 6.2, 1.0, 0, -3.2, -1.25, 'sill', .14)
    if ink:
        import json as J; L = J.load(open(T + 'line.json')); glassmat('rim', 'dense.jpg', 1.0, attr_alpha('pen')); glassmat('ink', 'deep.jpg', 1.0, attr_alpha('pen'), slide=True)
        ribbon(L['strokes'], L['w'], 'rim', -.010, .02, -.035, .5); ribbon(L['strokes'], L['w'], 'ink', -.030)
        for s, j, ln in ((1, .42, 60), (3, .3, 44), (4, .7, 72)):
            q = L['strokes'][s]['pts']; i = min(range(int(len(q) * j), int(len(q) * j) + 34), key=lambda i: -q[i][1]); drip(q[i][0], q[i][1] + 4, ln, 11, q[i][2] + .01, 'ink', -.05)
        glassmat('fog', 'dense.jpg', 1.0, fog_alpha('fog')); mesh([(-14.4, -.09, 0), (14.4, -.09, 0), (14.4, -.09, 16), (-14.4, -.09, 16)], [(0, 1, 2, 3)], 'fog')
        put('pen', 0.); put('fog', 0.)
def mug(x, y, m='cup', s=1.):
    if 'cup' not in M: mat('cup', '#e9dfcf', .35, coat=.4)
    if 'tea' not in M: mat('tea', '#7a3f1c', .2)
    g = grp(x, y, -.25); g.scale = (s, s, s); lathe([(.95, 0), (1.12, .08), (1.18, .4), (1.2, 2.3), (1.24, 2.42), (1.16, 2.46), (1.08, 2.35), (1.04, 2.0), (.01, 1.98)], 0, 0, 0, m, g); cyl(1.05, .02, 0, 0, 2.0, 'tea', g, bev=0)
    tube([(1.12, 0, 1.95), (1.7, 0, 2.05), (2.05, 0, 1.6), (2.0, 0, 1.0), (1.55, 0, .6), (1.12, 0, .62)], .17, m, g); return g
def lamps():
    light('AREA', (6, -13, 15), (0, -2, 0), 1100, 7, '#ffd9ac'); light('AREA', (-16, -16, 8), (0, 0, 3), 700, 12, '#9fd0de'); light('AREA', (4, 1.5, 9), (2, -6, -1), 260, 12, '#ffd8a8')
def photo(x, y, img, rot=0., h=8.6):
    """the phone standing on the sill, its light on: pictures of the real app; returns the group and its screens"""
    P = phone(0, 0, 0, (0, 0, 0), name='ph', h=h); g = grp(x, y, -.25, None, (-.13, 0, rot)); P.parent = g; w = h * .487 * .925; q = []
    for k, i in enumerate(img): m = picmat(T + i, emit=1., rough=.4, spec=0.); m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0, 0, 0, 1); [m.node_tree.links.remove(L) for L in list(m.node_tree.links) if L.to_socket.name == 'Base Color']; q.append(pic(w * .985, w * 844 / 390 * .985, m, 0, -h * .026 - .03 - .001 * k, h / 2, P, (pi / 2, 0, 0)))
    return g, q
def writing(t, size, cx, z, y=-.03, key='word'):
    """big letters written with a finger, from left to right"""
    f = font(T + 'np-bold.ttf'); out_ = []
    for m, grow, yy, dx, dz in (('rim_' + key, .045, y + .012, .02, -.035), ('ink_' + key, 0., y, 0, 0)):
        glassmat(m, 'dense.jpg' if 'rim' in m else 'deep.jpg', 1., attr_alpha(key), slide='ink' in m); d = bpy.data.curves.new('w', 'FONT'); d.body = t; d.font = f; d.size = size; d.align_x = 'CENTER'; d.offset = grow; d.resolution_u = 24; o = bpy.data.objects.new('w', d); S.collection.objects.link(o); bpy.context.view_layer.update()
        me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); xs = [v.co.x for v in me.vertices]; a, b = min(xs), max(xs)
        import bmesh as BM; q = BM.new(); q.from_mesh(me)
        for i in range(1, 90): c = a + (b - a) * i / 90; BM.ops.bisect_plane(q, geom=q.verts[:] + q.edges[:] + q.faces[:], plane_co=(c, 0, 0), plane_no=(1, .22, 0))
        q.to_mesh(me); at = me.attributes.new('when', 'FLOAT', 'POINT'); at.data.foreach_set('value', [(v.co.x + v.co.y * .22 - a) / (b - a + size * .2) for v in me.vertices]); me.materials.clear(); me.materials.append(M[m]); o = bpy.data.objects.new('w', me); o.rotation_euler = (pi / 2, 0, 0); o.location = (cx + dx, yy, z + dz); S.collection.objects.link(o); out_.append((a, b))
    return out_[1]
