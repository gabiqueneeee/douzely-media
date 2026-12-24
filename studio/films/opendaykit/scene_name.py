exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcecfa', strength=.48, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/opendaykit/common.py').read()); exec(open(FD + 'house.py').read())
# ---- playroom floor, rug, wall with a low shelf
WY = 15.5; mat('wall', '#bfe3f8', .92); mat('dado', '#fffaf0', .6, coat=.1); box(120, .5, 40, 0, WY + .25, -1, 'wall', 0); panels(-44, 44, WY - .25, 0, 5.2, 'dado', 1.9); box(90, .5, .4, 0, WY - .3, 5.2, 'dado', .08); boards(-44, 44, -16, 16, 0, 'floorb', 13, .3)
RU = tex('rug', rough=.98); RG_ = grp(0, -4.3, 0); pic(39, 19.4, RU, 0, 0, .13, RG_); box(39, 19.4, .11, 0, 0, .01, 'cl_r', .04, RG_)
# ---- the name rides on a wooden train. Letters: painted faces, wooden sides
LS = 4.7; DK = 1.72; LY = -2.6; GAP = .16
def glyph(ch, path=B8, k=3):
    """outline of a letter as clean rings: the font draws some letters with overlapping strokes, which would leave double walls. em = 1"""
    from fontTools.ttLib import TTFont; from fontTools.pens.recordingPen import DecomposingRecordingPen; import cv2
    from skimage.measure import find_contours, approximate_polygon
    f = TTFont(path); gs = f.getGlyphSet(); pen = DecomposingRecordingPen(gs); gs[f.getBestCmap()[ord(ch)]].draw(pen); im = np.zeros((1300 * k, 1000 * k), np.uint8); cur = None; C = []; T = lambda q: np.array([(q[0] + 100) * k, (900 - q[1]) * k], float)
    for op, a in pen.value:
        if op == 'moveTo': C.append([T(a[0])])
        elif op == 'lineTo': C[-1].append(T(a[0]))
        elif op == 'qCurveTo':
            q = [T(x) for x in a]; on = C[-1][-1]
            for i in range(len(q) - 1): e = q[i + 1] if i == len(q) - 2 else (q[i] + q[i + 1]) / 2; C[-1] += [(1 - t) ** 2 * on + 2 * t * (1 - t) * q[i] + t * t * e for t in np.linspace(0, 1, 13)[1:]]; on = e
        elif op == 'curveTo': p0 = C[-1][-1]; p1, p2, p3 = (T(x) for x in a); C[-1] += [(1 - t) ** 3 * p0 + 3 * t * (1 - t) ** 2 * p1 + 3 * t * t * (1 - t) * p2 + t ** 3 * p3 for t in np.linspace(0, 1, 13)[1:]]
    W_ = np.zeros((im.shape[0], im.shape[1] + 1), np.int16)   # how often the outline goes round each point: 0 = outside, anything else = ink
    for c in C:
        for p, q in zip(c, c[1:] + c[:1]):
            lo, hi = sorted((p[1], q[1])); y = np.arange(math.ceil(lo - .5), math.ceil(hi - .5))
            if len(y): x = p[0] + (q[0] - p[0]) * (y + .5 - p[1]) / (q[1] - p[1]); np.add.at(W_, (y, np.clip(np.round(x).astype(int), 0, im.shape[1])), 1 if q[1] > p[1] else -1)
    im = (np.cumsum(W_, 1)[:, :-1] != 0).astype(np.uint8) * 255
    return [np.stack([r[:-1, 1] / k - 100, 900 - r[:-1, 0] / k], 1) / 1000 for r in (approximate_polygon(q, .35) for q in find_contours(cv2.GaussianBlur(im, (0, 0), 14).astype(np.float32), 127))]
