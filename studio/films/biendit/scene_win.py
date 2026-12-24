exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#e6dcff', strength=.5, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/biendit/common.py').read())
WY = 9.0; mat('kwall', '#e3daf6', .9); mat('kdado', '#8e7cd0', .5, coat=.1); mat('frame', '#fdfcff', .4, coat=.2); mat('tabl', '#fbf6ee', .3, coat=.3); mat('floork', '#7a6cae', .8)
# ---- the kitchen wall with a tall window, wide open
X0, X1, Z0, Z1 = -15.5, 3.2, 1.6, 21
for a, b, c, d in ((-40, X0, -12, 34), (X1, 40, -12, 34), (X0, X1, -12, Z0), (X0, X1, Z1, 34)): box(b - a, .7, d - c, (a + b) / 2, WY + .35, c, 'kwall', 0)
box(X1 - X0 + 1.4, 2.2, .35, (X0 + X1) / 2, WY + .1, Z0 - .35, 'frame', .08); [box(.8, 1.1, Z1 - Z0 + .4, x, WY + .2, Z0 - .2, 'frame', .08) for x in (X0 - .2, X1 + .2)]
def casement(g, w=6.0, h=18.6):
    [box(.5, .35, h, x, 0, 0, 'frame', .06, g) for x in (.25, w - .25)]; [box(w, .35, .5, w / 2, 0, z, 'frame', .06, g) for z in (0, h - .5)]; [box(w, .25, .22, w / 2, 0, z, 'frame', .04, g) for z in (h * .33, h * .66)]; box(w - .6, .04, h - .6, w / 2, .02, .3, 'pane', 0, g); box(.14, .5, 1.1, w - .25, -.3, h * .4, 'brass2', .04, g)
mat('pane', '#e8eefc', .05, coat=.8, alpha=.22); proto('case', casement); put('case', X1 - .1, WY - .35, Z0 + .1, -.95)
# balcony rail, geraniums, roofs, morning sky
RY = 11.4; rods([[(X0 - 3, RY, z), (X1 + 3, RY, z)] for z in (3.55, 1.0)], .11, 'iron', 8); V = []
for i in range(12):
    x = X0 - .4 + i * 1.75; V.append([(x, RY, .9), (x, RY, 3.55)]); a = np.linspace(0, 2 * pi * 1.15, 26); [V.append(np.stack([x + .875 + s * (.40 - .30 * a / 7.3) * np.cos(a + (0 if s > 0 else 0)), 0 * a + RY, 2.28 + s * .02 + (.40 - .30 * a / 7.3) * np.sin(a) * s + s * .42], 1)) for s in (-1, 1)]
rods(V, .06, 'iron', 6)
sky(((0, '#ffb878'), (.16, '#ffc9a0'), (.34, '#f7c6d6'), (.6, '#cabff8'), (1, '#a99df2')), y=140, top=58, power=1.0)
for i in range(6): proto(f'im{i}', _immeuble, (9, 11, 8, 10, 12, 8.5)[i], 9 + (i * 7 % 4) * .6, i + 2, (4, 5, 3, 4, 5, 4)[i])
q = random.Random(8)
for y, dz, s, off in ((74, -15.4, 1.25, 3), (55, -14.0, 1.0, -2), (38, -13.5, .86, 1)):
    x = -52 + off
    while x < 34: i = q.randrange(6); w = (9, 11, 8, 10, 12, 8.5)[i] * s; put(f'im{i}', x + w / 2, y + q.uniform(-1.5, 1.5), dz + q.uniform(-1.1, .9), q.uniform(-.05, .05), s); x += w + .1
