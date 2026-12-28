# Nine locks, lasers, a final boss of a door. And no wall. The raccoon walks round it and says thank you.
from racprops import *; from cast import raccoon
EZ, ER = 11., 1.35  # the eyes of the door
LOCK = [(x, z) for z in (6.4, 4.2, 2.0) for x in (-2.55, 0, 2.55)]
WAY = [(-.6, -46), (.8, -34), (-.4, -24), (.2, -15), (2.6, -9.4), (6.4, -5.6), (8.4, -.6), (7.2, 4.4), (3.6, 7.4), (.3, 8.0)]
TAB = V(0, 9.4, 0)
def plan(F): P = {k: F.a(k) for k in ('door', 'locks', 'small', 'case', 'grow', 'face', 'turn', 'walk', 'take', 'end')}; P['over'] = F.b('end'); P['open'] = P['case'] + .22; P['up'] = P['case'] + .5; P['tenth'] = P['end'] + 1.98; P['grab'] = P['take'] + .3; return P
def clank(P, i): return P['locks'] + .02 + .1 * i
def sounds(F):
    p = plan(F); o = [[0, 'boom', {'gain': 1.1}], [.02, 'pipe', {'pitch': .55, 'gain': .5}], [0, 'doom', {'gain': .5, 'dur': 2.2}], [.55, 'thunder', {'gain': .35}]]
    for i in range(9): o += [[clank(p, i), 'punch', {'pitch': .8 + .05 * i, 'gain': .55}], [clank(p, i) + .01, 'pipe', {'pitch': 1.1 + .11 * i, 'gain': .2, 'dur': .3}]]
    o += [[p['small'], 'boom', {'gain': .9, 'pitch': .8}], [p['small'], 'choirbig', {'gain': .4, 'to': 1.25, 'out': .03}]] + [[p['small'] + .1 + .17 * i, 'squeak', {'pitch': .85 + .12 * (i % 2), 'gain': .5}] for i in range(7)] + [[p['small'] + .5, 'zap', {'gain': .25, 'pitch': 1.6}]]
    o += [[p['case'], 'drums', {'dur': 1.4, 'gain': .5}], [p['case'] + .06, 'tick', {'gain': 1}], [p['open'], 'cash', {'gain': .35, 'pitch': 1.2}], [p['open'], 'choir', {'dur': 1.1, 'gain': .55}], [p['up'], 'swish', {'gain': .4}], [p['up'] + .2, 'microwave', {'pitch': 1.5, 'gain': .65}]]
    o += [[p['grow'], 'nuke', {'gain': .9}], [p['grow'], 'powerup', {'to': 1.6, 'gain': .35, 'out': .004}], [p['grow'], 'riser', {'dur': 1.68, 'gain': .5}], [p['grow'], 'alarm', {'dur': 1.6, 'gain': .16}], [p['grow'] + .5, 'thunder', {'gain': .7}], [p['grow'] + .5, 'boom', {'gain': .7, 'pitch': 1.1}], [p['grow'] + 1.05, 'zap', {'gain': .8}], [p['grow'] + 1.05, 'boom', {'gain': .8, 'pitch': 1.25}]]
    o += [[p['face'] + .5, 'cloth', {'gain': .7, 'pitch': 1.2}], [p['face'] + .56, 'squeak', {'gain': .35, 'pitch': .6}], [p['turn'], 'drop', {'gain': .8}], [p['turn'], 'swish', {'gain': .5}]] + [[p['turn'] + .45 + .23 * i, 'bird', {'pitch': .9 + .35 * rnd(i), 'gain': .55}] for i in range(16)] + [[p['turn'] + .75, 'pipe', {'gain': .55, 'pitch': .7}], [p['turn'] + 1.3, 'baa', {'gain': 1.1}], [p['turn'], 'boom', {'gain': .45, 'pitch': 1.2}], [p['walk'] + .02, 'punch', {'gain': .5}]]
    o += [[p['walk'] + .02 + .15 * i, 'squeak', {'pitch': .85 + .12 * (i % 2), 'gain': .7}] for i in range(10)] + [[p['walk'], 'rumble', {'dur': .5, 'gain': .15}], [p['walk'] + .2, 'cowbells', {'dur': 1.35, 'gain': .36}]]
    o += [[p['take'], 'punch', {'gain': .5}], [p['grab'], 'cash', {'gain': .8}], [p['grab'] + .02, 'plop', {'gain': .8}]]
    o += [[p['end'] + .17, 'boom', {'gain': .5}], [p['tenth'], 'logo_mendmyapp', {'gain': .95}], [p['tenth'], 'punch', {'gain': .9}], [p['tenth'] + .02, 'boom', {'gain': .6}], [p['end'] + 1.0, 'munch', {'to': .5, 'gain': .55}], [p['over'] - .72, 'riser', {'dur': .72, 'gain': .5}]]
    return o
