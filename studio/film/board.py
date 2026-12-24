import sys, pickle; A = sys.argv[1:]; sys.argv = ['kit.py']
exec(open('kit.py').read())
M['ink'] = mat('ink', '#1a0410', 1); M['ink'].node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0; M['tag'] = mat('tag', '#fffaf6', .5)
W, D, H = 10, 7.4, 2.6; BX, BY, RX, RY = 3.1, 4.5, 4.1, 4.1
MM = {m.name: m for m in bpy.data.materials}
for q, col in (('rawL', '#a99b95'), ('rawB', '#a99b95'), ('newL', '#e3a79b'), ('newB', '#f7ede6')): MM[q] = mat(q, col, .7)
MM['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 5; MM['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = lin('#ffc878')
B = []
for q in pickle.load(open('bake.pkl', 'rb')):
    if q is None: B.append(None); continue
    V, F, MI, SM, ms = q; me = bpy.data.meshes.new('bake'); me.from_pydata(V, [], F); [me.materials.append(MM[m]) for m in ms]; me.polygons.foreach_set('material_index', MI); me.polygons.foreach_set('use_smooth', SM); me.update(); B.append(me)
def text(t, size, x, y, z, m, parent, align='CENTER', ext=.03, rot=(math.pi / 2, 0, 0)):
    d = bpy.data.curves.new('t', 'FONT'); d.body = t; d.font = FONT; d.size = size; d.extrude = ext; d.bevel_depth = .006; d.align_x = align; d.align_y = 'CENTER'; d.materials.append(M[m])
    o = bpy.data.objects.new('t', d); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = rot; o.parent = parent; return o
box(400, 400, .5, 0, 0, -.5, mat('ground2', '#f3d3c8', .95), 0)
COL = ['#f0cfc4', '#e5aea2', '#d58a83', '#a94b5a', '#7d2c49', '#4b1a30']; NM = ['Enquiry', 'Site visit', 'Quoted', 'Won', 'In progress', 'Handover']; GAP = 7.2; Z = .9; PL = []
for i in range(6):
    m = mat('p%d' % i, COL[i], .5); g = grp(i * GAP, 0); box(6.4, 5.4, Z, 0, 0, 0, m, .14, g); text(NM[i], .74, 0, -2.72, Z / 2 - .02, 'ink' if i < 3 else 'tag', g)
    h = grp(0, .15, Z); h.parent = g; s = .5; h.scale = [s] * 3; PL.append((g, h))
    if B[i]: o = bpy.data.objects.new('f', B[i]); S.collection.objects.link(o); o.parent = h; o.location = (-W / 2, -D / 2, .62)
    else:   # the enquiry: only a floor plan drawn on paper
        box(W, D, .06, 0, 0, .02, 'tag', .02, h); P2 = lambda x0, y0, x1, y1: box(abs(x1 - x0) + .14, abs(y1 - y0) + .14, .05, (x0 + x1) / 2 - W / 2, (y0 + y1) / 2 - D / 2, .08, 'wine', 0, h)
        for q in ((.5, .5, 9.5, .5), (.5, .5, .5, 6.9), (.5, 6.9, 9.5, 6.9), (9.5, .5, 9.5, 6.9), (BX, BY, BX, 6.9), (.5, BY, 1.5, BY), (2.4, BY, BX, BY), (RX, .5, RX, 2.7), (RX, 3.6, RX, 4.1), (5, 5.4, 6.6, 5.4)): P2(*q)
        cyl(.16, 4.6, 1.2, -1.6, .3, 'yellow', h, rot=(0, math.pi / 2, .6), seg=8); box(1.5, 1.0, .5, 3.4, 2.2, .08, 'plum', .1, h)
h = PL[2][1]; q = grp(1.2, -.6, .62); q.parent = h; q.rotation_euler = (-.16, 0, -.12); box(3.5, .12, 4.6, 0, 0, 0, 'tag', .06, q); box(3.5, .05, .95, 0, -.07, 3.65, 'plum', .02, q)   # the quote itself
for i in range(5): box(1.7, .05, .16, -.65, -.07, 3.1 - i * .46, 'rose', 0, q); box(.7, .05, .16, 1.15, -.07, 3.1 - i * .46, 'wine', 0, q)
box(2.9, .05, .42, 0, -.07, .35, 'yellow', .02, q)
h = PL[3][1]                                                                                     # materials delivered
for k in range(5):
    for j in range(4): box(3.0, .3, .13, 2.2, -1.9 + j * .33, .62 + k * .14, ('w1', 'w2', 'w3', 'w4')[(k + j) % 4], .02, h)
for k in range(4): box(1.1, 1.1, .3, -1.2, -1.6, .62 + k * .31, ('t1', 't2', 't3', 't2')[k], .04, h, rot=.08 * k)
for x, y, m in ((-.1, .4, 'yellow'), (.8, .7, 'rose'), (.4, -.4, 'tag')): cyl(.36, .7, x, y, .62, 'steel', h); cyl(.31, .03, x, y, 1.31, m, h)
fl = grp(0, 0); cyl(.05, 3.6, 0, 0, 0, 'brass', fl); ball(.11, 0, 0, 3.65, 'brass', fl); box(3.3, .14, 1.25, 1.72, 0, 2.3, 'yellow', .06, fl); nm = text('Karen Ho', .46, 1.72, -.08, 2.92, 'ink', fl, ext=.012); pr = text('HK$240,680', .42, 1.72, -.08, 2.66, 'ink', fl, ext=.012); cyl(.3, .1, 0, 0, 0, 'brass', fl)
sun = light('SUN', (9, -9, 13), (3, 4, 0), 3.0, .12, (1, .93, .85)); light('AREA', (22, -16, 14), (18, 0, 0), 2200, 14, (1, .82, .78)); bg.inputs[0].default_value = lin('#f7dcd2'); bg.inputs[1].default_value = .75
cam.data.lens = 50; N = 132; HOP = [18, 38, 58, 78, 98]
def fr(f):
    pos = 0; z = 0; sq = 1
    for i, t0 in enumerate(HOP):
        t = (f - t0) / 13
        if t > 0: pos = i + smooth(t); z = math.sin(math.pi * cl(t)) * 2.4; sq = 1 - .22 * math.exp(-max(0, f - t0 - 13) / 2.5) * (t >= 1)
    q = (f - HOP[1] - 10) / 10; pr.hide_render = q <= 0; pr.scale = [max(.01, back(q))] * 3; nm.location.z = 2.92 + .28 * smooth(q * 2.2 + .6)
    fl.location = (pos * GAP - 2.75, -2.05, Z + z); fl.scale = (1, 1, sq); fl.rotation_euler = (0, .16 * math.sin(math.pi * (pos % 1)), .05 * math.sin(f * .12))
    for i, (g, h) in enumerate(PL):
        t = (f - (HOP[i - 1] + 9 if i else -30)) / 15; k = back(t); h.scale = [max(.004, .5 * k)] * 3; hide(h, t <= 0); g.location.z = -.12 * math.exp(-max(0, f - (HOP[i - 1] + 13 if i else -99)) / 4) * (f >= (HOP[i - 1] + 13 if i else -99))
    p = smooth((f - 6) / 112); view(-66 - 10 * p, 25 - 4 * p, 21 - 2.6 * smooth((f - 90) / 40), (2.6 + p * (5 * GAP - 2.4), .2, 1.9), 0, 0)
full = len(A) < 2; S.render.resolution_percentage = 100 if full else int(A[0])
for i in (range(0, N, 2) if full else [int(x) for x in A[1:]]):
    d = 'n' if full else 'test'; p = f'{d}/board_{i:03d}.jpg'
    if full and os.path.exists(p): continue
    t = time.time(); fr(i); S.render.filepath = p[:-4] + '.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(p[:-4] + '.tmp.jpg', p); print('done', p, round(time.time() - t, 1), flush=True)
