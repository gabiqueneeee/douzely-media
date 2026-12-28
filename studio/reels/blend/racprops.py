# Things the raccoon needs: a yoghurt, a spoon, a binder, a briefcase, a sky that can change, a boss bar that hangs in front of the camera.
from room import *; from wow import *
def sky_(s):  # the world: what the camera sees (two colours, low and high) and what lights the scene are separate. Returns set(low, high, power, light colour, light power)
    w = s.world; N, L = w.node_tree.nodes, w.node_tree.links; N.clear(); out = N.new('ShaderNodeOutputWorld'); a, b, c = N.new('ShaderNodeBackground'), N.new('ShaderNodeBackground'), N.new('ShaderNodeMixShader'); p = N.new('ShaderNodeLightPath'); g = N.new('ShaderNodeTexCoord'); x = N.new('ShaderNodeSeparateXYZ'); r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = -.02; r.inputs['From Max'].default_value = .55; m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'
    L.new(g.outputs['Generated'], x.inputs[0]); L.new(x.outputs['Z'], r.inputs[0]); L.new(r.outputs[0], m.inputs[0]); L.new(m.outputs[2], b.inputs[0]); L.new(p.outputs['Is Camera Ray'], c.inputs[0]); L.new(a.outputs[0], c.inputs[1]); L.new(b.outputs[0], c.inputs[2]); L.new(c.outputs[0], out.inputs[0])
    def to(low, high, power, lc, lp): m.inputs[6].default_value = (*low, 1); m.inputs[7].default_value = (*high, 1); b.inputs[1].default_value = power; a.inputs[0].default_value = (*lc, 1); a.inputs[1].default_value = lp
    return to
def one(name, vs, fs, m, smooth=False):
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.data.materials.append(m)
    if smooth: [setattr(p, 'use_smooth', True) for p in me.polygons]
    return o
def ribbon(P, w, m, z=.02, n=90):  # a path on the ground through points (x, y)
    from cast.raccoon import _cr
    Q = [_cr([V(x, y, 0) for x, y in P], i / n) for i in range(n + 1)]; vs, fs = [], []
    for i, q in enumerate(Q): d = (Q[min(n, i + 1)] - Q[max(0, i - 1)]).normalized(); s = V(-d.y, d.x, 0); k = w * (.9 + .2 * rnd(i // 3)); vs += [tuple(q + s * k + V(0, 0, z)), tuple(q - s * k + V(0, 0, z))]
    return one('path', vs, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)], m)
def grass(spots, m, h=.4, seed=0):  # many tufts in one mesh
    vs, fs = [], []
    for i, (x, y) in enumerate(spots):
        for j in range(5): a = j * 1.26 + rnd(i + seed); r = .09; k = h * (.6 + .7 * rnd(i * 3 + j)); c = V(x + r * math.cos(a), y + r * math.sin(a), 0); b = len(vs); vs += [tuple(c + V(.05 * math.cos(q), .05 * math.sin(q), 0)) for q in (0, 2.1, 4.2)] + [(x + r * 2.6 * math.cos(a), y + r * 2.6 * math.sin(a), k)]; fs += [(b, b + 1, b + 3), (b + 1, b + 2, b + 3), (b + 2, b, b + 3)]
    return one('grass', vs, fs, m)
def group(name, objs): e = empty(name); [hang(o, e) for o in objs]; return e
def yoghurt(label='YOGHURT'):  # its middle is the middle of the cup, the lid looks up
    n = 40; vs, fs = [], []; P = [(.0, -.16), (.115, -.16), (.125, -.15), (.155, .14), (.17, .15), (.17, .165), (0, .165)]
    for r, z in P: vs += [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), z) for i in range(n)]
    for k in range(len(P) - 1): fs += [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for i in range(n)]
    cup = one('cup', vs, fs, mat('#ffffff', .3), True); band = tube(.147, .13, (0, 0, .01), mat('#c0398f', .35), bevel=.004); o = [cup, band]; o.append(words(label, .052, (0, -.149, .01), mat('#ffffff', .5, 0, .4), depth=.002)); lid = tube(.172, .012, (0, 0, .172), mat('#d9dde4', .2, .7), bevel=.004); o.append(lid); o.append(ball(1, (0, 0, .15), mat('#fff3f6', .35))); o[-1].scale = (.15, .15, .03)
    e = group('yoghurt', o); e['lid'] = lid.name; return e, lid
def spoon(k=1.):  # lies along +Y, the round end far away
    M = mat('#dfe5ee', .14, .85); a = blob('spoon', [('s', (0, 0, 0), (0, .3, 0), .016, .013), ('b', (0, .36, 0), (.055, .075, .02))], M, .008, 3); e = group('spoon', [a]); e.scale = (k, k, k); return e
def binder(title='CUSTOMER|LIST', col='#1f6fd6'):  # stands up, its front looks to -Y
    o = [box((.62, .2, .8), (0, 0, 0), mat(col, .4), .03), box((.56, .17, .74), (.045, 0, 0), mat('#fffdf4', .7), .01), box((.44, .012, .34), (0, -.103, .12), mat('#ffffff', .5), .01)]; T = title.split('|')
    for i, w in enumerate(T): o.append(words(w, .078 if len(w) > 6 else .12, (0, -.112, .17 - .12 * i), mat('#0f1e33', .5), depth=.002))
    return group('binder', o)
