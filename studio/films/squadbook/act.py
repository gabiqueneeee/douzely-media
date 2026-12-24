"""film of the app: the coach ticks the team sheet, then the office matches the bank lines and sees who has paid"""
CSS = '''#say,.foot,.top .brand,.top .tag,.news,.bar,.link,.lead,.match+.bar,.board-day,.sessions,.desk .rain-btn{display:none!important} html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none}
.bank>div:first-child{display:none!important} .finger{opacity:0}'''
TICKS = [(26, 'Ada', 'here'), (36, 'Felix', 'here'), (46, 'Hana', 'late'), (56, 'Inès', 'here'), (66, 'Jonah', 'away'), (76, 'Kai', 'here'), (86, 'Lok Yan', 'here'), (96, 'Mei', 'here'), (106, 'Oscar', 'here')]
OFFICE, BANK, RECORD = 134, 170, 212
P = {}; pos = [200., 640.]
def start(p):
    p.clock.set_system_time('2027-01-09T08:52:00')   # a Saturday morning, like in the film
    p.add_style_tag(content=CSS)
    p.evaluate('''()=>{SB.s=DATA.sample();SB.s.news=[];location.hash='coach/fu8';SB.render(true);const f=document.createElement('div');f.className='finger';f.id='fg';document.body.appendChild(f);scrollTo(0,0)}''')
def spot(p, sel): return p.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}", sel)
def mark(p, n, w): return p.evaluate("n=>SB.s.children.find(x=>x.name.startsWith(n)).id", n), w
def at(p, f):
    if f == 0: p.evaluate("()=>{SB.render(true);scrollTo(0,0)}")
    if not P and f == 1:
        for t, n, w in TICKS: i, w = mark(p, n, w); P[t] = f'[data-k="m-{i}-{w}"]'
        P[OFFICE] = 'a[href="#office"]'; P[BANK] = '[data-k=bank]'; P[RECORD] = '[data-k=record]'
    if not P: return
    if 228 <= f <= 257: x = (f - 228) / 29; p.evaluate(f"()=>scrollTo(0,{(96 * x * x * (3 - 2 * x)):.2f})")   # down to the names that are paid
    if f == BANK: p.evaluate("()=>{SB.setBank(DATA.bankLines(SB.s))}")
    nx = min([t for t in P if isinstance(t, int) and t >= f] or [0]); show = 0
    if nx and f >= nx - (12 if nx != TICKS[0][0] else 18):
        try: x, y = spot(p, P[nx]); k = 1 / max(1, nx - f + 1) ** .8; pos[0] += (x - pos[0]) * min(1, k * 1.25); pos[1] += (y - pos[1]) * min(1, k * 1.25); show = 1
        except Exception: pass
    near = min(abs(f - t) for t in P if isinstance(t, int)); show = show or any(0 <= f - t <= 5 for t in P if isinstance(t, int)); sc = .72 if near <= 1 else 1
    p.evaluate("([x,y,s,o])=>{const e=document.querySelector('#fg');e.style.transition='none';e.style.transform=`translate(${x}px,${y}px) scale(${s})`;e.style.opacity=o}", [pos[0], pos[1], sc, 1 if show else 0])
    if f in P and isinstance(f, int):
        ok = p.evaluate("s=>{const e=document.querySelector(s);if(e)e.click();return !!e}", P[f]); print(f, P[f], ok) if not ok else None; p.wait_for_timeout(30); p.clock.run_for(1); print(f, p.evaluate("location.hash")) if not ok else None
        if f in (OFFICE, BANK, RECORD): p.evaluate("()=>{scrollTo(0,0)}")
    if f == BANK: p.evaluate("()=>{SB.setBank(DATA.bankLines(SB.s))}")
    if f == RECORD: p.evaluate("()=>{const e=document.querySelector('.match-score .score');if(e)e.classList.add('flip')}")
    if f in (OFFICE + 1, BANK + 1, RECORD + 1): p.evaluate("()=>scrollTo(0,0)")
