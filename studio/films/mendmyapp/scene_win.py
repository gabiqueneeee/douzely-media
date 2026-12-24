exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#e3ecf4', strength=.42, exposure=.22); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/mendmyapp/common.py').read()); stock('basketd', 'ring', 'hook', 'leashB', 'leashR', 'c_ana', 'c_ben', 'c_x', 'c_y', 'tball', 'bone', 'bowl', 'bowlB', 'tin', 'tin2', 'bag', 'bagB', 'rplant', 'rplantO', 'toolbox', 'tagp', 'cone', 'coil', 'key', 'ladder', 'sdO', 'pad', 'shk', 'hatW', 'mug', 'toolboxB', 'ladderB', 'bowlS', 'coilK')
# ---- the same hall next morning, another wall: the lockers of the residents. Left: calm wall for the words
WY = 9.6; NX, NZ = 7, 4; CX, BZ = 5.0, .95; X0 = CX - NX * LW / 2
def hall(g): tiles(g, -24, 26, -8, 10, 2.); box(60, .8, 24, 0, WY + .4, 0, 'wallu', 0, g); dado(g, -26, 26, WY, 4.6)
proto('hall', hall); put('hall'); proto('lockbox', _lockbox, NX, NZ); FY = WY - .15 - LD; put('lockbox', CX, FY, BZ)
NM = ['Ben', 'Lena', 'Tomas', 'Mina', 'Hugo', 'Iris', 'Noah', 'Zoe', 'Theo', 'Lok', 'Kim', 'Eva', 'Jules', 'Priya', 'Sam', 'Nora', 'Otto', 'Mei', 'Leo', 'Ines', 'Max', 'Ada', 'Finn', 'Rosa', 'Yann', 'Ella', 'Omar']
AC, AR = 1, 1; r = random.Random(5); DO = []; k = 0; IT = ('tball', 'bone', 'bowl', 'bowlB', 'tin', 'tin2', 'bag', 'bagB', 'rplant')
for c in range(NX):
    for z in range(NZ):
        ana = (c, z) == (AC, AR); n = 'Ana' if ana else NM[k]; k += not ana; proto('ld' + n, _lockdoor, n); x, zz = X0 + c * LW + .11, BZ + z * LH + .11; d = grp(x, FY - .02, zz); put('ld' + n, parent=d)
        DO.append((d, c, z, r.uniform(1.75, 2.15), ana)); m = x + LW / 2 - .1; fl = zz
        put(('c_ana' if ana else KN_) if (KN_ := r.choice(('c_x', 'c_y', 'c_ben'))) else 0, m + r.uniform(-.1, .1), FY + 1.45, fl + 1.35, (-.12, r.uniform(-.08, .08), r.uniform(-.1, .1)), 1.05 if ana else .92)
        if ana: put('bone', m - .35, FY + .75, fl + .03, .5, .8); put('tin', m + .62, FY + .95, fl, 0, .95)
        else: a, b = r.sample(IT, 2); [put(q, m + s * r.uniform(.45, .6), FY + r.uniform(.6, 1.0), fl + (.42 * .9 if q == 'tball' else 0), r.uniform(0, 3), dict(rplant=.34, bowl=.75, bowlB=.75).get(q, .9)) for q, s in ((a, -1), (b, 1))]
