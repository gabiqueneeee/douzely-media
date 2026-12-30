# A stranger knows every birthday in the app. A cake comes through the ceiling of the frog's bath, the raccoon comes out of it: row 214. Then 215, 216, 217, then row 1, the Earth. She makes a wish, blows, and the Sun goes out.
from cakeprops import *; from racprops import Sheep, binder; from cast import raccoon, frog; from warmprops import Sun
TX, FD, FAR = 100, V(40, -10, 0), V(300, 0, 0); SP = FAR + V(0, 0, 30); CK = V(.92, .34, .46); FR = V(-.95, .3, .0); HX = [-7.6, -3.8, 0, 3.8, 7.6]
KEYS = ('slam', 'pop', 'how', 'row', 'r215', 'r216', 'r217', 'rain', 'earth', 'blow', 'dark', 'wish', 'end')
def plan(F):
    P = {k: F.a(k) for k in KEYS}; P['over'] = F.b('end'); P['up'] = P['pop'] + .06; P['hat'] = P['how'] + .95; P['l215'] = P['r215'] + .16; P['l216'] = P['r216'] + .34; P['hit'] = P['rain'] + .72; P['floor'] = P['hit'] + .4; P['ehat'] = P['earth'] + .14
    P['puff'] = P['blow'] + .36; P['match'] = P['dark'] + .5; P['touch'] = P['over'] - .3; return P
def sounds(F):
    p = plan(F); o = [[0, 'wallbreak', {'gain': 1}], [0, 'boom', {'gain': 1.1}], [0, 'nuke', {'gain': .45}], [.03, 'plop', {'gain': .9, 'pitch': .6}], [.12, 'glass', {'gain': .25}], [.3, 'squeak', {'gain': .5}], [.55, 'plop', {'gain': .5, 'pitch': 1.3}], [.72, 'squeak', {'gain': .4, 'pitch': 1.2}]]
    o += [[p['up'], 'plop', {'gain': 1.1}], [p['up'], 'slide', {'gain': .5, 'dur': .2}], [p['up'], 'punch', {'gain': .6}], [p['up'] + .1, 'levelup', {'gain': .45}], [p['up'] + .1, 'choir', {'dur': 1.1, 'gain': .22}]]
    o += [[p['how'], 'swish', {'gain': .4}], [p['how'] + .02, 'heart', {'gain': .5}], [p['how'] + .55, 'heart', {'gain': .5}], [p['hat'], 'pop', {'gain': 1}], [p['hat'], 'squeak', {'gain': .5, 'pitch': 1.4}]]
    o += [[p['row'] + .2, 'boom', {'gain': .45, 'pitch': 1.1}], [p['row'] + .23, 'zoom', {'gain': .4, 'dur': .1}], [p['row'] + .3, 'doom', {'gain': .16, 'dur': 1.1}]]
    o += [[p['r215'], 'slidedown', {'gain': .5, 'dur': .16}], [p['l215'], 'boom', {'gain': .75}], [p['l215'], 'wallbreak', {'gain': .35}], [p['l215'] + .02, 'fart', {'gain': .5, 'pitch': 1.3}], [p['l215'] + .35, 'squeak', {'gain': .4}]]
    o += [[p['r216'], 'baa', {'gain': .5, 'to': .33, 'out': .02}], [p['l216'] - .16, 'slidedown', {'gain': .4, 'dur': .16}], [p['l216'], 'boom', {'gain': .7, 'pitch': 1.15}], [p['l216'], 'plop', {'gain': 1.1, 'pitch': .8}]] + [[p['l216'] + .3 + .16 * i, 'chew', {'gain': .8}] for i in range(3)]
    o += [[p['r217'], 'nuke', {'gain': .7}], [p['r217'], 'boom', {'gain': 1, 'pitch': .8}], [p['r217'], 'cityquake', {'gain': .25, 'to': 1.1, 'out': .02}], [p['r217'] + .02, 'choirbig', {'gain': .2, 'to': 1.05, 'out': .02}]]
    o += [[p['rain'], 'drums', {'gain': .5, 'dur': .7}], [p['rain'], 'riser', {'gain': .6, 'dur': .7}], [p['rain'], 'flutter', {'gain': .4, 'dur': .7}]] + [[p['rain'] + .11 * i, 'thud', {'gain': .5, 'pitch': 1 + .09 * i}] for i in range(6)] + [[p['hit'], 'slap', {'gain': 1.2}], [p['hit'], 'boom', {'gain': 1}], [p['hit'] + .03, 'plop', {'gain': 1, 'pitch': .7}], [p['floor'], 'pipe', {'gain': .5, 'pitch': .8, 'dur': .5}], [p['floor'], 'thud', {'gain': 1}], [p['floor'] + .16, 'thud', {'gain': .6}], [p['floor'] + .1, 'ringing', {'gain': .2, 'dur': .7}], [p['floor'] + .34, 'chew', {'gain': 1}], [p['floor'] + .52, 'chew', {'gain': 1}]]
    o += [[p['earth'], 'space', {'gain': .4, 'dur': 1.3}], [p['ehat'], 'plop', {'gain': 1}], [p['ehat'], 'boom', {'gain': .6, 'pitch': 1.2}], [p['ehat'] + .1, 'choir', {'gain': .4, 'dur': 1.1}]]
    o += [[p['blow'], 'rewind', {'gain': .5, 'dur': .36}], [p['blow'], 'wind', {'gain': 1.2, 'dur': .4, 'pitch': 1.6}], [p['puff'], 'wind', {'gain': 2.6, 'dur': .72, 'pitch': 1.2}], [p['puff'], 'sonic', {'gain': .8}], [p['puff'], 'boom', {'gain': .8}], [p['puff'], 'rumble', {'gain': .6, 'dur': .68}], [p['puff'] + .3, 'alarm', {'gain': .25, 'dur': .38, 'pitch': 1.2}]]
    o += [[p['match'], 'zip', {'gain': 1, 'dur': .22}], [p['match'] + .04, 'zap', {'gain': .12}], [p['match'] + .02, 'punch', {'gain': .5}], [p['wish'] + .25, 'space', {'gain': .3, 'dur': 1.3}], [p['wish'] + .26, 'heart', {'gain': .5}], [p['wish'] + .95, 'heart', {'gain': .4}]]
    o += [[p['end'], 'boom', {'gain': .8}], [p['end'] + .06, 'fart', {'gain': .35, 'pitch': 1.5}], [p['end'] + .55, 'cricket', {'gain': .5}], [p['end'] + 1.0, 'logo_mendmyapp', {'gain': .8}], [p['end'] + 1.05, 'cricket', {'gain': .4}], [p['over'] - .95, 'riser', {'gain': .75, 'dur': .95}], [p['over'] - .9, 'rumble', {'gain': .5, 'dur': .9}], [p['touch'], 'thunder', {'gain': .4, 'dur': .3}]]
    return o
