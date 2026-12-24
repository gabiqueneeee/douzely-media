"""film of the app: the sample SQL arrives -> Check -> the box fills switch by switch (as in the app's own tour) -> After the fix: no orange left. Real rules, real answers."""
CSS = '''.top,.intro,.tabs,.foot,.help,.how,.samples,.limits,.take,.jobs,.unread,.meant,.skip,#tourBar,.key,.kept,#srcActs,#clear{display:none!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none} body{overflow:hidden;background:var(--sheet)!important}
main{padding:0!important} .sheet{border:0!important;padding:0!important} .bench{display:block!important} .left,.right{position:static!important;max-height:none!important;padding:0!important;margin:0!important;border:0!important;overflow:visible!important}
.left{position:absolute!important;inset:0;padding:20px 26px!important;z-index:3;background:var(--sheet)} .edlab{font-family:var(--black);font-size:27px!important;font-weight:400;margin:0 0 10px!important;letter-spacing:-.01em} .edbox{margin:0!important;display:block!important} .ed{height:314px!important} .gut,#sql{font-size:19px!important;line-height:27px!important} .edacts{margin-top:14px!important} .edacts .btn{font-size:21px!important;min-height:54px!important;padding:8px 26px!important} .tag{position:absolute;right:26px;bottom:20px;margin:0!important;font-size:18px!important}
.verdict{display:none!important} .right{padding:12px 24px!important} .boxes{margin:0!important} .boxhead{margin:0!important;flex-wrap:nowrap!important} .boxhead h2{font-size:30px!important} .flip button{font-size:19px!important;min-height:44px!important;padding:6px 16px!important}
.grid{display:block!important;margin-top:12px!important} .box{display:none} .box[data-key="public.bookings"]{display:block!important;padding:10px 14px 6px!important} .strip{font-size:23px!important;padding:3px 18px!important} .box thead td{width:158px!important} .box thead th{font-size:21px!important} .box table{border-spacing:9px 6px!important;margin-top:0!important}
.box tbody th{font-size:22px!important} .box tbody th .who{display:inline-block!important;vertical-align:-5px;margin:0 9px 0 0!important;transform:scale(1.15)} .box tbody th span{display:inline!important} .sw{min-height:73px!important;padding:6px 0!important;display:flex!important;align-items:center;justify-content:center;gap:12px;font-size:25px!important} .sw b{margin:0!important;min-width:44px;text-align:left;font-weight:800!important} .sw .br{margin:0!important;transform:scale(1.12)} .tell{font-size:22px!important;font-weight:650;padding:5px 6px 4px!important;min-height:40px}
.press{outline:5px solid var(--orange)!important;outline-offset:1px}'''
import json
CHECK, FILL, ST, FIX = 36, 46, 3, 134
def start(p):
    p.add_style_tag(content=CSS)
    p.evaluate("""()=>{const A=MMA.app;A.load('walks');A.showSql(true);window.__all=document.querySelector('#sql').value.split('\\n');const t=document.querySelector('#sql');t.value='';A.paintEditor();scrollTo(0,0);
      const b=[...document.querySelectorAll('.box[data-key="public.bookings"] .sw')];window.__keep=b.map(s=>[s.className,s.querySelector('.br').className,s.querySelector('b').textContent]);window.__sw=b;b.forEach(s=>{s.className='sw';s.querySelector('.br').className='br no';s.querySelector('b').textContent='\\u00a0'});const q=document.querySelector('.box[data-key="public.bookings"] .tell');window.__tell=q.textContent;q.textContent='\\u00a0';document.querySelector('.edlab').textContent='SQL of your tables and rules'}""")
    print(p.evaluate("()=>JSON.stringify([__keep,__tell])"))
def at(p, f):
    if f <= 27: p.evaluate("n=>{const t=document.querySelector('#sql');t.value=__all.slice(0,n).join('\\n');MMA.app.paintEditor();t.scrollTop=t.scrollHeight}", min(71, 3 + int(f * 2.6)))
    if f == CHECK - 5: p.evaluate("()=>document.querySelector('#go').classList.add('press')")
    if f == CHECK: p.evaluate("()=>{document.querySelector('.left').style.display='none';scrollTo(0,0)}")
    k = (f - FILL) / ST
    if f >= FILL and k < 12 and k == int(k): p.evaluate("i=>{const s=__sw[i],k=__keep[i];s.className=k[0];s.querySelector('.br').className=k[1];s.querySelector('b').textContent=k[2]}", int(k))
    if f == FILL + 12 * ST + 2: p.evaluate("()=>{document.querySelector('.box[data-key=\"public.bookings\"] .tell').textContent=__tell}")
    if f == FIX - 6: p.evaluate("()=>document.querySelector('[data-view=after]').classList.add('press')")
    if f == FIX: p.evaluate("()=>document.querySelector('[data-view=after]').click()")
    if f == FIX + 8: p.evaluate("()=>document.querySelector('[data-view=after]').classList.remove('press')"); print(p.evaluate("()=>JSON.stringify([__sw.map(s=>s.className+' '+s.querySelector('b').textContent),document.querySelector('.box[data-key=\"public.bookings\"] .tell').textContent])"))
