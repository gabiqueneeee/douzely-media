"""Hook: the studio is open today. The website next door is an empty frame with a sign, and the sign slips."""
exec(open('/home/claude/biz/tools/film/studio.py').read()); init(world='#dfe8ec', strength=.6, exposure=.3); exec(open('/home/claude/biz/tools/film/props.py').read())
FD = '/home/claude/biz/films/fivedaysite/'; exec(open(FD + 'common.py').read()); exec(open(FD + 'plot.py').read())
place(); town(30, h=((4.2, 7.6), (6, 10)), mid=.6); daylight((0, 0, 4)); light('AREA', (SX - .5, 1.2, 5.1), (SX - .5, 2.6, 1), 120, 3, '#ffd29a')
DOOR = put('door', SX + 2.0, .05, .16)
# in front of the studio
put('bay', SX - 5.6, -1.3, 0, .1, .92); put('bay', -2.35, -.9, 0, -.1, .92); put('bike', SX - 1.9, -2.3, 0, .06, .7)
put('carton', SX + 6.0, -4.0, 0, .3, 1.0); put('cartono', SX + 3.9, -4.5, 0, -.25, 1.05); put('carton', SX + 6.05, -3.95, 1.5, -.15, .72)
rib = grp(SX + 3.0, -.45, 0); [box(.05, .04, .5, 0, 0, 0, 'd3', 0, rib) for _ in ()]
BOW = bow(SX + 3.0, -1.88, 5.35, 'd3', .95)
BL = []
for i, (k, h, a, b) in enumerate((('cob', 5.6, .16, 0), ('wh', 6.7, -.05, .05), ('y', 5.0, -.2, -.05), ('li', 7.7, .10, .1), ('cob', 7.2, .27, -.05))):
    g = grp(-2.35, -.9, 1.5); put('ball_' + k, 0, 0, h - 1.5, i, 1.0, g); tube([(0, 0, .3), (0, 0, h - 1.55)], .02, 'rope', g); BL.append((g, a, b, i))
# the plot
CH = FZ + FH - 1.0; L0 = 1.35; g = grp(); _chain(g, 34); PRO['chain'] = fuse(g); proto('board', _board); W2 = 8.6 / 2 - .3
PIV = grp(FX - W2, FY - .15, CH - L0); BRD = put('board', W2, 0, .32, 0, 1, PIV)
def chain_(x): o = put('chain', x, FY - .15, CH); o.rotation_euler = (pi, 0, 0); return o
C1, C2 = chain_(FX - W2), chain_(FX + W2); CL = 34 * .13 * 1.42 + .13
put('ladder', FX + 5.35, FY - 1.9, 0, (-.2, 0, 0), .98); put('bucket', FX + 2.2, -.9, 0, 2.4, 1.05); put('bucket', FX + 3.5, -1.6, 0, .6, .85); put('cone', FX - 7.0 + .9, -4.3, 0, .2, .95); put('cone', FX + 6.9, -4.2, 0, -.3, .95); put('barrier', FX + 3.4, -4.6, 0, -.05, .92); put('spool', FX - 5.2, -.8, 0, 0, .8)
put('mixer', FX + 9.3, 1.2, 0, -.3, .95); put('bricks', FX + 9.6, -1.6, 0, .15, .8); put('sacks', FX - 4.0, -.7, .02, .2, .8); put('barrow', FX + .2, -.9, 0, -.25, .78)
q = random.Random(6); [box(.26, .18, .015, q.gauss(SX + 2.4, 2.6), q.uniform(-9, -2.2), .015, q.choice(('d3', 'cob', 'cobl', 'pure', 'd3', 'cob')), 0, None, q.uniform(0, 3)) for _ in range(70)]; box(2.3, 1.2, .07, SX + 3, -1.6, 0, 'inkm', .02)
PG = Pigeon(FX - 1.6, FY - .15, 0, .15, 1.0)
def pose(f):
    DOOR.rotation_euler.z = -.12 - 1.05 * smooth((f - 4) / 20)
    for g, a, b, i in BL: k = back((f - 2 - i * 3) / 16, 1.2); g.scale = (1, 1, .5 + .5 * k); g.rotation_euler = (b + .02 * math.sin(f * .07 + i), a * k + .035 * math.sin(f * .09 + i * 1.7), 0)
    t = f - 58; a = 0
    if t > 0: a = .215 * (1 - math.exp(-t * .075) * math.cos(t * .33)) if t > 4 else .215 * (1 - math.exp(-4 * .075) * math.cos(4 * .33)) * (t / 4) ** 2
    a += .012 * math.sin(f * .11) * (1 if t < 0 else math.exp(-t * .1)); PIV.rotation_euler.y = a; R = (FX - W2 + 2 * W2 * math.cos(a), CH - L0 - 2 * W2 * math.sin(a))
    C1.scale.z = L0 / CL; d = Vector((R[0] - FX - W2, 0, R[1] - CH)); C2.scale.z = d.length / CL; C2.rotation_euler = (pi, 0, 0) if d.length < .01 else (d.to_track_quat('Z', 'Y')).to_euler()
    u = FX - 1.6 - (FX - W2); h = 3.0 * (cl(t / 22)) * (1 - cl(t / 22)); fl = smooth(t / 3) * (1 - smooth((t - 18) / 5)); PG.p.x = FX - W2 + u * math.cos(a) + .32 * math.sin(a); PG.pose(f, .5 * math.sin(f * .06) if t < 0 else .7 - .3 * smooth((t - 26) / 14), max(0, math.sin(f * .3)) if t > 28 or t < -8 else 0, fl, (0, 0, CH - L0 + .32 * math.cos(a) - u * math.sin(a) + h))
    k = smooth(f / 124); view(-97 + 6 * k, 7 + .6 * k, 45 - 2.2 * k, (.1, 0, 7.05), lens=45)
if __name__ == '__main__': run('hook', 126, pose)
