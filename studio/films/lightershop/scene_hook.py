"""Hook: a charming shop hangs from a balloon on a brass scale; twelve app crates land on it, one by one, until the needle is in the red."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#7dbcf0', strength=.55, exposure=1.0, look='AgX - Punchy'); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/lightershop/common.py').read())
clouds(); heavens(); daylight()
H = Hang(live=False); H.top.location = (6.4, 0, 0)
X0 = 6.4
# (job, x, y, z on the deck, turn, frame of landing)
R1, R2 = RZ + .03, RZ + .03 + CH
L = [('reviews', -2.45, 1.45, R1, .03, 10), ('popups', 4.55, -3.55, 0, -.06, 17), ('email', 2.5, 1.45, R1, -.04, 24), ('upsell', -4.9, -3.5, 0, .07, 31), ('builder', .05, 1.4, R1, .02, 38), ('search', 4.65, -3.5, CH, .05, 45),
     ('translate', -4.8, -3.45, CH, -.05, 51), ('chat', 1.85, -3.75, 0, .05, 57), ('wishlist', -2.35, 1.4, R2, -.07, 63), ('popups', 2.4, 1.4, R2, .07, 69), ('bundles', -2.1, -3.8, 0, -.04, 75), ('loyalty', 3.35, -3.6, CH * 1.0, -.08, 84)]
L[-1] = ('loyalty', .0, 1.5, R2, .05, 84)
crates([l[0] for l in L]); BX = []
for n, x, y, z, r, t in L: BX.append(put('c_' + n, x, y, z, r, 1, H.d))
sea(-12.5, 12, 8, 2, 60, .9, 10)
for n, x, y, z, s in ((3, -25, 16, -1.5, .9), (1, 33, 38, 10, 1.1), (0, -26, 34, 6, 1.2), (3, 20, 6, -4.5, .9), (1, -12, 3, -9.5, 1.0), (2, 9, -2, -14.6, 1.0), (0, 26, -4, -13, 1.0), (4, -14, -6, -14.5, .9)): put(f'cl{n}', x, y, z, .1, s)
M1, M2 = mini(-26, 62, 0, .62, 'blue2', .25), mini(-6.5, 95, 1, .6, 'pure', -.2)
G1, G2 = Gull(1.1), Gull(.9, 2)
def pose(f):
    up = lambda t0: ring(f - t0, .4, .15); load = sum(up(l[5]) for l in L) / 12; slow = sum(smooth((f - l[5]) / 24) for l in L) / 12; tilt = sum(up(l[5] + 1) * (l[1] / 5) for l in L); drift = .05 * smooth((f - 60) / 45)
    H.set(8.0 - 3.2 * load - 1.0 * slow, 1.0 + 2.1 * load, .02 + .96 * load, .012 * tilt + drift, -.02 * tilt * .4, f, .8)
    H.top.location.x = X0 + .12 * math.sin(f * .05)
    for o, (n, x, y, z, r, t) in zip(BX, L):
        u = (f - t) / 17 + 1; hide(o, u <= 0); s = 1 if x > 0 else -1
        if u < 1: k = 1 - u; o.location = (x + s * 3.0 * k, y - 9 * k, z + 15 * k - 0 * k + 4 * u * k); o.rotation_euler = (.5 * k, .7 * s * k, r + 1.0 * s * k)
        else: v = f - t; j = math.exp(-v * .28); o.location = (x, y, z + .16 * j * abs(math.sin(v * .5))); o.rotation_euler = (0, .035 * s * j * math.sin(v * .8), r)
    M1.location.z = -1.5 + .5 * math.sin(f * .04); M2.location.z = 1 + .5 * math.sin(f * .035 + 2)
    G1.fly(f, (-20 + .11 * f, 12, 2.0 + .6 * math.sin(f * .05)), .1); G2.fly(f, (-24 + .11 * f, 15, .8 + .5 * math.sin(f * .05 + 1)), .1)
    k = smooth(f / 126); view(-97 + 7 * k, 3 + 1.5 * k, 57 + 3 * k, (0, 0, 4.6 - 2.9 * k), lens=46)
if __name__ == '__main__': run('hook', 126, pose)
