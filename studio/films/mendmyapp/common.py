"""MendMyApp film: the caretaker's building. Materials and models shared by the four shots. A model is built once, fused into one mesh, then placed with put().
Orange means: open to someone it should not be open to (as in the app), and it is the colour of the mender's own tools."""
import numpy as np
FD = '/home/claude/biz/films/mendmyapp/'; BLACK = FD + 'fonts/black.ttf'; A7 = FD + 'fonts/a7.ttf'
exec(open(FD + 'helpers.py').read())
for n, a in dict(ink=('#0f1e33', .45, 0, 0, .25), inkg=('#12243d', .2, 0, 0, .7), ink2=('#22364f', .55), ink3=('#33475f', .5, 0, 0, .15), orange=('#ff7a12', .42, 0, 0, .25), orangeg=('#ff7c14', .2, 0, 0, .7), oranged=('#dd6208', .55), enamel=('#fbfaf4', .18, 0, 0, .7), card=('#fdfcf8', .75), paper2=('#e1e6ea', .8), sheet2=('#f5f7f8', .7),
                 steelb=('#8fa8bd', .42, 0, 0, .2), steelb2=('#7b96ad', .42, 0, 0, .2), steelb3=('#a8bccd', .45, 0, 0, .15), steeld=('#5b7489', .5), box=('#c6d1da', .4, 0, 0, .3), wallu=('#b9c8d4', .92), walll=('#6f8aa1', .5, 0, 0, .2), wallr=('#93a9bb', .6), conc=('#aeb9c1', .9), conc2=('#98a5ae', .9),
                 chrome=('#d6dce1', .14, 1), iron2=('#6d7984', .35, .9), brass2=('#d9a742', .2, 1), brassd=('#a87a26', .35, 1), rubber=('#15181c', .75), cream=('#f3ead8', .7), tile1=('#dfe5ea', .28, 0, 0, .35), tile2=('#3d556d', .28, 0, 0, .35), leafa=('#3f8a55', .55), leafb=('#7fbf6a', .55), leafc=('#2f7348', .55), clay=('#c98f66', .8), lit=('#ffd58a', .5, 0, 5), ledw=('#dff3ff', .4, 0, 3.), ledg=('#63e39a', .4, 0, 4.), moonm=('#e6efff', .5, 0, 2.4),
                 fur=('#f6efe2', .85), tan=('#b8743a', .85), nose=('#17130f', .25, 0, 0, .6), eye=('#0d0b0a', .06, 0, 0, 1), tongue=('#e88a86', .5), rug=('#c9542a', .95), tennis=('#d3e04b', .9), red2=('#d8442e', .5), sky2=('#7fb2d9', .5), felt=('#2f4660', .95), wic=('#c99a5e', .7), wic2=('#a87842', .7), coff=('#3a2113', .2), rope=('#ece2cc', .85), hedge=('#1d4334', .8), pathm=('#8b9db0', .8)).items(): mat(n, *a)
def grain(name, c1, c2, sc=(1, 9, 9), rough=.5, coat=0, dist=1.2):
    """two-tone material with streaks: wood"""
    m = mat(name, c1, rough, coat=coat); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sc; no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1; no.inputs['Detail'].default_value = 3; no.inputs['Distortion'].default_value = dist; cr = N('ShaderNodeValToRGB')
    oi = N('ShaderNodeObjectInfo'); ad = N('ShaderNodeVectorMath'); vs = N('ShaderNodeVectorMath'); vs.operation = 'SCALE'; vs.inputs[0].default_value = (37, 11, 23); L(oi.outputs['Random'], vs.inputs['Scale']); L(tc.outputs['Object'], ad.inputs[0]); L(vs.outputs[0], ad.inputs[1]); L(ad.outputs[0], mp.inputs[0])
    cr.color_ramp.elements[0].position = .32; cr.color_ramp.elements[0].color = lin(c2); cr.color_ramp.elements[1].position = .68; cr.color_ramp.elements[1].color = lin(c1); L(mp.outputs[0], no.inputs['Vector']); L(no.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
grain('ply', '#dcb381', '#bf8d57', (.3, 5, 5), .45, .1); grain('oakw', '#c98f55', '#a26a36', (.35, 5, 5), .42, .12); grain('oakv', '#c98f55', '#a26a36', (5, 5, .35), .45, .1); grain('walnut', '#7a4c2e', '#4c2d1a', (.35, 5, 5), .4, .15)
_P = {}
def tex(n, **k):
    key = n + str(sorted(k.items()))
    if key not in _P: _P[key] = picmat(FD + f'tex/{n}.png', **k)
    return _P[key]
C = lambda pts, n=6: [(max(0, a), b) for a, b in curve(pts, n)]
UP = (pi / 2, 0, 0)
def plate(g, img, w, h, x, y, z, m='enamel', t=.1, bolts=True, rough=.3):
    """printed plate on a wall, facing -Y; x z = centre"""
    q = grp(x, y, z, g, UP); rrect(w, h, min(w, h) * .09, t, m, 0, 0, 0, q, bev=.03); pic(w * .97, h * .95, tex(img, rough=rough), 0, 0, t + .003, q)
    if bolts: [ball(.055, s * (w / 2 - .14), 0, t, 'brass2', q, (1, 1, .5), 10) for s in (-1, 1)]
    return q
# ---------- the dog: soft shapes melted together
def sculpt(blobs, parent, m='fur', vox=.05, it=8, paint=None):
    """blobs: (x, y, z, rx, ry, rz[, turn x, turn y, turn z]); paint = [(material, test(x, y, z))]"""
    V, F = [], []; n, k = 14, 20
    for b in blobs:
        x, y, z, a, c, d = b[:6]; R = Euler(b[6:9] if len(b) > 6 else (0, 0, 0)).to_matrix(); o = len(V)
        for i in range(n + 1):
            for j in range(k): t, p = pi * i / n, 2 * pi * j / k; v = R @ Vector((a * math.sin(t) * math.cos(p), c * math.sin(t) * math.sin(p), -d * math.cos(t))); V.append((v.x + x, v.y + y, v.z + z))
        F += [(o + i * k + j, o + i * k + (j + 1) % k, o + (i + 1) * k + (j + 1) % k, o + (i + 1) * k + j) for i in range(n) for j in range(k)]
    t = mesh(V, F, m); r = t.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; s = t.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = it; bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t); me.materials.clear(); me.materials.append(_m(m)); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if paint:
        [me.materials.append(_m(q)) for q, _ in paint]
        for p in me.polygons:
            for i, (_, f) in enumerate(paint):
                if f(*p.center): p.material_index = i + 1
    return link(bpy.data.objects.new('dog', me), parent)
