# She only sings when nobody is home. Everybody turns away, the camera too. One tiny note, and the bird goes where the note goes: through the roof, past the rocket, to the Earth. Then she has no air left.
from birdprops import *; from cast import bird, mouse, penguin; from racprops import Sheep
TX, FAR = 100, (300, 0, 0); CUP = V(-1.72, .1, 0); PH = V(1.3, .75, 1.1); MO = V(0, 0, 0)
def plan(F):
    P = {k: F.a(k) for k in ('home', 'check', 'turn', 'peek', 'hum', 'up', 'red', 'earth', 'air', 'oh', 'fall', 'plop', 'saw', 'end')}; P['over'] = F.b('end'); P['aw'] = [P['check'] + q for q in (.34, .68, 1.0)]; P['push'] = P['turn'] + .4; P['burst'] = P['up'] + .1; P['wake'] = P['earth'] + .3; P['pff'] = P['air'] + .22; P['drop'] = P['oh'] + .74; P['in'] = P['plop'] + .14; P['mm'] = P['end'] + .3; P['spy'] = P['end'] + .95; P['glare'] = P['end'] + 1.52; P['hand'] = P['over'] - .5; return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {}], [0, 'punch', {'gain': .7}], [.02, 'choirbig', {'gain': .3, 'to': 1.0, 'out': .02}], [.02, 'swish', {'gain': .6}]] + [[q, 'squeak', {'pitch': 1.5 + .2 * i, 'gain': .3}] for i, q in enumerate((.3, .62))]
    o += [[p['check'], 'boom', {'gain': .45, 'pitch': 1.2}]] + [[q, 'slap', {'gain': .5, 'pitch': .8 + .15 * i}] for i, q in enumerate(p['aw'])] + [[q, 'boing', {'gain': .4, 'pitch': 1 + .2 * i}] for i, q in enumerate(p['aw'])] + [[p['aw'][1] + .05, 'cowbells', {'dur': .3, 'gain': .15}], [p['check'] + .1, 'heart', {'gain': .5}], [p['check'] + .75, 'heart', {'gain': .5}]]
    o += [[p['turn'], 'boom', {'gain': .5, 'pitch': 1.1}], [p['push'] - .2, 'whoosh', {'dur': .3, 'gain': .6}], [p['push'] - .02, 'slap', {'gain': 1}], [p['push'], 'zoom', {'dur': .22, 'gain': .8}], [p['push'] + .22, 'punch', {'gain': .7}], [p['peek'] + .12, 'cricket', {'gain': .8}], [p['peek'] + .5, 'creak', {'gain': .5, 'pitch': 1.2}]]
    o += [[p['hum'], 'v_hum1', {'gain': 1.15, 'to': p['oh'] - p['hum'], 'out': .004}], [p['hum'] + .4, 'flutter', {'dur': .75, 'gain': .3}], [p['hum'] + .62, 'ding', {'gain': .35, 'pitch': 1.3}], [p['hum'] + .5, 'riser', {'dur': .8, 'gain': .3}]]
    o += [[p['burst'], 'nuke', {'gain': .9}], [p['burst'], 'wallbreak', {'gain': .9}], [p['burst'], 'sonic', {'gain': .8}], [p['burst'] + .05, 'jet', {'from': .1, 'to': 1.8, 'gain': .55, 'out': .02}], [p['up'] + .1, 'drums', {'dur': 1.7, 'gain': .32}], [p['up'] + .75, 'swish', {'gain': 1.1}], [p['up'] + .8, 'punch', {'gain': .8, 'pitch': 1.3}], [p['up'] + .8, 'baa', {'gain': .5, 'to': .6}], [p['up'] + 1.3, 'swish', {'gain': .9, 'pitch': .8}], [p['up'] + 1.35, 'boom', {'gain': .9, 'pitch': 1.3}], [p['up'], 'choir', {'dur': 1.85, 'gain': .3}]]
    o += [[p['red'], 'boom', {'gain': .7, 'pitch': 1.2}], [p['red'], 'alarm', {'dur': .5, 'gain': .12}], [p['red'], 'rumble', {'dur': .5, 'gain': .5}]]
    o += [[p['earth'], 'boom', {'gain': .7, 'pitch': .8}], [p['earth'], 'space', {'dur': 1.35, 'gain': .5}], [p['earth'], 'choirbig', {'gain': .4, 'to': 1.35, 'out': .01}], [p['wake'], 'squeak', {'pitch': .5, 'gain': .6}], [p['wake'] + .02, 'plop', {'gain': .6}], [p['wake'] + .3, 'bird', {'gain': .7}], [p['wake'] + .5, 'bird', {'gain': .7, 'pitch': 1.2}]]
    o += [[p['air'], 'heart', {'gain': .7}], [p['pff'], 'fart', {'pitch': 2.1, 'gain': .3}], [p['pff'] + .1, 'slidedown', {'dur': .38, 'gain': .3, 'pitch': 1.3}]]
    o += [[p['oh'] + .46, 'tick', {'gain': 1.3}], [p['oh'] + .56, 'tick', {'gain': 1.1, 'pitch': .8}], [p['drop'], 'pop', {'gain': .9}], [p['drop'], 'slidedown', {'dur': .3, 'gain': .5, 'pitch': 1.4}]]
    o += [[p['fall'], 'slidedown', {'dur': 1.18, 'gain': .55, 'pitch': 1.2}], [p['fall'], 'jet', {'from': .3, 'to': 1.35, 'gain': .5, 'out': .01}], [p['fall'], 'riser', {'dur': 1.18, 'gain': .4}], [p['fall'] + .25, 'swish', {'gain': .7}], [p['fall'] + .5, 'baa', {'gain': .5, 'to': .5, 'pitch': 1}], [p['fall'] + .52, 'swish', {'gain': .7}]]
    o += [[p['in'], 'plop', {'gain': 1.6, 'pitch': .7}], [p['in'], 'boom', {'gain': .8, 'pitch': 1.15}], [p['in'] + .02, 'glass', {'gain': .16, 'pitch': 1.4}], [p['in'] + .05, 'gulp', {'gain': .6, 'pitch': .7}]] + [[p['in'] + .35 + .07 * i, 'plop', {'gain': .3, 'pitch': 1.2 + .5 * rnd(i)}] for i in range(6)]
    o += [[p['saw'] + .18, 'plop', {'gain': .4, 'pitch': 1.7}], [p['saw'] + .75, 'plop', {'gain': .3, 'pitch': 1.5}], [p['saw'] + .24, 'doom', {'dur': 1.2, 'gain': .16}]]
    o += [[p['end'], 'logo_choirbird', {'gain': .9}], [p['end'], 'boom', {'gain': .6}], [p['mm'], 'v_hum1', {'to': 1.0, 'gain': .9, 'out': .02}], [p['mm'] + .66, 'plop', {'gain': .8}], [p['spy'], 'creak', {'gain': .5}], [p['glare'], 'slap', {'gain': .6}], [p['glare'] + .02, 'boing', {'gain': .4, 'pitch': 1.3}], [p['glare'] + .1, 'slap', {'gain': .5, 'pitch': 1.2}], [p['over'] - .72, 'riser', {'dur': .72, 'gain': .55}], [p['hand'], 'whoosh', {'dur': .5, 'gain': .5}]]
    return o
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=hexc('#5a3a6a')); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 8; sky = sky_(s)
    B, M, E = bird.make(), mouse.make(), Planet(FAR); PG = penguin.make(); SH = Sheep(3); lemon = empty('lemon')
    def room():
        W = picmat('bird-wall', 0, .8, True); k = 5.2; sheet('wall', [(-20, 6.6, -9), (20, 6.6, -9), (20, 6.6, 17), (-20, 6.6, 17)], [(-20 / k, -9 / k), (20 / k, -9 / k), (20 / k, 17 / k), (-20 / k, 17 / k)], W); sheet('wall2', [(-5.2, -20, -9), (-5.2, 6.6, -9), (-5.2, 6.6, 17), (-5.2, -20, 17)], [(-20 / k, -9 / k + .23), (6.6 / k, -9 / k + .23), (6.6 / k, 17 / k + .23), (-20 / k, 17 / k + .23)], W)
        tube(6.6, .3, (0, 1.2, -.15), mat('#efb243', .55), bevel=.1); tube(6.75, .1, (0, 1.2, -.24), mat('#d9382c', .6), bevel=.04)
        for i, (w, h, c, r) in enumerate(((1.7, .34, '#d9382c', .1), (1.5, .3, '#1c8d83', -.12), (1.62, .38, '#fbe6bd', .05), (1.3, .3, '#ee7a22', -.05))): z = [.17, .49, .83, 1.17][i]; box((w, 1.1, h), (1.5, 1.75, z), mat(c, .5), .05, (0, 0, r)); box((w * .97, 1.06, h * .74), (1.5 + .03, 1.72, z), mat('#fff6e2', .8), .01, (0, 0, r))
        for x, y, c in ((-.55, 2.6, '#fff0d0'),): lathe('sugar', [(0, 0), (.4, 0), (.5, .3), (.42, .62), (0, .8)], mat(c, .25)).location = (x, y, 0)
    _, RM = new(room); C = Cup(CUP, .82, 1.02); ph = Phone(1.0); PM = Matrix.Translation(PH) @ Matrix.Rotation(-.16, 4, 'Z') @ Matrix.Rotation(-.13, 4, 'X'); ph.set(PM); W1, W2, W3 = cactus((1.72, 1.75, 1.36), 1.0), clock((-1.5, 3.0, 0), 1.3), portrait((-1.5, 6.4, 3.75), 1.5); WIT = [W1, W2, W3]
    so = Witness((-5.15, -3.25, 1.5), 1.45, -math.pi / 2 + math.pi); so.f = math.pi / 2; so.add(box((1.25, .1, 1.25), (0, 0, 0), mat('#fff3df', .35), .05), tube(.46, .04, (0, -.05, 0), mat('#e9d9bd', .4), (math.pi / 2, 0, 0), .015), ball(.085, (0, -.055, -.2), mat('#2a1430', .5)), box((.24, .05, .07), (0, -.06, .34), mat('#2a1430', .5), .02)).eyes([(.17 * d, -.02, .06) for d in (-1, 1)], .115, '#e9d9bd', 0)
    RO = RM + C.o + ph.o + W1.o + W2.o + W3.o + so.o
    # a slice of lemon, and tea that drips from her
    L = [tube(.27, .07, (0, 0, 0), mat('#f7c61e', .45), (math.pi / 2, 0, 0), .025), tube(.235, .078, (0, 0, 0), mat('#fff6c8', .5), (math.pi / 2, 0, 0), .01)] + [blob('lm', [('s', (.06 * math.sin(q), 0, .06 * math.cos(q)), (.17 * math.sin(q), 0, .17 * math.cos(q)), .022, .05)], mat('#ffd93d', .3), .012, 3) for q in [i * math.pi / 3 for i in range(6)]]; [hang(o, lemon) for o in L]; [setattr(o, 'scale', (1, .9, 1)) for o in L[2:]]; TEA = mat('#8a3d08', .05, 0, .03); sp = Splash(210, TEA); sp.s = sp.s * .6; dr = [blob('dr', [('b', (0, 0, 0), (.032, .03, .034)), ('s', (0, 0, .01), (0, 0, .06), .026, .006)], TEA, .01, 3) for _ in range(6)]; steam = Puff(7, '#ffffff')
    # the way up: a house, its garden, clouds, a balloon with a sheep, a rocket
    def tower():
        G = mat('#4a9a46', .9); q = one('land', [(TX + 160 * math.cos(i * math.pi / 24), 160 * math.sin(i * math.pi / 24), -4) for i in range(48)], [tuple(range(48))], G); R = mat('#e8d3a8', .9); [box((1.5, 120, .05), (TX + x, 0, -3.97), R, 0) for x in (-7.5, 10)]; box((120, 1.5, .05), (TX, -6.5, -3.96), R, 0); box((120, 1.5, .05), (TX, 14, -3.96), R, 0)
        [tree((TX + x, y, -4), k, c, i) for i, (x, y, k, c) in enumerate(((-4.4, 2.6, 1.3, '#2f8a4a'), (5.0, 3.6, 1.5, '#3b9a4c'), (4.4, -2.6, 1.0, '#6aa83a'), (-4.8, -3.4, 1.1, '#4fa04a'), (-11, 4, 1.6, '#2f8a4a'), (14, -2, 1.5, '#3b9a4c')))]
        for i, (x, y, c, r) in enumerate(((-13.5, -1, '#1c8d83', '#d9382c'), (-13, 9, '#fbe6bd', '#26569b'), (16.5, 5, '#ee7a22', '#33163a'), (1, 20, '#f4b52f', '#1c8d83'), (-3, -13, '#d9382c', '#33163a'), (15, -13, '#fbe6bd', '#d9382c'), (-14, -13, '#f4b52f', '#26569b'), (12, 20, '#1c8d83', '#d9382c'))):
            box((4.6, 4.6, 3), (TX + x, y, -2.5), mat(c, .7), .05); one('rf', [(TX + x - 2.7, y - 2.7, -1), (TX + x + 2.7, y - 2.7, -1), (TX + x + 2.7, y + 2.7, -1), (TX + x - 2.7, y + 2.7, -1), (TX + x - 2.7, y, 1.2), (TX + x + 2.7, y, 1.2)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], mat(r, .6))
        box((5.6, 5.2, 3.2), (TX, 1.6, -2.4), mat('#fbe6bd', .7), .06); RF = mat('#d9382c', .6); one('roof', [(TX - 3.2, -1.5, -.95), (TX + 3.2, -1.5, -.95), (TX + 3.2, 4.7, -.95), (TX - 3.2, 4.7, -.95), (TX - 3.2, 1.6, 1.6), (TX + 3.2, 1.6, 1.6)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], RF)
        for j in range(6): u = j / 6; box((6.5, .34, .1), (TX, -1.45 + 3.0 * u, -.93 + 2.46 * u), mat(('#b92a20', '#e2493c')[j % 2], .6), .03, (.688, 0, 0))
        box((.9, .9, 1.7), (TX + 2.0, 2.2, 1.7), mat('#33163a', .7), .05); box((1.15, 1.15, .22), (TX + 2.0, 2.2, 2.55), mat('#fbe6bd', .7), .04)
        for x in (-1.6, 1.6): box((1.1, .1, 1.2), (TX + x, -1.05, -2.2), mat('#ffd76a', .4, 0, 1.2), .03); box((1.3, .12, .12), (TX + x, -1.08, -2.85), mat('#fffaf0', .6), .03)
        CL = mat('#fff6ea', .85); tp = blob('cl', [('b', (0, 0, 0), (1.5, .8, .62)), ('b', (1.2, .1, -.1), (1.0, .7, .46)), ('b', (-1.2, 0, -.12), (1.05, .7, .45)), ('b', (.4, 0, .45), (.8, .6, .5))], CL, .09, 6); n = 0
        for i in range(34):
            z = 7 + 21 * (i / 34); x = (rnd(i) - .5) * 15; y = -1.6 + 9 * rnd(i + 5)
            if abs(x) < 1.9 + .35 * max(0, 1.5 - y) and y < 6: x = (1 if x >= 0 else -1) * (2.3 + 1.6 * rnd(i + 3))
            q = tp if not n else twin(tp); n += 1; q.location = (TX + x, y, z); q.scale = (.55 + .55 * rnd(i + 8),) * 3; q.rotation_euler = (0, 0, .5 * (rnd(i + 2) - .5))
        # the balloon of the game
        BX = V(TX + 1.75, 2.0, 31.5); n = 12
        for i in range(n):
            vs, fs = [], []; m = 12
            for k in range(m + 1): an = math.pi * k / m * .9; r = 1.7 * math.sin(an) * (1 if an < 1.6 else .92); z = 1.7 * math.cos(an) * (1 if an < 1.57 else 1.35); vs += [(r * math.cos(q), r * math.sin(q), z) for q in (2 * math.pi * i / n, 2 * math.pi * (i + 1) / n)]
            for k in range(m): fs.append((2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2))
            one('gore', vs, fs, mat(('#d9382c', '#fbe6bd', '#ee7a22', '#1c8d83')[i % 4], .5), True).location = BX + V(0, 0, 2.6)
        box((1.15, 1.0, .75), BX + V(0, 0, -.75), mat('#a8653a', .7), .1); [tube(.02, 1.3, BX + V(.45 * x, .4 * y, .2), mat('#fbe6bd', .6), bevel=0) for x in (-1, 1) for y in (-1, 1)]
        sm, _ = shine('#ffffff', 2.5); [setattr(ball(1, (TX + (rnd(i) - .5) * 46, 26, 40 + 50 * rnd(i + 5)), sm), 'scale', (.04 + .1 * rnd(i + 9) ** 3,) * 3) for i in range(90)]
    _, TW = new(tower); SH.e.scale = (.62,) * 3; TW += [o for o in SH.e.children_recursive if o.type != 'EMPTY']; RK = empty('rocket')
    def rock():
        w, r = mat('#fff3df', .3), mat('#d9382c', .35); o = [lathe('rk', [(0, 2.6), (.3, 2.1), (.62, 1.2), (.75, .2), (.66, -.9), (.45, -1.3), (0, -1.3)], w), lathe('nose', [(0, 2.63), (.31, 2.12), (.47, 1.66), (.46, 1.6)], r), lathe('bd', [(.755, .0), (.77, -.1), (.745, -.35), (.72, -.36)], mat('#fbbf2c', .3)), tube(.5, .3, (0, -.52, .72), mat('#c9912a', .3, .4), (math.pi / 2, 0, 0), .06), tube(.42, .32, (0, -.525, .72), mat('#26569b', .4), (math.pi / 2, 0, 0), .02)] + [blob('fin', [('s', (.6 * math.sin(q), -.6 * math.cos(q), -.5), (1.15 * math.sin(q), -1.15 * math.cos(q), -1.5), .1, .16)], r, .035, 4) for q in (math.pi / 2, -math.pi / 2, 0)]; return [hang(x, RK) for x in o]
    _, RKO = new(rock); fm = []
    for c, k in (('#ff5a00', 1.), ('#ffc21a', .6)): m, _ = shine(c, 1.5 if k == 1 else 2.4, .1); q = blob('fl', [('s', (0, 0, 0), (0, 0, -1.9), .4, .06)], m, .05, 4); hang(q, RK); q.location = (0, 0, -1.3); fm.append((q, k)); RKO.append(q)
    TW += RKO; ru = Rubble(26, (TX, .1, .6), (1.3, 1.0), ('#d9382c', '#8a5a34', '#fbe6bd', '#b92a20'), 5, 5.2, -4, .9, 5.5); hm = mat('#1a0b1e', .9); hole = one('hole', [(TX + (.95 + .22 * rnd(i)) * math.cos(i * math.pi / 9), .35 + (.8 + .2 * rnd(i + 4)) * math.sin(i * math.pi / 9) * .77, .78 + (.8 + .2 * rnd(i + 4)) * math.sin(i * math.pi / 9) * .64) for i in range(18)], [tuple(range(18))], hm); hole.location = (0, -.06, .1); gl, _ = shine('#ffcf5a', 1.6); hl = one('hl', [(TX + .55 * math.cos(i * math.pi / 9), .33 + .5 * math.sin(i * math.pi / 9) * .77, .87 + .5 * math.sin(i * math.pi / 9) * .64) for i in range(18)], [tuple(range(18))], gl); hl.location = (0, -.08, .12); pf = Puff(18, '#fff3df'); fea = blob('fea', [('s', (0, 0, -.12), (0, .03, .1), .02, .05)], mat('#f5831f', .5), .012, 3)
    # lights
    lk = light((-3.6, -5.2, 6.4), (0, .3, 1.2), 620, 2.2, '#ffe2b8'); lf = light((5, -6, 3), (0, 0, 1.2), 170, 5, '#c9b2ff'); lb = light((2.6, 4.2, 6.6), (0, 0, 1.4), 330, 2.5, '#ff9fd0'); lw = light((0, 1.5, 7.6), (0, 6.6, 4), 210, 3, '#ffd9a0'); RL = [lk, lf, lb, lw]
    sun = light((TX - 14, -20, 60), (TX, 0, 20), 17000, 9, '#fff0d8'); su2 = light((TX - 12, -14, 16), (TX, 0, 0), 3600, 6, '#fff0d8'); bf = light((TX, -9, 0), (TX, 0, 0), 260, 5, '#ffe9d0'); TL = [sun, su2, bf]; sl = light(V(FAR) + V(-5, -14, 6), V(FAR) + V(0, -5, .5), 3400, 3, '#fff3e0')
    rise = lambda t: -2.4 + 70 * cl((t - P['burst'] + .08) / 1.83) ** 1.55; drop = lambda t: 62 - 60.5 * cl((t - P['fall']) / 1.05) ** 1.25
    SP = V(FAR) + V(.0, -6.2, 4.0)
    # cameras
    face = lambda t, x, d, z=0: M.H @ V(x, -d, z)
    c_home = lambda t: dict(at=(.05, -1.98 + .1 * t, 1.62), look=(0, 0, 1.86), lens=21.5 + 1.5 * t, roll=.03)
    c_check = lambda t: dict(at=(.15 - .1 * (t - P['check']), -7.7 + .35 * (t - P['check']), 2.45), look=(.05, 1, 1.72), lens=39)
    def c_turn(t):
        yaw = track((P['push'] - .02, 0), (P['push'] + .2, 1.62, 'out'), (P['push'] + .3, 1.55), (P['peek'] + .42, 1.55), (P['peek'] + .9, .92, 'io'))(t); at = V(.0, -3.3, 1.6); return dict(at=at, look=at + V(-math.sin(yaw), math.cos(yaw), -.03) * 3, lens=33, roll=.12 * math.sin(math.pi * cl((t - P['push']) / .3)))
    c_hum = lambda t: dict(at=(.5, -5.2 + .3 * (t - P['hum']), 1.5), look=(.52, 0, 1.5), lens=36, roll=-.02)
    def c_up(t): z = rise(t); u = t - P['up']; q = max(1.0, z - .3 - .9 * cl(u - .2)); return dict(at=(TX - .9 + .5 * u, -7.0 - .6 * cl(u * 1.5), q - 1.3), look=(TX, 0, q + .35), lens=43, roll=.06 * math.sin(u * 3))
    c_red = lambda t: dict(at=face(t, .1, 2.35 - .5 * (t - P['red']), -.02), look=face(t, 0, 0, .02), lens=33, roll=.05)
    c_earth = lambda t: dict(at=V(FAR) + V(-.45, -14.2 + .7 * (t - P['earth']), .4), look=V(FAR) + V(-.6, 0, .45), lens=40, roll=-.04)
    c_air = lambda t: dict(at=face(t, -.15, 2.45, .0), look=face(t, 0, 0, .0), lens=33, roll=-.05)
    c_oh = lambda t: dict(at=SP + V(.1, -4.3 + .25 * (t - P['oh']), -.1), look=SP + V(0, 0, -.62), lens=37)
    c_fall = lambda t: dict(at=(TX + .25, -1.5, drop(t) + 5.0), look=(TX, .25, drop(t) - .5), lens=27, roll=1.1 * (t - P['fall']))
    c_plop = lambda t: dict(at=(-1.0, -4.9 + .2 * (t - P['plop']), 1.75), look=(-1.03, 0, 1.45), lens=39, roll=.02)
    c_saw = lambda t: dict(at=(.05, -3.55 + .3 * (t - P['saw']), 1.6), look=(0, 0, 1.3), lens=37 + 4 * (t - P['saw']))
    c_end = lambda t: dict(at=(-.2, -7.4 + .15 * (t - P['end']), 2.0), look=(-.26, 0, 2.62), lens=40)
    cam = Cam([(0, c_home), (P['check'], c_check), (P['turn'], c_turn), (P['hum'], c_hum), (P['up'], c_up), (P['red'], c_red), (P['earth'], c_earth), (P['air'], c_air), (P['oh'], c_oh), (P['fall'], c_fall), (P['plop'], c_plop), (P['saw'], c_saw), (P['end'], c_end)], [(0, .8, .25), (P['push'], .8, .2), (P['push'] + .2, .5, .15), (P['burst'], 2.4, .5), (P['up'] + 1.3, .7, .3), (P['red'], .5, 1.4), (P['earth'], .6, .3), (P['in'], 1.0, .3), (P['fall'], .7, 1.6)])
    wet = lambda t: t > P['in'] + .08
    def the_mouse(t):
        k = dict(at=MO, awake=True); sh = V(-.62, -.35, .75)
        if t < P['check']: k.update(at=V(0, 0, track((0, -.2), (.13, 0, 'over'))(t)), look=(track((0, 0), (.2, 0), (.28, -.5, 'out'), (.52, -.5), (.6, .5, 'out'), (.84, .5), (.92, 0, 'out'))(t), .02), head=(track((.2, 0), (.34, -.12), (.52, -.12), (.68, .12))(t), 0, 0), lids=1.12, pupil=track((0, 1.2), (.14, .6, 'out'))(t), brow=1., mouth=F.loud(t) * .6, wide=.7, smile=-.3, ears=1)
        elif t < P['turn']:
            tr = track((P['check'], -.1), (P['check'] + .12, -.9, 'out'), (P['aw'][0] + .08, -.9), (P['aw'][0] + .2, .8, 'out'), (P['aw'][1] + .05, .8), (P['aw'][1] + .2, .05, 'out'))(t); tr = -tr; k.update(turn=2.6 if False else 0, head=(tr, .12, 0), look=(cl(tr, -.4, .4), .1), lids=.85, frown=.9, mouth=F.loud(t) * .7, wide=.7, smile=-.4, ears=.6, twist=tr * .35, hands=(dict(at=MO + V(-.52, -.12, .52), way=(.6, -.1, -.2), bend=(-1, .3, .3)), dict(at=MO + V(.52, -.12, .52), way=(-.6, -.1, -.2), bend=(1, .3, .3))))
        elif t < P['hum']:
            u = cl((t - P['turn'] - .12) / .27); u = u * u; k.update(at=MO + V(0, -.5 * u, 0), look=(0, .02), lids=.62, frown=1.2, smile=-.6, ears=-.2, lean=.18 * u, hands=(None, dict(at=V(.42, -.5, .9).lerp(V(.16, -2.35, 1.45), u), way=V(.1, -1, .25), long=1.0 + 1.1 * u, bend=(1, 0, -.6), up=(0, .2, 1))))
        elif t < P['up']:
            u = t - P['hum']; m = .16 + .1 * math.sin(u * 30) * .3; k.update(at=MO + V(-.1, 0, 0), turn=.28, look=(.45, .0) if u > .72 else (0, 0), lids=0 if u < .62 else .85 * cl((u - .62) * 9), mouth=(.12 if u < .34 else .0 if u < .41 else .26) + .04 * math.sin(u * 40), wide=.42, smile=.4, brow=.7, low=.4, ears=.3, head=(.12, .12 + .1 * cl((u - .38) * 6), .03 * math.sin(u * 5)), hands=(dict(at=MO + V(-.02, -.5, .62), way=(.8, -.2, .3), bend=(-1, 0, -.5)), dict(at=MO + V(.04, -.52, .6), way=(-.8, -.2, .3), bend=(1, 0, -.5))))
        elif t < P['earth']: u = t - P['red']; k.update(at=MO + V(shiver(t, .018, 13), 0, .05 * u), look=(0, 0), lids=.0, frown=.7, brow=1.2, mouth=.95 + .05 * math.sin(t * 50), wide=.85, puff=.55 + .2 * u, red=cl(.35 + 1.3 * u), ears=1, head=(0, .16, shiver(t, .03, 9)))
        elif t < P['oh']:
            u = t - P['pff']; f = cl(u / .4); k.update(at=MO + V(shiver(t, .02 * (1 - f), 13), 0, -.12 * f), look=(0, -.1), lids=.0 if u < .06 else 1.1 - .6 * f, frown=.5 * (1 - f) - .6 * f, brow=1 - .8 * f, mouth=.9 if u < 0 else .16 + .14 * math.sin(t * 75) * (1 - f), wide=.8 if u < 0 else .4, puff=.75 if u < 0 else .95 * (1 - f) ** 1.5, red=1 - .8 * f, ears=1 - 1.8 * f, head=(.05 * math.sin(u * 20) * (u > 0), .16 - .32 * f, shiver(t, .03 * (1 - f), 9) - .1 * f), pupil=1 - .3 * f)
        elif t < P['saw']: u = t - P['in']; k.update(at=MO + V(0, 0, 0), turn=-.5, look=(-.3, .3 if u < 0 else -.05), lids=.95 if u < 0 else (0 if u < .3 else 1.1), brow=1, frown=-.3, smile=-.5, mouth=.25 if u > 0 else .1, wide=.6, ears=-.9 * cl(u * 9), head=(-.2, .22 * (u < 0), .0), lean=-.12 * cl(u * 8))
        elif t < P['end']: u = t - P['saw']; q = track((0, -.75), (.12, -.75), (.3, 0, 'io'))(u); k.update(turn=q * .5, head=(q * .6, 0, 0), look=(cl(q * 1.2 + .0, -.5, .5), 0), lids=track((0, .9), (.22, .9), (.36, .55))(u), frown=track((.2, -.2), (.36, 1.25))(u), smile=-.5, mouth=F.loud(t) * .7, wide=.75, ears=-.75, brow=.0)
        else:
            u = t - P['end']; h = cl((t - P['hand']) / .5); h = h * h; g = cl((t - P['glare'] + .1) * 9) * (1 - cl((t - P['glare'] - .32) * 8)); on = P['mm'] <= t < P['mm'] + .62
            k.update(at=MO + V(-.1 * h, -4.4 * h, 0), turn=-.3 * (1 - cl((u - .9) * 4)), feet=[(q[0], q[1], q[2]) for q in M.step((t - P['hand']) * 4 + .1, .3, .14)[0]] if h > 0 else None, head=(-.95 * g, .15 * g, 0), look=(-.4, -.05) if u < 1.15 else (-.45, .1) if g > .3 else (0, .02), lids=0 if on and u < .7 else .75, mouth=(.12 if t < P['mm'] + .35 else .26) if on else 0, wide=.42 if on else .8, smile=.5 if u < 1.1 else -.4, frown=0 if u < 1.2 else 1.1, brow=.6 if u < 1.1 else 0, ears=-.5 + .4 * cl(u - .3), hands=(None, dict(at=V(.5, -.3, .7).lerp(V(-.28, -6.45, 2.2), h), way=V(0, -1, .25), long=1.05 + 1.0 * h, bend=(1, 0, -.6), up=(0, .2, 1)) if h > 0 else None))
        M.pose(t, **k)
    def the_bird(t):
        PB = PM @ V(-.02, -.42, -.55); f = bird.Bird.beat; k = dict()
        if t < P['hum']: k = dict(at=PM @ V(-.2, -.3, -.62 + .03 * math.sin(t * 5)), size=.5, flap=f(t, 3.2, .5), turn=-.1, look=(-.4, 0) if t > P['turn'] else (0, 0), crest=.2)
        elif t < P['up']: u = t - P['hum']; z = track((0, 0), (.32, .03), (.6, .38, 'over'), (.95, .42), (1.2, .95, 'in'))(u); k = dict(at=PB + V(0, 0, z + .015 * math.sin(t * 9)), size=.58, flap=f(t, 5 + 3 * (u > .38), .8), look=(-.5, .1), turn=-.25, crest=.5, mouth=.4 * (u > .4), stretch=1 + .12 * cl((u - .95) * 5), lids=1.05)
        elif t < P['red']: u = t - P['up']; k = dict(at=(TX + .25 * math.sin(u * 5), 0, rise(t)), size=1.3, flap=f(t, 8, 1.0, -.1), stretch=1.1, look=(.3 if .55 < u < .95 else -.4 if 1.15 < u < 1.6 else 0, .25), turn=.12 * math.sin(u * 5), roll=.12 * math.sin(u * 7), mouth=.7, crest=-.6, lids=1.1, sweep=.25)
        elif t < P['oh']: u = t - P['earth']; w = t - P['wake']; bow = track((.28, 0), (.45, .75, 'io'), (.72, .75), (.9, 0, 'io'))(w); k = dict(at=V(FAR) + V(-1.72, -5.0, track((0, -5.0), (.28, .1, 'over'))(u) + .07 * math.sin(t * 6)), size=1.25, turn=1.0, pitch=.55 * bow, flap=(f(t, 4.5, .7), f(t, 4.5, .7)) if bow < .1 else (f(t, 4.5, .7), -1.0 * bow), sweep=0, head=(.0, -.2 * bow, 0), crest=.4, lids=.95)
        elif t < P['fall']:
            u = t - P['oh']; d = t - P['drop']; z = -.04 * cl(u / .74) if d < 0 else -45 * d * d - 2.5 * d; k = dict(at=SP + V(0, 0, z), size=1.0, flap=.12 if d < 0 else 1.35, fan=1.1, look=(0, -.45) if u < .42 else (0, .0), head=(0, -.32 * (u < .42), 0), lids=(0 if .5 < u < .58 else 1.12), pupil=1. if u < .42 else .62, crest=.4 if u < .42 else -.6, stretch=1 + .35 * cl(d * 8), mouth=.25 if u > .42 else 0, low=0)
        elif t < P['plop']: k = dict(at=(TX, .25, drop(t)), size=1.25, pitch=-1.35, turn=.0, flap=(.6 + .8 * math.sin(t * 55), .6 + .8 * math.sin(t * 55 + 2)), look=(0, .05), lids=1.15, pupil=.5, mouth=.95, crest=1.2, legs=.8, roll=.25 * math.sin(t * 13))
        else:
            u = t - P['in']; T0 = V(CUP.x, CUP.y, C.top)
            if t < P['in']: k = dict(at=T0 + V(0, 0, 7.5 * -u / .14 * .8 + .1), size=.74, pitch=.0, roll=math.pi, stretch=1.4, flap=-.9, legs=1, look=(0, 0), lids=1.15)
            elif t < P['saw']: z = track((0, -1.0), (.42, -.95), (.62, .14, 'over'))(u); k = dict(at=T0 + V(0, 0, z), size=.74, fold=.9, look=(.35, .1), lids=.62 if u > .7 else 1, crest=.9, turn=.2, mouth=0)
            else:
                e = t - P['mm']; z = track((0, .1), (.35, .16), (.6, .62, 'over'), (.68, .62), (.78, .04, 'in'), (1.0, .12, 'over'))(e); up = cl((z - .2) * 4); k = dict(at=T0 + V(0, 0, z + .015 * math.sin(t * 3)), size=.74, fold=.8 * (1 - up), flap=f(t, 5.5, .8), look=(.4, .05), turn=.25, lids=.5 + .5 * up, low=.4 * (1 - up), crest=.9 - .4 * up)
        B.pose(t, **k)
    def pose(t):
        tw = P['up'] <= t < P['red'] or P['fall'] <= t < P['plop']; sp_ = P['earth'] <= t < P['air'] or P['oh'] <= t < P['fall']; rm = not tw and not sp_
        vis(RO, rm); vis(TW + [hole, hl], tw); vis(so.o, P['turn'] <= t < P['hum']); vis(ph.o, rm); [setattr(l, 'hide_render', not rm) for l in RL]; [setattr(l, 'hide_render', not tw) for l in TL]; sl.hide_render = not sp_
        M.show(rm); B.show(not (P['red'] <= t < P['earth'] or P['air'] <= t < P['oh']) and not (P['saw'] <= t < P['end'])); the_mouse(t); the_bird(t)
        if rm: sky(hexc('#2a1233'), hexc('#2a1233'), 1, hexc('#8a6aa8'), .42)
        elif sp_: sky((0, 0, .004), (0, 0, .008), 1, hexc('#8fa0d8'), .2)
        else: h = cl((rise(t) if t < P['red'] else drop(t)) / 52); sky(mix(mix(hexc('#ffb77a'), hexc('#7fc4f2'), cl(h * 4)), hexc('#0b0626'), cl(h * 1.6 - .45)), mix(mix(hexc('#8fd0f0'), hexc('#4f9fe0'), cl(h * 3)), hexc('#050318'), cl(h * 1.7 - .4)), 1.0, mix(hexc('#cfe0ff'), hexc('#6a74b8'), h), .5 - .2 * h)
        red_ = P['red'] <= t < P['earth'] or P['air'] <= t < P['pff']; lk.data.color = hexc('#ff9a6a') if red_ else hexc('#ffe2b8')
        # the witnesses
        aw = [cl((t - q) / .16) for q in P['aw']]; aw = [_s(q) for q in aw]
        if t >= P['end']: pk = [.1, .12, .06]; g = [cl((t - P['glare'] - .05 * i) / .12) for i in range(3)]; aw = [1 - (1 - pk[i]) * _s(cl((t - P['spy'] - .07 * i) / .22)) * (1 - g[i]) for i in range(3)]
        W3.at = V(-1.75, 6.4, 3.55) if t >= P['end'] else V(-1.5, 6.4, 3.75); W3.e.scale = (1.3 if t >= P['end'] else 1.5,) * 3
        lkz = [(-.4, -.1), (.4, -.1), (0, -.35)]
        for i, w in enumerate(WIT): ho = math.sin(math.pi * cl((t - P['aw'][i]) / .2)); w.set(t, aw[i] * (1 if i != 1 else -1), lkz[i] if t < P['end'] else (cl((-1 if i != 1 else 1) * -.6, -.5, .5), -.1), .8 if t > P['check'] else .9, .14 * ho if i < 2 else 0, .3, .08 * math.sin(t * 40) * ho)
        u = t - P['peek']; so.set(t, 0, (track((-.4, 0), (.12, 0), (.2, .5, 'out'), (.42, .5), (.5, -.45, 'out'))(u), track((.12, 0), (.2, .2))(u)), track((-.3, 1.15), (.05, 1.15), (.12, .75))(u), low=.0)
        # space
        E.set(t, P['wake'] if t < P['air'] else P['wake'] - .4); vis(E.all, sp_); vis([E.moon, *E.moon.children, *[o for o, _ in E.ring.r]], False); E.sun.hide_render = E.rim.hide_render = not sp_
        if sp_:
            w = t - P['wake']; T = B.M @ V(0, 0, 0)
            for e in E.eyes:
                c = V(FAR) + V(e.o.location); d = T - c; op = cl(w * 13) * 1.05 if t < P['air'] else 1.05; e.set(math.atan2(d.x, -d.y), math.atan2(d.z, -d.y) if t < P['drop'] else -.5, op * (1 - (.92 if .78 < w < .9 and t < P['air'] else 0)), 0, .25 * cl((w - .5) * 5), 1.1 - .35 * cl(w * 7))
            E.gob.hide_render = True; vis([E.lips], True); q0 = cl((w - .45) * 6) if t < P['air'] else .2; lay(E.lips, [(.42 * math.sin(q), -2.6 + .12 * abs(q), -.62 - (.02 + .16 * q0) * math.cos(q * 1.3)) for q in [-1 + i * .2 for i in range(11)]], (.045,))
        # the way up and down
        zr = 21 + 27 * cl((t - P['up']) / 1.85) if t < P['red'] else 40; RK.location = (TX - 1.5, 1.6, zr); RK.rotation_euler = (0, .05, 0); [setattr(o, 'scale', (k_, k_, k_ * (.8 + .3 * math.sin(t * 61 + k_ * 9)))) for o, k_ in fm]; RKO_on = tw
        bf.location = (TX - 3, -5, (rise(t) if t < P['red'] else drop(t) + 6)); bf.data.energy = 260 if t < P['red'] else 900; bf.rotation_euler = (V(TX, 0, rise(t) if t < P['red'] else drop(t)) - V(bf.location)).to_track_quat('-Z', 'Y').to_euler()
        by = V(TX, 0, rise(t) if t < P['red'] else drop(t)); PG.show(tw, scarf=False); pz = V(TX - 1.5, 1.02, zr - .28); d = by - pz; PG.pose(t, at=pz, k=.95, look=(cl(math.atan2(d.x, 2.5), -.5, .5), cl(math.atan2(d.z - .9, 3), -.45, .45)), lids=1.1, pupil=.7, mouth=.6 if abs(d.z) < 5 else 0); [setattr(o, 'hide_render', True) for o in PG.feet + PG.wing]
        d = by - V(TX + 1.75, 2, 31); SH.pose(t, (TX + 1.75, 2.35, 30.35), -.3, (cl(math.atan2(d.x, 3), -.5, .5), cl(math.atan2(d.z, 3), -.45, .45)))
        ru.set(t - P['burst'] if t < P['red'] else -1); vis([hole], tw and t >= P['burst']); vis([hl], tw and t >= P['burst']); pf.set(t - P['burst'] if t < P['red'] else -1, (TX, -.2, .9), (0, -.6, .8), .32, 1.7)
        d = t - P['drop']; fea.hide_render = not (0 <= d < .3 and t < P['fall']); fea.location = SP + V(.1 + .1 * math.sin(d * 9), 0, .42 - .35 * d); fea.rotation_euler = (0, .6 * math.sin(d * 11), .3); fea.scale = (1.5,) * 3
        # tea
        u = t - P['in']; C.ripple(u if t < P['end'] else t - P['mm'] - .74, .1 if t < P['end'] else .06); sp.set(u if rm else -1, (CUP.x, CUP.y, C.top), 1.0, .02); vis(L, rm and wet(t)); lemon.matrix_world = (M.H @ Matrix.Translation((.14, -.12, .5)) @ Euler((RAD(-68), 0, .3)).to_matrix().to_4x4())
        for i, o in enumerate(dr):
            on = rm and P['in'] + .3 < t < P['end'] + .9; v = ((t * 1.1 + rnd(i)) % 1); x = (-.42, .4, -.2, .27, 0, .52)[i]; o.hide_render = not on or v < .05
            if on: o.matrix_world = M.H @ Matrix.Translation((x, (-.42, -.42, -.52, -.5, -.64, -.36)[i], (.3, .25, -.25, -.3, -.14, .1)[i] - .75 * v ** 2.2))
        steam.set(((t * .8) % 1.2) if rm and t < P['turn'] or P['hum'] <= t < P['up'] else -1, (CUP.x, CUP.y, C.top + .3), (0, 0, .7), .09, .3)
        cam.set(t)
    return s, pose
def _s(u): return u * u * (3 - 2 * u)
