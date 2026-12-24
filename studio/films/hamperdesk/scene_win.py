exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcebf2', strength=.45, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/hamperdesk/common.py').read()); stock()
mat('plaster', '#c3dccb', .9); mat('front', '#14493a', .4, coat=.3); mat('warmin', '#f3dcab', .8, emit=.25)
# ---- street: paving, celadon house wall, shop front with lit window and awning
g = grp(); paving(-24, 26, -9, 11, 0, 2.6, g=g); PRO['pave'] = fuse(g); put('pave');  box(17.2, .8, .9, -11.5, 11.9, 0, 'stone2', .05)
WX0, WX1 = -2.6, 15.4; XM = (WX0 + WX1) / 2
box(40, 1, 34, WX0 - 20.4, 12.6, -1, 'plaster', 0); box(40, 1, 34, WX1 + 20.4, 12.6, -1, 'plaster', 0); box(WX1 - WX0 + .8, 1, 24, XM, 12.61, 10.4, 'plaster', 0)
def front(g):
    for x in (WX0, XM, WX1): box(1.0, .9, 10.2, x, 11.4, 0, 'front', .06, g); box(.6, .1, 8.6, x, 10.92, .8, 'bottle2', .03, g)
    box(WX1 - WX0 + 1.4, 1.1, 1.9, (WX0 + WX1) / 2, 11.35, 10.1, 'front', .08, g); box(WX1 - WX0 + 1.9, 1.4, .3, (WX0 + WX1) / 2, 11.3, 11.95, 'gold', .06, g)
    for a, b in ((WX0, XM), (XM, WX1)): box(b - a - 1, .8, 2.4, (a + b) / 2, 11.5, 0, 'front', .05, g); box(b - a - 2.2, .1, 1.5, (a + b) / 2, 11.06, .45, 'bottle2', .04, g); box(b - a - .8, 1.2, .22, (a + b) / 2, 11.2, 2.4, 'oak', .05, g); box(b - a, .1, 8, (a + b) / 2, 14.6, 2.4, 'warmin', 0, g)
    text('Quince & Lantern', 1.25, (WX0 + WX1) / 2, 10.78, 11.05, 'gold', g, ext=.05, bev=.015, ft=YOUNG)
proto('front', front); put('front'); box(20, 3, .1, XM, 13.2, 9.8, 'warmin', 0)
for z, sd, K, s in ((2.62, 4, ('wheelfull', 'jarA', 'giftA', 'jarC', 'packD', 'giftC', 'jarB'), 1), (5.9, 6, ('wineA', 'wineB', 'wineC', 'wineD', 'wineE'), .8)):
    if z > 3: box(17.6, 1.4, .16, XM, 13, z - .16, 'oak', .03)
    shelf_items(WX0 + .8, XM - .6, 12.9, z, sd, K, s); shelf_items(XM + .6, WX1 - .7, 12.9, z, sd + 9, K, s)
awning(WX0 - .8, WX1 + .8, 10.7, 10.4, 3.4, 1.6, 20)
# wall lantern, slate, bay trees, crates on the left
proto('bay', _bay); proto('bayg', _bay, 'ribbon'); put('bay', -4.6, 9.6, 0, 0, 1.12); put('bay', -17.2, 9.4, 0, 1, 1.25); proto('crate', _crate)
put('crate', -13.4, 9.2, 0, .1, .95); put('crate', -13.1, 9.3, 1.65, -.12, .95)
def goods(g): s = grp(0, 0, .5, g); _straw(s, 4.6, 2.6, n=110, h=.5); put('wineB', -1.6, .2, .25, (0, -.15, 0), .8, g); put('wineA', -.5, .5, .25, (0, .05, 0), .8, g); put('comte', 1.1, .3, .7, (1.0, 0, 0), .8, g)
proto('goods', goods); put('goods', -13.1, 9.3, 1.65, -.12, .95); put('giftB', -9.6, 9.3, 0, .15, 1.35); put('giftE', -9.4, 9.2, 1.65, -.2, 1.2); put('giftC', -7.3, 9.5, 0, -.1, 1.25); light('AREA', (3, 12.6, 9.6), (4, 14, 4), 420, 5, '#ffdca0'); light('AREA', (10.5, 12.6, 9.6), (10, 14, 4), 420, 5, '#ffdca0')
# ---- roller bench into the van
BZ = 1.9; Y = 1.2
def bench(g):
    for y in (-1.75, 1.75): box(27, .2, .5, -9, y, BZ - .42, 'bottle', .05, g); box(27, .06, .1, -9, y - .12, BZ - .22, 'gold', .01, g)
    rods([[(x, -1.68, BZ - .14), (x, 1.68, BZ - .14)] for x in np.arange(-22.3, 4.4, .42)], .15, 'steel', 10, parent=g)
    for x in (-21, -15.4, -9.8, -4.2, 1.4):
        for y in (-1.6, 1.6): box(.24, .24, BZ - .4, x, y, 0, 'bottle', .04, g); cyl(.2, .1, x, y, 0, 'gold', g)
        box(.14, 3.2, .16, x, 0, .7, 'bottle', .03, g)