class Case:  # a very small briefcase. open_: 0 to 1
    def __init__(s):
        B, M = mat('#7a4526', .45), mat('#ffd76a', .25, .6); s.o = empty('case'); hang(box((.62, .42, .13), (0, 0, .065), B, .035), s.o); s.lid = empty('lid', s.o, (0, -.21, .13)); hang(box((.62, .42, .09), (0, .21, .045), B, .035), s.lid); s.m, s.to = shine('#ffcf5a', 5); s.g = hang(box((.54, .34, .01), (0, 0, .132), s.m, 0), s.o); h = hose('h', mat('#4a2814', .5), 12, s.o); lay(h, [(.12 * math.cos(a) * 1.1, .21 + .11 * math.sin(a), .1) for a in [math.pi * i / 10 for i in range(11)]], (.022,)); s.k = [hang(box((.06, .03, .07), (.18 * d, .215, .12), M, .01), s.o) for d in (-1, 1)]
    def set(s, open_): s.lid.rotation_euler = (1.95 * open_, 0, 0); s.g.hide_render = open_ < .03; s.to(5 * open_)
class Bar:  # the health bar of a final boss, always in front of the camera
    def __init__(s, cam, title='SECURITY', y=1318):
        s.cam = cam; s.e = empty('bar'); s.y = y; m0, _ = shine('#0d0f16', 1); m1, _ = shine('#5a1010', 1); s.mf, s.tf = shine('#e0121c', 1.6); m3, _ = shine('#ffe9b0', 1.2); m4, _ = shine('#ffffff', 1.6)
        s.o = [box((.43, .001, .034), (0, .003, 0), m3, 0), box((.422, .001, .026), (0, .002, 0), m0, 0), box((.414, .001, .019), (0, .001, 0), m1, 0)]; s.f = box((.414, .001, .019), (0, 0, 0), s.mf, 0); s.t = words(title, .026, (-.206, -.001, .034), m4, depth=0); s.t.data.align_x = 'LEFT'; s.n = words('100%', .026, (.206, -.001, .034), m4, depth=0); s.n.data.align_x = 'RIGHT'; sh = mat('#000000', 1)
        s.o += [s.f, s.t, s.n]; [hang(o, s.e) for o in s.o]
        for o in s.o: o.visible_shadow = o.visible_diffuse = o.visible_glossy = False
    def set(s, on, value=1., pop=0., text=None):
        for o in s.o: o.hide_render = not on
        if not on: return
        c = s.cam.c; d = .3; H = 36 / c.lens * d; k = H * (1 + pop); s.e.matrix_world = s.cam.o.matrix_world @ Matrix.Translation((-.01875 * H, (.5 - s.y / 1920) * H, -d)) @ Matrix.Rotation(-math.pi / 2, 4, 'X') @ Matrix.Diagonal((k, k, k, 1)); s.f.scale = (value, 1, 1); s.f.location = (-.207 * (1 - value), 0, 0)
        if text and s.n.data.body != text: s.n.data.body = text
def tree(at, k=1., col='#3f9a3a', seed=1):
    a = hose('trunk', mat('#8a5a3c', .7), 6); lay(a, [(0, 0, 0), (.05, 0, 1.6)], (.22, .15)); b = blob('crown', [('b', ((rnd(seed + i) - .5) * 1.3, (rnd(seed + i + 4) - .5) * 1.2, 2.1 + 1.1 * rnd(seed + i + 8)), (.85, .85, .75)) for i in range(5)], mat(col, .7), .12, 5); e = group('tree', [a, b]); e.location = at; e.scale = (k, k, k); return e
class Sheep:  # it does not care
    def __init__(s, seed=0):
        s.seed = seed; s.e = empty('sheep'); w = blob('wool', [('b', (.42 * math.cos(i * 1.1) * rnd(i + seed + 2), .62 * (rnd(i + seed) - .5) * 1.6, .78 + .22 * (rnd(i + 7) - .3)), (.36, .36, .34)) for i in range(11)], mat('#fffaf0', .9), .05, 3); hang(w, s.e)
        for x in (-.2, .2):
            for y in (-.3, .3): hang(tube(.065, .5, (x, y, .25), mat('#2b2a30', .6), bevel=.02), s.e)
        s.h = empty('h', s.e, (0, -.72, .95)); D = mat('#2b2a30', .5); hang(blob('sh', [('b', (0, 0, 0), (.2, .24, .24)), ('b', (0, -.16, -.1), (.14, .15, .13)), ('s', (-.15, .05, .08), (-.36, .08, .02), .07, .05), ('s', (.15, .05, .08), (.36, .08, .02), .07, .05)], D, .022, 5), s.h); hang(blob('tuft', [('b', (0, .02, .22), (.18, .17, .12)), ('b', (.08, .04, .24), (.12, .12, .1))], mat('#fffaf0', .9), .03, 4), s.h); s.eyes = [Eye(s.h, (.1 * d, -.19, .06), .068, '#2b2a30', size=.6) for d in (-1, 1)]; s.j = hang(blob('jaw', [('b', (0, -.19, -.2), (.1, .11, .06))], D, .02, 4), s.h); s.g = [hose('straw', mat('#7fc043', .6), 6, s.h) for _ in range(3)]
        for i, o in enumerate(s.g): lay(o, [(.02 * i, -.28, -.16), (.09 * (i - .6), -.42, -.2), (.16 * (i - .6), -.46, -.3)], (.016, .014, .006))
    def pose(s, t, at, turn=0, look=(0, 0), chew=1., up=0): s.e.location = at; s.e.rotation_euler = (0, 0, turn); s.h.rotation_euler = (-.1 * up, 0, .1 * math.sin(t * .8 + s.seed)); s.j.location = (.03 * math.sin(t * 13 + s.seed) * chew, 0, -.02 * abs(math.sin(t * 13 + s.seed)) * chew); [e.set(*look, .62 * (1 - blink(t, 2.9, s.seed + 2))) for e in s.eyes]
