"""Win: one card turns from English to Traditional to Simplified Chinese, then all three stand side by side with the seal."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe9f5', strength=.5, exposure=.5); exec(open('/home/claude/biz/tools/film/props.py').read()); exec(open('/home/claude/biz/films/tricard/common.py').read())
office(-3); office_light(); W_ = 15.0; H_ = W_ * .6
g, F, B = card('mh_en', 'mh_tc', W_); F2 = pic(W_ * .985, H_ * .985, face('mh_sc'), 0, -W_ * .011 - .014, 0, g, (pi / 2, 0, 0)); ST = [stand(0, 0, W_ * .8) for _ in range(3)]
A1, _, _ = card('mh_en', None, W_); A2, _, _ = card('mh_tc', None, W_)
seal(19.0, -6.4, s=1.1); inkpad(15.2, -7.6); teacup(-17.4, -6.6, 1.05); pot(-23.5, 6.5, 1.6); cyl(.14, 6.4, -13.2, -7.2, .14, 'red', rot=(pi / 2, 0, -1.1)); CF = confetti(0, -1, 9, ['red', 'red2', 'cardw', 'gold'], 90, 5)
S1 = .80
def pose(f):
    up = back((f - 0) / 16, 1.2); a = pi * back((f - 26) / 20, 1.0) if f > 26 else 0; b = pi * back((f - 56) / 20, 1.0) if f > 56 else 0; s = smooth((f - 84) / 26); sc = 1 + (S1 - 1) * s; z = .6 + H_ / 2 * sc
    g.location = (3.5 + (13.2 - 3.5) * s, 0, z - 9 * (1 - up) + 1.5 * math.sin(pi * min(1, max(0, (f - 26) / 20))) + 1.5 * math.sin(pi * min(1, max(0, (f - 56) / 20)))); g.rotation_euler = (0, 0, a + b - .10 * s); g.scale = [sc] * 3; hide(F, f > 48); hide(F2, f <= 48)
    for o, x, r, y in ((A1, -13.2, .10, .6), (A2, 0, 0, 1.0)): hide(o, f <= 82); o.scale = [sc] * 3; o.location = (3.5 + (x - 3.5) * s, y + .35, z + 1.0 * math.sin(pi * s)); o.rotation_euler = (0, 0, r * s)
    for q, x, r, i in zip(ST, (13.2, -13.2, 0), (-.10, .10, 0), range(3)): q.location = (3.5 + (x - 3.5) * s, (0, .95, 1.35)[i], -.62 * (1 - up)); q.rotation_euler = (0, 0, r * s); hide(q, i > 0 and f <= 82); q.scale = (1 - .18 * s, 1, 1)
    burst(CF, f, 108)
    k = smooth(f / 137); view(-93 + 6 * k, 8, 54 + 2 * smooth((f - 80) / 40), (.8 * (1 - s), 0, 8.0), lens=44)
if __name__ == '__main__': run('win', 138, pose)