box(300, 200, .1, 0, 100, -17, 'floork', 0)
# ---- table
boards(-34, 34, -9.5, 6.4, 0, 'desk', 7, .6)
# ---- the parcel has come: open carton with crumpled paper
def parcel(g, w=6.4, d=5.0, h=4.6):
    t = .16; [box(w, t, h, 0, s * (d / 2 - t / 2), 0, 'kraft', .03, g) for s in (-1, 1)]; [box(t, d, h, s * (w / 2 - t / 2), 0, 0, 'kraft', .03, g) for s in (-1, 1)]; box(w, d, .15, 0, 0, 0, 'kraft', 0, g); pic(2.6, 1.82, tex('colis', rough=.7), -1.2, -d / 2 - .01, 2.6, g, UP); pic(.9, h, 'kraft2', 2.1, -d / 2 - .008, h / 2, g, UP)
    for s in (-1, 1): o = grp(s * w / 2, 0, h, g, (0, s * 1.05, 0)); box(w * .46, d, t, s * w * .23, 0, -t / 2, 'kraft', .03, o); 
    o = grp(0, -d / 2, h, g, (.75, 0, 0)); box(w, d * .46, t, 0, -d * .23, -t / 2, 'kraft', .03, o); o = grp(0, d / 2, h, g, (1.2, 0, 0)); box(w, d * .46, t, 0, d * .23, -t / 2, 'kraft2', .03, o)
    r = random.Random(4); P = [r.uniform(0, 6.3) for _ in range(6)]; surf([[((i / 40 - .5) * (w - .5), (j / 26 - .5) * (d - .5), h - .75 + .45 * abs(math.sin(i * .45 + P[0] + 1.3 * math.sin(j * .4))) + .4 * abs(math.sin(j * .55 + P[1] + math.sin(i * .3)))) for j in range(27)] for i in range(41)], 'lil3', g, .01)