class Door:
    def __init__(s):
        s.e = empty('door'); s.r = []; H = lambda o: hang(o, s.e); W = mat('#35357c', .45); D = mat('#282860', .5); ST = mat('#a59c8e', .85); ST2 = mat('#8d8478', .9); G = mat('#e0a530', .28, .75); IR = mat('#3a3d48', .35, .6); s.glow, s.gto = shine('#ff2a10', 0)
        for i in range(5): H(box((1.78, .7, 15.6), (-3.56 + 1.78 * i, 0, 7.9), W if i % 2 == 0 else D, .09))
        for z in (.75, 8.0, 14.9): H(box((9.0, .22, .62), (0, -.42, z), IR, .08)); [H(ball(.13, (-4.1 + 1.18 * i, -.56, z), G)) for i in range(8)]
        for d in (-1, 1):  # the pillars
            for i in range(8): H(box((1.5 + .06 * (i % 2), 1.7, 2.0), (5.25 * d, 0, 1.0 + 2.02 * i), ST if i % 2 else ST2, .12))
            H(box((2.0, 2.0, .7), (5.25 * d, 0, 16.4), ST, .14)); H(ball(.75, (5.25 * d, 0, 17.4), G))
        H(box((12.6, 1.9, 1.3), (0, 0, 17.0), ST2, .16)); H(box((11.0, 1.5, .8), (0, 0, 17.95), ST, .16)); H(box((13.4, 3.4, .5), (0, -.2, .1), ST2, .14))
        H(box((4.3, .24, 1.35), (0, -.55, 13.55), G, .1)); H(box((4.0, .1, 1.05), (0, -.66, 13.55), mat('#1b1c3f', .4), .05)); H(words('LOGIN', 1.0, (0, -.73, 13.53), mat('#ffe9a8', .4, 0, 1.2), depth=.03))
        s.eyes = [Eye(empty('sock', s.e, (1.95 * d, -.95, EZ)), (0, 0, 0), ER, '#23234f', iris='#ff6a13', size=.5) for d in (-1, 1)]
        for d in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=ER * 1.13, minor_radius=.17, major_segments=64, minor_segments=14, location=(1.95 * d, -.5, EZ), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.data.materials.append(G); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; H(o)
        s.brow = [H(box((2.7, .55, .5), (0, 0, 0), IR, .2)) for _ in 'lr']
        # the letter box is its mouth
        H(box((4.4, .3, 1.75), (0, -.4, 8.0), G, .16)); H(box((3.7, .1, 1.15), (0, -.53, 8.0), mat('#1a0b12', .8), .03)); s.tongue = H(ball(1, (0, -.52, 7.55), mat('#d8484a', .5))); s.teeth = [H(box((.4, .1, .24), (-1.4 + .47 * i, -.6, 8.47), mat('#fff6e0', .35), .05)) for i in range(7)]; s.flap = empty('flap', s.e, (0, -.62, 8.62)); hang(box((3.76, .12, 1.2), (0, 0, -.6), G, .05), s.flap); hang(box((1.5, .1, .16), (0, -.08, -.95), IR, .05), s.flap)
        s.lock = [s.make(i % 3 if i // 3 == 0 else (i + 1) % 3 if i // 3 == 1 else (i + 2) % 3, V(x, -.5, z)) for i, (x, z) in enumerate(LOCK)]; s.ten = s.make(0, V(0, -1.1, 9.3), '#ff6a13')
        # the back is only planks: a film set
        B = mat('#c99a62', .8); [H(box((1.72, .1, 15.4), (-3.56 + 1.78 * i, .42, 7.9), B, .02)) for i in range(5)]; [H(box((9.2, .22, .5), (0, .55, z), mat('#a87843', .8), .04)) for z in (2.4, 7.8, 13.2)]
        for d in (-1, 1): q = hose('strut', mat('#a87843', .8), 2, s.e); lay(q, [(3.2 * d, 6.4, .1), (3.2 * d, .6, 9)], (.17,))
    def make(s, kind, at, col=None):
        e = empty('lock', s.e, at); G, S_, K = mat(col or '#e8ab2e', .25, .7 if not col else .1), mat('#c4cad6', .2, .85), mat('#14141c', .4)
        if kind == 0:
            hang(box((1.5, .55, 1.25), (0, -.25, -.28), G, .2), e); sh = hose('sh', S_, 24, None); p = empty('p', e, (0, -.25, .3)); sh.parent = p; lay(sh, [(-.45, 0, -.1), (-.45, 0, .35)] + [(-.45 * math.cos(a), 0, .35 + .45 * math.sin(a)) for a in [math.pi * i / 10 for i in range(1, 10)]] + [(.45, 0, .35), (.45, 0, -.1)], (.13,)); hang(tube(.17, .04, (0, -.54, -.18), K, (math.pi / 2, 0, 0), .01), e); hang(box((.14, .04, .42), (0, -.54, -.42), K, .02), e); return e, p, 0
        if kind == 1:
            hang(tube(.95, .3, (0, -.1, 0), S_, (math.pi / 2, 0, 0), .08), e); p = empty('p', e, (0, -.42, 0)); bpy.ops.mesh.primitive_torus_add(major_radius=.66, minor_radius=.1, major_segments=40, minor_segments=12, rotation=(math.pi / 2, 0, 0)); r = bpy.context.object; r.data.materials.append(mat('#d2342a', .3)); [setattr(q, 'use_smooth', True) for q in r.data.polygons]; hang(r, p); [hang(tube(.075, 1.3, (0, 0, 0), mat('#d2342a', .3), (0, math.pi * i / 3, 0), .02), p) for i in range(3)]; hang(ball(.2, (0, 0, 0), G), p); return e, p, 1
        hang(box((2.0, .24, .95), (0, -.1, 0), mat('#4b4f60', .4, .5), .1), e); [hang(box((.26, .44, .62), (x, -.3, 0), G, .08), e) for x in (-.62, .62)]; p = empty('p', e, (0, -.32, 0)); hang(tube(.17, 1.7, (0, 0, 0), S_, (0, math.pi / 2, 0), .05), p); hang(tube(.09, .5, (-.1, -.22, 0), S_, (math.pi / 2, 0, 0), .03), p); return e, p, 2
    def set(s, t, k=1., open_=.8, look=(0, 0), tilt=0, mouth=0, frown=0, up=0, low=0, pupil=1., locks=(), ten=None, shake=0., red=0.):
        s.e.scale = (k, k, k); s.e.location = (shiver(t, shake, 13), 0, shiver(t, shake * .6, 17)); [e.set(*look, open_ * (1 - blink(t, 3.3, 5)), tilt, low, pupil) for e in s.eyes]
        for b, d in zip(s.brow, (-1, 1)): b.location = (1.95 * d - .1 * d * frown, -1.6, EZ + 1.62 - .32 * frown + .4 * up); b.rotation_euler = (0, d * (.12 - .42 * frown + .3 * tilt), 0)
        s.flap.rotation_euler = (-2.1 * mouth, 0, 0); s.tongue.scale = (1.15, .1, .28 + .2 * mouth)
        for i, (e, p, kind) in enumerate(s.lock + [s.ten]):
            if i == 9:
                on = ten is not None and t > ten - .16; [setattr(o, 'hide_render', not on) for o in e.children_recursive if o.type != 'EMPTY']; u = cl((t - ten + .16) / .16) if on else 0; e.location = V(0, -1.35 - 7 * (1 - u), 9.35 + 2.5 * (1 - u)); w = 1.12 * (1 + .25 * math.exp(-max(0, t - ten) * 9) * math.cos((t - ten) * 40) * (t > ten)) if on else 1; e.scale = (w, w, w); e.rotation_euler = (0, (1 - u) * 2, 0); p.location = (0, -.25, .3 if on and t > ten + .1 else .62); continue
            q = t - locks[i] if locks else 9; hit = math.exp(-max(0, q) * 13) * math.cos(max(0, q) * 45) if q > 0 else 0; w = 1 + .22 * hit; e.scale = (w, w, w); v = cl(q / .05)
            if kind == 0: p.location = (0, -.25, .3 + .4 * (1 - v))
            elif kind == 1: p.rotation_euler = (0, -3.4 * (1 - math.exp(-max(0, q) * 7)), 0)
            else: p.location = (.55 - .55 * v, -.32, 0)
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=(0, 0, 0)); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 10; sky = sky_(s); from cast.raccoon import _cr
    D = Door(); C = raccoon.make(); g = own('#5fa83a', .9); gt = tint(g); one('ground', [(-160, -120, 0), (160, -120, 0), (160, 160, 0), (-160, 160, 0)], [(0, 1, 2, 3)], g); pm = own('#d6ab6c', .95); pt = tint(pm); ribbon(WAY, .85, pm)
    way = lambda u: _cr([V(x, y, 0) for x, y in WAY], u)
    near = lambda x, y: min((V(x, y, 0) - way(i / 40)).length for i in range(41)) < 1.3 or (abs(x) < 7 and abs(y) < 2.2) or (abs(x) < 1.6 and abs(y - 9) < 1.5)
    sp = [((rnd(i) - .5) * 60, (rnd(i + 300) - .5) * 62) for i in range(900)]; sp = [q for q in sp if not near(*q)]; gm = own('#4a9030', .9); gmt = tint(gm); grass(sp[:620], gm, .42)
    day = []
    for i, (x, y) in enumerate(sp[620:760]): f = ball(.13, (x, y, .34), mat(('#ffffff', '#ffd23a', '#ff7ab8')[i % 3], .6)); day.append(f)
    for x, y, r, h in ((-38, 60, 26, 8), (10, 74, 34, 11), (48, 50, 24, 7), (70, 0, 30, 9), (64, -40, 26, 8), (-60, 10, 26, 8), (-55, -35, 24, 7), (0, -86, 36, 9)): b = ball(1, (x, y, -1), g); b.scale = (r, r * .8, h); day.append(b)
    for i, (x, y, k) in enumerate(((-13, 15, 1.6), (16, 24, 1.9), (-19, -3, 1.5), (44, -20, 1.9), (13, 32, 2.0), (-7, 30, 1.7), (46, 14, 2.4), (-24, 24, 2.2))): day += tree((x, y, 0), k, ('#3f9a3a', '#57ad3f', '#2f8a4a')[i % 3], i + 1).children[:]
    cl_ = [blob('cloud', [('b', (0, 0, 0), (2.2, 1.2, 1.1)), ('b', (1.7, 0, -.2), (1.5, 1, .8)), ('b', (-1.8, 0, -.25), (1.5, 1, .8)), ('b', (.5, 0, .7), (1.3, 1, .9))], mat('#ffffff', .9), .16, 5)]; cl_ += [twin(cl_[0]) for _ in range(9)]; CP = [(-22, 60, 24, 2.2), (18, 66, 30, 2.6), (44, 40, 22, 2.0), (50, 4, 25, 2.4), (52, -30, 19, 2.1), (2, 70, 17, 1.7), (-46, 30, 26, 2.4), (30, 58, 14, 1.5), (60, 20, 34, 2.6), (-8, 64, 38, 2.0)]
    dm = mat('#4a2a4e', .9); dark = [twin(cl_[0]) for _ in range(20)]; dark[0].data = cl_[0].data.copy(); dark[0].data.materials.clear(); dark[0].data.materials.append(dm)
    for o in dark: o.data = dark[0].data
    sheep = [Sheep(1), Sheep(4), Sheep(9)]; SP = [(11.5, 4.5, -.9), (15.5, -3.5, -1.9), (11, 13, .6)]
    # what is behind the door
    tb = mat('#ffffff', .7); box((3.4, 1.0, .1), TAB + V(0, 0, .8), tb, .04); [box((.1, .1, .8), TAB + V(x, y, .4), mat('#b9713c', .5), .02) for x in (-1.5, 1.5) for y in (-.4, .4)]; box((3.44, .02, .46), TAB + V(0, .5, .63), mat('#ff6a13', .6), .005); dl = words('ALL THE DATA', .3, TAB + V(0, .516, .62), mat('#ffffff', .5, 0, .5), rot=(math.pi / 2, 0, math.pi), depth=.004)
    bi = binder(); yo, lid = yoghurt(); sp_ = spoon(1.25); case = Case(); bi2 = [binder(c, h) for c, h in (('INVOICES', '#2fa35a'), ('MESSAGES', '#c0398f'))]; lid2 = lid
    for i, b in enumerate(bi2): b.location = TAB + V((1.22, -1.32)[i], .05, 1.26); b.rotation_euler = (0, 0, math.pi + (-.15, .2)[i]); b.scale = (1, 1, 1)
    # lights
    key = light((-12, -22, 26), (0, 0, 6), 9000, 9, '#ffffff'); rim = light((14, 12, 20), (0, 0, 6), 5000, 8, '#ffffff'); low = light((0, -9, .6), (0, 0, 9), 900, 4, '#ff3a22'); up = light((0, -14, 1), (0, 0, 10), 0, 6, '#ffd2a0'); sun = bpy.data.lights.new('sun', 'SUN'); sun.angle = .05; so = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(so); so.rotation_euler = (RAD(44), RAD(-18), RAD(-32)); face = light((-2.5, -20, 4.5), (0, -14, 1.5), 0, 2.5, '#ffe2c0'); gold = light((0, -14.4, .5), (0, -13.6, 1.6), 0, .6, '#ffc64a'); back = light((2, 15, 5), (0, 9, 1.2), 0, 3, '#fff2dc')
    rays = [];
    for i in range(9): m, to = shine('#ff0505', 2.4); r = hose('laser', m, 2); rays.append(r)
    dots = [ball(.12, (0, 0, 0), mat('#ff1010', .3, 0, 2.5)) for _ in range(18)]; bolt = Bolt(4, '#ffd9ff'); sh = Shock('#ff9a6a', 3, (0, -1, .1), .03); sh10 = Shock('#ffd76a', 2, (0, -1, 0), .03)
    RY = -15.  # where he stands in front of the door
    kf = track((P['grow'], 1), (P['grow'] + 1.6, 2.15, 'in'), (P['face'], 2.15), (P['face'] + .01, 1, 'cut')); nightf = lambda t: t < P['turn'] + .12; u_turn = track((P['turn'] + .12, 0), (P['turn'] + 1.75, 1, 'io'))
    dayf = track((P['turn'] + .1, 0), (P['turn'] + .32, 1, 'out'))
    def c_door(t): u = t - P['door']; return dict(at=(1.2 - .5 * u, -14.5 + 1.5 * u - .9 * math.exp(-u * 12), 5.0), look=(0, 0, 10.3), lens=31, roll=.07 - .03 * u)
    def c_locks(t): u = (t - P['locks']) / 1.0; return dict(at=(-1.6 + 3.4 * u, -8.6, 6.2 - 4.4 * u), look=(-1.4 + 2.8 * u, 0, 6.3 - 4.0 * u), lens=30, roll=-.1 + .16 * u)
    def c_small(t): u = (t - P['small']) / 1.25; return dict(at=(.3, -27.5 + .8 * u, 2.2), look=(0, 0, 7.0 - .1 * u), lens=44)
    def c_case(t): u = (t - P['case']) / 1.4; return dict(at=V(.35, RY + 4.2, 1.25).lerp(V(.12, RY + 3.5, 1.35), u), look=V(-.05, RY, 1.42), lens=40, roll=.04)
    def c_grow(t): u = (t - P['grow']) / 1.68; return dict(at=(.75 - .3 * u, RY - 3.5, 1.35 - .2 * u), look=V(.1, 0, 8.2).lerp(V(0, 0, 14.5), cl(u) ** 1.4), lens=21, roll=-.05 + .14 * u)
    def c_face(t): h = V(0, RY, 1.72); return dict(at=(0, RY + 7.4, 1.75), look=h + V(.02, 0, .04), lens=crash(t, P['face'] + .02, 34, 100, .1))
    def c_turn(t): u = u_turn(t); an = mix(-math.pi / 2, RAD(8), u); r = mix(27.5, 33, u); return dict(at=(r * math.cos(an), r * math.sin(an), mix(2.2, 8.5, u)), look=V(0, 0, 7.6).lerp(V(0, 0, 7.4), u), lens=mix(46, 45, u), roll=.0)
    def c_walk(t): u = (t - P['walk']) / 1.6; return dict(at=V(17.2, -15.5, 4.6).lerp(V(16.4, -14.2, 4.2), u), look=V(4.6, 0, 5.9), lens=37)
    def c_take(t): u = (t - P['take']) / 1.6; return dict(at=V(-.9, 14.9, 2.0).lerp(V(-.5, 14.0, 1.9), u), look=V(.0, 8.4, 1.62), lens=43, roll=-.02)
    def c_end(t): u = (t - P['end']) / 3; return dict(at=V(.6, -25.4, 1.55).lerp(V(.35, -24.7, 1.55), u), look=V(0, 0, 8.6), lens=30)
    cam = Cam([(0, c_door), (P['locks'], c_locks), (P['small'], c_small), (P['case'], c_case), (P['grow'], c_grow), (P['face'], c_face), (P['turn'], c_turn), (P['walk'], c_walk), (P['take'], c_take), (P['end'], c_end)], [(.05, 1.6, .4)] + [(clank(P, i), .55, .1) for i in range(9)] + [(P['small'], .8, .35), (P['grow'], 1.5, .5), (P['grow'] + .5, 1.5, .3), (P['grow'] + 1.05, 1.8, .35), (P['tenth'], 1.1, .3), (P['grab'], .15, .12)]); bar = Bar(cam, y=350)
    lids = track((0, .02), (.05, .02), (.13, 1.15, 'over'), (.6, .85), (P['small'], .8), (P['grow'], .9), (P['grow'] + .4, 1.15), (P['turn'], .95), (P['turn'] + 1.2, .95), (P['turn'] + 1.6, 1.15, 'over'), (P['walk'], 1.1), (P['end'] - .01, 1.1), (P['end'], .55, 'cut'), (P['end'] + .4, .5), (P['tenth'], .4), (P['tenth'] + .12, .85, 'over'), (P['over'] - .35, .6), (P['over'] - .05, .03)); frown = track((0, .2), (.13, 1.2, 'over'), (P['turn'], 1.2), (P['turn'] + 1.5, -.3), (P['end'] - .01, -.3), (P['end'], .1, 'cut')); 
    def pose(t):
        nt = nightf(t); d = dayf(t); k = kf(t); sc = [q for q in ('door', 'locks', 'small', 'case', 'grow', 'face', 'turn', 'walk', 'take', 'end') if t >= P[q] - 1e-6][-1]; big = sc == 'grow'
        # --- him
        W0 = track((P['walk'] - .5, .5), (P['walk'], .56, 'lin'), (P['take'], .86, 'lin'))(t); hands = [None, None]; kw = dict(lids=.8, smile=.5, brow=.3); at, tr, ft, lean, stretch, hd, curl = V(0, RY, 0), math.pi, None, 0, 1, (0, 0, 0), .2; show = sc not in ('door', 'locks'); carry = None
        def step(rate): f, up_, _ = C.step((t * rate) % 1, .24, .15); return f, up_
        if sc == 'small': u = t - P['small']; at = V(.1, -18.9 + 3.0 * u, 0); ft, b = step(3.0); at.z += b + .02; lean = .06; kw.update(roll=.09 * math.sin(t * 3 * math.pi * 2)); curl = .5; hands = [None, dict(at=at + V(-.62, .05, .62), way=(0, .1, -1), long=1.1)]; carry = 'hang'
        elif sc == 'case':
            u = t - P['up']; tr = math.pi; v = _e(cl(u / .16)); w = lambda x, y, z: at + V(-x, -y, z)
            kw.update(lids=track((P['case'], .6), (P['up'] + .1, .7), (P['up'] + .3, .95), (P['grow'], .8))(t), frown=.75, smile=-.15, brow=.1, look=(0, -.45) if u < 0 else (track((0, .1), (.2, .42), (.55, .42), (.7, 0))(u), track((0, -.4), (.2, .12), (.7, .02))(u))); hd = (.12 * v, -.2 * (1 - v), .05 * v)
            hands = [dict(at=w(-.5, -.62, .72), way=(-.1, 1, -.4), up=(0, 0, 1)), dict(at=w(.3, -.7, .62).lerp(w(.66, -.55, 1.12 + .012 * math.sin(t * 9)), v), way=V(0, 1, -.5).lerp(V(-.05, .3, 1), v), up=V(0, 0, 1).lerp(V(0, 1, -.2), v), long=1.45)]
        elif sc in ('grow', 'face'):
            tr = math.pi if big else 0; u = t - P['face']; look = None
            if not big: tr = math.pi; 
            kw.update(lids=.7, smile=.0, frown=0, brow=.2, wag=.4)
            hands = [None, dict(at=at + V(-.55, .55 if tr else -.55, 1.15), way=(0, .3, 1), up=(0, -1, .2))]; carry = 'spoon'
            if sc == 'face': pass
        elif sc == 'turn': kw.update(roll=-.12 * cl((t - P['turn']) * 5) * (1 - cl((t - P['turn'] - 1.3) * 4))); tr = math.pi - .7 * cl((t - P['turn'] - 1.2) / .4); hd = (0, .1, 0); hands = [None, dict(at=at + V(-.6, .3, .62), way=(0, .2, -1))]; carry = 'spoon'; ft = None
        elif sc == 'walk': p, q = way(W0), way(W0 + .012); w = q - p; at = V(p.x, p.y, 0); tr = math.atan2(w.x, -w.y); ft, b = step(3.1); at.z = b + .05 + .05 * abs(math.sin(t * 3.1 * 2 * math.pi)); curl = .7; hd = (-.55 * cl((t - P['walk'] - .25) * 5) * 0 + .0, .05, 0)
        elif sc == 'take': tr = math.pi; at = V(-.1, 8.35, 0); kw.update(look=V(-.6, 14.2, 1.9), lids=.85, smile=.9, brow=.5, low=.35)
        elif sc == 'end': at = V(-.1, -19.2, 0); tr = 0
        C_mouth = F.loud(t) if sc in ('walk', 'take') else 0
        if sc == 'face':  # he looks at us, then past the edge of the thing
            u = t - P['face']; le = track((0, 0), (.45, 0), (.72, 1, 'over'))(u); tr = 0 if True else tr; at = V(0, RY, 0); tr = math.pi; kw.update(lids=.62 if u < .5 else .9, roll=.24 * le, look=(-.02, .06) if u < .45 else (.5 * le, .02), brow=.1 + .7 * le, smile=0, awake=u > .4 or u < .2); hd = (.3 * le, 0, .1 * le); hands = [None, dict(at=at + V(-.55, .56, .95), way=(.08, .3, 1), up=(0, 1, -.2), long=1.45)]; carry = 'spoon'; curl = .4
        if sc == 'walk':  # he lifts his hat to the door
            v = cl((t - P['walk'] - .3) / .14) * (1 - cl((t - P['walk'] - 1.25) / .16)); side = -1 if True else 1; hatup = v; hx = at + V(0, 0, 2.55 + .12 * v)
            hands = [lambda c: dict(at=(c.H @ V(-.42, -.1, .5)).lerp(c.H @ V(-.45, -.18, .86), v) if v > 0 else c.M0 @ V(-.56, -.1, .45), way=(c.H.to_3x3() @ V(.5, 0, .6)) if v > 0 else c.M0.to_3x3() @ V(-.1, -.2, -1), long=1.6), None]; kw.update(smile=.8, mouth=C_mouth, look=V(0, 0, 9), lids=.9, brow=.6); hd = (.75 * v, .28 * v, 0)
        else: hatup = 0
        if sc == 'take':
            g_ = cl((t - P['grab'] + .12) / .12); r_ = _e(cl((t - P['grab'] - .02) / .3)); kw.update(mouth=C_mouth); nd = .26 * math.sin(math.pi * cl((t - P['take'] - .75) / .5)); hd = (.05, -nd, .06 * r_); lean = .1 * nd
            hands = [dict(at=(TAB + V(.5, -.3, 1.1)).lerp(at + V(.62, .5, 1.02), r_), way=(-.15, 1, .1), up=(0, 0, 1), long=1.45), dict(at=(TAB + V(-.52, -.28, 1.0)).lerp(at + V(-.72, .5, 1.16), r_), way=(.1, 1, .15), up=(0, 0, 1), long=1.45)]
        if sc == 'end':
            e = t - P['end']; cyc = track((.0, 0), (.45, 0), (.78, 1), (1.15, 1), (1.45, 0), (3, 0))(e); ch = cl((e - 1.15) * 6) * (1 - cl((e - 1.95) * 6)); kw.update(lids=track((0, .8), (1.2, .5), (1.95, .55), (2.1, .95, 'over'))(e), smile=.7, mouth=.55 * cl((e - .55) * 6) * (1 - cl((e - .98) * 8)) + .16 * ch * (.5 + .5 * math.sin(t * 20)), brow=.4, look=(-.05, -.25) if e < .9 else (0, .02) if e < 2.0 else (.0, .32)); hd = (0, -.04 + .02 * math.sin(t * 20) * ch, .03); hands = [dict(at=at + V(-.36, -.6, .86), way=(.25, -1, .15), up=(0, 0, 1)), lambda c: dict(at=(at + V(.5, -.62, 1.12)).lerp(c.H @ V(.36, -.95, -.32), cyc), way=V(-.75, -.2, -.3).lerp(V(-.8, .25, .2), cyc), up=(0, 0, 1), long=1.45)]
        C.pose(t, at=at, turn=tr, lean=lean, feet=ft, head=hd, hands=tuple(hands), curl=curl, **{**kw}); C.hat.location = V(0, -.03, .5 + .34 * hatup); C.hat.rotation_euler = (RAD(-6) - .3 * hatup, RAD(5) + .35 * hatup, 0)
        for o in C.all(): o.hide_render = not show
        # --- what he carries
        pw = [q.matrix_world.copy() for q in C.paws]; vis(sp_, (sc == 'case' and t > P['up'] - .02) or carry == 'spoon' or sc == 'end'); vis(case.o, sc in ('small', 'case'))
        if sc == 'end': tip = C.H @ V(0, -.62, -.31); hnd = pw[1] @ V(0, .3, -.03); w = (tip - hnd) if cyc > .3 else V(-.62, -.25, -.45); sp_.matrix_world = aim(hnd - w.normalized() * .08, w, (0, 0, 1)) @ Matrix.Diagonal((1.35, 1.35, 1.35, 1))
        else: sp_.matrix_world = pw[1] @ Matrix.Translation((0, .27, .07)) @ Matrix.Rotation(-.25, 4, 'X') @ Matrix.Diagonal((1.7, 1.7, 1.7, 1))
        if sc == 'small': case.o.matrix_world = Matrix.Translation(pw[1] @ V(0, .3, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Translation((0, -.33, -.06)); case.set(0)
        elif sc == 'case': case.o.matrix_world = Matrix.Translation((.0, RY - .95 + 1.6, .0)) ; case.o.matrix_world = Matrix.Translation((0, RY + 1.0, .42)) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Diagonal((1.35, 1.35, 1.35, 1)); case.set(track((P['open'], 0), (P['open'] + .16, 1, 'over'))(t))
        y0 = TAB + V(-.52, .1, 1.08)
        if sc == 'take' and t > P['grab'] - .02: yo.matrix_world = Matrix.Translation(pw[1] @ V(0, .34, .1)) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Diagonal((1.35, 1.35, 1.35, 1)); bi.matrix_world = Matrix.Translation(pw[0] @ V(0, .42, .16)) @ Matrix.Rotation(math.pi - .12, 4, 'Z') @ Matrix.Rotation(-.1, 4, 'Y') @ Matrix.Diagonal((.92, .92, .92, 1))
        elif sc == 'end': yo.matrix_world = Matrix.Translation(pw[0] @ V(.02, .33, .1)) @ Matrix.Diagonal((1.4, 1.4, 1.4, 1)); bi.matrix_world = Matrix.Translation(at + V(-.98, -.35, .42)) @ Matrix.Rotation(.12, 4, 'Z')
        else: yo.matrix_world = Matrix.Translation(y0) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Diagonal((1.35, 1.35, 1.35, 1)); bi.matrix_world = Matrix.Translation(TAB + V(.5, .1, 1.26)) @ Matrix.Rotation(math.pi, 4, 'Z')
        lid.hide_render = sc == 'end'
        # --- the door
        vo = F.loud(t) if sc in ('door', 'locks', 'grow', 'end') else 0; hp = C.B.translation if show else V(0, -30, 1); lk = (0, 0) if sc in ('door', 'locks') else (cl(math.atan2(hp.x, max(.5, -hp.y)) * 1.1, -.6, .6), -.42 if sc in ('small', 'grow') else -.2)
        if sc == 'turn': v = u_turn(t); lk = (.6 * cl(v * 2.2), -.12)
        if sc == 'walk': lk = (.6, -.3)
        if sc == 'end': lk = (.12 * math.sin(t * 1.2), .12)
        D.set(t, k, lids(t), lk, tilt=.3 * cl((t - P['turn'] - 1.3) * 3) if sc in ('turn', 'walk') else 0, mouth=cl(vo * 1.05), frown=frown(t), up=.8 if sc in ('turn', 'walk') and t > P['turn'] + 1.3 else 0, low=.55 if sc == 'end' else 0, pupil=track((0, .4), (.13, .5), (.5, .95), (P['turn'] + 1.4, 1), (P['turn'] + 1.6, .6, 'over'), (P['walk'] + 1.5, .6), (P['end'], 1, 'cut'))(t), locks=[clank(P, i) for i in range(9)] if t < P['turn'] else (), ten=P['tenth'], shake=.05 * big)
        # --- light, sky, meadow
        r = .5 + .5 * math.sin(t * 2 * math.pi * 1.4); n0, n1 = hexc('#3b1030') if not big else hexc('#8a1626'), hexc('#0a0818') if not big else hexc('#22061c'); fl = max([g_ * math.exp(-(t - q) * 9) for q, g_ in ((P['grow'] + .5, .22), (P['grow'] + 1.05, .7)) if t >= q] or [0]); fl = max(fl, .8 * math.exp(-t * 12) if t < .6 else 0)
        lo, hi = mix(n0, hexc('#d9f1ff'), d), mix(n1, hexc('#3f9df0'), d); sky(mix(lo, hexc('#ffd9ff'), .5 * fl), mix(hi, hexc('#b090d0'), .5 * fl), mix(1.0, 1.05, d), mix(hexc('#8a70c0'), hexc('#cfe8ff'), d), mix(.16 + .25 * fl, .55, d))
        gt(mix(hexc('#1d2a26'), hexc('#5fa83a'), d)); pt(mix(hexc('#3a2f34'), hexc('#d9ab66'), d)); gmt(mix(hexc('#16211d'), hexc('#4a9030'), d)); sun.energy = 3.0 * d; sun.color = hexc('#fff0d2')
        key.data.energy = mix(5200 if not big else 3000, 1500, d) + 9000 * fl; key.data.color = mix(hexc('#a9b4ff'), hexc('#ffffff'), d); rim.data.energy = mix(6500, 2500, d); rim.data.color = mix(hexc('#ff5a7a'), hexc('#fff4e0'), d); low.data.energy = (1500 + 700 * r) * (1 - d) * (2.2 if big else 1); low.location = (0, -9, .6); up.data.energy = 1300 * (1 - d) if sc in ('door', 'locks', 'small') else 0
        face.data.energy = 0; gold.data.energy = 0; back.data.energy = 0
        if sc == 'case': face.location = (2.6, RY + 3.8, 3.4); aimat(face, (0, RY, 1.4)); face.data.energy = 170; face.data.color = hexc('#c6c4ff'); gold.location = (0, RY + 1.0, .66); aimat(gold, (0, RY + .1, 1.7)); gold.data.energy = 60 * cl((t - P['open']) / .1)
        if sc == 'small': face.location = (4, -25, 7); aimat(face, (0, -17, 1.2)); face.data.energy = 520; face.data.color = hexc('#cfd6ff')
        if sc == 'face': face.location = (2.4, RY + 4.4, 3.4); aimat(face, (0, RY, 1.7)); face.data.energy = 210; face.data.color = hexc('#ffb8a8')
        if sc == 'grow': face.location = (2.0, RY - 2.8, 3.6); aimat(face, (0, RY, 1.6)); face.data.energy = 90; face.data.color = hexc('#ff9a80')
        if sc == 'take': back.location = (2.6, 14.5, 4.4); aimat(back, (0, 8.6, 1.2)); back.data.energy = 190
        if sc == 'end': back.location = (2.4, -23, 3.6); aimat(back, (0, -19.2, 1.4)); back.data.energy = 130
        for o in day: o.hide_render = d < .02 and sc != 'end'
        for i, o in enumerate(cl_):
            x, y, z, q = CP[i]; o.hide_render = d < .02; o.location = (x + .5 * math.sin(t * .4 + i), y + .8 * t, z); o.scale = (q, q, q); o.rotation_euler = (0, 0, math.atan2(y, x) + math.pi / 2)
        for i, o in enumerate(dark):  # storm clouds round its head while it grows
            o.hide_render = not big
            if big: a_ = i * .7 + t * .6; R = 15 + 8 * rnd(i); z = 26 + 7 * rnd(i + 4); o.location = (R * math.cos(a_), 4 + 5 * math.sin(a_), z); q = 1.7 + 1.3 * rnd(i + 8); o.scale = (q, q, q)
        for i, q in enumerate(sheep): x, y, w = SP[i]; q.pose(t, (x, y, 0), w, (.3, .05) if sc != 'walk' else (0, 0)); [setattr(o, 'hide_render', d < .02 or sc == 'end') for o in all_(q.e)]
        # --- lasers
        on = t < P['turn'] + .12
        for i, o in enumerate(rays):
            o.hide_render = dots[2 * i].hide_render = dots[2 * i + 1].hide_render = not on or sc in ('case', 'face')
            if on: z0 = 2.2 + 1.6 * i + 1.0 * math.sin(t * 1.7 + i * 2); z1 = 2.2 + 1.6 * i + 1.2 * math.sin(t * 1.3 + i * 3.1 + 1); yy = -1.9 - .12 * (i % 4); a_, b_ = V(-4.9, yy, z0) * k, V(4.9, yy, z1) * k; lay(o, [a_, b_], (.035 * k,)); dots[2 * i].location, dots[2 * i + 1].location = a_, b_
        # --- wow
        sh.set(t - P['grow'], (0, -2, 9), 26, .7); sh10.set(t - P['tenth'], (0, -2.2, 9.3), 7, .45); None
        bolt.set(t, [((-9, 5, 46), (-6, -1, 30)), ((10, 4, 46), (6, -1, 31)), ((-5, -2, 34), (3, -2, 24)), ((12, 0, 40), (4, -3, 12))] if big and (P['grow'] + .45 < t < P['grow'] + .75 or t > P['grow'] + 1.0) else [], .16); cam.set(t)
        bar.set(sc in ('grow', 'face', 'turn', 'walk', 'take'), 1., .05 * math.exp(-max(0, t - P['grab']) * 8) if sc == 'take' and t > P['grab'] else .08 * math.exp(-(t - P['grow']) * 8) if big else 0)
    return s, pose
def _e(u): u = cl(u); return u * u * (3 - 2 * u)
def aimat(o, at): o.rotation_euler = (V(at) - V(o.location)).to_track_quat('-Z', 'Y').to_euler()
_al = {}
def all_(e):
    if e.name not in _al: _al[e.name] = [x for x in [e, *e.children_recursive] if x.type != 'EMPTY']
    return _al[e.name]
def vis(e, on): [setattr(o, 'hide_render', not on) for o in all_(e)]
