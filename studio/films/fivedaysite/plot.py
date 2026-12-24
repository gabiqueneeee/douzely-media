"""the place: the open studio on the left, the building plot with the steel frame on the right. Used by hook and win"""
SX, FX, FY = -8.2, 5.9, 1.6
def place(extra=True):
    for n, f in (('shop', _shop), ('door', _door), ('frame', _frame), ('scaf', _scaf), ('bay', _bay), ('bike', _bike), ('carton', _carton), ('cartono', lambda g: _carton(g, open_=True)), ('ladder', _ladder), ('cone', _cone), ('bucket', _bucket), ('bricks', _bricks), ('sacks', _sacks), ('mixer', _mixer), ('barrow', _barrow), ('shovel', _shovel), ('barrier', _barrier), ('hat', _hat), ('spool', _spool)): proto(n, f)
    box(260, 200, .3, 0, 60, -.62, 'conc', 0); g = grp(); paving(g, -26, 0, -13.4, 7.4, 2.6); link(bpy.data.objects.new('pav', fuse(g)))
    paving(grp(), 0, 26, -13.4, -3, 2.6, 0, 2); box(.45, 10.6, .42, -.2, 2.2, -.3, 'kerb', .06); box(26, .45, .42, 13, -3.0, -.3, 'kerb', .06)
    q = random.Random(8); n = 60; surf([[(0 + 26 * i / n, -2.8 + 14 * j / 30, -.12 + .13 * math.sin(i * .5 + j * .3) * math.sin(j * .7 + 1) + q.uniform(-.035, .035)) for j in range(31)] for i in range(n + 1)], 'earth')
    for _ in range(46): x, y = q.uniform(.4, 24), q.uniform(-2.3, 8); r = q.uniform(.07, .2); ball(r, x, y, .02, q.choice(('slab1', 'slab2', 'clay', 'dirt2')), None, (1.2, 1, .7), 8)
    put('shop', SX, 0); put('frame', FX, FY); put('scaf', FX, FY + 1.9, 0)
