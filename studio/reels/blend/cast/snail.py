# The snail. Small, polite, faster than the sloth. Looks forward along -Y like everyone.
from cast.toy import *
class Snail(Toy):
    SEED = 8
    def __init__(s, shell='#e2533a', swirl='#ffe3c0', skin='#b9c65a'):
        s.body = empty('snail'); s.shell = empty('shell', s.body); M = mat(skin, .38); s.slug = hose('slug', M, 22, s.body); s.neck = empty('neck', s.body); hang(ball(.088, (0, 0, 0), M), s.neck); s.stalks = [hose('stalk', M, 12, s.body) for _ in 'lr']; s.tips = [empty('tip', s.body) for _ in 'lr']; s.eyes = [Eye(q, (0, 0, 0), .066, skin, size=.7) for q in s.tips]
        b = ball(1, (0, 0, 0), mat(shell, .28)); b.scale = (.13, .215, .215); hang(b, s.shell)
        for d in (-1, 1):
            k = hose('swirl', mat(swirl, .4), 60, s.shell); q = []
            for i in range(60): a = i / 59 * 4.3 * math.pi; r = .012 + .165 * (i / 59) ** .85; q.append((d * .13 * math.sqrt(max(0, 1 - (r / .215) ** 2)) + d * .001, r * math.cos(a), r * math.sin(a)))
            lay(k, q, (.010, .013, .015, .016))
        k = hose('smile', mat('#5d6a2a', .5), 10, s.neck); lay(k, [(.05 * math.sin(a), -.088 * math.cos(a * .6) - .001, -.03 - .016 * math.cos(a * 1.4)) for a in [-1 + i * .25 for i in range(9)]], (.005,))
    def pose(s, t, at=(0, 0, 0), turn=0, crawl=0, up=0, look=None, lids=.9, tall=1., bow=(0, 0), pupil=1.):  # crawl: distance gone, moves the wave of its foot. up: head raised. bow: the way the stalks bend (sideways, back)
        w = .5 + .5 * math.sin(crawl * 26); L = 1 + .12 * w; M = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z'); place(s.body, M); hd = V(0, -.27 * L, .17 + .09 * up + .006 * math.sin(t * 2.1)); s.neck.location = hd
        lay(s.slug, [(0, .36 / L ** .5, .025), (0, .22, .05 + .012 * w), (0, 0, .062), (0, -.16 * L, .07 + .012 * (1 - w)), (0, -.25 * L, .1 + .03 * up), hd], (.02, .05, .066, .072, .07, .078)); s.shell.location = (0, .05, .285 + .008 * w); s.shell.rotation_euler = (RAD(-6) + .05 * w, .03 * math.sin(t * 2), 0); s.w = M
        for i, d in enumerate((-1, 1)):
            tip = hd + V(.085 * d + bow[0] + .01 * math.sin(t * 2.3 + i), -.035 + bow[1], .25 * tall - .35 * (bow[0] ** 2 + bow[1] ** 2)); lay(s.stalks[i], [hd + V(.035 * d, -.01, .06), hd + V(.055 * d + bow[0] * .25, -.02 + bow[1] * .25, .15 * tall), tip], (.028, .022, .02)); s.tips[i].location = tip; y = p = 0
            if look is not None and len(look) == 3: q = (M @ Matrix.Translation(tip)).inverted() @ V(look); y, p = math.atan2(q.x, -q.y), math.atan2(q.z, math.hypot(q.x, q.y)); tw = cl(y, -2.2, 2.2) * .8; s.tips[i].rotation_euler = (0, 0, tw); y -= tw  # the whole eye turns: it is a snail
            elif look: s.tips[i].rotation_euler = (0, 0, 0); y, p = look
            else: s.tips[i].rotation_euler = (0, 0, 0)
            s.eyes[i].set(y, p, cl(lids * (1 - blink(t, 3.1, s.SEED)), 0, 1.15), size=pupil)
def make(): return Snail()
Z = .3
FACES = {'plain': dict(), 'bored': dict(lids=.35), 'shocked': dict(lids=1.15, tall=1.35, pupil=.75, up=1), 'looking': dict(look=(2, -1, .5)), 'blown': dict(bow=(-.16, .05), lids=.5)}