def furmat(name, spots, a='#f6efe2', b='#b8743a'):
    """white fur with soft-edged tan patches: spots = [(centre, radii)] in model coordinates"""
    m = mat(name, a, .85); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 5; L(tc.outputs['Object'], no.inputs['Vector']); last = None
    for c, r in spots:
        s = N('ShaderNodeVectorMath'); s.operation = 'SUBTRACT'; L(tc.outputs['Object'], s.inputs[0]); s.inputs[1].default_value = c; d = N('ShaderNodeVectorMath'); d.operation = 'DIVIDE'; L(s.outputs[0], d.inputs[0]); d.inputs[1].default_value = r; l = N('ShaderNodeVectorMath'); l.operation = 'LENGTH'; L(d.outputs[0], l.inputs[0])
        if last: q = N('ShaderNodeMath'); q.operation = 'MINIMUM'; L(last, q.inputs[0]); L(l.outputs['Value'], q.inputs[1]); last = q.outputs[0]
        else: last = l.outputs['Value']
    w = N('ShaderNodeMath'); w.operation = 'MULTIPLY_ADD'; L(no.outputs[0], w.inputs[0]); w.inputs[1].default_value = .22; L(last, w.inputs[2]); mr = N('ShaderNodeMapRange'); mr.inputs[1].default_value = 1.07; mr.inputs[2].default_value = 1.13; L(w.outputs[0], mr.inputs[0]); cr = N('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = lin(b); cr.color_ramp.elements[1].color = lin(a); L(mr.outputs[0], cr.inputs[0]); L(cr.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); return m
furmat('furh', [((.34, -.45, .62), (.34, .75, .42)), ((0, .55, .7), (.75, .5, .55))]); furmat('furb', [((.25, .75, 1.0), (.62, .62, .45))]); furmat('furs', [((.75, .1, .8), (.62, .72, .5))]); furmat('furt', [((0, .1, 0), (.4, .42, .4))], '#fdfcf8')
def cap_(p, q, r0, r1, n=6): return [(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, p[2] + (q[2] - p[2]) * i / n) + (r0 + (r1 - r0) * i / n,) * 3 for i in range(n + 1)]
def _head(g, asleep=False, happy=True):
    sculpt([(0, 0, .52, .60, .56, .52), (0, -.15, .36, .50, .46, .36), (0, -.50, .26, .30, .40, .24), (0, -.62, .20, .24, .24, .16), (-.2, -.52, .20, .16, .26, .16), (.2, -.52, .20, .16, .26, .16)], g, 'furh', .045, 7)
    ball(.125, 0, -.905, .36, 'nose', g, (1.15, .8, .85), 18)
    for s in (-1, 1):
        if asleep: tube([(s * .15, -.50, .56), (s * .25, -.525, .51), (s * .35, -.44, .56)], .025, 'nose', g)
        else: ball(.105, s * .245, -.475, .56, 'eye', g, (1, .75, 1.1), 18); ball(.03, s * .245 + .035, -.56, .60, 'card', g, seg=8)
    if happy: tube([(-.17, -.80, .17), (-.07, -.87, .13), (0, -.89, .17), (.07, -.87, .13), (.17, -.80, .17)], .018, 'nose', g)
    if happy: ball(.10, .02, -.80, .07, 'tongue', g, (.85, .8, 1.15), 14)
def _ear(g): sculpt([(0, -.02, -.02, .17, .20, .15), (.10, -.06, -.16, .10, .23, .20, 0, -.35, 0), (.16, -.12, -.34, .07, .20, .20, 0, -.2, 0), (.17, -.18, -.50, .06, .13, .13)], g, 'tan', .035, 6)
def _dogbody(g):
    L = [(0, -.16, 1.45, .50, .44, .62), (0, .10, 1.12, .55, .56, .66), (0, .38, .72, .66, .66, .60), (0, -.18, 1.95, .33, .33, .45, .15, 0, 0)]
    for s in (-1, 1): L += cap_((s * .30, -.36, 1.25), (s * .31, -.52, .12), .20, .145) + [(s * .31, -.62, .11, .165, .24, .12), (s * .52, .22, .44, .27, .50, .42), (s * .60, -.20, .11, .17, .32, .12)]
    sculpt(L, g, 'furb', .055, 7)
    torus(.36, .062, 0, -.20, 2.02, 'orangeg', g, (.22, 0, 0), 40, 10); cyl(.13, .035, 0, -.60, 1.80, 'brass2', g, rot=(pi / 2 - .1, 0, 0), seg=20); torus(.05, .015, 0, -.59, 1.95, 'brass2', g, (0, pi / 2, 0), 16, 6)
def _tail(g): sculpt([(0, .55 * u + .18 * u * u, .75 * u ** 1.35, .125 - .06 * u, .125 - .06 * u, .125 - .055 * u) for u in np.linspace(0, 1, 9)], g, 'furt', .035, 5)
class Dog:
    """sitting dog, looks to -Y; about 3 tall"""
    def __init__(s, x, y, z=0, rot=0, k=1, happy=True):
        proto('dogb', _dogbody); proto('dogh' + str(happy), _head, False, happy); proto('dogt', _tail); proto('ear', _ear)
        s.g = grp(x, y, z, None, (0, 0, rot)); s.g.scale = [k] * 3; put('dogb', parent=s.g); s.h = grp(0, -.24, 2.12, s.g); put('dogh' + str(happy), parent=s.h); s.t = grp(0, .92, .55, s.g); put('dogt', parent=s.t)
        s.e = [put('ear', q * .44, .05, .84, 0, (q, 1, 1), s.h) for q in (-1, 1)]; s.z = z
    def pose(s, f, nod=0, turn=0, tilt=0, wag=1., hop=0, perk=0):
        s.h.rotation_euler = (nod, tilt, turn); s.t.rotation_euler = (0, 0, .75 * wag * math.sin(f * .85)); s.g.location.z = s.z + hop
        for q, e in zip((-1, 1), s.e): e.rotation_euler = (0, q * (-.55 * perk - .35 * hop + .03 * math.sin(f * .3)), 0)
def _sleeper(g):
    sculpt([(.35, .25, .55, 1.15, .82, .62), (1.05, .05, .5, .72, .72, .56), (-.35, .15, .55, .72, .62, .55), (-.75, -.25, .45, .45, .45, .4)] + cap_((-.45, -.55, .3), (.45, -.82, .3), .18, .15), g, 'furs', .06, 8)
    torus(.36, .06, -.86, -.32, .62, 'orangeg', g, (.5, .9, .3), 32, 8)
def _basket(g, w=4.2, d=3.2, h=1.15):
    """low woven dog basket with a cushion"""
    r = random.Random(3); n = 7; t = np.linspace(0, 2 * pi, 144, endpoint=False); low = lambda a: h * (1 - .38 * np.exp(-((np.angle(np.exp(1j * (a + pi / 2)))) / .55) ** 2))
    P = [[], []]
    for k in range(n): f = .86 + .14 * k / n; q = .05 * np.sin(24 * t + pi * k); P[k % 3 == 1].append(np.stack([(w / 2 * f + q) * np.cos(t), (d / 2 * f + q) * np.sin(t), .08 + low(t) * k / (n - 1)], 1))
    for i in (0, 1): rods(P[i], .115, ('wic', 'wic2')[i], 7, True, g)
    for ph in (0, pi): rods([np.stack([(w / 2 + .04 + .07 * np.cos(20 * t + ph)) * np.cos(t), (d / 2 + .04 + .07 * np.cos(20 * t + ph)) * np.sin(t), .16 + low(t) + .06 * np.sin(20 * t + ph)], 1)], .1, 'wic', 7, True, g)
    ball(1, 0, 0, .35, 'felt', g, (w * .43, d * .43, .34), 32)
# ---------- locks and keys
def _pad(g, m='brass2', w=1.0, sh=True):
    """padlock, front to -Y, shackle feet at z = 0 (body hangs below)"""
    h = w * .92; q = grp(0, 0, -h / 2, g, UP); rrect(w, h, w * .16, w * .36, m, 0, 0, -w * .18, q, bev=w * .06); cyl(w * .1, .03, 0, .06 * w, w * .18, 'ink', q, seg=20, bev=0); box(w * .07, w * .24, .03, 0, -w * .08, w * .18, 'ink', 0, q); torus(w * .17, w * .02, 0, .02 * w, w * .185, 'brassd', q, k=6, seg=28)
def _shackle(g, w=1.0): a = np.linspace(0, pi, 20); rods([np.concatenate([[[w * .3, 0, -.12 * w]], np.stack([w * .3 * np.cos(a), 0 * a, w * .34 + w * .3 * np.sin(a)], 1), [[-w * .3, 0, -.12 * w]]])], w * .072, 'chrome', 10, parent=g)
def _key(g, m='brass2', L=1.5):
    """key along +X from the bow; flat side to -Y"""
    q = grp(0, 0, 0, g, UP); torus(L * .17, L * .055, 0, 0, 0, m, q, k=8, seg=28); cyl(L * .045, L * .8, L * .2, 0, 0, m, q, rot=(0, pi / 2, 0), seg=12); poly([(L * .72, 0), (L * .98, 0), (L * .98, -L * .19), (L * .92, -L * .19), (L * .92, -L * .11), (L * .86, -L * .11), (L * .86, -L * .22), (L * .78, -L * .22), (L * .78, -L * .13), (L * .72, -L * .13)][::-1], L * .05, m, 0, 0, -L * .025, q, bev=.008); cyl(L * .07, L * .05, L * .25, 0, 0, m, q, rot=(0, pi / 2, 0), seg=14)
def _ring(g, n=4):
    torus(.42, .035, 0, 0, -.42, 'chrome', g, UP, 32, 6); r = random.Random(n)
    for i in range(n): a = (i - (n - 1) / 2) * .38; q = grp(.42 * math.sin(a) * .8, -.03 * i, -.80 + .06 * abs(i - 1.5), g, (0, pi / 2 + a * .7, 0)); _key(grp(.22, 0, 0, q), ('brass2', 'chrome')[i % 2], r.uniform(1.0, 1.35))
def _tagk(g, img, m='orange'): q = grp(0, 0, 0, g, UP); rrect(.62, 1.0, .1, .06, m, 0, -.75, 0, q, bev=.015); tube([(0, 0, .03), (0, -.3, .03)], .02, 'rope', q)
def boltbase(g):
    """sliding bolt, slides along X; fixed part"""
    rrect(1.9, .62, .08, .08, 'chrome', 0, 0, 0, grp(0, 0, 0, g, UP), bev=.02); [box(.2, .34, .5, x, -.2, -.25, 'chrome', .05, g) for x in (-.55, .35)]; [ball(.05, x, -.08, z, 'iron2', g, seg=8) for x in (-.82, .82) for z in (-.2, .2)]
def boltbar(g): cyl(.13, 1.9, -.95, -.22, 0, 'brass2', g, rot=(0, pi / 2, 0), seg=18, bev=.03); cyl(.075, .42, -.1, -.22, 0, 'brass2', g, rot=(pi / 2, 0, 0), seg=12); ball(.14, -.1, -.66, 0, 'brass2', g, seg=14)
def chain(pts, g, r=.16, m='chrome'):
    P = dense(pts, r * 1.45)
    for i in range(len(P) - 1): d = Vector(P[i + 1]) - Vector(P[i]); o = torus(r, r * .27, *((P[i] + P[i + 1]) / 2), m, g, k=6, seg=16); o.scale = (1.25, .8, 1); o.rotation_euler = (d.to_track_quat('X', 'Z') @ Euler((pi / 2 * (i % 2), 0, 0)).to_quaternion()).to_euler()
def _lampb(g, m='ledw'):
    """bulkhead lamp over a door"""
    cyl(.62, .22, 0, 0, 0, 'ink3', g, rot=UP, seg=32, bev=.05); ball(.46, 0, -.2, 0, m, g, (1, .75, 1), 24); [torus(.47, .04, 0, -.2, 0, 'ink3', g, (pi / 2, 0, a), 32, 6, .5).scale for a in ()]; rods([dense([(-.5 * math.cos(a), -.2, -.5 * math.sin(a)), (-.4 * math.cos(a), -.58, -.4 * math.sin(a)), (0, -.68, 0), (.4 * math.cos(a), -.58, .4 * math.sin(a)), (.5 * math.cos(a), -.2, .5 * math.sin(a))], .06) for a in (0, pi / 2)], .035, 'ink3', 6, parent=g)
# ---------- doors and hall
def _door(g, w, h, m, panels_=((.08, .42), (.50, .92)), glass=None, cols=2, m2=None):
    """door leaf, hinge edge at x = 0, leaf to +X, both faces panelled, bottom at z = 0"""
    box(w, .32, h, w / 2, 0, 0, m, .05, g); cw = (w - .4 * (cols + 1)) / cols
    for a, b in panels_:
        for c in range(cols):
            for s in (-1, 1): box(cw, .07, (b - a) * h, .4 + cw / 2 + c * (cw + .4), s * .175, a * h, m2 or m, .06, g); box(cw - .42, .07, (b - a) * h - .42, .4 + cw / 2 + c * (cw + .4), s * .215, a * h + .21, m, .06, g)
def frame(g, w, h, m, y=0, t=.55, d=.5): [box(t, d, h + t, x, y, 0, m, .06, g) for x in (-w / 2 - t / 2, w / 2 + t / 2)]; box(w + 2 * t + .3, d + .12, t, 0, y - .03, h, m, .07, g)
def _knob(g, m='brass2'): lathe(C([(.34, 0), (.34, .05), (.1, .1), (.09, .3), (.3, .42), (.34, .58), (.22, .72), (0, .75)], 4), 0, 0, 0, m, g, 24, UP)
def _lever(g, m='brass2'): rrect(.34, 1.1, .16, .07, m, 0, 0, 0, grp(0, 0, 0, g, UP), bev=.02); rods([dense([(0, 0, .12), (0, -.34, .12), (.18, -.42, .12), (.95, -.42, .1)], .06)], .085, m, 8, parent=g); cyl(.06, .03, 0, -.05, -.3, 'ink', g, rot=UP, seg=12, bev=0)
def tiles(g, x0, x1, y0, y1, s=2., ms=('tile1', 'tile2'), z=0):
    r = random.Random(5); ix = int((x1 - x0) / s); iy = int((y1 - y0) / s); [box(s - .045, s - .045, .2, x0 + s * (i + .5), y0 + s * (j + .5), z - .2 + r.uniform(-.012, .012), ms[(i + j) % 2], .03, g) for i in range(ix) for j in range(iy)]; box(x1 - x0, y1 - y0, .1, (x0 + x1) / 2, (y0 + y1) / 2, z - .22, 'steeld', 0, g)
def dado(g, x0, x1, y, h, m='walll', step=1.15):
    n = max(1, round((x1 - x0) / step)); st = (x1 - x0) / n
    for i in range(n): box(st - .05, .2, h - .5, x0 + st * (i + .5), y - .06, .35, m, .06, g)
    box(x1 - x0, .42, .55, (x0 + x1) / 2, y - .12, 0, 'ink3', .06, g); box(x1 - x0, .46, .22, (x0 + x1) / 2, y - .14, h - .2, 'ink3', .07, g)
def _cab(g, w=4.0, h=6.6, n=4):
    """card cabinet: open box, drawers are separate"""
    d = 2.6; box(w, .15, h, 0, d / 2, .3, 'steeld', .03, g); [box(.18, d, h, s * (w / 2 - .09), 0, .3, 'steelb', .05, g) for s in (-1, 1)]; dh = h / n
    for i in range(n + 1): box(w, d, .16, 0, 0, .3 + dh * i - (.08 if i else 0), 'steelb', .05, g)
    box(w + .2, d + .15, .3, 0, 0, h + .28, 'steelb3', .08, g); box(w - .2, d - .3, .32, 0, 0, 0, 'ink3', .04, g)
def _drawer(g, img, w=3.6, h=1.45, sd=1, n=13):
    """front face at y = 0, box goes back (+Y); cards stand inside"""
    d = 2.3; box(w, .16, h, 0, 0, 0, 'steelb', .05, g); q = grp(0, -.08, h * .60, g, UP); rrect(w * .66, w * .66 * 260 / 900 + .12, .05, .05, 'brass2', 0, 0, 0, q, bev=.015); pic(w * .63, w * .63 * 260 / 900, tex(img, rough=.7), 0, 0, .054, q)
    rods([dense([(-.42, -.06, h * .20), (-.36, -.3, h * .17), (.36, -.3, h * .17), (.42, -.06, h * .20)], .06)], .06, 'chrome', 8, parent=g); [box(.08, d, h * .72, s * (w / 2 - .14), d / 2, .06, 'steelb2', .02, g) for s in (-1, 1)]; box(w - .3, d, .06, 0, d / 2, .06, 'steelb2', 0, g); box(w - .3, .08, h * .7, 0, d - .04, .06, 'steelb2', .02, g)
    r = random.Random(sd)
    for i in range(n): y = .25 + i * (d - .45) / n; o = box(w - .55, .035, h * r.uniform(.78, .98), r.uniform(-.06, .06), y, .1, r.choice(('card', 'card', 'cream', 'paper2')), .01, g, (r.uniform(-.13, .02), r.uniform(-.02, .02), 0)); (i % 4 == 1) and box(.55, .04, .2, r.uniform(-1.2, 1.2), y - .05, h * .95, r.choice(('orange', 'sky2', 'brass2')), .01, g)
def _rec(g, img, w=2.0, bend=.12):
    """record card, upright, centre at the origin, print to -Y, a little bent"""
    h = w * 680 / 1080; n = 8; R = [[((i / n - .5) * w, -bend * (2 * (i / n - .5)) ** 2 * w * .5 + bend * w * .17 + .05 * (j - .5) * math.sin(i), (j - .5) * h) for j in (0, 1)] for i in range(n + 1)]
    surf(R, tex(img, rough=.7), g, 0, lambda i, j: (i / n, j)); surf([[(a, b + .012, c) for a, b, c in r] for r in R], 'card', g)
def _umb(g): 
    lathe([(.62, 0), (.68, .05), (.72, 2.2), (.78, 2.26), (.7, 2.26), (.64, .3), (0, .3)], 0, 0, 0, 'steeld', g, 28)
    for x, y, rx, ry, m, h in ((-.2, 0, .04, -.14, 'brass2', 4.6), (.22, .1, -.03, .12, 'ink', 4.9), (.05, -.2, .06, .02, 'sky2', 4.4)):
        q = grp(x, y, .35, g, (rx, ry, 0)); lathe(C([(.03, 0), (.1, .3), (.24, 1.9), (.2, 2.9), (.06, 3.2)], 4), 0, 0, 0, m, q, 12); a = np.linspace(0, pi, 12); rods([np.concatenate([[[0, 0, 3.1]], np.stack([.22 - .22 * np.cos(a), 0 * a, h - .5 + .22 * np.sin(a)], 1)])], .055, 'oakw', 8, parent=q)
def _leash(g, m='orange', L=3.4):
    """dog lead hanging from a hook at the origin"""
    rods([dense([(0, -.12, .02), (-.22, -.16, -.5), (-.3, -.16, -L * .55), (-.05, -.16, -L * .85), (.2, -.16, -L * .55), (.16, -.16, -.5), (.02, -.12, .02)], .07)], .055, m, 6, parent=g); rods([dense([(-.02, -.18, 0), (.32, -.2, -.6), (.42, -.2, -L * .8), (.36, -.2, -L)], .07)], .05, m, 6, parent=g); torus(.1, .03, .36, -.2, -L - .08, 'chrome', g, UP, 16, 6)
def _hook(g): rrect(.3, .62, .08, .06, 'brass2', 0, 0, 0, grp(0, 0, 0, g, UP), bev=.015); rods([dense([(0, -.03, .1), (0, -.3, .02), (0, -.42, .2)], .05)], .05, 'brass2', 6, parent=g)
def _pic(g, img, w, h, m='ink', t=.18): box(w, t, h, 0, 0, -h / 2, m, .04, g); pic(w - .3, h - .3, tex(img, rough=.5), 0, -t / 2 - .004, 0, g, UP)
def _leafs(g, pts, s=.17, sd=3, ms=('leafa', 'leafb', 'leafc')):
    q = random.Random(sd); V, F, I = [], [], []
    for c, n in pts:
        n = Vector(n).normalized(); t = n.cross(Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1, 1)))).normalized(); b = n.cross(t); c = Vector(c); up = n * s * .5; k = len(V); e = s * q.uniform(.75, 1.3); V += [tuple(c - t * e), tuple(c - b * e * .5 + up * .5), tuple(c + t * e + up), tuple(c + b * e * .5 + up * .5)]; F.append((k, k + 1, k + 2, k + 3)); I.append(q.choice((0, 0, 1, 2)))
    o = mesh(V, F, ms[0], g); [o.data.materials.append(M[m]) for m in ms[1:]]; o.data.polygons.foreach_set('material_index', I)
