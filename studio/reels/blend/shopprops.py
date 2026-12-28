# Things that happen to a little shop: apps in boxes, the most charming hand in the world, one tiny app. Used by sink.py and wait.py, free for the others.
from racprops import *; from cast.shop import rounded_box, Shop; from cast import shop
COLS = ['#19b5a5', '#8a5cf0', '#ff5fa2', '#2f86f0', '#f2542d', '#58b947', '#f7a600', '#d43d8f', '#20b2d8']
def real(v): return [o for o in v if o.type not in ('EMPTY', 'LIGHT')]
def kids(e): return [o for o in [e, *e.children_recursive] if o.type != 'EMPTY']
def hide(objs, on): [setattr(o, 'hide_render', on) for o in objs]
def torus(R, r, at, m, rot=(0, 0, 0), parent=None): bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=64, minor_segments=16, location=at, rotation=rot); o = bpy.context.object; o.data.materials.append(m); o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); o.parent = parent; return o
class Set:  # everything that is built between start and stop belongs together: with Set() as s: ...; s.show(False)
    def __enter__(s): s.n0 = set(bpy.data.objects); return s
    def __exit__(s, *a): new = set(bpy.data.objects) - s.n0; s.o = real(new); s.l = [o for o in new if o.type == 'LIGHT']; del s.n0
    def show(s, on): [setattr(o, 'hide_render', not on) for o in s.o + s.l]
def app(label, col, w=1., h=.62, d=.8):  # a box with an app in it, middle at its own origin
    e = empty('app'); hang(rounded_box('app', w / 2, d / 2, h / 2, 9, mat(col, .32), 14), e); n = max(len(x) for x in label.split('|')); L = label.split('|'); z = min(h * .5 / len(L) ** .7, w * 1.18 / max(3, n))
    hang(rounded_box('plate', w * .43, .012, h * .36, 7, mat('#fffaf0', .5), 10), e).location = (0, -d / 2 - .004, 0)
    for i, x in enumerate(L): hang(words(x, z, (0, -d / 2 - .022, ((len(L) - 1) / 2 - i) * z * 1.05 - z * .02), mat('#14304a', .5), depth=.004), e)
    e['w'], e['h'] = w, h; return e
class Stack:  # the apps of three years, one on top of the other, on the roof of a shop
    def __init__(s, items): s.b = [app(t, COLS[i % len(COLS)], w, h, .55 + .3 * rnd(i + 2)) for i, (t, w, h) in enumerate(items)]; s.all_ = [kids(b) for b in s.b]
    def show(s, on, n=99): [hide(k, not (on and i < n)) for i, k in enumerate(s.all_)]
    def set(s, M, sway=0., bend=0., gap=None, k=1.):  # M: the frame of the roof (z up). sway: moves with the height. gap: a function of the number, space under each box
        z = 0; x = 0
        for i, b in enumerate(s.b):
            h = b['h'] * k; z += gap(i) if gap else 0; u = z + h / 2; x = .09 * k * (rnd(i * 3 + 1) - .5) * 2 + sway * u * u * .05; b.matrix_world = M @ Matrix.Translation((x, .06 * (rnd(i + 9) - .5), u)) @ Euler((0, sway * u * .1 + .03 * (rnd(i) - .5), .3 * (rnd(i + 5) - .5))).to_matrix().to_4x4() @ Matrix.Diagonal((k, k, k, 1)); z += h
        s.high = z; s.x = x; return M @ V(x, 0, z)
class Hand:  # a white glove, a pink sleeve, no owner. Its fingers hold whatever is at `at`
    def __init__(s, sleeve='#e02874', cuff='#fff6ea'):
        s.e = empty('hand'); G = mat('#fffaf2', .5); f = lambda P, r0, r1: [('s', P[i], P[i + 1], r0 + (r1 - r0) * i / (len(P) - 1), r0 + (r1 - r0) * (i + 1) / (len(P) - 1)) for i in range(len(P) - 1)]
        hang(blob('glove', [('b', (0, .02, .66), (.23, .15, .21)), ('b', (.03, .02, .55), (.2, .13, .15))] + f([(-.15, -.03, .58), (-.2, -.04, .34), (-.115, 0, .02)], .085, .06) + f([(.14, -.05, .5), (.23, -.05, .28), (.115, 0, .02)], .08, .058) + f([(.17, .03, .5), (.31, .02, .34), (.24, .0, .12)], .075, .055) + f([(.18, .1, .55), (.38, .1, .47), (.38, .08, .27)], .07, .052) + f([(.17, .14, .66), (.4, .16, .72), (.56, .16, .9)], .062, .045), G, .02, 8), s.e)
        for i in (-1, 0, 1): q = hose('seam', mat('#d9d2c6', .7), 4, s.e); lay(q, [(.07 * i, -.155 + .01 * abs(i), .74), (.055 * i, -.14, .6)], (.009,))
        hang(tube(.19, .13, (0, .02, .91), mat(cuff, .5), bevel=.03), s.e); hang(ball(.035, (0, -.185, .92), mat('#ffd23a', .2, .7)), s.e); s.arm = hose('sleeve', mat(sleeve, .6), 26); s.o = kids(s.e) + [s.arm]
    def show(s, on): hide(s.o, not on)
    def set(s, at, root, size=1., roll=0., sag=.0, turn=0.):  # at: between the fingers. root: where the arm comes from
        M = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z') @ Matrix.Rotation(roll, 4, 'Y') @ Matrix.Diagonal((size, size, size, 1)); s.e.matrix_world = M; a, b = M @ V(0, .02, .95), V(root); up = (M @ V(0, .02, 1.9)) - a; c = a + up * 1.0; d = b.lerp(c, .45); lay(s.arm, [a * (1 - u) ** 3 + c * 3 * u * (1 - u) ** 2 + d * 3 * u * u * (1 - u) + b * u ** 3 for u in [i / 24 for i in range(25)]], (.17 * size, .2 * size, .22 * size))
def tiny(k=1.):  # one tiny app
    e = empty('tiny'); hang(rounded_box('tiny', .1, .1, .1, 9, mat('#ffd21f', .28), 12), e); [hang(box(q, (0, 0, 0), mat('#e8301e', .4), .006), e) for q in ((.045, .208, .208), (.208, .045, .208))]
    for d in (-1, 1): r = torus(.045, .016, (.045 * d, 0, .135), mat('#e8301e', .4), (math.pi / 2, .5 * d, 0), e)
    e.scale = (k, k, k); return e
def lamp(at, look, power, size, h='#ffffff'): return light(at, look, power, size, h)
def aimat(o, at): o.rotation_euler = (V(at) - V(o.location)).to_track_quat('-Z', 'Y').to_euler()
