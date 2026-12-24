exec(open('kit.py').read()); random.seed(8)
# late evening, one lamp, too much paper. units: 1 = 10 cm
M['wall'] = mat('wall', '#6b2a45', .85); M['desk'] = mat('desk', '#a87449', .4); M['paper'] = mat('paper', '#fffaf4', .8); M['night'] = mat('night', '#1b1030', .9)
M['lit'] = mat('lit', '#ffcf86', .5, emit=2.2); M['lit2'] = mat('lit2', '#ff9d7a', .5, emit=1.3); M['tower'] = mat('tower', '#3a2348', .9); M['tower2'] = mat('tower2', '#4d2c55', .9)
box(60, 34, .8, 0, 0, -.8, 'desk', .1); box(80, .6, 50, 0, 15, -10, 'wall', 0)
# window with a night city
wx = 7.5; box(15, .3, 12, wx, 14.75, 5.5, 'night', 0)
for i in range(15):
    h = random.uniform(3, 9.5); x = wx - 7 + i * .98; box(.9, .2, h, x, 14.55, 5.6, random.choice(['tower', 'tower2']), 0)
    for k in range(int(h / .55)):
        for j in range(3):
            if random.random() < .42: box(.15, .1, .24, x - .27 + j * .27, 14.42, 5.85 + k * .55, random.choice(['lit', 'lit', 'lit2']), 0)
for x in (wx - 7.6, wx, wx + 7.6): box(.35, .6, 12.4, x, 14.4, 5.3, 'blush', .06)
for z in (5.3, 17.4): box(15.6, .7, .35, wx, 14.4, z, 'blush', .06)
# clock
ck = grp(-6.5, 14.5, 13.2); cyl(2.1, .3, 0, .1, 0, 'plum', ck, rot=(math.pi / 2, 0, 0), bev=.08); cyl(1.85, .34, 0, .1, 0, 'linen', ck, rot=(math.pi / 2, 0, 0))
for i in range(12): a = i * math.pi / 6; cyl(.09, .1, 1.55 * math.sin(a), -.22, 1.55 * math.cos(a), 'plum', ck, rot=(math.pi / 2, 0, 0))
hh = grp(0, -.35, 0); hh.parent = ck; box(.17, .06, .95, 0, 0, 0, 'plum', .02, hh); mh = grp(0, -.42, 0); mh.parent = ck; box(.11, .06, 1.45, 0, 0, 0, 'wine', .02, mh); cyl(.16, .15, 0, -.35, 0, 'yellow', ck, rot=(math.pi / 2, 0, 0))
# laptop
lp = grp(0, 1.5, 0); box(9.6, 6.4, .32, 0, 0, 0, 'steel', .14, lp); box(8.4, 2.9, .03, 0, .9, .32, 'dark', .02, lp); box(2.8, 1.6, .02, 0, -1.9, .32, 'white', .02, lp)
sc = grp(0, 3.15, .3); sc.parent = lp; sc.rotation_euler.x = -.3; box(9.6, .25, 6.3, 0, 0, 0, 'steel', .12, sc); pic(9.0, 5.62, picmat('tex_sheet.png', .8, screen=True), 0, -.14, 3.2, sc, (math.pi / 2, 0, 0))
for r in range(4):
    for k in range(12): box(.56, .5, .07, -3.6 + k * .655, 1.95 - r * .66, .35, 'white', .04, lp)
