# Acrescenta stacks grandes (25 a 150 bb) aos data_*.json já calculados, para o Laboratório.
# Uso (dentro de data/): python3 ../src/solve_extra.py 5000
import sys,json,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import solve2
iters=int(sys.argv[1]) if len(sys.argv)>1 else 5000
EXTRA=[25,30,35,40,50,60,70,80,90,100,110,120,130,140,150]
cfg={'hu':(2,0.0),'six':(6,0.1),'nine':(9,0.1)}
for which,(N,a) in cfg.items():
  p=f'data_{which}.json';res=json.load(open(p))
  for S in EXTRA:
    if str(S) in res['S']: continue
    res['S'][str(S)]=solve2.solve(N,a,float(S),iters)
    print(which,S,res['S'][str(S)]['pp'],flush=True)
  json.dump(res,open(p,'w'),separators=(',',':'))
