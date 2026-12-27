# Day 364. The sloth moves his finger one millimetre. The planet notices. Then it is lunch.
from room import *; from wow import *; from cast import sloth, snail
SEAT = V(-.7, .98, .2); KEY = V(.98, -.36, 1.33); DESK = .95; FAR = (300, 0, 0)
def plan(F):
    P = {k: F.a(k) for k in ('eye', 'near', 'mm', 'tick', 'wave', 'earth', 'snail', 'scream', 'stop', 'lunch', 'blast', 'end')}; P['move'] = P['tick'] + .16; P['touch'] = P['earth'] + .1; P['still'] = P['scream'] + 2.13; P['go'] = P['blast'] + .1; P['press'] = P['end'] + .95; P['over'] = F.b('end'); return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {}], [0, 'choirbig', {'gain': .36, 'to': p['tick'] + .1, 'out': .01}], [p['near'], 'heart', {'gain': .6}], [p['near'] + .62, 'heart', {'gain': .7}], [p['near'] + 1.2, 'heart', {'gain': .8}], [p['near'] + 1.6, 'heart', {'gain': .9}]]
    o += [[p['move'], 'tick', {'gain': 1.3}], [p['wave'], 'shock', {'gain': 1}], [p['wave'], 'nuke', {'gain': .9}], [p['wave'] + .06, 'glass', {'gain': .5}], [p['wave'] + .12, 'wallbreak', {'gain': .5}], [p['wave'] + .3, 'gasp', {'from': .3, 'gain': .5}]]
    o += [[p['touch'], 'boom', {'pitch': .8, 'gain': .9}], [p['touch'], 'cityquake', {'to': p['snail'] - p['touch'], 'gain': .5, 'out': .005}], [p['touch'] + .3, 'pipe', {'pitch': .8, 'gain': .9}], [p['touch'] + .62, 'slide', {'gain': .3, 'dur': .5}]]
    o += [[p['snail'], 'zoom', {'dur': .13, 'gain': .7}], [p['snail'] + .3, 'munch', {'to': .85, 'gain': .9}]]
    o += [[p['scream'], 'boom', {'gain': .8}], [p['scream'], 'powerup', {'to': 2.13, 'gain': .45, 'out': .004}], [p['scream'], 'drums', {'dur': 1.6, 'gain': .4}], [p['scream'] + .3, 'riser', {'dur': 1.83, 'gain': .5}], [p['scream'] + .2, 'alarm', {'dur': 1.9, 'gain': .22}], [p['scream'] + .55, 'zap', {'gain': .9}], [p['scream'] + .55, 'boom', {'pitch': 1.1, 'gain': .7}], [p['scream'] + 1.15, 'thunder', {'gain': .8}], [p['scream'] + 1.15, 'boom', {'pitch': 1.2, 'gain': .8}], [p['scream'] + 1.6, 'zap', {'gain': 1, 'pitch': 1.2}], [p['scream'] + 1.6, 'boom', {'pitch': 1.35, 'gain': .9}]]
    o += [[p['stop'] + .3 + .035 * i, 'paper', {'pitch': .7 + .5 * rnd(i), 'gain': .5}] for i in range(5)] + [[p['lunch'] + .68, 'microwave', {'gain': .8}]]
    o += [[p['blast'], 'zoom', {'dur': .1, 'gain': .6}], [p['go'], 'sonic', {}], [p['go'], 'jet', {'from': .1, 'to': 1.6, 'gain': .8, 'out': .5}], [p['go'] + .02, 'wallbreak', {'gain': .8}], [p['go'] + .1, 'ringing', {'gain': .3}]] + [[p['go'] + .85 + .22 * i, 'bird', {'pitch': .9 + .3 * rnd(i), 'gain': .5}] for i in range(9)]
    o += [[p['press'], 'logo_fivedaysite', {'gain': 1}], [p['press'], 'punch', {'gain': .6}], [p['press'] + .12, 'levelup', {'gain': .45}], [p['end'] + .1, 'munch', {'to': .5, 'gain': .5}], [p['over'] - .75, 'riser', {'dur': .75, 'gain': .55}]]
    return o
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=hexc('#cddcf5')); bgw = s.world.node_tree.nodes['Background'].inputs; s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 12
    # the room, a year later
    WALL = own('#3f8a86', .8); wall('#3f8a86', 2.4, (.75, 2.05, 2.5, 4.3)); box((24, 20, .1), (0, -4, -.75), mat('#8a5a3c', .7), 0); box((4.9, 1.36, .13), (0, -.24, DESK - .065), mat('#e9b46f', .45), .05); box((4.6, .1, 1.7), (0, -.72, .05), mat('#b9713c', .55), .02)
    for x in (-1.1, 1.1): box((1.9, .06, .5), (x, -.78, .42), mat('#cd8449', .5), .04); ball(.07, (x, -.85, .42), mat('#ffd98a', .25, .6))
    sm, sky = glow('#b9cbe0'); box((40, .1, 30), (0, 14, 6), sm, 0); hill = own('#eef3fa', .8); b = ball(1, (3, 8.5, -1.4), hill); b.scale = (7, 3, 4.6)
    k = empty('key', None, KEY); box((1.08, .78, .1), (KEY.x, KEY.y, 1.0), mat('#2a2f3d', .4), .04); red = own('#e8331f', .28); rk = red.node_tree.nodes['Principled BSDF'].inputs; hang(box((.94, .64, .3), (0, 0, -.15), red, .09), k); words('PUBLISH', .165, (0, -.326, -.15), mat('#ffffff', .5, 0, .35), parent=k); words('PUBLISH', .165, (0, -.02, .003), mat('#ffffff', .5, 0, .35), rot=(0, 0, 0), parent=k)
    chair = empty('chair', None, (SEAT[0], SEAT[1] + .05, 0)); M = mat('#e8674a', .5); hang(box((1.0, .16, .86), (0, .56, 1.28), M, .14), chair); hang(box((.16, .1, .8), (0, .62, .8), mat('#2a2f3d', .4), .03), chair); hang(tube(.5, .16, (0, 0, .36), M, bevel=.07), chair)
    mug = empty('mug', None, (-1.62, -.2, DESK)); hang(tube(.15, .32, (0, 0, .16), mat('#fff7ea', .3), bevel=.04), mug); bpy.ops.mesh.primitive_torus_add(major_radius=.09, minor_radius=.028, location=(-.17, 0, .16), rotation=(math.pi / 2, 0, 0)); hang(bpy.context.object, mug); bpy.context.object.data.materials.append(mat('#fff7ea', .3)); mold = heap('mould', (.2, .2, .13), '#7fae54', 3); mold.location = (0, 0, .33); hang(mold, mug)
    cal = Calendar((-1.35, 2.36, 4.3), .85, .85); S, N = sloth.make(), snail.make(); web = Web(6)
    # 364 days of letters, up to the ceiling
    say = ['Hi!', 'News?', 'HELLO', 'Ready?', '???', 'Alive?', 'Soon?', '...', 'Pls', '!!!', 'Hello?!', 'Hi. Me.']; spots = []
    for x0, y0, n, h in ((-1.75, 1.95, 20, 3.7), (-2.55, 1.5, 20, 4.0), (1.95, 1.5, 15, 2.5), (-1.85, .35, 9, 1.7), (1.85, .5, 6, 1.35), (.35, 2.1, 14, 2.6), (-.6, 2.15, 13, 3.0), (-3.2, .8, 12, 3.0)):
        for i in range(n): r = lambda q: rnd(i * 3.1 + x0 * 7 + q) - .5; spots.append((V(x0 + .5 * r(1), y0 - .035 * i % .3 - .25 * rnd(i + x0), -.45 + (h + .5) * i / n + .1 * r(2)), (-.35 + .5 * r(3), .9 * r(4), .5 * r(5)), say[int(rnd(i + x0 * 3) * 12)]))
    for i, (x, y) in enumerate(((-1.28, .15), (-1.45, .25), (-1.1, .3), (1.92, -.1), (1.9, .15), (-1.95, -.35))): spots.append((V(x, y, DESK + .16 + .07 * i % .15), (-.6, .2 * (i - 2), .3 * (i - 2)), say[i]))
    L = Letters([(-9, tuple(p), t[0], t[2], w) for p, t, w in spots]); H = Blast(L.o, [p for p, _, _ in spots], [t for _, t, _ in spots], (KEY.x - .15, -.4, .6), 3.9, 3.9, 3, -.6)
    # winter on everything
    hatsnow = heap('hatsnow', (.62, .5, .26), seed=2); armsnow = hose('armsnow', mat('#ffffff', .75), 18); drift = [heap('drift', (.7, .4, .14), seed=11 + i) for i in range(2)]; drift[0].location = (-1.55, -.42, DESK); drift[1].location = (.1, .15, DESK); snow = Flakes(46, 'snow', ['#ffffff'], (-1.6, .4, 4.6), (1.4, .2, .6, 4.4, 3.4, .4), 4.2, 3, .028); dust = Flakes(26, 'snow', ['#ffe9b8'], (-.6, -1.4, 1.2), (.9, -.6, 3.0, 2.6, 1.6, .8), 6, 4, .009)
    # wow
    sh, sh2 = Shock('#fff0b8', 3, (.05, -1, .12)), Shock('#ffffff', 2, (0, 0, 1)); gl = Glass(26, (1.4, 2.35, 3.4), (1.2, 1.7)); ru = Rubble(34, (SEAT.x, 2.3, 1.75), (2.0, 2.4)); hole = Hole(shape(SLOTH, (SEAT.x, 1.55), 1.02), 2.38); au = Aura(20); bo = Bolt(4); E = Planet(FAR); puff, puff2 = Puff(26), Puff(10, '#ffffff'); crumbs = Rubble(34, (KEY.x, -.5, 1.42), (.8, .1), ('#ffe23a', '#ffffff', '#57e389', '#ff7ab8', '#3aa8ff'), 11, 1.5, -.6, .28, 4.2)
    leaf = cap('leaf', 1, .95, mat('#57b53a', .5), .07, 5, 18); veins = [hose('vein', mat('#e0523a', .5), 8, S.eyes[1].o) for _ in range(9)]
    for i, o in enumerate(veins):
        an = i * .7 + .4 * rnd(i); R = S.eyes[1].r * 1.012; lay(o, [(V(math.sin(q) * math.cos(an + .1 * math.sin(j * .8 + i * 2)), -math.cos(q), math.sin(q) * math.sin(an + .1 * math.sin(j * .8 + i * 2))) * R) for j, q in enumerate([1.32 - .085 * j for j in range(8)])], (.0034, .0024, .0012))
    ref = hang(box((.05, .012, .032), (0, 0, 0), mat('#e01205', .25, 0, .35), .015), S.eyes[1].o); ref.location = V(.2, -.95, -.24) * S.eyes[1].r * 1.05
    key_l = light((-3.6, -5.5, 6.2), (0, .3, 1.6), 430, 3.4, '#dfe8ff'); fill = light((5, -6, 3.2), (.2, .3, 1.5), 230, 5, '#ffe6d2'); back = light((-.8, .9, 7.6), (-.3, .6, 2), 340, 3.2, '#ffffff'); spot = light((.2, -.4, 5.2), (.4, 0, 1.4), 420, .7, '#ffe6a8'); low = light((1.2, -2.6, .7), (-.2, .5, 2), 60, 1.4, '#ff4a2a')
    # when things happen
    mv, wv, sc, st, lu, bl, go, pr = P['move'], P['wave'], P['scream'], P['still'], P['lunch'], P['blast'], P['go'], P['press']
    gap = track((0, .20), (P['near'], .17), (mv - .04, .13), (mv, .095, 'snap'), (wv, .095), (sc, .095), (st - .1, .004, 'in'), (st, .0), (lu, .0), (lu + .5, .25))
    lean = track((0, .3), (sc, .26), (sc + .3, .34), (st, .34), (st + .16, .12, 'over'), (bl, .1), (go, .3)); roll = track((0, .25), (st, .27), (st + .2, .06, 'over'), (bl, .05), (go, -.1)); yaw = track((0, .3), (st, .33), (st + .22, -.02, 'over')); hrl = track((0, 0), (st, .04), (st + .3, -.1))
    lids = track((0, .52), (.1, 1.15, 'out'), (.9, .95), (P['near'], .8), (mv, .5), (wv, .5), (wv + .1, .75), (sc - .01, .7), (sc, .55), (sc + .6, 1.15), (st, 1.15), (st + .12, .55), (lu - .02, .5)); frown = track((0, .9), (sc, 1.0), (sc + .4, 1.6), (st, 1.6), (st + .1, 0)); smile = track((0, -.3), (st, -.4), (st + .15, .3), (lu + .3, .9)); brow = track((0, .1), (st, .1), (st + .15, .5, 'over')); pup = track((0, 1.5), (.07, 1.5), (.2, .55, 'over'), (1.2, .7), (P['near'], .95), (sc, .7), (st, .55), (st + .12, 1))
    rise = track((sc, 0), (sc + .5, .1), (st - .1, .42), (st, .42), (st + .13, 0, 'in')); jump = track((lu + .45, 0), (bl, -.16), (go - .02, -.2), (go + .1, .5, 'lin')); away = track((go - .03, 0), (go + .1, 2.4, 'in'))
    red_ = track((sc - .02, 0), (sc, 1, 'cut'), (st, 1), (st + .02, 0, 'cut')); sun = track((go, 0), (go + .12, 1, 'out')); power = track((sc, 0), (sc + .35, .45, 'over'), (st - .05, 1), (st, 1), (st + .03, 0, 'cut'))
    room = lambda t: not P['earth'] <= t < P['snail']
    def body(t):
        tr = power(t) * .012; at = SEAT + V(shiver(t, tr, 13), away(t), rise(t) + jump(t) + .5 * shiver(t, tr, 17)); tp = KEY + V(-.12, .06, .055 + gap(t)) + V(shiver(t, .004 + tr, 10), 0, 0); w = V(.72, -.62, .05)
        def cheek(c): u = cl(power(t) * 3); p = c.H @ V(-.6, -.2, -.62); q = at + V(-1.0, -.45, 1.25 + .1 * math.sin(t * 40) * u); return dict(at=V(p).lerp(q, u), way=(c.H.to_3x3() @ V(-.06, .05, 1)).lerp(V(-.2, -.4, 1), u), up=(-.5, -.85, 0), bend=(-1, -.1, -.8), long=1.3)
        def free(c): p = at + V(-.85, -.3, 1.05 + .3 * cl((t - bl) * 9)); return dict(at=p, way=V(-.5, -.3, .5 if t > bl else -.8), bend=(-1, .2, -.6), long=1.25)
        S.pose(t, at=at, lean=lean(t), roll=roll(t), head=(yaw(t) + .015 * wander(t, .8), .03 * wander(t, .7, 2) + .12 * power(t), hrl(t) + shiver(t, tr * .6, 15)), look=S_eye(t), lids=lids(t), smile=smile(t), brow=brow(t), frown=frown(t), low=track((lu + .2, 0), (lu + .45, .7))(t), mouth=max(F.loud(t), .8 + .12 * math.sin(t * 50)) * cl((t - sc) * 14) if sc <= t < st else F.loud(t) * .75, wide=1.15 if sc <= t < st else 1., pupil=pup(t), hands=(cheek if t < st + .05 else free, None), sway=lambda q: roll(q) + yaw(q) * .5, legs=False, awake=t < lu - .1 and not P['near'] + .3 < t < P['mm'], breath=.3)
        h = S.reach(tp, w); h['bend'] = (0, -.3, -1); sho = S.Bs @ V(.3, -.02, .84) if hasattr(S, 'Bs') else S.B @ V(.3, -.02, .84); off = cl((t - lu - .05) / .3)
        if off > 0: h['at'] = V(h['at']).lerp(at + V(.95, -.35, 1.1 + .35 * cl((t - bl) * 9)), off); h['way'] = w.lerp(V(.5, -.3, .5), off)
        h['long'] = max(1.0, (V(h['at']) - sho).length + .05); place(S.paws[1], aim(V(h['at']), V(h['way']), (0, 0, 1))); q = limb(sho, h['at'], h['long'], (0, -.3, -1)); S.line[1] = q; lay(S.arms[1], q, S.ARMR); return tp
    def S_eye(t): return V(EY) if t < P['near'] and EY else (KEY + V(-.12, 0, .1)) if t < st + .06 else V(.0, -6, 2.2)
    def eyecam(t): p = S.H @ V(.36, -.55, .06); return dict(at=S.H @ V(.42, -1.62 + .1 * math.exp(-t * 14), -.02), look=p + V(-.02, 0, .03), lens=55 + 9 * t, roll=-.04)
    wide = lambda t: dict(at=(.1, -8.7 + .25 * (t - wv), 2.35), look=(.12, 0, 1.85), lens=51)
    def earth(t): u = t - P['touch']; b = V(FAR); return dict(at=b + V(0, -13.5 - 1.6 * cl(u) - .7 * math.exp(-max(0, u) * 6) * (u > 0), .6), look=b + V(.15, 0, .7), lens=38, roll=.05 - .05 * u)
    def zoomsnail(t): u = t - P['snail']; return dict(at=(.1, -8.7, 2.35), look=V(.12, 0, 1.85).lerp(V(-.02, -.8, 1.24), cl(u / .1)), lens=crash(t, P['snail'] + .02, 51, 232, .1))
    def hero(t): u = cl((t - sc) / 2.13); return dict(at=V(.1, -4.5, 1.0).lerp(V(-.62, -2.75, 1.14), u ** 1.3), look=V(.05, .3, 1.95).lerp(V(-.42, .3, 2.2), u), lens=27, roll=-.16 + .3 * u)
    def calm(t): u = cl((t - lu) / .6); return dict(at=V(-.05, -5.3, 2.05).lerp(V(-.12, -4.4, 2.1), u * u), look=V(-.2, .5, 1.95).lerp(V(-.45, .5, 2.0), u * u), lens=42)
    cam = Cam([(0, eyecam), (P['near'], lambda t: dict(at=V(1.42, -2.05, 1.3).lerp(V(1.32, -1.85, 1.33), (t - P['near']) / 2), look=V(.42, .1, 1.72), lens=22, roll=.06)), (P['mm'], lambda t: dict(at=S.H @ V(.55 - .1 * (t - P['mm']), -3.0 + .35 * (t - P['mm']), -.12), look=S.H @ V(.03, -.4, .02), lens=33, roll=-.1)), (P['tick'], lambda t: dict(at=(.95, -1.75, 1.46), look=KEY + V(-.12, 0, .13), lens=62)), (wv, wide), (P['earth'], earth), (P['snail'], zoomsnail), (sc, hero), (P['stop'], calm), (bl, lambda t: dict(at=(.05, -8.3, 2.3), look=(-.1, 0, 1.95), lens=48)), (P['end'], lambda t: dict(at=V(.75, -4.5, 1.75).lerp(V(.72, -4.2, 1.72), (t - P['end']) / 2.7), look=V(.42, 0, 2.36), lens=35))], [(0, .5, .3), (P['mm'], .35, .9), (mv, .06, .1), (wv, 2.6, .55), (P['touch'], 1.4, .5), (sc, .8, .3), (sc + .55, .8, .2), (sc + 1.15, 1.2, .3), (sc + 1.6, 1.2, .25), (go, 3.0, .45), (pr, .25, .2)])
    fz, EY = {}, []; sweat = [blob('sweat', [('b', (0, 0, 0), (.036, .03, .036)), ('s', (0, 0, .01), (0, 0, .062), .026, .006)], mat('#8fd6ff', .04, 0, .12), .01, 3) for _ in range(3)]
    def pose(t):
        f = go + .16; on = t < f
        if t < P['near']: EY.clear(); body(t); EY.extend(S.H @ V(.40, -1.62, .02))
        body(t) if on else None
        for o in allof(S): o.hide_render = not on
        for o in S.feet + S.legs: o.hide_render = True
        for f_ in S.feet: [setattr(c, 'hide_render', True) for c in f_.children_recursive]
        eye = t < P['near']; [setattr(o, 'hide_render', not eye) for o in veins]; ref.hide_render = not eye
        for i, o in enumerate(sweat):
            u = (t - P['mm'] + .1 - .22 * i) / .75; o.hide_render = not (P['mm'] <= t < P['tick'] and 0 < u); x = (.6, -.5, .47)[i]
            if not o.hide_render: o.matrix_world = S.H @ Matrix.Translation((x + .03 * u * (1 if x > 0 else -1), (-.40, -.42, -.44)[i] - .03, .22 - .42 * u ** 1.6))
        # light: a grey winter day, then a red alarm, then sun through the hole
        r = red_(t); pul = .5 + .5 * math.sin((t - sc) * 2 * math.pi * 1.45); sp = not room(t); u = sun(t); key_l.data.color = mix(mix(hexc('#dfe8ff'), hexc('#ff3a22'), r), hexc('#fff0cc'), u); key_l.data.energy = 430 * (1 - .4 * r) + 330 * u; fill.data.energy = 110 * (1 - .75 * r); back.data.energy = 360 + 120 * r; spot.data.energy = (150 if t < P['earth'] else 60) * (1 - r) * (1 - u); low.data.energy = 14 + r * (60 + 80 * pul); low.data.color = hexc('#ff4a2a') if r else hexc('#ffb070')
        sky(mix(hexc('#b9cbe0'), hexc('#7fd0ff'), u), 1.05 * (1 - .6 * r)); bgw[0].default_value = (0, 0, .004, 1) if sp else (*mix(mix(hexc('#cddcf5'), hexc('#ff8a6a'), r), hexc('#ffe9c8'), u), 1); bgw[1].default_value = .42 * (1 - .55 * r); hill.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*mix(hexc('#eef3fa'), hexc('#79c552'), u), 1)
        E.set(t, P['touch']); [setattr(o, 'hide_render', not sp) for o in E.all]; E.sun.hide_render = E.rim.hide_render = not sp
        if not sp: [setattr(o, 'hide_render', True) for o, _ in E.ring.r]
        cal.set(t, 365 if t > P['end'] + .4 else 364, [wv + .04 * i for i in range(6)] + [P['end'] + .35])
        # letters: lying, thrown, floating while he screams, dropped
        if t < wv: H.set(-1)
        elif t < sc: H.set(t - wv)
        else:
            fl = cl((t - sc) / 1.3) ** .7 if t < st else 1; dr = cl((t - st) / .24) ** 2 if t > st else 0; tt = min(t, st)
            for i, o in enumerate(L.o):  # they float round him like small moons, then all fall at once
                x = -2.3 + 4.6 * rnd(i + 1); lo, hi = V(x, .9 + 1.2 * rnd(i + 4), -.62), 1.1 + 3.1 * rnd(i + 3) + .12 * math.sin(tt * 4 + i); z = lo.z + (hi - lo.z) * fl * (1 - dr) + dr * (.12 * rnd(i) + (1.7 if x < -1.2 and i % 3 == 0 else 0)); o.location = (x + .15 * math.sin(tt * 2 + i * 2), lo.y - .5 * (abs(x + .7) > 1.1) * rnd(i + 6), max(-.6, z)); o.rotation_euler = tuple((rnd(i * 3 + j) - .5) * 2.2 + tt * (rnd(i + j * 5) - .5) * 2.4 for j in range(3)); [setattr(c, 'hide_render', i % 2 == 1 and t > P['end']) for c in o.children]
        [setattr(c, 'hide_render', eye) for e in L.o for c in e.children] if t < sc else None
        # snow and cobweb on him until he starts to scream
        g = 1 if t < wv + .04 else 0; ln = S.line[1]; Mh = S.H @ Matrix.Translation((.02, .06, .66)) @ Euler((RAD(-14), 0, 0)).to_matrix().to_4x4() if on else None; hatsnow.hide_render = t > sc
        if t <= sc: hatsnow.matrix_world = Mh
        armsnow.hide_render = not g; [setattr(o, 'hide_render', t > sc) for o in drift]
        if g: lay(armsnow, [p + V(0, 0, .095) for p in ln[4:14]], (.02, .085, .1, .09, .1, .02))
        if g and not eye: c = V(ln[9]) - V(0, 0, .1); web.set(c, [(c.x - .52 + i * .17, .3 - .05 * i, DESK + .005) for i in range(6)], 1)
        else: web.set((0, 0, 0), [(0, 0, 0)] * 6, 0)
        snow.set(t, cl(1 - (t - go) * 3) if t > go else 1); dust.set(t, 1 if P['near'] <= t < wv else 0)
        # hat lifted by the pressure, left in the air when he goes
        S.hat.location = V(0, .035, .1 + .3 * power(t) + .05 * power(t) * math.sin(t * 31)); S.hat.rotation_euler = (RAD(-14), RAD(4) + .15 * power(t) * math.sin(t * 27), 0)
        if t > go:
            if 'hat' not in fz: body(go - .001); bpy.context.view_layer.update(); fz['hat'] = S.H @ Matrix.Translation((0, .035, .1)); body(t) if on else None
            q = max(0, t - go - .5); h = V(fz['hat'].translation) + V(.12 * math.sin(q * 5) - .62 * q ** .8, -.1, .3 + .05 * math.sin(t * 9) * (q == 0) - (1.15 * q if q else 0)); h.z = max(1.02 if h.x > -1.5 else -.2, h.z); S.hat.parent = None; S.hat.location = h; S.hat.rotation_euler = (RAD(-10), .35 * math.sin(q * 5), .5 * q); [setattr(o, 'hide_render', False) for o in S.hat.children_recursive if o.type != 'EMPTY']
        else: S.hat.parent = S.head
        # the snail does not care
        ms = V(-.02, -.62, DESK); b_ = track((pr - .3, 0), (pr - .02, .3, 'in'), (pr + .12, .3), (pr + .4, 0, 'over'))(t); sx = track((P['end'], .0), (P['end'] + .55, .28))(t); chewing = .5 + .5 * math.sin(t * 17) if (P['snail'] + .28 < t < sc or t < P['earth']) else 0
        lk = track((0, 0), (P['snail'], 0), (P['snail'] + .82, 0), (P['snail'] + .9, 1), (sc, 1), (sc + .1, 0), (go, 0), (go + .5, 2), (P['end'], 2), (P['end'] + .15, 3), (P['end'] + .4, 3), (P['end'] + .5, 1), (P['end'] + .62, 1), (pr - .28, 3), (pr + .3, 3), (pr + .42, 1))(t); W = [V(-.3, -1.6, 1.1), V(.1, -8.7, 2.35) if t < sc else V(.75, -4.5, 1.8), V(-.75, 2.4, 1.9), KEY + V(-.3, 0, .1)]; i = min(int(lk), 2)
        N.pose(t, at=ms + V(sx, 0, 0), turn=.22 if t < P['end'] else .22 + .5 * cl((t - P['end']) * 3), crawl=sx, up=.35 + .22 * chewing, look=tuple(W[i].lerp(W[i + 1], lk - i)), lids=track((0, .6), (P['snail'], .62), (go, .5), (go + .08, 1.1, 'over'), (P['end'], 1.0), (P['end'] + .5, .55), (pr + .4, .55), (pr + .5, .35))(t), tall=1.0, bow=(b_, -.02))
        leaf.hide_render = not (P['snail'] <= t < sc or t < P['earth']); z = .15 * (1 - .22 * math.floor(cl((t - P['snail'] - .3) / .8) * 3)); leaf.scale = (z, z * .3, z * .75); leaf.location = N.w @ V(.0, -.4, .2 + .012 * chewing); leaf.rotation_euler = (.9, .5, .6)
        k.location = KEY - V(0, 0, .07 * cl((t - pr) / .04) * (1 - .4 * cl((t - pr - .1) / .15))); gr = cl((t - pr) / .08); red.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*mix(hexc('#e8331f'), hexc('#0c9a3a'), gr), 1); rk['Emission Color'].default_value = (*mix(hexc('#ff2a10'), hexc('#35e070'), gr), 1); rk['Emission Strength'].default_value = 1.0 * r * pul + .1 * gr
        # wow
        tip = KEY + V(-.12, 0, .06); sh.set(t - wv, tip, 8.5, .6); sh2.set(t - pr, KEY + V(0, 0, .06), 1.6, .4); gl.set(t - wv - .06); [setattr(o, 'hide_render', o.hide_render or t > P['earth']) for o in gl.o]; ru.set(t - go - .03); [setattr(o, 'hide_render', o.hide_render or t > P['end']) for o in ru.o]; hole.show(t >= go + .04); au.set(t, SEAT + V(0, .75, .55 + rise(t)), power(t), 1.15, 3.0); crumbs.set(t - pr)
        hd = SEAT + V(0, .5, 2.6 + rise(t)); bo.set(t, [(V(-2.2, 1.6, 5.2), hd), (V(2.3, 1.4, 5), hd + V(.3, 0, -.2)), (hd, tip), (V(-1.9, .5, .9), hd + V(-.5, 0, -.8))][:int(4 * power(t) + .5)])
        puff.set(t - go - .02, (SEAT.x, 1.9, 1.5), (0, -.9, .1), .2, 1.75); puff2.set(t - wv - .02, tuple(tip), (0, -.3, .1), .1, .8); chair.rotation_euler = (0, 0, track((go, 0), (go + 2.4, 5.5, 'out'))(t)); chair.location = V(SEAT[0], SEAT[1] + .05, 0)
        cam.set(t)
    return s, pose
_all = {}
def allof(c):
    if id(c) not in _all: _all[id(c)] = [x for q in [c.body, c.head] + c.paws for x in q.children_recursive if x.type != 'EMPTY'] + c.arms
    return _all[id(c)]
