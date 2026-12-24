exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcd6ff', strength=.42, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/biendit/common.py').read()); exec(open(FD + 'room.py').read())
wall(); BB = blackboard(-3.0, 40, 4.6, 14.4, 'board'); desktop()
# ---- on the ledge of the board
proto('chalks', _chalks); put('chalks', -9.5, WY - 1.1, 4.08, 0, .95); proto('duster', _duster); put('duster', -14.2, WY - 1.0, 4.08, .08); proto('eq', _equerre); put('eq', 12.4, WY - .85, 4.1, (.12, 0, 0), 1.1)
# ---- the box, its label and the red pen
lampmat(.35); proto('pbox', _pbox); BX = grp(5.2, 4.6, 0, None, (0, 0, -.05)); put('pbox', 0, 0, 0, 0, 1, BX); LG = labgrp(BX); rrect(LBW, LBH, .16, .035, 'page', 0, 0, 0, LG, bev=0); pic(LBW - .1, LBH - .1, tex('label_bad', rough=.7), 0, 0, .038, LG)
B = _j.load(open(FD + 'lab.json')); T0 = 13; SEQ = []; t = T0
for k in marks(B):
    n = k[-1] * .80
    if k[0] == 'line':
        P = [(lx(x), ly(y), .055) for x, y in k[1]]; d = bpy.data.curves.new('s', 'CURVE'); d.dimensions = '3D'; d.bevel_depth = .034; d.bevel_resolution = 2; d.use_fill_caps = True; s = d.splines.new('POLY'); s.points.add(len(P) - 1); [setattr(a, 'co', (*b, 1)) for a, b in zip(s.points, P)]; d.materials.append(M['inkr']); o = link(bpy.data.objects.new('s', d), LG); SEQ.append(('l', t, n, o, P))
    else:
        im = bpy.data.images.load(FD + f'tex/{k[1]}.png'); asp = im.size[0] / im.size[1]; h = k[4]; w = h * asp; m, v = wipeink(k[1]); o = pic(w / 1140 * LBW, h / 1290 * LBH, m, lx(k[2] + w / 2), ly(k[3] + h / 2), .058, LG); SEQ.append(('n', t, n, o, (k[2], k[3], w, h), v))
    t += n + 1.15
T1 = t; print('pen ends', T1)
proto('pen', _pen); PEN = grp(); put('pen', 0, 0, 0, 0, 1, PEN); AX = Vector((.60, -.62, .74)).normalized(); PEN.rotation_mode = 'QUATERNION'; PEN.rotation_quaternion = AX.to_track_quat('Z', 'Y')
def tipat(f):
    """where the point of the pen is, in label units"""
    def at(s, u):
        if s[0] == 'l': P = s[4]; j = u * (len(P) - 1); i = min(int(j), len(P) - 2); a, b = P[i], P[i + 1]; q = j - i; return (a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, .07)
        x, y, w, h = s[4]; return (lx(x + w * (.03 + .94 * u)), ly(y + h * (.55 + .24 * math.sin(u * w / h * 7))), .07)
    if f < T0: a = at(SEQ[0], 0); u = smooth((f - 1) / (T0 - 1)); return (a[0] + 9 * (1 - u), a[1] + 5.5 * (1 - u), .07 + 5 * (1 - u))
    for i, s in enumerate(SEQ):
        if f <= s[1] + s[2]: return at(s, cl((f - s[1]) / s[2]))
        if i + 1 < len(SEQ) and f < SEQ[i + 1][1]: u = smooth((f - s[1] - s[2]) / (SEQ[i + 1][1] - s[1] - s[2])); a, b = at(s, 1), at(SEQ[i + 1], 0); return tuple(a[k] + (b[k] - a[k]) * u for k in (0, 1)) + (.07 + .35 * math.sin(pi * u),)
    a = at(SEQ[-1], 1); u = smooth((f - T1) / 13); return (a[0] + 2.9 * u, a[1] - .5 * u, .07 + 1.6 * u)
# ---- the exercise book in front, and what belongs to a school desk
proto('book', _open); put('book', 5.3, -5.4, 0, .05, .80)
proto('nib', _nib, 'vio'); put('nib', 1.2, -8.0, .62, (0, pi / 2 - .035, .42), 1.0)
proto('plum', _plumier); put('plum', -9.0, -5.0, 0, .08, 1.05); proto('ink', _inkb); put('ink', -5.4, 1.6, 0, .16, 1.12); proto('well', _well); put('well', -1.6, 3.2, .0, 0, 1.05)
for i, (m, c) in enumerate((('vio', 'viod'), ('redm', 'redd'), ('yel', 'yeld'), ('vio2', 'vio'))): proto(f'cah{i}', _cahier, m, f'cah{i}', cloth=c)
for i, (k, x, y, r) in enumerate(((3, 0, 0, .08), (1, .15, -.1, -.05), (2, -.1, .1, .12), (0, .1, 0, .02))): put(f'cah{k}', -12.6 + x, 6.4 + y, i * .46, r, .96)
proto('apple', _apple); put('apple', -11.8, 5.9, 1.86, .5, .98)
proto('eras', lambda g: loft2(g, 1, 1)); put('eras', -2.3, .3, 0, .35, 1.0); proto('sharp', _sharp); put('sharp', -4.3, -2.0, 0, -.35, 1.1)
proto('lant', _lantern); put('lant', 11.7, 3.4, 0, -.25, 1.12); proto('pot', _pot); put('pot', 14.6, 7.4, 0, .3, 1.15); proto('penc', _pencil, 'vio2', 5.4); put('penc', 13.2, -1.6, .2, (0, pi / 2, .5))
light('SUN', (-13, -10, 14), (0, 0, 0), 4.6, .045, '#ffdfb4'); gobo((3, 3, 4), (-13, -10, 14), 30, 34, 24, 3, 2, 1.3); light('AREA', (17, -13, 13), (4, 3, 4), 1500, 9, '#e4dcff'); light('AREA', (-4, -16, 17), (4, 6, 6), 700, 8, '#fff3e0')
def pose(f):
    for s in SEQ:
        u = cl((f - s[1]) / s[2]); s[3].hide_render = u <= 0
        if s[0] == 'l': s[3].data.bevel_factor_end = max(.001, u)
        else: s[5].default_value = u if u < 1 else 1.1
    bpy.context.view_layer.update(); PEN.location = LG.matrix_world @ Vector(tipat(f))
    k = smooth(f / 122); view(-97 + 7 * k, 14.5 - 2.5 * k, 35.5 - 4.0 * k, (.9 + .5 * k, 0, 5.4 + .1 * k), 0, 0, 43)
S.cycles.adaptive_threshold = .12; light_cheaply(); run('hook', 126, pose, step=1)   # every frame is drawn: the pen never stops moving, and in-between pictures would smear it
