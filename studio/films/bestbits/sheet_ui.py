import sys; from PIL import Image
f=list(map(int,sys.argv[1:])); o=Image.new('RGB',(1890,((len(f)+6)//7)*600))
for k,x in enumerate(f): o.paste(Image.open(f'ui_tool/u_{x:04d}.jpg').resize((270,585)),(k%7*270,k//7*600))
o.save('/tmp/u.jpg',quality=88)
