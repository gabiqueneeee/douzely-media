"""Win: the crates you no longer need float away under small parachutes; the shop comes up, straightens, flowers open."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#7dbcf0', strength=.55, exposure=1.0, look='AgX - Punchy'); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/lightershop/common.py').read())
clouds(); heavens(top=78); daylight()
H = Hang(live=True); X0 = 9.0; H.top.location = (X0, 0, 0); proto('bay', _bay); proto('chute', _chute)
crates(('reviews', 'popups', 'email', 'upsell', 'builder', 'search', 'translate', 'chat', 'wishlist', 'bundles', 'loyalty'))
FL = [o for o in H.d.children if o.name.startswith('fl_live')][0]; DRY = put('fl_dry', -1.55, -.62, .72, 0, 1, H.d)
R1, R2 = RZ + .03, RZ + .03 + CH
KEEP = [('builder', 4.7, -3.45, 0, -.06), ('reviews', 4.6, -3.4, CH, .06)]; [put('c_' + n, x, y, z, r, 1, H.d) for n, x, y, z, r in KEEP]
# those that go: job, place on deck, turn, frame, where it drifts to (from the start point, in the world), distance it falls
GO = [('wishlist', -2.35, 1.4, R2, -.07, 10, (-19, 2, 2.5)), ('popups', 2.4, 1.4, R2, .07, 17, (10, -6, 3)), ('loyalty', 0, 1.5, R2, .05, 24, (-10.5, -5, -1.0)), ('translate', -4.8, -3.45, CH, -.05, 31, (-23, 6, -3)), ('chat', 1.9, -3.75, 0, .05, 38, (-9, -9, -6.5)), ('email', 2.5, 1.45, R1, -.04, 45, (17, -3, -6.5)), ('search', -2.45, 1.45, R1, .03, 52, (-15.5, -2, -3.5)), ('upsell', -4.9, -3.5, 0, .07, 59, (-16.5, -5, -4.5)), ('bundles', .05, 1.4, R1, .02, 66, (-8.5, -9, -4))]
CR = []
for n, x, y, z, r, t, d in GO: e = grp(); o = put('c_' + n, parent=e); c = put('chute', 0, 0, CH, .3 * t, 1, e); CR.append((e, c))
BAY = put('bay', -5.2, -3.3, 0, 0, 1.0, H.d); B2 = put('bay', -2.6, 2.6, RZ, 1, .82, H.d)
proto('bunt', lambda g: (bunting((-DX + .35, DY0 + .3, YZ - .5), (0, DY0 + .3, YZ - .55), 8, .9, g), bunting((0, DY0 + .3, YZ - .55), (DX - .35, DY0 + .3, YZ - .5), 8, .9, g), rods([[(-DX + .3, DY0 + .3, YZ - .5), (DX - .3, DY0 + .3, YZ - .5)]], .04, 'rope', 6, parent=g))); BU = put('bunt', parent=H.d)
sea(-15, 8, 8, 7, 70, 1.05, 10)
for n, x, y, z, s in ((3, -34, 40, 1, 1.0), (0, 46, 70, 2, 1.2), (4, -16, -4, -17.5, 1.0), (2, 14, -6, -18.5, 1.1), (1, 33, 4, -8, 1.0), (3, 25, -4, -13, 1.0)): put(f'cl{n}', x, y, z, .1, s)
M1 = mini(-13, 75, -7, .62, 'blue2', .25); M2 = mini(-38, 110, -9, .7, 'pure', -.2); GG = [Gull(1.1), Gull(1.0, 2), Gull(1.2, 4)]
# kite, flown from the rail
proto('kite', _kite); KT = put('kite', s=1.25); TL = [box(.62, .05, .3, 0, 0, 0, ('blue', 'pure', 'ink2')[i % 3], .02) for i in range(6)]; KS = rods([np.linspace((0, 0, 0), (0, 0, 1), 40)], .03, 'rope', 5); TS = rods([np.linspace((0, 0, 0), (0, 0, 1), 24)], .025, 'rope', 5)
def retube(o, P, r, k=5):
    P = np.asarray(P, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; A = np.cross(T, (0, 1, 0)); A /= np.linalg.norm(A, axis=1)[:, None]; B = np.cross(T, A); o.data.vertices.foreach_set('co', np.stack([P + r * (math.cos(2 * pi * j / k) * A + math.sin(2 * pi * j / k) * B) for j in range(k)], 1).reshape(-1).astype(np.float32)); o.data.update()
def level(f): u = lambda t0: ring(f - t0, .34, .2); return 1 - .8 * sum(u(g[5]) for g in GO) / 9      # what still pulls
def hz_(f): return 2.4 + 6.4 * smooth((f - 14) / 105) + 2.6 * (1 - level(f)) / .8
def pose(f):
    L = level(f); tilt = .05 * smooth(1 - f / 40) + .02 * math.sin(f * .08) * smooth((f - 40) / 40) + sum((.03 if g[1] > 0 else -.03) * math.exp(-max(0, f - g[5]) * .09) * math.sin(max(0, f - g[5]) * .34) for g in GO if f > g[5]); z = hz_(f)
    H.set(z, .9 + 2.1 * L, .02 + .96 * L, tilt, -.4 * tilt, f, 1.1); bpy.context.view_layer.update(); dk = Vector((X0, 0, z - HK))
    for (e, c), (n, x, y, zz, r, t, d) in zip(CR, GO):
        v = f - t; st = H.d.matrix_world @ Vector((x, y, zz)); c.hide_render = True
        if v <= 0: e.location = st; e.rotation_euler = (0, tilt, r); continue
        s0 = Vector((X0 + x, y, hz_(t) - HK + zz)); a = 17; u = min(1, v / a); s = 1 if d[0] > 0 else -1; P1 = s0 + Vector((d[0] * .3, min(-7.5 - y, -5.5), .3))
        if v < a: e.location = s0 + (P1 - s0) * u + Vector((0, 0, 2.6 * math.sin(pi * u * .82))); e.rotation_euler = (.35 * math.sin(pi * u), .3 * s * math.sin(pi * u), r + .4 * s * u); PZ = None
        else:
            w = v - a; q = P1 + Vector((0, 0, 2.6 * math.sin(pi * .82))); g_ = 1 - math.exp(-w / 38); sw = math.sin(w * .11 + t); e.location = q + Vector((d[0] * .95 * g_ + .5 * sw, (d[1] + 5.5) * g_, (d[2] - 1.5) * 1.0 * g_ - .03 * w)); e.rotation_euler = (.05 * math.sin(w * .09 + t), .1 * math.cos(w * .11 + t) * min(1, w / 14), r + .4 * s + .2 * s * g_)
        k = (v - a + 6) / 13; c.hide_render = k <= 0
        if k > 0: b = back(k, 1.6); c.scale = (max(.05, b), max(.05, b), max(.05, .25 + .75 * out(k)))
    BU.location.z = (YZ - .5) * (1 - (b := max(.01, back((f - 84) / 14, 1.2)))); BU.scale = (1, 1, b); BU.hide_render = f < 84
    hide(FL, f < 66); hide(DRY, f >= 66); FL.scale = [max(.3, back((f - 64) / 16))] * 3; pop(BAY, f, 74, 14); pop(B2, f, 82, 14); B2.scale = [.82 * B2.scale[0]] * 3
    for i, (x, y, zz, s) in enumerate(((-22, 20, 0, 1), (-26, 24, -1.8, 1), (38, 20, -1, -1))): GG[i].fly(f, (x + s * .14 * f, y, zz + .055 * f * (1 if i < 2 else -.3) + .5 * math.sin(f * .06 + i)), .15 if s > 0 else pi - .15)
    A = H.d.matrix_world @ Vector((DX - .3, 2.0, 1.2)); kp = Vector((19.5 + .035 * f + .5 * math.sin(f * .05), 5, 8.6 + .085 * f + .5 * math.sin(f * .07))); KT.location = kp; KT.rotation_euler = (.25, -.5 + .1 * math.sin(f * .09), .1); u = np.linspace(0, 1, 40)[:, None]; PP = np.array(A) * (1 - u) + np.array(kp) * u; PP[:, 2] -= 2.2 * (4 * u * (1 - u))[:, 0]; retube(KS, PP, .035)
    lo = KT.rotation_euler.to_matrix() @ Vector((0, 0, -2.5)); u = np.linspace(0, 1, 24); TT = np.stack([kp.x + lo.x + (1.0 * u + .45 * np.sin(u * 7 - f * .16)) , kp.y + lo.y + 0 * u, kp.z + lo.z - 3.6 * u], 1); retube(TS, TT, .025)
    for i, o in enumerate(TL): o.location = TT[int(3 + i * 3.8)]; o.rotation_euler = (0, .5 * math.sin(f * .16 + i), .3)
    M1.location.z = -7 + .5 * math.sin(f * .04); M2.location.z = -9 + .5 * math.sin(f * .035 + 2)
    k = smooth(f / 132); view(-86 - 5 * k, 5 - 4.5 * k, 60 + 22 * k, (0, 0, 1.4 + 9.9 * k), lens=46)
if __name__ == '__main__': run('win', 138, pose)
