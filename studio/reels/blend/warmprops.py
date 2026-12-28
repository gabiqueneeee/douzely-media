# Things for a sale that is warm: an oven seen from the inside, jumpers, a thermometer, a dial, a carpet with a volcano, a shop that can fly, palms, the Sun.
from testlab import *
def hot(cold, h, p=3.):  # a material that can glow. Returns it and set(0 to 1)
    m = mat(cold, .7).copy(); b = m.node_tree.nodes['Principled BSDF'].inputs; c0 = hexc(cold); b['Emission Color'].default_value = (*hexc(h), 1)
    def to(k): b['Emission Strength'].default_value = p * k; b['Base Color'].default_value = (*mix(c0, hexc(h), .6 * k), 1)
    return m, to
class Jumper:  # a knitted jumper that stands like a roast. Origin: the middle of its lower edge, about .9 high, 1.3 wide
    def __init__(s, col='#d8232a'):
        s.e = empty('jumper'); m, s.heat = hot(col, '#ff3a00', .55); w, s.heat2 = hot('#fff6e4', '#ffb21a', .45); hang(blob('jb', [('b', (0, 0, .34), (.36, .2, .36)), ('b', (0, 0, .62), (.35, .19, .24)), ('s', (-.28, 0, .7), (-.62, -.04, .3), .15, .125), ('s', (.28, 0, .7), (.62, -.04, .3), .15, .125)], m, .024, 7), s.e)
        for x, z in ((-.65, .25), (.65, .25)): hang(ball(1, (x, -.045, z), w), s.e).scale = (.125, .125, .075)
        r = torus(.17, .065, (0, 0, .83), w, (0, 0, 0), s.e); r.scale = (1.05, .8, 1); r = torus(.33, .06, (0, 0, .06), w, (0, 0, 0), s.e); r.scale = (1.02, .58, 1)
        P = [(-.3 + .1 * i, .43 + (.07 if i % 2 else -.03)) for i in range(7)]; z = hose('zig', w, 40, s.e); lay(z, [(x, -.055 - .155 * math.sqrt(max(.02, 1 - (x / .4) ** 2)), q) for x, q in P], (.024,))
        for i in range(4): hang(ball(.028, (-.2 + .133 * i, -.05 - .16 * math.sqrt(1 - ((-.2 + .133 * i) / .4) ** 2), .6), w), s.e)
        s.o = kids(s.e)
class Steam:  # soft white puffs that rise
    def __init__(s, n=26, h='#ffffff', clear=.8): m, s.to = shine(h, .95, clear); s.d = Drops(n, m, 3); s.n = n; s.d.o.visible_shadow = False
    def set(s, t, src, k=1., high=1.1, size=.11, speed=.7):  # src: places
        P, S = [], []
        for i in range(s.n): a = V(src[i % len(src)]); w = (t * speed * (.7 + .5 * rnd(i)) + rnd(i + 3)) % 1; P.append((a.x + .1 * math.sin(w * 7 + i) + .12 * (rnd(i + 5) - .5), a.y + .08 * (rnd(i + 7) - .5), a.z + high * w)); z = size * k * (.5 + rnd(i + 9)) * math.sin(math.pi * min(1, w * 1.05)) ** .7; S.append(z)
        s.d.set(P, S)
class Thermo:  # a very big thermometer, 1.2 high. Origin: its bulb. set(0 to 1)
    def __init__(s):
        s.e = empty('thermo'); W = mat('#fffdf6', .35); hang(rounded_box('tp', .13, .025, .6, 7, W, 20), s.e).location = (0, .03, .56); hang(ball(.1, (0, 0, .06), mat('#e2121c', .15, 0, .5)), s.e); hang(tube(.034, .92, (0, -.0, .6), mat('#dfe9f2', .1), bevel=0), s.e); s.q = hang(tube(.036, 1., (0, -.006, 0), mat('#e2121c', .15, 0, .5), bevel=0), s.e); [hang(box((.05 if i % 3 else .08, .006, .012), (.082, -.0, .24 + .068 * i), mat('#17132b', .6), 0), s.e) for i in range(12)]; s.o = kids(s.e)
    def set(s, k): h = .1 + .84 * cl(k, 0, 1.3); s.q.scale = (1, 1, h); s.q.location = (0, -.006, .06 + h / 2)
