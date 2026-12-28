# Version 47. Every version is a slab, 47 slabs are a tower, one comma is too much. The tower falls round the whole Earth and its last page lands on the key: online! "Oh. Typo."
from racprops import *; from cast import sloth, snail
FAR = (300, 0, 0); N, W, D, H = 47, 3.3, 2.1, .56; TOP = N * H; PY = -6.2; PZ = 1.55  # the desk with the key: where, how high
NAMES = ['final', 'final_2', 'final_OK', 'FINAL', 'final_FINAL', 'final_new', 'use_this_one', 'final_v8', 'no_this_one', 'final_real', 'final_v11', 'last_final', 'final_final2', 'final_blue', 'final_blu', 'final_v16', 'final_sorry', 'really_final', 'final_v19', 'final_pls', 'FINAL!!', 'final_copy', 'final_copy2', 'final_v24', 'ok_final', 'final_v26', 'final_final3', 'final_new2', 'the_one', 'final_v30', 'final_again', 'final_v32', 'last_one', 'very_final', 'final_v35', 'final_mon', 'final_tue', 'final_wed', 'FINALLY', 'final_v40', 'final_v41', 'final_hmm', 'final_v43', 'this_is_it', 'final_v45', 'final_v46', 'FINAL_FINAL']
COL = ['#ff5a3c', '#fff6e6', '#ffb400', '#18a999', '#fff6e6', '#6c5ce7', '#ff7fb0', '#2f8fe8']
def plan(F):
    P = {k: F.a(k) for k in ('top', 'drop', 'desk', 'moon', 'comma', 'lean', 'ride', 'whip', 'belt', 'land', 'oh', 'typo', 'end')}; P['dot'] = P['comma'] + .45; P['go'] = P['lean'] + .12; P['bye'] = P['lean'] + .5; P['bonk'] = P['belt'] + .85; P['thunk'] = P['land'] + .2; P['tip'] = P['land'] + .78; P['live'] = P['land'] + 1.12; P['lift'] = P['end'] + .38; P['off'] = P['end'] + .62; P['v48'] = P['end'] + 1.85; P['over'] = F.b('end'); return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {}], [0, 'wallbreak', {'gain': .5}], [.0, 'slap', {'gain': .8}], [.06, 'choirbig', {'gain': .34, 'to': 1.1, 'out': .02}]]
    o += [[p['drop'], 'swish', {'gain': .7}], [p['drop'] + .1, 'slidedown', {'dur': 1.5, 'gain': .5}], [p['drop'], 'jet', {'from': .2, 'to': 1.6, 'gain': .35, 'out': .1}]] + [[p['drop'] + .22 + 1.12 * (i / 22) ** .75, 'paper', {'pitch': 1.3 - .03 * i, 'gain': .5}] for i in range(22)] + [[p['desk'], 'punch', {'gain': .7}], [p['desk'] + .25, 'cricket', {'gain': .5}]]
    o += [[p['moon'], 'heart', {'gain': .5}], [p['moon'] + .5, 'squeak', {'pitch': .55, 'gain': .35}], [p['moon'] + .62, 'heart', {'gain': .6}], [p['moon'] + 1.24, 'heart', {'gain': .8}], [p['moon'] + .1, 'choir', {'dur': 1.75, 'gain': .16}], [p['comma'], 'heart', {'gain': .9}], [p['dot'], 'tick', {'gain': 1.5}]]
    o += [[p['go'], 'creak', {'pitch': .55, 'gain': 1.3}], [p['go'] + .3, 'creak', {'pitch': .7, 'gain': 1.3}], [p['go'] + .2, 'rumble', {'dur': .75, 'gain': .8}], [p['go'], 'doom', {'gain': .8, 'dur': .9}], [p['bye'], 'slide', {'gain': .5, 'dur': .4, 'pitch': 1.3}]]
    o += [[p['ride'], 'boom', {'gain': .7}], [p['ride'], 'jet', {'from': .1, 'to': 1.25, 'gain': .9, 'out': .01}], [p['ride'] + .02, 'riser', {'dur': 1.12, 'gain': .7}], [p['ride'], 'drums', {'dur': 1.1, 'gain': .45}]]
    o += [[p['whip'], 'nuke', {'gain': 1}], [p['whip'], 'sonic', {'gain': .7}], [p['whip'], 'cityquake', {'to': 1.8, 'gain': .4, 'out': .02}]] + [[p['whip'] + 1.8 * (i / 34) ** .72, 'slap', {'pitch': .6 + .028 * i, 'gain': .55}] for i in range(34)] + [[p['belt'], 'swish', {'gain': .7}], [p['bonk'], 'pipe', {'pitch': .7, 'gain': 1.2, 'dur': .5}], [p['bonk'], 'boom', {'gain': 1}], [p['bonk'] + .1, 'squeak', {'gain': .5, 'pitch': .8}]]
    o += [[p['land'], 'slidedown', {'dur': .2, 'gain': .5, 'pitch': 1.6}], [p['thunk'], 'punch', {'gain': 1}], [p['tip'] + .02, 'creak', {'pitch': 1.4, 'gain': .5}], [p['live'], 'tick', {'gain': 1.2}], [p['live'], 'punch', {'gain': .8}], [p['live'] + .03, 'levelup', {'gain': .8}], [p['live'] + .12, 'choir', {'dur': 1.2, 'gain': .35, 'pitch': 1.5}], [p['live'] + .05, 'slap', {'gain': .5}]]
    o += [[p['oh'], 'swish', {'gain': .5}], [p['oh'] + .02, 'punch', {'gain': .45}], [p['oh'] + .75, 'chew', {'gain': .3}], [p['typo'] + .64, 'cricket', {'gain': .7}]]
    o += [[p['end'], 'cloth', {'gain': .6}], [p['lift'], 'swish', {'gain': .7}], [p['off'], 'logo_fivedaysite', {'gain': .7}], [p['off'], 'drop', {'gain': .8}], [p['off'] + .02, 'punch', {'gain': .9}], [p['off'] + .55, 'slidedown', {'dur': .6, 'gain': .3, 'pitch': .8}], [p['v48'], 'slap', {'gain': .8}], [p['v48'], 'punch', {'gain': .9}], [p['over'] - .75, 'riser', {'dur': .75, 'gain': .6}], [p['over'] - .8, 'rumble', {'dur': .8, 'gain': .4}]]
    return o