def _e(u): u = cl(u); return u * u * (3 - 2 * u)
def carry(C, R):  # the raccoon, already posed near zero, goes somewhere else and gets another size
    for e in [C.body, C.head, *C.paws, *C.feet]: e.matrix_world = R @ e.matrix_world
    for o in C.arms + C.legs + C.tail: o.matrix_world = R
    C.tip.matrix_world = R @ Matrix.LocRotScale(C.tip.location, None, C.tip.scale)
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=(0, 0, 0)); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 8; sky = sky_(s)
    C, G = raccoon.make(), frog.make('gent', px=560); CA = Cake(); DU = Duck(); E = Planet(tuple(FAR)); SU = Sun(); CO = Coal(SU); BI = binder('ALL|USERS', '#1f6fd6'); bio = [x for x in BI.children]
    C.all(); G.all(); chat = empty('chat', C.hat, (0, 0, .28)); CHO = [hang(tube(.03, .2, (0, 0, .08), mat('#ffe04a', .4), bevel=.006), chat), hang(ball(1, (0, 0, .25), CA.fm), chat)]
    fh, FHO = party_hat(.95); fh.parent = G.head
    # ---- the bathroom
    def bath():
        W1 = tiles('#57b9b0', '#7fd0c4', size=.62); W2 = tiles('#57b9b0', '#7fd0c4', size=.62, ax=(1, 2)); FL = tiles('#f7ead2', '#2b4a6b', size=.7, ax=(0, 1), rough=.3)
        one('back', [(-4, 2.6, 0), (4, 2.6, 0), (4, 2.6, 5.2), (-4, 2.6, 5.2)], [(0, 1, 2, 3)], W1); [one('side', [(3.4 * d, -9, 0), (3.4 * d, 2.6, 0), (3.4 * d, 2.6, 5.2), (3.4 * d, -9, 5.2)], [(0, 1, 2, 3)], W2) for d in (-1, 1)]; one('floor', [(-4, -9, 0), (4, -9, 0), (4, 2.6, 0), (-4, 2.6, 0)], [(0, 1, 2, 3)], FL); box((8, .1, .16), (0, 2.55, 2.45), mat('#ff8a5a', .4), .03)
        n = 40; vs = []  # the ceiling, with a hole
        for i in range(n):
            q = 2 * math.pi * i / n; r = 1.45 + .32 * (rnd(i * 1.7) - .5); c = V(CK.x - .25, .45); w = V(math.cos(q), math.sin(q)); k = min(9 / max(.01, abs(w.x)), 9 / max(.01, abs(w.y))); vs += [(c.x + r * w.x, c.y + r * w.y, 5.2), (c.x + k * w.x, c.y + k * w.y, 5.2), (c.x + r * w.x * 1.05, c.y + r * w.y * 1.05, 5.55)]
        f = [(3 * i, 3 * i + 1, 3 * ((i + 1) % n) + 1, 3 * ((i + 1) % n)) for i in range(n)]; one('ceil', vs, f, mat('#fff1da', .8)); one('edge', vs, [(3 * i, 3 * ((i + 1) % n), 3 * ((i + 1) % n) + 2, 3 * i + 2) for i in range(n)], mat('#b06a45', .9))
        t = lathe('tub', [(0, .18), (.7, .18), (.86, .3), (.96, .6), (1.0, .98), (1.03, 1.03), (1.07, 1.03), (1.085, .98), (1.06, .94), (1.0, .92)], mat('#fffaf0', .12), 80); t.scale = (2.2, 1.2, 1); t.location = (0, .3, 0); b = lathe('band', [(.915, .4), (.945, .4), (.975, .58), (.955, .58)], mat('#ff7a1f', .3), 80); b.scale = (2.21, 1.21, 1); b.location = (0, .3, 0)
        for x in (-1.25, 1.25): blob('claw', [('b', (x, -.5, .14), (.17, .2, .15)), ('s', (x, -.45, .2), (x * .95, -.3, .42), .1, .07)], mat('#e9b23c', .2, .8), .025, 4)
        P_ = []
        for i in range(74):
            q = i * 2.399; r = .97 * math.sqrt((i + .5) / 74); x, y = 1.98 * r * math.cos(q), .3 + 1.0 * r * math.sin(q)
            if (x - CK.x) ** 2 + (y - CK.y) ** 2 < .62 or (x - FR.x) ** 2 + (y - FR.y) ** 2 < .1: continue
            k = .15 + .17 * rnd(i + 3); P_.append(('b', (x * 1.04, y, .98 + .1 * rnd(i)), (k, k, k * .9)))
        blob('foam', P_ + [('b', (-2.05, -.35, .95), (.26, .22, .2)), ('b', (-2.0, -.5, .72), (.17, .14, .2)), ('b', (.1, -.92, 1.0), (.25, .16, .15)), ('b', (.2, -.96, .8), (.13, .1, .2))], mat('#ffffff', .45), .045, 4)
        # a towel, a mirror, a shelf
        box((1.0, .06, .07), (-2.3, 2.5, 3.6), mat('#e9b23c', .2, .8), .02); blob('towel', [('s', (-2.62, 2.44, 3.55), (-2.62, 2.42, 2.75), .09, .1), ('s', (-2.4, 2.42, 3.58), (-2.4, 2.4, 2.7), .1, .11), ('s', (-2.15, 2.44, 3.55), (-2.15, 2.42, 2.8), .09, .1), ('s', (-1.98, 2.44, 3.55), (-1.98, 2.42, 2.76), .08, .1)], mat('#ff8a5a', .95), .035, 5)
        tube(.62, .08, (-.75, 2.52, 3.45), mat('#e9b23c', .2, .7), (math.pi / 2, 0, 0), .03); tube(.54, .03, (-.75, 2.46, 3.45), mat('#cfeaf0', .06, .5), (math.pi / 2, 0, 0), .01)
    _, BA = new(bath); foam = Drops(150, mat('#ffffff', .4), 2); fr = np.random.default_rng(4); fa, fk = fr.uniform(0, 6.283, 150), fr.uniform(.3, 1, 150); fv = np.stack([np.cos(fa) * fk * 4.6, np.sin(fa) * fk * 3.6 - 1.2, fr.uniform(2.5, 8.5, 150)], -1); fs_ = .035 + .12 * fr.uniform(0, 1, 150) ** 2.2
    ru = Rubble(44, (CK.x - .2, .2, 4.9), (2.6, .6), ('#fff1da', '#b06a45', '#ffe0b8', '#8a5a3c'), 5, 3.4, .05, 1.0, -1.0); cream = Drops(60, mat('#fff4e6', .4), 2); cr = np.random.default_rng(9); ca, ck = cr.uniform(0, 6.283, 60), cr.uniform(.3, 1, 60); cv = np.stack([np.sign(np.cos(ca)) * (1.0 + 2.2 * np.abs(np.cos(ca)) * ck), np.sin(ca) * ck * 1.6 + .5, cr.uniform(1.5, 4.6, 60)], -1); cs = .02 + .05 * cr.uniform(0, 1, 60)
    # ---- the village
    mini = small_cake(); pc = chute(); pc2 = chute(('#2aa7e0', '#fff6ea')); SH = Sheep(1); SHO = [o for o in SH.e.children_recursive if o.type != 'EMPTY']; HS = []
    def land():
        one('land', [(-120, -70, 0), (260, -70, 0), (260, 120, 0), (-120, 120, 0)], [(0, 1, 2, 3)], mat('#5cb648', .9)); box((60, 3.4, .06), (TX, -5.0, 0), mat('#e7cf9c', .9), 0)
        for x, y, r, h, c in ((TX - 30, 60, 26, 11, '#3f9a4e'), (TX + 8, 72, 34, 15, '#4aa858'), (TX + 46, 60, 26, 10, '#3f9a4e'), (FD.x - 24, 46, 22, 8, '#4aa858'), (FD.x + 8, 58, 30, 12, '#3f9a4e'), (FD.x + 36, 44, 20, 8, '#4aa858')): q = ball(1, (x, y, -1), mat(c, .95)); q.scale = (r, 12, h)
        for i, (x, y, k) in enumerate(((TX - 11.5, 6, 1.7), (TX - 5.6, 8, 2.0), (TX + 1.9, 9, 2.1), (TX + 6.0, 8, 1.8), (TX + 11.6, 6, 1.8), (FD.x - 5.2, 9, 1.8), (FD.x + 4.6, 7, 1.7), (FD.x + 9, 14, 2.0), (FD.x - 10, 14, 2.1))): tree((x, y, 0), k, ('#2f8a4a', '#3b9a4c')[i % 2], i)
        spots = [(FD.x + (rnd(i) - .5) * 15, -15 + 22 * rnd(i + 70)) for i in range(150)]; grass(spots, mat('#7cd05c', .9), .26)
        for i in range(50): x, y = FD.x + (rnd(i + 5) - .5) * 12, -14.5 + 14 * rnd(i + 33); ball(.075, (x, y, .16), mat(('#ffe04a', '#ff8fb4', '#ffffff')[i % 3], .6))
    _, LA = new(land)
    for i, x in enumerate(HX):
        e = empty('house', None, (TX + x, 0, 0)); c = ('#f4c04a', '#ff8a6a', '#fff0d2', '#8fd0e0', '#f59ac0')[i]; rc = ('#d9382c', '#26569b', '#ff6a2a', '#7a3f8c', '#2a9a78')[i]
        o = [box((3.0, 3.0, 3.4), (0, 0, 1.7), mat(c, .7), .12), one('rf', [(-1.95, -1.95, 0), (1.95, -1.95, 0), (1.95, 1.95, 0), (-1.95, 1.95, 0), (-1.95, 0, 1.7), (1.95, 0, 1.7)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat(rc, .6)), box((.5, .5, 1.1), (.9, .5, 4.7), mat('#a5583f', .8), .04), box((.86, .12, 1.25), (0, -1.5, .66), mat('#6a2f1c', .5), .2), ball(.05, (.28, -1.58, .66), mat('#ffd76a', .3, .5))]; o[1].location = (0, 0, 3.4); [hang(q, e) for q in o]
        ey = [Eye(e, (.66 * d, -1.42, 2.2), .46, c, size=.58) for d in (-1, 1)]; HS.append((e, ey, o + [x_ for q in ey for x_ in q.o.children_recursive if x_.type != 'EMPTY']))
    RN = []
    for i in range(44): m_ = twin(mini); p_ = twin((pc, pc2)[i % 2]); p_.parent = m_; RN.append((m_, p_))
    big = twin(mini); hero2 = twin(mini); hero2p = twin(pc); hero2p.parent = hero2; shm = twin(mini); ru2 = Rubble(40, (TX, 4, 2.2), (24, 3), ('#6b4a2c', '#5cb648', '#8a5f38'), 3, 13, .1, 3.0, 9); pf = Puff(26, '#fff6ea'); pf2 = Puff(12, '#fff6ea'); [vis([o], False) for o in (mini, pc, pc2)]
    # ---- space
    eh, EHO = party_hat(2.9, ('#ff5fa2', '#ffe04a', '#2aa7e0')); eh.parent = E.face; sh2, SHH = party_hat(1.25, ('#2aa7e0', '#ffffff', '#38b26a')); sh2.parent = SU.e; sh2.location = (.12, -.1, .95); sh2.rotation_euler = (.05, .2, 0)
    ck_ = [hang(ball(1, (1.75 * d, -1.75, -.55), mat('#2f8fe0', .45)), E.face) for d in (-1, 1)]; E.gob.data.materials.clear(); E.gob.data.materials.append(mat('#0a2c58', .6)); tng = ball(1, (0, -2.42, -1.05), mat('#e8706e', .5)); hang(tng, E.face)
    ebr = [hang(blob('ebr', [('s', (-.42, 0, 0), (0, 0, .1), .1, .13), ('s', (0, 0, .1), (.42, 0, 0), .13, .1)], mat('#0f4f96', .6), .04, 4), E.face) for _ in 'lr']
    am, ato = shine('#dff2ff', 1.3, .35); AIR = [ball(1, (0, 0, 0), am) for _ in range(46)]; [setattr(q, 'visible_shadow', False) for q in AIR]
    mt = tube(.022, 1.0, (0, 0, .5), mat('#e9c48a', .7), bevel=0); mtip = ball(.045, (0, 0, 1.0), mat('#c22a1c', .5)); hang(mtip, mt); fm, _ = shine('#ffa51e', 5); fm2, _ = shine('#fff3c0', 10); fl = [hang(ball(1, (0, 0, 1.0), fm), mt), hang(ball(1, (0, 0, 1.0), fm2), mt)]; MT = [mt, mtip, *fl]; mt.data.transform(Matrix.Translation((0, 0, .5))) ; mt.location = (0, 0, 0)
    [setattr(q, 'visible_shadow', False) for q in MT]
    pd = bpy.data.lights.new('mp', 'POINT'); pd.color = hexc('#ffb45e'); pd.shadow_soft_size = .12; ml = bpy.data.objects.new('mp', pd); bpy.context.collection.objects.link(ml)
    eyew = mat('#fffaf2', .12).node_tree.nodes['Principled BSDF'].inputs; eyew['Emission Color'].default_value = (1, .96, .88, 1)
    # ---- lights
    k1 = light((-3.0, -6.0, 4.6), (0, .2, 1.8), 330, 2.6, '#fff0dc'); k2 = light((3.1, -5.5, 2.4), (0, .2, 1.8), 95, 3, '#ffd9ec'); k3 = light((CK.x, .6, 7.2), (.4, .4, 1), 520, 1.6, '#fff6dc'); k4 = light((-2.6, 2.0, 4.6), (0, .2, 2), 120, 1.5, '#c9f2ff'); BL = [k1, k2, k3, k4]
    sd = bpy.data.lights.new('sun', 'SUN'); sd.angle = .06; sd.color = hexc('#fff0d2'); so = bpy.data.objects.new('sun', sd); bpy.context.collection.objects.link(so); so.rotation_euler = (RAD(48), 0, RAD(-32)); sl = light(SP + V(-5, -10, 7), SP, 0, 4, '#cfe0ff')
    # ---- cameras
    c_slam = lambda t: dict(at=(.1, -6.7 + .3 * t, .95), look=(-.12, .3, 2.45), lens=34.5, roll=-.03)
    def c_pop(t): u = _e((t - P['pop']) / .5); return dict(at=V(.5, -5.0, 1.75).lerp(V(.45, -4.5, 2.1), u), look=V(.62, .3, 1.75).lerp(V(.6, .3, 2.55), u), lens=36, roll=.03)
    def c_how(t): u = (t - P['how']) / 1.7; return dict(at=V(-.55, -3.6 + .35 * u, 1.7), look=V(-.83, .3, 1.72), lens=42, roll=-.03)
    def c_row(t): return dict(at=(CK.x - .15, -4.3, 2.8), look=(CK.x, .3, 2.85), lens=crash(t, P['row'] + .2, 36, 58, .1))
    c_215 = lambda t: dict(at=(TX - 1.2, -13.0, 1.6), look=(TX, 0, 3.6), lens=33, roll=.04)
    c_216 = lambda t: dict(at=FD + V(.5, -6.3 + .3 * (t - P['r216']), 1.0), look=FD + V(0, 0, 1.45), lens=38)
    c_217 = lambda t: dict(at=(TX - 1.5, -31 - 2.0 * (t - P['r217']), 1.8), look=(TX, 0, 9.6), lens=46, roll=-.03)
    def c_rain(t):
        r, h = knock(t - P['hit']); u = t - P['rain']; lk = FD + V(0, 6, 9.5) + V(0, 0, -1.2 * u); hz = FD + V(.12, -1.0, .72); q = cl(r); return dict(at=FD + V(.3, -5.6 - .5 * min(1, max(0, t - P['hit']) * 8) * 1, .42 + 1.0 * max(0, h)), look=lk.lerp(hz, q), lens=mix(24, 52, q), roll=(math.pi / 2 - .1) * r)
    def c_earth(t): u = (t - P['earth']) / 1.4; return dict(at=FAR + V(.3, -16.4 + .8 * u, -.3), look=FAR + V(.15, 0, .2), lens=40, roll=.02)
    def c_blow(t): u = (t - P['blow']) / 1.05; return dict(at=FAR + V(1.6, -17.5 + .6 * u, .6), look=FAR + V(1.35, 0, 2.0), lens=39, roll=-.05 + .05 * u)
    def c_dark(t): u = (t - P['dark']) / 1.7; return dict(at=FAR + V(.25, -10.6 + .3 * u, -.35), look=FAR + V(0, -5, -.55), lens=44)
    def c_wish(t): u = (t - P['wish']) / 1.6; return dict(at=FAR + V(.2, -10.2 + .6 * _e(u), .15), look=FAR + V(0, 0, -.5), lens=40)
    c_end = lambda t: dict(at=SP + V(.1, -11 + .15 * (t - P['end']), .5), look=SP + V(0, 0, .55), lens=38)
    cam = Cam([(P[k], f) for k, f in zip(KEYS, (c_slam, c_pop, c_how, c_row, c_215, c_216, c_217, c_rain, c_earth, c_blow, c_dark, c_wish, c_end))], [(0, 2.6, .5), (P['up'], .7, .2), (P['row'] + .24, .5, .15), (P['l215'], 1.8, .35), (P['l216'], .9, .25), (P['r217'], 3.0, .6), (P['hit'], 1.2, .2), (P['floor'], .5, .15), (P['ehat'], .5, .15), (P['puff'], 1.6, .8), (P['touch'], 1.6, .5)]); SPL = Splat(cam)
    tub = lambda t: math.exp(-t * 3.2) * math.cos(t * 17)
    def the_raccoon(t, sc):
        if sc in ('slam', 'how', 'r215', 'r216', 'r217', 'rain', 'blow'): return False
        vo = F.loud(t)
        for o in C.arms + C.legs + C.tail + [C.tip]: o.matrix_world = Matrix()
        if sc in ('pop', 'row'):
            u = track((P['up'], -2.0), (P['up'] + .2, 0, 'over'))(t); at = V(CK.x, CK.y, 1.36 + u); w = lambda x, y, z: at + V(x, y, z)
            if sc == 'pop': q = cl((t - P['up'] - .06) / .16); C.pose(t, at=at, turn=-.12, stretch=1 + .12 * math.exp(-max(0, t - P['up'] - .15) * 7) * math.cos((t - P['up']) * 22), head=(-.05, .02 + .04 * math.sin(t * 4), .06), mouth=vo, smile=1, lids=.95, brow=.8, look=(-.05, -.05), ears=.3, hands=(dict(at=w(-.72, -.45, 1.0 + .5 * q), way=(-.5, -.3, .8), up=(0, 1, .3)), dict(at=w(.72, -.45, 1.0 + .5 * q), way=(.5, -.3, .8), up=(0, 1, .3))))
            else: rd = 1 - cl((t - P['row'] - .16) / .07); C.pose(t, at=at, head=(0, -.16 * rd - .02, 0), mouth=vo * .8, wide=.85, smile=-.05, lids=mix(.62, .72, 1 - rd), look=(0, -.35 * rd), brow=-.1, awake=True, breath=.3, hands=(dict(at=w(-.34, -.66, .52), way=(.3, -.2, .8), long=1.4), dict(at=w(.34, -.66, .52), way=(-.3, -.2, .8), long=1.4)))
            BI.matrix_world = Matrix.Translation(w(0, -.86, .62)) @ Matrix.Rotation(-.12, 4, 'X') @ Matrix.Scale(.86, 4)
            return True
        # in space he is small and floats
        fl_ = .06 * math.sin(t * 2.2); O = V(0, 0, 0)
        if sc == 'earth': R = Matrix.Translation(FAR + V(-1.75, -5.2, -4.75 + fl_)) @ Matrix.Rotation(.45, 4, 'Z') @ Matrix.Scale(.95, 4); C.pose(t, at=O, head=(.35, .3, .08), look=(.35, .3), mouth=vo, smile=1, lids=.8, low=.3, brow=.9, hands=(None, dict(at=(.8, -.6, 1.35), way=(.7, -.3, .6), up=(0, 0, 1))))
        elif sc == 'dark': wh = cl((t - P['match'] - .1) * 5); R = Matrix.Translation(FAR + V(-.08, -5, -2.35 + fl_)) @ Matrix.Scale(.95, 4); C.pose(t, at=O, head=(.06, .08, .12 * wh), look=(.15 * wh, .22), mouth=vo * .7, wide=.75, smile=.5, lids=0 if abs(t - P['dark'] - .22) < .045 else track((P['dark'], 1.05), (P['match'], 1.05), (P['match'] + .12, .55), (P['match'] + .3, .95))(t), awake=t < P['match'], brow=1.0, hands=(dict(at=(-.62, -.72, .82), way=(.1, -.3, 1), up=(0, 1, .2)), None))
        elif sc == 'wish': R = Matrix.Translation(FAR + V(.2, -5.6, -2.95 + fl_)) @ Matrix.Rotation(math.pi - .2, 4, 'Z') @ Matrix.Scale(.95, 4); C.pose(t, at=O, head=(0, .35, 0), look=(0, .4), hands=(None, dict(at=(.75, -.5, 1.3), way=(0, -.3, 1))))
        else: ho = track((P['end'], 0), (P['touch'] - .75, 0), (P['touch'], 1, 'antic'))(t); R = Matrix.Translation(SP + V(-1.25, -2.6, -4.55 + fl_ + .12 * ho)) @ Matrix.Rotation(.35, 4, 'Z') @ Matrix.Scale(1.05, 4); C.pose(t, at=O, head=(.35, .1 + .25 * ho, .05), look=(.1, .0) if t < P['end'] + .9 else (.4, .35), smile=mix(-.6, .5, ho), tilt=.3 * (1 - ho), lids=1.0, brow=.8, awake=False, hands=(None, dict(at=V(.72, -.6, 1.0).lerp(V(.6, -.4, 1.42), ho), way=(.15, -.2, 1), up=(0, 1, 0), long=1.5)))
        carry(C, R); h = C.paws[0 if sc == 'dark' else 1].matrix_world; tip = h @ V(0, .2, 0); up = {'dark': V(.08, 0, 1), 'wish': V(.1, .1, 1)}.get(sc, V(.55, .4, 1)).normalized(); mt.matrix_world = Matrix.Translation(tip) @ V(0, 0, 1).rotation_difference(up).to_matrix().to_4x4() @ Matrix.Scale({'dark': .7, 'wish': .8}.get(sc, 1.35), 4); ml.location = tip + up * {'dark': .95, 'wish': 1.0}.get(sc, 1.55) + V(0, -.12, 0); return True
    def pose(t):
        sc = [k for k in KEYS if t >= P[k] - 1e-6][-1]; u = t - P[sc]; vo = F.loud(t); inb = sc in ('slam', 'pop', 'how', 'row'); vil = sc in ('r215', 'r216', 'r217', 'rain'); spc = not inb and not vil; dark = sc in ('dark', 'wish'); lit = t >= P['match']
        vis(BA, inb); vis(LA, vil); [vis(o, sc in ('r215', 'r217')) for _, _, o in HS]; vis(E.stars, spc); vis(CHO, sc in ('pop', 'row')); vis(FHO, sc in ('how',) and t >= P['hat'] - .1); vis(bio, sc == 'row'); [setattr(l, 'hide_render', not inb) for l in BL]; so.hide_render = not vil; sl.hide_render = not spc
        him = the_raccoon(t, sc); vis(C.all(), him); CHO[1].scale = (.045, .045, .1 * (1 + .2 * math.sin(t * 33)))
        LG = C.legs + [x for f_ in C.feet for x in f_.children_recursive if x.type != 'EMPTY'] + (C.tail + [C.tip])
        if inb: vis(LG, False)
        # the frog, who wears his jumper in the bath. Nobody mentions it
        G.show(inb and sc != 'row'); vis(G.legs + [x for f_ in G.feet for x in f_.children_recursive if x.type != 'EMPTY'], False)
        if inb:
            j = math.exp(-t * 4) if sc == 'slam' else 0
            if sc == 'slam': G.pose(t, at=FR + V(-.12 * cl(t * 9), 0, .28 * math.sin(math.pi * cl(t / .45))), turn=.22, head=(.35 * cl(t * 8), .1, -.12), look=(.45, .25) if t > .1 else (0, 0), lids=1.15, pupil=.5, mouth=.85 - .5 * cl((t - .5) * 3), wide=.7, smile=-.2, awake=True, hands=(dict(at=FR + V(-.75, -.45, 1.45 + .1 * j), way=(-.3, -.2, 1)), dict(at=FR + V(.5, -.62, 1.4 + .1 * j), way=(.2, -.2, 1))))
            else: h = cl((t - P['hat']) * 12); G.pose(t, at=FR, turn=.3, head=(.3, .12 - .1 * h * math.exp(-(t - P['hat']) * 6), .05), look=(.32, .3), lids=1.0, pupil=.8, mouth=vo * .8, smile=.05, wide=.85, brow=.5, hands=(dict(at=FR + V(-.5, -.75, 1.12), way=(.7, -.5, .1)), dict(at=FR + V(.42, -.8, 1.12), way=(-.7, -.5, .1))))
        q = cl(1 - (P['hat'] - t) / .1) if t < P['hat'] else 1; fh.location = (0, -.05, .42 + 1.6 * (1 - q)); fh.scale = (.95, .95, .95 * (1 - .4 * math.exp(-max(0, t - P['hat']) * 9) * math.cos((t - P['hat']) * 30) * (q >= 1))); fh.rotation_euler = (-.05, .1, 0)
        d = t; DU.set(t, (V(-.05 + .55 * d, -1.0 - 1.6 * d, 1.25 + 4.4 * d - 4.6 * d * d) if sc == 'slam' else V(-.02, -.62, 1.08 + .02 * math.sin(t * 3))), turn=.1 + (3.2 * d if sc == 'slam' else 0), roll=2.2 * d if sc == 'slam' else .05 * math.sin(t * 2.5), look=(.3, .3) if sc != 'slam' else (0, 0), on=inb and sc != 'row')
        u0 = t + .07; ru.set(u0 if sc == 'slam' else -1); foam.o.hide_render = sc != 'slam'; cream.o.hide_render = sc != 'pop'
        if sc == 'slam': X = np.array([CK.x - .2, .2, 1.1]) + fv * u0; X[:, 2] -= 4.9 * u0 * u0; foam.set(X, np.where(X[:, 2] < .02, 0, fs_ * min(1, u0 * 12)))
        if sc == 'pop': w = max(0, t - P['up']); X = np.array([CK.x, .3, 1.95]) + cv * w; X[:, 2] -= 4.9 * w * w; cream.set(X, np.where(X[:, 2] < .1, 0, cs * (w > 0)))
        # the cake, wherever it is
        ln = (0, 0, 0)
        if inb: CA.text('ROW 214'); CA.set(t, CK + V(0, 0, .05 * tub(t) if sc == 'slam' else 0), .86, .16 * tub(t) if sc == 'slam' else .05 * math.exp(-max(0, t - P['up']) * 6) * math.sin((t - P['up']) * 25) * (t > P['up']), tilt=(0, .05 * tub(t) if sc == 'slam' else .02, 0), lean=(.3 * math.sin(t * 20) * math.exp(-t * 3), 0, 0))
        elif sc == 'r215':
            CA.text('ROW 215'); w = t - P['l215']; sq = 1 if w < 0 else .4 + .16 * math.exp(-w * 8) * math.cos(w * 28); CA.set(t, V(TX, -.3, 5.1 * sq - .75 + (0 if w >= 0 else 60 * -w)), 1.75, 0 if w < 0 else .22 * math.exp(-w * 6) * math.cos(w * 26), wide=None, tilt=(0, .03, 0))
        elif sc in ('r216', 'rain'):
            CA.text('ROW 216'); w = t - P['l216']; CA.set(t, FD + V(0, .3, 0 if w >= 0 else 55 * -w), 1.15, 0 if w < 0 else .06 + .26 * math.exp(-w * 7) * math.cos(w * 26), tilt=(0, .03 * math.sin(t * 9), 0), on=True)
        elif sc == 'r217': CA.text('ROW 217'); CA.set(t, V(TX, 15, 0), 10.6, .3 * math.exp(-u * 4.5) * math.cos(u * 17), tilt=(0, .02 * math.exp(-u * 3) * math.sin(u * 14), 0))
        elif sc == 'earth': CA.text('ROW 1'); CA.set(t, FAR + V(1.25, -4.6, -5.3 + .05 * math.sin(t * 2)), 1.4, 0)
        elif sc == 'blow':
            CA.text('ROW 1'); g = cl((t - P['puff']) / .12); CA.set(t, FAR + V(3.15 + .1 * g, -2.9, .75 + .15 * g), .82, 0, tilt=(-.1, .12 * g, 0), fire=1 - cl((t - P['puff'] - .1) / .1), lean=(-.8 * cl(u / .3) * (1 - g) + 2.2 * g, 0, .3 * g))
        else: CA.set(t, (0, 0, -99), on=False)
        vis(SHO, sc in ('r216', 'rain'))
        # houses with faces, one sheep
        if vil:
            for i, (e, ey, o) in enumerate(HS):
                w = t - P['l215']; me_ = i == 2 and w > 0; sq = 1 if not me_ else .4 + .16 * math.exp(-w * 8) * math.cos(w * 28); e.scale = (1 + (1 - sq) * .28, 1 + (1 - sq) * .2, sq); lk = (0, .5) if i == 2 else ((.5 if i < 2 else -.5), .1) if sc != 'r217' else (.2 * (2 - i), .1); jp = (1.5 * (4 * cl(u / .5) * (1 - cl(u / .5))) + .3 * abs(math.sin(math.pi * cl((u - .5) / .3))) if sc == 'r217' else .22 * (i != 2)) * 1. if sc == 'r217' else .22 * abs(math.sin(max(0, w) * 13)) * math.exp(-max(0, w) * 5) * (i != 2); e.location = (TX + HX[i], 0, jp)
                for q in ey: q.set(*(lk if w > -.1 or i == 2 else (0, 0)), 1.1 if w > -.12 else .6, 0, 0, .55 if w > 0 else 1.)
            w = t - P['l216']; sg = cl(w * 9)
            if sc == 'r216': SH.pose(t, FD + V(0, .1 - .2 * sg, 0), 0, look=(0, .5) if w < 0 else (0, .02), chew=0 if w < .22 else 1, up=1.6 * cl(u * 7) * (w < 0)); SH.h.location = V(0, -.72 - .42 * sg, .95 - .38 * sg)
            elif sc == 'rain': SH.pose(t, FD + V(0, -.1, 0), .05, look=(0, 0), chew=1); SH.h.location = V(0, -1.14, .57)
        ru2.set(u + .05 if sc == 'r217' else -1); pf.set(u + .06 if sc == 'r217' else -1, (TX, 5, 1.0), (0, -1, .4), 1.0, 17); pf2.set(t - P['l215'] if sc == 'r215' else t - P['l216'] if sc == 'r216' else -1, (TX, -2.0, .2) if sc == 'r215' else FD + V(0, -.9, .2), (0, -.8, .3), .32 if sc == 'r215' else .2, 3.4 if sc == 'r215' else 1.7)
        vis([big, shm], False)
        for i, (m_, p_) in enumerate(RN):
            on = sc == 'rain'; vis([m_, p_], on)
            if on: dy = 3 + 46 * rnd(i + 3) ** 1.5; x = (rnd(i * 1.7 + 9) - .5) * (4 + dy * .72); z = 2.5 + (dy * 1.1 + 6) * ((rnd(i * 2.3 + 1) - .22 * u * (12 / (dy + 6))) % 1.); m_.location = FD + V(x, dy - 3, z); a_ = .22 * math.sin(t * 2.4 + i); m_.rotation_euler = (.1 * math.sin(t * 2 + i), a_, i); m_.scale = (1.1,) * 3
        w = (t - P['rain']) / (P['hit'] - P['rain']); on = sc == 'rain' and w < 1; vis([hero2], on); vis([hero2p], on and w < .75)
        if on: q = w ** 1.6; cp = cam_at(t); hero2.location = (FD + V(1.6, 4.0, 11)).lerp(cp + V(0, .55, -.55), q); hero2.rotation_euler = (1.9 * q, .4 * (1 - q), t * 2); hero2.scale = (1.0 - .45 * q,) * 3
        # space
        ea = sc in ('earth', 'blow', 'dark', 'wish'); E.set(t, t - 1.2); vis(E.all, ea); vis(E.stars, spc); vis([E.moon, *E.moon.children, E.lips, *[o for o, _ in E.ring.r]], False); vis(EHO, ea and t > P['ehat'] - .16); vis(ck_, sc == 'blow'); vis([tng], sc == 'wish'); vis(ebr, ea); E.sun.hide_render = E.rim.hide_render = not ea; vis([E.gob], ea); vis(MT, spc and sc not in ('earth', 'blow') and (lit or sc == 'end') ); ml.hide_render = not (spc and lit)
        if ea:
            w = t - P['ehat']; dz = 0 if w >= 0 else 14 * -w; sq = .3 * math.exp(-max(0, w) * 8) * math.cos(w * 30) * (w > 0); eh.location = (.35, -.35, 2.45 + dz); eh.rotation_euler = (.12, .14, 0); eh.scale = (2.9 * (1 + .3 * sq), 2.9, 2.9 * (1 - sq)); lk, op, tl, pu, bu, bf = (0, -.3), .95, 0, 1., .5, 0
            E.face.rotation_euler = (0, 0, 0); E.gob.location = (0, -2.1, -.85); gs = (.3, .62, .1)
            if sc == 'earth': k = cl((w - .12) * 5); lk = (0, .45) if w < .1 else (.02, -.45); op = 1.08; pu = 1 + .4 * k; tl = .3 * k; bu = 1.2; gs = (.55 * k + .1, .62, .12 + .22 * k); bf = -.5 * k
            elif sc == 'blow': inh = _e(u / .34); g = cl((t - P['puff']) / .06); E.face.rotation_euler = (-.36 * inh, 0, .62 * inh); lk = (.15, .2); op = 1.0 - .75 * g; bu = .8 - .4 * g; bf = .6 * g; o_ = mix(.2 + .32 * inh, .17, g); gs = (o_, .7, o_ * 1.05); E.gob.location = (0, -2.12 - .14 * g, -.8)
            elif sc == 'dark': lk = track((P['dark'], (0, 0)), (P['match'], (0, 0)), (P['match'] + .15, (-.05, -.42), 'over'))(t); op = 1.05 * (1 - (abs(u - .38) < .045)); pu = 1.0; bu = .4; gs = (.2, .62, .05)
            elif sc == 'wish': v = t - P['wish']; lk = track((0, (-.12, -.38)), (.24, (-.12, -.38)), (.42, (0, 0)))(v); op = track((0, .8), (.2, .78), (.4, .62))(v); bu = -.1; bf = .3; m = vo; gs = (.3 + .22 * m, .62, .05 + .42 * m); E.face.rotation_euler = (-.03 * m, 0, 0); tng.scale = (.22, .15, .12 * m + .001)
            for e in E.eyes: e.set(*lk, op, tl, .0, pu)
            E.gob.scale = tuple(max(.01, x) for x in gs)
            for b, d in zip(ebr, (-1, 1)): b.location = (1.02 * d, -2.56 + .1 * bu, 1.48 + .2 * bu); b.rotation_euler = (-.35, .35 * bf * d, 0)
            pk = 0 if sc != 'blow' else mix(_e(u / .34), .75, cl((t - P['puff']) * 3)); [setattr(q, 'scale', (.62 * pk + .01, .6 * pk + .01, .55 * pk + .01)) for q in ck_]
            E.sun.data.energy = 0 if dark else 5200; E.rim.data.energy = 0 if dark else 2600; E.sun.location = FAR + (V(-9, -10, 9) if sc == 'earth' else V(7, -9, 12))
            E.o.rotation_euler = (0, 0, .5)
        tp = P['blow'] + .95; coal = sc == 'end' and t < P['touch']; son = sc in ('earth', 'blow', 'end'); vis(SU.o, son); vis(SU.arm if isinstance(SU.arm, list) else [SU.arm], False); vis([o for o in SU.hand.children_recursive if o.type != 'EMPTY'], False); vis(SHH, son)
        g = cl((t - P['puff'] - .16) / .4) if sc == 'blow' else 0; fk = 1 - .55 * g + .25 * g * math.sin(t * 60)
        if sc == 'earth': SU.pose(t, FAR + V(3.3, 7, 7.0), 1.6, (-.3, -.35), .8, .25, 0, fan=False)
        elif sc == 'blow': SU.pose(t, FAR + V(3.0 + .45 * g + .05 * math.sin(t * 70) * g, .5, 6.6 + .25 * g), 1.65 * (1 - .12 * g), (-.45, -.4), .8 + 2.2 * cl(g * 4), .3 + .6 * cl(g * 4), .15, fan=False)
        elif sc == 'end': SU.pose(t, SP + V(.35, 0, -1.05), 1.6 if coal else 1.6 + 1.6 * (t - P['touch']) ** .8, (0, 0) if t < P['end'] + 1.25 else (-.45, -.4), .52 if coal else 1.1, 0 if coal else .6, .0, fan=False)
        SU.b.active_material.node_tree.nodes['Emission'].inputs[1].default_value = 1.05 * fk if not (sc == 'end' and not coal) else 1.6; SU.to2(1.1 * fk); vis([SU.b] + [o for o in SU.r.children if o not in CO.o] + SU.ck, son and not coal); vis(SU.sw, False); CO.show(coal); CO.smoke(t, SP + V(.5, -.6, .45), .95, coal)
        if sc == 'blow': SU.r.scale = (1 - .5 * g, 1, 1 - .5 * g); SU.r.rotation_euler = (0, t * .35 + .3 * g * math.sin(t * 50), 0)
        else: SU.r.scale = (1, 1, 1)
        mo = FAR + V(1.75, -2.2, .3); to = FAR + V(3.3, .2, 6.4)
        for i, q in enumerate(AIR):
            w = (t - P['puff']) * 2.6 - 1.15 * rnd(i); w = w % 1.15 if w > 0 else w; on = sc == 'blow' and w > 0; q.hide_render = not on
            if on: r = .25 + 1.15 * w; an = i * 2.4 + w * 5; q.location = mo.lerp(to, w) + V(math.cos(an) * r, 0, math.sin(an) * r * .5) * rnd(i + 5); z = .05 + .13 * rnd(i + 8); q.scale = (z, z, z * 3.4); q.rotation_mode = 'QUATERNION'; q.rotation_quaternion = V(0, 0, 1).rotation_difference(to - mo)
        z = (cl((t - P['match']) / .08) * (1 + 1.3 * math.exp(-(t - P['match']) * 9)) if lit else 0) if sc != 'end' else 1; f_ = 1 + .12 * math.sin(t * 29) + .08 * math.sin(t * 43); [setattr(o, 'scale', (a_ * z * f_ + .001, a_ * z * f_ + .001, b_ * z * f_ + .001)) for o, a_, b_ in zip(fl, (.075, .04), (.17, .09))]; [setattr(o, 'location', (0, 0, 1.0 + b_ * z)) for o, b_ in zip(fl, (.12, .08))]
        pd.energy = (70 if sc == 'dark' else 190 if sc == 'wish' else 60) * z * f_; eyew['Emission Strength'].default_value = (.75 if t < P['match'] else .12) if dark else 0
        sl.data.energy = 1700 if coal else 0; sl.location = SP + V(-5, -10, 6)
        # light and sky
        if inb: sky(hexc('#9fdcff'), hexc('#4fb0f5'), 1.1, hexc('#dff3ff'), .38)
        elif vil: sky(hexc('#d6f3ff'), hexc('#3f9ff0'), 1.0, hexc('#cfe4ff'), .5)
        elif sc == 'end' and not coal: w = cl((t - P['touch']) / .25); sky(mix((0, 0, .004), hexc('#ffd658'), w), mix((0, 0, .008), hexc('#ffb52e'), w), 1.0 + .9 * w, hexc('#ffe9b0'), .3 + 1.2 * w)
        else: sky((0, 0, .004), (0, 0, .008), 1, hexc('#8fa0d8'), .0 if dark else .16 if sc != 'end' else .12)
        sd.energy = 3.2; cam.set(t); SPL.set(t - P['hit'] if sc == 'rain' else -1)
    def cam_at(t): return V(c_rain(t)['at'])
    return s, pose
