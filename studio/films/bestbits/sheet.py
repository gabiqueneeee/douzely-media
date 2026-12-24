"""contact sheet: sheet.py out.jpg cols file file ..."""
import sys; from PIL import Image
f = [Image.open(p) for p in sys.argv[3:]]; c = int(sys.argv[2]); w = 1900 // c; f = [i.resize((w, w * 9 // 16)) for i in f]; o = Image.new('RGB', (w * c, (w * 9 // 16) * ((len(f) + c - 1) // c)))
for k, i in enumerate(f): o.paste(i, (k % c * w, k // c * (w * 9 // 16)))
o.save(sys.argv[1], quality=90)
