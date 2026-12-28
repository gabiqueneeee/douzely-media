# Things for the bird, the mouse and the bear: walls with a painted paper, a phone with the evening of the game, a teacup with a pond in it, witnesses who politely turn away, and a splash.
from room import *; from wow import *; from racprops import one, tree, grass, sky_
import os; IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img')
def picmat(name, power=0., rough=.7, rep=False, tint=(1, 1, 1)):  # a material that shows a picture through uv. power over 0: it shines by itself
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF'].inputs; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{IMG}/{name}.png', check_existing=True); t.extension = 'REPEAT' if rep else 'EXTEND'; x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[7].default_value = (*tint, 1); L.new(t.outputs[0], x.inputs[6]); L.new(x.outputs[2], b['Base Color']); b['Roughness'].default_value = rough
    if power: L.new(x.outputs[2], b['Emission Color']); b['Emission Strength'].default_value = power
    return m
def sheet(name, P, UV, m):  # one flat piece with a picture: four corners, four uv
    o = one(name, P, [(0, 1, 2, 3)], m); u = o.data.uv_layers.new(name='uv'); [setattr(u.data[i], 'uv', q) for i, q in enumerate(UV)]; return o
def new(fn): a = set(bpy.data.objects); r = fn(); return r, [o for o in bpy.data.objects if o not in a and o.type != 'EMPTY']
def vis(L, on): [setattr(o, 'hide_render', not on) for o in L]
class Phone:  # 1 wide, 2.04 high, its middle in the middle, the screen looks to -Y. set(M)
    def __init__(s, k=1., word=None):
        s.e = empty('phone'); W, H = .5 * k, 1.02 * k; s.o = [box((1.1 * k, .1 * k, 2.16 * k), (0, .055 * k, 0), mat('#f4e6cf', .3), .09 * k), box((1.03 * k, .02, 2.09 * k), (0, -.002, 0), mat('#120a18', .15), .008)]; s.scr = sheet('screen', [(-W, -.02, -H), (W, -.02, -H), (W, -.02, H), (-W, -.02, H)], [(0, 0), (1, 0), (1, 1), (0, 1)], picmat('bird-phone', .75, .35)); s.o.append(s.scr); [hang(o, s.e) for o in s.o]
        if word: q = words(word, .3 * k, (0, -.035, -.72 * k), mat('#fff0d0', .5, 0, .8), depth=.004); hang(q, s.e); s.o.append(q)
    def set(s, M): s.e.matrix_world = M
def lathe(name, P, m, n=64):
    vs, fs = [], []
    for r, z in P: vs += [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), z) for i in range(n)]
    for k in range(len(P) - 1): fs += [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for i in range(n)]
    return one(name, vs, fs, m, True)
