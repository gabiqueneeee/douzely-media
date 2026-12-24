import sys; MODE = sys.argv.pop(1)
exec(open('kit.py').read()); random.seed(5)
M['set'] = mat('set', '#f3d3c8', .95); M['arch'] = mat('arch', '#e2a79b', .9); M['arch2'] = mat('arch2', '#c8736f', .9); M['ink'] = mat('ink', '#3a1224', .5); M['bub'] = mat('bub', '#fffaf6', .45); M['scr'] = mat('scr', '#fbeee8', .3, emit=.35)
bpy.ops.mesh.primitive_plane_add(size=160, location=(0, 0, 0)); bpy.context.object.data.materials.append(M['set'])
box(90, .5, 60, 0, 13, -1, 'set', 0)
def arch(x, y, r, h, th, m): box(2 * r, th, h, x, y, 0, m, .05); cyl(r - .004, th - .012, x, y + th / 2 + .012, h, m, rot=(math.pi / 2, 0, 0), seg=96, bev=.05)
arch(4.2, 11.4, 5.4, 8.6, .8, 'arch'); arch(4.2, 10.4, 3.9, 7.4, .8, 'arch2')
cyl(3.6, .7, 4.2, 3, 0, 'plum', seg=96, bev=.1); cyl(2.9, .45, 4.2, 3, .7, 'wine', seg=96, bev=.08)
# material samples as props
box(2.2, 2.2, .3, 9.6, 2.2, 0, 't1', .05, rot=.4); box(2.2, 2.2, .3, 9.9, 2.3, .3, 't2', .05, rot=.1); g = grp(9.8, 2.2, .6); cyl(.55, 1.1, 0, 0, 0, 'wine', g, .7)
for k in range(13): a = k * 2.4; h = 1.9 + .17 * k; rr = .3 + .05 * k; o = ball(.6, rr * math.cos(a), rr * math.sin(a), h, 'green' if k % 2 else 'green2', g, (.42, .12, 1)); o.rotation_euler = (.55 * math.sin(a), .55 * math.cos(a), a)
g = grp(-.7, 1.2); box(1.5, 1.5, 1.5, 0, 0, 0, 'yellow', .12, g); ball(.62, .1, 0, 2.1, 'wine', g); cyl(.7, 2.4, 1.0, 1.6, 0, 'blush', g, bev=.08)
P_ = grp(4.2, 3, 1.15); box(4.3, .5, 8.8, 0, 0, 0, 'plum', .24, P_); box(4.0, .06, 8.4, 0, -.24, .2, 'ink', .02, P_)
if MODE == 'chat':
    box(3.8, .04, 8.1, 0, -.28, .35, 'scr', .02, P_); box(3.8, .03, 1.0, 0, -.31, 7.45, 'wine', 0, P_); cyl(.32, .05, -1.35, -.33, 7.95, 'yellow', P_, rot=(math.pi / 2, 0, 0)); text('Karen Ho', .42, .1, -.36, 7.95, 'linen', P_)
    BU = []
    for i, (t0, x, z, w, L, m) in enumerate(((8, -1.0, 7.6, 7.6, ('Hi! We just got a flat', 'in Happy Valley, 780 sq ft.'), 'bub'), (34, .0, 5.1, 8.4, ('New floor, paint, bathroom,', 'kitchen, wardrobes, lights.'), 'bub'), (62, -1.2, 2.9, 4.6, ('How much?',), 'yellow'))):
        g = grp(4.2 + x - .8, 2.1 - .35 * i, z); h = .75 + .72 * len(L); box(w, .42, h, 0, 0, -h / 2, m, .2, g)
        for k, s in enumerate(L): text(s, .58 if len(L) > 1 else .74, 0, -.24, (len(L) - 1) * .34 - k * .7, 'ink', g)
        BU.append((t0, g, g.location.copy(), x))
    def setf(f):
        P_.rotation_euler.z = .10 - .12 * smooth(f / 100); P_.location.z = 1.15 + (.05 * math.sin(f * 2.6) if any(0 < f - b[0] < 8 for b in BU) else 0)
        for t0, g, l, x in BU:
            t = (f - t0) / 13; hide(g, t <= 0); k = back(t); g.scale = [max(.01, k)] * 3; e = out(t); g.location = (l.x + (1 - e) * (-x + .8), l.y + (1 - e) * .8, l.z - (1 - e) * 1.2 + .05 * math.sin(f * .07 + t0))
        k = smooth(f / 100); view(-94 + 7 * k, 7 + 2 * k, 30 - 3 * k, (4.2, 3, 5.3), -.17, .0)
    N = 100
else:
    pic(3.8, 8.1, picmat('tex_quote.png', .35, .3), 0, -.28, 4.4, P_, (math.pi / 2, 0, 0))
    bt = grp(4.2, 2.2, 1.9); box(4.9, .6, 1.35, 0, 0, -.67, 'yellow', .28, bt); text('Accept', .86, 0, -.34, 0, 'ink', bt, bev=.006)
    tk = grp(6.9, 1.6, 8.4); cyl(1.35, .4, 0, .2, 0, 'wine', tk, rot=(math.pi / 2, 0, 0), bev=.09, seg=72)
    for a, l, x, z in ((-.75, 1.35, .38, .1), (.75, .75, -.42, -.18)): o = box(.3, .2, l, x, -.28, z, 'linen', .07, tk); o.rotation_euler.y = -a; o.location = (x - math.sin(-a) * l / 2, -.28, z - math.cos(a) * l / 2)
    CF = [(box(random.uniform(.25, .5), .04, random.uniform(.35, .7), 0, 0, 0, random.choice(['yellow', 'rose', 'wine', 'plum', 'linen', 't2']), .01), random.uniform(0, 6.28), random.uniform(3, 11), random.uniform(6, 13), [random.uniform(-7, 7) for _ in range(3)], random.uniform(-3, 1)) for _ in range(110)]
    def setf(f):
        P_.rotation_euler.z = -.12 + .14 * smooth(f / 100); t = (f - 12) / 13; hide(bt, t <= 0); bt.scale = [max(.01, back(t))] * 3
        pr = cl((f - 44) / 4) * (1 - out((f - 48) / 8)); bt.location.y = 2.2 + .42 * pr
        t = (f - 50) / 14; hide(tk, t <= 0); tk.scale = [max(.01, back(t))] * 3; tk.rotation_euler.z = (1 - out((f - 50) / 22)) * 3.1
        for o, a, r, v, w, dy in CF:
            q = (f - 49) / 30; hide(o, q <= 0)
            if q > 0: z = 3 + v * q - 5.2 * q * q; o.location = (4.2 + math.cos(a) * r * q * .9, 1.4 + dy * q, max(.06, z)); o.rotation_euler = [w[i] * q for i in range(3)] if z > .06 else (math.pi / 2, 0, w[2])
        k = smooth(f / 100); view(-84 - 8 * k, 9 - 2 * k, 29 - 2.5 * k, (4.2, 3, 5.0), -.15, .0)
    N = 112
bg.inputs[0].default_value = lin('#f7dcd2'); bg.inputs[1].default_value = .6
light('SUN', (-9, -12, 15), (3, 4, 2), 2.6, .16, (1, .9, .8)); light('AREA', (18, -10, 9), (4, 3, 4), 1500, 8, (1, .76, .72))
cam.data.lens = 50
run(MODE, N, setf)
