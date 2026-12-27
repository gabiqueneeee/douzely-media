# The sloth only has to press one key. Spring, summer, autumn, winter. A snail overtakes him. Then it is lunch.
from room import *; from cast import sloth, snail
SEAT = (-.7, .98, .2); KEY = V(.98, -.36, 1.33); DESK = .95
def plan(F):  # every moment of the story in one place, for the pictures and for the sounds
    P = dict(L=[F['lapse1'], F['lapse2'], F['lapse3']], oh=F.a('oh', .1), lunch=F.a('lunch'), go=F.b('lunch', .02), end=F.b('gone')); P['tears'] = [a + .02 + i * .1 for a, b in P['L'] for i in range(6)] + [P['go'] + 1.45]; P['pass'] = F.a('autumn', .35)
    # the client writes. Slowly at first
    (a1, b1), (a2, b2), (a3, b3) = P['L']; T = [.02, 1.55] + [a1 + .08 + i * .1 for i in range(5)] + [F.a('summer', 1.3)] + [a2 + .05 + i * .09 for i in range(6)] + [F.a('autumn', 1.7)] + [a3 + .05 + i * .08 for i in range(8)] + [F.a('winter', 1.3), F.a('winter', 2.6)]; say = ['Hi!', 'News?', 'Hello?', 'Hi again', 'Ready?', 'Hello?', 'News??', 'Hello??', 'Soon?', 'HELLO', 'Ready??', 'Hello?!', '???', 'News???', 'HELLO??', '?????', 'Hi. Me.', '!!!', 'HELLO!!', '???', 'Alive?', '?!?!', 'HELLO', '...', 'Pls']
    P['mail'] = []
    for i, t in enumerate(T):
        j, n = i // 5, i % 5; x = (-1.42, 1.38, .02, .74, -.72)[n] + (.35 if j % 2 else 0) + .05 * (rnd(i) - .5); P['mail'].append((t, (x, -1.95 + .2 * j - .075 * (n % 2 if n < 4 else 1) , -.47 + .235 * j), -.66 - .1 * rnd(i + 5), .16 * (rnd(i + 7) - .5), say[i]))
    return P
