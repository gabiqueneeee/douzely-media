"""Everything printed in the film: labels, tags, notes, chat screen. All names invented (same people as the app's sample list)."""
from PIL import Image, ImageDraw, ImageFont
import random, math, os
os.chdir('/home/claude/biz/films/hamperdesk'); random.seed(7)
B, B2, R, R2, P, C, M, M2, INK, SOFT, CR = '#123a2b', '#2b5746', '#a51c2c', '#7a1220', '#dfeae1', '#fbfdfa', '#f7e4ae', '#cfa94c', '#15241c', '#56695e', '#f6efdf'
CJ = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def F(n, s, t=''): return ImageFont.truetype(CJ, int(s * .9), index=0) if any(ord(c) > 0x2e80 for c in t) else ImageFont.truetype(f'fonts/{n}.ttf', int(s))
def T(d, x, y, t, n, s, c, a='la', maxw=None):
    f = F(n, s, t)
    while maxw and d.textlength(t, font=f) > maxw: s *= .95; f = F(n, s, t)
    d.text((x, y), t, font=f, fill=c, anchor=a); return s
def new(w, h, c): i = Image.new('RGB', (w, h), c); return i, ImageDraw.Draw(i)
def save(i, n): i.save(f'tex/{n}.png')
def twl(d, x0, x1, y, w=10):   # bakers' twine line
    d.rectangle((x0, y, x1, y + w), fill=C)
    for x in range(x0, x1, w * 2): d.polygon([(x, y + w), (x + w * .6, y), (x + w * 1.5, y), (x + w * .9, y + w)], fill=R)
# ---- wine labels (drawn as a flat strip that is wrapped round the bottle)
def wine(n, name, sub, line, bg, fg, ac, pic):
    i, d = new(900, 620, bg); d.rectangle((26, 26, 874, 594), outline=ac, width=6); d.rectangle((40, 40, 860, 580), outline=ac, width=2); x = 450
    if pic == 'lantern':
        d.line((x, 60, x, 90), fill=ac, width=6); d.ellipse((x - 74, 88, x + 74, 214), fill=ac); d.rectangle((x - 34, 80, x + 34, 96), fill=fg); d.rectangle((x - 34, 206, x + 34, 222), fill=fg)
        for k in (-40, 0, 40): d.arc((x - abs(k) - 4, 92, x + abs(k) + 4, 210), 90 if k > 0 else 270, 270 if k > 0 else 90, fill=bg, width=4)
    if pic == 'quince':
        d.ellipse((x - 70, 96, x + 70, 216), fill=ac); d.ellipse((x - 42, 70, x + 42, 150), fill=ac); d.line((x, 78, x + 8, 48), fill=fg, width=8); d.polygon([(x + 6, 60), (x + 70, 44), (x + 40, 84)], fill=fg)
    if pic == 'hill':
        d.ellipse((x - 34, 64, x + 34, 132), fill=ac)
        for k in range(5): d.arc((x - 330 + k * 26, 130 + k * 18, x + 330 - k * 26, 330), 200, 340, fill=fg, width=6)
    if pic == 'star':
        q = [(x + (74 if k % 2 == 0 else 30) * math.sin(k * math.pi / 8), 144 - (74 if k % 2 == 0 else 30) * math.cos(k * math.pi / 8)) for k in range(16)]; d.polygon(q, fill=ac)
    T(d, x, 320, name, 'young', 104, fg, 'mm', 600); d.line((x - 120, 392, x + 120, 392), fill=ac, width=5); T(d, x, 440, sub, 'fig5', 52, fg, 'mm', 560); T(d, x, 520, line, 'fig7', 44, ac, 'mm', 560); save(i, n)
wine('w1', 'Clos des Lanternes', 'Bourgogne Pinot Noir', '2022', CR, R2, R, 'lantern'); wine('w2', 'Mas du Coing', 'Loire Blanc', '2024', C, B, M2, 'quince'); wine('w3', 'Côte Celadon', 'Vieilles Vignes', '2021', B, CR, M2, 'hill'); wine('w4', 'Grande Étoile', 'Brut', 'Méthode traditionnelle', '#e9cf8e', B, R, 'star'); wine('w5', 'Rouge Ruban', 'Côtes du Sud', '2023', R, CR, M, 'star')
# ---- jar labels
def jar(n, t, sub, bg, fg, ac):
    i, d = new(700, 420, bg); d.rounded_rectangle((20, 20, 680, 400), 30, outline=ac, width=8); T(d, 350, 170, t, 'young', 116, fg, 'mm', 520); d.line((240, 250, 460, 250), fill=ac, width=6); T(d, 350, 310, sub, 'fig7', 48, ac, 'mm', 560); save(i, n)
