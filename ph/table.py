# table basse : tambour de laiton cannelé, plateau de marbre noir, partie d'échecs
lathe('plateau',[(0,.362),(.50,.362),(.52,.368),(.525,.385),(.52,.402),(.505,.408),(0,.408)],cmarble('travertin',(.50,.40,.29),(.30,.22,.145),2.6,7.3,.30),(TX,TY,.008),96)
def tambour(r,z0,z1,n,m):
    v=[];f=[];s=n*10
    for z in(z0,z1):
        for i in range(s):a=2*pi*i/s;q=r+.014*abs(math.sin(n*a/2));v.append((q*math.cos(a),q*math.sin(a),z))
    for i in range(s):f.append((i,(i+1)%s,s+(i+1)%s,s+i))
    d=bpy.data.meshes.new('tambour');d.from_pydata(v,[],f);d.materials.append(m)
    for p in d.polygons:p.use_smooth=True
    o=obj('tambour',d);o.location=(TX,TY,.018);return o
tambour(.30,.02,.345,34,BRS);lathe('socle-t',[(0,0),(.335,0),(.335,.022),(0,.022)],BLK,(TX,TY,.018),64)
ER=.35;EX,EY,EZ=TX+.06,TY-.12,.416;CL=mat('case-claire',(.62,.50,.34),.25,coat=.5);FO=mat('case-foncee',(.035,.025,.02),.2,coat=.6);CQ=.042
E0=obj('echiquier',None);E0.location=(EX,EY,EZ);E0.rotation_euler=(0,0,ER)
def ch(o):o.parent=E0;return o
ch(box('cadre-e',-.19,.19,-.19,.19,0,.018,fin('wall.walnut',.4,tint=(.5,.32,.22),rmul=.4),.003));ch(box('fond-e',-4*CQ,4*CQ,-4*CQ,4*CQ,.016,.0186,CL))
for i in range(8):
    for j in range(8):
        if (i+j)%2==0:ch(box('case',(i-4)*CQ,(i-3)*CQ,(j-4)*CQ,(j-3)*CQ,.0186,.0190,FO))
BA=[(0,0),(.0145,0),(.0150,.004),(.012,.008),(.0105,.011)];PCS={'p':BA+[(.0055,.018),(.0050,.026),(.0085,.028),(.0050,.030),(.0078,.035),(.0084,.040),(.0060,.046),(0,.048)],'t':BA+[(.0085,.018),(.0078,.036),(.0115,.040),(.0115,.050),(.0080,.050),(.0080,.046),(0,.046)],'f':BA+[(.0065,.020),(.0055,.038),(.0095,.041),(.0055,.044),(.0085,.052),(.0060,.061),(.0025,.065),(0,.068)],'d':BA+[(.0075,.020),(.0060,.046),(.0105,.050),(.0065,.053),(.0110,.068),(.0060,.070),(.0030,.075),(0,.076)],'r':BA+[(.0080,.020),(.0065,.050),(.0112,.054),(.0068,.057),(.0105,.072),(.0040,.075),(.0022,.076),(.0022,.088),(0,.088)],'c':BA+[(.0085,.018),(.0070,.030),(.0105,.040),(.0085,.050),(.0040,.056),(0,.057)]}
PB=mat('piece-b',(.78,.68,.50),.22,coat=.5);PN=mat('piece-n',(.018,.013,.011),.12,coat=.8)
POS={PB:'Rg1 Td1 Tf1 De2 Fe3 Fb3 Cf3 Cd5 Pa2 Pb2 Pc3 Pe4 Pf2 Pg2 Ph3',PN:'Rg8 Ta8 Tf8 Dc7 Fe7 Fb7 Cf6 Cb8 Pa6 Pb5 Pc5 Pe5 Pf7 Pg7 Ph6'}
for m_,l in POS.items():
    for q in l.split():
        o=lathe('piece',PCS[q[0].lower()],m_,((ord(q[1])-97-3.5)*CQ,(int(q[2])-1-3.5)*CQ,.019),20);o.scale=(1.12,)*3;ch(o)
