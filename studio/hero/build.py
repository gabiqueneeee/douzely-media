"""python3 build.py [prefix for pictures]  -> site/out/index.html"""
import json, sys, html, os
M = sys.argv[1] if len(sys.argv) > 1 else 'm/'
# slug: name, for whom, the problem, the answer, the price, tile colour, 'who are you' line
B = {
 'flatquote': ('FlatQuote', 'Design and renovation studios in Hong Kong', 'Writing a renovation quote takes you an evening.', 'You type in the flat and the work. FlatQuote writes the full quote from your own prices, in English and Chinese.', 'First two studios: HK$4,000 to 6,000 to set up, then HK$600 a month.', '#e8b98a', 'I run a design studio'),
 'hamperdesk': ('HamperDesk', 'Food and wine shops in Hong Kong', 'A company orders gifts for all its clients and sends you one messy list.', 'Your client pastes the list from Excel. You get the quote, the gift cards, the address labels and the packing list.', 'First two shops: HK$4,900 for the set-up and one full season.', '#2c7a5c', 'I have a food or wine shop'),
 'squadbook': ('SquadBook', 'Sports academies, clubs and holiday camps', 'You work out who has paid from photos of bank transfers.', 'Parents sign up on one page. The office sees who has paid, and coaches tick the team sheet at the pitch.', 'First two academies: HK$3,000 to set up, then HK$450 a month.', '#58b35c', 'I run a sports academy'),
 'opendaykit': ('OpenDayKit', 'Kindergartens and small international schools', 'Families ask to visit your school, and not all of them write in English.', 'Parents book a visit in English, Chinese or French. You see every family on one list.', 'First two schools: HK$4,000 each.', '#f3bd3f', 'I run a kindergarten or a school'),
 'visitornotes': ('VisitorNotes', 'Cafés, restaurants, salons and small hotels', 'Mainland visitors walk past your door without knowing you are there.', 'You get notes in Simplified Chinese, ready to post on Xiaohongshu, that say why to come and how to find you.', 'Four notes for HK$750.', '#a9b5ba', 'I have a café, a restaurant or a small hotel'),
 'choirbird': ('Choirbird', 'People who like to sing, or would like to start', 'You sing alone and never know if you are getting better.', 'You fly a bird with your voice. It trains pitch, agility, range and breath, charts every note you sing, and a choir made of your own voice sings back.', 'Free while we finish it.', '#1b6a78', 'I like to sing'),
 'fivedaysite': ('FiveDaySite', 'New companies of one to ten people', 'Your company is open and still has no website.', 'We finish your website in five working days, at one fixed price. You own everything.', 'HK$4,900 (US$625). The first draft is free.', '#d5d8d0', 'I am starting a company'),
 'secondorder': ('SecondOrder', 'Small online shops', 'Shoppers fill a basket, leave, and never hear from you again.', 'We write eight short emails in your shop’s voice and set them to go out by themselves.', 'First three shops: US$300.', '#bcb0ea', 'I have a small online shop'),
 'lightershop': ('LighterShop', 'Shopify stores that have collected apps', 'You still pay for apps your store stopped using.', 'You weigh your store free. Then we take out the unused apps, the leftover code and the heavy pictures.', 'First three shops: US$450.', '#a3d3ef', 'I have a Shopify store'),
 'mendmyapp': ('MendMyApp', 'Founders whose app was built with AI', 'A stranger may be able to read your users’ data.', 'You check it yourself, free. If something is open, we close it.', 'The check is free. First three clients: US$60 for a diagnosis.', '#2f5688', 'I built my app with AI'),
 'biendit': ('BienDit', 'Brands that sell in France, Belgium or Switzerland', 'French shoppers can tell that a machine translated your page.', 'You paste a page and see it marked in red. A native speaker then rewrites it.', 'The test is free. Ten products rewritten: US$300.', '#7566d3', 'I sell to French shoppers'),
 'bestbits': ('BestBits', 'Hosts of interview podcasts', 'Your best moments sit an hour deep in an episode.', 'You send one episode. We cut the best moments into short vertical clips with correct captions, in English or French.', 'Three clips free, then US$240 a month for twelve.', '#ffd83d', 'I host a podcast'),
}
BOX = 'flatquote hamperdesk squadbook secondorder opendaykit mendmyapp biendit fivedaysite bestbits lightershop visitornotes choirbird'.split()
e = html.escape
V = {'choirbird': 'choirbird-4', 'hamperdesk': 'hamperdesk-3', 'flatquote': 'flatquote-3', 'squadbook': 'squadbook-3', 'secondorder': 'secondorder-3', 'opendaykit': 'opendaykit-3', 'fivedaysite': 'fivedaysite-4', 'bestbits': 'bestbits-3', 'biendit': 'biendit-3', 'lightershop': 'lightershop-3', 'mendmyapp': 'mendmyapp-3', 'visitornotes': 'visitornotes-3'}; MF = '/home/claude/douzely-media/m/films/'; F = {s: V.get(s, s) for s in list(B) if os.path.exists(MF + V.get(s, s) + '.mp4')}   # films that are ready
def film(s): return f'<button type="button" class="film" data-film="{F[s]}">Watch the film</button>' if s in F else ''
def item(s):
    n, w, p, a, c, col, i = B[s]
    return f'''<li class="item"><span class="tile" style="--c:{col}"><img src="{M}desk-{s}.webp" alt="" loading="lazy"></span><div><h3>{e(p)}</h3><p>{e(a)}</p><p class="price">{e(c)}</p><a class="open" href="https://{s}.douzely.com">Open {n}</a>{film(s)}</div></li>'''
G = [('Five for Hong Kong', list(B)[:5]), ('Six for anywhere', [s for s in B if s not in list(B)[:5] and s != 'choirbird'])]
L = '\n'.join(f'<section class="group"><h2>{t}</h2><ul class="items">{"".join(map(item, ss))}</ul></section>' for t, ss in G)
area = {k: {s: v for s, v in json.load(open(k + '.json')).items() if s != 'lid'} for k in ('desk', 'phone')}
piece = {k: json.load(open(k + '_pieces.json')) for k in ('desk', 'phone')}
data = 'var ORDER=' + json.dumps(list(B)) + ',B=' + json.dumps({s: dict(n=v[0], w='For ' + v[1][0].lower() + v[1][1:], p=v[2], a=v[3], c=v[4], i=v[6], f=F.get(s, '')) for s, v in B.items()}, ensure_ascii=False) + ',AREA=' + json.dumps(area) + ',PIECE=' + json.dumps(piece) + ',GAP=' + json.dumps({k: json.load(open(k + '_gaps.json')) for k in ('desk', 'phone')}) + ';'
t = open('site/index.html').read().replace('<main id="list"></main>', '<main id="list">' + L + '</main>').replace('__DATA__', data).replace('__M__', M)
t = t.replace('__PFILM__', film('choirbird'))
t = t.replace("var m=['hello','douzely.com'].join('@');", "var m=['hello','douzely.com'].join('@');$('mail').href='mailto:'+m+'?subject='+encodeURIComponent('Which business fits mine?');$('mail').textContent=m;")
os.makedirs('site/out', exist_ok=True); open('site/out/index.html', 'w').write(t); print(len(t), 'characters')
