"""Everything printed in the MendMyApp film. Names, addresses and codes are the app's own sample data (an invented dog-walking app)."""
from PIL import Image, ImageDraw, ImageFont
import os, math, random
os.chdir('/home/claude/biz/films/mendmyapp'); random.seed(4)
INK, INK2, OR, PA, SH, W, LI, BOX = '#0f1e33', '#46566b', '#ff6a13', '#e1e6ea', '#f5f7f8', '#ffffff', '#a9b5c0', '#d3dbe1'
F = lambda n, s: ImageFont.truetype(f'fonts/{n}.ttf', int(s))
def new(w, h, c, a=False): i = Image.new('RGBA' if a else 'RGB', (w, h), c); return i, ImageDraw.Draw(i)
def txt(d, x, y, t, n, s, c, a='mm', mx=None):
    while mx and d.textlength(t, font=F(n, s)) > mx: s *= .96
    d.text((x, y), t, font=F(n, s), fill=c, anchor=a)
def save(i, n): i.save(f'tex/{n}.png')
def who(d, x, y, s, kind, c=INK):
    """the three little people of the app; s = height"""
    k = s / 24; w = max(2, int(2.4 * k)); o = lambda a, b: (x + (a - 11) * k, y + (b - 12) * k)
    head = (*o(6, 2), *o(16, 12)); body = [o(2, 22)] + [o(11 + 9 * math.cos(t), 22 - 8 * math.sin(t) ** .7) for t in [math.pi * (1 - i / 24) for i in range(25)]] + [o(20, 22)]
    if kind == 'owner': d.ellipse(head, fill=c); d.polygon(body, fill=c)
    elif kind == 'other': d.ellipse(head, outline=c, width=w); d.line(body + [body[0]], fill=c, width=w, joint='curve')
    else:
        for i in range(0, 360, 45): d.arc(head, i, i + 26, fill=c, width=w)
        for i in range(0, 25, 5): d.line(body[i:i + 4], fill=c, width=w)
        for i in range(4): d.line([(o(2 + i * 5, 22)), (o(5 + i * 5, 22))], fill=c, width=w)
# ---- record cards: sample rows of the app
def card(n, name, dog, addr, code):
    i, d = new(1080, 680, W); d.rectangle((0, 0, 1080, 118), fill=INK); txt(d, 48, 60, name, 'black', 78, W, 'lm'); txt(d, 1034, 62, 'bookings', 'mono', 46, '#c4cfda', 'rm')
    for k, (a, b) in enumerate((('dog name', dog), ('address', addr), ('door code', code))):
        y = 152 + k * 172
        if k: d.line((48, y - 6, 1032, y - 6), fill=LI, width=3)
        txt(d, 48, y + 34, a, 'a6', 42, INK2, 'lm')
        if b: txt(d, 46, y + 104, b, 'a7' if k < 2 else 'black', 78 if k < 2 else 84, INK, 'lm', 990)
        else: d.rounded_rectangle((48, y + 80, 48 + random.randint(380, 760), y + 126), 16, fill='#c3ccd5')
    save(i, n)
card('c_ana', 'Ana', 'Biscuit', '14 Example Street, flat 3B', '4417'); card('c_ben', 'Ben', 'Pickle', '3 Sample Road', '9052'); card('c_x', 'Lena', '', '', ''); card('c_y', 'Tomas', '', '', '')
# ---- enamel plates over the doors
def plate(n, t, bg=INK, fg=W, w=1200, h=420):
    i, d = new(w, h, bg); d.rounded_rectangle((26, 26, w - 26, h - 26), 34, outline=fg, width=11); txt(d, w / 2, h / 2 - 4, t, 'black', 220, fg, mx=w - 190); save(i, n)
