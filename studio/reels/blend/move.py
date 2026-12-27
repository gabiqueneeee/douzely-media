# Movement as plain functions of time. No Blender in here. t is always in seconds, so any picture can be drawn on its own.
import math
def cl(x, a=0., b=1.): return max(a, min(b, x))
def mix(a, b, u): return tuple(mix(p, q, u) for p, q in zip(a, b)) if isinstance(a, (tuple, list)) else a + (b - a) * u
def _io(u): return u * u * u * (u * (6 * u - 15) + 10)
EASE = {
    'io': _io,                                                      # soft start, soft stop
    'in': lambda u: u ** 3, 'out': lambda u: 1 - (1 - u) ** 3, 'lin': lambda u: u,
    'cut': lambda u: 0. if u < 1 else 1.,                           # jumps when it arrives
    'over': lambda u: 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2,  # goes past, then settles
    'antic': lambda u: _io(cl((u - .3) / .7)) - .13 * math.sin(math.pi * cl(u / .45)),  # leans back first, then goes
    'snap': lambda u: 1 - (1 - u) ** 6,
}
def track(*keys):  # track((0, 1), (.5, 2, 'over')): the word says how it arrives at that key. Values are numbers or tuples
    def f(t):
        if t <= keys[0][0]: return keys[0][1]
        for p, q in zip(keys, keys[1:]):
            if t < q[0]: return mix(p[1], q[1], EASE[q[2] if len(q) > 2 else 'io']((t - p[0]) / (q[0] - p[0])))
        return keys[-1][1]
    return f
def follow(f, t, speed=9., damp=.35, look=1.4, step=1 / 90):  # the same move, arriving late and swinging: hair, ears, a hanging thread
    n = round(look / step); a = t - n * step; x = f(a); many = isinstance(x, (tuple, list)); x = list(x) if many else [x]; v = [0.] * len(x)
    for i in range(n):
        g = f(a + i * step); g = g if many else [g]
        for j in range(len(x)): v[j] += (speed * speed * (g[j] - x[j]) - 2 * damp * speed * v[j]) * step; x[j] += v[j] * step
    return tuple(x) if many else x[0]
def rnd(n): x = math.sin(n * 127.1 + 11.7) * 43758.5453; return x - math.floor(x)
def wander(t, speed=1., seed=0): return (math.sin(t * speed * 1.7 + seed) + .6 * math.sin(t * speed * 2.9 + seed * 2.3) + .3 * math.sin(t * speed * 4.7 + seed * .7)) / 1.9  # never still, never the same, between -1 and 1
def blink(t, every=2.7, seed=1, long=.16):  # 0 open, 1 shut
    k = math.floor(t / every); at = (k + .25 + .5 * rnd(k + seed * 31)) * every; u = (t - at) / long; return math.sin(math.pi * u) ** .7 if 0 < u < 1 else 0.
def nod(t, at, times=2, size=.22, beat=.32): u = (t - at) / (times * beat); return size * math.sin(math.pi * 2 * times * u) * math.sin(math.pi * u) ** .5 if 0 < u < 1 else 0.   # give it to the pitch of the head
def shake(t, at, times=2, size=.35, beat=.36): return nod(t, at, times, size, beat)   # give it to the yaw of the head
def shiver(t, size=.012, hz=11): return size * math.sin(t * hz * 2 * math.pi) * (.6 + .4 * math.sin(t * 7.3))
def hop(t, at, long=.5, high=.5):  # (height, stretch): crouch, fly, land flat, settle. stretch: 1 normal, under 1 flat, over 1 long
    u = (t - at) / long
    if u <= -.3 or u >= 1.7: return 0., 1.
    if u < 0: return 0., 1 - .2 * math.sin(math.pi * (u + .3) / .6)
    if u < 1: return 4 * high * u * (1 - u), 1 + .16 * abs(1 - 2 * u) * min(1, u * 5)
    w = (u - 1) / .7; return 0., 1 - .24 * math.exp(-w * 4) * math.cos(w * 11)
def dist(a, b): return math.sqrt(sum((p - q) ** 2 for p, q in zip(a, b)))
