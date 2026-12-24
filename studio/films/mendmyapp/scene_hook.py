exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#8fa9c9', strength=.2, exposure=.45); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/mendmyapp/common.py').read()); stock('basketd', 'sleeper', 'pad', 'shk', 'ring', 'knob', 'lever', 'bbase', 'bbar', 'hook', 'leashO', 'leashB', 'leashR', 'umb', 'c_ana', 'c_ben', 'c_x', 'c_y', 'tball', 'bone', 'bowlB', 'rplant', 'lampw', 'bush', 'toolbox', 'tagp')
# ---- the hall of a small building at night. Left: the front door, six locks. Right: the side door
WY = 10.; FX, FW, FH = -1.0, 5.4, 10.2; SX, SW_, SH_ = 10.2, 5.0, 9.8; TOP = 24
mat('walln', '#7f97ad', .92); mat('hedge2', '#245240', .8); mat('inkd', '#12294a', .4, coat=.3); mat('inkd2', '#1d3a61', .45, coat=.2)
def hall(g):
    tiles(g, -24, 24, -8, 10, 2.)
    for a, b, z0 in ((-26, FX - FW / 2, 0), (FX + FW / 2, SX - SW_ / 2, 0), (SX + SW_ / 2, 26, 0), (FX - FW / 2, FX + FW / 2, FH), (SX - SW_ / 2, SX + SW_ / 2, SH_)): box(b - a, .8, TOP - z0, (a + b) / 2, WY + .4, z0, 'walln', 0, g)
    for a, b in ((-26, FX - FW / 2 - .55), (FX + FW / 2 + .55, SX - SW_ / 2 - .55), (SX + SW_ / 2 + .55, 26)): dado(g, a, b, WY, 4.6)
    for x, w, h in ((FX, FW, FH), (SX, SW_, SH_)): q = grp(x, WY - .1, 0, g); frame(q, w, h, 'steelb3', 0, .55, 1.3)
    box(SW_ + 1, 3.2, .25, SX, WY + 1.4, -.1, 'conc', .05, g)
