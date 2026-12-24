exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#fff0c8', strength=.55, exposure=.3, look='AgX - Punchy'); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/bestbits/common.py').read())
"""the picture of the site's home page, built: a long wave, three pieces cut out of it, three phones"""
WY = 7; box(140, .4, 70, 0, WY + .2, -25, 'wally', 0); rrect(60, 14, 1.2, .6, 'nut', 0, .6, -.6, bev=.14)
# ---- the ribbon, taut in front of a black rail; it comes off a big spool on the left
RW = 2.0; ZR = 11.35; U = RW / (176 / 42); X0 = -11.04; rx = lambda bar: X0 + bar * U      # one bar = U units
taut = tex('taut', rough=.55); BITS = ((22, 31), (35, 44), (48, 57)); PH = [(rx(a) + rx(b)) / 2 for a, b in BITS]; print('phones at', PH, 'piece', 9 * U)
RX0 = -7.6; box(34, .5, 2.7, RX0 + 17, .95, ZR - 1.35, 'ink', .08); [box(34, .56, .12, RX0 + 17, .95, ZR + z, 'brs', .03) for z in (1.22, -1.34)]
[cyl(.16, .3, x, .72, ZR + z, 'chrome', rot=UP, seg=18) for x in np.arange(RX0 + .45, 22, 3.1) for z in (-1.16, 1.12)]; box(.7, .7, ZR - 1.2, RX0 + .8, 1.5, 0, 'ink', .08); box(1.9, 1.9, .3, RX0 + .8, 1.5, 0, 'ink', .08)
def seg(a, b):
    w = (b - a) * U; g = grp(rx(a) + w / 2, .6, ZR); surf([[((i - .5) * w, 0, (j - .5) * RW) for j in (0, 1)] for i in (0, 1)], taut, g, .035, lambda i, j: ((a + (b - a) * i) / 84, j)); return g
cuts = [0] + [q for ab in BITS for q in ab] + [84]; KEEPS = [seg(a, b) for a, b in zip(cuts[::2], cuts[1::2])]; PCS = [seg(a, b) for a, b in BITS]
R_ = 2.3; SX_, SY_ = X0 + .02, .6 + R_; surf([[(SX_ + R_ * math.sin(t), SY_ - R_ * math.cos(t), ZR + (j - .5) * RW) for j in (0, 1)] for t in np.linspace(0, -2 * pi, 73)], taut, None, 0, lambda i, j: ((84 - 27 * i / 72) / 84, j))
for z in (-RW / 2 - .26, RW / 2 + .08): cyl(R_ + .55, .16, SX_, SY_, ZR + z, 'sun' if 0 else 'ink', seg=80, bev=.05); torus(R_ + .5, .05, SX_, SY_, ZR + z + .16, 'brs', k=6, seg=80)
cyl(.7, .16, SX_, SY_, ZR + RW / 2 + .22, 'coral', seg=32, bev=.05); cyl(.3, ZR - 1.2, SX_, SY_, 0, 'chrome', seg=24); cyl(1.5, .35, SX_, SY_, 0, 'ink', seg=48, bev=.08)
# ---- three phones on a long stand
PZ = .75; H = 9.0; rrect(18.4, 3.0, .6, .62, 'ink', PH[1], .1, 0, bev=.12); box(17.4, .5, .28, PH[1], -.95, .6, 'ink', .06); CP = [clipphone(n, x, .1, PZ, H, k) for n, x, k in zip(('c0', 'c1', 'c2'), PH, (6, 7, 5))]; NW = (5, 6, 4)
# ---- the scissors
SG, op = scissors('coral', 4.4, 2.7); SG.rotation_euler.y = pi; SG.scale = [.95] * 3
# ---- yes: a coral disc with a tick for each phone
def _yes(g): q = grp(0, 0, 0, g, UP); cyl(1.02, .28, 0, 0, 0, 'coral', q, seg=56, bev=.07); rods([[(-.46, -.02, .33), (-.12, -.38, .33), (.52, .4, .33)]], .12, 'pure', 10, parent=q); [ball(.12, a, b, .33, 'pure', q, seg=12) for a, b in ((-.46, -.02), (-.12, -.38), (.52, .4))]
proto('yes', _yes); YS = [put('yes', x + 1.5, -.72, PZ + 1.25) for x in PH]
# ---- things on the bench
proto('mugK', _mug, 'pure'); put('mugK', -13.6, -2.2, 0, 2.6, 1.15); proto('cans', _cans, 'ink', 'coral'); put('cans', -8.6, -2.6, 1.0, (-1.45, 0, .25), 1.1); proto('snake', _snake, 3, 'ink', 13, 3.6); put('snake', -4.0, 1.6, 0, .4, 1.4); proto('tb', _tapebox); put('tb', -4.5, -1.9, 0, .2, .85); put('tb', -4.4, -1.85, .43, -.15, .8)
proto('micY', _mic, 'pure'); proto('micb', lambda g: (cyl(1.1, .2, 0, 0, 0, 'ink', g, seg=40, bev=.05), cyl(.13, 1.2, 0, 0, .2, 'chrome', g, seg=14))); put('micb', -14.0, 2.4, 0, 0, 1.2); put('micY', -14.0, 2.4, 4.4, (.1, .1, .2), 1.3)
light('SUN', (-9, -13, 16), (0, 0, 4), 3.4, .1, '#fff0d8'); light('AREA', (18, -13, 11), (4, 0, 5), 1300, 9, '#fff2da')
CUT = (14, 38, 62); SX = [None]
def pose(f):
    for i, (g, x) in enumerate(zip(PCS, PH)):
        t0 = CUT[i] + 8; t = (f - t0) / 15; z = ZR; y = .6
        if t > 0: u = cl(t); y = .6 - .2 * smooth(u / .3); z = ZR - 5.0 * u ** 1.9
        g.location = (x, y, z); hide(g, t >= 1); lit = f - (t0 + 13); G, show = CP[i]; show(-1 if lit < 0 else min(NW[i], lit // 9)); G.location.z = PZ - (.16 * math.sin(pi * cl((lit + 2) / 8)) if lit > -2 else 0)
        pop(YS[i], f, CUT[i] + 44, 10) if 1 else None
    ks = [(CUT[i] - 9 + d, rx(b)) for i, ab in enumerate(BITS) for d, b in zip((0, 9), ab)]; ks = [(-20, rx(20))] + [(t, x) for t, x in ks] + [(CUT[2] + 16, rx(76)), (999, rx(76))]
    for (t0, a), (t1, b) in zip(ks, ks[1:]):
        if t0 <= f < t1: SG.location = (a + (b - a) * smooth((f - t0 - 2) / max(1, min(10, t1 - t0) - 2)), .35, ZR + 2.5); break
    s = min([abs(f - t) for t, _ in ks[1:-2]] + [9]); op(.09 + .26 * smooth(s / 5)); SG.location.z += 6 * smooth((f - CUT[2] - 14) / 14)
    k = smooth(f / 149); view(-93.5 + 6 * k, 6.5 + 1.5 * k, 44.5 - 2 * k, (1.0 + .3 * k, 0, 8.75), 0, 0, 44)
S.cycles.adaptive_threshold = .12; daycolours(-.1); light_cheaply(); run('win', 150, pose)
