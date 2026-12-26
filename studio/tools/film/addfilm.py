"""addfilm.py slug "button words" : the site's tour button opens the film in a window; the tour stays one click away inside it"""
import sys, re
import os
slug = sys.argv[1]; W = f'/home/claude/douzely-media/sites/{slug}/'
V = {'flatquote': 'flatquote-2'}   # a film that changes gets a new file name, so that nobody is served the old one
JS = {'Watch the 1-minute tour': 'Watch the 1-minute film', '觀看一分鐘示範': '觀看一分鐘影片（英語）', '觀看 1 分鐘示範': '觀看 1 分鐘影片（英語）', '观看 1 分钟演示': '观看 1 分钟影片（英语）', 'Voir la visite d’une minute': 'Voir le film d’une minute (en anglais)', "Voir la démonstration d\\'une minute": "Voir le film d\\'une minute (en anglais)", '>1-minute tour<': '>1-minute film<'}
def swap(x):
  for a, b in JS.items(): x = x.replace(a, b)
  return x
def page(p):
 fr = p.endswith('fr.html'); t = open(p).read(); t = re.sub(r'\n<!-- film -->.*?<!-- /film -->', '', t, flags=re.S)
 S = f'''
<!-- film -->
<style>#filmbox{{margin:auto;padding:0;border:0;background:#000;color:#fff;width:min(94vw,1180px);max-width:none;border-radius:10px;overflow:hidden}}#filmbox::backdrop{{background:rgba(0,0,0,.78)}}#filmbox video{{display:block;width:100%;aspect-ratio:16/9;background:#000}}#filmbox div{{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:6px 14px}}#filmbox a,#filmbox button{{font-family:inherit;font-weight:600;font-size:17px;line-height:1.3;color:#fff;background:none;border:0;padding:12px 6px;min-height:48px;cursor:pointer;text-decoration:underline;text-underline-offset:5px}}#filmbox :focus-visible{{outline:3px solid #fff;outline-offset:-3px}}</style>
<dialog id="filmbox" aria-label="Film"><video controls playsinline preload="none" poster="https://douzely.com/m/films/{V.get(slug, slug)}.jpg" src="https://douzely.com/m/films/{V.get(slug, slug)}.mp4"></video><div><a id="filmtour" href="#">{'Essayer pas à pas' if fr else 'Try it step by step'}</a><button type="button" id="filmend">{'Fermer' if fr else 'Close'}</button></div></dialog>
<script>(function(){{var B=document.querySelectorAll('[data-film]'),d=document.getElementById('filmbox'),v=d.querySelector('video'),go=false;if(!B.length||!d.showModal)return;
B.forEach(function(b){{b.addEventListener('click',function(e){{if(go){{go=false;return}}e.preventDefault();e.stopImmediatePropagation();d.showModal();v.play().catch(function(){{}})}},true)}});
document.getElementById('filmtour').addEventListener('click',function(e){{e.preventDefault();d.close();go=true;B[0].click()}});
document.getElementById('filmend').addEventListener('click',function(){{d.close()}});d.addEventListener('close',function(){{v.pause()}});d.addEventListener('click',function(e){{if(e.target===d)d.close()}})}})()</script>
<!-- /film -->'''

 t = t.replace('</body>', S + '\n</body>') if '</body>' in t else t + S
 if 'data-film href' not in t: t = re.sub(r'<a ([^>]*?)href="([^"]*tour[^"]*)"([^>]*)>(?=(?:(?!</a>).)*?(?:1-minute|d’une minute))', lambda m: f'<a data-film href="{m[2]}" {m[1]}{m[3].strip()}>', t, flags=re.S)
 t = re.sub(r'\n<!-- share -->.*?<!-- /share -->', '', t, flags=re.S)
 t = re.sub(r'<meta (?:property="og:(?:image|url|type)"|name="twitter:card")[^>]*>\n?', '', t)
 t = t.replace('</head>', f'\n<!-- share --><meta property="og:type" content="website"><meta property="og:url" content="https://{slug}.douzely.com/{"fr.html" if fr else ""}"><meta property="og:image" content="https://douzely.com/m/films/{V.get(slug, slug)}.jpg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720"><meta name="twitter:card" content="summary_large_image"><!-- /share -->\n</head>', 1) if '</head>' in t else t
 t = swap(t); n = t.count('data-film href'); assert n, p; open(p, 'w').write(t); print(slug, os.path.basename(p), n, 'button(s)', re.findall(r'<a data-film.*?</a>', t, re.S)[0][-90:])
 for j in re.findall(r'src="([^":]+\.js)', t):
  q = W + j; x = open(q).read(); y = swap(x)
  if x != y: open(q, 'w').write(y); print('  words in', j)
for f in ('index.html', 'fr.html'):
 if os.path.exists(W + f): page(W + f)