def _bush(g, w=6, d=1.4, h=2.4, n=1500, ms=('leafa', 'leafb', 'leafc'), s=.24):
    q = random.Random(4); box(w * .94, d * .8, h * .93, 0, 0, 0, ms[2], .2, g); P = []
    for i in range(n): f = q.random(); x, z = q.uniform(-w / 2, w / 2), q.uniform(0, h); P.append(((x, -d / 2 * q.uniform(.9, 1.1), z), (q.uniform(-.5, .5), -1, .3)) if f < .7 else ((x, q.uniform(-d / 2, d / 2), h * q.uniform(.97, 1.04)), (0, -.3, 1)))
    _leafs(g, P, s, 2, ms)
def _rubberplant(g, pot='enamel', s=1, n=15):
    """big-leaved plant in a pot"""
    lathe([(.62, 0), (.68, .04), (.86, 1.25), (.92, 1.3), (.84, 1.3), (.78, 1.1), (0, 1.1)], 0, 0, 0, pot, g, 32); r = random.Random(7); S_ = []
    for i in range(n):
        a = i * 2.4; z = 1.7 + i * .23; e = 1.05 - .4 * i / n; q = grp(.08 * math.cos(a), .08 * math.sin(a), z, g, (0, 0, a)); up = .55 + .5 * i / n; k = 7; surf([[(.18 + 1.25 * e * u, w * .42 * e * math.sin(pi * min(1, u * .96 + .02)) ** .8, up * e * u - .75 * e * u * u + .07 * abs(w)) for w in (-1, -.5, 0, .5, 1)] for u in [j / k for j in range(k + 1)]], ('leafa', 'leafc', 'leafb')[i % 3], q, .025); S_.append([(0, 0, z), (.2 * math.cos(a), .2 * math.sin(a), z + .02)])
    rods([[(0, 0, 1.0), (.05, .02, 3), (0, 0, 1.8 + n * .23)]] + S_, .05, 'leafc', 6, parent=g)
