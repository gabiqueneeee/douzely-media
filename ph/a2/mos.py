# mos.py out col noms… : planche des aperçus
import sys,subprocess
from PIL import Image,ImageDraw
out,col=sys.argv[1],int(sys.argv[2]);N=sys.argv[3:];I=[]
for n in N:
    subprocess.run(['python3','/root/ph/a2/vue.py',f'/tmp/r_{n}.exr',f'/tmp/v_{n}.png','1','1','1','1.7']);im=Image.open(f'/tmp/v_{n}.png').convert('RGB');ImageDraw.Draw(im).text((6,4),n,(255,220,0));I.append(im)
w,h=I[0].size;c=Image.new('RGB',(col*(w+4),((len(I)+col-1)//col)*(h+4)))
for i,im in enumerate(I):c.paste(im,((i%col)*(w+4),(i//col)*(h+4)))
c.save(out)