def sounds(F):
    P = plan(F); s, m, a, w = F['spring'], F['summer'], F['autumn'], F['winter']; o = [[0, 'birds', {'dur': s[1], 'gain': .5}], [m[0] - .2, 'crickets', {'dur': m[1] - m[0] + .2, 'gain': .8}], [a[0] - .3, 'wind', {'dur': a[1] - a[0] + .4, 'gain': .3}], [w[0] - .3, 'wind', {'dur': w[1] - w[0] + .4, 'gain': .45, 'pitch': .8}]]
    o += [[x, 'flutter', {'dur': .3, 'gain': .24, 'pitch': 1 + .06 * (i % 6)}] for i, x in enumerate(P['tears'][:-1])] + [[x[0], 'whoosh', {'dur': .7, 'gain': .2}] for x in P['L']]
    o += [[P['pass'] + .55, 'blip', {'pitch': 1.5, 'gain': .5}], [w[0] + .3, 'tension', {'dur': P['oh'] - w[0] - .3, 'gain': .4}], [P['oh'], 'boing', {'pitch': 1.7, 'gain': .35}], [P['go'] - .02, 'zip', {'gain': .8}], [P['go'] + .1, 'spin', {'gain': .5}], [P['go'] + .86, 'plop', {'gain': .9}], [P['go'] + 1.45, 'flutter', {'dur': .3, 'gain': .8}], [P['go'] + 1.75, 'boing', {'pitch': .7, 'gain': .4}]]
    o += [[max(0, t - .03), 'paper', {'gain': .55, 'pitch': .8 + .4 * rnd(i)}] for i, (t, *_) in enumerate(P['mail'])]
    return o
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=hexc('#ffe9d0')); bgw = s.world.node_tree.nodes['Background'].inputs; s.render.resolution_percentage = 70; s.cycles.samples = 16; s.view_settings.look = 'AgX - High Contrast'
    # the room
    wall('#3f8a86', 2.4, (-2.15, .62, 1.75, 4.6)); box((20, 14, .1), (0, -2, -.75), mat('#8a5a3c', .7), 0); box((4.9, 1.36, .13), (0, -.24, DESK - .065), mat('#e9b46f', .45), .05); box((4.6, .1, 1.7), (0, -.72, .05), mat('#b9713c', .55), .02)
    for x in (-1.1, 1.1): box((1.9, .06, .5), (x, -.78, .42), mat('#cd8449', .5), .04); hang(ball(.07, (x, -.85, .42), mat('#ffd98a', .25, .6)), None)
    # outside
    sm, sky = glow('#9fdcff'); q = box((40, .1, 30), (0, 14, 6), sm, 0); hill = own('#6fbf4b', .8); b = ball(1, (-3, 8.5, -2.4), hill); b.scale = (7, 3, 4.6); crown = own('#ff9ec4', .7); tube(.13, 1.6, (-1.75, 5, 1.9), mat('#7a4b30', .8)); C = [ball(r, p, crown) for r, p in ((.62, (-1.75, 5, 3.05)), (.45, (-2.2, 4.9, 2.75)), (.45, (-1.3, 4.9, 2.7)))]; hillc, crownc = tint(hill), tint(crown)
    # the desk: the key, a chair, a mug
    k = empty('key', None, KEY); box((1.08, .78, .1), (KEY.x, KEY.y, 1.0), mat('#2a2f3d', .4), .04); hang(box((.94, .64, .3), (0, 0, -.15), mat('#e8331f', .28), .09), k); words('PUBLISH', .165, (0, -.326, -.15), mat('#ffffff', .5, 0, .35), parent=k); words('PUBLISH', .165, (0, -.02, .003), mat('#ffffff', .5, 0, .35), rot=(0, 0, 0), parent=k)
    chair = empty('chair', None, (SEAT[0], SEAT[1] + .05, 0)); M = mat('#e8674a', .5); hang(box((1.0, .16, .86), (0, .56, 1.28), M, .14), chair); hang(box((.16, .1, .8), (0, .62, .8), mat('#2a2f3d', .4), .03), chair); hang(tube(.5, .16, (0, 0, .36), M, bevel=.07), chair)
    mug = empty('mug', None, (-1.62, -.2, DESK)); hang(tube(.15, .32, (0, 0, .16), mat('#fff7ea', .3), bevel=.04), mug); bpy.ops.mesh.primitive_torus_add(major_radius=.09, minor_radius=.028, location=(-.17, 0, .16), rotation=(math.pi / 2, 0, 0)); hang(bpy.context.object, mug); bpy.context.object.data.materials.append(mat('#fff7ea', .3)); mold = heap('mould', (.2, .2, .1), '#7fae54', 3); mold.location = (0, 0, .31); hang(mold, mug)
    cal = Calendar((1.34, 2.36, 2.42), .92, .92); S, N = sloth.make(), snail.make(); mail = Letters(P['mail']); web, web2 = Web(6), Web(5, 3); puff, puff2 = Puff(10), Puff(7, '#ffffff')
    petals = Flakes(16, 'leaf', ['#ff9ec4', '#ffc4da'], (-2.6, 1.9, 3.6), (2.4, -.8, 1.2, .8, 2.2, 1.6), 3.4, 1, .085); leaves = Flakes(16, 'leaf', ['#e8641e', '#f2a01e', '#c8381e'], (-2.8, 1.9, 3.8), (2.6, -.9, 1.1, .8, 2.2, 1.8), 2.6, 2, .1); snow = Flakes(60, 'snow', ['#ffffff'], (-1.4, .4, 4.4), (.6, .2, .6, 4.4, 3.4, .4), 4.2, 3, .026); lying = []
    for i in range(9): o = cap('leaf', 1, .95, mat(['#e8641e', '#f2a01e', '#c8381e'][i % 3], .55), .06, 5, 18); lying.append((o, (-2 + 2.2 * rnd(i + 40), -.75 + .75 * rnd(i + 50), DESK + .02), rnd(i) * 6))
    hatsnow = heap('hatsnow', (.62, .5, .26), seed=2); pawsnow = hang(heap('pawsnow', (.2, .24, .1), seed=5), S.paws[1]); pawsnow.location = (0, .14, .09); armsnow = hose('armsnow', mat('#ffffff', .75), 18); shellsnow = hang(heap('shellsnow', (.16, .26, .1), seed=7), N.shell); shellsnow.location = (0, 0, .21); drift = [heap('drift', (.7, .4, .14), seed=11 + i) for i in range(3)]; [setattr(o, 'location', p) for o, p in zip(drift, ((-1.6, -.3, DESK), (-.9, .22, DESK), (1.95, -.3, DESK)))]
    key_l = light((-3.6, -5.5, 6.2), (0, .3, 1.6), 900, 3.4, '#fff1dc'); fill = light((5, -6, 3.2), (.2, .3, 1.5), 260, 5, '#ffe6d2'); back = light((-1.2, 3.6, 4.4), (-.3, .6, 2), 260, 2.2, '#ffffff'); out = light((-5, 1, 9), (-2, 6, 2), 1800, 4)
    cam, look = camera((.1, -9.4, 2.75), (.12, 0, 1.76), 56)
    # movement
    (a1, b1), (a2, b2), (a3, b3) = P['L']; oh, lu, go, win = P['oh'], P['lunch'], P['go'], F.a('winter')
    season = track((a1, 0), (b1, 1), (a2, 1), (b2, 2), (a3, 2), (b3, 3)); day = track((a1, 1), (b1, 90), (a2, 90), (b2, 203), (a3, 203), (b3, 364)); lap = lambda t: next((cl((t - x) / (y - x)) for x, y in P['L'] if x <= t <= y), None)
    A, Z = V(-.08, -.2, 1.16), KEY + V(-.12, .06, .055); far = track((0, 0), (a1, .13), (b1, .36), (a2, .4), (b2, .62), (a3, .66), (b3, .86), (oh, 1), (oh + .1, 1))
    def tip(t):
        u = far(t); p = A.lerp(Z, u) + V(0, 0, .2 * math.sin(math.pi * u ** .9)); h = cl((t - win) / .6) * cl((oh - t) / .1); return p + V(shiver(t, .007, 9), 0, .008 * math.sin(t * 61)) * h + V(0, 0, .012 * math.sin(t * 1.3))
    away = track((go - .3, 0), (go - .02, .16, 'out'), (go + .2, -5.6, 'in')); crouch = track((lu, 0), (go - .04, .2, 'out'), (go + .06, -.05, 'lin'))
    lean = track((0, .06), (a1, .1), (b3, .2), (oh, .24), (oh + .16, .12, 'over')); roll = track((0, .02), (a1, .05), (b1, .1), (b2, .16), (b3, .22), (oh, .25), (oh + .18, .1, 'over'), (go - .3, .1), (go - .02, .22), (go + .1, -.6, 'lin'))
    yaw = track((0, .02), (.9, .05), (1.5, .3), (a1, .3), (b1, .1), (a2, .15), (b2, .1), (P['pass'] + .2, .0), (P['pass'] + 1, .3), (b3, .34), (oh, .36), (oh + .14, -.06, 'over'), (go - .2, -.06), (go, -.6)); hr = track((0, -.14), (b1, -.18), (b2, -.1), (b3, -.02), (oh, 0), (oh + .16, .06, 'over'), (go, 0))
    lids = track((0, .58), (a1, .5), (b1, .4), (F.a('summer', .4), .6), (a2, .5), (b2, .34), (P['pass'] + .3, .5), (a3, .42), (b3, .3), (win + .8, .5), (oh - .05, .55), (oh + .07, 1.15, 'out')); smile = track((0, .9), (a3, .7), (b3, .2), (oh - .1, .1), (oh + .08, -.2), (lu, 0), (lu + .12, 1.2)); brow = track((0, .3), (oh - .05, .1), (oh + .08, 1.25, 'over')); low = track((0, .5), (oh, .3), (oh + .06, 0), (lu, 0), (lu + .15, .75)); frown = track((b3, 0), (win + .5, .5), (oh, .7), (oh + .08, -.2))
    frost = track((b3 - .25, 0), (b3 + .5, .75, 'lin'), (oh, 1)); leafy = track((b2 - .4, 0), (b2, 1), (b3 - .35, 1), (b3 - .1, 0)); grown = track((a2 + .2, 0), (b2, .45), (a3, .5), (b3, 1))
    cx = track((F.a('summer', -.1), -2.6), (a2, -1.42, 'lin'), (b2, -.72, 'lin'), (a3, -.16, 'lin'), (b3 - .1, .04), (b3, .04))
    def eyes(t):  # where the sloth looks
        c, kk = V(.1, -9.4, 2.9), KEY + V(-.1, 0, .1); pas = V(cx(t) + .2, -.62, 1.3); w = track((.75, 0), (1.05, 1), (a1, 1), (b1, 0), (F.a('summer', 1.1), 0), (F.a('summer', 1.35), 1), (P['pass'], 1), (P['pass'] + .15, 2), (P['pass'] + .95, 2), (P['pass'] + 1.15, 1), (oh, 1), (oh + .05, 0))(t); return c.lerp(kk, cl(w)) if w <= 1 else kk.lerp(pas, w - 1)
    frozen = {}
    def body(t):
        x = away(t); gone = t > go; st = 1 + (.14 * cl((oh + .14 - t) / .14) if oh < t < oh + .14 else 0) - crouch(t) * .6; swing = lambda q: V(away(q), 0, 0)
        def cheek(c):  # the other hand holds up his head
            p = c.H @ V(-.6, -.2, -.62); return dict(at=p, way=c.H.to_3x3() @ V(-.06, .05, 1), up=(-.5, -.85, 0), bend=(-.5, -.3, -1), long=1.25)
        def free(c): u = cl((t - oh) / .16); p = V(SEAT) + V(-.75 + x * .9, -.35, 1.45 + .5 * u - 1.2 * cl(t - lu)); q = cheek(c); return dict(at=q['at'].lerp(p, _u(u)), way=V(q['way']).lerp(V(-.3, -.2, 1), u), up=q['up'], bend=(-1, .2, -.6), long=1.25)
        tp = tip(min(t, oh)); w = V(.62, -.72, -.12).lerp(V(.72, -.62, .05), far(t)); h = S.reach(tp, w); h['bend'] = (0, -.3, -1); h['long'] = (V(h['at']) - V(SEAT[0] + .3, .9, 1.36)).length + .045
        if t > lu: u = cl((t - lu) / (go - lu)); h['at'] = V(h['at']).lerp(V(SEAT) + V(1.26, -.42, 1.5), EASE['out'](u)) + V(away(t - .05), 0, 0); h['way'] = w.lerp(V(.5, -.5, .9), u)
        S.pose(t, at=V(SEAT) + V(x, 0, 0), lean=lean(t), roll=roll(t), drop=cl(crouch(t), 0, 1), stretch=st, head=(yaw(t) + .02 * wander(t, .8), .02 + .03 * wander(t, .7, 2) + nod(t, F.a('spring', 1.6), 1, .1, .5), hr(t) + .015 * wander(t, .6, 5)), look=eyes(t), lids=lids(t), low=low(t), smile=smile(t), brow=brow(t), frown=frown(t), mouth=max(F.loud(t) * .85, .5 * cl((t - oh) * 12)), wide=.72 if oh < t < lu else 1.0, pupil=.84 if oh < t < lu else 1, hands=(cheek if t < oh else free, h), sway=lambda q: roll(q) + yaw(q) * .5 + away(q) * .2, legs=False, awake=oh - .1 < t)
        for o in S.feet + S.legs: o.hide_render = True
        return h
    def pose(t):
        k = season(t); u = lap(t); lum = 1. if u is None else .5 + .5 * (.5 + .5 * math.cos(u * 2 * math.pi)); sweep = 0 if u is None else math.sin(u * 2 * math.pi) * 2.6  # one short night for each season: more would flash
        sky(years(['#8fd3ff', '#56bdf7', '#f6c48e', '#b9cbe0'], k), (1.0 if k < 2.5 else 1.1) * lum ** 1.6); hillc(years(['#79c552', '#4fa83c', '#c98a35', '#eef3fa'], k)); crownc(years(['#ff94bf', '#2f9a3f', '#e8701e', '#f1f5fb'], k)); bare = cl(k - 2); [setattr(o, 'scale', (1 - .18 * bare,) * 3) for o in C]
        key_l.data.color = years(['#fff0dc', '#ffdf9c', '#ffc890', '#d3e2ff'], k); key_l.data.energy = years2([950, 1250, 900, 800], k) * lum; key_l.location.x = -3.6 + sweep; back.data.energy = 300 * lum; bgw[0].default_value = (*years(['#ffe9d0', '#ffe2b0', '#ffd0a0', '#cddcf5'], k), 1); bgw[1].default_value = .55 * (.45 + .55 * lum)
        d = round(day(t)); d = 365 if t > P['tears'][-1] + .05 else d; cal.set(t, d, P['tears'])
        if t < go + .32: body(t)
        off = t >= go + .32; [setattr(o, 'hide_render', off) for o in allof(S)]
        if off:
            for o in S.feet + S.legs: o.hide_render = True
        else:
            for o in S.feet + S.legs: o.hide_render = True
        g = frost(t); ln = S.line[1]
        if t < go: M = S.H @ Matrix.Translation((.02, .06, .66)) @ Euler((RAD(-14), 0, 0)).to_matrix().to_4x4(); hatsnow.matrix_world = M @ Matrix.Diagonal((max(.001, g),) * 3 + (1,)); hatsnow.hide_render = g < .02
        else:
            if 'M' not in frozen: body(go - .001); frozen['M'] = S.H @ Matrix.Translation((.02, .06, .66)) @ Euler((RAD(-14), 0, 0)).to_matrix().to_4x4(); body(t) if not off else None
            f = max(0, t - go - .38); hatsnow.matrix_world = Matrix.Translation((0, 0, -4.9 * f * f + .02 * math.sin(t * 40) * cl(1 - f * 9))) @ frozen['M'] @ Euler((0, .8 * f, 0)).to_matrix().to_4x4(); hatsnow.hide_render = hatsnow.matrix_world.translation.z < .6
        armsnow.hide_render = g < .02 or t > lu + .1; pawsnow.scale = (max(.001, g),) * 3; pawsnow.hide_render = g < .02 or off
        if ln and not armsnow.hide_render: q = [p + V(0, 0, .095 * g) for p in ln[4:14]]; lay(armsnow, q, [.02 * g, .085 * g, .1 * g, .09 * g, .1 * g, .02 * g])
        shellsnow.scale = (max(.001, g),) * 3; shellsnow.hide_render = g < .02
        for i, o in enumerate(drift): o.scale = (max(.001, g),) * 3; o.hide_render = g < .02
        l = leafy(t)
        for i, (o, p, r) in enumerate(lying): z = .13 * cl(l * 9 - i); o.location = p; o.scale = (z, z * .4, z * .62); o.rotation_euler = (-1.45, 0, r); o.hide_render = z < .004
        petals.set(t, cl((a1 + .3 - t) / .3) if t > a1 else 1); leaves.set(t, cl((t - a2 - .2) * 3) * cl((b3 - t) * 3)); snow.set(t, cl((t - a3 - .2) * 2.5))
        w = grown(t); web.set((0, 0, 0), [(0, 0, 0)] * 6, 0) if w <= .01 else None; f = t - go
        if w > .01:
            c = V(ln[9]) - V(0, 0, .1) if f < 0 else None
            if f >= 0:
                if 'c' not in frozen: body(go - .001); frozen['c'] = V(S.line[1][9]) - V(0, 0, .1); body(t) if not off else None
                c = frozen['c'].copy(); c.z = max(DESK + .02, c.z - 4 * f * f); c.x -= .3 * cl(f * 3)
            web.set(c, [(c.x - .52 + i * .17 if f < 0 else frozen['c'].x - .52 + i * .17, .3 - .05 * i, DESK + .005) for i in range(6)], w)
        c2 = V(-2.2, 2.2, 4.0); web2.set(c2 + V(.5, 0, -.5), [c2 + V(0, 0, -1.3), c2 + V(-.05, 0, -.7), c2 + V(0, 0, 0), c2 + V(.75, 0, .05), c2 + V(1.35, 0, 0)], cl(w * 1.2)); mold.scale = (max(.001, cl((k - .8) * .6)),) * 3; mold.hide_render = k < .85
        mail.set(t)
        # the snail
        x = cx(t); sp = lambda q: -.2 * math.exp(-((q - go - .12) / .09) ** 2); bow = follow(lambda q: (sp(q) * 2.2, 0.), t, 15, .16) if t > go else (0., 0.); L1 = track((P['pass'] + .45, 0), (P['pass'] + .6, 1), (a3, 1), (b3, 0), (win, 0), (win + .2, 2), (oh + .1, 2), (oh + .25, 3), (go + .55, 3), (go + .8, 4), (go + 1.3, 4), (go + 1.5, 0), (go + 1.72, 0), (go + 1.95, 4))(t); spots = [V(1.6, -3.4, 1.7), V(-1.9, -2.6, 2.6), V(1.5, -3.0, 1.75), V(-1.9, -2.6, 2.6), V(.1, -9.4, 2.7), V(1.5, 2.3, 3.0)]
        spots[0] = V(1.5, 2.3, 3.0) if t > go else spots[0]
        i = min(int(L1), 4); lk = spots[i].lerp(spots[min(i + 1, 4)], L1 - i); T = track((oh, 0), (oh + .15, .12, 'over'), (go + .1, .12), (go + .5, .28, 'over'), (go + 1.3, .28), (go + 1.9, 0)); N.pose(t, at=(x, -.62, DESK), turn=math.pi / 2 - .35 - track((go + .5, 0), (go + .95, .35))(t), crawl=x * 1.0, up=.2 + T(t) * 2, look=tuple(lk), lids=track((0, .85), (P['pass'] + .4, .85), (P['pass'] + .6, .5), (a3, .5), (win, .8), (go, .95), (go + .12, .1), (go + .45, 1.12, 'over'), (go + 1.2, 1.1), (go + 1.95, .45))(t), tall=1 + T(t), bow=bow); [setattr(o, 'hide_render', x < -2.55) for o in allof(N) if o is not shellsnow]
        puff.set(t - go - .03, (SEAT[0] - .1, .55, 1.55), (-1.0, 0, .1), .25, .85); puff2.set(t - go - .8, (SEAT[0], .75, 1.05), (0, 0, .15), .16, .4)
        chair.rotation_euler = (0, 0, track((go, 0), (go + 2.4, -7.5, 'out'))(t)); chair.location.x = SEAT[0] - track((go, 0), (go + .3, .12, 'over'))(t)
        # the camera leans in while he gets close, jumps back when he leaves, then goes to the snail
        z = track((0, 0), (a1, .12), (win, .35), (oh, 1), (oh + .5, 1.02), (go - .1, 1.0), (go + .16, .1, 'out'), (go + .7, .12), (P['end'], .62))(t); e = track((go, 0), (go + .7, 0), (P['end'], 1))(t); j = .05 * math.exp(-max(0, t - go) * 7) * math.sin(t * 75) if t > go else 0; cam.location = (.06 + .22 * z + j, -9.4 + 1.4 * z, 2.75 - .12 * z - .1 * e); look.location = (.08 + .16 * z - .02 * e, 0, 1.68 - .13 * z - .1 * e + j)
    return s, pose
def _u(u): return u * u * (3 - 2 * u)
def years2(v, k): i = min(int(k), len(v) - 2); return v[i] + (v[i + 1] - v[i]) * cl(k - i)
_all = {}
def allof(c):
    if id(c) not in _all: r = [c.body, c.head] + c.paws if hasattr(c, 'paws') else [c.body]; o = [x for q in r for x in q.children_recursive if x.type != 'EMPTY'] + (c.arms if hasattr(c, 'arms') else []); _all[id(c)] = o
    return _all[id(c)]
