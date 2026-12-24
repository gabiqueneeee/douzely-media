"""Everything printed in the BestBits film. The show, the speakers and the sentences are the app's own sample episode ("How It Holds"): invented show, real bridges."""
from PIL import Image, ImageDraw, ImageFont, ImageColor
import math, os, random
os.chdir('/home/claude/biz/films/bestbits'); random.seed(7)
Y, K, H, W, SEA = '#FFD60A', '#000000', '#FF5A47', '#FFFFFF', '#0B3C5D'
F = lambda n, s: ImageFont.truetype(f'fonts/{n}.ttf', int(s))
def new(w, h, c): i = Image.new('RGB', (w, h), c); return i, ImageDraw.Draw(i)
def save(i, n): i.save(f'tex/{n}.png')
def amps(n, seed, quiet=True):
    """loudness of speech: words are small hills, sentences are groups, pauses are nearly flat"""
    q = random.Random(seed); r = []
    while len(r) < n:
        top = q.choice((.5, .75, 1, 1.05))
        for _ in range(q.randint(3, 6)):
            k = q.randint(4, 7); a = top * q.uniform(.6, 1.05); r += [max(.16, a * math.sin(math.pi * (i + .8) / (k + .6)) ** .7 * q.uniform(.72, 1)) for i in range(k)]
        if quiet: r += [.09] * q.randint(1, 3)
    return r[:n]
# ---- the long ribbon: 256 bars, 128 units of paper. wave = ink, gold = where the good bits are (material coordinate, from the first printed end)
N = 256; PW = 32; w, h = N * PW, 176; A = amps(N, 11)
i, d = new(w, h, W)
for k, a in enumerate(A): b = max(9, a * h * .88); d.rounded_rectangle((k * PW + 6, h / 2 - b / 2, k * PW + PW - 6, h / 2 + b / 2), 4, fill=K)
save(i, 'wave')
def goldmap(name, spans):
    m, d = new(w, h, K); [d.rectangle((a * PW, 0, b * PW, h), fill=W) for a, b in spans]; save(m, name)
goldmap('gold_hook', ((77, 91), (151, 166), (209, 224))); goldmap('gold_name', ((24, 36), (54, 66), (84, 96))); goldmap('gold_tool', ((12, 22), (34, 46), (58, 70)))
# ---- the taut ribbon of the cutting shot: 84 bars, three good bits of 9 bars
PW = 42; i, d = new(84 * PW, h, W); A2 = amps(84, 23, False); BITS = ((22, 31), (35, 44), (48, 57))
for a, b in BITS: d.rectangle((a * PW, 0, b * PW, h), fill=Y)
for k, a in enumerate(A2): b = max(9, a * h * .88); d.rounded_rectangle((k * PW + 8, h / 2 - b / 2, k * PW + PW - 8, h / 2 + b / 2), 5, fill=K)
save(i, 'taut')
for n, (a, b) in enumerate(BITS): save(i.crop((a * PW, 0, b * PW, h)), f'bit{n}')
# ---- three clips on the phones, drawn like the app draws them (box on the word). One picture per spoken word
def clip(name, bg, ink, hot, title, lines, who, bits):
    words = [w for l in lines for w in l.split()]
    for cur in range(-1, len(words)):
        i, d = new(780, 1688, bg); f = F('un8', 60); y = 150
        for t in title.split('|'): d.text((56, y), t, font=f, fill=ink, anchor='ls'); y += 72
        f = F('it8', 84); k = 0; y = 690 - 54 * (len(lines) - 1)
        for l in lines:
            ws = l.split(); sp = d.textlength(' ', font=f); tot = d.textlength(l, font=f); x = (780 - tot) / 2
            for u in ws:
                L = d.textlength(u, font=f)
                if k == cur: d.rounded_rectangle((x - 9, y - 78, x + L + 9, y + 24), 12, fill=hot)
                d.text((x, y), u, font=f, fill=K if k == cur else ink, anchor='ls'); x += L + sp; k += 1
            y += 112
        d.text((56, 1010), who, font=F('it8', 44), fill=ink, anchor='ls'); am = [A2[j] for j in range(*bits)]; am = am + am[::-1] + am; n = 39; st = 780 / n
        dim = tuple(int(a * .32 + b * .68) for a, b in zip(ImageColor.getrgb(ink), ImageColor.getrgb(bg)))
        for j in range(n): b = max(10, am[(j + cur + 1) % len(am)] * 210); d.rectangle((j * st + 4, 1200 - b / 2, j * st + 16, 1200 + b / 2), fill=ink if j < n / 2 else dim)
        d.rectangle((387, 1060, 393, 1340), fill=hot); d.rectangle((56, 1452, 724, 1463), fill=dim); d.rectangle((56, 1452, 56 + 668 * (.2 + .12 * (cur + 1)), 1463), fill=ink); d.text((56, 1522), 'How It Holds', font=F('it6', 36), fill=ink, anchor='ls')
        save(i, f'{name}_{cur + 1}')
