# The bear breaks through the wall: QUIET! The bird on the phone goes up with his voice. Quiet? It goes up again. He puts on a bow tie. The opera takes every roof in town. The next neighbour is Saturn.
from birdprops import *; from cast import bird, mouse, bear; from racprops import Sheep
TX, FAR = 100, (300, 0, 0); K = 4.2; PH = V(1.35, .35, 1.12); WY = 7.4; LAMP = V(1.2, 1.4, 7.4)
BEAR = [('d', 0, 1.69, .8), ('d', -.52, 2.12, .24), ('d', .52, 2.12, .24), ('d', 0, .72, .8), ('s', -.4, 1.0, .4, 1.0, .5), ('s', -.6, 1.05, -1.12, .55, .24), ('s', .6, 1.05, 1.12, .55, .24), ('s', -.32, .3, -.36, .1, .3), ('s', .32, .3, .36, .1, .3)]  # his shape in a wall, from his feet up
def carry(C, R):  # take a whole character, already posed, somewhere else
    for o in C.roots(): o.matrix_world = R if o.type == 'CURVE' else R @ o.matrix_world
def plan(F):
    P = {k: F.a(k) for k in ('burst', 'shoot', 'stare', 'q1', 'q2', 'tie', 'inhale', 'opera', 'street', 'world', 'saturn', 'wonder', 'end')}; P['over'] = F.b('end'); P['bonk'] = P['shoot'] + .3; P['snap'] = P['tie'] + .5; P['blow'] = P['opera'] + .1; P['pop'] = [P['street'] + .08 + .19 * i for i in range(5)]; P['say'] = P['wonder'] + .62; P['sing'] = P['end'] + .3; return P
def sounds(F):
    p = plan(F); o = [[0, 'wallbreak', {'gain': 1}], [0, 'boom', {}], [0, 'nuke', {'gain': .5}], [.04, 'glass', {'gain': .3}], [.5, 'pipe', {'gain': .25, 'pitch': 1.3}], [.75, 'ringing', {'gain': .3}]]
    o += [[p['shoot'], 'sonic', {'gain': .8}], [p['shoot'], 'slide', {'dur': .3, 'gain': .5}], [p['shoot'], 'flutter', {'dur': .4, 'gain': .5}], [p['bonk'], 'pipe', {'gain': .8}], [p['bonk'], 'punch', {'gain': .7}], [p['bonk'] + .15, 'creak', {'gain': .5}], [p['bonk'] + .3, 'slidedown', {'dur': .4, 'gain': .25}]]
    o += [[p['stare'] + .28, 'cricket', {'gain': .8}], [p['stare'] + .22, 'squeak', {'gain': .25, 'pitch': .7}], [p['stare'] + .55, 'squeak', {'gain': .25, 'pitch': .9}]]
    o += [[p['q1'] + .3, 'flutter', {'dur': .5, 'gain': .4}], [p['q1'] + .5, 'slide', {'dur': .22, 'gain': .3}], [p['q1'] + .72, 'bird', {'gain': .6}]]
    o += [[p['q2'] + .1, 'flutter', {'dur': 1.2, 'gain': .35}], [p['q2'] + .1, 'riser', {'dur': 1.1, 'gain': .35}], [p['q2'] + 1.2, 'levelup', {'gain': .8}], [p['q2'] + 1.2, 'boom', {'gain': .5, 'pitch': 1.3}]]
    o += [[p['tie'], 'slap', {'gain': .8}], [p['tie'], 'drop', {'gain': .4}], [p['tie'] + .05, 'choir', {'dur': 1.0, 'gain': .35}], [p['snap'], 'slap', {'gain': 1.1}], [p['snap'], 'boom', {'gain': .8}], [p['snap'] + .02, 'squeak', {'gain': .4, 'pitch': 1.6}]]
    o += [[p['inhale'], 'wind', {'dur': .9, 'gain': 1.6, 'pitch': 1.5}], [p['inhale'], 'rewind', {'dur': .75, 'gain': .6}], [p['inhale'], 'riser', {'dur': .74, 'gain': .8}], [p['inhale'] + .1, 'squeak', {'gain': .5}], [p['inhale'], 'rumble', {'dur': .8, 'gain': .6}]]
    o += [[p['opera'], 'v_opera1', {'gain': 1.9, 'to': p['saturn'] - p['opera'], 'out': .004}], [p['opera'], 'boom', {'gain': 1}], [p['blow'], 'nuke', {'gain': .9}], [p['blow'], 'wallbreak', {'gain': .8}], [p['blow'], 'cityquake', {'to': 1.4, 'gain': .4}], [p['opera'], 'drums', {'dur': 1.5, 'gain': .3}]]
    o += [[p['street'], 'operachoir', {'from': 1.5, 'to': 4.15, 'gain': .75, 'out': .004}]] + [[q, 'pop', {'gain': 1.1, 'pitch': .7 + .13 * i}] for i, q in enumerate(p['pop'])] + [[q, 'boom', {'gain': .5, 'pitch': 1 + .1 * i}] for i, q in enumerate(p['pop'])] + [[p['pop'][2] + .1, 'baa', {'gain': .5, 'to': .7}], [p['pop'][1] + .1, 'wallbreak', {'gain': .4}]]
    o += [[p['world'], 'nuke', {'gain': .8}], [p['world'], 'choirbig', {'gain': .6, 'to': 1.35, 'out': .004}], [p['world'], 'drums', {'dur': 1.3, 'gain': .35}]]
    o += [[p['saturn'], 'boom', {'gain': 1.1, 'pitch': .7}], [p['saturn'], 'shock', {'gain': .8}], [p['saturn'], 'glass', {'gain': .3}]]
    o += [[p['wonder'] + .44, 'cricket', {'gain': .5}], [p['say'] + .35, 'flutter', {'dur': .4, 'gain': .5}], [p['say'] + .42, 'slide', {'dur': .25, 'gain': .3}], [p['say'] + .62, 'bird', {'gain': .8}]]
    o += [[p['end'], 'logo_choirbird', {'gain': .8}], [p['end'], 'boom', {'gain': .5}], [p['sing'], 'flutter', {'dur': 1.4, 'gain': .25}], [p['sing'] + 1.5, 'bird', {'gain': .6}], [p['sing'] + 1.62, 'bird', {'gain': .6, 'pitch': 1.2}], [p['over'] - .75, 'riser', {'dur': .75, 'gain': .6}]]
    return o