# ---------- lockers. Hinge on the left, front face to -Y
LW, LH, LD = 2.55, 2.75, 2.1
def _lockbox(g, nx, nz):
    W_, H_ = nx * LW, nz * LH; box(W_ + .3, .15, H_ + .2, 0, LD, -.1, 'steeld', 0, g)
    for i in range(nx + 1): box(.16, LD, H_ + .3, -W_ / 2 + i * LW, LD / 2, -.15, 'steelb2', .03, g)
    for k in range(nz + 1): box(W_ + .16, LD + .05, .16, 0, LD / 2 - .025, k * LH - .08, 'steelb2', .02, g)
    box(W_ + .5, LD + .3, .34, 0, LD / 2 - .02, H_ + .05, 'steelb3', .1, g); box(W_ + .2, LD - .1, .7, 0, LD / 2, -.8, 'ink3', .06, g); [box(W_ - .1, .05, LH - .16, 0, LD - .1, k * LH + .08, 'orangein', 0, g) for k in range(nz)]
mat('orangein', '#ff8420', .6, emit=.35)
def _lockdoor(g, name):
    w, h = LW - .22, LH - .22; box(w, .13, h, w / 2, 0, 0, 'steelb', .05, g); box(w - .16, .05, h - .16, w / 2, .075, .08, 'orange', .02, g); [box(w * .5, .05, .07, w / 2, -.075, h * .80 + i * .17, 'steeld', .02, g) for i in range(3)]
    q = grp(w * .5, -.065, h * .50, g, UP); rrect(1.42, .66, .06, .04, 'brass2', 0, 0, 0, q, bev=.012); pic(1.34, 1.34 * 220 / 520, tex('n_' + name, rough=.6), 0, 0, .044, q); cyl(.17, .08, w * .82, -.06, h * .22, 'chrome', g, rot=UP, seg=20, bev=.02); box(.035, .02, .16, w * .82, -.15, h * .22 - .08, 'ink', 0, g)
    [cyl(.05, .3, 0, .0, z, 'chrome', g, seg=10) for z in (.35, h - .65)]