jar('j1', 'Fig jam', 'with walnuts', CR, R2, R); jar('j2', 'Honey', 'wild thyme', C, B, '#9a7421'); jar('j3', 'Cornichons', 'in vinegar', P, B, B2); jar('j4', 'Quince paste', 'small batch', M, R2, R); jar('j5', 'Olives', 'with lemon', B, CR, M2)
# ---- round cheese top
def cheese(n, a, b, ac):
    i, d = new(900, 900, '#e4bd6b'); d.ellipse((150, 150, 750, 750), fill=ac); d.ellipse((172, 172, 728, 728), outline=CR, width=6); T(d, 450, 420, a, 'young', 150, CR, 'mm', 480); T(d, 450, 540, b, 'fig7', 54, M, 'mm', 440)
    for k in range(5): q = -math.pi / 2 + (k - 2) * .32; d.ellipse((450 + 235 * math.cos(q) - 9, 450 + 235 * math.sin(q) - 9, 450 + 235 * math.cos(q) + 9, 450 + 235 * math.sin(q) + 9), fill=M)
    save(i, n)
cheese('c1', 'Comté', '18 months', R); cheese('c2', 'Tomme', 'farmhouse', B)
# ---- boxes and tins
def boxf(n, t, s, bg, fg, ac, w=700, h=900):
    i, d = new(w, h, bg); m = 34; d.rectangle((m, m, w - m, h - m), outline=ac, width=7)
    for r in range(9): 
        for c in range(9):
            y = h * .62 + r * h * .034
            if y < h - m - 26: d.ellipse((m + 40 + c * (w - 2 * m - 80) / 8 - 9, y - 9, m + 40 + c * (w - 2 * m - 80) / 8 + 9, y + 9), fill=ac)
    T(d, w / 2, h * .27, t, 'young', 120, fg, 'mm', w * .78); T(d, w / 2, h * .42, s, 'fig7', 52, ac, 'mm', w * .72); save(i, n)
boxf('b1', 'Sea salt', 'crackers', CR, R, M2); boxf('b2', 'Chocolats', 'noir 70%', R2, M, M2); boxf('b3', 'Thé vert', 'loose leaf', B, CR, M2); boxf('b4', 'Biscuits', 'au beurre', M, B, R)
def tin(n, t, s, bg, fg, ac):
    i, d = new(700, 700, bg); d.ellipse((30, 30, 670, 670), outline=ac, width=14); d.ellipse((64, 64, 636, 636), outline=ac, width=4); T(d, 350, 320, t, 'young', 110, fg, 'mm', 480); T(d, 350, 430, s, 'fig7', 48, ac, 'mm', 430); save(i, n)
tin('t1', 'Caramels', 'beurre salé', B, CR, M2); tin('t2', 'Rillettes', 'de canard', R, CR, M)
i, d = new(600, 600, CR)   # gingham
for a in range(10):
    for b in range(10):
        c = {0: CR, 1: '#d0838b', 2: R}[(a % 2) + (b % 2)]; d.rectangle((a * 60, b * 60, a * 60 + 59, b * 60 + 59), fill=c)
save(i, 'ging'); i, d = new(600, 600, CR)
for a in range(10):
    for b in range(10): d.rectangle((a * 60, b * 60, a * 60 + 59, b * 60 + 59), fill={0: CR, 1: '#7f9b8c', 2: B}[(a % 2) + (b % 2)])
save(i, 'ging2')
# ---- people
PPL = [('Elaine Kwok', 'Ninefold Marsh Solicitors', 'Sheung Wan', '18/F, Kingfisher House', '210 Tidewater Road'), ('陳美玲', 'Umbra Kite Design', 'Wan Chai', 'Room 1204, Porcelain Tower', '8 Old Clock Street'), ('Julien Marchetti', 'Brasswren Hotels', 'Central', '22/F, Ninefold Centre', '1 Ferrygate Street'), ('Priya Raman', 'Tramline Nine Ventures', 'Quarry Bay', 'Unit 905, Blue Junk Building', '77 Cormorant Road'), ('Hélène Dubreuil', 'Copperpot Events', 'Kennedy Town', '4/F, Heron Heights', '5 Saffron Path'), ('李家豪', 'Moonquay Studio', 'Tsim Sha Tsui', '9/F, Long Table Plaza', '340 Plumstone Street'), ('Vincent Lau', 'Thistlecrane Engineering', 'Chai Wan', 'Workshop 12, 5/F', '77 Cormorant Road'), ('Camille Fournier', 'Brasswren Hotels', 'Central', '22/F, Ninefold Centre', '1 Ferrygate Street')]
def tagpic(n, p, k, bg=C):   # same tag as in the app, 500 x 640 portrait, hole at the top
    i, d = new(560, 700, bg); T(d, 44, 56, str(k), 'fig5', 44, SOFT); y = 300; T(d, 280, y, p[0], 'young', 74, B, 'mm', 480); d.line((180, 356, 380, 356), fill=R, width=6); T(d, 280, 414, p[1], 'fig5', 42, SOFT, 'mm', 480); T(d, 280, 480, p[2], 'fig7', 50, INK, 'mm', 480); twl(d, 0, 560, 620, 14); save(i, n)
