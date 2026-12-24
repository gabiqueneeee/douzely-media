"""Name: the letters go up on the hoarding, the crane sets the last one, the week is ticked."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe8ec', strength=.6, exposure=.3); exec(open('/home/claude/biz/tools/film/props.py').read())
FD = '/home/claude/biz/films/fivedaysite/'; exec(open(FD + 'common.py').read())
G = -9.2; box(260, 200, .3, 0, 60, G - .3, 'conc', 0); town(34, (3, 7), ((10, 15), (15, 20)), 0)
for o in list(S.collection.objects):
    if o.name.startswith(('city1', 'city2')): o.location.z = G
daylight((0, 0, 3), top=58)
# the hoarding: black boards, concrete deck, the five colours of the logo along the edge
W0 = 46; box(W0, 9, .7, 0, 1.6, -.7, 'conc2', .06); g = grp(); [box(2.96, .3, 12, -W0 / 2 + 1.5 + 3 * i, -2.7, -8.75 - 4, 'inkm', .03, g) for i in range(int(W0 / 3) + 1)]; link(bpy.data.objects.new('hoard', fuse(g))); LW = 30.6
# a rooftop sign: the letters stand on a beam that carries the five colours, like the line under the logo
BZ = 1.75; L = word('FiveDaySite', 7.6, 0, 0, 0, 'ink', .42, .6, .07, BIG); XE = L[-1][0].location.x; LW = 29.2; L[6][0].location.y = -.72   # the tail of the y hangs in front of the beam
for i, (_, k, c) in enumerate(DAYS): box(LW / 5 - .05, 1.1, .62, -LW / 2 + LW / 5 * (i + .5), .62, BZ - .62, k, .05)
for i in range(7): x = -LW / 2 + .9 + (LW - 1.8) / 6 * i; box(.34, .34, BZ - .6, x, .62, 0, 'inkm', .03); box(.9, .9, .1, x, .62, 0, 'galv2', .02)
for n, f in (('scaf', _scaf), ('cone', _cone), ('hat', _hat), ('wl', _worklight), ('bricks', _bricks), ('tick', None), ('barrow', _barrow), ('mixer', _mixer), ('hook', _hook), ('ladder', _ladder), ('sacks', _sacks)):
    if f: proto(n, f)
proto('scaf2', lambda g: _scaf(g, 4, (3.6, 7.2), 3.0, 1.6, 9.2, (1, 1), None)); put('scaf2', -7.6, 3.4, 0)
# the week, on the scaffold
CW, CHH = 13.4, 13.4 * 2 / 3 * .84; CAL = grp(-7.6, 3.0, 8.3); CAL.scale = [.82] * 3; box(CW + .5, .3, CHH + .5, 0, 0, -.25, 'ink', .05, CAL); box(CW, .1, CHH, 0, -.16, 0, 'pure', 0, CAL); box(CW, .06, 1.75, 0, -.22, CHH - 1.75, 'ink', 0, CAL); ltr('One week', 1.5, -CW / 2 + .5, -.27, CHH - 1.42, 'pure', CAL, BIG, .02, 'LEFT'); TK = []
for i, (n, k, c) in enumerate(DAYS):
    x = -CW / 2 + CW / 5 * (i + .5); box(CW / 5 - .22, .06, .24, x, -.23, CHH - 2.25, k, 0, CAL); ltr(n, 1.45, x, -.24, CHH - 3.62, 'ink', CAL, BIG, .02); fr = grp(x, -.23, .2, CAL); [box(a, .04, b, u, 0, v, 'c2', 0, fr) for a, b, u, v in ((2.3, .07, 0, 0), (2.3, .07, 0, 3.2), (.07, 3.27, -1.15, 0), (.07, 3.27, 1.15, 0))]
    proto('tick' + k, _tick, k, .98); TK.append(put('tick' + k, x, -.3, 1.83, 0, 1, CAL))
# crane on the right; the hook carries the last letter
proto('mast', lambda g: _mast(g, 23.1)); proto('jib', lambda g: _jib(g, 26, 8)); put('mast', 20.2, 1.1, G); JZ = G + 23.1; JB = put('jib', 20.2, 1.1, JZ); HK = grp(XE, .1, 0); put('hook', 0, 0, 2.6, pi / 2, 1.1, HK); CB = [cyl(.05, 1, x, 0, 3.0, 'inkm', HK, bev=0, seg=8) for x in (-.12, .12)]; SL = [tube([(0, 0, 1.35), (s * .85, 0, -.1)], .05, 'inkm', HK) for s in (-1, 1)]; TR = box(1.5, 1.0, .35, XE, 1.1, JZ + .5, 'galv2', .05)
# small things on the deck
put('cone', -17.4, -.6, 0, .2, .95); put('cone', 17.0, -1.4, 0, -.2, .9); put('hat', 15.9, -1.9, 0, .5, .95); put('wl', -18.6, 1.6, 0, .35, 1.0); put('sacks', 18.6, -1.2, 0, .1, .75)
for i, (_, k, c) in enumerate(DAYS): proto('t' + k, _tin, k); put('t' + k, 5.4 + i * 1.45 + (.1 if i % 2 else 0), -1.75 + .12 * (i % 2), 0, 0, .8)
put('bricks', -11.6, -1.3, 0, .1, .62)
PG = Pigeon(-3.4, -1.9, 0, .25, 1.35)
def pose(f):
    for i, (g, o) in enumerate(L[:-1]): t = (f - 3 - i * 4.4) / 15; hide(g, t <= 0); g.location.z = BZ + 9.5 * (1 - bounce(t)); g.scale = (1, 1, 1)
    e = smooth((f - 18) / 54); s = .055 * math.sin(f * .13) * (1 - smooth((f - 52) / 20)); z = BZ + 6.2 * (1 - e); g = L[-1][0]; g.location.z = z; g.rotation_euler = (0, s, 0); g.location.x = XE + s * -4 * (1 - e)
    up = 5.5 * smooth((f - 80) / 26); T0 = 5.6; HK.location = (g.location.x if f < 78 else XE, .1, z + T0 + up); HK.rotation_euler = (0, s if f < 80 else 0, 0); [setattr(c, 'scale', (1, 1, max(.01, JZ + .5 - HK.location.z - 3.0))) for c in CB]; [hide(o, f > 79) for o in SL]
    for i, o in enumerate(TK): pop(o, f, 26 + i * 12, 10)
    PG.pose(f, .6 * math.sin(f * .06), max(0, math.sin(f * .33)) * (f % 50 < 20), 0)
    k = smooth(f / 132); view(-95 + 6 * k, 5.4 + .8 * k, 52 - 2.5 * k, (.4, 0, 4.7), lens=45)
if __name__ == '__main__': run('name', 132, pose)