class Dial:  # the heating. COLD, WARM, VERY WARM, OH
    def __init__(s, at):
        s.e = empty('dial', None, at); hang(tube(.92, .06, (0, .06, 0), mat('#fff6e6', .4), (math.pi / 2, 0, 0), .03), s.e); hang(torus(.92, .05, (0, .03, 0), mat('#ffb21a', .2, .5), (math.pi / 2, 0, 0)), s.e); s.k = empty('knob', s.e); hang(tube(.4, .2, (0, -.08, 0), mat('#2b2170', .3), (math.pi / 2, 0, 0), .06), s.k); hang(box((.1, .08, .34), (0, -.2, .2), mat('#ffffff', .4), .02), s.k); I = mat('#2b2170', .5); R = mat('#e2121c', .5, 0, .3)
        for a, w, m, z in ((-2.25, 'COLD', mat('#1f6fd6', .5), .135), (-1.05, 'WARM', I, .135), (0, 'WARMER', mat('#e8650c', .5), .125), (1.05, 'HOT', R, .16), (2.2, 'OH NO', R, .15)): hang(words(w, z, (.66 * math.sin(a), .015, .66 * math.cos(a)), m, depth=.004), s.e)
        s.o = kids(s.e)
    def set(s, a): s.k.rotation_euler = (0, a, 0)
class Rug:  # a round carpet that a volcano comes out of, politely
    def __init__(s, at, r=1.35, nr=60, nb=72):
        s.at = V(at); s.r = r; s.R, s.B = np.meshgrid(np.linspace(0, 1, nr), np.linspace(0, 2 * np.pi, nb, endpoint=False), indexing='ij'); ms = [mat(h, .95) for h in ('#e8a21a', '#f7ead0', '#2b6f8a', '#f7ead0', '#e8a21a')]; F = [(i * nb + j, i * nb + (j + 1) % nb, (i + 1) * nb + (j + 1) % nb, (i + 1) * nb + j) for i in range(nr - 1) for j in range(nb)]; s.o = one('rug', [(0, 0, 0)] * (nr * nb), F, ms[0], True); [s.o.data.materials.append(m) for m in ms[1:]]; ix = np.repeat([min(4, int(i / (nr - 1) * 5)) for i in range(nr - 1)], nb); s.o.data.polygons.foreach_set('material_index', ix); lm, s.lt = shine('#ff4600', 1.1); s.l = tube(1, .03, (0, 0, 0), lm, bevel=0); s.all = [s.o, s.l]
    def set(s, k, t=0, glow=1.):  # k: 0 flat, 1 a volcano .95 high
        d = s.R * s.r; h = .95 * k * np.exp(-(np.maximum(0, d - .16) / .34) ** 1.35) * (1 + .03 * np.sin(s.B * 7)); h = np.where(d < .15, h - .16 * k * (1 - d / .15), h) + .025 + .012 * np.sin(d * 9 - t * 8) * k * (d > .5); put(s.o, np.stack([s.at.x + d * np.cos(s.B), s.at.y + d * np.sin(s.B) * .92, s.at.z + h], -1)); s.top = s.at + V(0, 0, .95 * k + .02); s.l.location = s.top - V(0, 0, .07); z = .145 * cl(k * 1.5); s.l.scale = (z + .001, z + .001, 1); s.l.hide_render = k < .15; s.lt(1.1 * glow)