def letter(ch, m, B=.055):
    d = bpy.data.curves.new('l', 'CURVE'); d.dimensions = '2D'; d.fill_mode = 'BOTH'; d.extrude = .5; d.bevel_depth = B; d.bevel_resolution = 3; d.offset = -B * .25; R = [r * LS for r in glyph(ch)]; x0, x1 = min(r[:, 0].min() for r in R), max(r[:, 0].max() for r in R)
    for r in R:
        s = d.splines.new('POLY'); s.points.add(len(r) - 1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, r): q.co = (x - (x0 + x1) / 2, y, 0, 1)
    d.materials.append(_m(m)); o = link(bpy.data.objects.new('l', d)); o.rotation_euler = (pi / 2, 0, 0); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); me.transform(o.matrix_world); [setattr(p, 'use_smooth', True) for p in me.polygons]; me.set_sharp_from_angle(angle=.6); bpy.data.objects.remove(o); return me, x1 - x0, min(r[:, 1].min() for r in R)
WORD = 'OpenDayKit'; COL = ('sun', 'pure', 'sky', 'leaf', 'pure', 'sun', 'leaf', 'sky', 'pure', 'sun')
def side(me):
    """faces that do not look forward or back become bare wood"""
    me.materials.append(M['beech']); k = len(me.materials) - 1
    for p in me.polygons:
        if abs(p.normal.y) < .35: p.material_index = k
    return me
LL = [letter(c, 'l_' + m) for c, m in zip(WORD, COL)] if all(mat('l_' + m, {'sun': '#ffbe14', 'pure': '#fffdf8', 'sky': '#5fb8ee', 'leaf': '#45a95f'}[m], .32, coat=.35) for m in set(COL)) else 0
def wheel(g, x, r=.62):
    for y in (-1.12, 1.12): cyl(r, .34, x, y + (.17 if y > 0 else .17), r, 'tom', g, rot=(pi / 2, 0, 0), bev=.06, seg=32); cyl(r * .42, .4, x, y + .2, r, 'pure', g, rot=(pi / 2, 0, 0), bev=.04, seg=24)
def wagon(g, w, low):
    if low:
        for s in (-1, 1): box(.42, 2.0, .5, s * (w / 2 - .21), 0, DK - .5, 'beech', .08, g)
        for s in (-1, 1): box(.2, 1.9, DK - .55, s * (w / 2 - .32), 0, .35, 'beech', .05, g)
        box(w - .4, 2.0, .3, 0, 0, .28, 'beech', .06, g); wheel(g, -w / 2 + .35, .5); wheel(g, w / 2 - .35, .5)
    else: rrect(w, 2.0, .18, .5, 'beech', 0, 0, DK - .5, g, bev=.08); box(w - .5, 1.5, .45, 0, 0, DK - .92, 'skyd', .05, g); wheel(g, -w / 2 + .5, .53); wheel(g, w / 2 - .5, .53)
def engine(g):
    box(4.9, 2.1, .5, 0, 0, DK - .5, 'beech', .08, g); cyl(1.02, 2.9, -2.35, 0, DK + 1.02, 'tom', g, rot=(0, pi / 2, 0), bev=.12, seg=48); cyl(1.06, .3, -1.9, 0, DK + 1.02, 'sun', g, rot=(0, pi / 2, 0), bev=.04, seg=48); cyl(1.06, .25, -.1, 0, DK + 1.02, 'sun', g, rot=(0, pi / 2, 0), bev=.04, seg=48); cyl(.62, .12, -2.45, 0, DK + 1.02, 'pure', g, rot=(0, pi / 2, 0), bev=.03); ball(.26, -2.5, 0, DK + 1.02, 'sun', g, seg=16)
    lathe([(.36, 0), (.36, .8), (.6, 1.3), (.6, 1.55), (.42, 1.55), (.4, 1.2), (0, 1.1)], -1.55, 0, DK + 1.85, 'ink', g, 32); ball(.42, -.55, 0, DK + 2.0, 'brassy', g, seg=20)
    box(1.75, 2.1, 1.35, 1.45, 0, DK, 'skyd', .07, g); [box(.26, .26, 1.5, 1.45 + sx * .74, sy * .92, DK + 1.3, 'skyd', .05, g) for sx in (-1, 1) for sy in (-1, 1)]; box(2.4, 2.6, .3, 1.45, 0, DK + 2.75, 'tom', .12, g); put_ = ball(.42, 1.45, 0, DK + 1.95, 'skin', g, seg=20); lathe([(.44, 0), (.46, .1), (.3, .42), (0, .5)], 1.45, 0, DK + 2.05, 'ink', g, 20); [ball(.05, 1.45 - .2 + .4 * k, -.4, DK + 1.98, 'ink', g, seg=8) for k in (0, 1)]
    box(.5, 2.3, .4, -2.6, 0, .55, 'ink', .08, g); wheel(g, -1.5, .62); wheel(g, 0, .62); wheel(g, 1.6, .62)