def _tball(g, r=.42): ball(r, 0, 0, 0, 'tennis', g, seg=28); a = np.linspace(0, 2 * pi, 60, endpoint=False); rods([np.stack([r * 1.0 * np.cos(a) * np.cos(.45 * np.sin(2 * a)), r * np.sin(a) * np.cos(.45 * np.sin(2 * a)), r * np.sin(.45 * np.sin(2 * a))], 1)], r * .06, 'card', 6, True, g)
def _bowl(g, m='orangeg'): lathe(C([(.0, .02), (.75, 0), (.8, .06), (.62, .5), (.66, .54), (.56, .5), (.5, .2), (0, .18)], 3), 0, 0, 0, m, g, 36); ball(.5, 0, 0, .22, 'walnut', g, (1, 1, .4), 20)
def _bone(g, m='cream'): cyl(.13, 1.0, -.5, 0, .2, m, g, rot=(0, pi / 2, 0), seg=14); [ball(.21, x, y, .2, m, g, seg=14) for x in (-.55, .55) for y in (-.14, .14)]
def _tin(g, m='sky2'): cyl(.5, 1.05, 0, 0, 0, m, g, seg=32, bev=.05); cyl(.53, .22, 0, 0, 1.0, 'chrome', g, seg=32, bev=.04); cyl(.507, .5, 0, 0, .28, 'card', g, seg=32, bev=0); q = grp(0, -.515, .53, g, (0, 0, 0)); _b = grp(0, 0, -.1, q); _b.scale = (.5, .06, .5); _bone(_b, 'orange')
def _bag(g, m='red2'): sculpt([(0, 0, .6, .6, .38, .6), (0, 0, .3, .62, .4, .3), (0, 0, 1.15, .42, .3, .2)], g, m, .05, 6); torus(.22, .05, 0, 0, 1.38, m, g, UP, 20, 8)
# ---------- the breaker box: 3 people x 4 switches, like the app
def _brk(g, w=6.6, h=7.6):
    """grey steel box with a plate, strip and the little people. Front to -Y, bottom left = origin centre x"""
    box(w, 1.0, h, 0, .5, 0, 'box', .14, g); box(w + .25, .35, h + .25, 0, .9, -.12, 'steelb', .1, g); box(w - .5, .08, h - .5, 0, -.02, .25, 'box', .06, g); q = grp(0, -.065, h - .95, g, UP); rrect(3.5, .86, .06, .05, 'card', 0, 0, 0, q, bev=.015); pic(3.36, 3.36 * 230 / 1000, tex('strip', rough=.6), 0, 0, .054, q)
    for s in (-1, 1): o = cyl(.2, .1, s * (w / 2 - .55), -.05, h - .95, 'chrome', g, rot=UP, seg=20, bev=.03); box(.3, .03, .06, s * (w / 2 - .55), -.155, h - .98, 'ink', 0, g, (0, .7 * s, 0))
    pic(4.75, 4.75 * 150 / 1600, tex('heads', rough=.6), .62, -.068, h - 1.78, g, UP)
    for k, n in enumerate(('stranger', 'other', 'owner')): pic(1.0, 1.0, tex('w_' + n, rough=.6), -w / 2 + .85, -.068, h - 2.95 - k * 1.72, g, UP)
    for x in (-1.6, 0, 1.6): cyl(.3, 1.6, x, .5, h, 'iron2', g, seg=20); cyl(.4, .25, x, .5, h, 'iron2', g, seg=20); cyl(.3, 14, x, .5, h + 1.5, 'iron2', g, seg=20)
def _sw(g): box(.62, .2, 1.24, 0, 0, -.62, 'ink', .05, g); box(.16, .05, .95, 0, -.11, -.48, 'ink3', .02, g)
def _nub(g): box(.46, .34, .5, 0, -.2, -.25, 'enamel', .06, g); [box(.3, .02, .025, 0, -.375, z, 'ink2', 0, g) for z in (-.1, 0, .1)]
class Breaker:
    def __init__(s, x, y, z, k=1, rot=0):
        proto('brk', _brk); proto('sw', _sw); proto('nub', _nub); s.g = grp(x, y, z, None, (0, 0, rot)); s.g.scale = [k] * 3; put('brk', parent=s.g); s.c = []
        for r in range(3):
            for c in range(4):
                X, Z = -1.16 + c * 1.1875, 7.6 - 2.95 - r * 1.72; m = mat(f'cell{r}{c}', '#eef1f3', .45, coat=.2); q = grp(X, -.06, Z, s.g, UP); rrect(1.08, 1.58, .1, .08, f'cell{r}{c}', 0, 0, 0, q, bev=.025); put('sw', X, -.17, Z, parent=s.g); s.c.append((m.node_tree.nodes['Principled BSDF'].inputs, put('nub', X, -.17, Z, parent=s.g), Z))
    def set(s, i, on, bad):
        """on 0..1 lever up; bad 0..1 orange"""
        p, n, z = s.c[i]; n.location.z = z - .30 + .60 * on; a, b = lin('#eef1f3'), lin('#ff7a12'); c = [u + (v - u) * bad for u, v in zip(a, b)]; p['Base Color'].default_value = c; p['Emission Color'].default_value = c; p['Emission Strength'].default_value = .55 * bad
