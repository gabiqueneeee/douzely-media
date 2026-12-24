exec(open('/home/claude/biz/films/tricard/helpers.py').read())
CB = HERE + '/fonts/Cormorant-Bold.ttf'
mat('slate', '#50687f', .9, spec=.1); mat('slate2', '#3f5468', .7); mat('slate3', '#2f4152', .6); mat('cardw', '#fdfcf9', .55); mat('edge', '#e4dfd6', .7); mat('red', '#c5301f', .38, coat=.4); mat('red2', '#e04a34', .5); mat('walnut', '#7a4a2c', .45, coat=.2); mat('walnut2', '#5e3820', .5); mat('stone', '#d9cdb8', .35, coat=.3); mat('gold', '#c99a3a', .25, 1); mat('tea', '#8d4a1c', .2); mat('porc', '#f4f1ea', .25, coat=.5); mat('leafa', '#3f7a52', .6); mat('leafb', '#5a9a62', .6)
PM = {}
def face(n):
    if n not in PM: PM[n] = picmat(f'tex/{n}.png', rough=.62, spec=.15)
    return PM[n]
def card(front, back=None, w=9, parent=None):
    """thick letterpress card, upright, centred on its own middle; front towards the camera, back = picture or None (empty)"""
    g = grp(0, 0, 0, parent); h = w * .6; t = w * .022; rrect(w, h, w * .012, t, 'cardw', 0, t / 2, 0, g, (pi / 2, 0, 0), bev=t * .3, n=4)
    g['w'] = w; F = pic(w * .985, h * .985, face(front), 0, -t / 2 - .012, 0, g, (pi / 2, 0, 0)); B = pic(w * .985, h * .985, face(back), 0, t / 2 + .012, 0, g, (pi / 2, 0, pi)) if back else None
    return g, F, B
def stand(x, y, w=7, parent=None):
    g = grp(x, y, 0, parent); rrect(w * .78, 1.9, .3, .62, 'walnut', 0, 0, 0, g, bev=.09); box(w * .66, .34, .08, 0, 0, .6, 'walnut2', .02, g); return g
def seal(x, y, z=0, s=1, parent=None):
    """a stone seal with a vermilion foot"""
    g = grp(x, y, z, parent); g.scale = [s] * 3; box(1.7, 1.7, .32, 0, 0, 0, 'red', .06, g); box(1.7, 1.7, 2.7, 0, 0, .3, 'stone', .12, g); ball(.85, 0, 0, 3.4, 'stone', g, (1, 1, .82)); ball(.34, 0, 0, 4.15, 'stone', g); return g
def pot(x, y, s=1): 
    g = grp(x, y); g.scale = [s] * 3; lathe([(1.1, 0), (1.35, .1), (1.5, 2.0), (1.36, 2.02), (1.3, 1.7), (0, 1.7)], 0, 0, 0, 'red2', g); r = random.Random(4)
    for i in range(26):
        a = i * 2.4; h = 2.4 + r.random() * 3.0; o = ball(.75, math.cos(a) * (.5 + r.random()), math.sin(a) * (.5 + r.random()), h, 'leafa' if i % 2 else 'leafb', g, (.5, 1, .1), 16); o.rotation_euler = (r.uniform(-.9, .9), r.uniform(-.7, .7), a)
    return g
def teacup(x, y, s=1):
    g = grp(x, y); g.scale = [s] * 3; lathe([(0, .1), (1.5, .12), (1.75, .3), (1.7, .34), (1.4, .2), (0, .2)], 0, 0, 0, 'porc', g); lathe([(.5, .2), (.62, .3), (1.05, 1.1), (1.12, 1.75), (1.04, 1.76), (.95, 1.1), (.5, .42), (0, .4)], 0, 0, 0, 'porc', g); cyl(1.02, .02, 0, 0, 1.45, 'tea', g); torus(1.09, .04, 0, 0, 1.75, 'red', g, seg=40, k=8); return g