def palm(h=2.6, seed=0):
    e = empty('palm'); tr = hose('ptr', mat('#a86a34', .7), 14, e); P = [V(.22 * math.sin(q * 1.4) * h / 2.6, 0, h * q) for q in [i / 9 for i in range(10)]]; lay(tr, P, (.16, .12, .1, .09)); [hang(torus(.135 - .005 * i, .022, tuple(P[1 + i]), mat('#8a5226', .8)), e) for i in range(8)]; tp = P[-1]
    for i in range(8):
        a = i * .785 + .2 * seed; lf = cap('leaf', 1, .95, mat(('#3fae45', '#2f8f3a')[i % 2], .55), .08, 5, 18); lf.scale = (.2, .06, .62); lf.location = tp + V(.45 * math.cos(a), .45 * math.sin(a), .06 - .1 * (i % 2)); lf.rotation_mode = 'QUATERNION'; lf.rotation_quaternion = V(0, 0, 1).rotation_difference(V(math.cos(a), math.sin(a), -.35)); hang(lf, e)
    [hang(ball(.1, tuple(tp + V(.12 * math.cos(i * 2.1), .12 * math.sin(i * 2.1) - .04, -.1)), mat('#7a4a22', .6)), e) for i in range(3)]; return e
class Store:  # the shop from outside. Origin: the middle of its floor. 3.4 wide, front at y = -1.4. Its sign says VENTE CHAUDE
    def __init__(s):
        s.e = empty('store'); H = lambda o: hang(o, s.e); s.wm, s.heat = hot('#f2e3cf', '#ff7a18', .3); P = mat('#2b2170', .45); H(rounded_box('sb', 1.7, 1.35, 1.25, 9, s.wm, 40)).location = (0, 0, 1.25); H(rounded_box('base', 1.8, 1.45, .14, 8, P, 24)).location = (0, 0, .1); s.gm, s.gto = shine('#ffd48a', 1.6); H(box((.95, .06, 1.35), (-.62, -1.36, 1.0), s.gm, .02)); H(box((.62, .06, 1.35), (.72, -1.36, .82), P, .04)); H(ball(.045, (.52, -1.42, .8), mat('#ffb21a', .2, .5))); W = mat('#fffaf0', .5); [H(box(q, p, W, .02)) for q, p in (((.06, .09, 1.45), (-1.12, -1.37, 1.0)), ((.06, .09, 1.45), (-.12, -1.37, 1.0)), ((1.06, .09, .06), (-.62, -1.37, 1.7)), ((1.06, .09, .06), (-.62, -1.37, .3)))]
        for i in range(8): c = H(blob('aw', [('s', (-1.5 + .43 * i, -1.3, 1.95), (-1.5 + .43 * i, -1.85, 1.75), .2, .2)], mat(('#e2121c', '#fffaf0')[i % 2], .6), .05, 3)); c.scale = (1, 1, 1)
        s.sg = empty('sg', s.e, (0, -1.2, 2.95)); hang(rounded_box('sign', 1.5, .1, .38, 9, mat('#e2121c', .4), 24), s.sg); s.tm, s.tto = shine('#fff3cf', 1.6); hang(words('VENTE CHAUDE', .36, (0, -.115, -.01), s.tm, depth=.01), s.sg); [hang(tube(.03, .5, (x, .05, -.45), P, bevel=0), s.sg) for x in (-1.1, 1.1)]; H(rounded_box('roof', 1.85, 1.5, .12, 8, P, 20)).location = (0, 0, 2.53); H(tube(.2, .7, (1.1, .5, 2.95), mat('#b5533a', .7), bevel=.03)); s.o = kids(s.e)
