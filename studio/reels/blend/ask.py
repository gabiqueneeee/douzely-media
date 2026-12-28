# May I have everything, please? A fortress, 22 cannons, one bell. The database is a cupboard with the kindest eyes in the world, and it says: of course.
from racprops import *; from cast import raccoon
RY = -9.; FAR = (300, 0, 0); BELL = V(5.55, -.735, 1.75); HH = 3.0
LAB = ['EMAILS', 'CUSTOMERS', 'ORDERS', 'MESSAGES', 'PHOTOS', 'INVOICES', 'BIRTHDAYS', 'ADDRESSES', 'SECRETS', 'NOTES', 'EVERYTHING', 'DIARIES']
DR = [((-2.6, 0, 2.6)[i % 3], 5.75 - 1.55 * (i // 3)) for i in range(12)]; DY = 2.35  # the front of the cupboard
def plan(F): P = {k: F.a(k) for k in ('hello', 'bell', 'please', 'gate', 'course', 'burst', 'wave', 'earth', 'hand', 'end')}; P['over'] = F.b('end'); P['ding'] = P['bell'] + .3; P['open'] = P['gate'] + .2; P['wake'] = P['gate'] + .62; P['shout'] = P['wave'] + .3; P['coat'] = P['earth'] + .42; P['hat'] = P['earth'] + 1.62; P['pop'] = P['hand'] + .3; P['tray'] = P['end'] + 1.35; return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {'gain': 1}], [.0, 'wallbreak', {'gain': .5}]] + [[.05 + .028 * i, 'pipe', {'pitch': 1.0 + .12 * i, 'gain': .2, 'dur': .25}] for i in range(8)] + [[.12, 'choirbig', {'gain': .22, 'to': 1.0, 'out': .05}]]
    o += [[p['bell'], 'swish', {'gain': .5}], [p['bell'], 'heart', {'gain': .6}], [p['ding'], 'tick', {'gain': 1}], [p['ding'], 'microwave', {'pitch': .75, 'gain': .8}], [p['ding'] + .26, 'microwave', {'pitch': .6, 'gain': .8}], [p['please'], 'punch', {'gain': .4}]] + [[p['please'] + .3 + .33 * i, 'heart', {'gain': .35}] for i in range(4)]
    o += [[p['open'], 'boom', {'gain': 1}], [p['open'], 'wallbreak', {'gain': .5}], [p['open'], 'rumble', {'dur': .8, 'gain': .5}], [p['open'], 'doom', {'gain': .8, 'dur': .9}], [p['wake'], 'plop', {'gain': 1}], [p['wake'] + .02, 'plop', {'pitch': 1.2, 'gain': 1}]]
    o += [[p['course'], 'choir', {'dur': 1.3, 'gain': .3}], [p['course'] + .02, 'levelup', {'gain': .4}], [p['course'] + .75, 'riser', {'dur': .56, 'gain': .6}]]
    o += [[p['burst'], 'nuke', {'gain': 1}], [p['burst'], 'sonic', {'gain': .8}], [p['burst'], 'pages', {'from': .7, 'to': 2.05, 'gain': .9, 'out': .01}], [p['burst'], 'cityquake', {'to': 1.35, 'gain': .4, 'out': .01}]] + [[p['burst'] + .06 * i, 'punch', {'pitch': .8 + .05 * i, 'gain': .5}] for i in range(12)] + [[p['burst'] + .5, 'cash', {'gain': .5}], [p['burst'] + .75, 'cash', {'gain': .5, 'pitch': 1.2}], [p['burst'] + 1.0, 'cash', {'gain': .5, 'pitch': 1.4}]]
    o += [[p['wave'], 'zoom', {'dur': .13, 'gain': .8}], [p['wave'], 'pages', {'from': 2.0, 'to': 3.28, 'gain': .6, 'out': .004}], [p['wave'] + .02, 'rumble', {'dur': 1.25, 'gain': .6}], [p['shout'], 'boom', {'gain': .7}]]
    o += [[p['coat'] + 1.15 * (1 - (1 - i / 22) ** 1.7), 'paper', {'pitch': .7 + .04 * i, 'gain': .9}] for i in range(22)] + [[p['coat'] + .9, 'slide', {'gain': .3, 'dur': .4}], [p['coat'] + .02, 'space', {'dur': 1.6, 'gain': .35}], [p['hat'], 'plop', {'gain': 1}], [p['hat'], 'boom', {'gain': .5, 'pitch': 1.2}], [p['hat'] + .2, 'squeak', {'gain': .5}]]
    o += [[p['pop'], 'paper', {'gain': 1.1}], [p['pop'], 'plop', {'gain': .9, 'pitch': .9}], [p['pop'] + .02, 'punch', {'gain': .4}]]
    o += [[p['end'], 'boom', {'gain': .5}], [p['end'] + .1, 'paper', {'gain': .8}], [p['tray'], 'slide', {'gain': .3, 'dur': .4}], [p['tray'] + .4, 'logo_mendmyapp', {'gain': .95}], [p['tray'] + .4, 'punch', {'gain': .7}], [p['over'] - .72, 'riser', {'dur': .72, 'gain': .55}], [p['over'] - .8, 'rumble', {'dur': .8, 'gain': .4}]]
    return o
class Paper:  # hundreds of sheets in one mesh. Everything about them is worked out at once
    Q = np.array([(x, .07 * (1 - abs(x) * 2), z) for z in (-.68, .68) for x in (-.5, 0, .5)], np.float32)
    tex = None
    def __init__(s, n, h='#fffdf6', seed=1, write=True):
        s.n = n; f = [(6 * i + a, 6 * i + a + 1, 6 * i + a + 4, 6 * i + a + 3) for i in range(n) for a in (0, 1)]; me = bpy.data.meshes.new('paper'); me.from_pydata([(0, 0, 0)] * (6 * n), [], f); uv = me.uv_layers.new(name='u'); U = np.array([(0, 0), (.5, 0), (.5, 1), (0, 1), (.5, 0), (1, 0), (1, 1), (.5, 1)], np.float32); uv.data.foreach_set('uv', np.tile(U, (n, 1)).ravel()); m = mat(h, .7).copy()
        if write:
            k = 128; im = bpy.data.images.new('text', k, k); im.colorspace_settings.name = 'sRGB'; A = np.ones((k, k, 4), np.float32); A[..., :3] = srgb(h); A[104:114, 14:70, :3] = srgb('#ff6a13')
            for j in range(9): A[22 + 9 * j:25 + 9 * j, 14:int(70 + 44 * rnd(j)), :3] = srgb('#8b93a6')
            im.pixels.foreach_set(A.ravel()); im.update(); N, L = m.node_tree.nodes, m.node_tree.links; t = N.new('ShaderNodeTexImage'); t.image = im; q = N.new('ShaderNodeUVMap'); q.uv_map = 'u'; L.new(q.outputs[0], t.inputs[0]); L.new(t.outputs[0], N['Principled BSDF'].inputs['Base Color'])
        me.materials.append(m); s.o = bpy.data.objects.new('paper', me); bpy.context.collection.objects.link(s.o); s.r = np.random.default_rng(seed); s.R = s.r.random((n, 12)).astype(np.float32)
    def set(s, pos, rot=None, size=None, frame=None):  # rot: angles about x, y, z. frame: or three axes (n, 3, 3)
        if frame is None: c, q = np.cos(rot), np.sin(rot); cx, cy, cz, sx, sy, sz = c[:, 0], c[:, 1], c[:, 2], q[:, 0], q[:, 1], q[:, 2]; M = np.stack([np.stack([cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx], -1), np.stack([sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx], -1), np.stack([-sy, cy * sx, cy * cx], -1)], 1)
        else: M = frame
        P = np.einsum('nij,kj->nki', M, s.Q) * np.asarray(size, np.float32).reshape(-1, 1, 1) + pos[:, None, :]; s.o.data.vertices.foreach_set('co', P.astype(np.float32).ravel()); s.o.data.update()
def lumps(x, y): return .30 * np.sin(x * .9 + 1) * np.cos(y * .7) + .18 * np.sin(x * 2.1 + y * 1.3) + .1 * np.cos(x * 3.7 - y * 2.9)
def height(x, y, A): d = np.sqrt((x * .8) ** 2 + (y - RY) ** 2); return A * (HH + lumps(x, y) * np.clip(d / 1.6, 0, 1) + .9 * np.clip((y + 7.5) / 6, 0, 1.6) + .05 * np.abs(x) ** 1.5)
class Granny:  # the database
    def __init__(s):
        s.e = empty('data'); H = lambda o: hang(o, s.e); B = mat('#d4496a', .4); C = mat('#ffeed2', .45); G = mat('#e9b23c', .25, .75); D = mat('#7e2440', .6); s.D = []
        H(box((8.6, 4.2, 13.0), (0, DY + 2.2, 6.7), B, .5)); H(box((8.0, .14, 6.7), (0, DY + .08, 3.45), D, .1)); [H(ball(.42, (3.4 * d, DY + y, .1), G)) for d in (-1, 1) for y in (.7, 3.7)]; H(box((9.1, 4.6, .5), (0, DY + 2.2, 7.15), G, .2))
        for i, (x, z) in enumerate(DR):
            e = empty('drawer', s.e, (x, DY, z)); hang(box((2.42, .22, 1.38), (0, -.1, 0), C, .1), e); hang(box((2.1, 2.6, .1), (0, 1.3, -.5), D, .02), e); [hang(box((.1, 2.6, .9), (1.02 * d, 1.3, -.1), D, .02), e) for d in (-1, 1)]; hang(ball(.15, (0, -.32, -.32), G), e); hang(words(LAB[i], .27, (0, -.225, .2), mat('#7e2440', .5), depth=.01), e); s.D.append(e)
        s.eyes = [Eye(empty('sock', s.e, (1.75 * d, DY + .35, 10.4)), (0, 0, 0), 1.3, '#b5345a', iris='#2f9fd0', size=.62) for d in (-1, 1)]
        for d in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=1.55, minor_radius=.12, major_segments=64, minor_segments=12, location=(1.75 * d, DY - .75, 10.35), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.data.materials.append(G); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; H(o); c = H(ball(1, (3.15 * d, DY - .02, 8.6), mat('#ff9fb0', .5))); c.scale = (.72, .16, .5)
        b = hose('bridge', G, 8, s.e); lay(b, [(-.3, DY - .8, 10.6), (0, DY - .85, 10.75), (.3, DY - .8, 10.6)], (.1,)); s.brow = []
        for d in (-1, 1): q = hose('brow', mat('#fff6ea', .8), 12, s.e); lay(q, [(1.0 * d, DY - .35, 12.15), (1.9 * d, DY - .4, 12.5), (2.8 * d, DY - .35, 12.1)], (.1, .2, .1)); s.brow.append(q)
        hr = mat('#f3ecf5', .85); H(blob('hair', [('b', (x, DY + 2.0, 13.2 + .35 * math.cos(x * .6)), (1.35, 2.1, .85)) for x in (-3.4, -1.8, 0, 1.8, 3.4)] + [('b', (0, DY + 1.8, 14.8), (1.5, 1.4, 1.25))], hr, .16, 5)); q = hose('pin', G, 4, s.e); lay(q, [(-2.2, DY + 1.2, 14.2), (2.2, DY + 1.2, 15.6)], (.12, .08))
        s.lip = hose('lip', D, 20, s.e); s.gob = H(ball(1, (0, DY - .0, 8.15), mat('#6a1730', .6))); s.ton = H(ball(1, (0, DY - .12, 7.9), mat('#ff7f90', .5)))
    def set(s, t, look=(0, 0), open_=.9, low=.4, mouth=0, pull=(), lean=0, at=(0, 0, 0), pupil=1.):
        s.e.location = at; s.e.rotation_euler = (lean, 0, .01 * math.sin(t * 2)); [e.set(*look, open_ * (1 - blink(t, 2.3, 4)), 0, low, pupil) for e in s.eyes]; m = cl(mouth); s.gob.scale = (.75 + .25 * m, .14, .06 + .52 * m); s.gob.hide_render = s.ton.hide_render = m < .06; s.ton.scale = (.45, .14, .05 + .2 * m); s.ton.location.z = 8.05 - .3 * m; lay(s.lip, [(1.25 * math.sin(a), DY - .08 - .06 * math.cos(a), 8.42 - .5 * math.cos(a * 1.15) - .45 * m * math.cos(a)) for a in [-1.2 + 2.4 * i / 12 for i in range(13)]], (.05, .1, .1, .05))
        for i, e in enumerate(s.D): e.location.y = DY - (pull[i] if i < len(pull) else 0)
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=(0, 0, 0)); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 8; sky = sky_(s); seqs = ('hello', 'bell', 'please', 'gate', 'course', 'burst', 'wave', 'earth', 'hand', 'end')
    room_ = []; R = lambda o: (room_.append(o), o)[1]
    ST, S2, DK, YE = mat('#51708c', .85), mat('#43607c', .9), mat('#26334a', .6, .3), mat('#f2b417', .5); g = R(one('ground', [(-200, -160, 0), (200, -160, 0), (200, 200, 0), (-200, 200, 0)], [(0, 1, 2, 3)], mat('#3f4c70', .9)))
    for i in range(240): x, y = (rnd(i) - .5) * 40, -24 + 25 * rnd(i + 50); R(box((.9 + .8 * rnd(i + 3), .7 + .4 * rnd(i + 4), .06), (x, y, .015), mat(('#4a5880', '#36436a')[i % 2], .9), .02, (0, 0, .2 * (rnd(i + 7) - .5))))
    for j in range(10):  # the wall, stone by stone, with a hole for the gate
        for i in range(-7, 8):
            x = i * 2.3 + (1.15 if j % 2 else 0); z = .95 + 1.9 * j
            if abs(x) < 6.1 and z < 15: continue
            R(box((2.24, 2.6 + .25 * rnd(i + j * 9), 1.84), (x, 1.3, z), ST if (i + j) % 3 else S2, .14))
    for x in range(-8, 9): R(box((1.35, 2.6, 1.6), (x * 2.1, 1.3, 19.6), S2, .15))
    for d in (-1, 1): R(box((1.1, 3.4, 15.6), (5.35 * d, 1.0, 7.6), DK, .15)); R(tube(3.0, 24, (13.5 * d, 1, 12), ST, bevel=.2)); c = R(tube(3.4, 1.2, (13.5 * d, 1, 24), S2, bevel=.2))
    R(box((12.6, 3.6, 2.5), (0, .9, 16.1), DK, .2)); R(box((10.2, .2, 1.8), (0, -.95, 16.1), mat('#0f1626', .5), .08)); R(words('DATABASE', 1.55, (0, -1.08, 16.05), mat('#ffb060', .4, 0, 1.6), depth=.05)); [R(ball(.16, (x, -.72, z), YE)) for x in (-5.35, 5.35) for z in range(2, 15, 2) if not (x > 0 and z == 2)]
    gate = []
    for d in (-1, 1):
        e = empty('gate'); gate.append(e); hang(box((4.86, .7, 14.8), (2.43 * d, .2, 7.4), mat('#6d7f9a', .35, .5), .08), e); [hang(box((4.2, .16, .5), (2.43 * d, -.2, z), mat('#54647e', .4, .5), .06), e) for z in (3.2, 6.4, 9.6, 12.8)]; [hang(ball(.14, (d * (.5 + .95 * i), -.32, z), YE), e) for z in (3.2, 6.4, 9.6, 12.8) for i in range(5)]
        for i in range(5): hang(box((.62, .1, 1.6), (d * (.5 + .97 * i), -.2, 1.0), YE if i % 2 == 0 else mat('#14161f', .5), .02, (0, .45, 0)), e)
        hang(words(('KEEP', 'OUT')[d > 0], 1.25, (2.43 * d, -.3, 8.0), mat('#ffd23a', .5, 0, .3), depth=.03), e)
    IN = mat('#2b1838', .9); R(box((16, .3, 24), (0, 9.4, 10), IN, 0)); [R(box((.3, 8, 24), (6.2 * d, 6, 10), IN, 0)) for d in (-1, 1)]; R(box((14, 8, .3), (0, 6, 17.4), IN, 0))
    # cannons, all of them for one small guest
    CB, CR = mat('#2a2f3f', .3, .6), mat('#e04a24', .4); can = []
    def cannon(k=1.): o = [tube(.42, 3.0, (0, 1.2, 0), CB, (math.pi / 2, 0, 0), .06), tube(.56, .42, (0, -.25, 0), CR, (math.pi / 2, 0, 0), .1), tube(.31, .06, (0, -.47, 0), mat('#05060a', .9), (math.pi / 2, 0, 0), .01), tube(.5, .3, (0, 2.0, 0), CR, (math.pi / 2, 0, 0), .06), ball(.62, (0, 2.8, 0), CB)]; e = group('can', o); e.scale = (k, k, k); return e
    first = cannon()
    def copy(e): q = empty('can'); [hang(twin(c), q) for c in e.children]; return q
    for i, (x, z) in enumerate([(7.6, 3.6), (7.4, 6.4), (7.8, 9.2), (7.5, 12.0), (10, 5), (10.2, 8), (9.9, 11)]): can += [(first if not i else copy(first), V(-x, -1.0, z)), (copy(first), V(x, -1.0, z))]
    for i in range(6): can.append((copy(first), V(-5.6 + 2.24 * i, -1.2, 18.4)))
    ring = [copy(first) for _ in range(11)]
    # the bell, very small
    be = empty('bell', None, BELL); hang(box((.34, .06, .5), (0, 0, 0), mat('#e9b23c', .3, .6), .04), be); hang(words('PLEASE', .06, (0, -.036, .17), mat('#3a2208', .5), parent=None, depth=.003), be); hang(words('RING', .06, (0, -.036, .1), mat('#3a2208', .5), depth=.003), be); bm_ = own('#ff6a13', .3); knob = hang(tube(.085, .06, (0, -.05, -.08), bm_, (math.pi / 2, 0, 0), .02), be); bk = bm_.node_tree.nodes['Principled BSDF'].inputs; bk['Emission Color'].default_value = (*hexc('#ff8a30'), 1)
    for e, _ in can: room_ += list(e.children)
    room_ += list(be.children) + [c for e in gate for c in e.children]; G = Granny(); gran = all_(G.e); C = raccoon.make(); hill = []
    for x, y, r, h in ((-60, -70, 30, 13), (-20, -90, 34, 17), (26, -84, 30, 12), (62, -60, 28, 15), (0, -120, 60, 22)): b = R(ball(1, (x, y, -1), mat('#7a5a9c', .95))); b.scale = (r, 12, h)
    from mathutils.bvhtree import BVHTree
    tor = next(o for o in C.body.children if o.name.startswith('torso')); bv = BVHTree.FromPolygons([tuple(v.co) for v in tor.data.vertices], [tuple(p.vertices) for p in tor.data.polygons]); dot, _ = shine('#ff0000', 1.3); dots = [ball(.03, (0, 0, 0), dot) for _ in range(17)]
    # paper
    jet, jet2 = Paper(620, seed=3), Paper(150, '#ffd23a', seed=5, write=False); fly = Paper(420, seed=7); field = Paper(2600, seed=9); drift = Paper(11, seed=11); coat = Paper(1500, seed=13); one_ = Paper(1, seed=2)
    n = 90; gx, gy = np.meshgrid(np.linspace(-16, 16, n), np.linspace(-26, 6, n)); hv = [(float(x), float(y), 0) for x, y in zip(gx.ravel(), gy.ravel())]; heapo = one('heap', hv, [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(n - 1) for i in range(n - 1)], mat('#f1eee6', .9), True)
    def heap_(A): z = height(gx, gy, A) - .08; heapo.data.vertices.foreach_set('co', np.stack([gx, gy, z], -1).astype(np.float32).ravel()); heapo.data.update()
    r = field.R; fx, fy = (r[:, 0] - .5) * 24, -21 + 25 * r[:, 1]; fz = height(fx, fy, 1.) + .02 + .16 * r[:, 2]; field.set(np.stack([fx, fy, fz], -1), np.stack([math.pi / 2 + (r[:, 3] - .5) * .9, (r[:, 4] - .5) * .9, r[:, 5] * 6.28], -1), .55 + .25 * r[:, 6])
    # the Earth
    E = Planet(FAR); k_ = np.arange(1500) + .5; ph = np.arccos(1 - 2 * k_ / 1500); th = math.pi * (1 + 5 ** .5) * k_; dirs = np.stack([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)], -1).astype(np.float32); tch = np.array(V(-.2, -.75, .62).normalized(), np.float32); ang = np.arccos(np.clip(dirs @ tch, -1, 1))
    eyec = [np.array(V(.98 * d, -2.2, .55).normalized(), np.float32) for d in (-1, 1)]; hidec = (np.arccos(np.clip(dirs @ eyec[0], -1, 1)) < .3) | (np.arccos(np.clip(dirs @ eyec[1], -1, 1)) < .3) | (np.arccos(np.clip(dirs @ np.array(V(0, -2.5, -.75).normalized(), np.float32), -1, 1)) < .17)
    up_ = np.cross(dirs, np.array([.3, .1, 1.], np.float32)); up_ /= np.linalg.norm(up_, axis=1, keepdims=True); tw = coat.R[:, 0:1] * 6.28; e2 = np.cross(dirs, up_); ax = up_ * np.cos(tw) + e2 * np.sin(tw); az = np.cross(ax, dirs); tilt = (coat.R[:, 1:2] - .35) * .7; nn = -(dirs * np.cos(tilt) + az * np.sin(tilt)); az2 = az * np.cos(tilt) - dirs * np.sin(tilt); FR = np.stack([ax, -nn, az2], -1)
    hw = mat('#fffdf6', .7); hatp = one('hat', [(-1.25, -.5, .1), (1.25, -.5, .1), (0, -.04, 1.75), (-1.25, .5, .1), (1.25, .5, .1), (0, .04, 1.75), (-1.75, -.12, .62), (1.75, -.12, .62), (1.3, -.72, 0), (-1.3, -.72, 0), (-1.75, .12, .62), (1.75, .12, .62), (1.3, .72, 0), (-1.3, .72, 0)], [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (9, 8, 7, 6), (13, 10, 11, 12)], hw); hatp.parent = E.face; earth_ = E.all + [coat.o, hatp]; but = [hang(ball(.19, V(0, -2.95 * math.cos(q), 2.95 * math.sin(q)) , mat('#ff6a13', .35)), E.face) for q in (-.52, -.72, -.92)]; earth_ += but
    yo, lid = yoghurt(); cam_l = light((-14, -24, 20), (0, 0, 6), 5200, 9, '#ffd9b8'); rim = light((14, -4, 22), (0, -8, 3), 2600, 7, '#b8a8ff'); face = light((3, RY + 5, 4), (0, RY, 1.5), 200, 2.5, '#ffe6cc'); ins = light((0, -1.2, 9), (0, 5, 9), 0, 6, '#ffdca0'); out = light((0, 1.6, 8), (0, RY, 1), 0, 6, '#ffc97a'); sun = bpy.data.lights.new('sun', 'SUN'); sun.angle = .08; so = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(so); so.rotation_euler = (RAD(52), 0, RAD(-38)); sun.color = hexc('#ffcf9e'); sh = Shock('#ffe9a0', 3, (0, -1, .15), .025); puff = Puff(12, '#f4efe4')
    # cameras
    def c_hello(t): return dict(at=(.12, RY + 6.3 + .5 * math.exp(-t * 10) - .35 * t, 1.55), look=(0, RY, 1.98), lens=41, roll=.05 - .03 * t)
    def c_bell(t): u = (t - P['bell']) / .75; return dict(at=BELL + V(.75 - .1 * u, -2.3 + .3 * u, .3), look=BELL + V(-.22, 0, .02), lens=46, roll=-.05)
    def c_please(t): u = (t - P['please']) / 1.67; return dict(at=V(-.35, RY + 5.0, 1.75).lerp(V(-.1, RY + 4.0, 1.75), u), look=V(0, RY, 1.52), lens=42, roll=-.03)
    def c_gate(t): u = (t - P['gate']) / 1.1; return dict(at=V(1.5, RY - 7.6, 1.5).lerp(V(1.2, RY - 6.9, 1.4), u), look=V(0, 2, 7.6), lens=26, roll=.03)
    def c_course(t): u = (t - P['course']) / 1.31; return dict(at=V(.7, -12.5, 8.0).lerp(V(.2, -9.2, 8.8), _e(u)), look=V(0, DY, 9.75), lens=38, roll=.03 - .03 * u)
    def c_burst(t): u = (t - P['burst']) / 1.35; return dict(at=V(7.8, RY - 11.5, 3.0).lerp(V(8.6, RY - 13.0, 4.4), u), look=V(.1, -3, 5.0), lens=36, roll=-.08 + .05 * u)
    def c_wave(t): h = V(0, RY, 1.78); return dict(at=(.1, RY + 7.2, 1.2), look=h + V(0, 0, .02), lens=crash(t, P['wave'] + .02, 34, 92, .1))
    def c_earth(t): u = (t - P['earth']) / 2.15; b = V(FAR); return dict(at=b + V(0, -14.4 + 1.2 * u, .6), look=b + V(0, 0, .75), lens=38, roll=-.05 + .08 * u)
    def c_hand(t): u = (t - P['hand']) / 2.3; return dict(at=V(.5, RY + 6.2, HH + 1.95).lerp(V(.2, RY + 4.7, HH + 1.6), _e(u)), look=V(0, RY, HH + .42), lens=mix(48, 58, _e(u)))
    def c_end(t): u = (t - P['end']) / 2.9; return dict(at=V(.45, RY - 7.2, HH + 1.0).lerp(V(.2, RY - 6.5, HH + .95), u), look=V(0, 0, HH + 5.35), lens=27)
    cam = Cam([(0, c_hello), (P['bell'], c_bell), (P['please'], c_please), (P['gate'], c_gate), (P['course'], c_course), (P['burst'], c_burst), (P['wave'], c_wave), (P['earth'], c_earth), (P['hand'], c_hand), (P['end'], c_end)], [(.06, 2.0, .4), (P['ding'], .1, .1), (P['open'], 1.6, .6), (P['burst'], 3.0, .6), (P['burst'] + .5, 1.4, .5), (P['wave'] + .1, 1.2, .9), (P['shout'], 1.6, .6), (P['hat'], .7, .2), (P['tray'] + .4, .4, .2), (P['over'] - .5, .5, .5)])
    pj = [(q, w) for q, w in ((jet, 1), (jet2, 2))]; T0 = {}
    for q, w in pj:
        r = q.R; k = (r[:, 0] * 12).astype(int); p0 = np.array([(DR[j][0], DY - 2.0, DR[j][1] + .3) for j in k], np.float32); v = np.stack([(r[:, 1] - .5) * 9, -7 - 19 * r[:, 2] ** .8, 5 + 13 * r[:, 3]], -1); st = r[:, 4] * 1.9 + .05 * k / 3; tau = (v[:, 2] + np.sqrt(v[:, 2] ** 2 + 2 * 15 * p0[:, 2])) / 15; T0[w] = (p0, v, st, tau)
    def pose(t):
        sc = [q for q in seqs if t >= P[q] - 1e-6][-1]; sp = sc == 'earth'; late_ = sc in ('hand', 'end'); him = sc not in ('course', 'earth'); vo = F.loud(t)
        for o in room_: o.hide_render = sp
        for o in gran: o.hide_render = sp or sc in ('hello', 'bell', 'please', 'hand') or (sc == 'gate' and t < P['open'])
        for o in earth_: o.hide_render = not sp
        E.sun.hide_render = E.rim.hide_render = not sp; [setattr(o, 'hide_render', True) for o, _ in E.ring.r]
        # him
        at, tr, lean, hd, hands, kw, show_hat = V(0, RY, 0), math.pi, 0, (0, 0, 0), (None, None), dict(lids=.85, smile=.7, brow=.4), True; w = lambda x, y, z: at + V(-x, -y, z)
        clasp = lambda dz=0: (dict(at=w(-.17, -.62, .72 + dz), way=(-.75, .5, .35), up=(0, .4, 1), long=1.5), dict(at=w(.17, -.62, .72 + dz), way=(.75, .5, .35), up=(0, .4, 1), long=1.5))
        if sc == 'hello': k = track((0, 0), (.1, 0), (.2, -.12, 'out'), (.4, 0))(t); at.z += 0; hands = clasp(); hd = (0, k - .14 * math.sin(math.pi * cl((t - .75) / .4)), .03); kw.update(lids=track((0, 1.15), (.35, 1.1), (.5, .85))(t), mouth=vo, look=track((0, (.35, 0)), (.12, (-.35, .05), 'snap'), (.3, (0, 0)))(t), brow=track((0, 1.2), (.45, .5))(t), curl=.3)
        elif sc == 'bell':
            u = t - P['ding']; pr = track((P['bell'], .32), (P['ding'], 0, 'in'), (P['ding'] + .1, 0), (P['ding'] + .3, .2))(t); at = V(4.35, -1.75, -.05); h = C.reach(BELL + V(-.03 - .5 * pr, -.12 - .8 * pr, -.1), (.75, .75, .1)); h['long'] = 1.5; hands = (h, None); kw.update(look=BELL, smile=.4); hd = (-.3, 0, 0)
        elif sc == 'please': hands = clasp(.02 * math.sin(t * 5)); nd = .16 * math.sin(math.pi * cl((t - P['please'] - 1.15) / .45)); hd = (.03 * math.sin(t * 3), .06 - nd, .1 * math.sin((t - P['please']) * 2.4)); kw.update(mouth=vo, look=(0, .12), smile=.8, brow=.9, tilt=.15, curl=.5, lids=.9)
        elif sc == 'gate': hands = clasp(); hd = (0, .3 * cl((t - P['wake']) * 6), 0); kw.update(ears=-.3)
        elif sc == 'burst': hd = (0, .35, 0); kw.update(ears=-.8); hands = (dict(at=w(-.8, -.3, 1.3), way=(.3, .2, 1), long=1.4), dict(at=w(.8, -.3, 1.3), way=(-.3, .2, 1), long=1.4))
        elif sc == 'wave':
            u = t - P['wave']; g_ = cl((t - P['shout']) / .06); kw.update(lids=1.15, pupil=mix(.8, .42, cl(u * 8)), smile=-.2 + .2 * g_, wide=1.05, brow=1.3, mouth=max(.12 * cl(u * 5), g_ * (.88 + .12 * math.sin(t * 55))), look=(0, .3 * cl(u * 4)), ears=-1); hd = (.02 * math.sin(t * 60) * g_, .22 * cl(u * 5), .02 * math.sin(t * 47) * g_); hands = (dict(at=w(-.72, -.45, 1.2), way=(.3, .2, 1), up=(0, 1, -.3), long=1.4), dict(at=w(.72, -.45, 1.2), way=(-.3, .2, 1), up=(0, 1, -.3), long=1.4))
        elif sc == 'hand':
            tr = 0; u = track((P['pop'], 0), (P['pop'] + .1, 1, 'over'))(t); wv = .16 * math.sin((t - P['pop']) * 9) * cl((t - P['pop'] - .2) * 3) * (1 - cl((t - P['end'] + .35) * 4)); at = V(-.3, RY + .2, .2); hands = (None, dict(at=V(.0 + .3 * wv, RY - .1, HH - .75 + 1.32 * u), way=(wv, .12, 1), up=(0, 1, 0), long=1.7)); kw.update(mouth=vo)
        elif sc == 'end':
            tr = 0; e = t - P['end']; u = track((0, .0), (.12, .0), (.26, 1, 'over'))(e); at = V(-.25, RY - 1.5, HH - 2.1 + 1.3 * u); tk = cl((t - P['tray'] - .15) * 5); kw.update(lids=track((0, 1), (.5, .7), (1.35, .6), (1.6, 1.05, 'over'), (2.3, 1.0), (2.5, .5))(e), smile=track((0, -.6), (1.4, -.5), (1.75, .1), (2.4, -.3))(e), tilt=.25, brow=.6, look=(0, 0) if e < .55 else (.0, .45) if e < 1.4 else (.55, -.2) if e < 2.2 else (0, .02)); hd = (track((.5, 0), (.7, .1), (1.4, .1), (1.6, .45), (2.15, .45), (2.35, 0))(e), track((.5, 0), (.7, .25), (1.4, .25), (1.6, 0))(e), -.05); hands = (dict(at=at + V(-.95, -.5, 1.05), way=(-.4, -.6, .1)), dict(at=at + V(.95, -.45, 1.05), way=(.4, -.6, .1)))
        C.pose(t, at=at, turn=tr, lean=lean, head=hd, hands=hands, **kw)
        for o in C.all(): o.hide_render = not him
        C.hat.location = V(0, -.03, .5); C.hat.rotation_euler = (RAD(-6), RAD(5), 0)
        if sc == 'wave': u = max(0, t - P['shout']); C.hat.location = V(.1 * u, .3 * u, .5 + 1.1 * u ** .7); C.hat.rotation_euler = (RAD(-6) - .8 * u, .3 * math.sin(u * 14), 2 * u)
        for i, o in enumerate(dots):
            o.hide_render = sc not in ('hello', 'please')
            if not o.hide_render:
                x = (.3 * math.sin(i * 2.4) * rnd(i) ** .5 + .03 * wander(t, 3, i)); z = .6 + .24 * math.cos(i * 2.4) * rnd(i) ** .5 + .03 * wander(t, 3.3, i + 9); q = bv.ray_cast(V(x, -3, z), V(0, 1, 0))[0]; o.location = C.B @ (q + V(0, -.012, 0)) if q else (0, 0, -9)
        # cannons
        aimp = V(0, RY, 1.4) if not late_ else None
        for i, (e, p) in enumerate(can):
            d = (aimp - p) if aimp else V(.3 * math.sin(i * 3), -1, -1.3 - .3 * rnd(i)); j = (1 - cl((t - .02 * i) * 6)) if t < .5 else 0; d = d + V(6 * j, 0, 4 * j); e.matrix_world = aim(p + V(0, -.4, 0), -d.normalized(), (0, 0, 1)) @ Matrix.Diagonal((.95,) * 3 + (1,))
        hc = C.H.translation if him else V(0, 0, 0)
        for i, e in enumerate(ring):
            on = sc == 'hello'; [setattr(o, 'hide_render', not on) for o in e.children]
            if on: an = RAD(-32) + (math.pi * 2 - RAD(116)) * i / 10 - 0; an = RAD(-36) + RAD(252) * i / 10; u = track((0, .55), (.07 + .014 * i, 0, 'over'))(t); d = V(math.cos(an), -.5 - .12 * (i % 2), math.sin(an) * 1.05); at_ = V(0, RY + .35, 1.55) + d * (1.62 + u * 1.3 + .02 * math.sin(t * 9 + i)) ; e.matrix_world = aim(at_, d, (0, 0, 1)) @ Matrix.Diagonal((.56, .56, .56, 1))
        knob.location.y = -.05 + .03 * (0 <= t - P['ding'] < .12); bk['Emission Strength'].default_value = 1.2 if t < P['ding'] else 5 * math.exp(-(t - P['ding']) * 5) + 1.2
        # gate and database
        go = track((P['open'], 0), (P['open'] + .5, 5.2, 'in'))(t); [setattr(e, 'location', V(d * go, 0, 0)) for e, d in zip(gate, (-1, 1))]
        for e, d in zip(gate, (-1, 1)): e.location.y = 1.15 * (go > .01)
        pull = [2.3 * track((P['burst'] + .035 * i, 0), (P['burst'] + .035 * i + .06, 1, 'over'))(t) for i in range(12)] if not late_ else [1.0 + .8 * rnd(i) for i in range(12)]
        if sc == 'course': pull = [.12 * abs(math.sin(t * 50 + i)) * cl((t - P['course'] - .85) * 4) for i in range(12)]
        if sc == 'end': G.set(t, look=(0, -.42), open_=.85, low=.45, mouth=vo, pull=pull, lean=.2, at=(.2, -4.2, HH - 5.2 + .1 * math.sin(t * 2)), pupil=1.15)
        else: G.set(t, look=(0, -.38) if sc != 'course' else (0, -.12), open_=track((P['wake'], 0), (P['wake'] + .09, 1.1, 'over'), (P['course'] + .3, .95), (P['course'] + .5, .6), (P['course'] + .75, .95))(t), low=track((P['course'], .1), (P['course'] + .4, .6), (P['course'] + .8, .3))(t), mouth=vo if sc == 'course' else .7 if sc == 'burst' else 0, pull=pull, pupil=1.2, at=(0, 0, .04 * math.sin(t * 60) * (sc == 'burst')))
        # paper
        fl = sc in ('burst',); heapo.hide_render = field.o.hide_render = drift.o.hide_render = not late_; jet.o.hide_render = jet2.o.hide_render = not fl; fly.o.hide_render = sc != 'wave'; one_.o.hide_render = True
        if fl:
            for q, k in pj:
                p0, v, st, tau = T0[k]; u = (t - P['burst']) - st * .75; uu = np.clip(u, 0, tau)[:, None]; p = p0 + v * uu; p[:, 2] = p0[:, 2] + v[:, 2] * uu[:, 0] - 7.5 * uu[:, 0] ** 2; p[:, 2] = np.maximum(p[:, 2], .05 + .5 * q.R[:, 9]); p[u <= 0] = (0, 60, -20); q.set(p, q.R[:, 5:8] * 6 + (q.R[:, 6:9] - .5) * 14 * uu, (.95 if k == 1 else .8) * (.8 + .5 * q.R[:, 8]))
        if sc == 'wave':
            u = t - P['wave']; r = fly.R; dn = cl((u - .1) / 1.1); x, z = (r[:, 0] - .5) * 7, .2 + 5 * r[:, 1]; y = RY + 7 - ((r[:, 2] + u * (1.3 + .6 * r[:, 3])) % 1) * 15; on = r[:, 4] < .18 + .82 * dn ** 1.6; clear = (np.abs(x) < 1.15 * (1 - .9 * cl((u - 1.0) / .2))) & (z < 3.2) & (y > RY - .7); on &= ~clear; p = np.stack([x, y, z], -1); p[~on] = (0, 60, -20); q = cl((u - 1.02) / .24); z2 = -2.2 + 3.2 * q
            near_ = r[:, 5] < .55
            if q > 0: a_ = r[:, 6] * 6.28; p[near_] = np.stack([(r[near_, 7] - .5) * 3.4, RY + .75 + .8 * r[near_, 8], -1.2 + (q * 4.6) * r[near_, 9] + .2], -1)
            fly.set(p, r[:, 5:8] * 6 + (r[:, 6:9] - .5) * 20 * u, .5 + .35 * r[:, 8])
        if late_:
            r = drift.R; u = (r[:, 2] + t * (.16 + .1 * r[:, 3])) % 1; x = (r[:, 0] - .5) * 11 + .5 * np.sin(t * 1.6 + r[:, 4] * 6); y = RY - 2.4 + 9 * r[:, 1]; z = HH + 7.5 * (1 - u); x = np.where((np.abs(x) < 1.4) & (y < RY + 1), x + np.sign(x + .01) * 1.8, x); x = np.where(np.abs(x) < 3.4, np.sign(x + .01) * (3.4 + np.abs(x)), x) if sc == 'end' else x; drift.set(np.stack([x, y, z], -1), np.stack([1.2 + .8 * np.sin(t * 2.2 + r[:, 5] * 6), .7 * np.sin(t * 1.9 + r[:, 6] * 6), r[:, 7] * 6 + t], -1), .5)
        if late_ and not T0.get('heap'): heap_(1.); T0['heap'] = True
        if sc == 'end': one_.o.hide_render = False; hm = C.H @ Matrix.Translation((.2, -.12, .78)) @ Euler((1.25, .25, .4)).to_matrix().to_4x4(); one_.set(np.array([hm.translation], np.float32), size=.62, frame=np.array([hm.to_3x3()], np.float32))
        vis(yo, sc == 'end' and t > P['tray'])
        if sc == 'end':  # one more drawer, for him alone
            u = track((P['tray'], 0), (P['tray'] + .4, 1, 'out'))(t); yo.matrix_world = Matrix.Translation(V(1.05, RY + 5.3 - 6.2 * u, HH + 1.42 + .25 * (1 - u))) @ Matrix.Diagonal((1.9, 1.9, 1.9, 1)); tray.matrix_world = Matrix.Translation(V(1.05, RY + 6.7 - 6.2 * u, HH + 1.02 + .25 * (1 - u)))
        vis(tray, sc == 'end' and t > P['tray'])
        if sp:
            E.set(t, P['coat'] - .02); u = t - P['coat']; E.moon.hide_render = True; [setattr(o, 'hide_render', True) for o in list(E.moon.children) + [o for o, _ in E.ring.r]]; E.wave.default_value = -1; ed = cl(u / 1.15) ** 1.5 * 3.6; g_ = np.clip((ed - ang) / .22, 0, 1); pp = 1 + .25 * np.sin(np.pi * g_); size = np.where(hidec, 0, .46 * g_ * pp); rad = 2.7 * 1.01 + .05 * coat.R[:, 3] + .5 * (1 - g_); coat.set(np.array(FAR, np.float32) + dirs * rad[:, None] * np.array([1, 1, 1], np.float32), size=np.maximum(size, 1e-4), frame=FR)
            for e in E.eyes: e.set(*track((P['coat'], (0, 0)), (P['coat'] + .2, (-.35, .2), 'over'), (P['coat'] + .6, (.4, -.45)), (P['hat'] - .15, (.0, -.45)), (P['hat'] + .1, (0, .5), 'over'))(t), 0 if u < .02 else 1.1 * (1 - blink(u + .2, 1.3, 3)), 0, 0, 1.1 - .45 * cl(u * 6))
            gs = .5 + .5 * math.cos(cl(u / 1.2) * 3); E.gob.scale = (.2 + .12 * gs, .5, .16 + .24 * gs); v = cl((t - P['hat'] + .3) / .3); hatp.hide_render = v <= 0; hatp.location = V(.25, -.5, 2.5 + 5 * (1 - v ** 2)); sq = math.exp(-max(0, t - P['hat']) * 9) * math.cos((t - P['hat']) * 34) * (t > P['hat']); hatp.scale = (1.05 * (1 + .2 * sq), 1.05, 1.05 * (1 - .3 * sq)); hatp.rotation_euler = (.12, .1, .3 * (1 - v)); [setattr(b, 'scale', (z,) * 3) for b, z in zip(but, [track((P['coat'] + 1.05 + .08 * i, .001), (P['coat'] + 1.15 + .08 * i, 1, 'over'))(t) for i in range(3)])]
        # light
        gl = track((P['open'] + .1, 0), (P['open'] + .5, .35), (P['wake'], .35), (P['course'], 1), (P['burst'], 1), (P['burst'] + .2, 1.7), (P['wave'], 1.6))(t); wv_ = cl((t - P['wave'] - .1) / .9) if sc == 'wave' else 0; sky(hexc('#ffab7d'), hexc('#5661c4'), 1.0 if not sp else 0, hexc('#b9b4ff') if not sp else (0, 0, 0), (.42 if not late_ else .5) * (1 - .4 * wv_) * (not sp)); sun.energy = 0 if sp else 2.0 * (1 - .8 * wv_) if not late_ else 1.7
        cam_l.data.energy = 0 if sp else 2600 if late_ else 5200 * (1 - .6 * wv_); rim.data.energy = 0 if sp else 1800; ins.data.energy = 0; out.data.energy = 0; face.data.energy = 0
        if sc in ('gate', 'course', 'burst'): ins.data.energy = 900 * gl; ins.location = (0, -2.2, 12); aimat(ins, (0, DY, 9.4)); out.data.energy = 700 * gl * (sc != 'course')
        if sc in ('hello', 'please', 'wave'): face.location = (2.6, RY + 4.6, 3.6); aimat(face, (0, RY, 1.5)); face.data.energy = 170 * (1 - .5 * wv_)
        if sc == 'bell': face.location = BELL + V(1.6, -3.0, 1.6); aimat(face, BELL + V(-.4, 0, 0)); face.data.energy = 150
        if sc in ('hand', 'end'): face.location = (-2.8, RY - 5.5, HH + 3.4); aimat(face, (0, RY, HH + .6)); face.data.energy = 90
        if sc == 'hand': face.location = (3.0, RY + 4.5, HH + 3.6); aimat(face, (0, RY, HH + .4))
        if sc == 'end': ins.location = (0, RY - 1.5, HH + 6.5); aimat(ins, (0, -3, HH + 4.6)); ins.data.energy = 420
        sh.set(t - P['burst'], (0, DY - 2, 5), 14, .5); puff.set(t - P['pop'], (0, RY - .15, HH), (0, 0, .2), .13, .7); cam.set(t)
    tray = group('tray', [box((1.5, .16, .75), (0, -1.6, .0), mat('#ffeed2', .45), .07), box((1.35, 3.2, .08), (0, 0, -.2), mat('#7e2440', .6), .02), ball(.1, (0, -1.75, 0), mat('#e9b23c', .25, .75))]); return s, pose
def _e(u): u = cl(u); return u * u * (3 - 2 * u)
def aimat(o, at): o.rotation_euler = (V(at) - V(o.location)).to_track_quat('-Z', 'Y').to_euler()
_al = {}
def all_(e):
    if e.name not in _al: _al[e.name] = [x for x in [e, *e.children_recursive] if x.type != 'EMPTY']
    return _al[e.name]
def vis(e, on): [setattr(o, 'hide_render', not on) for o in all_(e)]
