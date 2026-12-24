exec(open('kit.py').read()); random.seed(11)
# miniature harbour at dusk; the name stands on the waterfront
def flatmesh(quads, m):
    V = []; F = []
    for q in quads: n = len(V); V += q; F.append((n, n + 1, n + 2, n + 3))
    me = bpy.data.meshes.new('w'); me.from_pydata(V, [], F); me.materials.append(m); o = bpy.data.objects.new('w', me); S.collection.objects.link(o); return o
M['water'] = mat('water', '#6b2f57', .12, coat=.3); n_ = M['water'].node_tree; b_ = n_.nodes['Principled BSDF']; ns = n_.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 1.6; tc = n_.nodes.new('ShaderNodeTexCoord'); mp = n_.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.35, 2.2, 1); n_.links.new(tc.outputs['Object'], mp.inputs[0]); n_.links.new(mp.outputs[0], ns.inputs['Vector']); bu = n_.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .14; n_.links.new(ns.outputs[0], bu.inputs['Height']); n_.links.new(bu.outputs[0], b_.inputs['Normal'])
bpy.ops.mesh.primitive_plane_add(size=260, location=(0, 60, 0)); bpy.context.object.data.materials.append(M['water'])
# sky: a big card with a vertical gradient
m = bpy.data.materials.new('sky'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o_ = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); g_ = nt.nodes.new('ShaderNodeNewGeometry'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 0; mr.inputs[2].default_value = 62; cr = nt.nodes.new('ShaderNodeValToRGB')
nt.links.new(g_.outputs['Position'], sp.inputs[0]); nt.links.new(sp.outputs[2], mr.inputs[0]); nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], o_.inputs[0]); e.inputs[1].default_value = .85
el = cr.color_ramp.elements; el[0].color = lin('#ffc48c'); el[1].position = 1; el[1].color = lin('#4a2a6a')
for p, col in ((.22, '#f58f7c'), (.45, '#c4577c'), (.72, '#7d3a78')): q = el.new(p); q.color = lin(col)
M['sky'] = m; box(420, .5, 120, 0, 110, -10, 'sky', 0)
M['hill'] = mat('hill', '#6d3560', .95); M['hill2'] = mat('hill2', '#8c4468', .95)
for x, y, r, h, mm in ((-46, 84, 34, 14, 'hill2'), (4, 92, 40, 19, 'hill2'), (48, 86, 36, 15, 'hill2'), (-26, 72, 25, 9, 'hill'), (28, 74, 28, 10, 'hill')): ball(1, x, y, 0, mm, None, (r, 9, h))
for k, col in (('b1', '#5a2748'), ('b2', '#7a3553'), ('b3', '#96505f'), ('b4', '#442040'), ('b5', '#b06a6c')): M[k] = mat(k, col, .55)
GL = ('#ffb040', '#ff9a30', '#ffc870', '#ff7a4a')
WN = [mat('w%d' % i, col, .5, emit=0) for i, col in enumerate(('#ffb040', '#ff9a30', '#ffc870', '#ff7a4a'))]; Q = [[] for _ in range(4)]; TW = []
for m_, c_ in zip(WN + [M['bulb']], GL + ('#ffc060',)): m_.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = lin(c_)
def tower(x, y, w, dp, h, mm, style):
    g = grp(x, y); box(w, dp, h, 0, 0, 0, mm, .06, g)
    if style == 1: box(w * .7, dp * .7, h * .12, 0, 0, h, mm, .05, g); cyl(.05, h * .2, 0, 0, h * 1.12, 'brass', g)
    if style == 2: cyl(w * .5, h * .16, 0, 0, h, mm, g, .05, seg=4, rot=(0, 0, math.pi / 4))
    if style == 3: box(w * .12, dp * 1.04, h * 1.04, -w * .3, 0, 0, 'brass', .03, g); box(w * .12, dp * 1.04, h * 1.04, w * .3, 0, 0, 'brass', .03, g)
    nx = max(2, int(w / .48)); nz = int(h / .62); st = w / nx
    for i in range(nx):
        for k in range(nz):
            if random.random() < .46:
                cx = x - w / 2 + st * (i + .5); z = .4 + k * .6; a = st * .3; yy = y - dp / 2 - .02
                Q[random.choice((0, 0, 1, 2, 3))].append([(cx - a, yy, z), (cx + a, yy, z), (cx + a, yy, z + .34), (cx - a, yy, z + .34)])
    TW.append(g)