ZT = BZ + NZ * LH + .39
put('rplant', X0 + 1.2, FY + 1, ZT, .4, .55); put('hatW', X0 + 9.4, FY + 1.0, ZT, .3, .85); proto('cart1', lambda g: carton(3.0, 1.6, 1.3, 'wood3', 'wood', parent=g)); put('cart1', X0 + 4.6, FY + 1.0, ZT, .08); put('coilK', X0 + 13.4, FY + 1.0, ZT, .4, .8); put('rplant', X0 + 16.6, FY + 1, ZT, 1, .5)
# ---- left, under the words
kx = -9.6; box(6.6, .22, .55, kx, WY - .28, 6.0, 'oakw', .06); [put('hook', kx - 2.6 + i * 1.75, WY - .4, 6.25) for i in range(4)]; put('leashB', kx - 2.6, WY - .6, 6.3); put('leashR', kx + .9, WY - .6, 6.3); TG = put('tagp', kx - .85, WY - .75, 6.35, 0, 1.15)
put('rplant', -15.6, 7.6, 0, 1, 1.35); bk = grp(-11.6, 4.6, 0, None, (0, 0, .1)); put('basketd', parent=bk, s=1.25); dg = Dog(-6.6, 1.5, 0, .30, 1.45); put('bowlS', -9.7, .2, .02, 0, 1.1)
# ---- the mender's things, right
lad = put('ladderB', 15.4, 3.6, 0, -.42, 1.0); put('toolboxB', 9.2, 2.3, 0, -.22, 1.05); put('coilK', 4.6, .8, .02, 2.5, 1.0); put('sdO', 6.6, -1.2, .2, (pi / 2, 0, 1.1), .62); put('umb', 14.6, 7.6, 0, 0, 1.0) if 0 else None
# ---- one key, one ball
AX, AZ = X0 + AC * LW + .11, BZ + AR * LH + .11; LK = Vector((AX + (LW - .22) * .82, FY - .1, AZ + (LH - .22) * .22)); KY = grp(); kq = grp(0, 0, 0, KY, (0, 0, pi / 2)); put('key', -1.55 * 1.8, 0, 0, 0, 1.8, kq); BL = put('tball', 0, 0, 0, 0, 1.15)
def liner(g): w, h = LW - .2, LH - .2; box(w, .04, h, 0, LD - .16, 0, 'linw', 0, g); [box(.03, LD - .3, h, s * w / 2, LD / 2 - .1, 0, 'linw', 0, g) for s in (-1, 1)]; [box(w, LD - .3, .03, 0, LD / 2 - .1, z, 'linw', 0, g) for z in (0, h)]
mat('linw', '#fff3da', .5, emit=.12); proto('liner', liner); LI = put('liner', AX + LW / 2 - .11, FY, AZ - .01); IB = box(LW - .40, .03, LH - .40, (LW - .22) / 2, .105, .08, 'linw', .01, [d for d, *_, a in DO if a][0])
IL = light('AREA', (AX + 1.2, FY + .9, AZ + LH - .35), (AX + 1.2, FY + .9, 0), 10, 1.2, '#ffd9a0').data
light('SUN', (-12, -11, 13), (0, 4, 3), 4.6, .05, '#ffe6c4'); light('AREA', (18, -13, 12), (4, 4, 4), 1300, 9, '#cfe0ff')
SHUT = {(c, z): 7 + (NX - 1 - c) * 5.2 + (NZ - 1 - z) * 2.6 for c in range(NX) for z in range(NZ)}      # the wave runs from top right to bottom left
KT, OP, BT = 58, 82, 88
def pose(f):
    for d, c, z, a, ana in DO:
        t = (f - SHUT[(c, z)]) / 9; v = a * (1 - (t * t if t < 1 else 1)) if t > 0 else a; v += .03 * math.sin(f * .2 + c + z) * (t < 0)
        if t > 1: v = .16 * math.exp(-(t - 1) * 2.2) * abs(math.sin((t - 1) * 4.2))
        if ana and f > OP: v = 1.95 * back((f - OP) / 15, 1.1)
        d.rotation_euler.z = -v
    u = smooth((f - KT) / 15); s = 1 - u; KY.location = LK + Vector((-4.5 * s, -9 * s - .12, 4.6 * s + 1.2 * math.sin(pi * u))); KY.rotation_euler = (.4 * s, (pi / 2) * smooth((f - KT - 16) / 6), .7 * s); hide(KY, f < KT or f > OP + 1); KY.scale = [cl((f - KT + 1) / 5) * (1 - .0 * s)] * 3
    hide(LI, f < 60); hide(IB, f < 60); IL.energy = 260 * smooth((f - OP) / 10)
    # the ball rolls out, drops, and hops over to the dog
    P = [(BT, AX + 1.1, FY + .5, AZ + .5), (BT + 5, AX + .8, FY - .6, AZ + .5), (BT + 12, AX - .6, FY - 3.0, .5), (BT + 19, AX - 2.2, 2.0, .5), (BT + 24, -4.6, .5, .5), (BT + 30, -4.9, -.1, .5)]; hop = (0, 0, 1.6, .7, 0); g = f; hide(BL, f < BT - 6)
    if f <= BT: BL.location = P[0][1:]
    for i, (a, b) in enumerate(zip(P, P[1:])):
        if a[0] <= f <= b[0] or (i == 4 and f > b[0]): w = cl((f - a[0]) / (b[0] - a[0])); BL.location = [p + (q - p) * w for p, q in zip(a[1:], b[1:])]; BL.location.z = (a[3] + (b[3] - a[3]) * w * w) if i == 1 else a[3] + (b[3] - a[3]) * w + 4 * hop[i] * w * (1 - w)
    BL.rotation_euler = (.25 * f * (f > BT), .1 * f, 0)
    j = f - OP - 4; e = smooth(j / 6); dg.pose(f, nod=.10 * math.sin(f * .2) * e - .12 * (1 - e), turn=(.75 * math.sin(pi * cl((f - 6) / 44)) ** .7 + .6 * smooth((f - 60) / 8) * (1 - smooth((f - BT - 20) / 8))), tilt=.22 * smooth((f - 58) / 8) * (1 - e), wag=.35 + .65 * e, hop=.55 * abs(math.sin(j * .33)) * (0 < j < 28.5), perk=e)
    TG.rotation_euler = (0, .32 * math.exp(-max(0, f - 50) / 22) * math.sin((f - 50) * .26) * (f > 50) + .02 * math.sin(f * .1), 0)
    c = smooth(f / 119); view(-80 - 7 * c, 9.5 - 1.0 * c, 35 - 1.8 * c, (.1 - .1 * c, 4, 6.3), 0, 0, 42)
light_cheaply(); run('win', 120, pose)
