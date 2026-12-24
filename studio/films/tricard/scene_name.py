"""Name: the letters stand on the edge of a slate desk in front of an evening skyline, three cards behind them; the seal comes down on the desk."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#c9d8ee', strength=.45, exposure=.4); exec(open('/home/claude/biz/tools/film/props.py').read()); exec(open('/home/claude/biz/films/tricard/common.py').read())
mat('t1', '#6f86a0', .8); mat('t2', '#8398af', .8); mat('t3', '#5d7590', .8); glow('win_', '#ffe2ac', 1.6)
mat('ink_', '#14263a', .3, coat=.6); sky(((0, '#ffd9b8'), (.25, '#f2b7a0'), (.5, '#b9a6bf'), (.8, '#7f93b5'), (1, '#5f7ba3'))); random.seed(6); skyline(46, -52, 52, (8, 17), ('t1', 't2', 't3'), 'win_', .4, 6, -3); water('#6c86a3', 112, 200)
box(90, 16, 30, 0, 2, -30, 'slate3', .15); box(90, 16.4, .5, 0, 2, -.42, 'slate2', .12); box(90, .25, .22, 0, -6.1, -.9, 'gold', .04)
box(60, 4.6, 2.6, 0, 6.2, 0, 'walnut', .12); L = word('TriCard', 11.5, 0, -1.5, 0, ['ink_', 'ink_', 'ink_', 'red', 'red', 'red', 'red'], .42, .75, .07, CB); BK = []
for n, x, r in (('mh_en', -15.2, .14), ('mh_tc', 0, 0), ('mh_sc', 15.2, -.14)): q = grp(x, 6.2, 2.6, None, (0, 0, r)); stand(0, 0, 11, q); c, _, _ = card(n, None, 14, q); c.location = (0, 0, .6 + 4.2); BK.append(q)
SL = seal(20.3, -3.0, s=1.15); inkpad(23.8, -3.8); teacup(-21.4, -3.2, 1.1); CF = confetti(0, -2, 9, ['red', 'red2', 'cardw', 'gold'], 100, 8)
light('SUN', (-16, -20, 20), (0, 0, 4), 2.6, .12, '#ffe6cd'); light('AREA', (24, -14, 14), (0, 0, 4), 3000, 10, '#cfe0ff'); light('AREA', (0, 30, 14), (0, 0, 6), 3500, 16, '#ffc9a6')
def pose(f):
    for i, q in enumerate(BK): t = (f - 2 - 5 * i) / 16; hide(q, t <= 0); q.location.z = 2.6 - 14 * (1 - back(t, 1.1)) if t < 1 else 2.6
    rise(L, f, 20, 0, 5.0, 1.0); drop(SL, f, 62, 0, 16, 16); burst(CF, f, 74)
    k = smooth(f / 130); view(-94 + 5 * k, 7, 60 - 3 * k, (0, 0, 3.4), lens=44)
if __name__ == '__main__': run('name', 138, pose)
