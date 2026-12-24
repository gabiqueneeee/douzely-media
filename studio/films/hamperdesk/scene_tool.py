exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfeee6', strength=.5, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/hamperdesk/common.py').read()); stock()
# ---- the counter of the shop, by day
mat('wallc', '#bcdcc7', .9); mat('dado', '#1b5a46', .5, coat=.15)
panels(-34, 34, 11, 3.2, 30, 'wallc', 2.4); box(80, .7, .4, 0, 11, 3.0, 'dado', .08); panels(-34, 34, 10.8, -4, 3.0, 'dado', 2.4)
boards(-24, 26, -6.4, 8.4, 0, 'oak', 7, .6)
# shelf at the right with goods, ribbons on a rod at the left
box(9.5, 2.3, .28, 16.6, 9.8, 9.0, 'walnut', .05); shelf_items(12.2, 21, 9.7, 9.28, 5, ('jarA', 'jarC', 'tinA', 'jarD', 'packB', 'jarB'), 1)
mat('lapb', '#e6e4da', .32, .35); LP = laptop(5.3, 1.2, 0, -.06, body='lapb', w=15, open_=-.24)
# ---- left: a finished hamper, cheese on a board; right and front: what the packer uses
[proto(f'h{k}', full_hamper, k, liner='ging') for k in (0,)]
HM = grp(-8.0, 4.6, 0, None, (0, 0, .1)); put('h0', 0, 0, 0, 0, 1.12, HM); put('bowS', -.6, -2.35, 1.6, (-.08, 0, 0), 1.15, HM); put('tag0', 1.5, -2.45, 2.75, (-.06, .08, 0), 1, HM)
box(4.4, 2.9, .22, -8.2, -.9, 0, 'walnut', .08, rot=.14); put('comte', -8.8, -.7, .22, .35, .98); put('wedge', -6.8, -1.5, .22, .25, .85); put('grapes', -11.4, -2.2, 0, .5, .95); put('fig', -6.2, .1, .22); put('jarA', -4.1, 3.6, 0, .15, 1.05); put('jarB', -3.2, 5.2, 0, -.1, 1.05); put('wineD', -12.3, 3.6, 0, .1, 1.05); put('wineB', -13.6, 5.2, 0, -.1, 1.05)
put('spoolR', -4.7, -2.0, 0, .55, .95); put('spoolG', -3.6, -3.3, 0, -.35, .72)
surf([[(-5.1 + i * .12 + a * .15, -2.9 - .9 * math.sin(i * .11) + a, .03 + .3 * math.sin(i * .5) ** 2 * (i < 14)) for a in (-.27, .27)] for i in range(26)], 'ribbon', None, .02, m2='ribbon_in')
put('giftC', 15.6, 4.2, 0, -.25, 1.35); put('giftE', 14.7, 1.6, 0, .3, 1.2); put('wineA', 14.1, 6.6, 0, .1, 1.1); put('wineC', 16.4, 5.6, 0, 0, 1.1); put('scis', 14.2, -2.0, .1, -.7, 1); mug(16.0, -.8, 0, 'bottlegloss', 3.6, s=.9)
for k, (x, y, r) in enumerate(((-1.6, -4.5, .25), (.4, -4.9, -.12))): put(f'tag{k + 2}', x, y, .09 + k * .05, (-pi / 2, 0, r + pi), .001)
# ---- twine above the laptop: real tags arrive while the list on the screen becomes tags
TW = [(-5.0, 5.5, 14.2), (0, 5.4, 13.25), (5.3, 5.3, 12.95), (10.6, 5.4, 13.25), (15.8, 5.5, 14.2)]; twine(TW, .06); TD = dense(TW, .05); TG = []
for i in range(7): x = -1.0 + i * 2.1; p = TD[int(np.argmin(abs(TD[:, 0] - x)))]; TG.append(put(f'tag{i}', p[0], p[1] - .02, p[2] + .06, 0, .78))
light('SUN', (-10, -11, 14), (0, 3, 2), 3.4, .1, '#ffeccd'); light('AREA', (18, -10, 10), (3, 2, 3), 1500, 8, '#e4f1ff')
T0 = 68
def pose(f):
    for i, t in enumerate(TG):
        t0 = T0 + i * 6; pop(t, f, t0, 11); t.scale = [s * .78 for s in t.scale]; a = max(0, f - t0); t.rotation_euler = (0, .4 * math.exp(-a / 11) * math.sin(a * .42) + .02 * math.sin(f * .08 + i), 0)
    k = smooth(f / 118); view(-95 + 7 * k, 14 - 1.5 * k, 33 - 3 * k, (.9 + .8 * k, 2, 6.4 + .3 * k), 0, 0, 44)
light_cheaply(); run('tool', 120, pose)
