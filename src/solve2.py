import numpy as np, json, sys, time
eq=np.fromfile('eq.bin',dtype=np.float64).reshape(169,169)
w=np.zeros(169)
for i in range(13):
  for j in range(13):
    w[i*13+j]=6 if i==j else (4 if i<j else 12)
W=w.sum()
def solve(N,a,S,iters):
  sb=N-2; bb=N-1
  posted=[a]*N; posted[sb]+=0.5; posted[bb]+=1.0
  dead=N*a+1.5
  Pa=np.full((N-1,169),0.5); Ca=np.full((N,N,169),0.5)
  def evals(Pa,Ca):
    EVP=np.zeros((N-1,169)); CF={}
    EVC={}; BRC={}
    for i in range(N-1):
      F={}; EQ={}
      for j in range(i+1,N):
        wc=w*Ca[j,i]; s=wc.sum()
        F[j]=s/W; EQ[j]=(eq@wc)/s if s>1e-9 else np.full(169,.5)
      pf=1.0; ev=np.zeros(169)
      for j in range(i+1,N):
        D=dead-posted[i]-posted[j]
        ev+=pf*F[j]*(EQ[j]*(2*S+D)-S)
        pf*=(1-F[j])
      ev+=pf*(dead-posted[i])
      EVP[i]=ev; CF[i]=(F,pf)
      wp=w*Pa[i]; sp=wp.sum()
      eqc=(eq@wp)/sp if sp>1e-9 else np.full(169,.5)
      for j in range(i+1,N):
        D=dead-posted[i]-posted[j]
        EVC[(i,j)]=eqc*(2*S+D)-S
    return EVP,EVC,CF
  for t in range(iters):
    EVP,EVC,_=evals(Pa,Ca)
    for i in range(N-1):
      br=(EVP[i]>-posted[i]).astype(float); Pa[i]+=(br-Pa[i])/(t+2)
    for (i,j),e in EVC.items():
      br=(e>-posted[j]).astype(float); Ca[j,i]+=(br-Ca[j,i])/(t+2)
  EVP,EVC,CF=evals(Pa,Ca)
  out={'p':[],'pe':[],'pp':[],'cp':{},'c':{},'ce':{}}
  for i in range(N-1):
    out['p'].append([int(round(x*100)) for x in Pa[i]])
    out['pe'].append([int(round(x*1000)) for x in EVP[i]])
    out['pp'].append(round(float((w*Pa[i]).sum()/W*100),1))
  for (i,j),e in EVC.items():
    out['cp'][f"{i},{j}"]=round(float((w*Ca[j,i]).sum()/W*100),1)
    if j in (sb,bb):
      out['c'][f"{i},{j}"]=[int(round(x*100)) for x in Ca[j,i]]
      out['ce'][f"{i},{j}"]=[int(round(x*1000)) for x in e]
  return out
if __name__=="__main__":
  cfg={'hu':(2,0.0,range(3,26)),'six':(6,0.1,range(3,21)),'nine':(9,0.1,range(3,21))}
  which=sys.argv[1]; iters=int(sys.argv[2])
  N,a,rng=cfg[which]; res={'N':N,'a':a,'S':{}}
  t0=time.time()
  for S in rng:
    res['S'][str(S)]=solve(N,a,float(S),iters)
    print(which,S,res['S'][str(S)]['pp'],round(time.time()-t0),flush=True)
  json.dump(res,open(f'data_{which}.json','w'),separators=(',',':'))
