"""Name: big letters float up out of the clouds, some on small clouds, some held by balloons. The dot of the i is a coral balloon. The light shop drifts by behind them."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#7dbcf0', strength=.55, exposure=1.0, look='AgX - Punchy'); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/lightershop/common.py').read())
clouds(); heavens(top=62); daylight((0, 0, 6))
mat('letter', '#0f2f4e', .34, coat=.45); SZ = 9.6
L = word('L\u0131ghterShop', SZ, 0, 0, 0, 'letter', .62, .85, .09, S8); XS = [g.location.x for g, _ in L]
OZ = [.35, -.15, .5, -.25, .3, -.3, .25, -.1, .45, -.3, .3]      # each at its own height
Z0 = 5.0; CAPH = SZ * .72
proto('bdot', _balloon, 1.02, 'coral'); proto('bw', _balloon, 1.35, 'pure'); proto('bb', _balloon, 1.35, 'blue2'); proto('bs', _balloon, 1.15, 'blue')
BB_ = [(min(q[0] for q in o.bound_box) + o.location.x, max(q[0] for q in o.bound_box) + o.location.x, max(q[1] for q in o.bound_box)) for _, o in L]      # left, right, top of every letter
HOLD = {2: ('bw', 3.0, .47), 4: ('bb', 2.3, .42), 8: ('bs', 2.3, .17), 10: ('bb', 2.8, .55)}      # letters that hang: balloon, length of string, where it is tied (0 left .. 1 right)
SIT = {0: (3, .74, .1), 3: (1, .6, .1), 5: (3, .7, 0), 6: (0, .42, 0), 7: (1, .62, .1), 9: (3, .74, .1)}       # letters that rest on a cloud: cloud, size, shift
LB = []
for i, (g, o) in enumerate(L):
    if i in HOLD: b, ln, u = HOLD[i]; q = grp(BB_[i][0] + (BB_[i][1] - BB_[i][0]) * u, 0, BB_[i][2] + .1, g); put(b, 0, 0, ln, .3 * i, 1, q); rods([line((0, 0, .1), (0, 0, ln), .05)], .045, 'rope', 6, parent=q); torus(.2, .06, 0, 0, .05, 'bras', q, UP, 18, 6); LB.append((q, i))
    if i in SIT: c, s, x = SIT[i]; put(f'cl{c}', x, -.35, -1.35 * s * 1.5 - .1, .2 * i, (s * .66, s * .66, s * .72), g)
g1 = L[1][0]; DOT = grp((BB_[1][0] + BB_[1][1]) / 2, 0, BB_[1][2] + .05, g1); put('bdot', 0, 0, .55, 0, 1.12, DOT); rods([[(0, 0, -.1), (0, 0, .5)]], .05, 'rope', 6, parent=DOT)
H = Hang(live=True); H.top.scale = [.47] * 3; proto('bay', _bay); put('bay', -5.2, -3.3, 0, 0, 1.0, H.d); put('bay', 5.2, -3.3, 0, 1, .9, H.d); bunting((-DX + .35, DY0 + .3, YZ - .5), (0, DY0 + .3, YZ - .55), 8, .9, H.d); bunting((0, DY0 + .3, YZ - .55), (DX - .35, DY0 + .3, YZ - .5), 8, .9, H.d)
sea(-3.4, 6, 9, 11, 58, .95, 10)
q = random.Random(9); FR = [put(f'cl{q.randrange(5)}', -40 + 10 * i + q.uniform(-1, 1), -4.6 + q.uniform(-1, 1), -4.9 + q.uniform(-.3, .3), .1 * i, (1.05, .9, .8)) for i in range(9)]; [put(f'cl{(i * 3) % 5}', -46 + 12 * i, -13, -7.6, .3, 1.1) for i in range(9)]
for n, x, y, z, s in ((3, -34, 40, 22, 1.2), (1, 37, 46, 24, 1.2), (0, -12, 80, 26, 1.2), (3, 30, 30, 15, .8)): put(f'cl{n}', x, y, z, .1, s)
GG = [Gull(1.2), Gull(1.0, 2.2), Gull(1.1, 4)]; proto('gstand', _gstand); GS = put('gstand', 0, 0, 0, pi - .5, 1.15)
def pose(f):
    for i, (g, _) in enumerate(L):
        t = (f - 2 - i * 4) / 22; hide(g, t <= 0); e = back(t, 1.5); w = smooth((f - 24 - i * 4) / 30); g.location.z = Z0 + OZ[i] - 14 * (1 - e) + .22 * w * math.sin(f * .07 + i * 1.3); g.rotation_euler = (0, .018 * w * math.sin(f * .055 + i * 2), 0)
    for q_, i in LB: q_.rotation_euler = (0, .07 * math.sin(f * .06 + i), 0)
    DOT.rotation_euler = (0, .10 * math.sin(f * .07 + 1), 0); GS.location = (L[7][0].location.x - .1, 0, L[7][0].location.z + BB_[7][2] - .05); hide(GS, f < 34)
    a = smooth((f - 8) / 120); H.top.location = (9.5 - 3.2 * a, 17, 0); H.set(11.0 + 7.0 * smooth(f / 100) + .3 * math.sin(f * .06), .9, .18, .02 * math.sin(f * .07), 0, f, 1.1)
    for i, (x, y, z, s) in enumerate(((-30, 14, 15.5, 1), (-34, 18, 13.6, 1), (34, 26, 14.5, -1))): GG[i].fly(f, (x + s * .12 * f, y, z + .5 * math.sin(f * .06 + i)), .1 if s > 0 else pi - .1)
    k = smooth(f / 134); view(-95 + 6 * k, 3.5 + .8 * k, 66 - 4 * k, (0, 0, 9.0), lens=40)
if __name__ == '__main__': run('name', 138, pose)
