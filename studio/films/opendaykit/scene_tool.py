exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcecfa', strength=.5, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/opendaykit/common.py').read())
# ---- the front of the school, in the morning. The phone stands where the front door is.
WY = 6.0; mat('clap', '#aedaf5', .7); mat('dadoy', '#ffc93c', .55, coat=.1)
q = random.Random(4)
for r in range(9):
    for c in range(15): x = -31 + c * 4.3 + (r % 2) * 2.15; box(4.2, 1.95, .3, x, -9.5 + r * 2.03, -.3, q.choice(('paving', 'paving', 'paving2', 'paving3')), .05)
clap(-34, 34, WY, 2.6, 24, 'clap', 1.0); box(70, .8, 2.45, 0, WY + .1, 0, 'dadoy', .06); box(70, 1.0, .22, 0, WY + .05, 2.45, 'trim', .06)
# doorway
PX = 6.6; D = grp(PX, 0, 0)
def arc_(w, h, n=28): return [(w / 2, 0), (w / 2, h - w / 2)] + [(w / 2 * math.cos(pi * i / n), h - w / 2 + w / 2 * math.sin(pi * i / n)) for i in range(1, n)] + [(-w / 2, h - w / 2), (-w / 2, 0)]
poly(arc_(9.6, 15.6), 1.0, 'trim', 0, WY - .1, 0, D, (pi / 2, 0, 0), .12); poly(arc_(8.4, 15.0), .5, 'leafd', 0, WY - .75, 0, D, (pi / 2, 0, 0), .06); poly(arc_(7.2, 14.4), .2, 'leaf', 0, WY - 1.2, 0, D, (pi / 2, 0, 0), .05)
rrect(12.4, 7.6, 1.6, .55, 'trim', 0, 1.6, 0, D, bev=.12); rrect(10.2, 6.0, 1.5, .55, 'oakt', 0, 2.0, .55, D, bev=.12)
rrect(5.4, 2.4, .6, .42, 'sun', 0, .55, 1.1, D, bev=.1); box(4.6, .4, .2, 0, -.25, 1.42, 'sun', .06, D); box(3.4, .5, 4.2, 0, 1.35, 1.3, 'sun', .14, D, (-.2, 0, 0))
ph = phone(PX, .35, 1.52, (-.06, 0, -.09), h=11.2)
# sign with four sides: it turns to the language that was tapped
SG = grp(13.8, WY - 1.0, 9.4); SG.scale = [.92] * 3; box(.3, 1.4, .3, -2.35, .4, -.15, 'ink', .05, SG); box(.3, 1.4, .3, 2.35, .4, -.15, 'ink', .05, SG); cyl(.1, 4.9, -2.45, 0, 0, 'ink', SG, rot=(0, pi / 2, 0)); RL = grp(0, 0, 0, SG); SH = 1.95; box(4.2, SH, SH, 0, 0, -SH / 2, 'trim', .06, RL)
for k in range(4): o = grp(0, 0, 0, RL, (pi / 2 - k * pi / 2, 0, 0)); pic(4.05, 1.85, tex(f'wel{k}', rough=.6), 0, 0, SH / 2 + .012, o)
# window with paper boats, flower box, bench with rubber boots
W_ = grp(-8.6, WY - .1, 5.75); box(9.6, .5, 5.0, 0, 0, -2.5, 'trim', .08, W_); mat('pane', '#9fcfec', .12, coat=.6); box(8.8, .3, 4.2, 0, -.15, -2.1, 'pane', 0, W_); [box(.22, .3, 4.2, x, -.3, -2.1, 'trim', .04, W_) for x in (-2.2, 0, 2.2)]; box(8.8, .3, .2, 0, -.32, .5, 'trim', .04, W_); box(10.4, 1.3, .3, 0, -.5, -2.8, 'trim', .06, W_)
proto('bo0', _boat, 'pap_r', 'pap_r'); proto('bo1', _boat, 'pap_y', 'pap_y'); proto('bo2', _boat, 'card', 'card')
for i, x in enumerate((-3.3, -1.1, 1.1, 3.3)): put(f'bo{i % 3}', x, -.75, -2.5, .25 - .2 * i, .8, W_)
for i in range(8): o = rrect(.72, .72, .1, .03, ('tom', 'sun', 'leaf', 'pure')[i % 4], -3.85 + i * 1.1, -.36, 1.3 + .12 * math.sin(i * 1.7), W_, (pi / 2, .78, 0), 0)
proto('wL', _welly, 'sun', -1); proto('wR', _welly, 'sun', 1); proto('wLb', _welly, 'skyd', -1); proto('wRb', _welly, 'skyd', 1); proto('wLr', _welly, 'tom', -1); proto('wRr', _welly, 'tom', 1)
BN = grp(-8.6, 2.6, 0); rrect(12.2, 2.5, .4, .34, 'oakt', 0, 0, 2.05, BN, bev=.08); [box(.42, 2.0, 2.05, s * 4.9, 0, 0, 'beech_v', .06, BN) for s in (-1, 1)]; box(9.6, .3, .5, 0, 0, 1.4, 'beech', .05, BN)
for i, (a, x) in enumerate((('', -3.4), ('b', 0), ('r', 3.3))): put('wL' + a, x - .66, .38, 0, -.06, .74 if 0 else .72, BN); put('wR' + a, x + .66, .38 - .05 * i, 0, .08, .72, BN)
proto('bagR', _bag, 'tom', 'sun'); proto('bagB', _bag, 'skyd', 'sky'); put('bagR', -12.0, 2.7, 2.4, .12, 1.12); put('bagB', -9.3, 2.8, 2.4, -.14, 1.05); proto('bear', _bear); put('bear', -5.6, 2.9, 2.35, .16, .72)
# potted tree, umbrella stand, pencil fence, blocks
proto('topi', _topiary, 'tom', 3.8, 1.75); put('topi', 14.05, 3.0, 0, .4, .82)
for i in range(4): proto(f'fp{i}', _pencil, ('tom', 'sun', 'skyd', 'leaf')[i], 4.2, .52)
def umb(g, m): lathe([(.05, 0), (.36, .25), (.26, 2.4), (.05, 2.9)], 0, 0, .3, m, g, 10); cyl(.07, 4.4, 0, 0, 0, 'beech_v', g, bev=0); torus(.34, .09, .34, 0, 4.4, 'beech', g, (pi / 2, 0, 0), 24, 10, .5)
[proto(f'um{i}', umb, m) for i, m in enumerate(('tom', 'sky', 'sun'))]; US = grp(-.75, 3.6, 0); lathe([(.9, 0), (1.0, .1), (1.0, 2.1), (.9, 2.15), (.85, 2.0), (.85, .3), (0, .3)], 0, 0, 0, 'skyd', US, 36); lathe([(1.02, .7), (1.02, 1.1)], 0, 0, 0, 'pure', US, 36)
for i, (x, y, r) in enumerate(((-.35, 0, (0, -.13, .4)), (.3, .2, (0, .14, 2.8)), (.05, -.35, (.1, .02, 1.7)))): put(f'um{i}', x, y, .3, r, .95, US)
[proto(f'c{ch}', _cube, ch, m, 1.7) for ch, m in (('A', 'tom'), ('B', 'sun'), ('C', 'skyd'))]; put('cA', 10.75, 1.5, 1.1, -.2, .8); put('cB', 10.75, 1.5, 2.47, .18, .7)
# ---- hopscotch in chalk paint on the ground
for i, (x, y, c) in enumerate(((-12.2, -4.6, 'tom'), (-9.7, -4.6, 'sun'), (-7.2, -3.35, 'sky'), (-7.2, -5.85, 'leaf'), (-4.7, -4.6, 'tom'), (-2.2, -3.35, 'sun'), (-2.2, -5.85, 'sky'), (.3, -4.6, 'leaf'))): g = grp(x + 1.5, y + .9, .005); rrect(2.35, 2.35, .25, .02, c, 0, 0, 0, g, bev=0); rrect(1.95, 1.95, .18, .02, 'paving3', 0, 0, .006, g, bev=0); text(str(i + 1), 1.7, 0, -.02, .03, c, g, (0, 0, 0), .002, ft=B8)
# a family of wooden dolls comes up to the door
for i, (h, c, hr, k) in enumerate(((3.6, 'tom', 'hair1', 0), (3.8, 'skyd', 'hair2', 0), (2.4, 'sun', 'hair1', 1))): proto(f'p{i}', _peg, h, c, hr, k=k)
FM = [(put('p0', 0, 0, 0, -.35, 1.0), -2.5, -.2), (put('p2', 0, 0, 0, -.3, 1.0), -1.0, -1.0), (put('p1', 0, 0, 0, -.25, 1.0), 0.45, -.2)]
BU = bunt((-19, WY - .8, 15.9), (1.9, WY - .8, 14.9), .9, 17, None, 1.0)
light('SUN', (-12, -13, 15), (0, 3, 3), 3.7, .06, '#ffe6c0'); light('AREA', (20, -14, 12), (4, 2, 4), 1500, 8, '#d8e8ff')
TAP = (22, 44, 66, 88)   # the frames in which a language is tapped in the app
def pose(f):
    a = sum(back((f - t - 1) / 15, 1.6) for t in TAP); RL.rotation_euler.x = a * pi / 2
    for i, (o, x, y) in enumerate(FM):
        t = cl((f - 2 - (2 - i) * 4) / 60); e = 1 - (1 - t) ** 2; hop = abs(math.sin(t * pi * 5)) * .5 * (1 - t) ** .5; o.location = (x - 15 * (1 - e), y - 1.6, hop); o.rotation_euler.y = .06 * math.sin(t * pi * 5) * (1 - t)
    for i, o in enumerate(BU): o.rotation_euler.x = pi / 2 + .13 * math.sin(f * .1 + i * .9) + .05
    k = smooth(f / 118); view(-95 + 6 * k, 7.5 - .5 * k, 36.5 - 3 * k, (.4 + .5 * k, 0, 6.5), 0, 0, 43)
S.cycles.adaptive_threshold = .14; light_cheaply(); run('tool', 120, pose)
