# Ladies and gentlemen: our website! Behind the curtain is a curtain. Behind that one too: under the sea, in the lava, in space. Behind the last one somebody is in the bath. "You're... early."
# NEW WOW MOMENT, free for the others: Curtain (velvet that opens, its letters fold with it) and the ride through many of them (run, tunnel).
from racprops import *; from cast import sloth, snail, mole
from goosestudio import cone, torus
SEA, LAVA, FAR, TUN, BATH = V(120, 0, 0), V(220, 0, 0), V(320, 0, 0), V(420, 0, 0), V(520, 0, 0)
def plan(F):
    P = {k: F.a(k) for k in ('show', 'crowd', 'our', 'site', 'again', 'run', 'sea', 'lava', 'space', 'tunnel', 'stop', 'pull', 'early', 'end')}; P['o1'] = P['site'] + .5; P['tug'] = P['pull'] + .2; P['close'] = P['end'] + .1; P['press'] = P['end'] + .95; P['over'] = F.b('end'); return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {}], [0, 'choirbig', {'gain': .4, 'to': 2.2, 'out': .1}], [.02, 'cash', {'gain': .4}], [.0, 'shock', {'gain': .5}]]
    o += [[p['crowd'], 'punch', {'gain': .4}], [p['crowd'] + .25, 'squeak', {'pitch': .7, 'gain': .3}], [p['crowd'] + .6, 'heart', {'gain': .5}], [p['our'], 'drums', {'dur': p['o1'] - p['our'], 'gain': .5}], [p['our'], 'riser', {'dur': p['o1'] - p['our'], 'gain': .5}], [p['our'], 'boom', {'gain': .6}]]
    o += [[p['o1'], 'cloth', {'gain': 1.3}], [p['o1'], 'nuke', {'gain': .55}], [p['o1'], 'choir', {'dur': .6, 'gain': .45}], [p['o1'] + .05, 'levelup', {'gain': .4}], [p['again'], 'thud', {'gain': .9}], [p['again'] + .32, 'cricket', {'gain': .9}]]
    o += [[p['run'], 'swish', {'gain': .8}], [p['run'] + .02, 'jet', {'from': .1, 'to': 1.7, 'gain': .4, 'out': .1}]] + [[p['run'] + q, 'cloth', {'gain': 1.2, 'pitch': 1 + .15 * i}] for i, q in enumerate((.12, .62, 1.12))] + [[p['run'] + q, 'punch', {'gain': .7, 'pitch': 1 + .12 * i}] for i, q in enumerate((.16, .66, 1.16))]
    o += [[p['sea'], 'boom', {'gain': .8}], [p['sea'], 'gulp', {'gain': .9}], [p['sea'] + .15, 'gulp', {'pitch': 1.4, 'gain': .8}], [p['sea'] + .28, 'cloth', {'gain': 1}], [p['sea'] + .3, 'plop', {'gain': .7}], [p['lava'], 'boom', {'gain': 1, 'pitch': .8}], [p['lava'], 'rumble', {'dur': .6, 'gain': .9}], [p['lava'] + .05, 'chew', {'gain': .5}], [p['lava'] + .28, 'cloth', {'gain': 1.1}], [p['space'], 'boom', {'gain': .8, 'pitch': 1.1}], [p['space'], 'space', {'dur': .8, 'gain': .7}], [p['space'] + .34, 'cloth', {'gain': 1.1}]]
    n = 19; T_ = p['stop'] - p['tunnel']; o += [[p['tunnel'], 'sonic', {'gain': .8}], [p['tunnel'], 'riser', {'dur': T_, 'gain': .8}], [p['tunnel'], 'drums', {'dur': T_, 'gain': .4}]] + [[p['tunnel'] + T_ * (i / n) ** .8, 'swish', {'pitch': .7 + .05 * i, 'gain': .75}] for i in range(n)]
    o += [[p['stop'] + .54, 'plop', {'pitch': 1.5, 'gain': .9}], [p['tug'], 'squeak', {'pitch': 1.1, 'gain': .8}], [p['tug'] + .17, 'squeak', {'pitch': 1.25, 'gain': .8}], [p['tug'] + .33, 'squeak', {'pitch': 1.4, 'gain': .8}], [p['tug'] + .02, 'zip', {'dur': .45, 'pitch': .6, 'gain': .5}], [p['tug'] + .5, 'punch', {'gain': .5}]]
    o += [[p['early'] + 1.95, 'squeak', {'pitch': .6, 'gain': .7}], [p['early'] + 2.05, 'squeak', {'pitch': .75, 'gain': .6}]] + [[p['close'] + .1 + .16 * i, 'squeak', {'pitch': 1.5 - .06 * i, 'gain': .35}] for i in range(5)] + [[p['press'], 'logo_fivedaysite', {'gain': .95}], [p['press'], 'cloth', {'gain': .9}], [p['press'] + .1, 'levelup', {'gain': .55}], [p['press'], 'punch', {'gain': .7}], [p['over'] - .75, 'riser', {'dur': .75, 'gain': .6}], [p['over'] - .8, 'rumble', {'dur': .8, 'gain': .4}]]
    return o
def kids(e): return [o for o in e.children_recursive if o.type != 'EMPTY']
def vis(objs, on): [setattr(o, 'hide_render', not on) for o in objs]
_ch = {}
def glyphs(text, size, m, depth=.05):  # every letter on its own, so that it can fold with the cloth: [(object, x of its middle)]
    o, x = [], 0
    for c in text:
        if c == ' ': x += size * .3; continue
        if c not in _ch: q = words(c, 1, (0, 0, 0), m); bpy.context.view_layer.update(); _ch[c] = q.dimensions.x; bpy.data.objects.remove(q)
        w = _ch[c] * size; o.append((words(c, size, (0, 0, 0), m, depth=depth), x + w / 2)); x += w + size * .07
    x -= size * .07; return [(q, a - x / 2) for q, a in o]
