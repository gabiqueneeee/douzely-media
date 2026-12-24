"""Hook: three colleagues' cards turn round and show their Chinese side. The newcomer's card turns too: nothing on the back."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe9f5', strength=.5, exposure=.5); exec(open('/home/claude/biz/tools/film/props.py').read()); exec(open('/home/claude/biz/films/tricard/common.py').read())
office(-3); office_light(); W_ = 8.8
P = [('chan_en', 'chan_zh', -15.2, 3.0, .16), ('lee_en', 'lee_zh', -5.4, 1.3, .06), ('wong_en', 'wong_zh', 4.4, 1.3, -.05), ('mh_en', None, 14.4, -.8, -.12)]; C = []
for a, b, x, y, r in P: q = grp(x, y, 0, None, (0, 0, r)); stand(0, 0, W_, q); g, _, _ = card(a, b, W_, q); g.location = (0, 0, .62 + W_ * .3); C.append((g, q))
seal(-19.6, -4.6, s=1.0); inkpad(-16.2, -6.0); teacup(5.2, -6.6, 1.05); pot(23.4, 6.5, 1.6); books(-24.5, 5.5, .2); cyl(.13, 6, 7.6, -5.9, .13, 'red', rot=(pi / 2, 0, 1.2)); 
def turn(f, t0, n=17): return pi * back((f - t0) / n, 1.1) if f > t0 else 0
def pose(f):
    for i, (g, q) in enumerate(C):
        a = turn(f, (16, 26, 36, 62)[i]); u = min(1, max(0, (f - (16, 26, 36, 62)[i]) / 17)); g.location.z = .62 + W_ * .3 + 1.3 * math.sin(pi * u)
        if i == 3 and f > 88: v = f - 88; a += .30 * math.sin(v * .42) * math.exp(-v * .075)
        g.rotation_euler = (0, 0, a)
    k = smooth(f / 60); j = smooth((f - 54) / 40); view(-90 - 3 * (1 - k) + 2 * j, 8, 52 - 8 * j, (.2 + 5.2 * j, 0, 7.0 - .5 * j), lens=44)
if __name__ == '__main__': run('hook', 126, pose)
