"""printed things: python3 tex.py"""
from PIL import Image, ImageDraw, ImageFont
F='/home/claude/biz/films/fivedaysite/fonts/'; f=lambda n,s: ImageFont.truetype(F+n+'.ttf', s)
DAY=[('MON','#2f5bff'),('TUE','#e8442e'),('WED','#f5b800'),('THU','#d0359b'),('FRI','#00a35b')]
def save(im,n): im.save(f'/home/claude/biz/films/fivedaysite/tex/{n}.png')
def page(d,x,y,w,h,ln,k=1,fill=None):
    """wireframe of the little site"""
    L=lambda a,b,c,e,wd=6: d.line([(x+a*w,y+b*h),(x+c*w,y+e*h)],fill=ln,width=wd)
    d.rectangle([x,y,x+w,y+h],outline=ln,width=9,fill=fill); L(0,.09,1,.09); L(0,.19,1,.19); [d.ellipse([x+w*(.03+.04*i),y+h*.032,x+w*(.03+.04*i)+w*.022,y+h*.032+w*.022],outline=ln,width=5) for i in range(3)]
    L(.05,.14,.32,.14,14); d.rectangle([x+w*.74,y+h*.115,x+w*.95,y+h*.165],outline=ln,width=6)
    L(0,.5,1,.5); L(0,.19,1,.5,4); L(1,.19,0,.5,4); L(.05,.57,.8,.57,18); L(.05,.63,.66,.63,18); L(0,.7,1,.7); L(.333,.7,.333,.88); L(.666,.7,.666,.88); L(0,.88,1,.88); L(.05,.94,.5,.94,16)
    for i in range(3): L(.05+i*.333,.75,.26+i*.333,.75,9); L(.05+i*.333,.79,.2+i*.333,.79,9)
def plan():
    im=Image.new('RGB',(1500,1050),'#2447b8'); d=ImageDraw.Draw(im); c='#e9efff'
    for i in range(0,1500,50): d.line([(i,0),(i,1050)],fill='#3557c6' if i%250 else '#4a6ad2',width=2)
    for i in range(0,1050,50): d.line([(0,i),(1500,i)],fill='#3557c6' if i%250 else '#4a6ad2',width=2)
    d.rectangle([30,30,1470,1020],outline=c,width=6); page(d,110,120,760,800,c); page(d,1010,300,300,560,c)
    d.text((1010,130),'Website',font=f('big',130),fill=c)
    d.line([(110,960),(870,960)],fill=c,width=4); [d.line([(q,945),(q,975)],fill=c,width=4) for q in (110,870)]; save(im,'plan')
def cal():
    im=Image.new('RGB',(1500,1000),'#fbfbf8'); d=ImageDraw.Draw(im); d.rectangle([0,0,1500,190],fill='#0b0b0b'); d.text((60,32),'One week',font=f('big',130),fill='#fff')
    for i,(n,c) in enumerate(DAY): x=40+i*286; d.rectangle([x,230,x+276,262],fill=c); d.text((x+138,275),n,font=f('big',150),fill='#0b0b0b',anchor='ma'); d.rectangle([x,470,x+276,960],outline='#c9cbc8',width=6)
    save(im,'cal')
def face(n,txt,big=300):
    im=Image.new('RGB',(400,400),'#c9cbc8'); save(im,n)
def notice():
    im=Image.new('RGB',(700,900),'#fdfdfb'); d=ImageDraw.Draw(im); d.rectangle([0,0,700,150],fill='#e8442e'); d.text((350,75),'NOTICE',font=f('big',110),fill='#fff',anchor='mm'); page(d,130,220,440,430,'#0b0b0b'); d.text((350,760),'Website',font=f('big',110),fill='#0b0b0b',anchor='mm'); d.text((350,840),'coming soon',font=f('sans6',52),fill='#0b0b0b',anchor='mm'); save(im,'notice')
def hours():
    im=Image.new('RGB',(600,400),'#1f43a8'); d=ImageDraw.Draw(im); d.rectangle([18,18,582,382],outline='#fff',width=8); d.text((300,205),'OPEN',font=f('big',230),fill='#fff',anchor='mm'); save(im,'open')
def label():
    im=Image.new('RGB',(600,360),'#fdfdfb'); d=ImageDraw.Draw(im); d.text((40,30),'Ninefold Clay',font=f('sans7',74),fill='#1f43a8'); d.rectangle([40,140,560,152],fill='#1f43a8'); d.text((40,175),'Bowls',font=f('sans7',110),fill='#111'); save(im,'label')
for q in (plan,cal,notice,hours,label): q()
