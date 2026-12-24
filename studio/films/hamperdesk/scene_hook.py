exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#27424a', strength=.42, exposure=.45); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/hamperdesk/common.py').read()); stock()
# ---- the back room: panelled wall, shelves, peg rail, table
mat('wall', '#17483a', .8); mat('floor', '#1c1a14', .8)
panels(-30, 34, 12, -14, 26, 'wall'); box(70, 40, .2, 0, 0, -9, 'floor', 0); box(64, .5, .34, 0, 11.8, 8.5, 'bottle2', .05).hide_render = True
boards(-22, 24, -3.9, 8.4, 0, 'oak', 7, .55); box(46, .4, 1.5, 1, -3.3, -2.05, 'walnut', .05)
for z, sd, K in ((5.9, 3, ('jarA', 'jarC', 'packC', 'jarB', 'tinA', 'jarD', 'packA', 'jarE', 'packB')), (9.3, 8, ('wineA', 'wineB', 'wineC', 'wineD', 'wineE')), (2.7, 5, ('wheelfull', 'giftB', 'packD', 'giftC', 'wheel', 'tinB'))):
    box(20, 2.6, .28, 13.5, 10.6, z - .28, 'walnut', .05); shelf_items(3.8, 23, 10.4, z, sd, K, .8 if z == 9.3 else .95)
    for x in (5.5, 12.5, 19.5): tube([(x, 11.9, z - 1.3), (x, 11.6, z - .8), (x, 9.8, z - .32)], .08, 'gold', smooth=True)
dowel(-17.5, -6.4, 10.9, 5.4, ('spoolG', 'spoolY', 'spoolR', 'spoolC', 'spoolR', 'spoolG'), 1)
cal = grp(-3.6, 11.7, 6.2, None, (0, .05, 0)); box(2.5, .3, 3.2, 0, 0, -3, 'card', .03, cal); pic(2.5, 3.17, tex('cal'), 0, -.17, -1.4, cal, (pi / 2, 0, 0)); cyl(.12, .3, 0, -.1, -.02, 'gold', cal, rot=(pi / 2, 0, 0))
# ---- the half-packed hamper and what waits around it
def half(g): _wicker(g, 7, 4.6, 2.9, 1, 12, liner='ging'); s = grp(0, 0, 1.2, g); _straw(s, 5.8, 3.5, n=260, h=.75); put('wineA', -2.2, .7, .9, (0, -.12, .1), 1, g); put('comte', .5, 1.0, 1.9, (1.0, .1, -.12), .85, g); put('jarA', -.9, -1.1, 1.7, (0, .1, .1), 1, g); put('baguette', 2.0, .9, 2.6, (0, -1.05, .2), .86, g)
proto('half', half); H = put('half', -3.1, 2.3, 0, .06)
put('bow', -3.1, -.25, 2.0, (0, .5, .06), .01)
for n, x, y, r, s in (('wineC', -10.2, 4.6, .2, 1), ('wineB', -8.7, 5.4, -.1, 1), ('wineD', -11.8, 5.6, .1, 1), ('packA', -13.4, 4.4, .3, 1.1), ('jarC', -12.2, 2.9, .1, 1), ('jarD', -8.9, 2.9, -.2, 1), ('jarB', 1.9, 5.2, .1, 1), ('wineE', 3.3, 5.6, 0, 1), ('giftC', 12.6, 5.6, -.3, 1.2), ('giftA', 15, 5, .2, 1.1)): put(n, x, y, 0, r, s)
box(4.6, 3, .22, -11.6, .6, 0, 'walnut', .08, rot=.12); put('wheelfull', -11.9, .9, .22, .3, .95); put('wedge', -10.6, -1.5, .22, .1, .8); put('fig', -13.6, -.1, .22); put('grapes', -13.7, -1.6, 0, .4, .9); put('fig', -9.6, 1.6, .22, 1)
put('scis', 3.0, -.4, .12, 1.1, 1.05); mug(12.9, 1.0, 0, 'ribbon', -.5, s=.95)
# ---- the phone that never stops
st = grp(7.4, 2.6, 0, None, (0, 0, -.12)); box(4.4, 1.6, .35, 0, .1, 0, 'walnut', .06, st); box(3.4, .3, 1.8, 0, 1.0, .3, 'walnut', .06, st, (.2, 0, 0))
ph = phone(0, .1, .32, (-.13, 0, 0), h=8.2, parent=st); SCREENS.clear(); w = 8.2 * .487 * .925; pic(w, w * 844 / 390, tex('chat', emit=.6), 0, -.245, 4.1, ph, (pi / 2, 0, 0))
B = [('b1', 'New list!|Ignore the last one.', 6.7, 'card', True, 9.3, 8.35, 10), ('b2', 'Mr Lau moved office.', 6.6, 'celadon', False, 5.6, 6.35, 28), ('b3', 'Make it 43?', 4.2, 'manila', True, 10.7, 4.75, 44), ('b4', 'Which ribbon was it?', 6.5, 'card', False, 5.9, 3.15, 60)]; BB = []
for n, t, w, bg, l, x, z, t0 in B: proto(n, _bubble, t, w, bg, 'bottle', l); BB.append((put(n, x, 1.2 - .25 * (z < 5), z), t0))
# ---- forty labels, eight notes
PR = [proto(f'lab{k}', lambda g, k=k: sheet(2.7, 1.8, tex(f'lab{k}'), (.16, .3, .1, .22)[k % 4], g, ax=k % 2, wave=.015)) for k in range(8)]; [proto(f'n{k}', lambda g, k=k: sheet(1.75, 1.75, tex(f'n{k}'), .22, g, ax=1)) for k in range(1, 6)]
q = random.Random(11); LB = []; SP = [(-6.6, -.9), (-5, -1.6), (-3.2, -1.3), (-1.2, -1.9), (.6, -1.2), (2.2, -2.0), (4.2, -1.2), (1.2, .9), (3.4, .7), (-7.2, .8), (5.9, -1.6), (8.3, -1.1), (10.2, -1.7), (12, -1.2)]
for i in range(48):
    a = SP[(i * 5) % 14] if i < 17 else ((-2.2, -1.3), (-.6, -1.7), (.4, -1.2), (.7, .9), (-1.4, -1.9), (.9, -1.6))[i % 6]; x, y = a[0] + q.uniform(-1, 1), max(-2.0, a[1] + q.uniform(-.8, .7)); n = f'n{1 + i // 5 % 5}' if i % 5 == 3 else f'lab{(i * 3) % 8}'; o = put(n); t0 = -99 if i < 17 else 2 + (i - 17) * 3.1; off = i >= 20 and i % 4 == 1; LB.append((o, x, y, .02 + i * .022, q.uniform(-.55, .55), t0, off, q.uniform(-1, 1), q.uniform(0, 6)))