# ---------- tools
def _sdriver(g, m='orangeg', L=5.0, flat_=True):
    """screwdriver, tip at the origin, handle up"""
    cyl(.09, L * .56, 0, 0, .12, 'chrome', g, seg=14); poly([(-.13, 0), (.13, 0), (.09, .3), (-.09, .3)], .05, 'chrome', 0, .025, 0, g, UP, .008); h0 = L * .56; n = 40; prof = C([(.12, 0), (.24, .06), (.2, .2), (.34, .5), (.37, 1.2), (.33, 1.8), (.24, 2.05), (0, 2.1)], 5); sc = (L * .44) / 2.1
    V = [(r * sc * (1 - .10 * (math.cos(6 * a) > .3) * (.3 < h < 1.85)) * math.cos(a), r * sc * (1 - .10 * (math.cos(6 * a) > .3) * (.3 < h < 1.85)) * math.sin(a), h0 + h * sc) for r, h in prof for a in [2 * pi * i / n for i in range(n)]]; mesh(V, [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(len(prof) - 1) for i in range(n)], m, g, smooth=True); cyl(.26 * sc, .12, 0, 0, h0 + .02, 'ink', g, seg=24); torus(.3 * sc, .05, 0, 0, h0 + 1.92 * sc, 'ink', g, k=8, seg=24)
def _hammer(g, m='orange', L=4.6):
    """lying in the XZ plane, handle down from the head at the top"""
    lathe(C([(.0, 0), (.2, .02), (.23, .4), (.17, 1.4), (.14, L * .62), (.13, L)], 4), 0, 0, 0, 'oakv', g, 18); lathe(C([(.0, -.01), (.235, .01), (.26, .4), (.2, 1.45), (0, 1.5)], 4), 0, 0, 0, m, g, 18); q = grp(0, 0, L - .15, g); cyl(.2, 1.1, -.1, 0, 0, 'iron2', q, rot=(0, pi / 2, 0), seg=20); cyl(.32, .35, .85, 0, 0, 'chrome', q, rot=(0, pi / 2, 0), seg=24, bev=.05); box(.5, .46, .5, -.02, 0, -.25, 'iron2', .06, q); surf([[(-.2 - 1.15 * u, w * .22 * (1 - .2 * u), .05 - .45 * u * u + t * .14 * (1 - .75 * u)) for w in (-1, 1)] for t in (1, -1) for u in ([0, .3, .6, 1] if t > 0 else [1, .6, .3, 0])], 'iron2', q)
def _spanner(g, m='chrome', L=4.2):
    """open-ended spanner standing in the XZ plane"""
    q = grp(0, 0, 0, g, UP); P = []
    for a in np.linspace(-.35 * pi, 1.35 * pi, 20): P.append((.55 * math.cos(a - pi / 2 + pi / 2), .55 * math.sin(a)))
    def jaw(cx, cy, r, up): 
        A = [a for a in np.linspace(-pi / 2 + .42, 1.5 * pi - .42, 26)]; o_ = [(r * math.sin(a - 0) , -r * math.cos(a)) for a in A]; return o_
    r = .56; A = np.linspace(.62, 2 * pi - .62, 30); O = [(r * math.sin(a), r * math.cos(a)) for a in A]; I = [(-.27, .1), (-.27, -.12), (0, -.24), (.27, -.12), (.27, .1)]; poly((O + I)[::-1], .2, m, 0, L - .55, -.1, q, (0, 0, .26), .03); box(.42, L - 1.3, .16, 0, (L) / 2 - .15, -.08, m, .06, q); torus(.38, .16, 0, .4, 0, m, q, k=10, seg=32).scale = (1, 1, .7)
def _pliers(g, m='orange'):
    q = grp(0, 0, 0, g, UP)
    for s in (-1, 1): rods([dense([(s * .1, 2.1, 0), (s * .32, 1.5, 0), (s * .5, .7, 0), (s * .38, 0, 0)], .07)], .15, m, 10, parent=q); poly([(0, 2.0), (s * .26, 2.05), (s * .22, 2.7), (s * .05, 3.35), (0, 3.35)][::s], .24, 'iron2', 0, 0, -.12, q, bev=.03)
    cyl(.24, .34, 0, 2.15, -.17, 'iron2', q, seg=24, bev=.04)
def _saw(g, m='orange'): q = grp(0, 0, 0, g, UP); n = 26; T = [(1.3 + i * .17 + d, (0 if d == 0 else -.13) + .0) for i in range(n) for d in (0, .085)]; poly(T + [(1.3 + n * .17, .0), (1.3 + n * .17, .55), (1.3, 1.25)], .05, 'chrome', 0, 0, 0, q, bev=.004); poly([(0, .0), (.5, -.35), (1.5, -.1), (1.55, 1.3), (1.0, 1.55), (.1, 1.2)], .3, m, 0, 0, -.12, q, bev=.08); poly([(.42, .2), (.75, .05), (1.05, .2), (1.05, .95), (.75, 1.1), (.5, .85)], .34, 'ink', 0, 0, -.14, q, bev=.04)
def _tape(g, m='orangeg'):
    """tape measure standing, tape out to -X"""
    q = grp(0, 0, .85, g, UP); rrect(1.7, 1.6, .45, .8, m, 0, 0, -.4, q, bev=.12); cyl(.5, .06, 0, .05, .4, 'ink', q, seg=32, bev=.02); cyl(.32, .05, 0, .05, .45, 'card', q, seg=28, bev=.01); box(2.6, .03, .5, -2.1, 0, .07, 'tennis', 0, g); [box(.03, .012, .5 if i % 4 == 0 else .25, -.95 - i * .16, -.02, .07, 'ink', 0, g) for i in range(15)]; box(.06, .1, .55, -3.4, -.02, .02, 'chrome', .01, g)
def _coil(g, m='orange', r=1.35, n=5, end=True):
    """coil of cable lying flat, with a plug"""
    t = np.linspace(0, 2 * pi * n, 60 * n); q = random.Random(2); rr = r + .10 * np.sin(t * .37) + .05 * np.sin(t * 1.3); z = .13 + .17 * np.floor(t / (2 * pi)) * .72 + .05 * np.sin(t * .9) ** 2; P = np.stack([rr * np.cos(t), rr * np.sin(t) * .92, z], 1)
    if end: P = np.concatenate([P, dense([tuple(P[-1]), (r * 1.3, .5, .5), (r * 1.75, .1, .14), (r * 1.95, -.7, .13)], .12)[1:]])
    rods([P], .125, m, 8, parent=g); [torus(.24, .05, r * math.cos(a), r * .92 * math.sin(a), .42, 'ink', g, (pi / 2, 0, a), 20, 6).scale for a in (.8, 3.6)]
    if end: q = grp(r * 1.95, -.7, .13, g, (0, 0, -1.35)); rrect(1.0, .55, .16, .4, 'ink', .5, 0, -.1, q, bev=.08); [cyl(.05, .5, 1.0, y, .1, 'brass2', q, rot=(0, pi / 2, 0), seg=10) for y in (-.14, .14)]
