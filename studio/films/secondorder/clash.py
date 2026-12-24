"""clash.py hook|win : which moving or small things pass behind the caption (left 80..640 px, top 40..310 px) while it is shown. Draws nothing."""
import os, sys
N0=sys.argv[1]; os.environ['BIZ_QUEUE']='1'; sys.argv=['/home/claude/biz/films/secondorder/x.py','plan']
src=open(f'/home/claude/biz/films/secondorder/scene_{N0}.py').read().rsplit('run(',1)[0]; exec(src)
from bpy_extras.object_utils import world_to_camera_view as W2
def px(p): q=W2(S,cam,p); return q.x*1920,(1-q.y)*1080
hit={}; X1=470 if N0=='hook' else 620
for f in range(6 if N0=='hook' else 14,115,2):
    pose(f); bpy.context.view_layer.update()
    L=[(f'env{i}',o) for i,o in enumerate(E)] if N0=='win' else [(f'leaf{i}',l[0]) for i,l in enumerate(LV)]+[(o.name,o) for o in S.collection.objects if o.type=='MESH' and o.location.y==105]
    for k,o in L:
        if o.hide_render: continue
        x,y=px(o.matrix_world.translation); m=75 if N0=='win' else 12
        if 90-m<x<X1+m and 50-m<y<300+m: hit.setdefault(k,[]).append((f,int(x),int(y)))
for k,v in hit.items(): print(k,v[0],v[-1],len(v))
print('checked')
