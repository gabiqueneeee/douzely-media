"""The school as a doll's house: same rooms, same colours as in the app. House box: x -7..7, y 0..4.8 (front = 0), floors at z .32, 5.14 and 9.96"""
HW, HD, T_, F0, F1, F2 = 7.0, 4.8, .32, .32, 5.14, 9.96
def arc_(w, h, n=16): return [(w / 2, 0), (w / 2, h - w / 2)] + [(w / 2 * math.cos(pi * i / n), h - w / 2 + w / 2 * math.sin(pi * i / n)) for i in range(1, n)] + [(-w / 2, h - w / 2), (-w / 2, 0)]
def _door(g, x, y, z, w=2.1, h=3.6, s=1):
    """arched green front door with a round window"""
    o = grp(x, y, z, g, (pi / 2, 0, 0)); poly(arc_(w + .5, h + .25), .16, 'trim', 0, 0, 0, o, bev=.03); poly(arc_(w, h), .14, 'leafd', 0, 0, .08, o, bev=.03); cyl(.5, .06, 0, h - 1.15, .2, 'glassp', o, bev=0); torus(.52, .07, 0, h - 1.15, .24, 'trim', o, k=8, seg=32); box(.07, 1.0, .05, 0, h - 1.15, .24, 'trim', 0, o); box(1.0, .07, .05, 0, h - 1.15, .24, 'trim', 0, o); box(w * .62, .2, .06, 0, .62, .22, 'sun', .02, o); ball(.13, w * .34, 1.35, .3, 'sun', o, seg=14)
def _win(g, x, z, w=1.7, h=2.2, y=0, fl=True, back_=False):
    o = grp(x, y, z, g, (pi / 2, 0, 0)); box(w + .34, h + .34, .14, 0, 0, 0, 'trim', .04, o); box(w, h, .1, 0, 0, .06, 'glassp', 0, o); box(.12, h, .14, 0, 0, .06, 'trim', .02, o); box(w, .12, .14, 0, .1, .06, 'trim', .02, o)
    if fl:
        box(w + .5, .5, .5, 0, -h / 2 - .32, .0, 'tom', .05, o).location = (0, -h / 2 - .3, .0); q = random.Random(int(x * 10 + z * 7))
        for i in range(7): a = -w / 2 + .05 + i * w / 6; ball(.16, a, -h / 2 + q.uniform(.0, .18), .34, ('sun', 'pure', 'orange')[i % 3], o, seg=12); ball(.17, a + .1, -h / 2 - .06, .3, 'leaf', o, (1.2, .7, .8), 10)
def shell(g):
    """what does not move"""
    for x in (-HW + T_ / 2, 0, HW - T_ / 2): box(T_, HD, F2 - .1, x, HD / 2, 0, 'beech_v', .02, g)
    for z, w in ((0, 14.6), (F1 - T_, 14), (F2 - T_, 15.4)): box(w, HD + .1, T_, 0, HD / 2, z, 'beech', .03, g)
    for x0, z0, m, h in ((-HW, F0, 'w_sun', 4.5), (0, F0, 'w_tom', 4.5), (-HW, F1, 'w_sky', 4.5), (0, F1, 'w_leaf', 4.5)):
        a, b = x0 + T_ * .9, x0 + HW - T_ * .45; box(b - a, .1, h, (a + b) / 2, HD - .1, z0, m, 0, g); [box(.03, HD - .1, h, x, HD / 2, z0, m, 0, g) for x in (a + .03 + (T_ * .1 if x0 < 0 else -.1), b - .03 - (.15 if x0 >= 0 else 0))]; box(b - a, .08, .24, (a + b) / 2, HD - .18, z0, 'trim', .02, g); box(b - a - .1, HD - .2, .04, (a + b) / 2, HD / 2, z0, 'floorb', 0, g)
    A = [(-6.3, F2), (6.3, F2), (3.0, 13.6), (-3.0, 13.6)]; o = grp(0, 0, 0, g, (pi / 2, 0, 0)); poly(A, .1, 'w_att', 0, 0, -HD, o, bev=0); box(12.6, HD - .1, .04, 0, HD / 2, F2, 'floorb', 0, g)
    mesh([(-6.35, 0, F2), (-3.0, 0, 13.62), (-3.0, HD, 13.62), (-6.35, HD, F2)], [(0, 1, 2, 3)], 'w_att', g); mesh([(6.35, 0, F2), (3.0, 0, 13.62), (3.0, HD, 13.62), (6.35, HD, F2)], [(3, 2, 1, 0)], 'w_att', g); mesh([(-3, 0, 13.6), (3, 0, 13.6), (3, HD, 13.6), (-3, HD, 13.6)], [(3, 2, 1, 0)], 'w_att', g)
    for s in (-1, 1): Q = [(s * 8.5, 9.62), (s * 3.6, 14.75), (s * 3.05, 13.55), (s * 6.45, 9.96), (s * 6.9, 9.62)]; poly(Q if s > 0 else Q[::-1], HD + .9, 'tom', 0, HD + .35, 0, g, (pi / 2, 0, 0), .06)
    poly([(3.62, 14.75), (-3.62, 14.75), (-3.1, 13.55), (3.1, 13.55)], HD + .9, 'tom', 0, HD + .35, 0, g, (pi / 2, 0, 0), .06)
    for i in range(1, 5):   # rows of tiles
        for s in (-1, 1): t = i / 5; x, z = 8.5 - 4.9 * t, 9.62 + 5.13 * t; o = box(.5, HD + 1.0, .16, s * (x + .02), HD / 2 - .1, z - .1, 'tomd', .04, g, (0, s * .81, 0))
    box(1.5, 1.5, 3.4, 5.2, 3.0, 12.0, 'frame', .05, g); box(1.8, 1.8, .4, 5.2, 3.0, 15.4, 'ink', .06, g)
