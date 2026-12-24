"""python3 sheet.py out.jpg a.jpg b.jpg ...  -> pictures side by side, two per row"""
import sys; from PIL import Image
f = sys.argv[2:]; I = [Image.open(x).convert('RGB').resize((960, 540)) for x in f]; s = Image.new('RGB', (1920, 540 * ((len(I) + 1) // 2)))
[s.paste(i, (960 * (k % 2), 540 * (k // 2))) for k, i in enumerate(I)]; s.save(sys.argv[1], quality=88)