# lamp
lg = grp(9.6, 5.2, 0); cyl(1.5, .3, 0, 0, 0, 'yellow', lg, 1.4, bev=.08); cyl(.13, 6.6, 0, 0, .3, 'brass', lg, rot=(0, -.18, 0)); cyl(.13, 5.2, -1.2, 0, 6.7, 'brass', lg, rot=(0, -1.15, 0)); ball(.28, -1.2, 0, 6.75, 'brass', lg)
hd = grp(-6.0, 0, 8.6); hd.parent = lg; hd.rotation_euler.y = .35; cyl(1.75, 1.9, 0, 0, -1.4, 'yellow', hd, .55, bev=.05); ball(.6, 0, 0, -1.05, 'bulb', hd)
M['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = lin('#ffd08a'); M['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 16
d = bpy.data.lights.new('s', 'SPOT'); d.energy = 5200; d.color = (1, .74, .45); d.spot_size = 2.25; d.spot_blend = .8; d.shadow_soft_size = .9; so = bpy.data.objects.new('s', d); S.collection.objects.link(so); so.location = (3.4, 5.1, 7.0); so.rotation_euler = (0, -.16, 0)
# mug, calculator, swatches, tiles, tape, pencils
g = grp(-7.6, 3.6); cyl(.95, 1.9, 0, 0, 0, 'rose', g, bev=.08); cyl(.8, .02, 0, 0, 1.895, 'dark', g)
hc = bpy.data.curves.new('handle', 'CURVE'); hc.dimensions = '3D'; hc.bevel_depth = .15; hc.bevel_resolution = 6; hc.use_fill_caps = True; sp_ = hc.splines.new('POLY'); hp = [(-.86 - .66 * math.sin(math.pi * k / 24) ** .8, 0, .95 - .56 * math.cos(math.pi * k / 24)) for k in range(25)]; sp_.points.add(24); [setattr(sp_.points[k], 'co', (*hp[k], 1)) for k in range(25)]; sp_.use_smooth = True; hc.materials.append(M['rose']); ho = bpy.data.objects.new('handle', hc); S.collection.objects.link(ho); ho.parent = g
g = grp(7.2, -3.4, .5); g.rotation_euler.z = -.25; box(2.5, 3.7, .35, 0, 0, 0, 'plum', .15, g); box(2.0, .8, .06, 0, 1.2, .35, 'green2', .03, g)
for r in range(4):
    for k in range(4): box(.42, .42, .13, -.75 + k * .5, .4 - r * .56, .35, 'yellow' if k == 3 else 'blush', .05, g)
for i, m in enumerate(('blush', 't2', 'rose', 't3', 'wine', 'plum')): g = grp(-9.8, -2.6, .06 * i); g.rotation_euler.z = .75 - i * .2; box(1.35, 4.4, .05, 0, 2.0, 0, m, .02, g); box(1.1, .5, .01, 0, .3, .05, 'linen', 0, g)
for i, (x, y, m) in enumerate(((10.7, -.6, 't1'), (11.6, .7, 't2'), (10.3, 1.0, 'w1'))): box(1.9, 1.9, .25, x, y, .0 + i * .02, m, .05, rot=.3 * i)
g = grp(-6.9, -4.6, .5); g.rotation_euler.z = .4; cyl(.95, .75, 0, 0, 0, 'yellow', g, bev=.1); cyl(.45, .8, 0, 0, 0, 'plum', g); box(3.4, .45, .03, 2.2, -.7, .05, 'yellow', 0, g)
for i in range(3): cyl(.13, 4.2, 5.6 + i * .5, -5.6 - i * .35, .14, ('wine', 'yellow', 'oak')[i], rot=(0, math.pi / 2, .3 + i * .25), seg=8)
# phone buzzing with messages
ph = grp(-4.0, -4.6, .62); ph.rotation_euler.z = -.2; box(2.1, 4.2, .22, 0, 0, 0, 'dark', .1, ph); M['scr'] = mat('scr', '#fbe9e2', .3, emit=.8); box(1.9, 3.9, .02, 0, 0, .22, 'scr', .0, ph)
for i in range(5): box(1.15, .42, .03, -.25 if i % 2 else .25, 1.35 - i * .62, .24, 'yellow' if i % 2 else 'rose', .08, ph)
# papers fall in, sticky notes pop on the wall and the laptop
pm = [picmat(f'tex_p{i}.png', 0, .85) for i in range(5)]; PA = []
spots = [(-6.8, -1.0), (3.6, -4.4), (-.6, -4.9), (6.6, .2), (-8.6, .6), (1.4, -5.3), (4.6, -2.4), (-2.2, -2.6), (9.3, -4.6), (-7.4, -2.8), (2.2, -3.0), (-9.4, -4.8), (7.8, 1.8), (.2, -3.4), (5.4, -5.4), (-5.2, 2.2)]
for i, (x, y) in enumerate(spots): o = pic(3.0, 4.25, pm[i % 5], x, y, 0); PA.append((4 + i * 6.2, o, .03 + .05 * i, random.uniform(-.7, .7), random.uniform(-2.5, 2.5)))
NO = []
for i in range(11):
    x, z = [(-13, 5), (-10.8, 6), (-8.6, 4.8), (-6.4, 5.8), (-11.8, 2.8), (-9.6, 3), (-7.4, 2.5), (-14.9, 3.2), (-4.4, 7.3), (-15.2, 5.7), (-2, 7.6)][i]
    g = grp(x, 14.62, z); g.rotation_euler.y = random.uniform(-.14, .14); box(1.75, .06, 1.75, 0, 0, -.9, random.choice(['yellow', 'blush', 'rose']), .02, g); [box(random.uniform(.7, 1.25), .03, .1, -.05, -.05, .45 - k * .32, 'plum', 0, g) for k in range(3)]; NO.append((68 + i * 4.6, g))
bg.inputs[0].default_value = lin('#7d5aa0'); bg.inputs[1].default_value = .5
light('AREA', (10, 9, 14), (0, -2, 0), 700, 7, (.62, .6, 1)); light('AREA', (-15, -14, 12), (-4, 10, 6), 2600, 9, (1, .62, .6))
cam.data.lens = 40
def setf(f):
    for t0, o, z, r, dx in PA:
        t = (f - t0) / 15; hide(o, t <= 0); k = out(t); o.location.z = z + (1 - k) ** 1.3 * 7; o.rotation_euler = ((1 - k) * .9, (1 - k) * -.7, r + (1 - k) * 1.6)
    for t0, g in NO: t = (f - t0) / 9; hide(g, t <= 0); g.scale = [max(.01, back(t))] * 3
    p = f / 135; h = 6 + 5.6 * smooth(p); hh.rotation_euler.y = h / 12 * 2 * math.pi; mh.rotation_euler.y = (h % 1) * 2 * math.pi
    ph.rotation_euler.z = -.2 + (.035 * math.sin(f * 2.2) if (f // 14) % 2 == 0 else 0)
    k = smooth(p); view(-97 + 9 * k, 19 + 3 * k, 38 - 7 * k, (0, 3, 4.6 - .8 * k), 0, 0)
run('desk', 140, setf)
