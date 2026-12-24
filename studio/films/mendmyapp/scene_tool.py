exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#e3ecf4', strength=.45, exposure=.2); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/mendmyapp/common.py').read()); stock('layers', 'pot', 'mugO', 'mug', 'meter', 'tape', 'coilK', 'pad', 'padK', 'shk', 'key', 'keyc', 'ring', 'screw', 'screwb', 'sdS', 'sdK', 'rplant', 'cone', 'toolbox', 'hook', 'pliers', 'bbase', 'bbar')
# ---- the caretaker's workbench by day. Left: calm wall (words). Right: a real breaker box that does what the app does
WY = 8.8
def wall(g):
    box(70, .8, 34, 0, WY + .4, -6, 'wallu', 0, g); box(70, .3, .5, 0, WY - .1, 1.35, 'ink3', .06, g); [box(1.1, .2, 1.4, -34.5 + i * 1.15, WY - .06, 0, 'walll', .05, g) for i in range(61)]
def bench(g):
    for i in range(6): box(60, 2.6, .55, 0, -5.4 + 2.64 * i + 1.3, -.55, 'ply', .05, g)
    box(60, .3, 1.3, 0, -5.45, -1.75, 'ink', .05, g)
proto('wall', wall); put('wall'); proto('bench', bench); put('bench')
mat('lapb', '#dfe5ea', .3, .3); laptop(4.5, .9, 0, -.05, body='lapb', w=15.6, open_=-.2)
BR = Breaker(16.8, WY - .75, 2.9, .84)
put('layers', -10.0, 5.0, 0, .3, .92); put('pot', -13.6, 7.0, 0, .3, 1.05); dg = Dog(-6.0, 3.4, 0, .15, 1.4)
put('tape', -7.6, -1.6, 0, -.18, .85); [put(n, x, y, .09, (pi / 2 - .1, 0, a), 1) for n, x, y, a in (('screw', -10.3, -2.5, .5), ('screwb', -11.0, -1.6, 1.4), ('screw', -11.8, -2.6, 2.5), ('screwb', -10.9, -3.3, -.6))]
put('meter', 15.3, -.6, .12, -.3, .9); put('mug', 11.6, -3.4, 0, .5, .95) if 0 else None; put('mugO', 17.6, 3.0, 0, -.4, 1.05); q = grp(12.8, -3.3, .22, None, (-pi / 2 + .02, 0, .35)); put('pad', 0, 0, .5, 0, 1.1, q); put('shk', 0, 0, .5, 0, 1.1, q); put('key', -6.0, -3.6, .1, (-pi / 2, 0, .2), .95)
# a small shelf over the words' lower edge would crowd them: only a few hooks with keys, far left
light('SUN', (-10, -12, 13), (0, 3, 2), 4.2, .07, '#ffe6c4'); light('AREA', (18, -10, 12), (3, 2, 3), 1200, 8, '#cfe0ff')
NOW = [(1, 1), (0, 0), (0, 0), (0, 0), (1, 1), (1, 1), (0, 0), (0, 0), (1, 0), (1, 0), (1, 0), (.5, 0)]; AFT = [(0, 0)] * 8 + [(1, 0), (1, 0), (1, 0), (.5, 0)]
T0, ST_, T1 = 46, 3, 134      # switch by switch; then the fix
def pose(f):
    for i in range(12):
        a = smooth((f - T0 - i * ST_) / 4); b = smooth((f - T1 - (i % 4) * 2 - (i // 4)) / 5); BR.set(i, NOW[i][0] * a * (1 - b) + AFT[i][0] * b, NOW[i][1] * a * (1 - b) + AFT[i][1] * b)
    e = smooth((f - T1 - 4) / 6); j = f - T1 - 4; dg.pose(f, turn=.75 * smooth((f - T0 + 4) / 8), tilt=.2 * smooth((f - 70) / 8) * (1 - e), perk=.7 * e, wag=.12 + .6 * e, hop=.3 * abs(math.sin(j * .33)) * (0 < j < 19))
    k = smooth(f / 158); view(-95 + 6 * k, 10.2 - 1.2 * k, 36.5 - 2.4 * k, (3.0 + .55 * k, 2, 5.7), 0, 0, 43)
light_cheaply(); run('tool', 160, pose)