def _cone(g, h=3.0):
    rrect(2.0, 2.0, .3, .18, 'orange', 0, 0, 0, g, bev=.05); R = lambda z: .78 - .62 * z; lathe([(R(0), 0), (R(1) + .02, h), (R(1) - .03, h + .06), (.05, h)], 0, 0, .15, 'orange', g, 40)
    for a, b in ((.30, .50), (.64, .78)): lathe([(R(a) + .012, a * h), (R(b) + .012, b * h)], 0, 0, .15, 'enamel', g, 40)
def _toolbox(g, w=5.2, d=2.5, h=2.1, m='orange', m2='oranged'):
    box(w, d, h, 0, 0, 0, m, .1, g); box(w + .12, d + .12, .32, 0, 0, h - .2, m2, .06, g); box(w - .1, d - .1, .5, 0, 0, h + .1, m, .16, g); [box(.5, .14, .75, x, -d / 2 - .06, h - .4, 'chrome', .04, g) for x in (-w * .3, w * .3)]
    q = grp(0, -d / 2 - .012, h * .42, g, UP); pic(1.9, 1.9 * 430 / 700, tex('badge', rough=.5), 0, 0, 0, q); rods([dense([(-1.1, 0, h + .55), (-1.0, 0, h + 1.25), (1.0, 0, h + 1.25), (1.1, 0, h + .55)], .08)], .11, 'ink', 10, parent=g); cyl(.17, 1.5, -.75, 0, h + 1.22, 'ink', g, rot=(0, pi / 2, 0), seg=16)
def _meter(g):
    """multimeter leaning back, with two leads"""
    q = grp(0, 0, 0, g, (pi / 2 - .28, 0, 0)); rrect(2.0, 3.3, .28, .62, 'orange', 0, 1.65, -.31, q, bev=.12); rrect(1.62, 2.9, .18, .1, 'ink', 0, 1.65, .27, q, bev=.03); pic(1.35, .54, tex('meter', emit=.7, rough=.3), 0, 2.6, .378, q); cyl(.5, .14, 0, 1.45, .36, 'ink3', q, seg=32, bev=.03); box(.12, .7, .1, 0, 1.45, .48, 'orange', .02, q, .6); [cyl(.07, .02, .68 * math.cos(a), 1.45 + .68 * math.sin(a), .37, 'card', q, seg=10, bev=0) for a in np.linspace(-.3, pi + .3, 7)]
    for x, m, k in ((-.4, 'ink', -1), (.4, 'red2', 1)): cyl(.13, .3, x, .55, .36, m, q, seg=16); rods([dense([(x, -.52, .52), (x + .1 * k, -1.0, .4), (x + .9 * k, -1.5, .07), (x + 2.0 * k, -1.0, .07), (x + 2.6 * k, -1.7, .07)], .07)], .06, m, 7, parent=g); p = grp(x + 2.6 * k, -1.7, .1, g, (0, 0, -.7 * k)); cyl(.11, 1.2, 0, 0, 0, m, p, rot=(pi / 2, 0, 0), seg=12); cyl(.03, .5, 0, -1.2, 0, 'chrome', p, rot=(pi / 2, 0, 0), seg=8)
def _screw(g, L=.7, m='chrome'): lathe(C([(.0, L), (.2, L), (.25, L - .1), (.09, L - .22), (.08, .1), (0, 0)], 3)[::-1], 0, 0, 0, m, g, 16); box(.36, .05, .04, 0, 0, L - .02, 'ink', 0, g)
def _vise(g):
    """bench vise, jaws open along X, front to -Y"""
    lathe([(1.2, 0), (1.2, .2), (.9, .35), (.75, .8), (0, .8)], 0, 0, 0, 'ink2', g, 32); box(2.0, 1.5, .8, -.3, 0, .75, 'ink2', .14, g); box(.75, 1.9, 1.5, -.75, 0, 1.4, 'ink2', .1, g); box(.16, 1.95, .5, -.3, 0, 2.3, 'chrome', .03, g); box(.7, 1.9, 1.5, .95, 0, 1.4, 'ink2', .1, g); box(.16, 1.95, .5, .52, 0, 2.3, 'chrome', .03, g); box(2.6, .8, .5, .9, 0, .95, 'iron2', .08, g); cyl(.19, 1.6, 1.2, 0, 1.75, 'chrome', g, rot=(0, pi / 2, 0), seg=18); q = grp(2.65, 0, 1.75, g, (.5, 0, 0)); cyl(.09, 2.2, 0, 0, -1.1, 'chrome', q, seg=12); [ball(.17, 0, 0, s * 1.1, 'orange', q, seg=14) for s in (-1, 1)]; cyl(.28, .4, -.2, 0, 0, 'chrome', q, rot=(0, pi / 2, 0), seg=18)
def _pot(g, m='enamel', sd=1):
    """pot full of screwdrivers and pencils"""
    lathe([(.82, 0), (.86, .05), (.86, 2.0), (.76, 2.0), (.76, .2), (0, .2)], 0, 0, 0, m, g, 36); r = random.Random(sd)
    for i, (c, L) in enumerate((('orangeg', 4.3), ('inkg', 3.9), ('orangeg', 3.7), ('sky2', 4.1))): a = i * 1.7 + .4; q = grp(.32 * math.cos(a), .32 * math.sin(a), .3, g, (-.17 * math.sin(a), .17 * math.cos(a), a)); _sdriver(q, c, L)
    for i, c in enumerate(('tennis', 'red2')): a = 2.6 + i * 1.4; q = grp(.5 * math.cos(a), .4 * math.sin(a), .3, g, (-.2 * math.sin(a), .25 * math.cos(a), a)); cyl(.1, 2.9, 0, 0, 0, c, q, seg=6); cyl(.1, .3, 0, 0, 2.9, 'cream', q, r2=.02, seg=6)
def _mug(g, m='inkg'):
    lathe(C([(.0, .02), (.7, 0), (.8, .08), (.82, .5), (.82, 1.7), (.78, 1.75), (.72, 1.7), (.7, .4), (0, .3)], 3), 0, 0, 0, m, g, 40); cyl(.72, .02, 0, 0, 1.42, 'coff', g, bev=0); rods([dense([(.8, 0, 1.4), (1.35, 0, 1.42), (1.45, 0, .85), (1.2, 0, .4), (.8, 0, .4)], .07)], .12, m, 10, parent=g)
def _hat(g, m='orangeg'): lathe(C([(1.55, 0), (1.5, .1), (1.32, .16), (1.28, .5), (1.05, 1.05), (.6, 1.38), (0, 1.5)], 5), 0, 0, 0, m, g, 48).scale = (1, 1.12, 1); [rods([dense([(x, -1.42, .3), (x * .9, -1.05, 1.1), (x * .8, 0, 1.55), (x * .9, 1.05, 1.1), (x, 1.42, .3)], .1)], .1, m, 8, parent=g) for x in (-.42, 0, .42)]; ball(.8, 0, -1.5, .06, m, g, (1.3, .75, .1), 24)
def _drill(g):
    q = grp(0, 0, 0, g); box(1.0, 1.5, .8, 0, 0, 0, 'ink', .14, q); box(.75, .95, 2.0, 0, .05, .6, 'orange', .2, q, (-.15, 0, 0)); cyl(.62, 2.5, 0, 1.2, 3.0, 'orange', q, rot=UP, seg=28, bev=.18); cyl(.64, .5, 0, .2, 3.0, 'ink', q, rot=UP, seg=28, bev=.05); cyl(.42, .8, 0, -1.3, 3.0, 'ink', q, rot=UP, seg=24, bev=.08, r2=.28); cyl(.07, 1.5, 0, -2.05, 3.0, 'chrome', q, rot=UP, seg=10); box(.3, .25, .55, 0, -.48, 1.9, 'ink', .08, q)