proto('leashY', _leash, 'brass2', 3.4); proto('umbN', _umb); proto('hall', hall); put('hall')
# outside: a yard at night
sky(((0, '#6f93c4'), (.12, '#45679c'), (.4, '#22385f'), (1, '#0f1e3c')), y=70, top=40, power=.75); box(60, 40, .1, 8, 31, -.35, 'pathm', 0)
ball(1.5, 13.6, 60, 13.4, 'moonm', None, seg=28); proto('bushn', _bush, 6, 1.4, 2.4, 1500, ('hedge', 'hedge2', 'hedge')); put('bushn', 17.5, 25, -.3, -.12, (1.8, 1, 1.5)); put('bushn', 4.5, 27, -.3, .1, (1.4, 1, 1.3)); box(40, .4, 5.4, 8, 34, -.3, 'steeld', .05); [box(.5, .7, 6.2, x, 33.8, -.3, 'steeld', .06) for x in range(-6, 26, 4)]
# ---- front door: shut, and how
fd = grp(FX - FW / 2 + .04, WY + .02, .08); proto('fdoor', _door, FW - .08, FH - .12, 'inkd', ((.05, .36), (.52, .93)), None, 2, 'inkd2'); put('fdoor', parent=fd)
plate(None, 'p_login', 4.3, 1.5, FX, WY - .25, FH + 1.45); put('lampw', FX, WY - .1, FH + 3.1)
RX = FX + FW / 2; bolts = []
for z in (8.6, 6.6, 1.1): g = grp(RX - 1.15, WY - .30, z); put('bbase', parent=g); bolts.append(put('bbar', parent=g)); box(.42, .5, .62, RX + .3, WY - .85, z - .31, 'chrome', .06)
put('knob', RX - .75, WY - .28, 4.85, 0, 1.1); BRZ = 4.0; [(box(.5, .22, 1.3, x, WY - .42, BRZ - .65, 'iron2', .05), box(.5, .8, .24, x, WY - .75, BRZ - .62, 'iron2', .05), box(.5, .2, .8, x, WY - 1.1, BRZ - .62, 'iron2', .05)) for x in (FX - 2.0, FX + 1.55)]
bar = grp(FX - .2, WY - .75, 0); box(6.4, .42, .72, 0, 0, 0, 'steelb3', .08, bar); [box(.55, .44, .74, -2.6 + i * 1.3, 0, -.01, 'ink', .06, bar) for i in range(5)]
kp = grp(FX - FW / 2 - 1.55, WY - .3, 6.7, None, UP); rrect(1.35, 2.0, .14, .22, 'ink3', 0, 0, 0, kp, bev=.05); pic(1.2, 1.86, tex('keypad', emit=.12, rough=.4), 0, 0, .226, kp); mat('kled', '#ff7a12', .4, emit=2); ball(.12, 0, 1.18, .12, 'kled', kp, seg=14)
pl = grp(FX + .3, WY - .5, 7.62); sk = put('shk', 0, 0, 0, 0, 1.45, pl); put('pad', 0, 0, 0, 0, 1.45, pl); box(2.0, .1, .5, FX + .1, WY - .28, 7.62, 'chrome', .04)
# ---- side door: opens into the hall, orange, hinge on the right
sd = grp(SX + SW_ / 2 - .05, WY + .05, .08); q = grp(0, 0, 0, sd, (0, 0, pi)); proto('sdoor', _door, SW_ - .1, SH_ - .1, 'orange', ((.05, .34), (.50, .93)), None, 2, 'orangeg'); put('sdoor', parent=q); put('lever', SW_ - .85, .26, 4.7, pi, 1, q); put('lever', SW_ - .85, -.26, 4.7, 0, 1, q)
plate(None, 'p_data', 3.6, 1.3, SX, WY - .25, SH_ + 1.35); mat('warnl', '#ff7a12', .4, emit=.3); proto('lampo', _lampb, 'warnl'); put('lampo', SX, WY - .1, SH_ + 2.9)
# ---- card cabinet between the doors, all drawers out
CX, CY = 4.85, 8.15; proto('cab', _cab, 4.1, 7.6, 4); put('cab', CX, CY); D_ = []
for i, (n, o) in enumerate((('d_names', .75), ('d_addr', 1.7), ('d_codes', 1.15), ('d_mess', .45))): proto('dr' + n, _drawer, n, 3.7, 1.65, i + 2); z = .42 + 1.9 * (3 - i); D_.append((put('dr' + n, CX, CY - 1.32, z), o, z))
put('rplant', CX + .2, CY + .1, 8.15, .5, .62)
# ---- left side under the words, and the floor
kx = -8.6; box(6.6, .22, .55, kx - .4, WY - .28, 6.0, 'oakw', .06); [put('hook', kx - 2.8 + i * 1.6, WY - .4, 6.25, 0, 1.0) for i in range(4)]; put('leashY', kx - 2.8, WY - .6, 6.3); put('leashB', kx - 1.2, WY - .6, 6.3); put('leashR', kx + .4, WY - .6, 6.3); put('ring', kx + 2.0, WY - .7, 6.45, 0, .95)
bk = grp(-8.8, 3.4, 0, None, (0, 0, .12)); put('basketd', parent=bk, s=1.35); proto('hs', _head, True, False); proto('ear', _ear); sl = put('sleeper', 0, .1, .6, 0, 1.35, bk); h = put('hs', -1.15, -1.3, 1.08, (0, .1, -.35), 1.3, bk); ears = [put('ear', q * .44, .05, .84, 0, (q, 1, 1), h) for q in (-1, 1)]
put('bowlB', -4.9, 2.0, .02, .2, 1.0); put('tball', -12.6, 1.2, .42, 1); put('bone', -5.6, .2, .02, .5, 1.0); put('umb', -4.8, 8.4, 0, 0, 1.0); put('rplant', -14.2, 8.0, 0, 1, 1.35)
box(7.0, 3.2, .1, FX, 7.0, .01, 'felt', .05); box(6.4, 2.6, .02, FX, 7.0, .105, 'sky2', .01)
# ---- cards that go out. A few already lie outside
KN = ('c_ana', 'c_x', 'c_ben', 'c_y'); r = random.Random(11); FL = []
for i in range(19): k = r.randrange(4); FL.append((put(KN[i % 4], 0, 0, 0, 0, r.uniform(.62, .8)), 50 + i * 3.4, (CX + r.uniform(-1.2, 1.2), CY - 1.9 - .5 * D_[k][1], D_[k][2] + 1.5), (SX + r.uniform(-1.4, .9), WY + .3, r.uniform(3.4, 8.2)), (SX + r.uniform(-4, 4), 26, r.uniform(2, 11)), r.uniform(0, 6), r.uniform(-1, 1)))
for i, (x, y, a) in enumerate(((8.6, 13, .4), (11.6, 15.2, -.7), (9.6, 17.5, 1.2))): put(KN[i + 1], x, y, -.24, (-pi / 2, 0, a), .9)
tex('c_ana', rough=.7).node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0; mhc = picmat(FD + 'tex/c_ana.png', .42, .7); proto('chero', _rec, 'c_ana'); PRO['chero'] = PRO['chero'].copy(); [PRO['chero'].materials.__setitem__(i, mhc) for i, m_ in enumerate(PRO['chero'].materials) if m_.name.startswith('pic')]; H_ = put('chero')      # the one we can read
# ---- light
def L_(k, loc, tgt, e, size, col): return light(k, loc, tgt, e, size, col).data
L_('SPOT', (FX, 3.5, 16.5), (FX, 9.0, 4.0), 7600, 1.25, '#ffd9a6'); L_('AREA', (CX, 2.5, 15), (CX, 8, 4), 700, 3, '#ffd9a6'); L_('AREA', (-15, -13, 14), (-4, 6, 3), 1500, 9, '#9fc0ff'); L_('AREA', (-9, 1.5, 13), (-9, 5, 0), 420, 4, '#ffd7a8')
MO = L_('AREA', (SX + .4, 19, 10), (SX - 3.5, 3, 0), 100, 5, '#9cc0ff'); L_('SUN', (12, 40, 26), (10, 20, 0), 1.3, .1, '#a9c6ff'); OL = L_('AREA', (SX - .5, 6.2, 12.6), (SX + .5, 9.5, 5), 100, 2.4, '#ff9a3c')
KL, WL = (M[k].node_tree.nodes['Principled BSDF'].inputs for k in ('kled', 'warnl'))
def pose(f):
    for i, b in enumerate(bolts): t = f - 5 - i * 7; b.location.x = -.34 + 1.10 * smooth(t / 5)
    t = f - 26; bar.location.z = BRZ - .36 + 5.2 * (1 - bounce(t / 13)) if t > 0 else BRZ - .36 + 5.2; bar.rotation_euler.y = .16 * (1 - smooth(t / 9))
    t = f - 40; sk.location.z = .62 * (1 - smooth(t / 3)); pl.rotation_euler.y = .16 * math.sin(t * .8) * math.exp(-max(0, t) / 7) * (t > 0)
    g = smooth((f - 43) / 2); c = lin('#63e39a') if g > .5 else lin('#ff7a12'); KL['Base Color'].default_value = KL['Emission Color'].default_value = c; KL['Emission Strength'].default_value = 1.5 + 3 * g
    o = f - 46; k = back(o / 20, .9) if o > 0 else 0; sd.rotation_euler.z = 1.92 * k + .035 * math.sin(f * .16) * smooth((o - 18) / 10); MO.energy = 2600 * cl(k); OL.energy = 420 * cl(k); WL['Emission Strength'].default_value = .15 + 5.5 * cl(k)
    for i, (d, op, z) in enumerate(D_): t = f - 44 - 4 * i; d.location.y = CY - 1.32 - op * (back(t / 13, 1.2) if t > 0 else 0) - .05 * (i == 1)
    for o_, t0, a, b, c_, p, w in FL:
        u = (f - t0) / 46; hide(o_, u <= 0 or u >= 1); 
        if not 0 < u < 1: continue
        if u < .55: v = u / .55; q = 1 - v; m = ((a[0] + b[0]) / 2 - .4, 5.2, max(a[2], b[2]) + 1.4); P_ = [q * q * x + 2 * q * v * y + v * v * z for x, y, z in zip(a, m, b)]
        else: v = (u - .55) / .45; P_ = [x + (y - x) * v for x, y in zip(b, c_)]; P_[2] += 1.2 * math.sin(pi * v)
        o_.location = P_; e = smooth(u * 4); o_.rotation_euler = (-.5 * e + .55 * math.sin(f * .13 + p) * e, .35 * math.sin(f * .1 + p * 2) * e + .3 * w * e, (.5 * w + .5 * math.sin(f * .09 + p)) * e)
    u = (f - 62) / 57; hide(H_, u <= 0)
    if u > 0: v = 1 - (1 - cl(u)) ** 2.2; a, m, b = (CX - .2, 5.4, 7.6), (4.2, -1, 9.5), (1.25, -7.2, 5.0); q = 1 - v; H_.location = [q * q * x + 2 * q * v * y + v * v * z for x, y, z in zip(a, m, b)]; H_.scale = [.8 + .9 * smooth(u * 1.4)] * 3; H_.rotation_euler = (-.12 + .22 * math.sin(f * .07), -.07 + .07 * math.sin(f * .09), .10 + .9 * (1 - v) + .10 * math.sin(f * .06))
    sl.scale = (1.35, 1.35, 1.35 * (1 + .02 * math.sin(f * .11))); p = smooth((f - 60) / 6) * (1 - smooth((f - 100) / 10)); [setattr(e, 'rotation_euler', (0, q * -.5 * p * (q > 0), 0)) for q, e in zip((-1, 1), ears)]
    c = smooth((f - 34) / 78); view(-95 + 7 * c, 8.2 + 1.4 * c, 35 - 1.5 * c, (-1.7 + 2.9 * c, 4, 6.55), 0, 0, 44)
light_cheaply(); run('hook', 126, pose)