clip('c0', Y, K, H, 'Is a bridge|supposed to|move?', ['Yes, and it', 'never stops.'], 'Jonas Okemba', BITS[0])
clip('c1', W, K, H, 'A bridge’s|biggest|enemy?', ['I look down', 'at the river.'], 'Jonas Okemba', BITS[1])
clip('c2', SEA, W, Y, 'Why soldiers|break step', ['Walk like', 'a crowd.'], 'Jonas Okemba', BITS[2])
# ---- night outside the studio window
i, d = new(900, 1100, '#0c1c36'); q = random.Random(5)
for y in range(1100): t = y / 1100; d.line((0, y, 900, y), fill=tuple(int(a + (b - a) * t) for a, b in zip((10, 24, 58), (74, 66, 118))))
for _ in range(60): x, y = q.uniform(0, 900), q.uniform(0, 520); r = q.choice((1, 1.4, 2)); d.ellipse((x - r, y - r, x + r, y + r), fill='#cfd8ff')
d.ellipse((610, 130, 740, 260), fill='#fff3cf'); d.ellipse((575, 110, 700, 235), fill=(18, 30, 66))
for lay, (c, lit, hh) in enumerate((('#232c5c', '#c69a5a', (380, 640)), ('#141b3c', '#ffd27a', (220, 520)))):
    x = -30
    while x < 900:
        bw = q.randint(90, 150); bh = q.randint(*hh); d.rectangle((x, 1100 - bh, x + bw, 1100), fill=c)
        for wx in range(x + 14, x + bw - 16, 24):
            for wy in range(1100 - bh + 18, 1090, 34):
                if q.random() < .42: d.rectangle((wx, wy, wx + 12, wy + 17), fill=lit)
        x += bw + q.randint(-6, 26)
save(i, 'night')
# ---- small prints
i, d = new(560, 300, '#fff4d6'); d.arc((60, 70, 500, 510), 205, 335, fill=K, width=9); d.arc((60, 70, 500, 510), 306, 335, fill=H, width=22)
for k in range(11): a = math.radians(205 + 13 * k); d.line((280 + 222 * math.cos(a), 290 + 222 * math.sin(a), 280 + (252 if k % 2 == 0 else 240) * math.cos(a), 290 + (252 if k % 2 == 0 else 240) * math.sin(a)), fill=K, width=6)
d.text((280, 250), 'VU', font=F('it8', 62), fill=K, anchor='mm'); save(i, 'vu')
i, d = new(900, 280, '#2a0f0d'); d.text((450, 142), 'ON AIR', font=F('un8', 148), fill='#ff6a55', anchor='mm'); d.rounded_rectangle((20, 20, 880, 260), 40, outline='#ff6a55', width=9); save(i, 'onair')
i, d = new(700, 700, Y); d.text((350, 285), 'How It', font=F('un8', 118), fill=K, anchor='mm'); d.text((350, 420), 'Holds', font=F('un8', 118), fill=K, anchor='mm'); d.arc((120, 480, 580, 760), 180, 360, fill=H, width=20); d.rectangle((60, 612, 640, 630), fill=K); [d.rectangle((x, 520 + abs(x - 350) * .28, x + 8, 614), fill=K) for x in range(190, 520, 40)]; save(i, 'show')
i, d = new(420, 420, '#fffaf0'); d.rectangle((0, 0, 420, 96), fill=H); d.text((30, 50), 'Tape 12', font=F('it8', 56), fill=K, anchor='lm'); [d.rectangle((30, 150 + 52 * k, 30 + (330, 260, 300, 190)[k], 158 + 52 * k), fill='#77705f') for k in range(4)]; save(i, 'box')