proto('parcel', parcel); put('parcel', 14.6, 3.2, 0, .22, 1.0)
# ---- the product: box, lantern, price
GL = lampmat(.2); proto('pbox', _pbox); BX = grp(7.1, 1.6, 0, None, (0, 0, -.06)); BX.scale = [.98] * 3; put('pbox', 0, 0, 0, 0, 1, BX); LG = labgrp(BX); OLDG = grp(0, 0, 0, LG); NEWG = grp(0, 0, 0, LG); OLD = Peel('label_marked', OLDG); NEW = Peel('label_good', NEWG, z=.03)
RG = ringline(LG, 838, 1150, 218, 88, 5, .05, .075); W18, V18 = redword(LG, 'r_18', 690, 1078, 150, .075); W20, V20 = redword(LG, 'r_20', 832, 1098, 118, .075); WTB, VTB = redword(LG, 'r_tb', 120, 1108, 100, .075)
proto('lant', _lantern); LT = grp(-.6, 1.4, 0, None, (0, 0, .1)); LT.scale = [1.36] * 3; put('lant', 0, 0, 0, 0, 1, LT); proto('tag', _tag, 2.0); TG = grp(-.98, -1.62, 3.62, LT); put('tag', 0, 0, 0, 0, .80, TG); rods([dense([(-1.02, 0, 4.72), (-1.04, -.5, 4.3), (-1.0, -1.25, 3.80), (-.98, -1.62, 3.60)], .08)], .03, 'string', 6, parent=LT)
LG_ = light('AREA', (-.6, -3.2, 4.5), (-.6, 6, 1), 0, 2.4, '#ffbe62')
# ---- breakfast
proto('plate', _plate); proto('plateb', _plate, 3.3); put('plateb', -6.6, -3.2, 0, 0, 1); proto('cro', _croissant); proto('cro2', _croissant, 1.25, .6)
put('cro', -7.9, -3.0, .2, (.28, 0, -.35), .95); put('cro2', -5.3, -3.2, .2, (.30, 0, .45), .98); put('cro', -6.5, -2.2, 1.15, (.55, .06, .1), .92)
proto('bowl', _bowl); put('bowl', -11.6, -.8, 0, 0, 1.15); proto('moka', _moka); put('moka', -10.6, 4.2, 0, .1, 1.0); proto('jam', _jam); put('jam', 1.6, -3.0, 0, .15, 1.0); proto('butter', _butter); put('butter', -1.6, -5.4, 0, .25, 1.05)
rrect(11.5, 3.2, .7, .32, 'oak', 9.0, -5.2, 0, None, (0, 0, .06), .08); proto('bag', _baguette, 10.0, .78); put('bag', 9.0, -5.1, .3, .09, 1.0); proto('oj', _glassj); put('oj', 13.2, -1.4, 0, 0, 1.25); proto('apple', _apple)
# ---- cat on the window sill, looking out over the roofs
proto('cat', _cat); proto('ger', _geranium, 2); proto('ger2', _geranium, 5, 'clay3', ('petal2', 'petal')); CT = grp(-3.9, WY - .15, Z0, None, (0, 0, 2.75)); put('cat', 0, 0, 0, 0, .98, CT); put('ger', -9.4, WY - .1, Z0, 0, 1.0); put('ger2', -12.3, WY - .1, Z0, 1, .92)
TL = [ball(.2 - .006 * i, 0, 0, 0, 'furc' if i < 13 else 'furw', None, seg=12) for i in range(16)]
# ---- on the wall at the right: a shelf with bowls and a jug
SH = grp(12.4, WY - 1.2, 13.2); box(11, 2.4, .35, 0, 0, 0, 'oak', .06, SH); [box(.3, 1.8, 1.0, x, .2, -1.0, 'oak', .06, SH) for x in (-4, 4)]; proto('bowl2', _bowl, 'yel'); put('bowl', -3.4, 0, .35, 0, .85, SH); put('bowl2', .1, 0, .35, 0, .85, SH); put('bowl', 3.5, 0, .35, 0, .72, SH)
light('SUN', (-13, -7, 11), (0, 0, 0), 4.2, .05, '#ffd9ae'); light('AREA', (17, -13, 12), (4, 2, 4), 1300, 9, '#e6deff'); light('AREA', (-4, -16, 15), (2, 3, 5), 750, 8, '#fff1df')
T_OFF, T_ON, T_LIT, T_MARK = 12, 44, 80, 75
def pose(f):
    # the machine's label comes off
    t = smooth((f - T_OFF) / 30); hide(OLDG, f > 46); OLD.set(1.02 * t, (.66, .75), 1.4, 1.8, True, 2.3); u = cl((f - T_OFF - 24) / 20); OLDG.location = (17 * u ** 1.7, 2.5 * u, 5.5 * out(u, 2)); OLDG.rotation_euler = (.2 * u, .5 * u, -.6 * u)   # the breeze from the window takes it
    # the native's label is laid on from the top
    a = f - T_ON; hide(NEWG, a < 0); s = out(a / 14, 3); NEWG.location = (7.5 * (1 - s), 5.0 * (1 - s), 5.5 * (1 - s) ** 1.5); NEWG.rotation_euler = (0, 0, -.35 * (1 - s)); NEW.set(smooth((a - 9) / 20), (.25, -1), 3.0, .75, False)
    # mark
    u = cl((f - T_MARK) / 9); RG.hide_render = u <= 0; RG.data.bevel_factor_end = max(.001, u)
    for o, v, t0, n in ((W18, V18, T_MARK + 9, 5), (W20, V20, T_MARK + 14, 5), (WTB, VTB, T_MARK + 20, 9)): u = cl((f - t0) / n); o.hide_render = u <= 0; v.default_value = u if u < 1 else 1.1
    # the lamp goes on
    g = cl((f - T_LIT) / 2) * (1 - .35 * math.exp(-max(0, f - T_LIT) / 5) * abs(math.sin((f - T_LIT) * 1.3))); GL.default_value = .2 + 5.2 * g; LG_.data.energy = 420 * g
    TG.rotation_euler = (.05, .26 * math.sin(f * .16) * math.exp(-f / 150), .1)
    CT.rotation_euler.z = 2.75 + .05 * math.sin(f * .05)
    for i, b in enumerate(TL): q_ = i / 15; sw = math.sin(f * .085 - q_ * 1.7); b.location = (-3.45 + .95 * q_ + .75 * sw * q_ ** 1.6 + .1, WY - 1.15 - .25 * math.sin(q_ * 3), Z0 + .35 - 2.2 * q_ + 1.0 * max(0, q_ - .62) ** 1.2 * 1.4 + .2 * sw * q_)
    k = smooth(f / 118); view(-97 + 8 * k, 7.6 - 1.2 * k, 36.5 - 4.0 * k, (.3 + .4 * k, 0, 6.0), 0, 0, 43)
S.cycles.adaptive_threshold = .12; light_cheaply(); run('win', 126, pose)
