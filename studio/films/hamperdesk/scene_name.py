exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#2b4a48', strength=.5, exposure=.4); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/hamperdesk/common.py').read()); stock()
mat('front', '#12483a', .35, coat=.35); mat('front2', '#1a5a48', .4, coat=.25); mat('back', '#a9d6bd', .85); mat('niche', '#e2cf9f', .85); mat('lett', '#fff4dc', .3, coat=.4, emit=.1); mat('lett2', '#f0b93a', .28, .25, coat=.4)
# ---- the shop window seen from the street at dusk. sill at z = 0, wooden front below (calm: the words go there)
box(60, 1.2, .45, 0, -3.6, -.45, 'front', .1); box(60, .3, .14, 0, -4.1, -.6, 'gold', .04); box(60, 1, 10, 0, -3.2, -10.6, 'front', 0)
for i in range(-3, 4): box(7.0, .2, 5.0, i * 7.8, -3.75, -5.9, 'front2', .09)
for x in (-14.6, 14.6): box(1.7, 1.4, 20, x, -3.4, -.1, 'front', .1); box(.9, .2, 13, x, -4.15, .8, 'front2', .07); box(2.0, 1.7, .5, x, -3.4, -.1, 'gold', .08)
box(60, 24, .3, 0, 8, -.35, 'oak', .02); box(60, .6, 30, 0, 13, 0, 'back', 0)
arch(0, 12.4, 5.2, 7.2, .6, 'niche'); cyl(5.55, .35, 0, 12.55, 7.2, 'gold', rot=(pi / 2, 0, 0), seg=96, bev=.05); box(11.1, .3, 7.2, 0, 12.4, 0, 'gold', .03)
# shelves left and right of the arch
for s in (-1, 1):
    for z, sd, K, sc in ((4.3, 3, ('jarA', 'jarC', 'jarB', 'packB', 'tinA', 'jarD', 'packA', 'giftE'), 1), (7.9, 7, ('wineA', 'wineB', 'wineC', 'wineE', 'wineD'), .8)):
        box(9.4, 1.9, .22, s * 10.6, 11.6, z - .22, 'walnut', .04); shelf_items(*((6.2, 15) if s > 0 else (-15, -6.2)), 11.5, z, sd + s, K, sc); [tube([(x, 12.6, z - 1), (x, 12.2, z - .7), (x, 11, z - .26)], .07, 'gold') for x in (s * 7.4, s * 13.6)]
# velvet steps
step(0, 2.4, 0, 25.4, 3.6, 1.95, 'velvetg'); step(0, 5.4, 0, 21.6, 3.2, 3.75, 'velvet'); step(0, 8.2, 0, 11, 3, 5.0, 'velvetg')
# goods: top step, middle, sides
[proto(f'h{k}', full_hamper, k, liner=('ging', 'ging2')[k % 2], kind=('wick', 'wick2')[k % 2]) for k in (0, 1, 2)]
HB = grp(0, 8.0, 5.0); put('h0', 0, 0, 0, 0, 1.0, HB); put('bowS', 0, -2.05, 1.35, (-.1, 0, 0), 1.1, HB); A = 3.75
for n, x, y, z, r, s in (('wheelfull', -8.4, 5.5, A + 1.87, (1.12, 0, .22), 1.3), ('wineD', -5.7, 5.5, A, .1, 1), ('wineA', -4.3, 5.8, A, -.1, 1), ('giftA', -2.7, 4.9, A, .2, 1.05), ('jarA', -.9, 4.7, A, .1, 1.05), ('jarD', .5, 4.6, A, -.1, 1.05), ('giftC', 2.2, 5.0, A, -.15, 1), ('wineB', 4.0, 5.7, A, .1, 1), ('wineC', 5.4, 5.4, A, -.1, 1), ('comte', 8.2, 5.5, A + 1.87, (1.12, 0, -.2), 1.3),
                         ('giftB', -12.3, 6.6, 0, .2, 2.0), ('giftA', -12.2, 6.3, 2.2, -.2, 1.25), ('h1', 13.0, 6.8, 1.6, -.25, .85), ('giftD', 13, 6.6, 0, .1, 1.9),
                         ('fig', -12.3, -2.0, 0, 0, .95), ('fig', -11.7, -2.7, 0, 1, .85), ('jarB', -13.1, -3.0, 0, .1, .95), ('grapes', -9.9, -2.9, 0, .2, 1.0), ('wedge', -7.6, -2.9, 0, .5, .85), ('tinB', -5.6, -2.9, 0, .2, .85), ('scis', -3.4, -2.75, .08, 1.35, .8), ('spoolY', 5.4, -2.9, 0, .3, .62), ('giftE', 7.3, -2.8, 0, .25, .85), ('sauc', 9.7, -2.9, 0, .15, 1), ('tinA', 12.0, -2.9, 0, -.2, .8), ('jarC', 13.2, -1.6, 0, .1, .95)): put(n, x, y, z, r, s)