class Sun:  # she is hot. Radius 1
    def __init__(s):
        s.e = empty('sun'); s.m, s.to = shine('#ffb000', 1.5); s.m2, s.to2 = shine('#ff6400', 1.1); b = bpy.data.materials.new('sunskin'); s.b = hang(ball(1, (0, 0, 0), s.skin()), s.e); s.r = empty('rays', s.e); R = blob('ray', [('s', (0, 0, 1.12), (0, 0, 1.42), .17, .03)], s.m2, .03, 4); hang(R, s.r)
        for i in range(1, 14): q = twin(R); q.rotation_euler = (0, i * math.pi / 7, 0); hang(q, s.r)
        s.eyes = [Eye(s.e, (.33 * d, -.8, .16), .22, '#ffa000', turn=.25 * d, size=.55) for d in (-1, 1)]; s.lip = hose('slip', mat('#a83a00', .5), 16, s.e); s.gob = hang(ball(1, (0, -.86, -.36), mat('#7a1a08', .6)), s.e); s.ck = [hang(ball(1, (.6 * d, -.74, -.16), shine('#ff5a20', 1.)[0]), s.e) for d in (-1, 1)]; [setattr(c, 'scale', (.15, .06, .1)) for c in s.ck]; s.br = [hang(blob('sbrow', [('s', (-.13, 0, 0), (.13, 0, 0), .04, .04)], mat('#c85a00', .5), .012, 3), s.e) for _ in 'lr']; s.sw = [hang(blob('ssw', [('b', (0, 0, 0), (.06, .045, .06)), ('s', (0, 0, .02), (0, 0, .12), .04, .008)], mat('#4fb8ff', .04, 0, .4), .014, 3), s.e) for _ in range(6)]
        s.arm = hose('sarm', s.m2, 16); s.hand = empty('shand'); hang(ball(.15, (0, 0, 0), mat('#fffdf6', .4, 0, .3)), s.hand); fan = empty('fan', s.hand); [hang(box((.13, .012, .62), (0, 0, .34), mat(('#2b2170', '#fffaf0')[i % 2], .6, 0, .25), .01), empty('fb', fan)).parent.__setattr__('rotation_euler', (0, -.72 + .24 * i, 0)) for i in range(7)]; s.fan = fan; s.o = kids(s.e) + [s.arm] + kids(s.hand)
    def skin(s):  # brighter in the middle, darker at the edge, slow spots
        m = bpy.data.materials.new('sk'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); e = N.new('ShaderNodeEmission'); w = N.new('ShaderNodeLayerWeight'); w.inputs[0].default_value = .45; r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = (*hexc('#ffa800'), 1); r.color_ramp.elements[1].color = (*hexc('#ff5200'), 1); L.new(w.outputs['Facing'], r.inputs[0]); L.new(r.outputs[0], e.inputs[0]); e.inputs[1].default_value = 1.05; L.new(e.outputs[0], o.inputs[0]); return m
    def pose(s, t, at, k=1., look=(0, 0), lids=.6, mouth=0., tilt=.2, turn=0, fan=True):
        s.e.location = at; s.e.scale = (k, k, k); s.e.rotation_euler = (0, 0, turn); s.r.rotation_euler = (0, t * .35, 0); [e.set(*look, lids * (1 - blink(t, 2.2, 5)), tilt) for e in s.eyes]; s.lip.hide_render = mouth > .06; lay(s.lip, [(.24 * math.sin(a), -.945 - .02 * math.cos(a), -.33 - .05 * math.cos(a) * -1) for a in [-1.3 + .173 * i for i in range(16)]], (.022,)); s.gob.scale = (.25 * cl(mouth * 1.6) + .001, .1, .27 * mouth + .001)
        for b, d in zip(s.br, (-1, 1)): b.location = (.33 * d, -.93, .5); b.rotation_euler = (0, -d * -.32, 0)
        for i, q in enumerate(s.sw): u = (t * (.55 + .2 * rnd(i)) + rnd(i + 2)) % 1; x = (-.72, .68, -.5, .55, -.15, .82)[i]; z = (.35, .4, .72, .7, .82, .1)[i] - .55 * u ** 1.5; q.location = (x, -math.sqrt(max(.03, 1 - x * x - z * z)) - .02, z); g = min(1, u * 6, (1 - u) * 6); q.scale = (g, g, g)
        h = V(at) + k * V(1.02, -1.0, -.42); lay(s.arm, limb(V(at) + k * V(.75, -.4, -.55), h, 1.0 * k, (.3, 0, -1)), (.09 * k,)); s.hand.location = h; s.hand.scale = (k, k, k); s.hand.rotation_euler = (0, -.75 + .32 * math.sin(t * 17), -.25)