def fall(o, x, y, z, r, t0, off, sw, ph_, f):
    t = (f - t0) / 17; hide(o, t <= 0); u = cl(t); e = u * u * .35 + u * .65; k = 1 - u
    o.location = (x + sw * 1.6 * math.sin(k * 4 + ph_) * k, y + .6 * k, z + 13 * (1 - e)); o.rotation_euler = (.9 * math.sin(k * 5 + ph_) * k ** .5, .8 * math.cos(k * 4 + ph_) * k ** .5, r + k * 1.5 * sw)
    if off and t > 1:   # slides to the edge and over it
        s = max(0, (f - t0 - 20) / 26); y2 = y - 6.5 * s * s; o.location.y = y2; ed = -3.9; d = cl((ed - y2) / 1.4); o.rotation_euler.x = 1.15 * d; o.location.z = z - 9 * max(0, (ed - y2) / 3) ** 1.5; o.rotation_euler.z = r + .3 * s * sw
# ---- a ribbon reel rolls away
RX, RY = 2.2, -3.25; rl = grp(0, RY, 1.05); put('spoolR', 0, 0, -1.05, 0, 1, rl); band = surf([[(-i / 40, a, 0) for a in (-.29, .29)] for i in range(41)], 'ribbon', None, .02); band.location = (RX, RY, .035)
surf([[(RX - .02 + .5 * i / 23 + .35 * math.sin(i * .5), RY + a + .3 * i / 23, .035 + .42 * math.sin(i * .5 + .0) ** 2) for a in (-.29, .29)] for i in range(24)], 'ribbon', None, .02, m2='ribbon_in')
pl = pendant(-.7, 1.0, 11.2, 8200); pl.rotation_euler.x = -.2; [setattr(o.rotation_euler, 'x', .5) for o in pl.children if o.type == 'LIGHT']; light('AREA', (12, 2, 15.5), (12, 11, 6), 520, 5, '#ffd9a0'); light('AREA', (-17, -14, 11), (-5, 4, 4), 2100, 9, '#ffd9b0'); light('AREA', (17, -13, 9), (8, 3, 5), 1500, 7, '#ffe3c4'); light('AREA', (-14, 3, 14), (-10, 12, 6), 260, 5, '#ffd9a0')
def pose(f):
    for a in LB: fall(*a, f)
    j = 0
    for o, t0 in BB:
        pop(o, f, t0, 11); d = f - t0
        if 0 < d < 14: j += .035 * math.sin(d * 2.4) * (1 - d / 14)
        o.location.x += 0; o.rotation_euler = (0, .012 * math.sin(f * .09 + t0), -.05)
    st.rotation_euler.z = -.12 + j; st.location.x = 7.4 + j * 1.2
    k = smooth((f - 4) / 88); L = .01 + 11.2 * k; rl.location.x = RX - L; rl.rotation_euler.y = -L / 1.05; band.scale.x = L
    c = smooth(f / 125); view(-87 - 7 * c, 15 - 2 * c, 33.5 - 2.6 * c, (0, 3, 4.5), 0, 0, 41)
light_cheaply(); run('hook', 126, pose)