def _layers(g, gap=1.75):
    """the drawing of the home page as a model: screens, rules, data"""
    W_, D_ = 4.6, 3.4; [cyl(.05, gap * 2 + .5, x * (W_ / 2 - .3), y * (D_ / 2 - .3), .1, 'brass2', g, seg=10) for x in (-1, 1) for y in (-1, 1)]
    for k in range(3): rrect(W_, D_, .22, .3, 'enamel', 0, 0, .05 + k * gap, g, bev=.07)
    z = .36; box(W_ - .5, .5, .07, 0, 1.25, z, 'ink', .02, g); [(box(W_ - .5, .42, .05, 0, .62 - i * .58, z, 'paper2', .02, g), [box(.7 - .08 * j, .1, .03, -1.5 + j * .95, .62 - i * .58, z + .05, 'steeld', 0, g) for j in range(4)]) for i in range(4)]
    z += gap; [(box(.72, .62, .1, -1.5 + i * 1.0, .95 - j * .95, z, 'ink', .04, g), box(.5, .26, .12, -1.5 + i * 1.0, .82 - j * .95, z + .08, 'steelb3', .03, g)) for i in range(4) for j in range(3)]
    z += gap; box(W_ - .5, .5, .07, 0, 1.25, z, 'ink', .02, g); [(box(W_ - .6, .85, .06, 0, .4 - i * 1.0, z, 'card', .02, g), box(.6, .55, .05, -1.55, .4 - i * 1.0, z + .06, 'orange' if i == 0 else 'steelb', .03, g), box(1.7, .13, .04, 0, .55 - i * 1.0, z + .06, 'ink2', 0, g), box(1.2, .1, .04, -.25, .25 - i * 1.0, z + .06, 'steelb', 0, g)) for i in range(2)]
    [cyl(.12, .12, x * (W_ / 2 - .3), y * (D_ / 2 - .3), gap * 2 + .5, 'brass2', g, seg=16) for x in (-1, 1) for y in (-1, 1)]
def _tagp(g, w=1.7):
    """paper tag, hangs from the origin, print to -Y"""
    h = w * 860 / 600; q = grp(0, 0, 0, g, UP); z0 = -.75 - h; c = .3; P = [(-w / 2, z0), (w / 2, z0), (w / 2, z0 + h - c), (w / 2 - c, z0 + h), (-w / 2 + c, z0 + h), (-w / 2, z0 + h - c)]; poly(P, .05, 'card', parent=q, bev=.012); flat([(a * .985, z0 + h / 2 + (b - z0 - h / 2) * .99) for a, b in P], tex('tag', rough=.7), .054, q, (-w / 2, w / 2, z0, z0 + h)); torus(.12, .045, 0, z0 + h - .3, .055, 'brass2', q, k=8, seg=24); rods([dense([(0, -.06, z0 + h - .3), (-.1, -.1, -.6), (0, 0, 0)], .06), dense([(0, .03, z0 + h - .3), (.1, .02, -.6), (0, 0, 0)], .06)], .03, 'rope', 6, parent=g)
def _ladder(g, h=9, w=2.6, m='orange'):
    for s in (-1, 1): q = grp(0, s * 1.35, 0, g, (s * .15, 0, 0)); [box(.22, .34, h, x * (w / 2 - .05 + 0), 0, 0, m if s < 0 else 'iron2', .05, q) for x in (-1, 1)]; [box(w - .1, .62 if s < 0 else .2, .14, 0, -.05 if s < 0 else 0, 1.3 + i * 1.5, 'chrome', .03, q) for i in range(int((h - 1.5) / 1.5))]
    box(w + .3, 1.0, .3, 0, 0, h - .2, 'ink', .08, g)
MODELS = dict(basketd=(_basket,), sleeper=(_sleeper,), pad=(_pad,), padO=(_pad, 'orangeg'), padK=(_pad, 'inkg'), shk=(_shackle,), key=(_key,), keyc=(_key, 'chrome'), ring=(_ring, 4), ring3=(_ring, 3), knob=(_knob,), lever=(_lever,), bbase=(boltbase,), bbar=(boltbar,), hook=(_hook,), leashO=(_leash,), leashB=(_leash, 'sky2', 2.8), leashR=(_leash, 'red2', 3.1), umb=(_umb,), c_ana=(_rec, 'c_ana'), c_ben=(_rec, 'c_ben'), c_x=(_rec, 'c_x'), c_y=(_rec, 'c_y'), tball=(_tball,), bowl=(_bowl,), bowlB=(_bowl, 'inkg'), bone=(_bone,), tin=(_tin,), tin2=(_tin, 'red2'), bag=(_bag,), bagB=(_bag, 'sky2'),
              sdO=(_sdriver,), sdK=(_sdriver, 'inkg', 4.2), sdS=(_sdriver, 'orangeg', 3.4), hammer=(_hammer,), spanner=(_spanner,), spanS=(_spanner, 'chrome', 3.2), pliers=(_pliers,), saw=(_saw,), tape=(_tape,), coil=(_coil,), coilK=(_coil, 'ink', 1.2, 4), cone=(_cone,), toolbox=(_toolbox,), meter=(_meter,), screw=(_screw,), screwb=(_screw, .7, 'brass2'), vise=(_vise,), pot=(_pot,), mug=(_mug,), mugO=(_mug, 'orangeg'), mugW=(_mug, 'enamel'), hat=(_hat,), hatW=(_hat, 'enamel'), toolboxB=(_toolbox, 5.2, 2.5, 2.1, 'inkg', 'ink2'), ladderB=(_ladder, 9, 2.6, 'inkg'), bowlS=(_bowl, 'sky2'), drill=(_drill,), layers=(_layers,), tagp=(_tagp,), rplant=(_rubberplant,), rplantO=(_rubberplant, 'orangeg'), ladder=(_ladder,), bush=(_bush,), lampw=(_lampb,))
def stock(*names): [proto(n, *MODELS[n]) for n in names]
def solid_spot(o, top=True):
    """a point of a letter's face with material all round it: where a screw can go (local x, y of the letter)"""
    me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); from mathutils.bvhtree import BVHTree; b = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices for p in me.polygons]); xs = [v.co.x for v in me.vertices]; ys = [v.co.y for v in me.vertices]; hit = lambda x, y: b.ray_cast(Vector((x, y, 5)), Vector((0, 0, -1)))[0] is not None; best = None
    for i in range(26):
        for j in range(26):
            x, y = min(xs) + (max(xs) - min(xs)) * (i + .5) / 26, min(ys) + (max(ys) - min(ys)) * (j + .5) / 26
            if all(hit(x + .30 * math.cos(a), y + .30 * math.sin(a)) for a in np.linspace(0, 2 * pi, 9)): 
                k = y - .35 * (x - min(xs))
                if best is None or k > best[0]: best = (k, x, y)
    return best[1:] if best else None
def light_cheaply():
    """call just before run(): lamps light the set, small glowing things only glow"""
    S.cycles.use_light_tree = False
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.cycles.emission_sampling = 'NONE'