proto('bench', bench); put('bench', 0, Y, 0); proto('van', _van); van = put('van', 2.8, Y, .02, 0, .86)
[proto(f'h{k}', full_hamper, k, liner=('ging', 'ging2')[k % 2], kind=('wick', 'wick2')[k % 2]) for k in range(4)]; HS = []; N = 9; GAP = 4.55
for i in range(N): g = grp(0, Y, BZ); put(f'h{(i * 3 + 1) % 4}', 0, 0, 0, 0, .76, g); b = put(('bowS', 'bowGS')[(i * 3 + 1) % 2], -.4, -1.62, 1.18, (-.12, 0, 0), 1, g); t = put(f'tag{i % 8}', 1.12, -1.72, 2.25, (-.06, .1, -.1), .86, g); HS.append((g, b, t))
# things under and in front of the bench
put('spoolR', -9.2, -2.6, 0, .5, 1.1); put('spoolY', -7.2, -3.3, 0, -.3, 1.05); put('giftA', -12.6, -3.2, 0, .3, 1.25); put('giftD', 1.0, -3.4, 0, -.2, 1.0); put('giftE', .8, -3.3, .82, .25, 1); put('crate', -17.6, -2.4, 0, .1, 1)
VB = grp(6.5, Y - .6, 6.25); put('bowS', 0, 0, 1.15, (0, 0, 0), 1.75, VB)
c = confetti(6.5, .4, 7.2, ('ribbon', 'manila', 'cream', 'bottle2', 'gold'), 70); light('SUN', (-9, -12, 14), (0, 3, 3), 3.7, .09, '#ffedd0'); light('AREA', (18, -10, 9), (0, 3, 3), 1500, 8, '#dfeeff')
def pose(f):
    m = 1.2 + f * .083
    for i, (g, b, t) in enumerate(HS):
        x = .6 - i * GAP + m - 2.0; t0 = 12 + (i - 1) * 9.5 if i else -40; g.location.x = x; hide(g, x > 6.2 or x < -24); d = (f - t0) / 14; hop = math.sin(pi * cl(d)) * .42; q = 1 + .07 * math.sin(pi * 2 * cl(d)) * (1 - cl(d)); g.location.z = BZ + hop; g.scale = (1 / q, 1 / q, q)
        if x <= 6.2 and x >= -24: pop(b, f, t0, 11); b.scale = [s * .9 for s in b.scale]; pop(t, f, t0 + 5, 11); t.scale = [s * .86 for s in t.scale]; t.rotation_euler.y = .1 + .5 * math.exp(-max(0, f - t0 - 5) / 9) * math.sin((f - t0) * .55) * (f > t0 + 5)
    pop(VB, f, 90, 14); burst(c, f, 85); van.location.z = .02 - .07 * math.sin(pi * cl((f - 90) / 10))
    k = smooth(f / 119); view(-97 + 8 * k, 12.5 - 1.5 * k, 34 - 2.2 * k, (-.6 + .7 * k, 3, 5.0), 0, 0, 42)
light_cheaply(); run('win', 120, pose)