def bow_(k, at, parent):  # the same bow tie, for a planet
    e = empty('bow', parent, at); e.scale = (k,) * 3; R = mat('#e8231c', .35); L = [blob('bow', [('s', (.03 * d, 0, 0), (.27 * d, .03, 0), .045, .13) for d in (-1, 1)], R, .02, 5), blob('bk', [('b', (0, -.03, 0), (.08, .07, .08))], mat('#b8150f', .35), .014, 4)]
    for x, z in ((-.2, .06), (-.27, -.05), (-.13, -.04), (.2, .05), (.28, -.05), (.13, -.05)): q = ball(1, (x, -.088 - .05 * (abs(x) - .1), z), mat('#fff3e0', .4)); q.scale = (.022, .014, .022); L.append(q)
    [hang(o, e) for o in L]; return e, L
class Saturn:  # the next neighbour. He was asleep too
    def __init__(s, at, r=2.6):
        s.at = V(at); s.e = empty('saturn', None, at); m = own('#e9b35c', .5); N, L = m.node_tree.nodes, m.node_tree.links; g = N.new('ShaderNodeTexCoord'); x = N.new('ShaderNodeSeparateXYZ'); c = N.new('ShaderNodeValToRGB'); mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -r; mr.inputs['From Max'].default_value = r; c.color_ramp.interpolation = 'CONSTANT'; E = c.color_ramp.elements; cols = ('#c77a35', '#e9b35c', '#d98e45', '#f3cf8a', '#e2a052', '#f3cf8a', '#d98e45', '#c77a35'); E[0].color = (*hexc(cols[0]), 1); E[1].position = .13; E[1].color = (*hexc(cols[1]), 1)
        for i, p in enumerate((.27, .38, .52, .66, .78, .9)): q = E.new(p); q.color = (*hexc(cols[i + 2]), 1)
        L.new(g.outputs['Object'], x.inputs[0]); L.new(x.outputs['Z'], mr.inputs[0]); L.new(mr.outputs[0], c.inputs[0]); L.new(c.outputs[0], N['Principled BSDF'].inputs['Base Color']); b = ball(r, (0, 0, 0), m); s.o = [hang(b, s.e)]; s.ring = empty('ring', s.e)
        for a, z, h in ((1.32, 1.55, '#f6dfae'), (1.6, 1.8, '#c98a4c'), (1.84, 2.0, '#f0c070')): q = lathe('rg', [(r * a, .03), (r * z, .03), (r * z, -.03), (r * a, -.03), (r * a, .03)], mat(h, .5), 96); s.o.append(hang(q, s.ring))
        s.ring.rotation_euler = (.3, -.32, 0); s.eyes = [Eye(s.e, (.9 * d, -2.12, .62), .66, '#d98e45', size=.6) for d in (-1, 1)]; s.o += [x for e in s.eyes for x in e.o.children_recursive if x.type != 'EMPTY']; s.br = []
        for d in (-1, 1): q = blob('brow', [('s', (-.55, 0, 0), (0, 0, .1), .13, .17), ('s', (0, 0, .1), (.55, 0, 0), .17, .13)], mat('#8a4a1f', .6), .05, 4); hang(q, s.e); s.br.append(q); s.o.append(q)
        s.lips = hose('lips', mat('#6d3414', .5), 14, s.e); s.gob = cap('gob', 1, .8, mat('#4a1218', .6), 0, 6, 32); hang(s.gob, s.e); s.tg = ball(1, (0, 0, 0), mat('#e8706e', .5)); hang(s.tg, s.e); s.o += [s.lips, s.gob, s.tg]; s.mask = empty('mk', s.e); PK = mat('#e2529a', .55); q = blob('mask', [('b', (.68 * d, -1.5, 2.08), (.72, .36, .42), (-.85, 0, 0)) for d in (-1, 1)] + [('b', (0, -1.52, 2.08), (.4, .3, .3), (-.85, 0, 0))], PK, .07, 6); s.o.append(hang(q, s.mask)); q = hose('bd', mat('#a92e6c', .6), 30, s.mask); lay(q, [(2.08 * math.cos(a), 2.05 * math.sin(a), 1.68) for a in [math.pi * (-.22 + 1.44 * i / 29) for i in range(30)]], (.12,)); s.o.append(q)
        for d in (-1, 1): k = hose('zz', mat('#ffe3f0', .5), 9, s.mask); lay(k, [(.68 * d + .3 * math.sin(a), -1.83 - .05 * math.cos(a), 2.2 - .14 * math.cos(a)) for a in [-1 + .25 * i for i in range(9)]], (.045,)); s.o.append(k)
    def set(s, t, at=(0, 0, 0), look=(0, 0), lids=1., frown=0., up=0., mouth=0., pupil=.8, roll=0., tilt=0.):
        s.e.location = s.at + V(at); s.e.rotation_euler = (0, roll, 0); [e.set(*look, lids * (1 - blink(t, 2.2, 4)), tilt, 0, pupil) for e in s.eyes]
        for q, d in zip(s.br, (-1, 1)): q.location = (.92 * d, -2.42 + .12 * up, 1.42 + .28 * up - .12 * frown); q.rotation_euler = (-.3, -.36 * frown * d, 0)
        s.lips.hide_render = mouth > .05; s.gob.hide_render = s.tg.hide_render = mouth <= .05; lay(s.lips, [(.42 * math.sin(q), -2.62 + .12 * abs(q), -.72 + (.06 * frown - .02) * math.cos(q * 1.3)) for q in [-1 + .2 * i for i in range(11)]], (.055,)); s.gob.location = (0, -1.78, -.86); s.gob.scale = (max(.01, 1.25 * mouth), 1.0, max(.01, 1.25 * mouth)); s.tg.location = (0, -2.42, -.86 - .6 * mouth); s.tg.scale = (max(.01, .5 * mouth), .25, max(.01, .3 * mouth))
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=hexc('#bfe3ff')); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 8; sky = sky_(s)
    B, M, G, E, ST = bird.make(), mouse.make(), bear.make(), Planet(FAR), Saturn(V(FAR) + V(0, 0, 40)); SHP = [Sheep(i) for i in (1, 4, 9)]
    def room():
        W = picmat('bird-stripe', 0, .8, True); k = 5.6; sheet('wall', [(-22, WY, -4), (22, WY, -4), (22, WY, 8.5), (-22, WY, 8.5)], [(-22 / k, 0), (22 / k, 0), (22 / k, 1), (-22 / k, 1)], W); sheet('wall2', [(9, WY, -4), (9, -22, -4), (9, -22, 8.5), (9, WY, 8.5)], [(0, 0), (30 / k, 0), (30 / k, 1), (0, 1)], W); box((44, .12, .5), (0, WY - .05, -3.4), mat('#fff3df', .6), .03)
        one('floor', [(-22, -22, -3.6), (22, -22, -3.6), (22, WY, -3.6), (-22, WY, -3.6)], [(0, 1, 2, 3)], mat('#1d7f8c', .9)); lathe('rug', [(0, -3.55), (4.6, -3.55), (4.7, -3.6)], mat('#d9382c', .9)); lathe('rug2', [(0, -3.53), (3.6, -3.53), (3.6, -3.55)], mat('#fbe3b0', .9))
        lathe('pouf', [(0, 0), (1.75, 0), (1.95, -.12), (2.0, -.4), (1.95, -.95), (1.98, -1.0), (2.02, -1.5), (1.9, -2.6), (1.6, -2.8), (0, -2.8)], mat('#ee7a22', .7)); lathe('pp', [(1.99, -.88), (2.06, -.95), (1.99, -1.02)], mat('#fbe3b0', .6)); [setattr(tube(.12, 1.0, (1.2 * math.cos(q), 1.2 * math.sin(q), -3.1), mat('#7a4526', .5)), 'name', 'leg') for q in (.8, 2.4, 4.0, 5.5)]
    _, RM = new(room); ceil, CE = new(lambda: [box((44, 32, .3), (0, -7, 8.65), mat('#fff3df', .8), 0)]); lamp = empty('lamp', None, LAMP + V(0, 0, 1.1)); _, LA = new(lambda: [hang(o, lamp) for o in (lathe('shade', [(.2, 0), (.95, -.75), (1.0, -.78), (.93, -.72), (.2, -.04)], mat('#d9382c', .4)), tube(.025, 1.1, (0, 0, .5), mat('#33163a', .5), bevel=0), ball(.3, (0, 0, -.55), mat('#fff0c0', .3, 0, 1.6)))]); ph = Phone(1.0); PM = Matrix.Translation(PH) @ Matrix.Rotation(-.12, 4, 'Z') @ Matrix.Rotation(-.12, 4, 'X'); ph.set(PM); st_ = blob('stand', [('s', (PH.x - .3, .75, .06), (PH.x + .3, .75, .06), .07, .07), ('s', (PH.x, .75, .06), (PH.x, .62, .8), .06, .05)], mat('#33163a', .5), .03, 4)
    hole = Hole(shape(BEAR, (0, -3.6 - .9), K * 1.2), WY, sky='#5a2c68', edge='#fff3df', power=.55); ru = Rubble(54, (0, 2.6, 3.6), (9.5, 8.5), ('#fbe3b0', '#f0962f', '#2a9a90', '#fff3df', '#c98a5a'), 5, 8.5, -3.5, 2.0, 1.2); ru2 = Rubble(26, (0, 3, 8.4), (12, 6), ('#fff3df', '#f3e2c0'), 9, 5, -3.5, 1.6, 5.5); puff = Puff(26, '#fff3df')
    RO = RM + ph.o + [st_]; brush = empty('brush'); _, BRU = new(lambda: [hang(o, brush) for o in (blob('sp', [('s', (0, 0, -.3), (0, 0, .15), .035, .045), ('b', (0, 0, .28), (.12, .07, .16))], mat('#b5743a', .5), .014, 4),)])
    n_ = 34; LV = [box((.34, .02, .26), (0, 0, 0), mat(('#fff6e2', '#f4c04a', '#ee7a22', '#2a9a90')[i % 4], .7), .008) for i in range(n_)]; cone_, _ = shine('#fff2c8', .8, .965); beam = lathe('beam', [(.5, 12), (3.6, -3.4)], cone_, 40); beam.location = (0, 3.2, 0); beam.visible_shadow = False
    # the street
    HX = [-6.8, -3.4, 0, 3.4, 6.8]; RFS = []
    def street():
        one('land', [(TX - 90, -60, 0), (TX + 90, -60, 0), (TX + 90, 90, 0), (TX - 90, 90, 0)], [(0, 1, 2, 3)], mat('#4fa04a', .9)); box((180, 4, .06), (TX, -5.4, 0), mat('#cdb48c', .9), 0); box((180, .9, .1), (TX, -2.9, 0), mat('#f3e2c0', .9), .02); [tree((TX + x, y, 0), k, c, i) for i, (x, y, k, c) in enumerate(((-9.6, 5, 1.6, '#2f8a4a'), (-5.6, 6, 1.9, '#3b9a4c'), (2, 7, 2.0, '#2f8a4a'), (6.0, 6, 1.7, '#3b9a4c'), (10, 5, 1.8, '#4fa04a')))]
        for i, x in enumerate(HX):
            c = ('#f4c04a', '#2a9a90', '#fbe3b0', '#e2643f', '#8fc7d8')[i]; q = box((3.0, 3.0, 3.4), (TX + x, 0, 1.7), mat(c, .7), .05); box((2.7, 2.7, .1), (TX + x, 0, 3.38), mat('#3a1a44', .9), 0); box((.8, .1, 1.5), (TX + x - .7, -1.52, .75), mat(('#d9382c', '#fbe3b0')[i % 2], .5), .03); box((.95, .1, .95), (TX + x + .65, -1.52, 1.75), mat('#fff6e2', .5), .03); box((.8, .12, .8), (TX + x + .65, -1.53, 1.75), mat('#5fa8c8', .2), .01)
    _, SO = new(street)
    for i, x in enumerate(HX):
        e = empty('roof', None, (TX + x, 0, 3.4)); c = ('#d9382c', '#ee7a22', '#26569b', '#33163a', '#d9382c')[i]; o = [one('rf', [(-1.85, -1.85, 0), (1.85, -1.85, 0), (1.85, 1.85, 0), (-1.85, 1.85, 0), (-1.85, 0, 1.6), (1.85, 0, 1.6)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat(c, .6)), box((.5, .5, 1.0), (.9, .5, 1.3), mat('#a5583f', .8), .04), box((.62, .62, .14), (.9, .5, 1.85), mat('#fbe3b0', .7), .03)]; [hang(q, e) for q in o]; RFS.append((e, o)); SO += o
    for q in SHP: q.e.scale = (1.5,) * 3; SO += [o for o in q.e.children_recursive if o.type != 'EMPTY']
    pf2 = [Puff(9, '#fff6ea') for _ in HX]; HR = Matrix.Translation((TX + HX[2], .5, 1.0)) @ Matrix.Scale(2.15, 4)
    _, ebow = bow_(4.3, (.02, -2.35, -2.25), E.face); orb = [q for q, _ in [(e, o) for e, o in RFS]]
    E.gob.data.materials.clear(); E.gob.data.materials.append(mat('#4a1218', .6)); tng = ball(1, (0, -2.5, -1.42), mat('#e8706e', .5)); tng.scale = (.4, .2, .24); hang(tng, E.face)
    # lights
    lk = light((-6, -8, 7.6), (0, 2, 2), 1500, 3, '#fff0d4'); lf = light((8, -8, 3), (0, 2, 2), 420, 6, '#dfe6ff'); lb = light((-5, 5.8, 7.4), (0, 3, 3), 420, 2.5, '#ffd9b0'); lw = light((3.5, 1.0, 8.0), (1, WY, 2), 500, 4, '#fff0d4'); RL = [lk, lf, lb, lw]; lm = light((-4.2, -4.5, 4.6), (.7, .6, 1.9), 420, 1.6, '#fff0d8'); sd = bpy.data.lights.new('spot', 'SPOT'); sd.energy = 5200; sd.spot_size = .62; sd.spot_blend = .25; sd.shadow_soft_size = .15; sd.color = hexc('#fff0c8'); spot = bpy.data.objects.new('spot', sd); bpy.context.collection.objects.link(spot); spot.location = (-.5, -6.5, 8.1); spot.rotation_euler = (V(0, 3.2, 2.6) - V(spot.location)).to_track_quat('-Z', 'Y').to_euler(); up_ = light((0, 0, 24), (0, 2, 0), 5200, 9, '#fff6e6')
    sun = light((TX - 14, -20, 20), (TX, 0, 3), 11000, 7, '#fff0d8'); sl = light(V(FAR) + V(-6, -15, 8), V(FAR) + V(0, -2, .5), 3600, 3, '#fff3e0'); ss = light(V(FAR) + V(-6, -14, 47), V(FAR) + V(0, 0, 40), 3800, 3.5, '#fff3e0')
    BP = PM @ V(-.02, -.45, .0); shot = lambda t, k: t >= P[k]
    def zb(t):  # how high the bird is, over the phone. It goes up with a voice and sinks without one
        if t < P['shoot']: return track((0, .0), (.1, .0), (.2, .55, 'out'), (.7, .75))(t)
        if t < P['stare']: return track((P['shoot'], .2), (P['bonk'], 4.75, 'in'), (P['bonk'] + .16, 4.6), (P['q1'], 3.6))(t)
        if t < P['q1']: return track((P['stare'], 2.9), (P['q1'], .6, 'lin'))(t)
        if t < P['q2']: return track((P['q1'], .5), (P['q1'] + .32, .42), (P['q1'] + .72, 1.35, 'over'), (P['q2'], 1.2))(t)
        if t < P['tie']: return track((P['q2'], .7), (P['q2'] + .3, .6), (P['q2'] + 1.26, 4.6, 'in'), (P['tie'], 4.7))(t)
        if t < P['end']: return 1.2 + .1 * math.sin(t * 5)
        return track((P['sing'], .45), (P['sing'] + .2, .85, 'over'), (P['sing'] + .62, .95), (P['sing'] + .85, 1.7, 'over'), (P['sing'] + 1.45, 1.8), (P['over'], 1.0))(t)
    # cameras
    def c_q2(t): z = zb(t); return dict(at=(.25, -7.6, 2.6 + .18 * z), look=(.35, 2, 3.1 + .28 * z), lens=36)
    def c_shoot(t): z = zb(t); return dict(at=(.5, -5.2, 1.5 + .32 * z), look=(1.05, .4, 1.7 + .85 * z), lens=33, roll=.05)
    c_burst = lambda t: dict(at=(.15, -8.0 + .4 * t, 1.7), look=(0, 0, 2.75), lens=38, roll=-.03)
    c_stare = lambda t: dict(at=(.2, -5.0 + .3 * (t - P['stare']), 3.0), look=(.1, 3, 3.35), lens=36, roll=.04)
    c_q1 = lambda t: dict(at=(.45, -6.6 + .25 * (t - P['q1']), 2.6), look=(.4, 2, 2.9), lens=38)
    c_tie = lambda t: dict(at=(.0, -6.1 + .5 * (t - P['tie']), 4.5), look=(0, 3, 2.3), lens=30 + 2 * (t - P['tie']))
    c_inh = lambda t: dict(at=(-5.1, -5.0 - .4 * cl((t - P['inhale']) / .7), 2.3), look=(.12 - .22 * cl((t - P['inhale']) / .7), 1.1, 2.6), lens=33, roll=.04 * math.sin(t * 40) * cl((t - P['inhale']) * 2) * (t < P['inhale'] + .74))
    def c_opera(t): u = t - P['opera']; return dict(at=(.5 - .5 * u, -5.4 - 1.6 * u, .7), look=(0, 2.4, 3.7 + 1.1 * cl(u - .2)), lens=27, roll=-.08 + .1 * u)
    def c_street(t): u = t - P['street']; return dict(at=(TX - 1.8 + 2.4 * u, -21 - 1.2 * u, 3.0 + .8 * u), look=(TX - .8 + 1.2 * u, 0, 4.3 + 1.0 * u), lens=43, roll=.05)
    def c_world(t): u = t - P['world']; return dict(at=V(FAR) + V(.2, -13.2 - 1.8 * u, .2), look=V(FAR) + V(.0, 0, .7), lens=42, roll=.07 * math.sin(u * 4))
    SA = V(FAR) + V(0, 0, 40)
    def c_sat(t): u = t - P['saturn']; return dict(at=SA + V(-.4, -8.6 - 5.0 * cl(u * 5) , -.4), look=SA + V(0, 0, .35), lens=33, roll=-.05)
    c_won = lambda t: dict(at=SA + V(.3, -13.4 + .8 * (t - P['wonder']), .1), look=SA + V(.1, 0, .45), lens=36)
    c_end = lambda t: dict(at=(.1, -10.3 + .3 * (t - P['end']), 2.5), look=(.12, 2, 3.95), lens=38)
    cam = Cam([(0, c_burst), (P['shoot'], c_shoot), (P['stare'], c_stare), (P['q1'], c_q1), (P['q2'], c_q2), (P['tie'], c_tie), (P['inhale'], c_inh), (P['opera'], c_opera), (P['street'], c_street), (P['world'], c_world), (P['saturn'], c_sat), (P['wonder'], c_won), (P['end'], c_end)], [(0, 2.4, .5), (P['shoot'], .6, .15), (P['bonk'], .9, .2), (P['snap'], .8, .15), (P['blow'], 2.8, .7), (P['blow'] + .5, 1.2, .9)] + [(q, .5, .16) for q in P['pop']] + [(P['world'], 1.2, .6), (P['world'] + .6, .7, .8), (P['saturn'], 2.6, .5)])
    vibr = lambda t: math.sin(t * 5.6 * 2 * math.pi)
    def the_bear(t):
        sq = 1.; y = 4.2; lean = .16; k = dict(awake=True); on_bow = t >= P['snap']; bw = track((P['snap'] - .001, 0), (P['snap'], 1.5, 'cut'), (P['snap'] + .16, 1, 'over'))(t)
        if t < P['stare']: y = track((0, 5.6), (.13, 3.9, 'over'))(t) if t < P['shoot'] else 4.2; k.update(lids=1.05, frown=1.5, pupil=.6, mouth=max(.95 * cl(1 - (t - .75) * 6), F.loud(t)), wide=1.15, smile=-.3, look=(0, -.32) if t < P['shoot'] else (.3, .1), head=(shiver(t, .02, 12) if t < .8 else 0, 0, 0), hands=(dict(at=(-1.12, -.62, 1.15), way=(-.1, -.5, .6), bend=(-1, .3, -.4)), dict(at=(1.12, -.62, 1.15), way=(.1, -.5, .6), bend=(1, .3, -.4)))); lean = .24
        elif t < P['q1']: u = t - P['stare']; k.update(lids=track((0, .95), (.3, .95), (.45, .6))(u), frown=1.3 - .6 * cl((u - .5) * 4), pupil=.75, smile=-.5, look=wl(BP + V(0, 0, zb(t))), head=(.12, .24 - .3 * cl(u / .7), 0), brow=.0)
        elif t < P['q2']: u = t - P['q1']; k.update(lids=.92, frown=-.35, brow=.5, mouth=F.loud(t) * .6, wide=.6, smile=.0, look=wl(BP + V(0, 0, zb(t))), head=(.14, .0 + .12 * cl((u - .4) * 4), .1 * cl(u * 4)))
        elif t < P['tie']: u = cl((t - P['q2']) / 1.26); k.update(lids=.95 + .15 * u, frown=-.4 * u, brow=.5 + .9 * u, mouth=F.loud(t) * .75, wide=.5, smile=.3 + .8 * u, low=.4 * u, look=wl(BP + V(0, 0, zb(t))), pupil=.9 + .4 * u, head=(.14, .1 + .42 * u, .1))
        elif t < P['inhale']: u = t - P['tie']; h = cl((t - P['snap'] + .14) / .14) * (1 - cl((t - P['snap'] - .14) / .25)); mk = lambda d: dict(at=V(.85 * d, -.62, .55).lerp(V(.2 * d, -.98, .93), h), way=V(-.2 * d, -.4, .4).lerp(V(-1 * d, -.1, .1), h), bend=(d, .2, -.8)); k.update(lids=.42, low=.3, frown=.3 * h, brow=.7, smile=.8, look=(0, -.05), head=(0, track((0, -.12), (.5, -.18), (.62, .2, 'over'))(u), 0), hands=(mk(-1), mk(1))); lean = .08
        elif t < P['opera']: u = cl((t - P['inhale']) / .74); sq = 1 + .12 * u; lean = .16 - .38 * u; k.update(lids=1.05 - .9 * cl((t - P['inhale'] - .74) * 9), brow=1.2, frown=-.3, mouth=(.55 + .15 * u) if t < P['inhale'] + .74 else .0, wide=.5, look=(0, 0), pupil=.7, head=(0, .22 * u, 0), hands=(dict(at=(-1.1, -.3, .75 + .3 * u), way=(-.6, -.3, .4), bend=(-1, .3, -.5)), dict(at=(1.1, -.3, .75 + .3 * u), way=(.6, -.3, .4), bend=(1, .3, -.5))))
        elif t < P['world']: u = t - P['opera']; ar = .12 * vibr(t); lean = -.05 + .06 * math.sin(u * 3); k.update(lids=.0, brow=1.3, frown=-.6, mouth=cl(.78 + .16 * vibr(t) + .1 * cl(u * 3)), wide=.95, smile=.3, head=(.12 * math.sin(u * 2.4), .2 + .03 * vibr(t), .05 * math.sin(u * 2)), hands=(dict(at=(-1.35, -.5, 1.35 + ar), way=(-.5, -.3, .8), bend=(-1, .4, -.6)), dict(at=(1.35, -.5, 1.5 - ar), way=(.5, -.3, .8), bend=(1, .4, -.6))))
        else: u = t - P['sing']; q = cl((u - .6) * 4) * (1 - cl((u - 1.45) * 4)); k.update(lids=.0 if 0 < u < 1.4 else .55, brow=.9, frown=-.5, smile=.8, low=.3, mouth=F.loud(t) * .5, wide=.55, look=wl(BP + V(0, 0, zb(t))), head=(.1 + .04 * math.sin(t * 2), .06 + .1 * q, .08 * math.sin(u * 2.6)), hands=(dict(at=(-.3, -.86, .72), way=(.7, -.1, .6), bend=(-1, .1, -.6)), dict(at=(1.12, -.62, .55), way=(.1, -.6, .1), bend=(1, .3, -.4)))); lean = .1
        R = HR if P['street'] <= t < P['world'] else Matrix.Translation((0, y, -3.6)) @ Matrix.Scale(K, 4); G.pose(t, root=R, lean=lean, stretch=sq, bow=bw, legs=True, **k); return on_bow
    wl = lambda p: tuple((Matrix.Translation((0, 4.2, -3.6)) @ Matrix.Scale(K, 4)).inverted() @ V(p))
    def the_mouse(t):
        at = V(-.62, -.35, 0); k = dict(awake=True); R = None
        if t < P['shoot']: b = cl((t - .02) * 9); k.update(turn=.12, lids=0 if t < .1 else 1.15, mouth=.8 if t < .08 else .45, wide=.7, brow=1.2, smile=-.4, frown=-.5 * b, pupil=1 - .45 * b, look=(0, 0), ears=.6 - 1.6 * b, lean=-.0 + .42 * b * math.exp(-t * 2.2), hands=(None, dict(at=at + V(.3, -.55, .62 + .1 * b), way=(-.5, -.2, .8), bend=(1, 0, -.5))), swing=.8 * b * math.exp(-t * 3) * math.sin(t * 22)); at = at + V(0, -.12 * b, .25 * math.sin(math.pi * cl(t / .35)))
        elif t < P['stare']: k.update(turn=.5, look=tuple(BP + V(0, 0, min(3.5, zb(t)))), lids=1.1, pupil=.7, ears=-.4, head=(.2, .5 * cl(zb(t) / 3), 0), brow=1, mouth=.25, wide=.5)
        elif t < P['tie']: k.update(turn=.35, look=tuple(BP + V(0, 0, zb(t))), lids=1.05, pupil=.8, ears=-.3 + .5 * (t > P['q2']), brow=.8, smile=-.3 if t < P['q2'] else .7, head=(.25, .12 + .1 * zb(t), 0), mouth=0 if t < P['q2'] + .7 else .3, wide=.6)
        elif t < P['inhale']: u = t - P['tie']; at = V(-1.02, .0, 0); k.update(turn=2.6, look=(0, .3), head=(-.2, .35, 0), hands=(dict(at=at + V(-.25, .1, 1.95 + .04 * math.sin(t * 9)), way=(.1, 0, 1), long=1.3), dict(at=at + V(.35, .1, 1.95 + .04 * math.sin(t * 9)), way=(-.1, 0, 1), long=1.3)))
        elif t < P['opera']:
            u = cl((t - P['inhale']) / .16); w = t if t < P['inhale'] + .74 else P['inhale'] + .74; k.update(at=(0, 0, 0), look=(0, .1), lids=1.15, pupil=.5, mouth=.8, wide=.8, brow=1.2, smile=-.5, ears=-1, frown=-.6, head=(-.3, .95 * u, 0), hands=(dict(at=(-.2, -.42, 1.85), way=(0, -.3, 1), long=1.5), dict(at=(.2, -.42, 1.85), way=(0, -.3, 1), long=1.5)), feet=((.1, .1 + .1 * math.sin(w * 40), .8), (.1, .1 - .1 * math.sin(w * 40), .8)), lean=.08 * math.sin(w * 31)); an = 1.12 * u + .05 * math.sin(w * 37); hp = V(PH.x - .72, PH.y - .3, 1.8); R = Matrix.Translation(hp) @ Matrix.Rotation(an, 4, 'X') @ Matrix.Rotation(-.0, 4, 'Z') @ Matrix.Translation((0, .42, -2.05))
        elif t < P['street']: k.update(turn=2.75, look=(0, .3), ears=-1.1, head=(0, .3, 0), lean=.3 + .04 * vibr(t), swing=.5 * vibr(t), hands=(dict(at=at + V(.36, -.1, 1.62), way=(-.4, .2, .8)), dict(at=at + V(-.42, -.1, 1.62), way=(.4, .2, .8))))
        else: u = t - P['sing']; at = V(-.55, -.45, 0); k.update(turn=.1, look=tuple(BP + V(0, 0, zb(t))) if u < 1.6 else (0, .02), lids=.8, low=.3, smile=1, brow=.6, head=(.22 * (u < 1.6), .05 + .06 * zb(t), .07 * math.sin(u * 2.6)), mouth=.3 * F.loud(t), wide=.5, ears=.3, hands=(None, dict(at=at + V(.62, -.25, .95), way=(.9, -.1, .3), bend=(1, 0, -.6))))
        k.setdefault('at', at)
        for o in M.arms + M.legs + [M.tail]: o.matrix_world = Matrix()
        M.pose(t, **k)
        if R: carry(M, R)
    def the_bird(t):
        f = bird.Bird.beat; z = zb(t); k = dict(at=BP + V(0, 0, z), size=.62, flap=f(t, 5, .75), look=(0, 0), turn=-.1)
        if t < P['shoot']: k.update(lids=1.1, pupil=.7, crest=-.4 if t > .1 else .4, look=(-.3, .3), flap=f(t, 7, .9))
        elif t < P['stare']: up = t < P['bonk']; d = t - P['bonk']; k.update(stretch=1.5 if up else 1 - .45 * math.exp(-d * 9) * math.cos(d * 25), flap=-.9 if up else f(t, 3, .5, .3), sweep=.2, lids=1.15 if d < .15 else .55, pupil=.55, crest=-.5, mouth=.7 if up else .2, size=.8, roll=0 if up else .25 * math.sin(d * 7))
        elif t < P['q1']: k.update(flap=.55 + .15 * math.sin(t * 9), roll=.3 * math.sin((t - P['stare']) * 7), look=(-.4, .1), size=.72, lids=.9)
        elif t < P['tie']: g = t > P['q1'] + .34 if t < P['q2'] else t > P['q2'] + .3; k.update(flap=f(t, 7 if g else 3.4, .95 if g else .5), look=(-.35, .2), size=.78, mouth=.4 * g, stretch=1.08 if g else 1, crest=.6)
        elif t < P['opera']: w = 1 if t >= P['inhale'] else 0; k.update(size=.7, look=(-.4, .3), roll=.4 * w * math.sin(t * 31), at=BP + (V(.15, -.05, .25) if w else V(0, 0, z)), flap=f(t, 5 + 6 * w, .8), lids=1.1)
        elif t < P['street']: u = t - P['opera']; k.update(at=V(2.35 - .5 * u, .6, 2.3 + 9 * cl((u - .1) / 1.3) ** 1.5), size=.95, flap=f(t, 8, 1.), stretch=1.1, mouth=.8, lids=1.1, crest=-.4, look=(-.2, .3))
        elif t < P['world']: u = t - P['street']; k.update(at=(TX - .3 + 1.6 * math.sin(u * 2.6), -2.5, 7.6 + 3.0 * u), size=1.9, flap=f(t, 7, 1.), mouth=.8, roll=.25 * math.cos(u * 2.6), look=(0, -.2), crest=-.2)
        elif t < P['saturn']: u = t - P['world']; an = 2.2 + u * 3.6; k.update(at=V(FAR) + V(1.9 * math.cos(an), -4.0 + 1.0 * math.sin(an), 3.0 + .5 * u + .2 * math.sin(u * 9)), size=.95, flap=f(t, 7, 1.), mouth=.8, look=(0, -.2), roll=-.3 * math.cos(an))
        elif t < P['wonder']: k.update(at=SA + V(0, 0, -60))
        elif t < P['end']: u = t - P['say']; z = track((-.62, -2.4), (-.05, -1.35, 'out'), (.28, -1.5), (.62, .35, 'over'), (.95, .45))(u); k.update(at=SA + V(-.95 - .95 * cl((u - .25) * 3), -5.2 + 1.8 * cl((u - .25) * 3), z + 1.1 * cl((u - .25) * 3) + .05 * math.sin(t * 7)), size=.95, flap=f(t, 7 if .25 < u < .7 else 4.2, .9), look=(0, .05) if u > .7 else (.45, .35), turn=.0 if u > .7 else 1.0, lids=1.05, crest=.5, mouth=.5 * (u > .62), low=.0)
        else: u = t - P['sing']; k.update(size=.8, look=(-.3, -.1) if u < 1.5 else (0, 0), flap=f(t, 6 if 0 < u < 1.5 else 3.6, .85), mouth=.35 * (0 < u < 1.5), crest=.5)
        B.pose(t, **k)
    fz = {}
    def pose(t):
        rm = t < P['street'] or t >= P['end']; tw = P['street'] <= t < P['world']; sp_ = P['world'] <= t < P['end']; sat = P['saturn'] <= t < P['end']; ea = P['world'] <= t < P['saturn']; dark = track((P['tie'], 0), (P['tie'] + .12, 1), (P['opera'] - .001, 1), (P['opera'], 0, 'cut'))(t) if P['tie'] <= t < P['opera'] else 0; open_ = t >= P['blow']; cd = max(0, t - P['blow']) if t < P['end'] else 0
        vis(RO + hole.o, rm); vis(SO, tw); vis(CE, rm and t < P['blow'] + .6); ceil[0].location = V(0, -7, 8.65) + V(3 * cd, 6 * cd, 34 * cd); ceil[0].rotation_euler = (-.9 * cd, .8 * cd, 0); vis(LA, rm and t < P['blow'] + .02); [setattr(l, 'hide_render', not rm) for l in RL]; spot.hide_render = not dark; lm.hide_render = not P['inhale'] <= t < P['opera']; up_.hide_render = not (rm and open_); sun.hide_render = not tw; sl.hide_render = not ea; ss.hide_render = not sat; vis(ST.o, sat)
        lk.data.energy = 1500 * (1 - .97 * dark); lf.data.energy = 420 * (1 - .85 * dark); lb.data.energy = 420 * (1 - .6 * dark); lw.data.energy = 500 * (1 - .97 * dark); [setattr(o, 'hide_render', o.hide_render or dark > .5) for o in LA[2:3]]; beam.hide_render = True
        M.show(rm); G.show(rm or tw, bow=the_bear(t)); [setattr(o, 'hide_render', True) for o in (G.legs + [x for f_ in G.feet for x in f_.children_recursive] if tw else [])]; the_mouse(t); B.show(not P['saturn'] <= t < P['wonder']); the_bird(t); vis(BRU, t < P['shoot']); brush.matrix_world = M.paws[1].matrix_world @ Matrix.Translation((0, .14, .1)) @ Matrix.Rotation(-.2, 4, 'X')
        if rm: w = 1 if open_ else 0; e_ = t >= P['end']; sky(hexc('#ffd9a0') if e_ else hexc('#bfe6ff'), hexc('#5b8fe0') if e_ else hexc('#3f9fee'), 1.0, mix(hexc('#ffe9d0'), hexc('#b9d6ff'), w), .5 * (1 - .75 * dark) + .15 * w)
        elif tw: sky(hexc('#ffd9a0'), hexc('#4f9fe0'), 1.0, hexc('#cfe0ff'), .5)
        else: sky((0, 0, .004), (0, 0, .008), 1, hexc('#8fa0d8'), .2)
        ru.set(t + .035 if t < P['q2'] else -1) if t < P['shoot'] else ru.set(-1); ru2.set(t - P['blow'] if t < P['street'] else -1); puff.set(t + .02 if t < P['shoot'] else -1, (0, WY - .8, 1.5), (0, -2.5, 0), .75, 4.4)
        d = t - P['bonk']; lamp.rotation_euler = (0, .45 * math.exp(-max(0, d) * 1.4) * math.sin(max(0, d) * 9) if d > 0 else 0, 0); lamp.location = LAMP + V(0, 0, 1.1 + .18 * math.exp(-max(0, d) * 8) * (d > 0))
        # what he breathes in
        mo = V(0, 1.75, 3.05); w = t - P['inhale']
        for i, o in enumerate(LV):
            on = 0 <= w < .78; r = lambda q: rnd(i * 3.7 + q); u = (w / .74 * (1.1 + .9 * r(1)) + r(2)) % 1.; o.hide_render = not on or w > .74 and u < .9
            if on: p0 = V(-3 + 5.5 * r(3), -4.8 - 3 * r(4), -2.5 + 9 * r(5)); q = u ** 1.7; c = p0.lerp(mo, q); o.location = c + V(.5 * math.sin(u * 9 + i), 0, .6 * math.sin(u * 8 + i * 2)) * (1 - q); o.rotation_euler = (u * 9 + i, u * 7, i); z = 1.3 * (1 - .85 * q); o.scale = (z, z, z)
        # the roofs
        for i, (e, o) in enumerate(RFS):
            d = t - P['pop'][i]; h = max(0, d); e.location = V(TX + HX[i] + (1.2 * h) * (i - 2) * .5, -1.0 * h, 3.4 + 9.5 * h - 2.2 * h * h); e.rotation_euler = (1.3 * h * (1 if i % 2 else -1), 1.6 * h * (i - 2.3) * .6, 2.0 * h); pf2[i].set(d if tw else -1, (TX + HX[i], -.4, 3.5), (0, -.5, .7), .42, 1.6)
            if ea: an = i * 1.257 + t * 1.5; e.location = V(FAR) + V(2.9 * math.cos(an), .2 + 2.6 * math.sin(an), 2.9 + .5 * math.sin(an)); e.rotation_euler = (t * 2 + i, t * 1.4, i); e.scale = (.24,) * 3; vis(o, True)
            else: e.scale = (1,) * 3
        for q, i in zip(SHP, (0, 1, 3)): d = t - P['pop'][i]; h = track((0, 0), (.22, 1, 'over'))(d); q.pose(t, (TX + HX[i], .2, 1.0 + 2.15 * h), .15 * (i - 2), (cl(.2 * (2 - i), -.5, .5), .35), 0); q.h.rotation_euler = (-.35 * h, 0, .1 * vibr(t)); q.j.location = (0, 0, -.07 * h * (1 + .4 * vibr(t))); vis(q.g, False)
        # the Earth sings, then it is ashamed
        E.set(t, P['world'] - 1.2); vis(E.all, ea); vis(E.stars, sp_); vis([E.moon, *E.moon.children, E.lips, *[o for o, _ in E.ring.r]], False); E.sun.hide_render = E.rim.hide_render = not ea; vis(ebow + [tng], ea)
        for q in E.stars: q.location.z = q.location.z
        if ea: u = t - P['world']; [e.set(.05, .3, .0, -.2, .3, .8) for e in E.eyes]; m = .95 + .13 * vibr(t); E.gob.hide_render = False; E.gob.location = (0, -1.86, -.86); E.gob.scale = (.86 * m, .86, 1.05 * m); E.face.rotation_euler = (-.1, 0, .05 * math.sin(u * 5))
        if sat:
            u = t - P['saturn']; v = t - P['say']; w = t - P['wonder']; bp = V(B.M.translation) - SA
            if w < 0: ST.set(t, at=(0, 1.2 * cl(1 - u * 8), 0), look=(0, -.05), lids=1.1, frown=1.5, mouth=max(.95 * cl(1.6 - u * 2), 1.0 * F.loud(t)) if u < .75 else .3, pupil=.55, roll=shiver(t, .03, 12))
            else: la = (math.atan2(bp.x, 3.4) * .9, math.atan2(bp.z - .6, 3.2)); n = cl((v - .2) * 4); ST.set(t, look=la, lids=.95, frown=1.3 - 1.7 * cl((w - .3) * 3), up=.3 + 1.0 * n, mouth=.55 * F.loud(t), pupil=.75 + .35 * n, roll=.09 * cl(v * 4))
        cam.set(t)
    return s, pose