SCL = .925; TR = grp(0, LY, .42); TR.scale = [SCL] * 3; x = 0; W = []
for i, (me, w, lo) in enumerate(LL): W.append(max(w + .16, 2.0))
tot = sum(W) + GAP * 9; x = -tot / 2 + 2.35; print('train', tot, W)
proto('eng', engine); EN = put('eng', x - 2.95, 0, 0, 0, 1, TR); HB = []
for i, (me, w, lo) in enumerate(LL):
    low = WORD[i] in 'py'; proto(f'w{i}', wagon, W[i], low); put(f'w{i}', x + W[i] / 2, 0, 0, 0, 1, TR); o = link(bpy.data.objects.new('L', side(me)), TR, (x + W[i] / 2, 0, DK + .02)); HB.append((o, x + W[i] / 2)); ball(.16, x - GAP / 2, 0, .95, 'chrome', TR, (1.6, 1, 1), 12); x += W[i] + GAP
XE = x
# ---- the track: an oval, the front straight carries the name
TK = [(-15, LY), (0, LY), (15, LY), (21, LY + .5), (24, LY + 2.5), (21, LY + 4.5), (15, LY + 5), (0, LY + 5), (-15, LY + 5), (-21, LY + 4.5), (-24, LY + 2.5), (-21, LY + .5), (-15, LY)]
P2 = dense([(a, b, 0) for a, b in TK], .5); TN = np.gradient(P2, axis=0); TN /= np.linalg.norm(TN, axis=1)[:, None]; NO = np.stack([-TN[:, 1], TN[:, 0], TN[:, 2] * 0], 1)
def band(a, b, z, m, lo=0): surf([[tuple(p + n * o + np.array([0, 0, h])) for o, h in ((a, lo), (a, z), (b, z), (b, lo))] for p, n in zip(P2, NO)], m)
for a, b, z in ((-1.75, -1.35, .42), (-.9, .9, .42), (1.35, 1.75, .42), (-1.36, -.88, .3), (.88, 1.36, .3)): band(a, b, z, 'beech' if z > .4 else 'frame', .13)
for i in range(-3, 4): box(.05, 3.52, .02, i * 5.2, LY, .415, 'frame', 0)
# ---- toys behind: shelf, house, horse, castle, bear
box(15.5, 2.8, .4, -1.2, WY - 1.9, 4.6, 'beech', .06); [box(.4, 2.8, 4.6, x, WY - 1.9, 0, 'beech_v', .05) for x in (-8.7, -1.2, 6.3)]; box(15, 2.6, .3, -1.2, WY - 1.9, .1, 'beech', .04); box(15, 2.6, .25, -1.2, WY - 1.9, 2.4, 'beech', .04)
for i in range(4): proto(f'bk{i}', _books, 10, i + 2, 2.8, 1.9)
for i, (x, z) in enumerate(((-8.3, 2.65), (-4.7, 2.65), (-.8, 2.65), (2.8, 2.65), (-8.3, .4), (2.6, .4))): put(f'bk{i % 4}', x, WY - 2.3, z)
[proto(f'c{ch}{i}', _cube, ch, m, 1.7) for i, (ch, m) in enumerate((('A', 'tom'), ('B', 'sun'), ('C', 'skyd'), ('D', 'leaf'), ('1', 'sky'), ('2', 'tom')))]
def house0(g): shell(g); sign_(g)
proto('h0', house0); proto('hl', lambda g: front(g, -1)); proto('hr', lambda g: front(g, 1)); HH = grp(-1.4, WY - 4.0, 5.0); HH.scale = [.45] * 3
for n, x in (('h0', 0), ('hl', -HW), ('hr', HW)): o = put(n, 0, 0, 0, 0, 1, HH); o.location.x = x
proto('glo', _globe); put('glo', 5.2, WY - 2.0, 5.0, .3, 1.0); proto('aba', _abacus); put('aba', -7.6, WY - 1.8, 5.0, .15, .8)
proto('hor', _horse); HR = grp(12.6, 9.4, .1, None, (0, 0, .12)); put('hor', 0, 0, 0, 0, 1.18, HR)
proto('bear', _bear); put('bear', -12.2, 8.6, 1.9, .3, 1.35); proto('stool', lambda g: (rrect(3.8, 3.4, .9, .4, 'sun', 0, 0, 1.5, g, bev=.1), [rods([[(sx * 1.5, sy * 1.3, 0), (sx * 1.2, sy * 1.0, 1.6)]], .18, 'beech_v', 10, parent=g) for sx in (-1, 1) for sy in (-1, 1)])); put('stool', -12.2, 8.9, 0)
proto('rin', _rings); put('rin', -8.0, 6.4, .1, .2, 1.05); proto('arb', _archb); proto('wed', _wedgeb); proto('ard', _archb, 'leaf')
def tow(x, y, z, L):
    for n, dx, dz, r in L: put(n, x + dx, y, z + dz, r)