def kids(e): return [o for o in e.children_recursive if o.type != 'EMPTY']
def vis(objs, on): [setattr(o, 'hide_render', not on) for o in objs]
class Moon:  # it had only just come back
    def __init__(s):
        s.e = empty('moon'); G = '#e4dfd2'; hang(ball(1, (0, 0, 0), mat(G, .85)), s.e); c = mat('#c3bcab', .95); [hang(ball(q, V(x, -y, z).normalized() * (1.02 - q * .8), c), s.e) for x, y, z, q in ((-.75, .5, .55, .2), (.1, .5, .95, .17), (.95, .45, .2, .15), (.6, .55, -.75, .21), (-.9, .4, -.35, .16), (-.35, .5, -.95, .13))]
        s.eyes = [Eye(s.e, (.34 * d, -.82, .16), .27, G, size=.6) for d in (-1, 1)]; s.m = hose('m', mat('#6d6556', .5), 10, s.e); s.o = kids(s.e)
    def set(s, at, size, look=(0, 0), lids=.9, smile=1, turn=0, pupil=1, stretch=1): s.e.location = at; s.e.scale = (size * stretch, size, size / stretch ** .5); s.e.rotation_euler = (0, turn, 0); [e.set(*look, lids, .3, 0, pupil) for e in s.eyes]; lay(s.m, [(.17 * a, -1.0, -.32 - smile * .06 * math.cos(a * 1.5)) for a in [-1 + i * .25 for i in range(9)]], (.022,))