class Cup:  # a teacup for people, a bath for a bird. r: its size, the tea has rings that a function can move
    def __init__(s, at, r=.95, h=1.15):
        s.at = V(at); s.r, s.h = r, h; C = mat('#fff3df', .22); s.o = [lathe('cup', [(0, .06), (r * .45, .06), (r * .5, .02), (r * .55, .1), (r * .86, h * .45), (r, h), (r * 1.03, h + .03), (r * .97, h + .02), (r * .82, h * .5), (r * .5, .16), (0, .14)], C), lathe('band', [(r * .945, h * .7), (r * .965, h * .7), (r * 1.0, h * .84), (r * .98, h * .84)], mat('#e2322a', .3)), lathe('band2', [(r * .985, h * .87), (r * 1.0, h * .87), (r * 1.018, h * .93), (r * .99, h * .93)], mat('#fbbf2c', .3)), lathe('saucer', [(0, .02), (r * .8, .02), (r * 1.5, .13), (r * 1.53, .15), (r * 1.45, .16), (r * .75, .07), (0, .07)], C)]
        k = hose('ear', C, 16); lay(k, [(r * .9 + .42 * r * math.sin(a), 0, h * .55 - .33 * h * math.cos(a)) for a in [math.pi * i / 15 for i in range(16)]], (.075 * r,)); s.o.append(k); [setattr(o, 'location', o.location + s.at) for o in s.o]
        n, q = 14, 48; s.n, s.q = n, q; vs = [(0, 0, 0)] + [((i + 1) / n * r * .93 * math.cos(2 * math.pi * j / q), (i + 1) / n * r * .93 * math.sin(2 * math.pi * j / q), 0) for i in range(n) for j in range(q)]; fs = [(0, 1 + j, 1 + (j + 1) % q) for j in range(q)] + [(1 + i * q + j, 1 + (i + 1) * q + j, 1 + (i + 1) * q + (j + 1) % q, 1 + i * q + (j + 1) % q) for i in range(n - 1) for j in range(q)]; s.tea = one('tea', vs, fs, mat('#b5530f', .06), True); s.tea.location = s.at + V(0, 0, h * .86); s.top = s.at.z + h * .86; s.o.append(s.tea); s.R = np.linalg.norm(np.array(vs)[:, :2], axis=1); s.B = np.array(vs, np.float32)
    def ripple(s, u, k=.09):  # u: seconds since something fell in
        P = s.B.copy(); P[:, 2] = k * math.exp(-max(0, u) * 2.6) * np.cos(s.R * 13 - u * 16) * np.exp(-s.R * .9) * (u > 0) + .006 * np.sin(s.R * 9 - u * 3); s.tea.data.vertices.foreach_set('co', P.ravel()); s.tea.data.update()
class Witness:  # anything with eyes that turns away when it is asked to. turn 0: looks at you, 1: at the wall
    def __init__(s, at, k=1., face=0): s.at = V(at); s.k = k; s.f = face; s.e = empty('wit', None, at); s.e.scale = (k,) * 3; s.o = []; s.seed = at[0]
    def add(s, *L): [hang(o, s.e) for o in L]; s.o += L; return s
    def eyes(s, P, r, lid, turn=.1): s.ey = [Eye(s.e, p, r, lid, turn=turn * (1 if p[0] > 0 else -1), size=.62) for p in P]; s.o += [x for e in s.ey for x in e.o.children_recursive if x.type != 'EMPTY']; return s
    def set(s, t, turn=0., look=(0, 0), lids=.8, lift=0., low=0., wob=0.):
        s.e.location = s.at + V(0, 0, lift); s.e.rotation_euler = (0, wob, s.f + turn * math.pi); b = blink(t, 2.4, s.seed + 9); [e.set(*look, lids * (1 - b), 0, low) for e in s.ey]
def cactus(at, k=1.):
    w = Witness(at, k); G = mat('#2f9a5a', .55); body = blob('cact', [('s', (0, 0, .5), (0, 0, 1.35), .3, .29), ('s', (.28, 0, .85), (.52, 0, .9), .1, .11), ('s', (.52, 0, .9), (.54, 0, 1.2), .11, .1), ('s', (-.28, 0, 1.0), (-.5, 0, 1.05), .1, .1), ('s', (-.5, 0, 1.05), (-.52, 0, 1.36), .1, .09)], G, .028, 7); pot = lathe('pot', [(0, 0), (.3, 0), (.4, .48), (.45, .48), (.45, .6), (.36, .6), (.35, .5), (0, .5)], mat('#e2643f', .6), 40); fl = blob('fl', [('b', (.11 * math.cos(a), .11 * math.sin(a), 1.7), (.1, .1, .05)) for a in [i * 1.257 for i in range(5)]], mat('#ff6f9d', .5), .018, 3); mid = ball(.075, (0, 0, 1.74), mat('#fbbf2c', .5)); m = hose('m', mat('#17492c', .5), 8); lay(m, [(-.07, -.3, .98), (0, -.31, .955), (.07, -.3, .98)], (.014,))
    return w.add(body, pot, fl, mid, m).eyes([(.12 * d, -.235, 1.17) for d in (-1, 1)], .095, '#2f9a5a')
