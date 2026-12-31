from PIL import Image
import os
for q,L in dict(chef='mpa',rose='mpa',elle='ma',gars='m',dame='m').items():
    for k in L:
        m=Image.new('RGBA',(2048,1830),(0,0,0,0));ok=0
        for i in range(8):
            for j,y in enumerate((0,45,90,135,180)):
                p=f'/root/ph/perso/{q}-{k}{i}-{y}.png'
                if os.path.exists(p):m.paste(Image.open(p),(i*256,j*366));ok+=1
        if ok==40:m.save(f'/root/v/site/bg/p-{q}-{k}.webp',quality=86,method=6,alpha_quality=88);print(q,k,os.path.getsize(f'/root/v/site/bg/p-{q}-{k}.webp')//1024)
        else:print('manque',q,k,ok)
