"""step 1: a parent picks a class, signs up, and gets a reference for the payment"""
import sys; sys.path.insert(0, '/home/claude/biz/films/squadbook')
from fing import *
F = Fing(300, 560); PICK, NAME, SEND = 32, 46, 112; T = 'Leo Maple'
def start(p):
    p.clock.set_system_time('2027-01-04T18:20:00'); p.add_style_tag(content=CSS + '.filters{display:none!important}.club{padding-top:14px}.spot b{font-size:64px!important}')
    p.evaluate("()=>{SB.s=DATA.sample();SB.s.news=[];location.hash='parent';SB.render(true);scrollTo(0,0)}"); F.add(p)
def at(p, f):
    if f == 1: print(p.evaluate("()=>[...document.querySelectorAll('.fix')].map(e=>e.dataset.id+' '+e.getBoundingClientRect().top+' '+e.querySelector('.fix-name').textContent).join('; ')"))
    F.go(p, f, PICK, '[data-id=fu8].fix')
    if f in (PICK + 1, PICK + 2): p.evaluate("()=>{const d=SB.ui.draft;if(!d)return;Object.assign(d,{parent:'Rose Maple',phone:'+852 0000 9100',emName:'Uncle Finn',emPhone:'+852 0000 9101',medicalOk:true,rulesOk:true});d.kids[0].dob='2019-10-02';SB.render(true);scrollTo(0,96)}")
    if NAME <= f < NAME + 3 * len(T) and (f - NAME) % 3 == 0: p.evaluate("s=>{const e=document.querySelector('input[id$=_name],input[id$=name]');e.value=s;e.dispatchEvent(new Event('input',{bubbles:true}))}", T[:(f - NAME) // 3 + 1])
    if f == 78: at.y = p.evaluate("()=>document.documentElement.scrollHeight-innerHeight")
    if f >= 78: glide(p, f, 78, 98, 96, at.y)
    F.go(p, f, SEND, '[data-k=send]')
    if f in (SEND + 1, SEND + 2): p.evaluate("()=>scrollTo(0,0)")
    if f == SEND + 3: print(p.evaluate("location.hash"), p.evaluate("[...document.querySelectorAll('.err')].map(e=>e.textContent).filter(Boolean).join('|')"))