def sign_(g, w=8.6):
    for x in (-2.6, 2.6): box(.2, .2, 1.4, x, .3, 14.6, 'ink', .03, g)
    o = grp(0, .1, 16.15, g, (pi / 2, 0, 0)); rrect(w + .3, w * .2 + .3, .2, .16, 'ink', 0, 0, -.1, o, bev=.03); pic(w, w * .2, tex('sign', rough=.6), 0, 0, .075, o)
def front(g, s):
    """one half of the front; s = -1 left (hinge at x = -7), 1 right. Local x: 0 = hinge, towards the middle = -s"""
    q = grp(-s * -HW * -1, 0, 0, g) if False else grp(-s * HW, 0, 0, g)
    P = [(s * .02, .02), (s * HW, .02), (s * HW, F2 - .3), (s * 6.2, F2 - .02), (s * 2.95, 13.5), (s * .02, 13.5)]; poly(P if s > 0 else P[::-1], .16, 'clapy', 0, .0, 0, q, (pi / 2, 0, 0), .02); poly(P if s > 0 else P[::-1], .06, 'w_sun', 0, .07, 0, q, (pi / 2, 0, 0), 0); x0, x1 = (.02, HW) if s > 0 else (-HW, -.02); clap(x0, x1, -.17, .05, F2 - .35, 'clapy', .62, q)
    for z in (.02, F1 - .3, F2 - .42): box(HW, .16, .3, s * HW / 2, -.27, z, 'trim', .03, q)
    for x in (s * .16, s * (HW - .16)): box(.32, .16, F2 - .28, x, -.31, .01, 'trim', .03, q)
    for x in (2.1, 5.1):   # the inside of the panel: papered, with the same windows
        for z in (2.7, 7.5):
            if s < 0 or z > 3 or x > 5: o = grp(s * x, .1, z, q, (pi / 2, 0, pi)); box(2.0, 2.5, .1, 0, 0, 0, 'trim', .03, o); box(1.7, 2.2, .08, 0, 0, .05, 'glassp', 0, o); box(.12, 2.2, .1, 0, 0, .06, 'trim', 0, o); box(1.7, .12, .1, 0, .1, .06, 'trim', 0, o); box(2.4, .3, .18, 0, -1.4, 0, 'trim', .03, o)
    for z, m in ((.02, 'w_sun' if s < 0 else 'w_tom'), (F1, 'w_sky' if s < 0 else 'w_leaf')): box(HW - .1, .03, 4.6, s * HW / 2, .09, z, m, 0, q); box(HW - .1, .06, .24, s * HW / 2, .1, z, 'trim', .02, q)
    if s > 0: _dback = grp(3.0, .1, .1, q, (pi / 2, 0, pi)); poly(arc_(2.6, 3.85), .08, 'trim', 0, 0, 0, _dback, bev=.02); poly(arc_(2.1, 3.6), .08, 'leafd', 0, 0, .05, _dback, bev=.02); cyl(.5, .04, 0, 2.45, .13, 'glassp', _dback, bev=0)
    if s < 0: _win(q, -2.1, 2.7, y=-.2); _win(q, -5.1, 2.7, y=-.2)
    else: _door(q, 3.0, -.2, .1); _win(q, 5.6, 2.9, 1.2, 2.0, y=-.2); box(3.0, .9, .22, 3.0, -.55, 0, 'beech', .04, q)
    for x in (2.1, 5.1): _win(q, s * x, 7.5, y=-.2)
    o = grp(s * 1.55, -.17, 11.9, q, (pi / 2, 0, 0)); cyl(.86, .14, 0, 0, 0, 'trim', o); cyl(.68, .1, 0, 0, .07, 'glassp', o, bev=0); box(.12, 1.4, .1, 0, 0, .1, 'trim', 0, o); box(1.4, .12, .1, 0, 0, .1, 'trim', 0, o)
def lampset(x, y, z, m, power, col=(1, .8, .55), parent=None, cord=.7):
    """hanging lamp; returns a switch: call it with 0..1"""
    g = grp(x, y, z, parent); cyl(.03, cord, 0, 0, -cord, 'ink', g, bev=0, seg=10); lathe([(.62, -.45), (.6, -.3), (.42, -.06), (.1, .02), (0, .02)], 0, 0, -cord, m, g, 28); lathe([(.58, -.43), (.4, -.1), (0, -.03)], 0, 0, -cord, 'trim', g, 28); n = f'b{x:.1f}{z:.1f}'; b = mat(n, '#ffdf9e', .4, emit=.01); ball(.2, 0, 0, -cord - .34, n, g, seg=16); d = bpy.data.lights.new('p', 'POINT'); d.color = col; d.energy = 0; d.shadow_soft_size = .3; link(bpy.data.objects.new('p', d), g, (0, -.3, -cord - .75)); e = b.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
    def sw(v): d.energy = power * v; e.default_value = .02 + 14 * v
    return sw
