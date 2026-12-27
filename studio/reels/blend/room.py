# Things a set is made of: walls with a window, weather, webs, snow, paper. Each has a function of time.
from cast.toy import *
def wall(h, y, hole, m2='#fff7ea'):  # a wall with a window in it. hole: x0, x1, z0, z1
    M = mat(h, .8); x0, x1, z0, z1 = hole; T = .3
    for a, b, c, d in ((-9, x0, -3, 12), (x1, 9, -3, 12), (x0, x1, -3, z0), (x0, x1, z1, 12)): box((b - a, T, d - c), ((a + b) / 2, y + T / 2, (c + d) / 2), M, 0)
    W = mat(m2, .5); w = .13
    for a, b, c, d in ((x0 - w, x0, z0 - w, z1 + w), (x1, x1 + w, z0 - w, z1 + w), (x0, x1, z1, z1 + w)): box((b - a, .16, d - c), ((a + b) / 2, y - .04, (c + d) / 2), W, .03)
    box((x1 - x0 + .5, .42, .1), ((x0 + x1) / 2, y - .1, z0 - .05), W, .04)
def glow(h, power=1.):  # a surface that shines by itself: the sky. Returns a function to change it
    m = bpy.data.materials.new('sky'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; e = N.new('ShaderNodeEmission'); L.new(e.outputs[0], N['Material Output'].inputs[0]); e.inputs[0].default_value = (*hexc(h), 1); e.inputs[1].default_value = power
    def to(c, p): e.inputs[0].default_value = (*c, 1); e.inputs[1].default_value = p
    return m, to
def tint(m):  # change the colour of a material while the film runs
    b = m.node_tree.nodes['Principled BSDF'].inputs['Base Color']
    def to(c): b.default_value = (*c, 1)
    return to
def own(h, rough=.5): m = mat(h, rough).copy(); return m  # a material of its own, not shared
def years(cols, k):  # a colour between the seasons: cols is a list of hex, k goes from 0 to 3
    i = min(int(k), len(cols) - 2); return mix(hexc(cols[i]), hexc(cols[i + 1]), cl(k - i))
class Flakes:  # petals, leaves or snow that cross the picture. show: a function of time from 0 to 1
    def __init__(s, n, kind, cols, a, b, long, seed=0, size=.05):
        s.n, s.a, s.b, s.long, s.seed, s.size, s.kind = n, a, b, long, seed, size, kind; s.o = []
        for i in range(n):
            M = mat(cols[i % len(cols)], .55)
            if kind == 'snow': o = ball(1, (0, 0, 0), M)
            else:
                o = cap('leaf', 1, .95, M, .06, 5, 18); o.scale = (1, 1, .62)
            s.o.append(o)
    def at(s, i, t):
        r = lambda k: rnd(s.seed * 97 + i * 13.7 + k); u = (t / (s.long * (.8 + .5 * r(1))) + r(2)) % 1; p = [s.a[j] + (s.b[j] - s.a[j]) * u + (r(3 + j) - .5) * s.b[3 + j] for j in range(3)]; w = 1 if s.kind == 'snow' else 2.2
        p[0] += .12 * w * math.sin(t * 2.1 + i); p[2] += .05 * w * math.sin(t * 3.3 + i * 2); return p, min(1, u * 9, (1 - u) * 9)
    def set(s, t, show, push=(0, 0, 0)):
        for i, o in enumerate(s.o):
            p, g = s.at(i, t); g *= cl(show * s.n - i, 0, 1) if show < 1 else 1; o.location = (p[0] + push[0], p[1] + push[1], p[2] + push[2]); z = s.size * (.7 + .6 * rnd(i + s.seed)) * g; f = (1, 1, 1) if s.kind == 'snow' else (1, .55, .62); o.scale = (z * f[0], z * f[1], z * f[2]); o.hide_render = z < 1e-4
            if s.kind != 'snow': o.rotation_euler = (t * 2.3 + i, t * 1.7 + i * 2, t * 1.1 + i)
class Web:  # a cobweb: threads from one middle to many ends, with rings that hang between them
    def __init__(s, n, rings=4, r=.0055):
        M = mat('#ffffff', .6, 0, .25); s.n, s.r = n, rings; s.t = [hose('thread', M, 2) for _ in range(n)]; s.g = [hose('ring', M, 9) for _ in range((n - 1) * rings)]; s.w = r
        for q in s.t + s.g: q.data.bevel_resolution = 2
    def set(s, c, ends, grow):  # grow 0..1: first the long threads, then the rings
        c = V(c); E = [V(e) for e in ends]
        for i, o in enumerate(s.t): g = cl(grow * 2 * 1.3 - i * .3 / s.n); o.hide_render = g <= .01; lay(o, [E[i], E[i].lerp(c, g)], (s.w,))
        for k in range(s.r):
            for i in range(s.n - 1):
                o = s.g[k * (s.n - 1) + i]; g = cl((grow - .45) * 2.4 * s.r / 2 - k * .5); o.hide_render = g <= .01; u = .18 + .72 * (k + 1) / (s.r + .4); a, b = c.lerp(E[i], u), c.lerp(E[i + 1], u); m = ((a + b) / 2).lerp(c, .16); q = [a * (1 - v) ** 2 + m * 2 * v * (1 - v) + b * v * v for v in [j / 8 * g for j in range(9)]]; lay(o, q, (s.w * .85,))
def heap(name, r, h='#ffffff', seed=1):  # a heap of snow
    P = [('b', ((rnd(seed + i) - .5) * r[0], (rnd(seed + i + 9) - .5) * r[1], 0), (r[0] * (.45 + .25 * rnd(seed + i + 5)), r[1] * (.5 + .2 * rnd(seed + i + 6)), r[2] * (.6 + .5 * rnd(seed + i + 7)))) for i in range(5)]; return blob(name, P, mat(h, .75), .03, 6)
class Calendar:  # a wall calendar that tears off its own days
    def __init__(s, at, w=.8, h=.86, col='#e2402f', loose=6):
        s.at = V(at); s.w, s.h = w, h; box((w + .1, .06, h + .1), (at[0], at[1] + .03, at[2]), mat('#fffdf6', .6), .02); box((w + .1, .1, .2), (at[0], at[1] - .02, at[2] + h / 2 + .02), mat(col, .4), .03); s.head = words('DAY', .15, (at[0], at[1] - .075, at[2] + h / 2 + .015), mat('#ffffff', .5)); s.num = words('1', .5, (at[0], at[1] - .012, at[2] - .07), mat('#1b1b1f', .5)); s.old = None
        s.loose = [box((w, .008, h * .8), (0, 0, 0), mat('#fffdf6', .7), 0) for _ in range(loose)]
    def set(s, t, day, tears):  # tears: the moments when a page flies off
        s.num.data.body = str(day); k = len(str(day)); s.num.data.size = .52 if k < 3 else .4
        for i, o in enumerate(s.loose):
            u = min([t - q for q in tears[i::len(s.loose)] if t >= q] or [9]); o.hide_render = u > 1.3; r = rnd(i + 3)
            if u <= 1.3: o.location = s.at + V(.5 * u * (r - .3) + .25 * u * u, -.06 - 2.6 * u * (.5 + r * .5), -.05 + 1.1 * u - 3.4 * u * u); o.rotation_euler = (-2.6 * u - r * u, 1.4 * u * (r - .5), 2.2 * u * (r - .4))
class Puff:  # a cloud of dust that opens and is gone
    def __init__(s, n=9, h='#fff6e6'): s.o = [ball(1, (0, 0, 0), mat(h, .9)) for _ in range(n)]
    def set(s, u, at, way=(0, 0, 0), size=.3, wide=.7):  # u: seconds since the start
        for i, o in enumerate(s.o):
            a = i / len(s.o) * 2 * math.pi + rnd(i); v = cl(u / (.45 + .3 * rnd(i + 2))); g = math.sin(math.pi * v ** .55) if 0 < v < 1 else 0; o.hide_render = g <= .01; e = 1 - (1 - v) ** 3; o.location = V(at) + V(math.cos(a) * wide * e, -.2 * rnd(i + 5) * e, math.sin(a) * wide * .7 * e) + V(way) * e; o.scale = (size * g * (.6 + .6 * rnd(i + 8)),) * 3
def twin(o): q = o.copy(); bpy.context.collection.objects.link(q); return q  # a second one with the same mesh: much faster than building it again
class Letters:  # envelopes that fall in from above and make a heap. each: (seconds when it lands, place, tilt, turn, words)
    def __init__(s, each, w=.74, h=.5, seal='#e2402f'):
        s.each = each; s.o = []; P = mat('#fff4dd', .6); Q = mat('#e9d3a8', .6); W = mat('#2a2f3d', .5)
        for i, (t, p, tilt, turn, say) in enumerate(each):
            e = empty('letter')
            if not i: tpl = [box((w, .05, h), (0, 0, 0), P, .02)] + [box((w * .56, .012, .014), (d * w * .235, -.026, h * .235), Q, 0, (0, d * .82 * h / w * 1.15, 0)) for d in (-1, 1)] + [tube(.045, .03, (0, -.03, h * .06), mat(seal, .35), (math.pi / 2, 0, 0), .01)]; new = tpl
            else: new = [twin(q) for q in tpl]
            [hang(q, e) for q in new]; words(say, .15 if len(say) < 6 else .125, (0, -.03, -h * .22), W, parent=e, depth=.004); s.o.append(e)
    def set(s, t):
        for i, (e, (at, p, tilt, turn, _)) in enumerate(zip(s.o, s.each)):
            u = t - at; hide = u < -.5; [setattr(c, 'hide_render', hide) for c in e.children]
            if hide: continue
            a = max(0, -u); k = 1 if u < 0 else math.exp(-u * 11) * math.cos(u * 30) * .09; e.location = (p[0] + .5 * a * (rnd(i) - .5), p[1], p[2] + 17 * a * a + (0 if u < 0 else abs(k) * .5)); e.rotation_euler = (tilt + (a * 7 * (1 if i % 2 else -1) if u < 0 else k), (rnd(i + 4) - .5) * 9 * a, turn + 5 * a * (rnd(i + 8) - .5))
