exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dcd6ff', strength=.46, exposure=.35); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/biendit/common.py').read()); exec(open(FD + 'room.py').read())
wall(); desktop()
# ---- the wall map of France, on its rods
MP = grp(14.9, WY - .5, 10.1); MP.scale = [.86] * 3; pic(10.2, 10.6, tex('map', rough=.7), 0, -.03, 0, MP, UP); box(10.2, .04, 10.6, 0, 0, -5.3, 'page', 0, MP); [cyl(.24, 11.2, -5.6, 0, z, 'nut', MP, rot=(0, pi / 2, 0), seg=20) for z in (5.35, -5.35)]; [ball(.33, s * 5.65, 0, z, 'nut', MP, seg=16) for s in (-1, 1) for z in (5.35, -5.35)]; rods([[(-4.4, 0, 5.4), (0, .1, 7.2), (4.4, 0, 5.4)]], .05, 'redd', 6, parent=MP); ball(.18, 0, .05, 7.2, 'brass2', MP, seg=12)
# ---- the phone, standing in a wooden pen rest on three exercise books
PX = 5.2; proto('cahA', _cahier, 'redm', 'cah2', 9.4, 7.0, .62, 'redd'); proto('cahB', _cahier, 'yel', 'cah1', 8.6, 6.4, .55, 'yeld'); proto('cahC', _cahier, 'vio', 'cah0', 9.0, 6.6, .6, 'viod')
put('cahB', PX - .1, 1.5, 0, -.07); put('cahA', PX + .1, 1.6, .55, .03)
rrect(7.0, 2.4, .5, .55, 'oak', PX, 1.0, 1.18, bev=.12); box(5.9, .95, .2, PX, 1.0, 1.64, 'nut', .05); ph = phone(PX, 1.0, 1.7, (-.05, 0, -.08), h=12.2)
# ---- the box with its marked label, and the lamp that was in it
lampmat(.35); proto('pbox', _pbox); BX = grp(-8.6, 6.4, 0, None, (0, 0, .16)); BX.scale = [.68] * 3; put('pbox', 0, 0, 0, 0, 1, BX); LG = labgrp(BX); rrect(LBW, LBH, .16, .035, 'page', 0, 0, 0, LG, bev=0); pic(LBW - .1, LBH - .1, tex('label_marked', rough=.7), 0, 0, .038, LG)
proto('lant', _lantern); put('lant', -3.3, 5.0, 0, .2, .98)
proto('glo', _globe); put('glo', -15.2, 5.6, 0, .2, 1.12)
# ---- in front
proto('pen', _pen); put('pen', -7.2, -4.0, .62, (0, pi / 2 - .008, .06), .98); proto('ink', _inkb); put('ink', 12.4, .9, 0, -.12, 1.05); proto('apple', _apple); put('apple', -12.2, .6, 0, .5, 1.02)
proto('boat', _boat); put('boat', -5.2, -.6, 0, -.5, 1.15); put('boat', -8.3, .9, 0, .35, .85); proto('pot', _pot); put('pot', 14.6, 4.8, 0, .3, 1.18)
proto('ruler', _ruler, 12); put('ruler', 12.0, -4.6, 0, .32, 1.0); proto('eras', lambda g: loft2(g, 1, 1)); put('eras', 10.9, -2.0, 0, -.5, 1.0); proto('sharp', _sharp); put('sharp', -10.0, -2.6, 0, .4, 1.1)
light('SUN', (-13, -10, 14), (0, 0, 0), 4.6, .045, '#ffdfb4'); gobo((2, 8, 6), (-13, -10, 14), 30, 34, 26, 3, 2, 1.3); light('AREA', (17, -13, 13), (4, 3, 4), 1500, 9, '#e4dcff'); light('AREA', (-4, -16, 17), (4, 6, 6), 700, 8, '#fff3e0')
def pose(f):
    k = smooth(f / 118); ph.rotation_euler.z = -.13 + .1 * k; view(-97 + 8 * k, 11.5 - 2.5 * k, 37.0 - 3.6 * k, (.5 + .8 * k, 1, 6.8), 0, 0, 43)
S.cycles.adaptive_threshold = .12; light_cheaply(); run('tool', 120, pose)