tow(17.6, 5.6, 0, (('cA0', -1, 0, .1), ('cB1', 1.0, 0, -.15), ('arb', 0, 1.72, .05), ('wed', 0, 3.45, .1))); tow(-17.6, 5.6, 0, (('cC2', -1.0, 0, .2), ('cD3', 1.0, 0, -.1), ('cA0', 0, 1.72, .15), ('c14', 3.2, 0, .4)))
for i, (h, c, hr, k) in enumerate(((3.4, 'tom', 'hair1', 0), (3.6, 'skyd', 'hair2', 0), (2.2, 'sun', 'hair1', 1), (2.1, 'leaf', 'hair2', 2))): proto(f'p{i}', _peg, h, c, hr, k=k)
BU = bunt((-19, 11, 15.2), (0, 12.5, 14.6), 1.9, 14, None, 1.35) + bunt((0, 12.5, 14.6), (19, 11, 15.2), 1.9, 14, None, 1.35)
# steam: little cotton balls
PF = [ball(.8, 0, 0, 0, 'wool', None, (1.15, .8, .9), 20) for _ in range(7)]
light('SUN', (-12, -15, 15), (0, 0, 3), 3.9, .06, '#ffe4ba'); light('AREA', (20, -14, 12), (3, 0, 4), 1700, 9, '#d8e8ff')
STOP = 66
def trainx(f): u = min(1, (f + 6) / (STOP + 6)); return 34 * (1 - u) ** 2.2
def pose(f):
    TR.location.x = trainx(f); v = trainx(f) - trainx(f + 1)
    for i, (o, x) in enumerate(HB):
        t = (f - STOP - 2 - i * 3.0) / 13; h = .85 * math.sin(pi * cl(t)) if 0 < t < 1 else 0; o.location.z = DK + .02 + h; o.rotation_euler = (0, .03 * math.sin(f * 1.1 + i) * min(1, v * 3) + (.12 * math.sin(pi * 2 * cl(t)) if 0 < t < 1 else 0), 0)
    for i, b in enumerate(PF):
        a = (f + i * 9) % 63 / 63; s = min(1, v * 6); b.location = ((EN.location.x - 1.55) * SCL + trainx(f - a * 20) + a * .9 + .5 * a * math.sin(i * 2.3 + a * 5), LY + .2 * math.sin(i * 2), .42 + (DK + 3.4) * SCL + a * 3.4); b.scale = [max(.001, (.35 + 1.15 * a) * (1 - a) ** .5 * (.6 + .4 * s))] * 3; hide(b, a < .02)
    HR.rotation_euler.y = .10 * math.sin(f * .13)
    for i, o in enumerate(BU): o.rotation_euler.x = pi / 2 + .12 * math.sin(f * .1 + i * .8)
    k = smooth(f / 124); view(-94 + 7 * k, 12.5 - 1.5 * k, 41 - 2.2 * k, (0, 0, 4.0), 0, 0, 43)
S.cycles.adaptive_threshold = .14; S.cycles.diffuse_bounces = 1; light_cheaply(); run('name', 126, pose, step=1)   # every frame is drawn: the rolling letters smear when in-between frames are computed
