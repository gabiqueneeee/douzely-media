exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcd6ff', strength=.46, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/biendit/common.py').read()); exec(open(FD + 'room.py').read()); exec(open(FD + 'letters.py').read())
wall(); FY = -9.2; boards(-34, 34, FY, 10.5, 0, 'desk', 9, .8)
# ---- the front of the desk: calm, for the words
box(80, .5, 16, 0, FY + .55, -16.8, 'viod', .05); box(80, .3, .3, 0, FY + .25, -1.12, 'vio', .06)
# ---- the big exercise book is the stage
proto('book', _open, 'wide', 'wide', 14.2, 11.0); put('book', 0, -1.9, 0, 0, 1.0)
LS = 6.75; W_ = 'BienDit'; LL = [letter(c, 'viog', LS, SP8, .08, .55) for c in W_]; GAP = .34; tot = sum(w for _, w, _ in LL) + GAP * 6; x = -tot / 2; HB = []; TOP = .56; LY = -1.2; print('word', tot)
for i, (me, w, lo) in enumerate(LL): me.materials.clear(); me.materials.append(M['viog']); o = link(bpy.data.objects.new('L', me), None, (x + w / 2, LY, TOP)); HB.append(o); x += w + (GAP if W_[i + 1:i + 2] != 'D' else GAP * 1.15)
# ---- the line under the name, as in the logo, drawn by the red pen
UL = [(-tot / 2 - .2 + (tot + .4) * u, -3.95 + .34 * math.sin(u * 7.6 + .4) - .25 * u, .0) for u in np.linspace(0, 1, 90)]; prof = lambda x: .13 + .52 * (1 - math.exp(-abs(x) * 2.4)) - .2 * (abs(x) / 14.2) ** 1.5
UL = [(a, b, prof(a) + .03) for a, b, _ in UL]; d = bpy.data.curves.new('u', 'CURVE'); d.dimensions = '3D'; d.bevel_depth = .13; d.bevel_resolution = 3; d.use_fill_caps = True; s_ = d.splines.new('POLY'); s_.points.add(len(UL) - 1); [setattr(a, 'co', (*b, 1)) for a, b in zip(s_.points, UL)]; d.materials.append(M['inkr']); LINE_ = link(bpy.data.objects.new('u', d))
proto('pen', _pen); PEN = grp(); put('pen', 0, 0, 0, 0, .92, PEN); PEN.rotation_mode = 'QUATERNION'
# ---- behind: map, window light, school things
MP = grp(12.8, WY - .5, 8.9); MP.scale = [.70] * 3; pic(10.2, 10.6, tex('map', rough=.7), 0, -.03, 0, MP, UP); box(10.2, .04, 10.6, 0, 0, -5.3, 'page', 0, MP); [cyl(.24, 11.2, -5.6, 0, z, 'nut', MP, rot=(0, pi / 2, 0), seg=20) for z in (5.35, -5.35)]; [ball(.33, s * 5.65, 0, z, 'nut', MP, seg=16) for s in (-1, 1) for z in (5.35, -5.35)]; rods([[(-4.4, 0, 5.4), (0, .1, 7.2), (4.4, 0, 5.4)]], .05, 'redd', 6, parent=MP)
BB = blackboard(-8.2, 10.2, 5.1, 6.9, 'board2')
proto('chalks', _chalks); put('chalks', -8.6, WY - 1.1, 4.58, 0, .95); proto('duster', _duster); put('duster', -4.6, WY - 1.0, 4.58, .08)
proto('glo', _globe); put('glo', -15.8, 6.6, 0, .2, 1.3)
for i, (m, c) in enumerate((('vio', 'viod'), ('redm', 'redd'), ('yel', 'yeld'), ('vio2', 'vio'))): proto(f'cah{i}', _cahier, m, f'cah{i}', cloth=c)
[put(f'cah{k}', -9.0 + dx, 7.2, i * .46, r, .9) for i, (k, dx, r) in enumerate(((2, 0, .05), (1, .1, -.06), (3, -.1, .08), (0, 0, -.02)))]
proto('apple', _apple); put('apple', -9.3, 6.6, 1.86, .4, 1.0); proto('pot', _pot); put('pot', -.6, 8.0, 0, .3, 1.35)
GL = lampmat(3.6); proto('pbox', _pbox); [put(f'cah{k}', 4.6 + d_, 7.6, i * .46, r, 1.0) for i, (k, d_, r) in enumerate(((1, 0, -.05), (0, .1, .04), (2, -.1, -.08), (1, .05, .05), (3, 0, .02), (0, -.1, -.04)))]; BX = grp(4.6, 7.6, 2.76, None, (0, 0, -.08)); BX.scale = [.70] * 3; put('pbox', 0, 0, 0, 0, 1, BX); LG = labgrp(BX); rrect(LBW, LBH, .16, .035, 'page', 0, 0, 0, LG, bev=0); pic(LBW - .1, LBH - .1, tex('label_good', rough=.7), 0, 0, .038, LG)
proto('lant', _lantern); put('lant', 10.6, 6.6, 0, .1, 1.15); proto('ink', _inkb, False); put('ink', 17.6, 4.2, 0, -.2, 1.35); proto('cat', _cat); CT = grp(15.2, 7.4, 0, None, (0, 0, -.35)); put('cat', 0, 0, 0, 0, 1.18, CT); proto('ruler', _ruler, 12)
proto('boat', _boat); [put('boat', x, y, .46, r, s) for x, y, r, s in ((-13.6, .9, .35, 1.0), (13.9, 1.3, -.3, 1.0))]
light('SUN', (-13, -10, 14), (0, 0, 0), 4.6, .045, '#ffdfb4'); gobo((0, 6, 6), (-13, -10, 14), 30, 38, 26, 3, 2, 1.3); light('AREA', (17, -13, 13), (4, 3, 4), 1500, 9, '#e4dcff'); light('AREA', (-4, -18, 15), (0, 0, 4), 900, 8, '#fff3e0')
DRAW, DN = 50, 40
def pose(f):
    for i, o in enumerate(HB):
        t = (f - 6 - i * 5) / 15; hide(o, t <= 0); o.location.z = TOP + 11 * (1 - bounce(t)) if t < 1 else TOP; o.rotation_euler = (0, .10 * math.sin(i * 2.1) * (1 - cl(t)), 0)
    u = cl((f - DRAW) / DN); u = .5 * u + .5 * smooth(u); LINE_.hide_render = u <= 0; d.bevel_factor_end = max(.001, u); j = u * (len(UL) - 1); i = min(int(j), len(UL) - 2); a, b = Vector(UL[i]), Vector(UL[i + 1]); p = a + (b - a) * (j - i); lift = (1 - smooth((f - DRAW + 22) / 20)); q = smooth((f - DRAW - DN - 2) / 20)
    p = p + Vector((-9, -5, 9)) * lift + Vector((13, -2, 7)) * q; PEN.location = p + Vector((0, 0, .1)); PEN.rotation_quaternion = Vector((.50 + .22 * q, -.42, .80 - .1 * q)).normalized().to_track_quat('Z', 'Y')
    CT.rotation_euler.z = -.35 + .05 * math.sin(f * .06)
    k = smooth(f / 124); view(-94 + 7 * k, 12.0 - 2.0 * k, 43.5 - 2.5 * k, (0, 0, 1.75), 0, 0, 43)
S.cycles.adaptive_threshold = .12; light_cheaply(); run('name', 132, pose)