class Curtain:  # at: the middle of its lower edge. one=True: a single piece that opens to the left (a shower)
    def __init__(s, at, w, h, col, text=(), size=1., hem='#ffc83a', tcol='#ffe08a', one=False, folds=None, frame=True, glow_=.5, mid=.56):
        s.at, s.w, s.h, s.one = V(at), w, h, one; nx = 161; Z = [0, .045, .05, .3, .6, .85, 1]; nz = len(Z); s.k = (folds or w * 1.5) * math.pi; s.u = np.linspace(-1, 1, nx).astype(np.float32); s.Z = np.array(Z, np.float32); me = bpy.data.meshes.new('curtain'); vs = [(0, 0, 0)] * (nx * nz); fs = []; mi = []
        for j in range(nz - 1):
            for i in range(nx - 1):
                if not one and i == nx // 2: continue
                a = j * nx + i; fs.append((a, a + 1, a + nx + 1, a + nx)); mi.append(1 if j == 0 else 0)
        me.from_pydata(vs, [], fs); s.m = own(col, .75); me.materials.append(s.m); me.materials.append(mat(hem, .4, .2)); me.polygons.foreach_set('material_index', mi); me.polygons.foreach_set('use_smooth', [True] * len(fs)); s.o = bpy.data.objects.new('curtain', me); bpy.context.collection.objects.link(s.o); s.all = [s.o]; s.L = []; M = mat(tcol, .35, .1, glow_)
        for i, line in enumerate(text): z = h * mid + (len(text) / 2 - .5 - i) * size * 1.12; s.L += [(q, x, z) for q, x in glyphs(line, size, M)]
        s.all += [q for q, _, _ in s.L]; s.pin = []  # things that hang on the cloth: (object, x, z)
        G = mat('#e8b23a', .25, .7)
        if frame: r = tube(.055 * w ** .5, w * 1.08, (0, 0, 0), G, (0, math.pi / 2, 0), .02); r.location = s.at + V(0, 0, h); s.all += [r] + [ball(.12 * w ** .5, s.at + V(d * w * .54, 0, h), G) for d in (-1, 1)]
    def x(s, x, o):  # where a point of the cloth is when it is open o
        k = 1 - .86 * o; return -s.w / 2 + (x + s.w / 2) * k if s.one else (1 if x > 0 else -1) * (s.w / 2 - (s.w / 2 - abs(x)) * k)
    def set(s, t, o=0., on=True, wind=1., blow=0.):
        vis(s.all, on)
        if not on: return
        w = s.w; X = s.u * w / 2; nx = len(X); P = np.zeros((len(s.Z), nx, 3), np.float32); A0 = .09 * w ** .5
        for j, z in enumerate(s.Z):
            ok = max(0., min(1., o * 1.12 - .1 * (1 - z) * (1 - o))); k = 1 - .86 * ok; x = -w / 2 + (X + w / 2) * k if s.one else np.where(X > 0, 1, -1) * (w / 2 - (w / 2 - np.abs(X)) * k)
            if not s.one: x[nx // 2] = x[nx // 2 + 1] if False else x[nx // 2]
            A = A0 * (1 + 1.6 * ok) * (1.15 - .35 * z); P[j, :, 0] = x; P[j, :, 1] = A * np.sin(X / w * 2 * s.k + .25 * math.sin(t * 1.3)) + (1 - z) * .1 * wind * np.sin(t * 2.1 + X * .8) - blow * (1 - z ** 2) * (1 - (X / (w / 2)) ** 2); P[j, :, 2] = z * s.h
        P += np.array(s.at, np.float32); s.o.data.vertices.foreach_set('co', P.ravel()); s.o.data.update()
        for q, x, z in s.L: q.location = s.at + V(s.x(x, o), -A0 * (1.3 + 1.6 * o) - .05 - blow * (1 - (z / s.h) ** 2) * (1 - (x / (w / 2)) ** 2), z); q.scale = (1 - .8 * o, 1, 1)
        for q, x, z, dy in s.pin: q.location = s.at + V(s.x(x, o), dy, z)
def hatcone(col, r=.09, h=.22): bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=r, depth=h, location=(0, 0, h / 2)); c = bpy.context.object; c.data.materials.append(mat(col, .4)); [setattr(p, 'use_smooth', True) for p in c.data.polygons]; b = ball(r * .38, (0, 0, h), mat('#fff6e6', .7)); e = group('phat', [c, b]); return e
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=(0, 0, 0)); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 10; sky = sky_(s); seq = ('show', 'crowd', 'our', 'site', 'again', 'run', 'sea', 'lava', 'space', 'tunnel', 'stop', 'pull', 'early', 'end'); U = lambda f: (lambda n0: (f(), [o for o in set(bpy.data.objects) - n0 if o.type != 'EMPTY'])[1])(set(bpy.data.objects))
    GO = mat('#e8b23a', .28, .65)
    # the theatre
    def theatre():
        box((60, 26, .4), (0, 12.5, -.2), mat('#8a4a2a', .4), 0); box((60, .5, 1.6), (0, -.7, -.8), mat('#5d1420', .6), .05); box((60, .3, .16), (0, -.98, 0), GO, .04); box((90, 60, .2), (0, -28, -1.75), mat('#3a1024', .9), 0)
        for i in range(11): ball(.17, ((i - 5) * 1.25, -1.05, .2), mat('#fff0b0', .2, 0, 5)); tube(.2, .14, ((i - 5) * 1.25, -1.05, .05), GO, bevel=.03)
        for d in (-1, 1): tube(.62, 19, (7.6 * d, -.6, 8.5), GO, bevel=.1); tube(.95, .6, (7.6 * d, -.6, .1), GO, bevel=.1); [torus(.66, .12, (7.6 * d, -.6, z), mat('#c98d1e', .3, .6)) for z in (2, 5.5, 9, 12.5)]
        V_ = mat('#c01a36', .7)
        for i in range(-3, 4): q = ball(1, (i * 2.35, -.75, 15.6), V_); q.scale = (1.35, .5, 1.7 + .3 * (i % 2)); g = ball(.16, (i * 2.35 + 1.17, -1.15, 14.9), GO)
        box((17, 1.2, 1.4), (0, -.6, 16.6), GO, .2)
    TH = U(theatre); ST = [Curtain((0, 0, 0), 14.2, 15.4, '#c8102e', ('COMING', 'SOON'), 2.5, glow_=.9, mid=.41), Curtain((0, 7, 0), 14.2, 15.4, '#2350d8', ('COMING', 'SOONER'), 2.35, tcol='#ffffff', glow_=.6, mid=.48), Curtain((0, 14, 0), 14.2, 15.4, '#128a50', ('VERY', 'SOON'), 2.6, tcol='#ffe23a', glow_=.7), Curtain((0, 21, 0), 14.2, 15.4, '#b8480c', ('ANY', 'SECOND', 'NOW'), 2.2, tcol='#fff3c0', glow_=.7), Curtain((0, 28, 0), 14.2, 15.4, '#08857c', ('SOON', '(WET)'), 2.9, tcol='#ffffff', glow_=.6)]
    bm, bto = shine('#fff0c0', 1.3, .955); beams = [cone(.25, 2.6, 20, (0, 0, 0), bm) for _ in range(3)]; [setattr(o, 'visible_shadow', False) for o in beams]
    # the public. They have been here for a while
    SN = [snail.Snail(*c) for c in (('#e2533a', '#ffe3c0', '#b9c65a'), ('#2f7fe0', '#e6f2ff', '#a9cc6a'), ('#8a4fd0', '#f3e2ff', '#c6c45a'), ('#f0a020', '#fff3d0', '#b0c860'), ('#1fa37a', '#e0fff2', '#c2cc66'))]; BE = mat('#ffffff', .85); SC = 3.3
    for i, q in enumerate(SN):
        q.SEED = 8 + 3 * i; l = (.3, .24, .34, .2, .3)[i]; b = blob('beard', [('b', (0, -.075, -.045), (.095, .035, .04))] + sum(([('s', (.036 * m, -.095 - .012 * (2 - abs(m)), -.05), (.05 * m, -.12 - l * .28, -.15), .026, .03), ('s', (.05 * m, -.12 - l * .28, -.15), (.052 * m + .02 * math.sin(m * 2 + i), -.12 - l * (.75 - .1 * abs(m)), -.215), .03, .022), ('s', (.052 * m + .02 * math.sin(m * 2 + i), -.12 - l * (.75 - .1 * abs(m)), -.215), (.075 * m + .03 * math.sin(m + i * 2), -.12 - l * (1.1 - .16 * abs(m)), -.2), .022, .005)] for m in (-2, -1, 0, 1, 2)), []) + [('s', (.015 * d, -.1, -.008), (.11 * d, -.085, -.02), .03, .018) for d in (-1, 1)] + [('s', (.11 * d, -.085, -.02), (.165 * d, -.07, .02), .018, .005) for d in (-1, 1)], BE, .007, 2); hang(b, q.neck); h = hatcone(('#ffe23a', '#ff5fa2', '#4dd8ff', '#ff7a3a', '#c6ff4a')[i], .07, .19); h.parent = q.shell; h.location = (0, .0, .2); h.rotation_euler = (-.1, .16 * (-1) ** i, 0)
    PLC = [(-1.55, -9.3), (.05, -10.0), (1.6, -9.2), (3.1, -8.2), (-3.0, -8.2)]; crowd = [o for q in SN for o in kids(q.body)]; web = Web(6); wo = web.t + web.g
    flag = [box((.03, .03, 1.7), (0, 0, .85), mat('#caa06a', .6), .01), box((1.05, .04, .62), (.54, 0, 1.4), mat('#ffffff', .6), .02), words('YAY', .34, (.54, -.03, 1.4), mat('#e2336a', .5), depth=.004)]; fl = group('flag', flag); cake = [tube(.42, .3, (0, 0, .15), mat('#ffb3cf', .5), bevel=.06), tube(.3, .22, (0, 0, .4), mat('#fff6e6', .5), bevel=.05), heap('dust', (.3, .3, .08), '#b9b3a8', 4)]; cake[2].location = (0, 0, .54); ck = group('cake', cake); ck.location = (.55, -9.9, -1.65)
    # under the sea
    def sea():
        box((60, 60, .3), SEA + V(0, 10, -.15), mat('#e8cf8a', .95), 0); [setattr(ball(1, SEA + V(x, y, -.3), mat('#3a7f86', .9)), 'scale', (r, r, r * .8)) for x, y, r in ((-5, 4, 2.2), (5.6, 6, 3), (-3.6, -2, .8), (3.9, -1, .9))]
    SE = U(sea); weeds = [hose('weed', mat(('#2fae66', '#d8457a', '#7bd03a')[i % 3], .5), 14) for i in range(14)]; WP = [((-1) ** i * (2.6 + 2.6 * rnd(i)), -3 + 7 * rnd(i + 5), 2 + 3 * rnd(i + 9)) for i in range(14)]
    def fish(col, col2):
        e = empty('fish'); [hang(o, e) for o in (blob('fb', [('b', (0, 0, 0), (.42, .85, .6)), ('b', (0, .6, 0), (.25, .5, .35))], mat(col, .35), .05, 6), blob('ft', [('b', (0, 1.25, .28), (.06, .3, .34), (.5, 0, 0)), ('b', (0, 1.25, -.28), (.06, .3, .34), (-.5, 0, 0)), ('b', (0, .1, .62), (.05, .42, .2))], mat(col2, .4), .035, 4))]; e['x'] = 0; ey = [Eye(e, (.33 * d, -.42, .16), .2, col, size=.62, turn=.75 * d) for d in (-1, 1)]; m = hose('fm', mat('#5a1f2a', .5), 8, e); lay(m, [(.16 * a, -.84 + .1 * a * a, -.16 + .05 * a * a) for a in (-1, -.5, 0, .5, 1)], (.035,)); h = hatcone('#ffe23a', .2, .5); h.parent = e; h.location = (0, -.15, .55); return e, ey
    FI = [fish('#ff8a2a', '#ffd23a'), fish('#ff4f8a', '#ffc2da')]; fo = [o for e, _ in FI for o in kids(e)]; bub = Flakes(34, 'snow', ['#d8f8ff'], tuple(SEA + V(0, -3, 0)), (SEA.x, -3, 9, 7, 5, 1), 2.2, 6, .09); CS = Curtain(SEA + V(0, 1, 0), 6.4, 8.2, '#08857c', ('SOON', '(WET)'), 1.35, tcol='#ffffff', glow_=.6)
    # in the lava
    LM = bpy.data.materials.new('lava'); LM.use_nodes = True; N_, L_ = LM.node_tree.nodes, LM.node_tree.links; e_ = N_.new('ShaderNodeEmission'); n_ = N_.new('ShaderNodeTexNoise'); n_.inputs['Scale'].default_value = .55; n_.inputs['Detail'].default_value = 4; g_ = N_.new('ShaderNodeTexCoord'); r_ = N_.new('ShaderNodeValToRGB'); el = r_.color_ramp.elements; el[0].position = .42; el[0].color = (*hexc('#7a1200'), 1); el[1].position = .62; el[1].color = (*hexc('#ffb52a'), 1); q = el.new(.5); q.color = (*hexc('#ff4a08'), 1); L_.new(g_.outputs['Object'], n_.inputs['Vector']); L_.new(n_.outputs[0], r_.inputs[0]); L_.new(r_.outputs[0], e_.inputs[0]); e_.inputs[1].default_value = 2.2; L_.new(e_.outputs[0], N_['Material Output'].inputs[0])
    def lava():
        o = box((70, 70, .2), LAVA + V(0, 10, -.3), LM, 0); K = mat('#3a2230', .9); c = ball(1, LAVA + V(-1.05, -2.3, .7), K); c.scale = (1.0, .9, 1.1); box((7.5, 9, .5), LAVA + V(0, 0, -.1), K, .2)
        for i in range(16): d = (-1) ** i; c = ball(1, LAVA + V(d * (5 + 5 * rnd(i)), 1 + 14 * rnd(i + 3), 0), K); c.scale = (1.1 + rnd(i), 1.1, 2.5 + 6 * rnd(i + 7))
        for i in range(14): c = ball(1, LAVA + V((rnd(i) - .5) * 16, 3 + 9 * rnd(i + 3), 14), K); c.scale = (.9, .9, 2.5 + 3 * rnd(i + 5))
    LA = U(lava); MO = mole.make(); mo = MO.allof(); mh = hatcone('#ff5fa2', .2, .5); mh.parent = MO.hat; mh.location = (0, 0, .42); mo += kids(mh); CL = Curtain(LAVA + V(0, 1.2, .1), 6.4, 8.2, '#d92f00', ('SOON', '(HOT)'), 1.35, tcol='#fff3c0', glow_=1.); emb = Flakes(40, 'snow', ['#ffb52a'], tuple(LAVA + V(0, -1, 0)), (LAVA.x, 0, 9, 9, 7, 1), 1.6, 9, .045)
    # in space
    E = Planet(FAR + V(0, 11, 2.6)); eh = hatcone('#ff5fa2', .95, 2.1); eh.location = FAR + V(.5, 10.6, 5.1); eh.rotation_euler = (.15, .28, 0); CQ = Curtain(FAR + V(-.1, 0, -4.4), 4.9, 6.2, '#2b2f8f', ('SOON', '(ISH)'), 1.05, tcol='#ffffff', glow_=1.)
    # through every one you already see the next
    NX = [Curtain(SEA + V(0, 7.5, 0), 7.4, 9, '#d92f00', ('SOON', '(HOT)'), 1.45, tcol='#fff3c0', glow_=1.), Curtain(LAVA + V(0, 7.5, .1), 7.4, 9, '#3d46c8', ('SOON', '(ISH)'), 1.45, tcol='#ffffff', glow_=1.), Curtain(FAR + V(-.1, 6, -4.6), 5.6, 6.8, '#e2102e', ('SOON',), 1.5, tcol='#ffffff', glow_=1.)]
    # a hundred of them
    TC = ['#c8102e', '#c22a5c', '#a53aa0', '#7a45c8', '#4a50d0', '#2a66c0', '#0f7a94', '#0f7f6a']; TN = [Curtain(TUN + V(0, 5 * i, -5), 9, 11, TC[i % 8], ('SOON',), 2.3 if i % 2 else 2.0, tcol=('#ffffff', '#ffe23a')[i % 2], glow_=.8, folds=11) for i in range(9)]
    # the bathroom
    def bath():
        B = BATH; T1, T2 = mat('#8fd8d2', .3), mat('#3fa9a6', .3); box((20, .2, 14), B + V(0, 2.32, 5), mat('#ffffff', .6), 0)
        q = None
        for i in range(-6, 7):
            for j in range(12):
                if q is None: q = box((.86, .14, .86), B + V(i * .93, 2.22, .5 + j * .93), None, .04); q.data.materials.append(T1); q2 = q.copy(); q2.data = q.data.copy(); q2.data.materials.clear(); q2.data.materials.append(T2)
                o = twin(q if (i + j) % 2 else q2); o.location = B + V(i * .93, 2.22, .5 + j * .93)
        box((20, 14, .2), B + V(0, -3, -.1), mat('#f2dfc0', .5), 0); [box((.9, .9, .03), B + V(i * 1.0 + (j % 2) * .5, -5.2 + j * 1.0, .0), mat('#e5b98a', .5), .02) for i in range(-4, 5) for j in range(0, 0)]
        W_ = mat('#ffffff', .12); b = box((4.1, 1.7, 1.05), B + V(0, .7, .82), W_, .42); r = blob('rim', [('s', (x0, y0, 0), (x1, y1, 0), .13, .13) for x0, y0, x1, y1 in ((-1.9, -.12, 1.9, -.12), (-1.9, 1.5, 1.9, 1.5), (-1.95, -.05, -1.95, 1.45), (1.95, -.05, 1.95, 1.45))], W_, .05, 3); r.location = B + V(0, 0, 1.36)
        for d in (-1, 1): ball(.2, B + V(1.5 * d, 0, .2), GO); tube(.1, .3, B + V(1.5 * d, 0, .35), GO, bevel=.03)
        t = hose('tap', GO, 14); lay(t, [B + V(1.6, 1.6, 1.4), B + V(1.6, 1.6, 2.3), B + V(1.5, 1.35, 2.5), B + V(1.3, 1.0, 2.35), B + V(1.3, .95, 2.2)], (.09,)); r2 = torus(.5, .03, B + V(-1.9, 2.05, 3.2), GO, (math.pi / 2, 0, 0)); tw = box((.8, .1, 1.1), B + V(-1.9, 2.02, 2.35), mat('#ff7f6a', .9), .04)
        mt = tube(1.25, .08, B + V(-.2, -1.6, .05), mat('#ff9f5a', .95), bevel=.03); mt.scale = (1.4, .75, 1)
    BA = U(bath); fm = mat('#ffffff', .55); fbs = [ball(.13 + .15 * rnd(i + 3), BATH + V((rnd(i) - .5) * 3.5, .15 + 1.1 * rnd(i + 5), 1.44 + .1 * rnd(i + 8)), fm) for i in range(90)]; BA += fbs
    S = sloth.make(); so = [x for q in [S.body, S.head] + S.paws for x in q.children_recursive if x.type != 'EMPTY'] + S.arms; sl = S.legs + [x for f in S.feet for x in f.children_recursive]; fb = blob('foambeard', [('b', ((rnd(i) - .5) * .62, -.46 - .1 * rnd(i + 2), -.535 - .1 * rnd(i + 6)), (.1 + .05 * rnd(i + 4),) * 3) for i in range(12)], fm, .025, 4); hang(fb, S.head); so.append(fb)
    def duck(k=1.):
        Y = mat('#ffd21f', .3); e = empty('duck'); [hang(o, e) for o in (blob('db', [('b', (0, 0, .12), (.15, .2, .12)), ('b', (0, .17, .19), (.06, .08, .05)), ('b', (0, -.1, .31), (.105, .105, .1))], Y, .016, 4), blob('bill', [('b', (0, -.22, .29), (.055, .06, .022))], mat('#ff7a1a', .3), .01, 3), ball(.017, (.05, -.19, .34), mat('#141014', .1)), ball(.017, (-.05, -.19, .34), mat('#141014', .1)))]; e.scale = (k,) * 3; return e
    dk = duck(1.25); dk.parent = S.bob; dk.location = (0, 0, .04); so += kids(dk); d2 = duck(1.6); d2o = kids(d2)
    # the last curtain: ducks on it, and rings
    CB = Curtain(BATH + V(0, -.75, .55), 4.9, 5.3, '#fff3da', (), hem='#ff6fa5', one=True, folds=8); BA += CB.all[1:]; dw = []
    td = duck(.95); tdk = kids(td)
    for i in range(20):
        e = empty('pd'); [hang(twin(o), e) for o in tdk]; e.scale = (.95, .35, .95); e.rotation_euler = (0, .12 * (-1) ** i, 1.1 if (i // 4) % 2 else -1.1); x = -2.0 + 1.3 * (i % 4) + .6 * ((i // 4) % 2) - .2; z = .55 + .95 * (i // 4); CB.pin.append((e, x, z, -.42)); dw += kids(e)
    vis(tdk, False); td.location = (0, 0, -90); ring = [torus(.1, .02, (0, 0, 0), GO, (0, math.pi / 2, 0)) for _ in range(11)]; [CB.pin.append((o, -2.4 + .48 * i, 5.36, 0)) for i, o in enumerate(ring)]; dw += ring
    sg = [box((1.7, .06, .8), (0, 0, 0), mat('#ffffff', .6), .03), words('COMING', .27, (0, -.04, .16), mat('#c8102e', .5), depth=.004), words('SOON', .3, (0, -.04, -.16), mat('#c8102e', .5), depth=.004)]; sge = group('sign', sg)
    # the little theatre of the snail
    TB = BATH + V(-.34, -3.1, 0); n0 = set(bpy.data.objects); tube(.95, .1, TB + V(0, 0, .95), mat('#e9a25a', .5), bevel=.03).scale = (1.35, .8, 1); tube(.12, .95, TB + V(0, 0, .47), mat('#b9713c', .5), bevel=.02); tube(.5, .08, TB + V(0, 0, .04), mat('#b9713c', .5), bevel=.02); box((1.62, .7, .12), TB + V(0, 0, 1.06), GO, .03); [tube(.07, 1.3, TB + V(.74 * d, -.2, 1.72), GO, bevel=.02) for d in (-1, 1)]; box((1.72, .3, .2), TB + V(0, -.2, 2.42), mat('#c8102e', .5), .05); box((1.5, .05, 1.3), TB + V(0, .25, 1.75), mat('#3aa8e0', .6), 0)
    lamps = [ball(.045, TB + V(-.72 + .18 * i, -.38, 2.42), mat('#fff0b0', .2, 0, 4)) for i in range(9)]; site = [box((1.06, .06, .92), (0, 0, 0), mat('#fffaf0', .5), .03), box((1.0, .02, .12), (0, -.04, .37), mat('#2f8fe8', .4), .005), words('WELCOME', .165, (0, -.045, .16), mat('#1c1d26', .5), depth=.004), box((.7, .03, .26), (0, -.04, -.18), mat('#12a146', .4, 0, .3), .05), words('OPEN', .17, (0, -.062, -.18), mat('#ffffff', .5, 0, .5), depth=.004)]; se = group('site', site); [setattr(ball(.022, (0, 0, 0), mat(c, .3)), 'parent', None) for c in ()]
    TT = [o for o in set(bpy.data.objects) - n0 if o.type != 'EMPTY']; CT = Curtain(TB + V(0, -.16, 1.12), 1.42, 1.22, '#c8102e', (), hem='#ffc83a', folds=5, frame=False); conf = Rubble(54, TB + V(0, -.3, 2.2), (1.4, .1), ('#ffe23a', '#ffffff', '#57e389', '#ff7ab8', '#3aa8ff'), 11, 1.9, 0, .2, 4.6); conf.b.v = conf.b.v[7:] + conf.b.v[:7]; bell = [tube(.13, .05, (0, 0, 0), mat('#2a2f3d', .4), bevel=.01), ball(.09, (0, 0, .05), mat('#e8331f', .25))]; be = group('bell', bell); be.location = TB + V(-.88, -.28, 1.03); TT += CT.all + bell
    puff = Puff(12, '#ffffff'); sweat = Flakes(0, 'snow', ['#ffffff'], (0, 0, 0), (0, 0, 0, 0, 0, 0), 1)
    SB = Flakes(9, 'snow', ['#f2fdff'], tuple(BATH + V(-.3, -1.3, 2.6)), (BATH.x + .4, -1.5, 6.4, 3.0, .3, .8), 2.6, 5, .085)
    # lamps: one set of four, moved to where we are
    k1, k2, k3, k4 = light((0, 0, 0), (0, 1, 0), 400, 4, '#ffffff'), light((0, 0, 0), (0, 1, 0), 400, 4, '#ffffff'), light((0, 0, 0), (0, 1, 0), 400, 4, '#ffffff'), light((0, 0, 0), (0, 1, 0), 0, 4, '#ffffff')
    def lamp(o, at, look, e, size, h): o.location = at; o.rotation_euler = (V(look) - V(at)).to_track_quat('-Z', 'Y').to_euler(); o.data.energy = e; o.data.size = size; o.data.color = hexc(h)
    # the cameras
    ry = track((P['run'], -9.5), (P['run'] + 1.7, 18.6, 'lin')); OP = [P['run'] + .06, P['run'] + .56, P['run'] + 1.06, 1e9]; opn = lambda t, at, d=.58: track((at, 0), (at + d, 1, 'io'))(t); T_ = P['stop'] - P['tunnel']; far_ = lambda t: 5 * 19 * cl((t - P['tunnel']) / T_) ** 1.15
    def show(t): u = cl(t / 1.2); return dict(at=V(.35, -14.9, -.25).lerp(V(.1, -14.2, -.2), u), look=V(.0, 0, 3.7 ), lens=22, roll=.04 - .04 * u)
    def crowd_(t): u = (t - P['crowd']) / 1.1; return dict(at=V(-1.35, -13.9, -.3).lerp(V(1.35, -13.5, -.25), u), look=V(-1.45, -8.6, -.82).lerp(V(1.45, -8.6, -.78), u), lens=31, roll=-.05 + .08 * u)
    def our(t): u = (t - P['our']) / .95; return dict(at=V(-1.5, -10.6, -.9).lerp(V(-.4, -8.8, -.2), u), look=V(0, 0, 7.2), lens=21, roll=.12 - .12 * u)
    def site_(t): u = (t - P['site']) / 1.15; return dict(at=V(0, -15.5, 4.4).lerp(V(0, -13.0, 5.4), u * u), look=V(0, 0, 7.0), lens=27)
    def again(t): u = (t - P['again']) / .8; return dict(at=V(0, -11.0, 6.4).lerp(V(0, -9.5, 6.6), u), look=V(0, 7, 7.6), lens=27)
    def push(C, a_, y0, y1, long, z=.55, lens=27, roll=0): return lambda t: (lambda u: dict(at=C.at + V(.25 * (1 - u), y0 + (y1 - y0) * u ** 1.5, C.h * z), look=C.at + V(0, 6, C.h * (z + .04)), lens=lens, roll=roll * (1 - u)))((t - a_) / long)
    def tun(t): return dict(at=TUN + V(.15 * math.sin(t * 9), far_(t) % 5 - 5.2, .9), look=TUN + V(0, 14, 1.1), lens=25, roll=.5 * cl((t - P['tunnel']) / T_) ** 2)
    def stop(t): u = (t - P['stop']) / .9; return dict(at=BATH + V(.0, -7.4 + .5 * u, 3.1), look=BATH + V(0, 0, 3.0), lens=30)
    def pull(t): u = (t - P['pull']) / .8; return dict(at=BATH + V(.0, -6.9 + .15 * u, 3.1), look=BATH + V(0, 0, 2.95), lens=30)
    def early(t): u = (t - P['early']) / 2.3; return dict(at=BATH + V(.25, -4.35 + .55 * u, 2.75), look=BATH + V(.12, .4, 2.5), lens=31)
    def end(t): u = (t - P['end']) / 2.8; return dict(at=BATH + V(.5 - .3 * u, -9.0 + .5 * u, 2.6), look=BATH + V(-.1, -1, 2.7), lens=33)
    cam = Cam([(0, show), (P['crowd'], crowd_), (P['our'], our), (P['site'], site_), (P['again'], again), (P['run'], lambda t: dict(at=(.3 * math.sin(t * 4), ry(t), 6.7), look=(0, ry(t) + 9, 7.4), lens=26, roll=.07 * math.sin(t * 5))), (P['sea'], push(CS, P['sea'], -8, -1.5, F.b('sea') - P['sea'], roll=.1)), (P['lava'], push(CL, P['lava'], -8, -1.6, F.b('lava') - P['lava'], roll=-.12)), (P['space'], push(CQ, P['space'], -9.5, -1.6, F.b('space') - P['space'], roll=.12)), (P['tunnel'], tun), (P['stop'], stop), (P['pull'], pull), (P['early'], early), (P['end'], end)], [(0, 1.8, .4), (P['our'], .5, .3), (P['o1'], 1.6, .4), (P['again'], .5, .15), (P['sea'], .7, .3), (P['lava'], 1.2, .4), (P['space'], .7, .3), (P['tunnel'], 1.2, .9), (P['tug'] + .5, .25, .15), (P['press'], .6, .25)])
    def pose(t):
        k_ = [q for q in seq if P[q] <= t + 1e-6][-1]; th = k_ in seq[:6]; se_, la, sp, tu = (k_ == q for q in ('sea', 'lava', 'space', 'tunnel')); ba = k_ in ('stop', 'pull', 'early', 'end'); en = k_ == 'end'
        vis(TH, th); vis(crowd, k_ in ('show', 'crowd', 'site')); vis(flag, k_ in ('show', 'crowd', 'site')); vis(cake, False); vis(SE + fo + weeds, se_); vis(LA + mo, la); vis(BA, ba); vis(so + d2o + dw + sg, ba); vis(sl, False); vis(TT + site, en); vis(beams, k_ in ('show', 'our', 'site')); vis(wo, False)
        # curtains of the theatre
        o1 = opn(t, P['o1'], .5) if t >= P['o1'] else 0
        for i, c in enumerate(ST): c.set(t, [o1, *[opn(t, q) if t >= q else 0 for q in OP]][i], th and ({0: k_ != 'run', 1: t > P['o1'] - .1}.get(i, t > OP[i - 2] - .05)), blow=.25 * math.sin(cl((t - P['site']) / .5) * math.pi) if i == 0 else 0)
        CS.set(t, opn(t, P['sea'] + .2, .5), se_, 3); CL.set(t, opn(t, P['lava'] + .08, .62), la, 2); CQ.set(t, opn(t, P['space'] + .26, .5), sp, 2)
        for c, on in zip(NX, (se_, la, sp)): c.set(t, 0, on, 2)
        d0 = far_(t) if tu else 0; st = int(d0 // 5)
        for i, c in enumerate(TN):
            if not tu: c.set(t, 0, False); continue
            j = i  # the i-th curtain in front of us; its colour and its word belong to the number of the curtain
            gap = c.at.y - cam_y(t); c.set(t, cl((6.4 - gap) / 4.2) ** .8, True, 2)
            c.m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*hexc(TC[(st + i) % 8]), 1)
        # what we stand in
        if th: sky(hexc('#1a0512'), hexc('#12030d'), 1, hexc('#ffd9c0'), .22)
        elif se_: sky(hexc('#0b6a94'), hexc('#2aa6b8'), .8, hexc('#8fe8ff'), .45)
        elif la: sky(hexc('#6a1005'), hexc('#1c0408'), 1, hexc('#ff8a4a'), .35)
        elif sp or tu: sky((0, 0, .004), (0, 0, .006), 1, hexc('#8a9aff'), .3)
        else: sky(hexc('#dff5f2'), hexc('#ffffff'), 1, hexc('#e6f6ff'), .36)
        off = (0, -50, -50)
        if th:
            y = ry(t) if k_ == 'run' else 0; lamp(k1, (-5, -13 + y, 13), (0, 1 + y, 6), 2300, 4, '#ffe9c8'); lamp(k2, (6, -11 + y, 3), (0, y, 6), 700, 5, '#ffc9a0'); lamp(k3, (0, 4.2 + y, 15), (0, 7 + y, 5), 1500, 5, '#ffffff'); lamp(k4, (-3, -15.5, 2.5), (0, -8.5, -1), 420, 3, '#fff0dc')
        elif se_: lamp(k1, SEA + V(-3, -5, 12), SEA + V(0, 1, 3), 1300, 5, '#d8ffff'); lamp(k2, SEA + V(4, -8, 5), SEA + V(0, 0, 3), 500, 4, '#aef0ff'); lamp(k3, off, (0, 0, 0), 0, 1, '#ffffff'); k4.data.energy = 0
        elif la: lamp(k1, LAVA + V(-4, -6, 9), LAVA + V(0, 1, 4), 430, 5, '#ffd2a0'); lamp(k2, LAVA + V(0, -4, .4), LAVA + V(0, 1, 5), 260, 5, '#ff5a1a'); lamp(k3, LAVA + V(0, 2.4, 10), LAVA + V(0, 7.5, 4), 900, 4, '#cfd8ff'); k4.data.energy = 0
        elif sp: lamp(k1, FAR + V(-5, -8, 5), FAR + V(0, 0, -1), 1100, 5, '#fff2dc'); lamp(k2, off, (0, 0, 0), 0, 1, '#ffffff'); lamp(k3, off, (0, 0, 0), 0, 1, '#ffffff'); k4.data.energy = 0
        elif tu: y = cam_y(t); lamp(k1, (TUN.x - 2, y - 1, 5), (TUN.x, y + 5, 0), 700, 4, '#ffffff'); lamp(k2, (TUN.x + 2, y + 5, 5), (TUN.x, y + 10, 0), 700, 4, '#fff0d0'); lamp(k3, (TUN.x, y + 9, 5), (TUN.x, y + 15, 0), 900, 4, '#ffffff'); k4.data.energy = 0
        else: lamp(k1, BATH + V(-3.5, -5.5, 6.5), BATH + V(0, 0, 2), 300, 3.4, '#fff3e0'); lamp(k2, BATH + V(4, -5, 3.5), BATH + V(0, 0, 2), 80, 4, '#dff4ff'); lamp(k3, BATH + V(.5, 1.4, 6), BATH + V(0, .6, 2), 150, 2.4, '#ffffff'); lamp(k4, off, (0, 0, 0), 0, 1, '#ffffff')
        for i, b in enumerate(beams):
            if b.hide_render: continue
            d = V((.7 * math.sin(t * 1.7 + i * 2.1), .35, 1)); b.location = ((-5, 5, 0)[i], -2.6, -1.6); b.rotation_mode = 'QUATERNION'; b.rotation_quaternion = V(0, 0, 1).rotation_difference(d.normalized())
        # the public
        if th and k_ != 'run':
            sad = track((P['again'] + .1, 0), (P['again'] + .5, 1))(t); hop_ = track((P['site'], 0), (P['o1'], 1), (P['again'], 1), (P['again'] + .3, 0))(t)
            for i, (q, (x, y)) in enumerate(zip(SN, PLC)):
                face = k_ in ('show', 'crowd'); tn = math.pi + .25 * (x / 3) if not face else -.1 * x
                q.pose(t + i * .7, at=V(x, y, -1.65 + .25 * hop_ * abs(math.sin(t * 9 + i * 1.3))), turn=tn, up=.5 - .4 * sad, lids=(.5, .35, .62, .25, .5)[i] + .5 * hop_ - .3 * sad, tall=1.15 + .3 * hop_ - .4 * sad, look=((.1 * math.sin(t * 2 + i), .12) if face else (0, .3)), bow=(.03 * math.sin(t + i), 0)); q.body.matrix_world = q.w @ Matrix.Scale(SC, 4)
            fl.location = V(-.95, -8.6, -1.65); fl.scale = (1.15,) * 3; fl.rotation_euler = (0, .16 * math.sin(t * 5) * (1 - sad) - .75 * sad, .1); ck.location = V(.62, -10.2, -1.65)
            if k_ == 'crowd': a_ = SN[2].w @ Matrix.Scale(SC, 4); c = a_ @ V(0, -.36, .5); web.set(c, [a_ @ V(*e) for e in ((-.09, -.3, .33), (-.12, -.32, .46), (-.1, -.33, .56), (.1, -.33, .56), (.12, -.32, .46), (.09, -.3, .33))], 1)
        if se_:
            for i, (e, ey) in enumerate(FI): d = (-1, 1)[i]; e.location = SEA + V(d * (1.5 + .1 * math.sin(t * 4 + i)), -1.9 - .5 * i, (2.2, 5.9)[i] + .15 * math.sin(t * 5 + i)); e.rotation_euler = (0, .1 * math.sin(t * 6 + i), d * 1.0 * -1 + .15 * math.sin(t * 14 + i)); [q.set(.1, .1, 1., 0, 0, .9) for q in ey]
            for i, (o, (x, y, h)) in enumerate(zip(weeds, WP)): lay(o, [SEA + V(x + .5 * (j / 6) ** 2 * math.sin(t * 2.4 + i - j * .5), y, h * j / 6) for j in range(7)], (.16, .13, .02))
        bub.set(t, 1 if se_ else 0); emb.set(t, 1 if la else 0); vis(bub.o, se_); vis(emb.o, la)
        if la: MO.pose(t, at=LAVA + V(-1.05, -2.3, 1.75), turn=.35, head=(.1 * math.sin(t * 5), .06, .08 * math.sin(t * 7)), look=(.1, .05), lids=.9, smile=1, mouth=.4 + .2 * math.sin(t * 20), brow=1., hands=(None, dict(at=LAVA + V(-.35, -2.6, 3.9 + .2 * math.sin(t * 16)), way=(.3 * math.sin(t * 16), 0, 1))))
        E.set(t if sp else 0, P['space'] - .5); vis(E.all + kids(eh), sp); E.sun.hide_render = E.rim.hide_render = not sp; vis([o for o, _ in E.ring.r], False); vis([E.moon, *E.moon.children], False)
        if sp: [e.set(-.05 * d, -.35, 1.1, 0, 0, .95) for e, d in zip(E.eyes, (-1, 1))]
        # behind the last one
        if ba:
            op = track((P['tug'] - .02, 0), (P['tug'] + .5, 1, 'io'))(t) if t < P['end'] else track((P['close'] + .05, 1), (P['close'] + .7, .44), (P['over'], .44))(t); CB.set(t, op, True, .5, 0); u = t - P['early']; ed = CB.at.x + CB.x(CB.w / 2, op)
            sge.location = CB.at + V(CB.x(-.2, op), -.62, 2.62); sge.rotation_euler = (0, .05 * math.sin(t * 2.4), 0); vis(sg, en)
            pk = track((P['pull'], .0), (P['pull'] + .16, 1, 'over'))(t); s0 = BATH + V(1.34 if en else .1, .75, 1.02 if en else .55); dn = track((P['close'] + .75, 0), (P['over'], 0))(t)
            ey = track((P['pull'], 0), (P['early'] - .1, 0), (P['early'] + .12, 1))(t); look = V(cam.o.location) if t > P['early'] else BATH + V(-1, -6, 3)
            hold = lambda c: dict(at=V(ed + .02, CB.at.y + .12, BATH.z + 2.95), way=V(-.75, -.8, .1), up=(0, -.3, 1), bend=(.5, .3, -.8), long=1.7) if P['pull'] + .05 < t < P['early'] or en else dict(at=BATH + V(-1.15, .1, 1.62), way=V(-.3, -1, -.15), up=(0, 0, 1), bend=(-1, .2, -.4), long=1.4)
            brush = lambda c: dict(at=BATH + V(1.05, -.02, 1.62), way=V(.25, -1, -.2), up=(0, 0, 1), bend=(1, .2, -.4), long=1.35)
            S.pose(t, at=s0 + V(0, 0, .02 * math.sin(t * 2)), roll=(-.05 if t < P['early'] else track((P['early'], -.02), (P['early'] + 1.2, .05))(t)), head=(track((P['early'], -.2), (P['early'] + .3, .0, 'over'), (P['end'], -.05), (P['end'] + .4, .1))(t), track((P['early'], 0), (P['early'] + .25, .08, 'over'), (P['early'] + 1.3, .02))(t), track((P['early'] + .6, 0), (P['early'] + 1.3, .14), (P['end'] + .4, .05))(t)), look=look if not en else BATH + V(.6, -5.5, 1.2), lids=track((P['pull'], .5), (P['early'] + .05, .55), (P['early'] + .25, 1.1, 'over'), (P['early'] + .9, .8), (P['early'] + 1.9, .55), (P['end'], .6), (P['press'] + .08, .6), (P['press'] + .2, 1.12, 'over'), (P['press'] + 1.2, 1.0), (P['press'] + 1.5, .5))(t), brow=track((P['early'] + .05, 0), (P['early'] + .25, 1.1, 'over'), (P['early'] + 1.6, .5), (P['press'] + .08, .4), (P['press'] + .2, 1.2, 'over'))(t), smile=track((P['early'], -.1), (P['early'] + 1.0, -.2), (P['early'] + 2.0, .7), (P['end'], .1), (P['press'] + .3, -.5))(t), mouth=max(F.loud(t) * .85, .35 * track((P['press'] + .1, 0), (P['press'] + .2, 1), (P['press'] + 1.2, 1), (P['press'] + 1.4, 0))(t)), hands=(hold, brush), legs=False, sway=None); vis(so, True)
            S.hat.location = V(0, .035, .1); d2.location = BATH + V(1.25 + .08 * math.sin(t * 1.4), .05, 1.5 + .03 * math.sin(t * 3)); d2.rotation_euler = (.05 * math.sin(t * 3), 0, .5 + .3 * math.sin(t * .9))
        else: CB.set(t, 0, False)
        # five working days later
        if en:
            q = SN[0]; b = track((P['press'] - .3, 0), (P['press'] - .02, 1, 'in'), (P['press'] + .1, 1), (P['press'] + .4, 0, 'over'))(t); q.pose(t, at=be.location + V(-.42, .08, -.0), turn=1.25, up=.4 - .5 * b, look=(.1, -.1) if t < P['press'] + .3 else (-.55, .1), lids=track((0, .55), (P['press'] + .5, .55), (P['press'] + .6, .4))(t), tall=1.1 - .25 * b, bow=(0, -.12 * b)); q.body.matrix_world = q.w @ Matrix.Scale(1.35, 4); vis(kids(q.body), True)
            c = track((P['press'], 0), (P['press'] + .35, 1, 'over'))(t); CT.set(t, cl(c), True, .15); bell[1].location.z = .05 - .04 * cl((t - P['press']) / .04) * (1 - cl((t - P['press'] - .15) / .1)); z = track((P['press'] + .05, .7), (P['press'] + .4, 1.05, 'over'), (P['press'] + .6, 1))(t); se.scale = (z,) * 3; se.location = TB + V(0, .06, 1.72); se.rotation_euler = (0, .03 * math.sin(t * 6) * (t > P['press']), 0)
            for i, o in enumerate(lamps): z = 1 + .5 * (math.sin(t * 9 + i * math.pi) > 0) * (t > P['press']); o.scale = (z,) * 3
        else: CT.set(t, 0, False)
        SB.set(t, 1 if ba and not en else 0); vis(SB.o, ba and not en)
        conf.set(t - P['press']); vis(conf.o, en and t > P['press']); puff.set(9, (0, 0, 0)); cam.set(t)
    def cam_y(t): return far_(t) % 5 - 5.2
    return s, pose
