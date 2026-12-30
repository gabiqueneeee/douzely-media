# les classes de Mantaflow ont perdu leur héritage dans ce module bpy : on le rétablit
import ctypes,sys
def p(o,off):return ctypes.c_void_p.from_address(id(o)+off)
assert p(bool,256).value==id(int) and p(bool,344).value==id(bool.__mro__)
KEEP=[]
def herite(c,*bases):
    mro=(c,*bases,object);b=(bases[0],);KEEP.append((mro,b))
    for o in(mro,b,bases[0]):ctypes.pythonapi.Py_IncRef(ctypes.py_object(o))
    p(c,256).value=id(bases[0]);p(c,336).value=id(b);p(c,344).value=id(mro);ctypes.pythonapi.PyType_Modified(ctypes.py_object(c))
def go():
    import manta as M
    g=lambda n:getattr(M,n);P=getattr(M,'PbClass',None);GB=g('GridBase');base=[x for x in(P,) if x]
    if P:herite(GB,P)
    for n in('Grid_Real','Grid_int','Grid_Vec3'):herite(g(n),GB,*base)
    herite(g('LevelsetGrid'),g('Grid_Real'),GB,*base);herite(g('MACGrid'),g('Grid_Vec3'),GB,*base);herite(g('FlagGrid'),g('Grid_int'),GB,*base)
    if P:
        for n in dir(M):
            k=g(n)
            if isinstance(k,type) and k.__mro__==(k,object) and k is not P and n not in('object',):
                try:herite(k,P)
                except Exception as e:print(n,e)
    return M
