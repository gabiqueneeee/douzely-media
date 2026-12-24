"""finds start places and leaving times for the win's baskets so that no two ever overlap (footprints in x, y)"""
import random, math
sm=lambda x:(lambda x:x*x*(3-2*x))(max(0,min(1,x)))
SZ=.7; W0,D0=5.35,4.0; T=(3,13,23,34,46,60,76,90,104); DOOR=(13.7,13.2); n,d=5,8.
def path(s,t0,f):
    b=f-t0-21; j=min(n,max(0,b/d)); m=int(min(n-1,j)); w=j-m if j<n else 1; mv=(m+sm(w*1.15))/n if j<n else 1; v=1-mv; cx,cy=DOOR[0]-.6,6.4
    return v*v*s[0]+2*v*mv*cx+mv*mv*DOOR[0], v*v*s[1]+2*v*mv*cy+mv*mv*DOOR[1], SZ-.27*sm((mv-.5)/.4), mv
def cost(S):
    c=0
    for f in range(0,120,2):
        P=[path(s,t,f) for s,t in zip(S,T)]
        for i in range(len(P)):
            if P[i][3]>.8: continue
            for k in range(i):
                if P[k][3]>.8: continue
                z=(P[i][2]+P[k][2])/2; dx=W0*z-abs(P[i][0]-P[k][0]); dy=D0*z-abs(P[i][1]-P[k][1])
                if dx>0 and dy>0: c+=min(dx,dy)
    for x,y in S:   # stay on the pavement, off the post box, the bench and the flowers
        c+=9*(max(0,-5.6-x)+max(0,x-12.6)+max(0,.3-y)+max(0,y-7.6))
    return c
r=random.Random(2); best=None
for tr in range(14):
    S=[(r.uniform(-5.6,12.6),r.uniform(.3,7.6)) for _ in T]; c=cost(S); t=1.
    for it in range(5000):
        i=r.randrange(9); N=S[:]; N[i]=(S[i][0]+r.gauss(0,1.6*t+.1),S[i][1]+r.gauss(0,1.2*t+.1))
        if r.random()<.15: k=r.randrange(9); N=S[:]; N[i],N[k]=N[k],N[i]
        q=cost(N)
        if q<c or r.random()<math.exp((c-q)/(2*t+.01)): S,c=N,q
        t*=.9991
        if c==0: break
    if best is None or c<best[0]: best=(c,S); print(round(c,2),[(round(a,2),round(b,2)) for a,b in S],flush=True)
    if c==0: break
