exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#7d90cc', strength=.34, exposure=.45); exec(open('/home/claude/biz/tools/film/props.py').read())
exec(open('/home/claude/biz/films/bestbits/common.py').read())
# ---- the same studio, now close to the table
WY = 13; box(120, .4, 60, 0, WY + .2, -20, 'wallb', 0); foamwall(3.0, WY - .2, 7.6, 8, 6, lambda i, j: 'foamy' if (i + 2 * j) % 5 == 1 else ('foamk2' if (i * 3 + j) % 3 else 'foamk')); slats(2.9, 23.6, WY - .1, -4, 7.3)
rrect(48, 17, 2.2, .6, 'nut', 1.0, 1.6, -.6, bev=.14)
# ---- phone on its stand
PX = 6.4; proto('stand', _stand, 6.6); put('stand', PX, .9, 0); ph = phone(PX, .9, .56, (-.05, 0, -.08), h=12.6)
# ---- tape machine at the back left, mic, headphones, speaker
proto('deck', _deck); DG = grp(-9.6, 5.2, .14, None, (0, 0, .16)); DG.scale = [.92] * 3; put('deck', 0, 0, 0, 0, 1, DG); proto('reel', _reel); proto('reel2', _reel, 1.6, 'alu', .5); RL = [put('reel', -2, -.45, 5.05, 0, 1, DG), put('reel2', 2, -.45, 5.05, 0, 1, DG)]; proto('ndl', _needle); ND = [put('ndl', s * 2.75, -.24, 1.72, 0, 1, DG) for s in (-1, 1)]
proto('micY', _mic, 'sun'); proto('shock', _shock); g = grp(-1.6, 1.9, 5.2, None, (0, .42, 0)); put('micY', 0, 0, 0, 0, 1.25, g); put('shock', 0, 0, 0, pi, 1.25, g); boom((1.2, 5.4, 0), (-3.9, 5.2, 7.4), (-2.75, 2.0, 4.6)); cable([(-2.5, 2.0, 2.4), (-3.0, 2.8, 1.0), (-2.2, 4.0, .08), (0, 4.4, .08), (3.4, 4.6, .08), (7.4, 5.6, .08), (12, 7.5, .08)], .07)
proto('cst', _canstand); proto('cans', _cans, 'sun'); put('cst', 14.4, 2.2, 0, 0, 1.12); o = put('cans', 14.4, 2.2, 1.98, .28, 1.28)
proto('spk', _spk); put('spk', 18.6, 7.0, 0, -.32, 1.7)
# ---- in front
proto('mugC', _mug, 'coral'); put('mugC', -14.6, .6, 0, 2.7, 1.15); SG, op = scissors('coral', 4.4); SG.location = (-6.6, -5.0, .2); SG.rotation_euler = (-pi / 2, 0, -1.72); op(.24)
proto('tb', _tapebox); put('tb', 13.6, -3.2, 0, .25, 1.05); put('tb', 13.9, -3.0, .54, -.12, 1.0); proto('reel3', _reel, 1.6, 'sun', .8); put('reel3', 13.9, -3.0, 1.32, (-pi / 2, 0, .5), .82)
proto('snake', _snake, 3, 'pot', 12, 3.6); put('snake', -17.4, 6.4, 0, .6, 1.35)
# ---- the ribbon on its edge, between the things
RW = 1.7; zc = RW / 2 + .03; FL = [(-10.0, 9.6), (-7.0, 9.4), (-5.0, 8.2), (-4.7, 5.6), (-5.4, 3.0), (-8.0, 1.2), (-11.6, .4), (-14.4, -1.0), (-13.4, -2.9), (-10.0, -2.5), (-7.4, -1.6), (-4.4, -2.0), (-1.6, -3.7), (1.4, -4.9), (4.4, -4.5), (7.6, -4.4), (10.0, -4.9), (11.0, -3.4), (10.6, -1.2), (11.6, .2), (13.4, .1), (16.0, -.7), (18.6, -1.6), (22, .2), (26, 1)]
fl = np.array(curve(FL[::-1], 14)); P = even(np.concatenate([fl, 0 * fl[:, :1] + zc], 1), .13); W = np.tile((0, 0, -1.), (len(P), 1)); rm, GOLD = ribmat('gold_tool'); RB = Ribbon(P[::-1], W, RW, rm); print('ribbon', RB.total)
pendant(-3.5, 4.5, 17.5, 5200, 2.3); light('SPOT', (-9, -15, 17), (4, 1, 4), 5200, .95, '#ffd9a8'); light('AREA', (18, -13, 12), (5, 2, 4), 1300, 8, '#b4c9ff'); light('AREA', (-15, -12, 14), (-6, 2, 3), 1000, 8, '#ffe0b8'); light('AREA', (14, 8, 15), (13, WY, 9), 500, 5, '#ffd9a0')
def pose(f):
    for i, r in enumerate(RL): r.rotation_euler.y = f * (.05, .066)[i]
    for i, n in enumerate(ND): n.rotation_euler.y = .1 + .4 * math.sin(f * .19 + i * 1.7) * math.sin(f * .071 + i)
    GOLD.default_value = smooth((f - 26) / 30); k = smooth(f / 118); ph.rotation_euler.z = -.14 + .1 * k; view(-97 + 8 * k, 12.5 - 2 * k, 38 - 3.2 * k, (.9 + .7 * k, 1, 6.05), 0, 0, 43)
S.cycles.adaptive_threshold = .12; light_cheaply(); run('tool', 120, pose)
