# Any second now. A frog waits for the page of a little shop: a beard, a wedding, children, a museum. The picture arrives. It is a sock. A pop-up jumps in front of it.
from shopprops import *; from cast.frog import Frog, Beard
A, B, C = V(0, 0, 0), V(60, 0, 0), V(120, 0, 0); PH = .5; OB = B + V(0, 0, PH)
FA, FT = V(.66, .72, 0), -RAD(36); MA, MT = V(-.82, .02, .9), RAD(34)
def plan(F): P = {k: F.a(k) for k in ('eyes', 'wait', 'wed', 'kids', 'inside', 'museum', 'ding', 'burst', 'sock', 'flat', 'popup', 'end')}; P['over'] = F.b('end'); P['bell'] = P['ding'] + .38; P['boom'] = P['burst'] + .02; P['jump'] = P['popup'] + .18; P['stone'] = P['end'] + 1.5; return P
def sounds(F):
    p = plan(F); o = [[0, 'boom', {'gain': 1.1}], [0, 'tick', {'gain': 1.4}], [.02, 'punch', {'gain': .6}], [.03, 'spin', {'dur': 1.0, 'gain': .5}], [.05, 'choirbig', {'gain': .25, 'to': .95, 'out': .05}], [.45, 'heart', {'gain': .7}], [.8, 'heart', {'gain': .7}]]
    o += [[p['wait'], 'punch', {'gain': .4}], [p['wait'], 'tick', {'gain': 1}], [p['wait'] + .12, 'slide', {'dur': 1.4, 'gain': .35, 'pitch': .8}], [p['wait'] + .7, 'boom', {'gain': .35, 'pitch': 1.4}]] + [[p['wait'] + .1 + .1 * i, 'tick', {'gain': .5, 'pitch': 1 + .05 * i}] for i in range(15)] + [[p['wait'] + 1.35, 'cloth', {'gain': .7}]]
    o += [[p['wed'], 'boom', {'gain': .7}]] + [[p['wed'] + .22 * i, 'ding', {'gain': .5, 'pitch': (.5, .667, .595, .75, .5, .667)[i]}] for i in range(6)] + [[p['wed'] + .11 * i, 'thud', {'gain': .22, 'pitch': 1.4}] for i in range(4)] + [[p['wed'] + .05, 'bird', {'gain': .4}], [p['wed'] + 1.22, 'squeak', {'gain': .4, 'pitch': 1.4}]]
    o += [[p['kids'], 'boom', {'gain': .7, 'pitch': 1.2}], [p['kids'] + .02, 'levelup', {'gain': .3}]] + [[p['kids'] + .05 + .13 * i, 'boing', {'gain': .6, 'pitch': 1.1 + .4 * rnd(i)}] for i in range(9)] + [[p['kids'] + .1 + .2 * i, 'plop', {'gain': .7, 'pitch': 1 + .1 * i}] for i in range(6)]
    o += [[p['inside'], 'drop', {'gain': .6}], [p['inside'], 'space', {'dur': 1.4, 'gain': .3}], [p['inside'] + .05, 'creak', {'gain': 1., 'pitch': .7}], [p['inside'] + .7, 'creak', {'gain': .9, 'pitch': .85}]] + [[p['inside'] + .3 * i, 'thud', {'gain': .5}] for i in range(5)]
    o += [[p['museum'], 'boom', {'gain': .9}], [p['museum'], 'choir', {'dur': 1.8, 'gain': .5, 'pitch': .8}], [p['museum'] + .5, 'baa', {'gain': .5, 'to': .6, 'out': .05}], [p['museum'] + .75, 'tick', {'gain': 1.2}], [p['museum'] + 1.2, 'slap', {'gain': .35, 'pitch': 1.4}], [p['museum'] + 1.25, 'cricket', {'gain': .45}]]
    o += [[p['bell'], 'microwave', {'gain': 1.1}], [p['bell'], 'ding', {'gain': .8}], [p['bell'], 'boom', {'gain': .5, 'pitch': 1.3}], [p['bell'] + .2, 'glass', {'gain': .4, 'pitch': .6}], [p['ding'] + .36, 'riser', {'dur': .54, 'gain': .6}]]
    o += [[p['boom'], 'nuke', {'gain': 1}], [p['boom'], 'wallbreak', {'gain': 1}], [p['boom'], 'sonic', {'gain': .6}], [p['boom'] + .05, 'choirbig', {'gain': .8, 'to': .95, 'out': .02}], [p['boom'] + .1, 'gasp', {'gain': .5, 'to': .6}]] + [[p['boom'] + .1 + .09 * i, 'punch', {'gain': .4, 'pitch': 1.2 + .1 * i}] for i in range(6)]
    o += [[p['sock'], 'choirbig', {'gain': .8, 'from': .9, 'to': 1.02, 'out': .004}], [p['sock'], 'boom', {'gain': .5}], [p['sock'] + .64, 'squeak', {'gain': .8, 'pitch': .7}], [p['flat'], 'cricket', {'gain': .35}], [p['flat'] + .02, 'thud', {'gain': .3}]]
    o += [[p['jump'], 'pop', {'gain': 1.2}], [p['jump'], 'boom', {'gain': 1}], [p['jump'], 'wrongbuzz', {'gain': .6}], [p['jump'] + .2, 'pingstorm', {'dur': .5, 'gain': .3}], [p['end'], 'plop', {'gain': 1}], [p['end'], 'boom', {'gain': .5, 'pitch': 1.2}], [p['end'] + .1, 'spin', {'dur': 1.3, 'gain': .3}], [p['end'] + .75, 'logo_lightershop', {'gain': .7}], [p['stone'], 'pipe', {'gain': .7, 'dur': .6}], [p['stone'], 'thud', {'gain': 1}], [p['stone'], 'boom', {'gain': .6}], [p['over'] - .72, 'riser', {'dur': .72, 'gain': .6}], [p['over'] - .75, 'rumble', {'dur': .75, 'gain': .45}]]
    return o
