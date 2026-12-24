import sys; from PIL import Image
a = sys.argv[1:]; w = 960; I = [Image.open(p).convert('RGB') for p in a[1:]]; I = [i.resize((w, w * i.height // i.width)) for i in I]; c = 2; h = I[0].height; r = (len(I) + 1) // 2
o = Image.new('RGB', (w * c, h * r)); [o.paste(i, (w * (k % c), h * (k // c))) for k, i in enumerate(I)]; o.save(a[0], quality=88)
