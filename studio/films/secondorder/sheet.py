"""sheet.py a b c d -> /tmp/so_h.jpg: test pictures two by two"""
import sys
from PIL import Image
a=sys.argv[1:]; o=Image.new('RGB',(1920,540*((len(a)+1)//2)))
for i,f in enumerate(a): o.paste(Image.open(f if '/' in f else f'/home/claude/biz/films/secondorder/test/{f}.jpg').convert('RGB').resize((960,540),Image.LANCZOS),(i%2*960,i//2*540))
o.save('/tmp/so_h.jpg',quality=90)