# awning edge at the very top, tags on twine, little lights on the sill
awning(-18, 18, -3.4, 12.6, 1.4, .9, 26); proto('bulb', _light)
for i in range(31): put('bulb', -13.4 + i * .893, -4.32, -.2, (pi / 2, 0, 0), .8)
TW = [(-13.9, -2.6, 10.7), (-9, -2.6, 9.6), (-4, -2.6, 9.2), (0, -2.6, 9.1), (4, -2.6, 9.2), (9, -2.6, 9.6), (13.9, -2.6, 10.7)]; twine(TW, .06); TG = []
TD = dense(TW, .05)
for i in range(10):
    x = -11.9 + i * 2.65; p = TD[int(np.argmin(abs(TD[:, 0] - x)))]; TG.append(put(f'tag{i % 8}', p[0], p[1] - .02, p[2] + .06, 0, .74))
# ---- the name
BZ = 1.62; LY = -1.15; LT = word('HamperDesk', 4.95, -.05, LY, BZ, ['lett'] * 6 + ['lett2'] * 4, gap=.17, ext=.42, bev=.035, ft=YOUNG)
box(25, .5, .2, 0, LY + .3, BZ - .2, 'gold', .04)   # brass rail that carries the letters
for x in (-12, -7.2, 0.9, 5.2, 12): cyl(.13, BZ - .2, x, LY + .3, 0, 'gold', bev=0); cyl(.32, .1, x, LY + .3, 0, 'gold')
# red ribbon along the rail: loose first, then pulled tight and tied
RN = 200; rib = surf([[(i, 0, z) for z in (0, .28, .56)] for i in range(RN + 1)], 'ribbon', None, .03, m2='ribbon_in'); PX = LT[3][0].location.x; BX = 2.75
def ribbon(f):
    g = cl((f - 30) / 34); tight = smooth((f - 58) / 18); V = np.zeros(((RN + 1) * 3, 3), np.float32); xe = -15 + 30 * (1 - (1 - g) ** 2); u = np.linspace(0, 1, RN + 1); x = -15 + (xe + 15) * u; am = 1 - tight
    y = LY - .52 + .95 * np.exp(-((x - PX) / 1.05) ** 4) - .25 * np.exp(-((x - BX) / .8) ** 2) * tight   # behind the leg of the p
    z = 1.16 + am * (.3 * np.sin(x * .8 + f * .16) + .18 * np.sin(x * 1.9 - f * .1) - .2) - .28 * np.exp(-((x - BX) / 1.3) ** 2) * tight; tw = am * .4 * np.sin(x * 1.3 + f * .12); w = .58 - .3 * np.exp(-((x - BX) / .5) ** 2) * tight
    for k, e in enumerate((-.5, 0, .5)): V[k::3, 0] = x; V[k::3, 1] = y + e * w * np.sin(tw); V[k::3, 2] = z + e * w * np.cos(tw)
    rib.data.vertices.foreach_set('co', V.ravel()); rib.data.update(); hide(rib, g <= 0)
BW = grp(BX, LY - .95, 1.06); put('bowS', 0, 0, 0, 0, 1.22, BW)
light('AREA', (-9, -14, 13), (0, 1, 3), 3300, 7, '#ffe2b8'); light('AREA', (13, -12, 8), (2, 1, 3), 900, 6, '#bfe3ff')
for x in (-9.5, 0, 9.5): light('AREA', (x, 1.5, 13.2), (x, 6.5, 2), 760, 3.2, '#ffd59a')
light('SPOT', (-3, -5, 14), (0, 9, 6), 2600, .9, '#ffe0ad')
def pose(f):
    rise(LT, f, 4, BZ, 3.4, 1.0); ribbon(f)
    pop(BW, f, 70, 16); q = BW.scale[0]; BW.scale = (q, q, q * (1 + .12 * math.exp(-max(0, f - 82) / 7) * math.sin((f - 82) * .6) * (f > 82)))
    for i, t in enumerate(TG): t.rotation_euler = (0, .10 * math.sin(f * .11 + i * .8) * math.exp(-f / 90) + .03 * math.sin(f * .07 + i), 0)
    pop(HB, f, -30, 8); k = smooth(f / 125); view(-94 + 7 * k, 8.5 - 1.5 * k, 34.5 - 2.5 * k, (0, 1, 2.72), 0, 0, 43)
light_cheaply(); run('name', 126, pose)