plate('p_login', 'Log in'); plate('p_data', 'Data'); plate('p_floor', '3', W, INK, 420, 420)
# ---- drawer and locker labels
for n, t in (('d_names', 'Names'), ('d_addr', 'Addresses'), ('d_codes', 'Door codes'), ('d_mess', 'Messages')): i, d = new(900, 260, '#fbfaf4'); d.rectangle((10, 10, 890, 250), outline=INK, width=8); txt(d, 450, 126, t, 'black', 150, INK, mx=780); save(i, n)
for t in ('Ana', 'Ben', 'Lena', 'Tomas', 'Mina', 'Hugo', 'Iris', 'Noah', 'Zoe', 'Theo', 'Lok', 'Kim', 'Eva', 'Jules', 'Priya', 'Sam', 'Nora', 'Otto', 'Mei', 'Leo', 'Ines', 'Max', 'Ada', 'Finn', 'Rosa', 'Yann', 'Ella', 'Omar'): i, d = new(520, 220, '#fbfaf4'); txt(d, 260, 106, t, 'black', 160, INK, mx=440); save(i, 'n_' + t)
# ---- keypad, breaker box plate, table strip
i, d = new(400, 620, '#1b2c45'); d.rounded_rectangle((40, 40, 360, 150), 14, fill='#0a1424'); txt(d, 200, 96, '* * * *', 'mono', 80, '#cfe3f2')
for k in range(12): x, y = 90 + k % 3 * 110, 220 + k // 3 * 106; d.rounded_rectangle((x - 45, y - 42, x + 45, y + 42), 14, fill='#e9eef2'); txt(d, x, y - 2, '123456789C0E'[k], 'a7', 58, INK)
save(i, 'keypad')
i, d = new(1000, 230, W); d.rectangle((6, 6, 994, 224), outline=LI, width=6); txt(d, 500, 108, 'bookings', 'mono', 168, INK); save(i, 'strip')
for k in ('stranger', 'other', 'owner'): i, d = new(300, 300, BOX); who(d, 150, 150, 230, k); save(i, 'w_' + k)
i, d = new(1600, 150, BOX)
for k, t in enumerate(('Read', 'Add', 'Change', 'Delete')): txt(d, 200 + k * 400, 74, t, 'a7', 104, INK)
save(i, 'heads')
for n, t, bg, fg in (('yes', 'Yes', OR, INK), ('no', 'No', '#eef1f3', INK)): i, d = new(400, 180, bg); txt(d, 200, 86, t, 'black', 150, fg); save(i, n)
# ---- tag that hangs on the repaired door
i, d = new(600, 860, '#fbfaf4'); d.rectangle((0, 250, 600, 420), fill=INK); txt(d, 300, 334, 'Checked', 'black', 122, W, mx=530)
for k, w_ in enumerate(('stranger', 'other', 'owner')): y = 505 + k * 122; who(d, 120, y, 92, w_); txt(d, 210, y + 6, ('Stranger', 'Other user', 'Owner')[k], 'a7', 62, INK, 'lm')
save(i, 'tag')
# ---- poster: the drawing from the home page
p = Image.open('tex/_poster.jpg').convert('RGB').crop((0, 0, 1200, 1600)); save(p, 'poster')
i, d = new(1000, 1300, '#fbfaf4'); d.rectangle((0, 0, 1000, 190), fill=INK); txt(d, 60, 98, 'Repair', 'black', 124, W, 'lm')
for k, t in enumerate(('Read the rules', 'Find the open door', 'Correct the line', 'Test it again')): y = 330 + k * 240; d.rounded_rectangle((60, y - 60, 180, y + 60), 14, outline=INK, width=12); txt(d, 230, y, t, 'a7', 84, INK, 'lm', 710); d.line([(84, y), (116, y + 34), (186, y - 62)], fill=OR, width=26, joint='curve')
save(i, 'job')
# ---- tool names on the chest, tape scale, hazard stripe, pegboard
for n, t in (('l_locks', 'Locks'), ('l_keys', 'Keys'), ('l_rules', 'Rules'), ('l_tests', 'Tests')): i, d = new(520, 180, '#fbfaf4'); txt(d, 260, 86, t, 'black', 128, INK, mx=450); save(i, n)
i, d = new(2400, 1600, '#c3ced8'); 
for y in range(25, 1600, 50):
    for x in range(25, 2400, 50): d.ellipse((x - 7, y - 8, x + 7, y + 6), fill='#5f7286'); d.arc((x - 8, y - 7, x + 8, y + 9), 20, 160, fill='#e6edf2', width=2)
save(i, 'peg')
i, d = new(700, 430, '#ff7a1c'); d.rounded_rectangle((24, 24, 676, 406), 26, outline=INK, width=12); txt(d, 350, 210, 'MendMyApp', 'black', 110, INK, mx=600); save(i, 'badge')
i, d = new(700, 280, '#20301f'); txt(d, 640, 140, '0.000', 'mono', 190, '#bfe6a4', 'rm'); save(i, 'meter')
i, d = new(1200, 700, PA); d.rectangle((0, 0, 1200, 26), fill=INK); txt(d, 600, 170, 'Log in', 'black', 150, INK)
for y in (300, 440): d.rounded_rectangle((180, y, 1020, y + 100), 12, outline=INK, width=8, fill=W)
d.rounded_rectangle((180, 575, 1020, 675), 12, fill=INK); save(i, 'loginscr')
o, _ = new(1500, 1100, '#888'); x = y = h = 0
for n in sorted(os.listdir('tex')):
    if n[0] == '_' or not n.endswith('.png'): continue
    q = Image.open('tex/' + n).convert('RGB'); q.thumbnail((210, 170)); 
    if x + q.width > 1500: x = 0; y += 180
    o.paste(q, (x, y)); x += q.width + 8
o.save('/tmp/mm_tex.jpg'); print('ok')
