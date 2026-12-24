"""BienDit film: everything printed or written by hand. Run once: python3 tex.py [names]"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import numpy as np, json, math, random, sys, os
D = '/home/claude/biz/films/biendit/'; T = D + 'tex/'; F = D + 'fonts/'; CJK = '/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'
def ft(n, s): return ImageFont.truetype(F + n + '.ttf', s)
def cj(s, w='Medium'): return ImageFont.truetype(CJK % w, s, index=2)
INK, RED, LINE, FINE, MARG, PAPER = '#35277f', '#cb1433', '#b3a4e0', '#c3daf4', '#f2647e', '#fdfdff'
NB = '\u00a0'; only = sys.argv[1:]
def want(n): return not only or n in only
def save(im, n): im.save(T + n + '.png', compress_level=3); print(n, im.size)
def noise(w, h, k, seed=1, lo=0, hi=255): r = np.random.default_rng(seed); a = r.random((max(2, h // k), max(2, w // k))); im = Image.fromarray((a * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC); return im.point(lambda v: int(lo + (hi - lo) * v / 255))
def seyes(w, h, u, margin=0, top=0):
    """Seyes ruling, u = one small line (2 mm); squares are 4 u"""
    im = Image.new('RGB', (w, h), PAPER); d = ImageDraw.Draw(im); a, b = max(2, u // 9), max(3, u // 6)
    for i, y in enumerate(range(top, h, u)): d.rectangle((0, y, w, y + (b if i % 4 == 0 else a) - 1), fill=LINE if i % 4 == 0 else FINE)
    x = margin
    while x < w: d.rectangle((x, 0, x + b - 1, h), fill=LINE); x += 4 * u
    if margin: d.rectangle((margin - b, 0, margin + b, h), fill=MARG)
    return im
def hand(d, x, base, t, f, fill): d.text((x, base), t, font=f, fill=fill, anchor='ls'); return d.textlength(t, font=f)
# ---------- red handwriting, see-through ground
def red(n, t, size, face='ka7', col=RED, pad=26, w=None):
    f = ft(face, size); q = ImageDraw.Draw(Image.new('L', (8, 8))); b = q.multiline_textbbox((0, 0), t, font=f, spacing=0); W, H = b[2] - b[0] + 2 * pad, b[3] - b[1] + 2 * pad; m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).multiline_text((pad - b[0], pad - b[1]), t, font=f, fill=255, spacing=0); im = Image.new('RGBA', (W, H), col); im.putalpha(m); save(im, n)
if want('red'):
    for n, t, s in (('r_lampe', 'lampe de camping', 150), ('r_etanche', 'étanche', 150), ('r_tient', 'tient', 150), ('r_batterie', 'batterie externe', 150), ('r_prise', 'prise européenne', 150), ('r_ventes', 'Meilleures ventes', 150), ('r_6', '6', 330), ('r_20', '/20', 210), ('r_18', '18', 330), ('r_tb', 'Très bien' + NB + '!', 190), ('r_bien', 'Bien dit' + NB + '!', 190)): red(n, t, s)
# ---------- the two labels, 1140 x 1290
LW, LH = 1140, 1290
if want('label'):
    im = Image.new('RGB', (LW, LH), '#ffffff'); d = ImageDraw.Draw(im); B = {}
    def put(key, x, base, t, f):
        d.text((x, base), t, font=f, fill='#17151f', anchor='ls'); B[key] = (x, base, d.textlength(t, font=f), f.size)
    def part(key, x, base, t, a, b, f): x0 = x + d.textlength(t[:a], font=f); B[key] = (x0, base, d.textlength(t[a:b], font=f), f.size)
    f1, f2, f3 = cj(108, 'Bold'), cj(64, 'Medium'), cj(92, 'Bold'); X = 64
    put('t1', X, 158, 'Lumière De', f1); put('t2', X, 296, 'Camping Tibolu', f1); part('de', X, 158, 'Lumière De', 8, 9, f1); part('ca', X, 296, 'Camping Tibolu', 0, 1, f1); part('camp', X, 296, 'Camping Tibolu', 0, 7, f1)
    L = ("★Preuve de l'eau", '★Peut travailler 60 heures!', "★Banque d'alimentation", '★Prise: US/EU')
    for i, t in enumerate(L): put(f'b{i}', X, 440 + i * 130, t, f2); part(f'p{i}', X, 440 + i * 130, t, 1, (16, 16, 22, 14)[i], f2)
    d.rectangle((0, 890, LW, 1290), fill='#ffffff'); put('v', X, 985, 'Vente chaude!!!', f3); part('vc', X, 985, 'Vente chaude!!!', 0, 12, f3); part('ex', X, 985, 'Vente chaude!!!', 12, 15, f3)
    for i, w in enumerate([3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 1, 1, 3, 1, 2, 1]):
        if i == 0: x = X
        if i % 2 == 0: d.rectangle((x, 1130, x + w * 6 - 1, 1206), fill='#17151f')
        x += w * 6
    save(im, 'label_bad'); json.dump(B, open(D + 'lab.json', 'w'))
    im = Image.new('RGB', (LW, LH), '#fdfdff'); d = ImageDraw.Draw(im); d.rectangle((34, 34, LW - 35, LH - 35), outline=INK, width=5); d.rectangle((48, 48, LW - 49, LH - 49), outline=INK, width=2)
    d.text((104, 172), 'Tibolu L3', font=ft('sp6', 62), fill='#c98a14', anchor='ls'); d.text((100, 312), 'Lanterne', font=ft('sp7', 150), fill=INK, anchor='ls'); d.text((100, 452), 'de camping', font=ft('sp7', 150), fill=INK, anchor='ls')
    for i, t in enumerate(('Elle éclaire toute la tente', 'et recharge le téléphone.')): d.text((104, 572 + i * 80), t, font=ft('sp5', 66), fill='#211c3d', anchor='ls')
    d.line((104, 712, 460, 712), fill='#c98a14', width=6)
    for i, t in enumerate(('Jusqu’à 60 heures d’autonomie', 'Résiste à la pluie', 'Garantie 2 ans')): y = 806 + i * 90; d.ellipse((108, y - 28, 124, y - 12), fill='#c98a14'); d.text((150, y), t, font=ft('sp6', 60), fill=INK, anchor='ls')
    save(im, 'label_good')
    # the same label with all the red marks on it, for the shot where it is peeled off
    from marks import marks; im = Image.open(T + 'label_bad.png'); S = 3; m = Image.new('L', (LW * S, LH * S), 0); d = ImageDraw.Draw(m)
    for k in marks(B):
        if k[0] == 'line':
            P = [(x * S, y * S) for x, y in k[1]]; d.line(P, fill=255, width=9 * S, joint='curve'); [d.ellipse((x - 4.5 * S, y - 4.5 * S, x + 4.5 * S, y + 4.5 * S), fill=255) for x, y in (P[0], P[-1])]
    im.paste(Image.new('RGB', im.size, RED), (0, 0), m.resize(im.size, Image.LANCZOS))
    for k in marks(B):
        if k[0] == 'note': q = Image.open(T + k[1] + '.png'); q = q.resize((int(q.width * k[4] / q.height), int(k[4])), Image.LANCZOS); im.paste(q, (int(k[2]), int(k[3])), q)
    save(im, 'label_marked')
# ---------- exercise book pages 1500 x 1950
if want('book'):
    u = 26; m = 5 * 4 * u // 2 + 20; f = ft('ka4', 82); fb = ft('ka4', 92)
    def page(lines, n, right=False, marks=()):
        im = seyes(1560, 1976, u, m, 2 * u); d = ImageDraw.Draw(im)
        for r, x, t, c, ff in lines: w = hand(d, m + 22 + x * 4 * u, 2 * u + 4 * u * r - 4, t, ff, c); [d.line((m + 20 + x * 4 * u, 2 * u + 4 * u * r + 14, m + 20 + x * 4 * u + w, 2 * u + 4 * u * r + 10), fill=RED, width=6) for _ in (0,) if c == 'u']
        for r, x, t in marks: hand(d, x, 2 * u + 4 * u * r - 6, t, ft('ka7', 74), RED)
        g = Image.new('L', (1560, 1), 0); g.putdata([int(70 * math.exp(-(k if right else 1559 - k) / 90)) for k in range(1560)]); g = g.resize((1560, 1976)); im = Image.composite(Image.new('RGB', im.size, '#b7addb'), im, g); save(im, n)
    def title(t, r, x): return (r, x, t, INK, fb)
    P = [title(f'Lundi 4 janvier', 2, 3), title('Dictée', 4, 5)] + [(r, 0, t, INK, f) for r, t in ((6, 'Maître Corbeau, sur un arbre'), (7, 'perché,'), (8, 'Tenait en son bec un fromage.'), (9, 'Maître Renard, par l’odeur'), (10, 'alléché,'), (11, 'Lui tint à peu près ce langage' + NB + ':'), (12, '«' + NB + 'Hé' + NB + '! bonjour, Monsieur'), (13, 'du Corbeau.'), (14, 'Que vous êtes joli' + NB + '!'), (15, 'Que vous me semblez beau' + NB + '!' + NB + '»'))]
    page(P, 'page_l', marks=((2, 40, ''), (4, 1130, 'Bien')))
    page([], 'page_r', True); page([title('Vocabulaire', 2, 3)] + [(r, 0, t, INK, f) for r, t in ((4, 'une lampe, une lanterne'), (5, 'la pluie, une averse'), (6, 'un crochet, un aimant'), (7, 'le camp, la tente'))], 'page_v', True)
    im = seyes(1200, 1200, 24, 0, 0); save(im, 'boat')
    im = seyes(2600, 1976, 26, 0, 52); d = ImageDraw.Draw(im); save(im, 'wide')
# ---------- wall map of France
FR = [(2.4, 51.05), (1.85, 50.96), (1.6, 50.7), (1.55, 50.2), (1.08, 49.93), (.1, 49.5), (.25, 49.42), (-.25, 49.3), (-.9, 49.37), (-1.2, 49.35), (-1.26, 49.67), (-1.94, 49.72), (-1.87, 49.52), (-1.6, 48.84), (-1.5, 48.63), (-2.02, 48.65), (-2.32, 48.68), (-2.76, 48.53), (-3.04, 48.8), (-3.45, 48.83), (-3.98, 48.73), (-4.6, 48.6), (-4.77, 48.33), (-4.4, 48.38), (-4.6, 48.27), (-4.33, 48.1), (-4.73, 48.04), (-4.37, 47.8), (-3.92, 47.87), (-3.36, 47.72), (-3.12, 47.48), (-2.76, 47.55), (-2.53, 47.3), (-2.15, 47.27), (-2.25, 46.98), (-1.95, 46.7), (-1.8, 46.49), (-1.17, 46.16), (-1.03, 45.62), (-1.17, 45.5), (-1.25, 44.65), (-1.3, 44.2), (-1.57, 43.48), (-1.78, 43.36), (-1.3, 43.07), (-.52, 42.8), (0, 42.68), (.65, 42.7), (1.45, 42.6), (1.96, 42.38), (2.86, 42.46), (3.17, 42.43), (3.05, 42.9), (3.5, 43.28), (3.7, 43.4), (4.13, 43.53), (4.6, 43.36), (5.0, 43.42), (5.35, 43.28), (5.55, 43.2), (5.93, 43.08), (6.2, 43.02), (6.68, 43.2), (7.0, 43.53), (7.28, 43.69), (7.53, 43.78), (7.7, 44.1), (6.95, 44.25), (6.9, 44.55), (7.05, 44.7), (6.75, 44.95), (6.9, 45.15), (7.1, 45.3), (7.1, 45.47), (6.85, 45.7), (6.9, 45.85), (7.0, 46.0), (6.8, 46.4), (6.3, 46.4), (6.1, 46.2), (6.1, 46.4), (6.45, 46.85), (6.75, 47.1), (7.0, 47.45), (7.58, 47.58), (7.57, 48.1), (7.8, 48.58), (8.2, 48.97), (7.93, 49.05), (7.05, 49.12), (6.75, 49.2), (6.35, 49.47), (5.8, 49.55), (4.95, 49.8), (4.85, 50.15), (4.2, 49.97), (4.0, 50.3), (3.65, 50.37), (3.15, 50.78)]
CO = [(9.4, 43.0), (9.45, 42.65), (9.55, 42.1), (9.4, 41.65), (9.2, 41.37), (8.8, 41.6), (8.6, 41.9), (8.57, 42.35), (8.75, 42.58), (9.1, 42.72), (9.3, 42.7)]
RIV = {'Seine': [(4.7, 47.5), (4.1, 48.3), (3.0, 48.4), (2.35, 48.86), (1.4, 49.1), (1.1, 49.4), (.4, 49.45)], 'Loire': [(4.2, 44.9), (4.1, 45.8), (3.9, 46.6), (3.1, 47.1), (2.6, 47.7), (1.9, 47.9), (.7, 47.4), (-.5, 47.4), (-1.5, 47.22), (-2.1, 47.27)], 'Garonne': [(.7, 42.8), (1.44, 43.6), (.6, 44.2), (-.5, 44.8), (-.9, 45.3)], 'Rhône': [(6.8, 46.3), (6.1, 46.2), (5.6, 45.8), (4.85, 45.75), (4.8, 44.9), (4.7, 43.95), (4.65, 43.45)]}
CIT = {'Paris': (2.35, 48.86, 'r'), 'Lille': (3.06, 50.63, 'l'), 'Strasbourg': (7.75, 48.58, 'l'), 'Lyon': (4.84, 45.76, 'r'), 'Marseille': (5.37, 43.3, 'a'), 'Bordeaux': (-.58, 44.84, 'r'), 'Toulouse': (1.44, 43.6, 'r'), 'Nantes': (-1.55, 47.22, 'a'), 'Brest': (-4.4, 48.4, 'r')}
if want('map'):
    W, H = 1500, 1560; im = Image.new('RGB', (W, H), '#cfe1f3'); d = ImageDraw.Draw(im); P = lambda q: (250 + (q[0] + 4.9) * 73.5, 230 + (51.35 - q[1]) * 107)
    def smooth(L): L = [P(q) for q in L]; n = len(L); return [tuple(.5 * (2 * L[i][k] + (L[(i + 1) % n][k] - L[i - 1][k]) * u + (2 * L[i - 1][k] - 5 * L[i][k] + 4 * L[(i + 1) % n][k] - L[(i + 2) % n][k]) * u * u + (3 * L[i][k] - L[i - 1][k] - 3 * L[(i + 1) % n][k] + L[(i + 2) % n][k]) * u ** 3) for k in (0, 1)) for i in range(n) for u in (0, .25, .5, .75)]
    land = [(2.4, 51.05), (3.2, 51.5), (5, 53), (30, 53), (30, 44.5), (13, 45.6), (12.4, 44.4), (10, 44.05), (8.9, 44.4), (7.53, 43.78)]; d.polygon([P(q) for q in land] + [P((5, 47))], fill='#efe7d2'); d.polygon([P(q) for q in ((-1.78, 43.36), (-4, 43.5), (-12, 43.6), (-12, 36), (-2, 36.7), (-.7, 37.7), (.1, 38.75), (-.3, 39.5), (.7, 40.7), (2.1, 41.3), (3.2, 41.9), (3.17, 42.43), (0, 43.2))], fill='#efe7d2'); d.polygon([P(q) for q in ((-12, 50.1), (-5.2, 50.1), (-3.5, 50.3), (-1.2, 50.65), (.9, 50.85), (1.4, 51.2), (1.2, 53), (-12, 53))], fill='#efe7d2')
    sh = [smooth(FR), smooth(CO)]
    for L in sh: d.line(L + [L[0]], fill='#9dbede', width=26, joint='curve')
    rel = noise(W, H, 90, 4); base = Image.new('RGB', (W, H), '#f7d98b'); gr = Image.new('RGB', (W, H), '#bcd99a'); land_ = Image.composite(base, gr, rel); mo = Image.new('L', (W, H), 0); md = ImageDraw.Draw(mo)
    for (x, y), r in (((6.6, 45.2), 150), ((6.4, 44.3), 110), ((3.0, 45.1), 130), ((2.7, 45.7), 80), ((0, 42.7), 90), ((-.9, 43.0), 60), ((1.5, 42.6), 80), ((7.0, 48.1), 60), ((6.2, 46.7), 70), ((9.1, 42.1), 45)): a, b = P((x, y)); md.ellipse((a - r, b - r * .8, a + r, b + r * .8), fill=230)
    land_ = Image.composite(Image.new('RGB', (W, H), '#dd9a5c'), land_, mo.filter(ImageFilter.GaussianBlur(34))); mk = Image.new('L', (W, H), 0); [ImageDraw.Draw(mk).polygon(L, fill=255) for L in sh]; im.paste(land_, (0, 0), mk); d = ImageDraw.Draw(im)
    for L in RIV.values(): d.line([P(q) for q in L], fill='#3f77b8', width=8, joint='curve')
    for L in sh: d.line(L + [L[0]], fill=INK, width=7, joint='curve')
    for n, (x, y, s) in CIT.items():
        a, b = P((x, y)); r = 15 if n == 'Paris' else 10; d.ellipse((a - r, b - r, a + r, b + r), fill=RED if n == 'Paris' else INK, outline='#fff', width=3); f = ft('sp7', 50 if n == 'Paris' else 38); w = d.textlength(n, font=f); X = {'r': a + 22, 'l': a - 22 - w, 'a': a - w / 2}[s]; Y = b + 14 if s != 'a' else b - 22; d.text((X, Y), n, font=f, fill=INK, anchor='ls', stroke_width=5, stroke_fill='#f9ecc8')
    d.rectangle((0, 0, W, 150), fill=INK); d.text((W / 2, 110), 'La France', font=ft('sp7', 108), fill='#fdfdff', anchor='ms'); d.rectangle((0, 0, W - 1, H - 1), outline=INK, width=16); save(im, 'map')
# ---------- blackboard: slate with old chalk dust; white letters are drawn as chalk
def chalk(im, xy, t, f, col='#f4f1fb', anchor='ls', seed=1):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).text(xy, t, font=f, fill=255, anchor=anchor); n = noise(im.size[0], im.size[1], 3, seed, 90, 330); m = ImageChops.multiply(m, n.point(lambda v: min(255, v))); im.paste(Image.new('RGB', im.size, col), (0, 0), m.filter(ImageFilter.GaussianBlur(.7)))
def chline(im, pts, w, col='#f4f1fb', seed=1):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).line(pts, fill=235, width=w, joint='curve'); n = noise(im.size[0], im.size[1], 3, seed, 80, 330).point(lambda v: min(255, v)); im.paste(Image.new('RGB', im.size, col), (0, 0), ImageChops.multiply(m, n))
def slate(w, h, seed=2):
    im = Image.new('RGB', (w, h), '#2b2647'); m = Image.blend(noise(w, h, 260, seed), noise(w, h, 70, seed + 1), .35).point(lambda v: max(0, int((v - 95) * .34))); st = noise(w, h, 40, seed + 2).resize((w, 40)).resize((w, h)).point(lambda v: int(v * .05)); im.paste(Image.new('RGB', (w, h), '#8d86b4'), (0, 0), ImageChops.add(m, st)); return im
if want('board'):
    W, H = 3200, 1150; im = slate(W, H)
    save(im, 'board')
    W, H = 1700, 1150; im = slate(W, H, 12); chalk(im, (150, 210), 'Vocabulaire', ft('ka4', 150), seed=3); chline(im, [(140, 250), (500, 244), (905, 252)], 10, '#f58aa0', 5)
    for i, t in enumerate(('une lampe, une lanterne', 'un crochet, un aimant', 'la pluie, une averse', 'le camp, la tente')): chalk(im, (150, 440 + i * 175), t, ft('ka4', 118), seed=8 + i)
    save(im, 'board2')
# ---------- posters, cards, small labels
if want('small'):
    im = Image.new('RGB', (900, 1200), '#fff8e6'); d = ImageDraw.Draw(im); d.rectangle((0, 0, 900, 200), fill='#cb1433'); d.text((450, 142), 'être', font=ft('sp7', 140), fill='#fff', anchor='ms')
    for i, (a, b) in enumerate((('je', 'suis'), ('tu', 'es'), ('il, elle', 'est'), ('nous', 'sommes'), ('vous', 'êtes'), ('ils, elles', 'sont'))): y = 342 + i * 150; d.text((420, y), a, font=ft('sp5', 92), fill='#5a5480', anchor='rs'); d.text((465, y), b, font=ft('sp7', 92), fill=INK, anchor='ls')
    save(im, 'poster')
    for n, bg, t in (('cah0', '#fdfdff', 'Français'), ('cah1', '#fdfdff', 'Dictées'), ('cah2', '#fdfdff', 'Lecture'), ('cah3', '#fdfdff', 'Poésies')):
        im = Image.new('RGB', (760, 460), bg); d = ImageDraw.Draw(im); d.rectangle((14, 14, 745, 445), outline=INK, width=8); d.text((380, 215), t, font=ft('sp7', 128), fill=INK, anchor='ms'); [d.line((90, y, 670, y), fill=LINE, width=5) for y in (300, 370)]; save(im, n)
    im = Image.new('RGB', (900, 560), '#fdfdff'); d = ImageDraw.Draw(im); d.rectangle((16, 16, 883, 543), outline=INK, width=10); d.text((450, 235), 'Encre', font=ft('sp7', 190), fill=INK, anchor='ms'); d.text((450, 440), 'violette', font=ft('sp7', 170), fill=INK, anchor='ms'); save(im, 'encre')
    im = Image.new('RGB', (760, 520), '#fdfdff'); d = ImageDraw.Draw(im); d.text((372, 318), '24,90' + NB + '€', font=ft('sp7', 190), fill=INK, anchor='ms'); d.line((130, 392, 630, 384), fill=RED, width=12); save(im, 'price')
    im = Image.new('RGB', (2400, 150), '#f0c24a'); d = ImageDraw.Draw(im)
    for i in range(201): x = 40 + i * 11.6; h = 74 if i % 10 == 0 else 56 if i % 5 == 0 else 38; d.line((x, 0, x, h), fill='#2a1c4a', width=4 if i % 10 == 0 else 3)
    for i in range(21): d.text((40 + i * 116 + (12 if i == 0 else 0), 136), str(i), font=ft('sp7', 56), fill='#2a1c4a', anchor='ms')
    save(im, 'ruler')
    im = Image.new('RGB', (900, 480), '#fdfdff'); d = ImageDraw.Draw(im); d.rectangle((14, 14, 885, 465), outline='#cb1433', width=9); d.text((450, 200), 'Confiture', font=ft('sp7', 150), fill=INK, anchor='ms'); d.text((450, 370), 'de fraises', font=ft('ka4', 130), fill=RED, anchor='ms'); save(im, 'jam')
    g = Image.new('RGB', (640, 640), '#fdfdff'); d = ImageDraw.Draw(g, 'RGBA')
    for i in range(8): d.rectangle((i * 80, 0, i * 80 + 39, 640), fill=(203, 20, 51, 120)); d.rectangle((0, i * 80, 640, i * 80 + 39), fill=(203, 20, 51, 120))
    save(g, 'vichy')
    im = Image.new('RGB', (800, 560), '#fdfdff'); d = ImageDraw.Draw(im); d.rectangle((0, 0, 799, 96), fill=INK); d.text((400, 72), 'COLIS', font=ft('sp7', 74), fill='#fff', anchor='ms'); q = random.Random(3); x = 60
    while x < 730: w = q.choice((5, 5, 9, 14)); d.rectangle((x, 390, x + w, 520), fill='#17151f'); x += w + q.choice((6, 9, 13))
    [d.rectangle((60, y, 60 + w, y + 18), fill='#bcb6d6') for y, w in ((150, 420), (200, 520), (250, 340), (300, 460))]; save(im, 'colis')
# ---------- the product box: night, tent, pines (front 1300 x 1700, side 900 x 1700)
if want('box'):
    def scene(w, h, n, tent=True, logo=True):
        im = Image.new('RGB', (w, h), '#f4b52b'); d = ImageDraw.Draw(im); q = random.Random(w); top = int(h * .235)
        if logo: d.text((w / 2, 160), 'Tibolu', font=ft('sp8', 190), fill='#2b2170', anchor='ms')
        y0 = h - 560; d.ellipse((w * .5 - 330, y0 - 330, w * .5 + 330, y0 + 330), fill='#ffd873'); 
        for k, (c, yy, a) in enumerate((('#8a6fd0', y0 + 40, 90), ('#5b46a8', y0 + 170, 70), ('#2b2170', y0 + 300, 40))):
            P = [(x, yy + a * math.sin(x / w * (5 + k * 2) + k * 1.7)) for x in range(0, w + 20, 20)]; d.polygon(P + [(w, h), (0, h)], fill=c)
            for i in range(9 if k else 0):
                x = q.uniform(0, w); s = (70, 95, 130)[k]; y = yy + a * math.sin(x / w * (5 + k * 2) + k * 1.7) + 12
                if tent and k == 2 and abs(x - w / 2) < 330: continue
                [d.polygon([(x - s * (.55 - .13 * j), y - s * .62 * j), (x + s * (.55 - .13 * j), y - s * .62 * j), (x, y - s * .62 * j - s * .95)], fill=c) for j in range(3)]
        if tent: a, b = w / 2, h - 130; d.polygon([(a - 250, b), (a + 250, b), (a + 40, b - 290), (a - 40, b - 290)], fill='#fdfdff'); d.polygon([(a - 95, b), (a + 95, b), (a, b - 230)], fill='#ffcf5a'); d.line((a - 40, b - 290, a - 80, b - 330), fill='#fdfdff', width=10); d.line((a + 40, b - 290, a + 80, b - 330), fill='#fdfdff', width=10)
        save(im, n)
    scene(1300, 1700, 'box_f'); scene(900, 1700, 'box_s', False)
# ---------- globe (longitude/latitude), hand-made continents
if want('globe'):
    W, H = 1600, 800; im = Image.new('RGB', (W, H), '#6f9fd8'); d = ImageDraw.Draw(im); G = lambda L: [((x + 180) / 360 * W, (90 - y) / 180 * H) for x, y in L]
    C = {'#f2c14e': [[(-17, 15), (-16, 21), (-10, 29), (-6, 35), (10, 37), (11, 33), (20, 31), (32, 31), (37, 21), (43, 11.5), (51, 12), (47, 4), (40, -3), (40, -15), (35, -20), (33, -26), (27, -34), (18, -34), (12, -17), (13, -6), (9, 1), (9, 4), (4, 6), (-8, 4.5), (-13, 9)], [(44, -25), (47, -25), (50, -15), (49, -12), (44, -17)]], '#e9789a': [[(-9.5, 37), (-9, 43), (-1.5, 43.4), (-1, 46), (-4.7, 48), (1.6, 50.5), (8, 54), (8, 57), (11, 56), (12, 54), (21, 55), (22, 59), (30, 60), (25, 65), (18, 62), (17, 57), (12, 56), (5, 59), (6, 62), (15, 68), (28, 71), (41, 67), (60, 69), (60, 50), (48, 46), (40, 47), (35, 45), (28, 41), (23, 36), (19, 41), (13, 45.5), (16, 41), (16, 38), (12, 42), (8, 44), (3, 42), (0, 39), (-5, 36)], [(-5, 50), (1, 51), (0, 53), (-3, 58), (-6, 57), (-3, 54)]], '#8fc27a': [[(60, 69), (75, 72), (105, 77), (140, 73), (180, 69), (178, 63), (162, 60), (156, 52), (155, 58), (140, 54), (135, 44), (128, 40), (127, 35), (122, 39), (118, 38), (122, 31), (116, 23), (108, 21), (109, 13), (105, 9), (100, 13), (103, 2), (98, 9), (94, 17), (88, 22), (80, 15), (77, 8), (73, 17), (67, 25), (57, 26), (50, 30), (56, 25), (52, 17), (44, 12.5), (35, 28), (36, 36), (28, 37), (27, 40), (41, 41), (48, 46), (60, 50)], [(131, 31), (136, 34), (141, 36), (141, 41), (137, 37)], [(95, 5), (104, -3), (106, -6), (99, 0)], [(109, 1), (117, 7), (118, 1), (114, -4)]], '#c98adf': [[(-168, 66), (-156, 71), (-125, 70), (-95, 70), (-82, 67), (-94, 60), (-80, 52), (-78, 62), (-65, 59), (-56, 52), (-66, 46), (-70, 42), (-76, 35), (-81, 31), (-80, 25), (-84, 30), (-97, 27), (-97, 20), (-90, 21), (-88, 16), (-83, 10), (-80, 8), (-92, 14), (-105, 20), (-113, 30), (-120, 34), (-124, 42), (-124, 49), (-135, 58), (-152, 59), (-165, 55)], [(-45, 60), (-20, 70), (-20, 82), (-60, 82), (-54, 68)]], '#f08a4b': [[(-80, 8), (-72, 12), (-60, 9), (-50, 1), (-35, -6), (-39, -17), (-48, -27), (-57, -36), (-65, -42), (-69, -53), (-74, -50), (-71, -30), (-70, -18), (-81, -6), (-80, 1)]], '#f6e27a': [[(114, -22), (122, -17), (131, -12), (137, -15), (142, -11), (146, -19), (153, -27), (150, -37), (140, -38), (131, -32), (115, -34)], [(172, -35), (178, -38), (173, -42), (167, -46)]]}
    for c, LL in C.items(): [d.polygon(G(L), fill=c) or d.line(G(L + [L[0]]), fill='#35277f', width=3, joint='curve') for L in LL]
    d.rectangle((0, H - 70, W, H), fill='#fdfdff'); [d.line((0, H * k / 6, W, H * k / 6), fill='#ffffff', width=2) for k in range(1, 6)]; [d.line((W * k / 12, 0, W * k / 12, H), fill='#ffffff', width=2) for k in range(12)]; save(im, 'globe')
