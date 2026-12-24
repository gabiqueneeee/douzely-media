"""Win: Monday to Friday. The website is built inside the frame, one layer a day."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe8ec', strength=.6, exposure=.3); exec(open('/home/claude/biz/tools/film/props.py').read())
FD = '/home/claude/biz/films/fivedaysite/'; exec(open(FD + 'common.py').read()); exec(open(FD + 'plot.py').read())
SX -= 6; place(); town(30, h=((2.6, 5.2), (4, 7.2)), mid=0); daylight((4, 0, 4)); light('AREA', (SX - .5, 1.2, 5.1), (SX - .5, 2.6, 1), 120, 3, '#ffd29a'); put('door', SX + 2.0, .05, .16, -1.17)
T = (2, 34, 62, 92, 118); W = Site(FX, FY)
put('bay', -2.75, 1.6, 0, -.1, .92); put('mixer', FX + 9.6, 3.6, 0, -.3, .95); put('bricks', FX + 12.6, 4.6, 0, .15, .8); put('barrow', FX + 13.4, 1.2, 0, .12, .8); put('ladder', FX + 7.35, FY - 1.3, 0, (-.16, 0, 0), .98); put('sacks', FX + 16.4, 3.4, .02, .2, .8)
for i, (k, h, a, b) in enumerate((('cob', 5.6, .10, 0), ('wh', 6.7, -.05, .05), ('y', 5.0, -.2, -.05), ('li', 7.7, .05, .1))): g = grp(-2.75, 1.6, 1.5, None, (b, a, 0)); put('ball_' + k, 0, 0, h - 1.5, i, 1.0, g); tube([(0, 0, .3), (0, 0, h - 1.55)], .02, 'rope', g)
DY = []; X0 = .3; ST = 4.72
for i, ((n, m, c), w) in enumerate(zip(DAYS, ('Words', 'Layout', 'Colour', 'Checks', 'Live'))):
    g = grp(X0 + i * ST, -5.4, 0); box(ST - .3, 1.5, .95, 0, 0, 0, 'conc2', .06, g); box(ST - .3, .06, .2, 0, -.76, .75, m, 0, g); ltr(w, .56, -ST / 2 + .4, -.77, .2, 'ink', g, S6, .02, 'LEFT'); L = grp(0, 0, .95, g); L.scale = [1] * 3; ltr(n, 2.6, 0, .1, 0, 'ink', L, BIG, .3, bev=.03); DY.append((g, L, m))
CF = [confetti(FX + q * 6.4, -.6, 6, [d[1] for d in DAYS], 66, 7 + q, .06) for q in (-1, 1)];
for c, q in zip(CF, (-1, 1)):   # nothing flies through the caption on the right
    out_ = [p for p in c['p'] if FX + q * 6.4 + math.cos(p[1]) * p[2] * 1.6 > 12.6]; c['p'] = [p for p in c['p'] if p not in out_]; [bpy.data.objects.remove(p[0]) for p in out_]
PG = Pigeon(X0 + ST * 3.95, -5.4, .95, .2, 1.1); HK = grp(FX, FY + .9, 0); proto('hook', _hook); put('hook', parent=HK); CB = cyl(.06, 1, 0, 0, 0, 'inkm', HK, bev=0, seg=8); SL = [tube([(0, 0, -1.4), (s * 4.5, 0, -4.2)], .05, 'inkm', HK) for s in (-1, 1)]
def pose(f):
    W.pose(f, T)
    for (g, L, m), t0 in zip(DY, T): t = (f - t0) / 13; hide(L, t <= 0); L.scale = (1, 1, max(.01, back(t, 2.2)))
    HK.location.z = W.pg.location.z + FZ + 13.8 + 14 * smooth((f - T[0] - 14) / 14); CB.scale.z = 30; [burst(c, f, T[4] + 3) for c in CF]
    t = cl((f - T[4] - 2) / 20); a, b = PG.p, Vector((FX + 3.4, FY + .3, FZ + FH + .5)); e = smooth(t); PG.pose(f, .5 * math.sin(f * .09), max(0, math.sin(f * .35)) * (t in (0, 1)), smooth(t * 8) * (1 - smooth((t - .85) / .15)), (b - a) * e + Vector((0, 0, 2.8 * math.sin(pi * t))))
    k = smooth(f / 170); view(-88 - 7 * k, 8.5 - 1 * k, 39.6 - 1.8 * k, (10.0, 0, 5.5), lens=45)
if __name__ == '__main__': run('win', 180, pose)