for k, p in enumerate(PPL): tagpic(f'tag{k}', p, k + 1)
def lab(n, p, bg=C, bad=None):   # address label, landscape
    i, d = new(840, 560, bg); d.rectangle((0, 0, 840, 74), fill=B); T(d, 36, 37, 'Quince & Lantern', 'young', 40, C, 'lm'); T(d, 804, 37, 'QL-0107', 'fig5', 34, P, 'rm'); T(d, 40, 116, p[0], 'fig7', 84, INK, 'la', 740); T(d, 40, 224, p[1], 'fig5', 46, SOFT, 'la', 740); T(d, 40, 290, p[3], 'fig5', 50, INK, 'la', 740); T(d, 40, 356, p[4], 'fig5', 50, INK, 'la', 740); T(d, 40, 440, p[2], 'fig7', 66, R, 'la', 740)
    if bad == 'x': d.line((40, 330, 700, 300), fill=R, width=12); d.line((40, 390, 640, 372), fill=R, width=12)
    if bad == '?': d.text((700, 270), '?', font=F('young', 170), fill=R)
    save(i, n)
for k, p in enumerate(PPL): lab(f'lab{k}', p, C, {2: '?', 4: 'x', 6: '?'}.get(k))
def note(n, L, bg):
    i, d = new(600, 600, bg); y = 70
    for t, s, c in L: T(d, 50, y, t, 'young', s, c, 'la', 510); y += s * 1.34
    save(i, n)
note('n1', [('12 more?', 120, R), ('or 14', 100, B), ('ask Nora', 84, B)], M); note('n2', [('Which floor??', 100, R), ('Kwun Tong', 84, B), ('no answer', 84, B)], '#f3c9c4'); note('n3', [('No wine', 110, B), ('for Mr Tse', 90, B), ('(or was it Tso)', 74, R)], P); note('n4', [('Ribbon: red', 96, B), ('NO, green', 110, R)], M); note('n5', [('Cards?', 130, R), ('in Chinese too', 80, B), ('by Friday', 96, R)], CR)
# ---- tear-off calendar
i, d = new(600, 760, C); d.rectangle((0, 0, 600, 170), fill=R); T(d, 300, 88, 'February 二月'.split()[0], 'young', 92, C, 'mm', 520); T(d, 300, 410, '5', 'young', 430, R, 'mm'); T(d, 300, 670, 'Friday', 'fig7', 76, B, 'mm'); save(i, 'cal')
# ---- chat screen (own colours, no real app copied)
i, d = new(780, 1688, '#dfeae1'); d.rectangle((0, 0, 780, 210), fill=B); d.ellipse((44, 70, 164, 190), fill=M); T(d, 104, 130, 'N', 'young', 76, B, 'mm'); T(d, 196, 96, 'Nora, office manager', 'fig7', 48, C, 'la', 540); T(d, 196, 154, '47 new messages', 'fig5', 36, '#b9d0c2')
y = 250
for w, h, mine in ((520, 96, 0), (430, 96, 0), (560, 150, 0), (360, 96, 1), (600, 96, 0), (470, 190, 0), (520, 96, 0), (300, 96, 1), (560, 150, 0), (420, 96, 0), (540, 96, 0)):
    x = 740 - w if mine else 40; d.rounded_rectangle((x, y, x + w, y + h), 30, fill='#a9c9b5' if mine else C)
    for q in range((h - 40) // 50): d.rounded_rectangle((x + 34, y + 36 + q * 50, x + w - 40 - (q * 70 + w * 7 % 90), y + 56 + q * 50), 9, fill='#7d9587')
    y += h + 26
save(i, 'chat')
# ---- shop sign, season board, chalk slate
i, d = new(1600, 260, B); T(d, 800, 120, 'Quince & Lantern', 'young', 170, M, 'mm', 1450); save(i, 'sign')
i, d = new(700, 500, '#20302a'); T(d, 350, 130, 'Company gifts', 'young', 96, C, 'mm', 600); T(d, 350, 250, 'order by', 'fig5', 58, M, 'mm'); T(d, 350, 370, 'Friday', 'young', 120, M, 'mm'); save(i, 'slate')
i, d = new(700, 900, CR); d.rectangle((0, 0, 700, 120), fill=B); T(d, 40, 60, 'Packing list', 'young', 66, C, 'lm')
for k in range(9): y = 170 + k * 78; d.rectangle((40, y, 84, y + 44), outline=B, width=5); d.rounded_rectangle((110, y + 8, 110 + 300 + k * 53 % 190, y + 34), 8, fill='#8fa598'); T(d, 660, y + 22, str(1 + k * 7 % 5), 'fig7', 44, R, 'rm'); (k < 6) and d.line([(46, y + 20), (60, y + 38), (92, y - 6)], fill=R, width=9)
save(i, 'plist')
print(len(os.listdir('tex')), 'pictures')