class Page:  # page 47, a stone tablet of a website. Its origin is the middle of its lower edge
    def __init__(s):
        s.e = empty('page'); K = mat('#1c1d26', .5); O = [box((1.62, .16, 1.24), (0, 0, .62), mat('#fffaf0', .45), .06), box((1.5, .02, .16), (0, -.082, 1.13), mat('#2f8fe8', .4), .01)] + [ball(.034, (-.66 + .1 * i, -.095, 1.13), mat(c, .3)) for i, c in enumerate(('#ff5a4a', '#ffc53a', '#45d06a'))]
        s.t = words('WELCMOE', .235, (-.06, -.09, .87), K, depth=.012); O += [s.t, box((.66, .02, .44), (-.36, -.082, .42), mat('#ffb400', .5), .02), box((.6, .016, .05), (.36, -.082, .58), mat('#b9b6ad', .6), .005), box((.6, .016, .05), (.36, -.082, .48), mat('#b9b6ad', .6), .005), box((.42, .02, .13), (.27, -.082, .28), mat('#ff5a3c', .4), .03), words('CLICK', .08, (.27, -.1, .28), mat('#ffffff', .5, 0, .3), depth=.004)]
        s.h = ball(.075, (-.36, -.09, .42), mat('#fff6e6', .5)); O.append(s.h); s.k = blob('comma', [('b', (0, 0, 0), (.034, .026, .034)), ('s', (.012, 0, -.012), (-.02, 0, -.075), .02, .008)], mat('#e8331f', .3), .006, 2); O.append(s.k); s.k.location = (.64, -.11, .82); [hang(o, s.e) for o in O]; s.o = kids(s.e)
    def set(s, M, comma=1): s.e.matrix_world = M; s.k.scale = (max(.001, comma * 1.5),) * 3
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=(0, 0, 0)); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 10; sky = sky_(s); seq = ('top', 'drop', 'desk', 'moon', 'comma', 'lean', 'ride', 'whip', 'belt', 'land', 'oh', 'typo', 'end')
    n0 = set(bpy.data.objects); G = mat('#3d9c3c', .9); one('ground', [(-260, -160, 0), (260, -160, 0), (260, 300, 0), (-260, 300, 0)], [(0, 1, 2, 3)], G)
    for x, y, w, l, r in ((0, -11.5, 200, 3.2, 0), (0, 14, 200, 3, 0), (13, 0, 3, 200, 0), (-13, 0, 3, 200, 0), (30, 0, 3, 200, 0), (-30, 0, 3, 200, 0), (0, 34, 200, 3, 0), (0, -30, 200, 3, 0)): box((w, l, .06), (x, y, .02), mat('#d9c79a', .9), 0)
    # the town
    T = []
    for i in range(6):
        c = ('#fff2dc', '#ffd9a8', '#bfe3f2', '#ffc9c0', '#f6e08a', '#d8f0c8')[i]; r = ('#e2553d', '#c8432f', '#e2553d', '#4a6fb0', '#c8432f', '#7a5bb8')[i]; b = box((2.6, 2.4, 2.2), (0, 0, 1.1), mat(c, .7), .08); bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=2.25, depth=1.4, location=(0, 0, 2.9), rotation=(0, 0, math.pi / 4)); k = bpy.context.object; k.data.materials.append(mat(r, .6)); w = [box((.5, .06, .6), (x, -1.2, 1.2), mat('#3f6fa8', .2), .03) for x in (-.7, .7)]; T.append([b, k, *w])
    spots = [(x * 3.9 + 1.3 * (rnd(x * 7 + y) - .5), y * 4.4 + (rnd(x + y * 9) - .5)) for x in range(-13, 14) for y in range(-6, 16)]; spots = [(x, y) for x, y in spots if not (abs(x) < 8 and -13 < y < 7) and all(abs(abs(x) - q) > 2.9 for q in (13, 30)) and all(abs(y - q) > 2.9 for q in (-11.5, 14, 34)) and y > -26]
    for i, (x, y) in enumerate(spots):
        q = T[int(rnd(i * 3.3) * 6)]; k = .85 + .5 * rnd(i + 4)
        if rnd(i + 90) < .2: tree((x, y, 0), .9 + .7 * rnd(i), ('#3f9a3a', '#2f8a4d')[i % 2], i) if i % 2 else None; continue
        for o in q: c = twin(o); c.location = V(x, y, 0) + V(o.location) * k; c.scale = (k, k, k)
    for q in T: [setattr(o, 'location', V(o.location) + V(0, 0, -60)) for o in q]
    [setattr(ball(1, (x, y, -6), mat(c, .95)), 'scale', (w, 14, h)) for x, y, w, h, c in ((-60, 96, 42, 17, '#3f8f5a'), (10, 104, 50, 13, '#4a9a63'), (70, 98, 44, 20, '#3a8656'), (-110, 90, 40, 22, '#35804f'), (120, 92, 40, 16, '#4a9a63'))]
    box((2.6, 14, .05), (0, -13.6, .04), mat('#e8d3a4', .9), 0)
    # his office: the roof gave up long ago
    C = mat('#ffe9c4', .7); R = mat('#d8432e', .55); [box((1.5, 4.6, 4.0), (2.75 * d, .2, 2.0), C, .1) for d in (-1, 1)]; box((7.0, .3, 4.0), (0, 2.3, 2), C, .05); box((4.2, .3, 1.0), (0, -1.75, 3.5), C, .05)
    for d in (-1, 1): box((2.3, 5.4, .3), (3.05 * d, .2, 4.45), R, .08, (0, .5 * d, 0)); box((.7, .1, .9), (2.75 * d, -2.15, 2.1), mat('#3f6fa8', .15), .05); box((.9, .12, .1), (2.75 * d, -2.2, 1.6), mat('#ffffff', .5), .02)
    for i in range(9): box((.9 + .5 * rnd(i), .5, .16), ((-1 if i % 2 else 1) * (1.95 + .25 * rnd(i + 4)), -1.6 + .5 * i, 4.9 + .5 * rnd(i + 2)), R, .04, (.5 * rnd(i + 7), (1 if i % 2 else -1) * (-.9 + .5 * rnd(i + 1)), rnd(i + 3)))
    [tree((x, y, 0), k, c, i) for i, (x, y, k, c) in enumerate(((-6, -3.4, 1.3, '#3f9a3a'), (6.2, -2.6, 1.5, '#2f8a4d'), (-7.6, 3, 1.6, '#4aa83f')))]
    grass([((rnd(i) - .5) * 15, -13.5 + 11 * rnd(i + 40)) for i in range(200) if not abs((rnd(i) - .5) * 15) < 2.6 or rnd(i + 40) < .3], mat('#4aa83f', .9), .3); world = [o for o in set(bpy.data.objects) - n0 if o.type != 'EMPTY']
    # the desk with the key and the board that says how it is going
    n0 = set(bpy.data.objects); box((4.3, 1.9, PZ - .2), (0, PY, (PZ - .2) / 2), mat('#2b3450', .5), .1); box((4.5, 2.1, .2), (0, PY, PZ - .1), mat('#f2b266', .45), .05); pan, pto = glow('#2a0d0d', 1.); box((3.5, .06, .74), (0, PY - .97, .78), pan, 0); box((3.7, .05, .94), (0, PY - .95, .78), mat('#0f1220', .4), .04); led, lto = glow('#ff3b2a', 3.); tx = words('NOT ONLINE', .5, (0, PY - 1.01, .77), led, depth=0); tx.data.resolution_u = 3
    KEY = V(.32, PY + .3, PZ + .42); k = empty('key', None, KEY); red = own('#e8331f', .3); box((2.5, 1.25, .14), (KEY.x, KEY.y, PZ + .05), mat('#1d2233', .4), .05); hang(box((2.25, 1.0, .42), (0, 0, -.2), red, .1), k); words('PUBLISH', .3, (0, -.515, -.2), mat('#ffffff', .5, 0, .35), parent=k); desk = [o for o in set(bpy.data.objects) - n0 if o.type != 'EMPTY']
    # the versions
    n0 = set(bpy.data.objects); SL = []
    for i in range(N):
        e = empty('v'); h = COL[(i * 3 + i // 5) % 8]; b = box((W, D, H - .03), (0, 0, 0), mat(h, .5), .09) if i < 1 else SL[0][1].copy()
        if i: b.data = SL[0][1].data.copy(); b.data.materials.clear(); b.data.materials.append(mat(h, .5)); bpy.context.collection.objects.link(b)
        hang(b, e); hang(words(NAMES[i], .4 if len(NAMES[i]) < 12 else .36, (0, -D / 2 - .004, -.01), mat('#1c1d26' if h in ('#fff6e6', '#ffb400', '#ff7fb0') else '#ffffff', .5), depth=.008), e); SL.append((e, b))
    J = [(V(.26 * (rnd(i + 2) - .5) + .1 * math.sin(i * .7), .2 * (rnd(i + 8) - .5), 0), .16 * (rnd(i + 5) - .5)) for i in range(N)]; J[-1] = (V(0, 0, 0), 0); slabs = [o for e, _ in SL for o in kids(e)]
    # air
    Wc = mat('#ffffff', .85); cl0 = blob('cloud', [('b', (0, 0, 0), (1.5, .8, .7)), ('b', (1.3, .1, -.1), (1.0, .7, .5)), ('b', (-1.3, 0, -.12), (1.1, .7, .5)), ('b', (.4, 0, .5), (.9, .6, .55))], Wc, .13, 6); CP = [(-4.6, 2.5, 21), (4.8, 3, 17), (-5, 1.5, 12.5), (5.2, .5, 9.5), (-7, 6, 26), (7, 7, 24.5), (-12, 14, 19), (13, 16, 22), (-22, 24, 27), (24, 30, 17), (3.4, 6, 30)]; clouds = [cl0] + [twin(cl0) for _ in CP[1:]]; fast = [twin(cl0) for _ in range(12)]
    pl = empty('plane'); [hang(o, pl) for o in (blob('fus', [('s', (0, -1.1, 0), (0, 1.0, .06), .34, .2), ('b', (0, -1.1, 0), (.33, .45, .33))], mat('#ffffff', .3), .05, 5), box((3.4, .7, .09), (0, -.1, -.05), mat('#ffcf33', .4), .04), box((1.3, .42, .07), (0, 1.05, .12), mat('#ffcf33', .4), .03), box((.07, .5, .6), (0, 1.1, .4), mat('#ff5a3c', .4), .03), box((.5, .06, .16), (0, -1.36, .18), mat('#2f5fa0', .1), .05))]; plane = kids(pl)
    S, SN, M, PG, E = sloth.make(), snail.make(), Moon(), Page(), Planet(FAR); so = [x for q in [S.body, S.head] + S.paws + S.feet for x in q.children_recursive if x.type != 'EMPTY'] + S.arms + S.legs; sno = kids(SN.body); puff, puff2 = Puff(18, '#fff6e6'), Puff(14, '#fff6e6')
    conf = Rubble(60, (KEY.x, KEY.y, PZ + .7), (1.6, .1), ('#ffe23a', '#ffffff', '#57e389', '#ff7ab8', '#3aa8ff'), 11, 1.9, 0, .3, 5.4)
    conf.b.v = conf.b.v[7:] + conf.b.v[:7]; bang = Shock('#ffe9a0', 3, (.2, -1, .1), .02)
    # slabs lying about after the fall
    lying = []
    for i, (x, y, z, r, tl) in enumerate(((-3.6, -5.0, .3, .5, .0), (-3.9, -5.2, .86, -.3, .06), (3.9, -4.6, .3, -.5, .0), (3.7, -4.7, .85, .3, -.05), (4.0, -4.4, 1.4, -.1, .1), (-3.4, -2.8, .9, .9, .7), (2.9, -2.7, 1.0, -.7, -.8), (-5.6, -7.6, .3, .2, 0), (5.6, -7.4, .3, .8, 0), (-1.2, -2.3, 1.3, .1, 1.2), (1.3, -2.4, 1.1, -.2, -1.1), (-1.5, PY - 2.7, .28, .18, 0), (2.2, PY - 2.3, .28, -.35, 0), (.9, PY - 4.6, .28, .25, 0))):
        for o in kids(SL[(i * 4 + 1) % N][0]): q = twin(o); q.parent = None; q.matrix_world = Matrix.Translation((x, y, z)) @ Euler((tl * .3, tl, r)).to_matrix().to_4x4() @ Matrix.Translation(o.location) @ Euler(o.rotation_euler).to_matrix().to_4x4(); lying.append(q)
    lying += [words('final_sorry', .4, (-1.5, PY - 3.2, .565), mat('#ffffff', .5), rot=(0, 0, .18), depth=.008), words('final_pls', .42, (2.05, PY - 2.75, .565), mat('#1c1d26', .5), rot=(0, 0, -.35), depth=.008)]
    # the same tower round the Earth
    R2 = 2.88; NB = 62; e1 = V(-.72, -.2, .66).normalized(); e2 = V(.1, -.9, -.62); e2 = (e2 - e1 * e2.dot(e1)).normalized(); e3 = e1.cross(e2); L = 2 * math.pi * R2 * .985; bb = [box((.62, .3, L / NB * .9), (0, 0, 0), mat(COL[i], .5), .04) for i in range(8)]; belt = [bb[(i * 3 + i // 5) % 8] if i < 0 else twin(bb[(i * 3 + i // 5) % 8]) for i in range(NB)]; [setattr(o, 'location', (0, 0, -60)) for o in bb]
    def wrap(u, v):  # u: from standing to lying flat, v: how much of it is wound round the Earth
        ph = v * L / R2; sr = R2 * ph; an = (1 - u) * math.pi / 2; o = []
        for i in range(NB):
            x = (i + .5) * L / NB
            if x <= sr: a = x / R2; p = (e1 * math.cos(a) + e2 * math.sin(a)) * R2; t_ = e2 * math.cos(a) - e1 * math.sin(a)
            else:
                b0 = (e1 * math.cos(ph) + e2 * math.sin(ph)); t0 = e2 * math.cos(ph) - e1 * math.sin(ph); d = x - sr; cu = .055 * (1 - v) * u; aa = an - cu * d; t_ = t0 * math.cos(aa) + b0 * math.sin(aa); p = b0 * R2 + (t0 * math.cos(an - cu * d / 2) + b0 * math.sin(an - cu * d / 2)) * d
            n_ = t_.cross(e3).normalized(); o.append((V(FAR) + p, Matrix((tuple(e3), tuple(n_), tuple(t_))).transposed()))
        return o
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 3.0; sun.angle = .12; sun.color = hexc('#fff0d2'); sl = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(sl); sl.rotation_euler = (RAD(48), 0, RAD(-34)); front = light((-3, -14, 9), (0, -5, 2), 500, 5, '#ffe9d0'); toplight = light((-3.5, -6, TOP + 6), (0, 0, TOP + 1), 230, 4, '#fff0dc'); glowl = light((0, PY - 2.4, .8), (0, PY + 1, 3), 0, 1.6, '#7dffa0')
    # where the tower is
    SAT = V(-.78, .12, 0); PAT = V(.78, -.42, 0); PT = Matrix.Rotation(-.16, 4, 'X') @ Matrix.Rotation(-.1, 4, 'Z')
    lean = track((P['go'], 0), (P['go'] + .3, .05), (P['ride'], 1.0, 'in'))
    def stand(th):  # every slab, for a bend th at the top. Returns the frame of the top
        p = V(0, 0, 0); an = 0
        for i, (e, b) in enumerate(SL):
            an = th * ((i + 1) / N) ** 1.4; d = V(math.sin(an), 0, math.cos(an)); c = p + d * H / 2; j, z = J[i]; e.matrix_world = Matrix.Translation(c) @ Matrix.Rotation(an, 4, 'Y') @ Matrix.Translation(j) @ Matrix.Rotation(z, 4, 'Z'); p = p + d * H
        return Matrix.Translation(p) @ Matrix.Rotation(an, 4, 'Y')
    tipk = track((P['tip'], .03), (P['live'], .70, 'in'), (P['live'] + .07, .62), (P['live'] + .16, .68))
    def cams():
        fall = track((P['drop'], 0), (P['drop'] + 1.62, .9, 'antic'))
        def top(t): u = cl(t / 1.15); return dict(at=V(.55, -4.0, TOP + 5.1).lerp(V(.3, -3.4, TOP + 4.5), u), look=V(.05, .8, TOP + 1.68), lens=26, roll=-.09 + .1 * u)
        def drop(t): u = fall(t); z = TOP + 1.0 - (TOP - 1.7) * u; return dict(at=V(1.2 - .6 * u, -7.4, z), look=V(0, 0, z - 1.2), lens=28, roll=.13)
        def desk_(t): u = (t - P['desk']) / .82; return dict(at=V(.75 - .2 * u, PY - 7.0 + .5 * u, 2.6), look=V(.1, PY, 2.0), lens=36, roll=.03 - .03 * u)
        def moon(t): u = (t - P['moon']) / 1.85; return dict(at=V(.35, -6.3, TOP + 1.55).lerp(V(.25, -5.7, TOP + 1.6), u), look=V(.12, 0, TOP + 1.62), lens=38, roll=.03)
        def macro(t): u = t - P['comma']; p = PM @ V(.12, 0, .9); return dict(at=p + V(.12, -3.3 + .25 * u, .1), look=p, lens=36, roll=-.05)
        def wide(t): u = (t - P['lean']) / 1.05; return dict(at=(-2 + 1.5 * u, -40, 11), look=(1.2 + 1.5 * u, 0, 15.0), lens=40)
        def ride(t): u = (t - P['ride']) / 1.15; return dict(at=V(.9, -5.0, TOP + 1.0).lerp(V(.55, -4.3, TOP + 1.2), u), look=V(.05, 0, TOP + 1.6), lens=30, roll=.25 + 1.0 * u * u)
        def whip(t): u = t - P['whip']; b = V(FAR); return dict(at=b + V(-1.5, -25 + 1.2 * u, 3.0), look=b + V(0, 0, .45), lens=84, roll=.06)
        def belt_(t): u = t - P['belt']; b = V(FAR); return dict(at=b + V(2.5 - 3 * u, -27, 6 - 1.5 * u), look=b + V(0, 0, .45), lens=80, roll=-.05 + .04 * u)
        def land(t): u = (t - P['land']) / 1.75; return dict(at=V(.7, PY - 7.6, 2.9).lerp(V(.4, PY - 6.9, 2.8), u), look=V(0, PY, 1.98), lens=36)
        def oh(t): u = (t - P['oh']) / 1.9; return dict(at=V(.45, PY - 6.6, 3.1).lerp(V(.3, PY - 5.7, 3.05), u), look=V(.1, PY + .6, 2.5), lens=37)
        def end(t): u = (t - P['end']) / 2.8; return dict(at=V(-.5, PY - 8.0, 3.0).lerp(V(-.2, PY - 7.4, 2.9), u), look=V(0, PY + .5, 3.35), lens=36)
        return Cam([(0, top), (P['drop'], drop), (P['desk'], desk_), (P['moon'], moon), (P['comma'], macro), (P['lean'], wide), (P['ride'], ride), (P['whip'], whip), (P['belt'], belt_), (P['land'], land), (P['oh'], oh), (P['end'], end)], [(0, 2.0, .4), (P['desk'], 1.2, .25), (P['dot'], .05, .1), (P['go'], .8, .3), (P['ride'], .8, .5), (P['ride'] + .5, .7, .5), (P['whip'], 2.6, .5), (P['bonk'], 3.0, .5), (P['thunk'], .9, .25), (P['live'], .8, .25), (P['off'], .7, .2), (P['v48'], 1.0, .25)])
    PM = Matrix(); cam = cams()
    def pose(t):
        nonlocal PM
        k_ = [q for q in seq if P[q] <= t + 1e-6][-1]; hi = k_ in ('top', 'drop', 'desk', 'moon', 'comma', 'lean'); space = k_ in ('whip', 'belt'); ride = k_ == 'ride'; low = k_ in ('land', 'oh', 'typo', 'end'); town = hi or low
        vis(world, town); vis(desk, k_ in ('drop', 'desk') or low); vis(slabs, hi or ride); vis(lying, low); vis(clouds, town); vis(fast, ride); vis(plane, k_ in ('drop', 'lean', 'top')); vis(M.o, k_ in ('moon', 'lean')); vis(so, not space and k_ != 'land'); vis(sno, k_ in ('drop', 'desk') or low); vis(PG.o, not space); vis(belt, space); E.set(t, P['whip'] + .0); vis(E.all, space); E.sun.hide_render = E.rim.hide_render = not space
        for o, _ in E.ring.r: o.hide_render = True
        vis([E.moon, *E.moon.children], False); sl.hide_render = space; front.hide_render = not low; toplight.hide_render = not (hi or ride)
        if space: sky((0, 0, .004), (0, 0, .004), 1, (.3, .4, .7), .25)
        elif ride: sky(hexc('#8fd2ff'), hexc('#2f86e8'), 1.1, hexc('#cfe6ff'), .75)
        else: sky(hexc('#c9ecff'), hexc('#3a97ee'), 1.1, hexc('#cfe6ff'), .62)
        # the tower
        if hi: TM = stand(lean(t) * 1.0 if k_ == 'lean' else .012 * math.sin(t * 1.6))
        else: TM = stand(0)
        # page 47
        drp = track((0, .0), (.16, 0), (1, 0))(t); jit = .05 * math.exp(-t * 9) * math.sin(t * 60) if t < .6 else 0; PM = TM @ Matrix.Translation(PAT + V(0, 0, jit)) @ PT
        cm = 0 if t < P['dot'] else 1 + .9 * math.exp(-(t - P['dot']) * 16) * math.cos((t - P['dot']) * 30); live = P['live'] <= t < P['off']
        if low:
            u = cl((t - P['land']) / (P['thunk'] - P['land'])); z = 7 * (1 - u * u); an = track((P['land'], 1.2), (P['thunk'], 0, 'lin'))(t) + .1 * math.exp(-max(0, t - P['thunk']) * 7) * math.sin((t - P['thunk']) * 34) * (t > P['thunk']); tp = tipk(t) if t >= P['tip'] else .03 * cl((t - P['thunk']) * 3); l = track((P['lift'], 0), (P['lift'] + .4, 1, 'over'))(t)
            bs = V(.32, PY - .43, PZ + z); PM = Matrix.Translation(bs.lerp(V(1.12, PY - .1, PZ + .55), l)) @ Matrix.Rotation(-tp * (1 - l * .8), 4, 'X') @ Matrix.Translation((0, 0, .62)) @ Matrix.Rotation(an + .06 * l * math.sin(t * 3) + .12 * l, 4, 'Y') @ Matrix.Translation((0, 0, -.62))
        PG.set(PM, cm)
        pr = track((P['live'] - .02, 0), (P['live'] + .03, 1, 'lin'), (P['off'] - .02, 1), (P['off'] + .06, 0, 'over'))(t); k.location = KEY - V(0, 0, .13 * pr); red.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*(hexc('#12a146') if live else hexc('#e8331f')), 1); tx.data.body = 'ONLINE!' if live else 'NOT ONLINE'; lto(hexc('#4dff88') if live else hexc('#ff3b2a'), 3 + (math.sin(t * 26) if live and t < P['live'] + .7 else 0)); pto(hexc('#0a2a14') if live else hexc('#2a0d0d'), 1); glowl.data.energy = 60 if live else 0
        conf.set(t - P['live']); vis(conf.o, P['live'] < t and low and not (t > P['off'] + .8)); puff.set(t - .0 if t < 1.2 else 9, TM @ V(.78, -.7, .1), (0, -.3, .1), .2, 1.0); puff2.set(t - P['thunk'], (.32, PY - .7, PZ + .05), (0, -.3, .05), .1, 1.2)
        # the sloth
        head = V(TM @ V(SAT)); tipc = PM @ V(.655, -.13, .79); w = V(-.12, .34, -1)
        if k_ in ('top', 'drop', 'desk'): pr_ = dict(head=(.06 * math.sin(t * 2), .52 if k_ == 'top' else .1, .06), look=V(cam.o.location) if k_ == 'top' and t > .02 else V(.3, -3.4, TOP + 4.6), lids=track((0, .35), (.12, .62, 'over'), (.7, .5))(t), smile=1., low=.55, brow=.5, mouth=F.loud(t) * .85, lean=-.12, pupil=1.1); hnd = (None, lambda c: dict(at=PM @ V(-.66, -.02, 1.32 - .03), way=V(.75, -.1, -.6), up=(0, -.6, .8), bend=(-.4, -.3, 1), long=1.5))
        elif k_ in ('moon', 'comma'):
            g = track((P['moon'], .5), (P['moon'] + .9, .28), (P['comma'], .16), (P['dot'] - .06, .10), (P['dot'], 0, 'in'), (P['dot'] + .25, .0), (P['dot'] + .5, .06))(t); r = S.reach(tipc + V(.02 + .1 * g, -.02 - .5 * g, .02 + .9 * g) + V(shiver(t, .006, 9), 0, 0), w, (0, -1, .3)); sh = head + V(.3, -.1, 1.1); r['long'] = max(1.2, (V(r['at']) - sh).length + .25); r['bend'] = (-.1, .1, 1); hnd = (None, r); pr_ = dict(head=(.42, -.1, .1 + .02 * math.sin(t * 5)), look=tipc + V(-.1, -1.0, 0), lids=.62 + .05 * math.sin(t * 9), smile=-.35, frown=.9, brow=-.1, mouth=F.loud(t) * .8, lean=.1, roll=.1, twist=.25, pupil=.8)
        elif k_ == 'lean': pr_ = dict(head=(.3, -.1, 0), lids=.5, smile=.6); hnd = (None, None)
        elif ride:
            u = t - P['ride']; fl = lambda d: (lambda c: dict(at=head + V(.95 * d - .2, .25 + .1 * math.sin(t * 31 + d), 2.0 + .22 * math.sin(t * 37 + d * 2)), way=V(.3 * d, .2, 1), bend=(d, .3, .2), long=1.7)); pr_ = dict(head=(.38, -.12, .1 + shiver(t, .02, 13)), look=PM @ V(-.3 + .5 * ((u * 1.6) % 1), -.9, .85), lids=.58, low=.2, smile=.35, brow=.45, lean=.05, roll=.08 + shiver(t, .02, 11), pupil=1.); hnd = (fl(-1), fl(1))
        else:
            u = t - P['oh']; up = track((P['oh'] - .1, -.9), (P['oh'] + .2, 0, 'over'))(t); l = track((P['lift'] - .35, 0), (P['lift'], 1), (P['lift'] + .4, 1))(t); up -= .16 * l; head = V(-.05 - .42 * l, PY + 1.62, 1.36 + up); ey = track((P['oh'], 0), (P['typo'] - .12, 0), (P['typo'], 1), (P['end'], 1), (P['end'] + .15, 0))(t); lk = (PM @ V(0, -.6, .9)).lerp(V(.2, PY - 5, 3.3), max(ey, track((P['off'] + .45, 0), (P['off'] + .6, 1))(t)))
            pr_ = dict(head=(.0, track((P['oh'], -.34), (P['typo'] - .14, -.34), (P['typo'], -.04, 'over'), (P['end'] + .1, -.2), (P['off'], -.05))(t), track((P['oh'], -.1), (P['typo'], .13, 'over'), (P['end'], .0))(t)), look=lk, lids=track((P['oh'] + .1, .55), (P['oh'] + .35, .95, 'over'), (P['typo'] - .12, .8), (P['typo'], .55), (P['off'], .5))(t), smile=track((P['oh'], -.1), (P['typo'], .15), (P['off'], .2), (P['off'] + .3, 1))(t), brow=track((P['oh'] + .1, 0), (P['oh'] + .3, 1.1, 'over'), (P['typo'], .3), (P['off'] + .2, .4), (P['v48'] - .05, .4), (P['v48'] + .1, 1.2, 'over'))(t), mouth=F.loud(t) * .85, lean=track((P['oh'], .3), (P['typo'], .12), (P['end'], .22), (P['lift'] + .3, 0))(t), pupil=1.)
            def hd(d): return lambda c: dict(at=V(1.0 * d, PY + 1.0, PZ + .12).lerp(PM @ V(.86 * d, .05, .16 if d < 0 else .5), l), way=V(-.05 * d, -1, -.12).lerp(PM.to_3x3() @ V(-.35 * d, -.9, .1), l), up=(0, 0, 1), bend=(d, .2, -.6), long=1.45)
            hnd = (hd(-1), hd(1))
        roll = pr_.pop('roll', 0) + (lean(t) if k_ == 'lean' else 0)
        if not space: S.pose(t, at=head, hands=hnd, roll=roll, legs=not low, sway=(lambda q: math.sin(q * 24) * .8) if ride else None, **pr_); vis(S.legs + [x for f in S.feet for x in f.children_recursive], not low and k_ != 'land')
        hu = (.16 + .07 * math.sin(t * 41)) if ride else track((P['oh'], 0), (P['oh'] + .02, 0))(t); hf = track((P['oh'], 1.3), (P['oh'] + .34, 0, 'in'))(t) if low else 0; S.hat.location = V(0, .035 + .1 * (hu > .05), .1 + hu + hf); S.hat.rotation_euler = (RAD(-14) - .3 * (hu > .05), RAD(4) + (.2 * math.sin(t * 33) if ride else 0) + hf * .5, 0)
        # the moon comes back, and leaves again
        if k_ == 'moon': u = track((P['moon'] + .1, 0), (P['moon'] + .75, 1, 'over'))(t); M.set(V(2.9 - 1.75 * u, 3.4, TOP + 3.45 + .06 * math.sin(t * 3)), 1.05, look=(track((P['moon'] + .8, .3), (P['moon'] + 1.0, -.5), (P['moon'] + 1.4, -.5), (P['moon'] + 1.55, 0))(t), -.3), lids=.95, smile=1, turn=-.25)
        elif k_ == 'lean': u = max(0, t - P['bye']); M.set(V(7.2 - .2 * cl(u * 8) + 0 * u, 3, TOP + .6) + V(60 * max(0, u - .1) ** 2, 40 * max(0, u - .1) ** 2, 70 * max(0, u - .1) ** 2), 2.7 * (1 + .12 * math.sin(cl(u * 7) * math.pi)), look=(-.5, 0), lids=track((P['go'] + .1, .8), (P['go'] + .25, 1.15, 'over'))(t), smile=-1.5, turn=-.1, pupil=track((P['go'] + .1, 1), (P['go'] + .25, .5))(t), stretch=1)
        # air
        for i, (o, p) in enumerate(zip(clouds, CP)): o.location = V(p) + V(.3 * math.sin(t * .4 + i), 0, 0); z = .8 + .5 * rnd(i + 3); o.scale = (z, z, z)
        for i, o in enumerate(fast): u = (t * (1.9 + .7 * rnd(i)) + rnd(i + 5)) % 1; x = (-1 if i % 2 else 1) * (3.2 + 3.5 * rnd(i + 2)); o.location = (x, 5 + 5 * rnd(i + 7), TOP - 13 + 30 * u); o.scale = (.8, .8, 1.7)
        an = 2.55 * (t - P['drop']) - 2.35 if k_ in ('drop', 'desk') else t * 1.1 + 2; rr = 4.9; pl.location = (rr * math.sin(an), -rr * math.cos(an) * .75, (14.5 if k_ != 'lean' else 15) + .3 * math.sin(t * 5)); pl.rotation_euler = (0, .35, an + math.pi / 2)
        # the Earth gets a belt
        if space:
            u = track((P['whip'], .12), (P['whip'] + .3, 1, 'in'))(t); v = track((P['whip'] + .2, 0), (P['bonk'], 1, 'in'))(t); v = v ** .8
            fr = v * 2 * math.pi; d = e1 * math.cos(fr) + e2 * math.sin(fr); b = t - P['bonk']; g = (cl(d.x * .6, -.5, .5), cl(d.z * .6 - .1, -.45, .4)) if b < 0 else (.45 * math.sin(b * 26) * math.exp(-b * 3), .45 * math.cos(b * 26) * math.exp(-b * 3))
            for i, e in enumerate(E.eyes): e.set(g[0] * (1 if b < 0 or i else -1), g[1], 1.15, 0, 0, .75 if b < 0 else .5)
            bang.set(b, V(FAR) + e1 * R2 + V(0, -.6, 0), 2.6, .5); sq = 0 if b < 0 else .2 * math.exp(-b * 4) * math.cos(b * 22); E.o.scale = (2.7 * (1 + sq), 2.7 * (1 + sq), 2.7 * (1 - 1.3 * sq)); E.face.scale = E.o.scale / 2.7; Q = Matrix.Diagonal((1 + sq, 1 + sq, 1 - 1.3 * sq))
            for o, (p, m3) in zip(belt, wrap(u, v)): o.matrix_world = Matrix.Translation(V(FAR) + Q @ (p - V(FAR))) @ m3.to_4x4()
        else: [setattr(o, 'hide_render', True) for o, _ in bang.r]
        # the snail has waited for 47 versions
        if k_ in ('drop', 'desk') or low:
            wk = track((P['live'], .55), (P['live'] + .1, 1.15, 'over'), (P['off'] + .1, 1.15), (P['off'] + .5, .3))(t) if low else .5; dr = track((P['off'] + .1, 0), (P['off'] + .8, 1))(t); lk = V(0, PY - .6, PZ + .6) if low and t < P['oh'] else V(-.05, PY + 1, 3.2) if low and t < P['off'] else V(.2, PY - 8, 2.8)
            SN.pose(t, at=V(-1.36, PY - .55, PZ), turn=.3 if low else .35, up=.5 - .7 * dr, look=tuple(lk), lids=wk, tall=1.55 - .75 * dr if low and t > P['live'] else 1.1, bow=(.1 * dr, -.1 * dr)); SN.body.matrix_world = SN.w @ Matrix.Scale(1.5, 4)
        cam.set(t)
    return s, pose