class Wheel:  # the thing we have all looked at for too long
    def __init__(s, parent, r=.15, y=-.5, z=0, n=10, col='#2b7bff', thick=.2):
        s.o = []; s.n = n
        for i in range(n): m, to = shine(col, 2, 0); a = 2 * math.pi * i / n; o = hose('spoke', m, 4, parent); lay(o, [(r * k * math.sin(a), y, z + r * k * math.cos(a)) for k in (.52, 1.)], (r * thick * .62,)); s.o.append((o, to))
    def show(s, on): [setattr(o, 'hide_render', not on) for o, _ in s.o]
    def set(s, t, p0=.25, p1=5.): [to(p0 + p1 * max(0, 1 - ((t * 1.35 - i / s.n) % 1)) ** 2.2) for i, (o, to) in enumerate(s.o)]
def bx(q, at, m, *_):  # a plain box without the slow way of making one
    a, b, c = (v / 2 for v in q); x, y, z = at; return one('bx', [(x + i * a, y + j * b, z + k * c) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m)
def sock_():
    e = empty('sock'); R, W = mat('#e23a2c', .85), mat('#fff6ea', .85); hang(blob('sock', [('s', (0, 0, .24), (0, 0, -.05), .095, .1), ('s', (0, 0, -.05), (.05, 0, -.14), .105, .11), ('s', (.05, 0, -.14), (.22, 0, -.2), .11, .095)], R, .012, 6), e); hang(tube(.112, .09, (0, 0, .27), W, bevel=.03), e); q = ball(1, (.265, 0, -.21), W); q.scale = (.082, .1, .088); hang(q, e); q = ball(1, (-.03, 0, -.15), W); q.scale = (.09, .108, .09); hang(q, e); [hang(tube(.104, .028, (0, 0, z), W, bevel=.008), e) for z in (.15, .08, .01)]; return e
def build(frames, a={}):
    F = a['film']; P = plan(F); s = reset(bg=(0, 0, 0)); s.render.resolution_percentage = 62; s.cycles.samples = 14; s.view_settings.look = 'AgX - High Contrast'; s.cycles.transparent_max_bounces = 8; sky = sky_(s)
    Fr, St, Br = Frog('gent'), Frog('stone', px=320), Frog('bride', px=400, seed=3); K = [Frog('kid', px=256, seed=20 + i) for i in range(5)]; Bd, Bs = Beard(), Beard('#b4b0a5'); S = Shop(); ST = Stack([('POP-UP', 1.4, .5), ('CHAT', 1.15, .6), ('???', 1.3, .5), ('WHEEL', 1.05, .55), ('CHAT 2', 1.2, .5)])
    # the desk travels with him
    dk = empty('desk'); n0 = set(bpy.data.objects); WD = mat('#b8703a', .5); hang(rounded_box('top', 1.62, .52, .055, 7, WD, 16), dk).location = (0, 0, .845); hang(rounded_box('front', 1.5, .05, .38, 8, mat('#9c5a2c', .55), 12), dk).location = (0, -.36, .42); [hang(rounded_box('leg', .1, .42, .4, 7, WD, 8), dk) for _ in 'lr']
    for o, x in zip([q for q in dk.children if q.name.startswith('leg')], (-1.4, 1.4)): o.location = (x, 0, .4)
    CR = mat('#efe3c6', .5); kb = hang(rounded_box('kb', .42, .14, .03, 6, CR, 10), dk); kb.location = (.42, -.2, .925); kb.rotation_euler = (0, 0, -.25); [hang(bx((.052, .046, .03), (.42 + (.068 * (i - 4.5)) * .97 + .017 * j, -.2 - .068 * (i - 4.5) * .25 + .065 * (j - 1), .962), mat('#cfc3a6', .5)), dk) for i in range(10) for j in range(3)]
    ms = hang(blob('mouse', [('b', (0, 0, .03), (.085, .12, .055))], mat('#fff6ea', .3), .014, 5), dk); ms.location = (1.1, -.16, .905); mc = hose('cable', mat('#d8ccb0', .6), 12, dk); lay(mc, [(1.08, -.05, .92), (.95, .2, .92), (.6, .3, .92), (-.3, .32, .92)], (.012,))
    mon = empty('monitor', dk, MA); mon.rotation_euler = (0, 0, MT); H_ = lambda o: hang(o, mon); H_(rounded_box('case', .66, .4, .56, 9, CR, 24)).location = (0, .05, .72); H_(rounded_box('back', .5, .3, .42, 6, CR, 16)).location = (0, .5, .7); H_(rounded_box('neck', .22, .2, .1, 6, CR, 10)).location = (0, .1, .12); H_(rounded_box('foot', .42, .32, .045, 6, CR, 10)).location = (0, .05, .045); H_(rounded_box('bezel', .56, .03, .46, 9, mat('#4a4438', .5), 14)).location = (0, -.345, .74); sc_m, sc_to = glow_('#eaf4ff', 1.0); H_(rounded_box('screen', .505, .02, .405, 11, sc_m, 14)).location = (0, -.368, .74); H_(ball(.022, (.5, -.36, .24), shine('#46e06a', 3)[0]))
    wh = Wheel(mon, .15, -.425, .8); pc = hang(words('0%', .15, (0, -.42, .47), mat('#14304a', .5), depth=.002), mon); dkall = kids(dk)
    sk = sock_(); hang(sk, mon); sk.location = (-.07, -.43, .74); sk.scale = (1, .35, 1); skall = kids(sk); pu = empty('popup', mon, (.02, -.5, .74)); hang(rounded_box('pu', .47, .03, .34, 9, mat('#ff3d7f', .35, 0, .35), 14), pu); hang(rounded_box('pu2', .43, .012, .3, 9, mat('#fffaf0', .5, 0, .55), 12), pu).location = (0, -.026, 0); hang(words('WAIT!', .2, (0, -.045, .17), mat('#ff2f6f', .5, 0, .15), depth=.004), pu); hang(words('SIGN UP FIRST', .083, (0, -.045, .03), mat('#14304a', .5), depth=.003), pu); hang(tube(.06, .02, (.45, -.03, .32), mat('#14304a', .4), (math.pi / 2, 0, 0), .006), pu); hang(words('x', .08, (.45, -.045, .325), mat('#ffffff', .5), depth=.002), pu); wp = Wheel(pu, .085, -.045, -.15, 10); puall = kids(pu); [dkall.remove(o) for o in skall + puall if o in dkall]
    we = [Wheel(e.o, .155, -.232, 0, 10, '#8fd0ff') for e in Fr.eyes]; [q.show(False) for q in we]; [dkall.remove(o) for o, _ in wh.o if o in dkall]; dkall.remove(pc)
    screen = lambda: dk.matrix_basis @ mon.matrix_basis @ V(0, -.4, .74)
    # his room
    with Set() as SA:
        WL = mat('#ef8fa6', .85); wall('#ef8fa6', 2.3, (.75, 2.2, 1.9, 3.5)); skm, skto = glow('#8fd2ff'); box((8, .1, 6), (1.5, 6, 3), skm, 0); box((30, 14, .1), (0, -3, -.05), mat('#8a5a7a', .7), 0); box((24, .08, .28), (0, 2.27, .14), mat('#fff0ec', .5), .03); t_ = tube(2.6, .04, (0, -.6, .02), mat('#4a6fd0', .95), bevel=.015); tube(2.2, .05, (0, -.6, .02), mat('#ffe2b0', .95), bevel=.015)
        tube(.42, .1, (-.95, 2.26, 3.15), mat('#fff6ea', .5), (math.pi / 2, 0, 0), .03); torus(.42, .05, (-.95, 2.2, 3.15), mat('#e23a2c', .4), (math.pi / 2, 0, 0)); [box((.025, .02, .07), (-.95 + .34 * math.sin(q), 2.2, 3.15 + .34 * math.cos(q)), mat('#14304a', .5), 0, (0, q, 0)) for q in [i * math.pi / 6 for i in range(12)]]; hands = [box((.035, .02, l), (0, 0, 0), mat('#14304a', .4), .008) for l in (.2, .3)]; [q.data.transform(Matrix.Translation((0, 0, l))) for q, l in zip(hands, (.08, .12))]
        kA = light((-4.5, -5.5, 5.5), (0, .3, 1.3), 620, 4, '#fff0dc'); fA = light((4.5, -5, 2.5), (.3, .3, 1.3), 190, 4, '#d8e6ff'); rA = light((1.5, 2.0, 4.6), (.4, .4, 1.4), 170, 2, '#ffd8e6')
    glow_l = light((0, 0, 0), (0, 0, 1), 40, .7, '#9fd0ff')
    with Set() as SW:  # the wedding
        arch = [ball(.13 + .1 * rnd(i), (1.12 + 1.38 * math.cos(q), 1.35 + .2 * rnd(i + 3), .9 + 2.15 * math.sin(q)), mat(('#ffffff', '#fff0b8', '#ff6f9c', '#ffffff', '#58a832')[i % 5], .7)) for i, q in enumerate([-.35 + (math.pi + .7) * i / 46 for i in range(47)])]; hr = mat('#fff6ea', .5); [box((.12, .12, 2.6), (1.12 + 1.4 * d, 1.4, 1.2), hr, .03) for d in (-1, 1)]
    pet = Flakes(46, 'petal', ['#ff8fb4', '#ffffff', '#ffd6e4'], (.9, -1.2, 4.2), (.9, -1.0, .3, 3.6, 3.0, .4), 1.7, 3, .06)
    # the museum
    with Set() as SB:
        o = lambda x, y, z: V(x, y, z) + B; MB, M2, GO = mat('#e8e2d8', .35), mat('#d6cec2', .4), mat('#e0a832', .25, .7); box((40, 40, .2), o(0, 0, -.1), mat('#b9a890', .25), 0); [bx((1.96, 1.96, .02), o(-9 + 2 * i, -12 + 2 * j, .002), mat(('#cdbfa8', '#a08e76')[(i + j) % 2], .25), 0) for i in range(10) for j in range(10)]; box((30, .4, 14), o(0, 5.4, 7), mat('#7f3b4a', .85), 0); box((30, .5, .5), o(0, 5.2, .25), MB, .05)
        for x in (-3.3, 3.3): tube(.45, 9, o(x, 4.2, 4.5), MB, bevel=.03); box((1.3, 1.3, .5), o(x, 4.2, .25), MB, .08); [tube(.05, 8.4, o(x + .43 * math.cos(q), 4.2 + .43 * math.sin(q), 4.6), M2, bevel=0) for q in [math.pi + i * math.pi / 7 for i in range(8)]]
        box((4.4, 3.8, PH - .02), o(0, .1, PH / 2 - .01), MB, .06); box((4.6, 4.0, .12), o(0, .1, .06), M2, .04); box((2.5, .06, .3), o(0, -1.83, .27), GO, .02); words('STILL LOADING', .23, o(0, -1.87, .27), mat('#3a2208', .5), depth=.005); frame_ = [box((3.6, .1, 2.2), o(0, 5.15, 5.0), GO, .06), box((3.3, .1, 1.9), o(0, 5.1, 5.0), mat('#2a3a5a', .8), .02)] + [words(w_, z_, o(0, 5.02, q_), mat('#ffd76a', .4, 0, .5), depth=.01) for w_, z_, q_ in (('STILL', .62, 5.36), ('LOADING', .56, 4.72))]
        pts = [(-2.9, -2.9), (-1.1, -3.0), (1.1, -3.0), (2.9, -2.9)]; [tube(.05, .95, o(x, y, .48), GO, bevel=.01) and ball(.09, o(x, y, 1.0), GO) and tube(.18, .05, o(x, y, .03), GO, bevel=.02) for x, y in pts]
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]): q = hose('rope', mat('#c2183a', .7), 14); lay(q, [o(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, .9 - .9 * u * (1 - u) * 1.2) for u in [i / 13 for i in range(14)]], (.05,))
        kB = light(o(-4, -7, 7), o(0, 0, 1.6), 1000, 3.5, '#fff0d8'); fB = light(o(5, -6, 3), o(0, 0, 1.4), 300, 4, '#cfe0ff'); rB = light(o(.6, 2.6, 6.5), o(.3, .3, 1.5), 620, 1.6, '#fff4d8')
    sheep = [Sheep(i + 3) for i in range(4)]; shk = [kids(q.e) for q in sheep]; web = Web(6); rub = Rubble(60, OB + V(FA.x, .1, 1.3), (1.5, 1.6), ('#aaa69c', '#8f8b81', '#c2beb3'), 5, 6., PH - .5, .85, 3.); dust = Puff(26, '#cbc6ba'); bm_, bmto = shine('#fff3c8', 1.4, .97); beam = one('beam', [((r * math.cos(q)) + OB.x + FA.x, r * math.sin(q) + FA.y, z) for r, z in ((1.5, PH), (.5, 9)) for q in [2 * math.pi * i / 40 for i in range(40)]], [(i, (i + 1) % 40, 40 + (i + 1) % 40, 40 + i) for i in range(40)], bm_, True)
    # inside the page
    with Set() as SC:
        o = lambda x, y, z: V(x, y, z) + C; NV = mat('#101a48', .6); box((30, 30, .1), o(0, 6, -.05), NV, 0); box((30, .1, 20), o(0, 5, 8), NV, 0); ln, _ = shine('#2f7bff', 1.1); [bx((.025, 20, .012), o(-6 + i, 0, .006), ln, 0) for i in range(13)]; [bx((14, .025, .012), o(0, -4 + i, .006), ln, 0) for i in range(9)]
        cy, _ = shine('#5fb8ff', 1.4); SKP = ['.wwww.', '.rrrr.', '.wwww.', '.rrrr.', '.rrrr.', 'wrrrrw', 'wwrrrw', '.wwrw.']; cell = .46
        for j in range(8):
            for i in range(6):
                x, z = (i - 2.5) * cell + 1.0, 4.9 - j * cell; [bx((q0, .02, q1), o(x + dx, 3.2, z + dz), cy, 0) for q0, q1, dx, dz in ((cell * .92, .014, 0, cell * .46), (.014, cell * .92, cell * .46, 0), (cell * .92, .014, 0, -cell * .46), (.014, cell * .92, -cell * .46, 0))]
        for i, j, c in ((2, 7, '#fff6ea'), (3, 7, '#e23a2c')): box((cell * .9, .3, cell * .9), o((i - 2.5) * cell + 1.0, 3.15, 4.9 - j * cell), mat(c, .5, 0, .5), .05)
        kC = light(o(-3.5, -5, 5), o(0, 0, 1), 1100, 3.5, '#fff0dc'); fC = light(o(3, -5, 2), o(0, 0, 1), 420, 4, '#5f9aff'); rC = light(o(0, 3, 5), o(0, 0, 1), 520, 3, '#7fb8ff')
    px = box((.95, .95, .95), (0, 0, 0), mat('#e23a2c', .45, 0, .25), .08); rope = hose('rope', mat('#ffd27a', .8), 10); sw = blob('drop', [('b', (0, 0, 0), (.05, .04, .05)), ('s', (0, 0, .01), (0, 0, .1), .035, .006)], mat('#8fdcff', .04, 0, .35), .012, 3); sweat = [sw, twin(sw), twin(sw)]
    # cameras
    def c_eyes(t): h = FA + V(-.0, 0, 1.92); f = V(math.sin(FT), -math.cos(FT), 0); return dict(at=h + f * (3.55 + .9 * math.exp(-t * 12) - .25 * t) + V(0, 0, .1), look=h + V(0, 0, .22), lens=44, roll=.05 - .05 * t)
    def c_wait(t): u = (t - P['wait']) / 1.7; return dict(at=(-.15 + .1 * u, -6.9 + .6 * u, 1.75), look=(-.04, 0, 1.36), lens=46)
    def c_wed(t): u = (t - P['wed']) / 1.4; return dict(at=(.5 + .2 * u, -6.7 + .4 * u, 1.75), look=(.98, .3, 1.55), lens=43, roll=-.03 + .03 * u)
    def c_kids(t): u = (t - P['kids']) / 1.25; return dict(at=(-.1, -6.8 + .3 * u, 2.0), look=(-.02, 0, 1.38), lens=41, roll=.03 * math.sin(t * 5))
    def c_inside(t): u = (t - P['inside']) / 1.43; return dict(at=C + V(-.9 + .3 * u, -7.2 + .6 * u, 1.5), look=C + V(.0, 0, 1.62), lens=39)
    def c_museum(t): u = _s((t - P['museum']) / 1.9); return dict(at=B + V(1.9 - 1.5 * u, -13.0 + 3.6 * u, 3.0 - .3 * u), look=B + V(.0, 0, 1.45), lens=46)
    def near(d, side=0, up=0): q = screen(); n = V(math.sin(MT), -math.cos(MT), 0); r = V(math.cos(MT), math.sin(MT), 0); return q + n * d + r * side + V(0, 0, up), q
    def c_ding(t):
        u = t - P['ding']
        if t < P['bell'] + .16: a_, q = near(2.0 - .3 * u, -.1, .05); return dict(at=a_, look=q + V(0, 0, .0), lens=42)
        h = OB + FA + V(0, 0, 1.8); return dict(at=h + V(-1.0, -2.3 + .6 * (t - P['bell'] - .16), .05), look=h + V(0, 0, .02), lens=46, roll=.05)
    def c_burst(t): u = t - P['burst']; h = OB + FA + V(-.1, 0, 1.35); return dict(at=h + V(-1.6 + .3 * u, -5.0 - .4 * u, -.5), look=h + V(0, 0, .15), lens=36, roll=-.05)
    def c_sock(t): u = (t - P['sock']); a_, q = near(1.72 - .12 * u, .06, .03); return dict(at=a_, look=q + V(0, 0, .02), lens=crash(t, P['sock'], 30, 45, .1), roll=-.03)
    def c_flat(t): u = (t - P['flat']) / 1.4; h = OB + FA + V(-.05, 0, 1.62); return dict(at=h + V(-1.55, -3.0 + .35 * u, .12), look=h + V(0, 0, -.06), lens=43)
    def c_popup(t): u = t - P['popup']; a_, q = near(1.9 + .15 * u, .1, .02); return dict(at=a_, look=q + V(0, 0, .0), lens=44, roll=.03)
    def c_end(t): u = (t - P['end']) / 2.7; return dict(at=OB + V(-.25 + .15 * u, -5.9 + .25 * u, 1.7), look=OB + V(-.03, 0, 1.66), lens=41)
    cam = Cam([(0, c_eyes), (P['wait'], c_wait), (P['wed'], c_wed), (P['kids'], c_kids), (P['inside'], c_inside), (P['museum'], c_museum), (P['ding'], c_ding), (P['burst'], c_burst), (P['sock'], c_sock), (P['flat'], c_flat), (P['popup'], c_popup), (P['end'], c_end)], [(.02, 1.6, .4), (P['wait'], .4, .2), (P['bell'], .7, .25), (P['bell'] + .16, .7, .4), (P['boom'], 3.0, .6), (P['jump'], 1.4, .35), (P['stone'], 1.0, .3), (P['over'] - .45, .8, .8)])
    seqs = ('eyes', 'wait', 'wed', 'kids', 'inside', 'museum', 'ding', 'burst', 'sock', 'flat', 'popup', 'end')
    pathA = [(.32, .1, 1.04), (.26, -.38, 1.0), (.2, -.66, .82), (.14, -.76, .4), (.06, -.95, .12), (-.12, -1.5, .1), (-.5, -2.0, .1), (-.35, -2.6, .1)]; pathB = [(.32, .1, 1.04), (.26, -.38, 1.0), (.2, -.66, .82), (.14, -.76, .4), (.06, -.95, .12), (-.05, -1.5, .1), (-.12, -1.95, .02), (-.16, -2.12, -.28), (-.3, -2.4, -.4), (-.7, -2.75, -.4)]
    def along(path, u): k = cl(u) * (len(path) - 1); i = min(int(k), len(path) - 2); return V(path[i]).lerp(V(path[i + 1]), k - i)
    def pose(t):
        sc = [q for q in seqs if t >= P[q] - 1e-6][-1]; vo = F.loud(t); home = sc in ('eyes', 'wait', 'wed', 'kids'); mus = not home and sc != 'inside'; O = A if home else OB; SA.show(home); SW.show(sc == 'wed'); SB.show(mus); SC.show(sc == 'inside'); hide(frame_, not mus or sc == 'end'); dk.location = O; dk.matrix_basis = Matrix.Translation(O)
        hide(dkall, sc in ('inside', 'eyes')); real_ = sc in ('eyes', 'wait', 'wed', 'kids', 'burst', 'sock', 'flat', 'popup') and not (sc == 'burst' and t < P['boom']) or (sc == 'end' and t < P['stone']); stone = (sc in ('museum', 'ding')) or (sc == 'burst' and t < P['boom']) or (sc == 'end' and t >= P['stone'])
        old = sc in ('burst', 'sock', 'flat', 'popup', 'end', 'kids'); Fr.show(real_, old); St.show(stone, True); Bd.show(real_ and sc not in ('eyes', 'wed')); Bs.show(stone); Br.show(sc == 'wed'); [k.show(sc == 'kids') for k in K]; pet.set(t, 1.) ; hide(pet.o, sc != 'wed')
        [w.show(sc == 'eyes') for w in we]
        for e in Fr.eyes: hide([e.g, e.g2], sc == 'eyes' or not real_)
        # the screen
        full = sc in ('burst', 'sock', 'flat', 'popup', 'end') or (sc == 'ding' and t >= P['bell']); pic = sc in ('burst', 'sock', 'flat', 'popup', 'end'); wh.show(sc not in ('inside', 'eyes') and not pic); wh.set(t if not full else 0, .12 if not full else 3.2, 5. if not full else 0); txt = '100%' if full else {'eyes': '0%', 'wait': '0%', 'wed': '1%', 'kids': '1%', 'museum': '99%', 'ding': '99%'}.get(sc, '1%')
        if pc.data.body != txt: pc.data.body = txt
        pc.hide_render = sc in ('inside', 'eyes') or pic; hide(skall, not pic); sk.rotation_euler = (0, .12 * math.sin(t * 5), 0); sq_ = track((P['sock'], .8), (P['sock'] + .12, 1.08, 'out'), (P['sock'] + .3, 1.))(t) if sc == 'sock' else 1.; sk.scale = (1.15 * sq_, .4, 1.15 * sq_)
        ju = track((P['jump'], 0), (P['jump'] + .12, 1.12, 'out'), (P['jump'] + .24, 1.0))(t) if sc in ('popup', 'end') else 0; hide(puall, ju < .02); pu.scale = (max(.02, ju),) * 3; pu.location = (.02, -.5 - .25 * max(0, 1 - ju), .74); pu.rotation_euler = (0, .05 * math.sin(t * 9) * math.exp(-max(0, t - P['jump']) * 2), 0); wp.show(ju > .02); wp.set(t, .15, 4.); sc_to(hexc('#eaf4ff'), 1.0 if not full else 1.25)
        # him
        L = track((P['wait'] + .1, .0), (P['wait'] + 1.62, .62, 'io'), (P['kids'], .8), (P['kids'] + 1.2, .92))(t) if home else 1.; at = O + FA; mpt = O + V(1.1, -.16, .985); scr = screen(); click = .03 * (0 <= (t % 1.1) < .1); hm = lambda q: q.reach(mpt + V(-.01, .02, click * .4), (-.05, -1, -.18)) | dict(long=1.45, bend=(1, .4, .3)); hl = lambda q: dict(at=O + V(.2, .05, .98), way=(-.3, -1, -.1), long=1.3)
        kw = dict(look=scr, lids=.85, smile=.3, hands=(hl, hm)); hd = (0, .02 + .02 * math.sin(t * 2), 0); dz = 0
        if sc == 'eyes': z = track((0, .55), (.08, 1.15, 'over'), (1, 1.05))(t); kw.update(look=(0, 0), lids=z, pupil=1.45, smile=.15, mouth=.0, awake=True); hd = (0, .0, .03 * math.sin(t * 2))
        elif sc == 'wait': kw.update(mouth=vo * .6, lids=track((P['wait'], .95), (P['wait'] + 1.5, .7))(t)); hd = (0, .03 - .05 * vo, 0)
        elif sc == 'wed': kw.update(mouth=vo * .7, smile=.2, lids=.8, awake=True, hands=(dict(at=O + V(1.02, .02, 1.02), way=(1, -.3, .15), long=1.5, bend=(0, -1, -.5)), None)); hd = (-.05, .03 - .1 * vo, 0)
        elif sc == 'kids': kw.update(lids=.6, smile=.05); dz = .03 * abs(math.sin(t * 12)); hd = (.03 * math.sin(t * 11), .04, .04 * math.sin(t * 9))
        elif sc == 'burst': u = t - P['boom']; kw.update(look=scr, lids=track((0, .3), (.1, 1.15, 'over'))(u), pupil=.55, mouth=cl(u * 5) * .75, smile=.9, wide=.9, hands=(dict(at=O + FA + V(-.95, -.35, 1.45 + .05 * math.sin(t * 20)), way=(-.4, -.3, 1), long=1.4), dict(at=O + FA + V(.95, -.35, 1.45 + .05 * math.cos(t * 20)), way=(.4, -.3, 1), long=1.4)), awake=True); hd = (0, .12, 0)
        elif sc == 'flat': u = t - P['flat']; kw.update(look=scr if u < .2 else (0, -.02) if u > 1.05 else scr, lids=track((0, .9), (.25, .4))(u), smile=-.65, mouth=vo * .45, wide=.9, pupil=.75, low=.15); hd = (0, -.05 * vo, .03)
        elif sc in ('popup', 'end', 'sock'): kw.update(look=scr, lids=.5 + .5 * (t > P['jump']) * (t < P['end'] + .5), smile=-.8, pupil=.7, low=.1); hd = (0, -.08, 0)
        if real_:
            Fr.pose(t, at=at + V(0, 0, dz), turn=FT if sc != 'wed' else -.42, head=hd, legs=True, **kw)
            if sc != 'eyes' and sc != 'wed': Bd.set(t, Fr.H, [O + V(p) for p in (pathA if home else pathB)], L, .44)
        if stone: wk = cl((t - P['bell'] - .12) / .4) if sc in ('ding', 'burst') else 0; St.pose(1.0, at=at + V(.012 * math.sin(t * 90) * wk, 0, 0), turn=FT, head=(.02 * math.sin(t * 80) * wk, .02, .025 * math.sin(t * 67) * wk), look=scr if wk < .3 else (0, 0), lids=.62 + .5 * wk if sc != 'end' else .5, smile=.25 if sc != 'end' else -.7, hands=(hl, hm), awake=True, breath=0); Bs.set(0, St.H, [O + V(p) for p in pathB], 1., .44)
        if sc == 'eyes': [w.set(t, .1, 7.) for w in we]
        if home: cs = t * 9; [setattr(q, 'location', (-.95, 2.17 - .012 * i, 3.15)) or setattr(q, 'rotation_euler', (0, cs / (12 if i == 0 else 1), 0)) for i, q in enumerate(hands)]; skto(hexc('#8fd2ff') if sc != 'kids' else hexc('#ffb07a'), 1.1)
        if sc == 'wed': Br.pose(t, at=A + V(1.78, .62, 0), turn=-.55 + .2 * math.sin(t * 2), head=(-.15, .05, .12), look=(A + FA + V(0, -.2, 1.9)) if t < P['wed'] + 1.05 else scr, lids=.9 if t > P['wed'] + 1.05 else .7, low=.3, smile=1 if t < P['wed'] + 1.05 else -.2, pupil=1.35, mouth=0, hands=(dict(at=A + V(1.2, .1, 1.05), way=(-1, -.3, .1), long=1.3, bend=(0, -1, -.5)), None))
        if sc == 'kids':
            for i, k in enumerate(K):
                u = t - P['kids'] + .37 * i; b = (u / .42) % 1; h = 4 * b * (1 - b); st = .85 + .3 * min(1, h * 2); sz = .4
                if i == 0: q = Fr.H @ V(0, .0, .4); q.z += .02 + .3 * h; tr = .3 * math.sin(t * 4)
                elif i == 1: q = V(-.82, .1, 2.18 + .2 * h); tr = .5
                elif i == 2: v = cl((t - P['kids']) / 1.1); q = along([(.3, -.1, 1.15), (.26, -.45, 1.15), (.2, -.78, .9), (.14, -.9, .5), (.06, -1.1, .3), (-.12, -1.7, .24), (-.5, -2.2, .24)], v); tr = -.2; h = .8
                elif i == 3: q = V(.95 + .1 * math.sin(t * 3), -.35, .9 + .5 * h) if False else V(1.08, -.95, .02 + .75 * h); tr = -.6 + t * 3
                else: q = V(-.98, -1.25, .02 + .9 * (4 * ((u / .5) % 1) * (1 - (u / .5) % 1))); tr = .7 - t * 2
                M = Matrix.Translation(q) @ Matrix.Rotation(tr, 4, 'Z') @ Matrix.Diagonal((sz, sz, sz * st, 1)); kid(k, M, t, h, i)
        # inside: the shop does what it can
        ins = sc == 'inside'; en = sc == 'end'; S.show(ins or en); ST.show(ins or en, 5 if ins else 3); px.hide_render = rope.hide_render = not ins; hide(sweat, not ins)
        if ins:
            u = t - P['inside']; go = .55 * u + .05 * math.sin(u * 21); sp = u * 3.3; pos = C + V(-.55 - go * .45, -.5 - .1 * u, 0); f_, up_, _ = step_(sp); S.pose(t, at=pos + V(0, 0, up_), turn=-.2, lean=.05, roll=-.08 + .04 * math.sin(u * 21), size=1.5, squash=.88, look=(.05, .02), lids=1., pupil=1., smile=1, mouth=vo, awn=.2 * vo, feet=f_, swing=2, tilt=.2, hands=(dict(at=(.35, -.55, .4), way=(-.6, -.6, .3), long=.75, bend=(0, -1, -.6)), dict(at=(.52, -.5, .36), way=(-.6, -.6, .3), long=.6, bend=(1, -.6, -.6)))); ST.set(Matrix.Translation(S.roof()) @ Matrix.Rotation(-.2, 4, 'Z'), .14 * math.sin(t * 6), k=.86); hide(S.tagparts, True); q0 = C + V(1.1 - go * .45, .35, .5); px.location = q0; px.rotation_euler = (0, .05 * math.sin(u * 21), -.3); h0 = S.M @ V(.44, -.56, .4); lay(rope, [h0, h0.lerp(q0, .5) + V(0, -.12, -.06), q0 + V(-.45, -.3, 0)], (.03,))
            for i, q in enumerate(sweat): v = (t * 1.7 + i / 3) % 1; q.location = S.H @ V((-.4, .42, .1)[i], -.42, .2) + V((-.5, .5, .1)[i] * v, -.2 * v, .5 * v - 1.3 * v * v); w = 1.6 * min(1, v * 8, (1 - v) * 5); q.scale = (w, w, w); q.hide_render = w < .05
        if en: u = t - P['end']; z = track((0, -.75), (.16, .12, 'out'), (.26, 0, 'in'))(u); S.pose(t, at=O + V(-.24, -.26, .9 + z), turn=.05, size=.86, squash=.92 + .06 * math.sin(u * 14) * math.exp(-u * 2), look=(0, .02) if u < 1.3 else (.5, .25), lids=1., smile=1, mouth=vo, awn=.3 * vo, swing=2, hands=(None, dict(at=(.72, -.25, .9 + .08 * math.sin(t * 15)), way=(.25 * math.sin(t * 15), -.1, 1), up=(0, 1, 0), long=.7))); ST.set(Matrix.Translation(S.roof()), .14 * math.sin(t * 5), k=.36)
        # visitors
        for i, (q, k_, (x, y, tn)) in enumerate(zip(sheep, shk, ((-1.55, -4.6, 2.75), (-.45, -5.0, math.pi + .1), (1.75, -4.7, -2.5), (.85, -4.9, .5)))): hide(k_, not sc == 'museum'); q.pose(t, B + V(x, y + .12 * math.sin(t + i), .0), tn, (0, .25) if i < 3 else (0, 0), up=1.5 if i < 3 else 0); q.e.scale = (.78,) * 3
        wb = stone; wc = O + V(-.12, .1, 1.75); web.set(wc, [O + V(-.35, -.1, 2.12), O + V(.18, .35, 2.35), O + V(.25, .35, 1.75), O + V(.1, .1, 1.35), O + V(-.2, -.1, 1.45), O + V(-.42, -.1, 1.8)], 1); hide(web.t + web.g, not (wb and sc != 'end'))
        u = t - P['boom'] if sc == 'burst' else -1; rub.set(u); v = t - P['stone'] if en else u; dust.set(v, O + FA + V(-.1, -.4, 1.0), (0, 0, .3), .3, 1.4); beam.hide_render = sc != 'burst' or t < P['boom'] + .06
        # light
        glow_l.hide_render = sc in ('inside', 'sock', 'popup', 'end') or (sc == 'ding' and t < P['bell'] + .16); n = V(math.sin(MT), -math.cos(MT), 0); glow_l.location = scr + n * .42; aimat(glow_l, O + FA + V(0, 0, 1.7)); glow_l.data.energy = 26 if sc not in ('burst', 'eyes') else 60
        if home: sky(hexc('#ef8fa6'), hexc('#ef8fa6'), 1, hexc('#ffe6ea'), .42)
        elif sc == 'inside': sky(hexc('#0a1238'), hexc('#0a1238'), 1, hexc('#6f8fff'), .3)
        else: sky(hexc('#4a2430'), hexc('#4a2430'), 1, hexc('#ffeedd'), .38)
        cam.set(t)
    def step_(p):
        o = []
        for k in (0, .5): q = (p + k) % 1; o.append((.1 * (1 - 4 * q), 0, 0) if q < .5 else (.1 * (-1 + 4 * (q - .5)), .07 * math.sin(math.pi * (q - .5) * 2), .4 * math.sin(2 * math.pi * (q - .5) * 2)))
        return o, .015 * abs(math.sin(p * 2 * math.pi)), 0
    def kid(k, M, t, h, i):  # a whole frog, made small: posed at the origin, then everything is hung on one frame
        if not hasattr(k, 'root'): k.root = empty('kid'); [setattr(o, 'parent', k.root) for o in [k.body, k.head, *k.paws, *k.feet, *k.arms, *k.legs]]
        k.root.matrix_world = Matrix(); bpy.context.view_layer.update(); k.pose(t, look=(0, 0), lids=1., smile=1, mouth=.5 + .3 * math.sin(t * 11 + i), hands=(dict(at=(-.85, -.2, 1.0 + .5 * h), way=(-.6, 0, 1)), dict(at=(.85, -.2, 1.0 + .5 * h), way=(.6, 0, 1))), feet=((.1, .15 * h, .4 * h),) * 2); k.root.matrix_world = M
    return s, pose
def _s(u): u = cl(u); return u * u * (3 - 2 * u)