def clock(at, k=1.):
    w = Witness(at, k); R = mat('#1f8fb0', .35); Y = mat('#e8b33a', .25, .5); o = [tube(.55, .3, (0, 0, .72), R, (math.pi / 2, 0, 0), .07), tube(.47, .05, (0, -.14, .72), mat('#fff3df', .5), (math.pi / 2, 0, 0), .01), blob('b1', [('b', (-.3, 0, 1.3), (.2, .16, .13), (0, -.5, 0))], Y, .022, 5), blob('b2', [('b', (.3, 0, 1.3), (.2, .16, .13), (0, .5, 0))], Y, .022, 5), ball(.06, (0, 0, 1.4), Y)] + [tube(.05, .28, (.3 * d, 0, .13), Y, (0, -.35 * d, 0), .02) for d in (-1, 1)] + [box((.035, .02, .09), (.4 * math.sin(a), -.17, .72 + .4 * math.cos(a)), mat('#33163a', .5), .006, (0, a, 0)) for a in [i * math.pi / 6 for i in range(12)]]; m = hose('m', mat('#33163a', .5), 8); lay(m, [(-.09, -.19, .52), (0, -.19, .5), (.09, -.19, .52)], (.016,)); return w.add(*o, m).eyes([(.17 * d, -.1, .78) for d in (-1, 1)], .13, '#1f8fb0', .05)
def portrait(at, k=1.):  # somebody's grandfather
    w = Witness(at, k); o = [box((1.5, .12, 1.9), (0, 0, 0), mat('#d99a2b', .35, .3), .06), box((1.24, .1, 1.62), (0, -.03, 0), mat('#1c6d73', .7), .01), box((1.3, .04, 1.7), (0, .06, 0), mat('#8a5a34', .8), .02)]; F = mat('#cfc6da', .55); o += [blob('gh', [('b', (0, 0, .08), (.42, .16, .4)), ('b', (0, -.06, -.1), (.3, .17, .2)), ('b', (-.42, .0, .46), (.2, .07, .2)), ('b', (.42, .0, .46), (.2, .07, .2))], F, .028, 6), blob('gs', [('b', (0, 0, -.66), (.5, .14, .34))], mat('#2a1430', .6), .03, 5), blob('gm', [('s', (0, -.23, -.1), (.24 * d, -.19, -.2), .06, .025) for d in (-1, 1)], mat('#ffffff', .8), .016, 4), blob('gn', [('b', (0, -.25, -.02), (.06, .04, .045))], mat('#b06a78', .3), .012, 3), blob('gt', [('b', (.09 * d, -.13, -.42), (.1, .04, .06)) for d in (-1, 1)], mat('#d9382c', .5), .014, 3)]; [setattr(q, 'location', (0, -.07, 0)) for q in o[3:]]; br = [box((.2, .05, .045), (.17 * d, -.25, .3), mat('#ffffff', .8), .02, (0, .25 * d, 0)) for d in (-1, 1)]; return w.add(*o, *br).eyes([(.17 * d, -.18, .13) for d in (-1, 1)], .1, '#b9aec8')
class Splash:  # drops that jump up from one place in a crown
    def __init__(s, n, m, seed=3): from testlab import Drops; s.d = Drops(n, m, 3); r = np.random.default_rng(seed); a = r.uniform(0, 6.283, n); k = r.uniform(.35, 1, n); s.v = np.stack([np.cos(a) * k * 2.1, np.sin(a) * k * 1.7, r.uniform(2.2, 6.4, n)], -1); s.s = .05 + .11 * r.uniform(0, 1, n) ** 2.4; s.n = n
    def set(s, u, at, k=1., floor=-9., size=1.):
        s.d.o.hide_render = not 0 < u < 2.2
        if 0 < u < 2.2: P = np.array(at) + s.v * k * u; P[:, 2] -= 4.9 * u * u * k; f = P[:, 2] < floor; P[:, 2] = np.maximum(P[:, 2], floor); s.d.set(P, np.where(f, 0, s.s * size * min(1, u * 14)))