x = -46
while x < 46: w = random.uniform(2.2, 4); tower(x + w / 2, random.uniform(47, 56), w, 3, random.uniform(6, 11.5) + 3.5 * math.exp(-(x / 18) ** 2), random.choice(('b3', 'b5', 'b2')), random.choice((0, 0, 1, 2))); x += w + .2
x = -42
while x < 42: w = random.uniform(2, 3.6); tower(x + w / 2, random.uniform(36, 42), w, 3, random.uniform(3.5, 8) + (3.5 if 6 < abs(x) < 16 else 0), random.choice(('b1', 'b4', 'b2')), random.choice((0, 1, 2, 3))); x += w + random.uniform(.2, .9)
WO = [flatmesh(q, m) for q, m in zip(Q, WN)]
box(96, 24, .7, 0, 45, 0, 'b4', .1); 
for i in range(48): ball(.13, -46 + i * 2, 32.8, 1.2, 'bulb')
# a big wheel and boats
wh = grp(21.5, 33.5, 5.2); 
for k in range(20): a = k * math.pi / 10; q = box(.1, .1, 1.3, 4 * math.sin(a) , 0, 4 * math.cos(a), 'linen', .02, wh); q.rotation_euler.y = a + math.pi / 2; q.location = (4 * math.sin(a) - .65 * math.sin(a + math.pi / 2), 0, 4 * math.cos(a) - .65 * math.cos(a + math.pi / 2)); ball(.3, 4.25 * math.sin(a), 0, 4.25 * math.cos(a), ('yellow', 'rose')[k % 2], wh)
for k in range(10): a = k * math.pi / 5; q = box(.05, .05, 8, 0, 0, 0, 'linen', 0, wh); q.rotation_euler.y = a; q.location = (-4 * math.sin(a), 0, -4 * math.cos(a))
for s in (-1, 1): q = box(.2, .2, 5.6, 21.5 + s * 1.7, 34, 0, 'linen', .04); q.rotation_euler.y = -s * .32
def boat(x, y, s, hull):
    g = grp(x, y); g.scale = [s] * 3; box(5, 1.5, .7, 0, 0, -.1, hull, .2, g); box(4.3, 1.3, .55, 0, 0, .6, 'linen', .08, g); box(3.4, 1.2, .5, 0, 0, 1.2, 'linen', .08, g); box(4.6, 1.45, .1, 0, 0, 1.7, hull, .03, g); cyl(.22, .8, .3, 0, 1.75, 'yellow', g)
    for i in range(7): box(.35, .03, .26, -1.75 + i * .58, -.67, .75, 'bulb', 0, g)
    return g
b1, b2 = boat(-20, 24, 1.0, 'wine'), boat(17, 27, .7, 'plum')
M['front'] = mat('front', '#3a1230', .9); box(260, 40, .3, 0, -14.2, -.1, 'front', 0)
# stage and letters
box(30, 6, .55, 0, 9, .02, 'plum', .12); box(28.6, 4.9, .3, 0, 9.1, .57, 'wine', .08)
for i in range(29): ball(.11, -14.3 + i * 1.02, 6.05, .72, 'bulb')
M['let'] = mat('let', '#fff3e8', .35, coat=.3); M['let2'] = mat('let2', '#f0bd1c', .4, coat=.3); LT = []; bpy.context.view_layer.update()
wd = []
for ch in 'FlatQuote': o = text(ch, 5.6, 0, 9, .9, 'let' if len(wd) < 4 else 'let2', ext=.45, align='LEFT', bev=.05, ay='BOTTOM_BASELINE'); bpy.context.view_layer.update(); xs = [q[0] for q in o.bound_box]; wd.append((o, min(xs), max(xs)))
tot = sum(b - a for _, a, b in wd) + .3 * 8; x = -tot / 2
for i, (o, a, b) in enumerate(wd): g = grp(x + (b - a) / 2, 9, .87); o.parent = g; ys = [q[1] for q in o.bound_box]; k_ = 1 if i != 4 else (max(ys) - .05) / (max(ys) - min(ys)); o.scale = (1, k_, 1); o.location = (-a - (b - a) / 2, 0, -min(ys) * k_ if i == 4 else 0); LT.append((30 + i * 4.2, g)); x += b - a + .3
print('letters width', tot)
bg.inputs[0].default_value = lin('#c77a8e'); bg.inputs[1].default_value = .5
light('SUN', (-14, 40, 9), (0, 9, 2), 2.2, .1, (1, .6, .45)); K = light('AREA', (-9, -14, 13), (0, 9, 3), 5200, 9, (1, .85, .72)); K2 = light('AREA', (14, -8, 5), (0, 9, 3), 900, 6, (1, .55, .62))
cam.data.lens = 42; N = 224
def setf(f):
    for i, (m, a) in enumerate(zip(WN, (2, 14, 26, 38))): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.1 * smooth((f - a) / 12)
    M['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 3 * smooth((f - 8) / 20)
    for t0, g in LT: t = (f - t0) / 15; hide(g, t <= 0); g.scale = (1, 1, max(.01, back(t))); g.location.z = .87 + (.9 * math.sin(math.pi * cl(t)) if t < 1 else 0)
    wh.rotation_euler.y = f * .012; b1.location = (-22 + f * .055, 24, .07 * math.sin(f * .11)); b2.location = (19 - f * .035, 28, .05 * math.sin(f * .13 + 1))
    k = out(f / 120) * .8 + .2 * f / N; view(-90 + 9 * (1 - k), 9.5 - 4 * k, 25 + 11 * k, (0, 10 + 4 * (1 - k), 2.6 + 3.2 * (1 - k)), 0, -.03 + .09 * (1 - k))
run('sky', N, setf)
