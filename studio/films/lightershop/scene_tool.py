"""Tool: a wooden landing stage in the clouds. The phone stands on a crate stand; the little shop sits on a brass grocer's scale. Every box that falls in the app falls here too."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#7dbcf0', strength=.55, exposure=1.0, look='AgX - Punchy'); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/lightershop/common.py').read())
clouds(); heavens(top=58); daylight((0, 0, 3))
# landing stage: planks towards the camera, navy edge, posts with a rope behind
g = grp(); q = random.Random(4); box(52, 16.9, .1, 0, -2, -.42, 'pined', 0, g); [box(1.22, 17, .3, -24 + 1.26 * i, -2.0, -.3 + q.uniform(-.012, .012), 'piney', .03, g) for i in range(39)]; box(52, .3, .7, 0, 6.6, -.7, 'ink', .05, g)
for i in range(7): x = -19.5 + 6.5 * i; cyl(.2, 2.3, x, 5.9, 0, 'pure', g, seg=16); ball(.29, x, 5.9, 2.42, 'bras', g, seg=16); torus(.21, .05, x, 5.9, 1.95, 'rope', g, seg=20, k=6); cyl(.3, .12, x, 5.9, 0, 'bras', g, seg=18)
for i in range(6): x = -19.5 + 6.5 * i; twist([(x, 5.7, 1.95), (x + 1.7, 5.7, 1.45), (x + 3.25, 5.7, 1.28), (x + 4.8, 5.7, 1.45), (x + 6.5, 5.7, 1.95)], .085, g)
link(bpy.data.objects.new('stage', fuse(g)))
# phone on a stand made of two crates' lids and a brass lip
PX = 4.75; box(5.6, 3.0, .55, PX, 1.0, 0, 'pined', .08); box(5.0, 2.5, .4, PX, 1.0, .55, 'pine', .07); box(4.2, .16, .34, PX, .32, .95, 'bras', .05); [box(.34, .2, 6.2, PX + s * 1.1, 1.75, .9, 'pinedv', .04, None, (.09, 0, 0)) for s in (-1, 1)]; ph = phone(PX, .75, 1.0, (-.05, 0, -.17), h=8.25)
# scale, shop, crates
SX, SY, K = -4.35, 1.6, .375; proto('gbody', _gbody); proto('gpan', _gpan); proto('shop', _shop); proto('needle', _needle); proto('fl_live', _tuft); proto('chimney', _chimney); G = grp(SX, SY, 0); G.scale = [1.0] * 3; put('gbody', parent=G); NG = grp(0, -1.06, 1.5, G); put('needle', 0, 0, 0, 0, .63, NG); PN = grp(0, 0, 2.62, G); put('gpan', parent=PN)
SH = grp(0, -.55, .12, PN); SH.scale = [K] * 3; put('shop', parent=SH); put('fl_live', -1.55, -.42, .72, 0, 1, SH); put('chimney', 2.55, 3.6, RZ - .2, 0, 1, SH); VA = valance(SH, y=-2.06)
ck = .47; w = CW * ck; h = CH * ck; r = .12 + (RZ + .03) * K; names = ('reviews', 'popups', 'builder', 'translate', 'email', 'upsell', 'chat'); crates(names)
ADD = [4, 10, 16, 22, 28, 34, 40, 46]; TAPS = [78, 95, 112, 129]
B = {}      # order in the bill: reviews pop-ups pop-ups builder translate email upsell chat. place on the pan, turn
for i, (n, x, y, z, t) in enumerate((('reviews', -.62, .1, r, .04), ('popups', 2.42, -.45, .12, -.05), ('popups', .6, .08, r + h, .06), ('builder', .62, .1, r, -.03), ('translate', -2.36, -.42, .12 + h, .08), ('email', 2.38, -.45, .12 + h, .05), ('upsell', -2.4, -.45, .12, -.04), ('chat', -.55, .1, r + h, -.07))): B[i] = (put('c_' + n, x, y, z, t, ck, PN), x, y, z, t)
FALL = {2: (TAPS[3], 3.0, -4.4, .3), 7: (TAPS[0], -.95, -4.75, -.22), 4: (TAPS[2], -2.95, -4.7, .24), 5: (TAPS[1], 1.05, -4.95, -.1)}      # where they land: from the pan's centre, on the planks
# around it
proto('bay', _bay); proto('boll', _bollard); proto('coil', _coil); proto('gstand', _gstand); proto('lantern', _lantern)
put('bay', 9.0, 2.6, 0, 0, 1.25); put('boll', -8.75, -1.2, 0, .4, 1.0); GS = put('gstand', -8.75, -1.2, 1.9, 2.7, 1.0); put('coil', 8.3, -1.7, 0, -2.4, .82); put('lantern', 7.6, .1, 0, .3, 1.6)
put('teapot', 1.0, 3.6, 0, 2.8, 1.2); put('cup', 2.0, -2.9, 0, .4, 1.1)
sea(-11.5, 16, 7, 5, 62, 1.0, 11)
for n, x, y, z, s in ((3, -24, 30, 5.0, 1.0), (1, 25, 34, 10, .9), (3, -14, 9, -3.6, 1.0), (1, 6, 10, -4.2, 1.0), (2, 17, 12, -4.8, 1.0)): put(f'cl{n}', x, y, z, .1, s)
M1 = mini(1.6, 62, 3.4, .5, 'blue2', .2); M2 = mini(62, 80, 6, .62, 'pure', -.2)
def pose(f):
    W = {0: 15, 1: 29, 2: 19, 3: 39, 4: 24, 5: 45, 6: 20, 7: 22}; load = (sum(W[i] * ring(f - ADD[i] - 2, .5, .24) for i in W) - sum(W[i] * ring(f - FALL[i][0], .5, .2) for i in FALL)) / 250
    NG.rotation_euler = (0, math.radians(-135 + 270 * load), 0); PN.location.z = 3.02 - .5 * load; PN.rotation_euler = (0, .012 * (ring(f - 95, .5, .1) - ring(f - 78, .5, .1)), 0)
    for i, (o, x, y, z, t) in B.items():
        u = (f - ADD[{4: 6, 6: 4}.get(i, i)]) / 11; hide(o, u <= 0); o.scale = [max(.001, back(u, 2.2)) * ck] * 3; o.location = (x, y, z); o.rotation_euler = (0, 0, t)
        if i in FALL and f > FALL[i][0]:
            t0, x1, y1, r1 = FALL[i]; n = 15; v = min(1, (f - t0) / n); s = 1 if x1 > x else -1; b = max(0, f - t0 - n); e = .22 * math.exp(-b * .3) * abs(math.sin(b * .42)) if v >= 1 else 0
            z1 = -PN.location.z + .02; up = 1.1; zt = z + (z1 - z) * v * v + 4 * up * v * (1 - v) * (1 - v) * .9; o.location = (x + (x1 - x) * v, y + (y1 - y) * (v ** .8), zt + e); o.rotation_euler = (.55 * math.sin(pi * v), s * .5 * math.sin(pi * v), t + (r1 - t) * v)
    ph.rotation_euler.z = -.19 + .07 * smooth(f / 150)
    GS.rotation_euler.z = 2.7 + .25 * smooth((f - 60) / 8) - .2 * smooth((f - 120) / 8); VA(f, .7); M1.location.z = 3.4 + .4 * math.sin(f * .04); M2.location.z = 6 + .4 * math.sin(f * .035 + 2)
    k = smooth(f / 150); view(-93 + 4.5 * k, 9.5 - 1.0 * k, 30.6 - 1.2 * k, (.1, 0, 4.7), lens=50); focus(29.3, 3.4)
if __name__ == '__main__': run('tool', 152, pose)
