exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#e2d8ff', strength=.42, exposure=.2); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/secondorder/common.py').read()); stock(*POTS, 'basket', 'tag', 'env1', 'env2', 'env3', 'parA', 'parB', 'parC', 'parD', 'parE', 'hstamp', 'pad', 'twball', 'scis', 'roll', 'treeG', 'dA', 'dB', 'dC', 'dD', 'dE')
[M[k].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].__setattr__('default_value', .3) for k in ('lit', 'lit2', 'curt')]
# ---- the packing table behind the shop: lilac wall on the left (calm: the words), a big window on the street on the right
mat('wallc', '#cdbaf5', .9); mat('dado', '#6b57bd', .55, coat=.1); mat('frame', '#fbf9ff', .45, coat=.2); WA, WB, WZ, WT = -4.4, 12.4, 5.6, 19.0; WY = 9.6
def wallpart(x0, x1, z0, z1): panels(x0, x1, WY, z0, z1, 'wallc', (x1 - x0) / round((x1 - x0) / 2.1)) if x1 - x0 < 30 and z0 < 5 and z1 > 20 else box(x1 - x0, .6, z1 - z0, (x0 + x1) / 2, WY + .3, z0, 'wallc', 0)
wallpart(WA - 21, WA, 3.4, 30); wallpart(WB, WB + 21, 3.4, 30); wallpart(WA, WB, 3.4, WZ); wallpart(WA, WB, WT, 30)
for i in range(16): box(2.0, .2, 6, -33 + i * 2.1, WY - .02, -3, 'dado', .06); box(2.0, .2, 6, -33 + (i + 16) * 2.1, WY - .02, -3, 'dado', .06)
box(80, .5, .4, 0, WY - .1, 3.1, 'frame', .08)
box(WB - WA + 1.6, 1.7, .34, (WA + WB) / 2, WY - .4, WZ - .3, 'frame', .08); [box(.55, .8, WT - WZ, x, WY + .15, WZ, 'frame', .06) for x in (WA, WB)]; [box(.28, .5, WT - WZ, WA + (WB - WA) * k / 3, WY + .25, WZ, 'frame', .05) for k in (1, 2)]; box(WB - WA, .4, .26, (WA + WB) / 2, WY + .25, 11.6, 'frame', .05)
sky(((0, '#ffd9c2'), (.2, '#efc3e4'), (.5, '#bba2f3'), (1, '#8f76e4')), y=130, top=40, power=1.05); box(200, 90, .1, 0, 58, -3.1, 'stone2', 0)
for n, x, k in (('dA', -14, .9), ('dC', -5.6, .95), ('dB', 2.4, 1.0), ('dE', 10, .86), ('dD', 18.6, .95), ('dA', 28.5, .92), ('dC', 37, .95), ('dB', -22, .95)): put(n, x, 62, -3, 0, k)
proto('cl0', _cloud, 0); proto('cl1', _cloud, 1); put('cl0', 1, 100, 24, 0, 1.0); put('cl1', 22, 100, 20, 0, 1.2); [put('treeG', x, 48, -3, x, k) for x, k in ((-2, 1.15), (14.5, 1.25), (24, 1.2))]
# on the window sill, and a shelf with pots over the words' left edge
for n, x, r, s in (('vaseC', 10.7, 0, .85), ('vaseN', -3.2, 0, .7)): put(n, x, WY - .5, WZ + .05, r, s)
for i in range(7): d = (WY + 2.4 + 6.2) / 7
g = grp()
for i in range(7): box(60, 2.34, .5, 0, -7.2 + 2.4 * i + 1.2, -.5, 'oak', .05, g)
box(60, .5, 1.6, 0, -7.0, -2.2, 'walnut', .05, g); PRO['table'] = fuse(g); put('table')
mat('lapb', '#ece9f6', .3, .3); LP = laptop(3.6, 1.0, 0, -.05, body='lapb', w=14.4, open_=-.22)
# ---- left: the same basket, parcels ready to go
proto('bk', _bk); bg = grp(-8.3, 1.4, 0, None, (0, 0, .2)); put('bk', 0, 0, 0, 0, 1.08, bg); put('tag', .8, -2.35, 2.5, (-.04, .1, -.05), 1.0, bg)
put('parC', -12.9, 5.6, 0, .12, 1.15); put('parB', -13.0, 5.5, 2.78, -.14, 1.05); put('parE', -5.6, 6.9, 0, -.06, 1.1); put('parD', -5.5, 6.8, 1.0, .2, .95); put('twball', -13.2, .2, 0, .4, 1.1)
st_ = grp(-8.6, -3.3, .02, None, (0, 0, .22)); perf(st_, 1.75, 'b1', .04, 9); s2 = grp(-6.6, -3.0, .02, None, (0, 0, -.16)); perf(s2, 1.75, 'w1', .04, 9)
for i, k in enumerate(('w1', 'w2', 'w3', 'b1', 'b2', 'c1', 'c2', 'c3')): perf(grp(-13.75 + i * 1.15, WY - .06, 7.05 + .1 * math.sin(i * 2.3), None, (pi / 2, .05 * math.sin(i * 4.1), 0)), 1.06, k, .05, 9)   # the eight stamps of the eight emails
# ---- right: the letterbox of the app, on the table
LB = letterbox(14.3, 3.2, 0, .72, 1.06, 3.1); EV = grp(-1.4, 0, 3.88, LB['g']); put('env1', 0, 0, 0, (0, 0, 0), .78, EV); put('scis', 12.0, -3.0, .1, -.8, 1); put('cupL', 13.7, -1.0, 0, -.4, .95); put('pad', 16.4, -3.4, 0, -.3, .8)
light('SUN', (-10, -11, 13), (0, 3, 2), 4.2, .08, '#ffe3c0'); light('AREA', (18, -10, 11), (3, 2, 3), 1100, 8, '#d9d0ff')
T0 = 62   # the reminder leaves in the app
def pose(f):
    a = smooth((f - T0) / 9); LB['lid'].rotation_euler.y = -1.75 * a; LB['flag'].rotation_euler.y = 1.5708 * (1 - back((f - T0 - 6) / 12)) if f > T0 + 6 else 1.5708
    e = back((f - T0 - 8) / 15, 1.4) if f > T0 + 8 else 0; hide(EV, f <= T0 + 6); EV.location = (-1.0 - 1.5 * e, -.02, 3.92 + .3 * e); EV.rotation_euler = (0, .12 * e, -.62 * e)
    k = smooth(f / 118); view(-95.5 + 6 * k, 10.5 - 1.2 * k, 37.5 - 2.7 * k, (1.5 + .6 * k, 2, 5.75), 0, 0, 43)
light_cheaply(); run('tool', 120, pose)