def inkpad(x, y, rot=.2): g = grp(x, y, 0, None, (0, 0, rot)); cyl(1.7, .55, 0, 0, 0, 'porc', g, bev=.08); cyl(1.35, .1, 0, 0, .5, 'red', g); return g
def studio_light(tgt=(0, 0, 4), k=1): light('SUN', (-14, -16, 20), tgt, 2.7 * k, .12, '#ffe9d2'); light('AREA', (22, -14, 14), tgt, 2300 * k, 10, '#cfe0ff'); light('AREA', (0, 14, 26), tgt, 1500 * k, 14, '#ffd9c9')
mat('desk', '#b5835a', .42, coat=.25); mat('desk2', '#a87850', .42, coat=.25); mat('wall', '#4f687f', .92, spec=.1); mat('trim', '#3a4f63', .6); mat('frame', '#f3efe7', .5); mat('tw1', '#8ea6bd', .8); mat('tw2', '#a3b7ca', .8); mat('tw3', '#7d97b1', .8); mat('hill', '#7fa08f', .95); mat('bookr', '#c5301f', .6); mat('bookc', '#efe6d6', .7); mat('bookd', '#2f4152', .6); mat('lampm', '#2f4152', .35, coat=.3); mat('sail', '#d2543c', .7); mat('hull', '#5e3820', .5)
def junk(x, y, z, s=1):
    g = grp(x, y, z); g.scale = [s] * 3; box(5, 1.2, .8, 0, 0, 0, 'hull', .2, g); [poly([(0, 0), (1.9, .1), (1.6, 3.6 - i), (.1, 4.2 - i)], .08, 'sail', -1.6 + 1.7 * i, 0, .9, g, (pi / 2, 0, 0)) for i in range(2)]; return g
def office(x0=-6, seed=4):
    """walnut desk, slate wall, a wide window on the harbour (from x0 to the right)"""
    random.seed(seed); Y = 15
    for i in range(11): box(100, 2.95, .8, 0, -13 + i * 3.0, -.8, 'desk' if i % 2 else 'desk2', .03)
    box(60, .6, 60, x0 - 30, Y, -10, 'wall', 0); box(100, .6, 14, x0 + 50, Y, -11, 'wall', 0); box(100, .6, 14, x0 + 50, Y, 23, 'wall', 0); box(104, 1.6, .7, x0 + 51.4, Y - .4, 2.7, 'frame', .08); box(.9, 1.0, 24, x0, Y - .2, 2.9, 'frame', .06)
    for k in range(1, 4): box(.55, .8, 22, x0 + 12.5 * k, Y - .1, 3, 'frame', .05)
    box(60, .3, .5, x0 - 31, Y - .4, 2.7, 'trim', .04)
    sky(((0, '#fff0dc'), (.25, '#d9ecf6'), (.55, '#a7d0ec'), (1, '#6fb0de')), y=120, top=58, power=1.05); skyline(74, x0 - 6, 84, (9, 21), ('tw1', 'tw2', 'tw3'), 'frame', .25, 7, -4); water('#86aec6', 130, 240, .10, .25)
    for x, w, h in ((x0 + 8, 34, 12), (x0 + 44, 44, 16), (x0 + 74, 30, 11)): ball(1, x, 96, -3, 'hill', None, (w, 8, h), 32)
    junk(x0 + 21, 40, -1.6, 1.25); junk(x0 + 52, 52, -1.6, 1.0)
def books(x, y, rot=0): g = grp(x, y, 0, None, (0, 0, rot)); [box(5.4 - .5 * i, 3.6 - .2 * i, .7, .1 * i, 0, .72 * i, m, .06, g, 0) for i, m in enumerate(('bookd', 'bookr', 'bookc'))]; return g
def office_light(): light('SUN', (16, 26, 24), (0, 0, 2), 2.4, .10, '#fff0d8'); light('SUN', (-16, -18, 20), (0, 0, 4), 1.9, .2, '#ffeedd'); light('AREA', (4, -20, 16), (0, 0, 4), 3600, 14, '#eaf1ff')
