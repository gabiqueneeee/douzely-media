"""Tool: the plan table on the building site. Each finished answer sets one numbered block; the eighth gets the hat."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe8ec', strength=.6, exposure=.3); exec(open('/home/claude/biz/tools/film/props.py').read())
FD = '/home/claude/biz/films/fivedaysite/'; exec(open(FD + 'common.py').read())
G = -9.0   # the ground, under the table
grp_ = grp(0, 0, 0); box(260, 200, .3, 0, 90, G - .3, 'conc', 0)
g = grp(); _city(g, -60, 60, 4, (7.5, 11.5), .5, 5, 0); link(bpy.data.objects.new('c1', fuse(g)), None, (0, 50, G)); g = grp(); _city(g, -80, 80, 9, (10, 14), 1.6, 6, 0); link(bpy.data.objects.new('c2', fuse(g)), None, (0, 70, G)); hills(108, 19, 'hill2', 4, parent=None); hills(100, 13, 'hill1', 9); daylight((0, 2, 2), top=66)
# the plot behind: scaffolding, crane
proto('scaf', _scaf); put('scaf', -12.5, 27, G, .12, 1.0); proto('mast', lambda g: _mast(g, 24)); proto('jib', _jib); put('mast', 19.5, 40, G); JB = put('jib', 19.5, 40, G + 24, .2)
mat('steel', '#dfe2e4', .42, .55)
# table: thick ply boards with a black steel edge
g = grp(); [box(44, 2.95, .5, 0, -7.6 + 3 * i, -.5, 'ply', .05, g) for i in range(6)]; link(bpy.data.objects.new('table', fuse(g))); box(44, .16, .62, 0, -9.2, -.56, 'ink', .04)
LT = laptop(5.3, 2.2, 0, -.05, w=15.2, open_=-.2)
# the plans, the tools
q = grp(-8.6, -3.6, .02, None, (0, 0, .13)); sheet(9.6, 6.72, tex('plan', rough=.75), .28, q, 10); proto('hat', _hat); proto('tin', _tin); proto('spool', _spool)
mug(-12.0, .3, 0, 'whg', 2.6, s=1.05)
for i in range(3): r = grp(-4.6 + i * .1, -4.6 + i * .28, .06, None, (0, 0, -.35 + .13 * i)); cyl(.13, 3.4, 0, 0, .13, ('d3', 'ink', 'd2')[i], r, rot=(0, pi / 2, 0), seg=6, bev=0); lathe([(.13, 0), (.02, .42)], 0, 0, .13, 'plyv', r, 6, (0, -pi / 2, 0)) if i != 1 else None; lathe([(.05, 0), (0, .16)], -.27, 0, .13, 'ink', r, 6, (0, -pi / 2, 0)) if i != 1 else None; 
FN = grp(2.5, -6.6, .03); [rrect(1.3, 3.8, .12, .05, k, 0, 1.6, .055 * i, grp(0, 0, 0, FN, (0, 0, 1.0 - .3 * i)), bev=.01) for i, (_, k, c) in enumerate(DAYS)]; cyl(.12, .36, 0, 0, 0, 'galv', FN)   # five colour cards
# eight blocks: a small house wall. (column, row)
BS = 1.78; BX = []; Bx0, By = -9.4, 3.6
def _blk(g, n): box(BS - .04, 1.7, BS - .04, 0, 0, 0, 'conc2', .09, g); box(BS - .3, .05, .16, 0, -.86, BS - .36, 'd5', 0, g); ltr(str(n), 1.55, 0, -.85, .26, 'ink', g, BIG, .05)
for i in range(8): c, r = ((0, 0), (1, 0), (2, 0), (.5, 1), (1.5, 1), (2.5, 1), (1, 2), (2, 2))[i]; proto(f'k{i}', _blk, i + 1); BX.append((put(f'k{i}', Bx0 + c * BS + BS / 2 - 1.5, By + .06 * (i % 3), 0, (.03, -.02, .015)[i % 3]), r * BS))
HAT = put('hat', Bx0 + 1.5 * BS + BS / 2 - 1.5, By, 0, .5, 1.25); PG = Pigeon(7.9, -5.0, 0, -.35, 1.35)
A = [44, 56, 67, 78, 89, 100, 111, 136]
def fall(o, f, t1, z, h=7, d=9):
    """lands exactly at t1, then one small hop"""
    t = (f - t1 + d) / d; hide(o, t <= 0); u = (f - t1) / 7; o.location.z = z + (h * (1 - t * t) if t < 1 else .28 * 4 * u * (1 - u) if u < 1 else 0)
def pose(f):
    for (o, z), t in zip(BX, A): fall(o, f, t, z)
    fall(HAT, f, 148, 3 * BS, 6); HAT.rotation_euler = (.0, .10 * math.exp(-max(0, f - 148) * .2) * math.sin((f - 148) * .9) if f > 148 else 0, .5)
    PG.pose(f, .55 * smooth((f - 30) / 6) * (1 - smooth((f - 64) / 6)) + .5 * smooth((f - 96) / 6), max(0, math.sin(f * .3)) * (f % 60 < 24), 0)
    JB.rotation_euler.z = .25 + .16 * smooth(f / 160)
    k = smooth(f / 156); view(-91.5 + 3.5 * k, 8.6 - .6 * k, 34 - 1.4 * k, (-.4, 1.0, 4.45), lens=45); focus(31.5, 3.2)
if __name__ == '__main__': run('tool', 158, pose)
