import json,glob,os,subprocess
from concurrent.futures import ThreadPoolExecutor
os.makedirs('med',exist_ok=True);T=[]
for f in glob.glob('k/*.json'):
    r=json.load(open(f))
    for i,x in enumerate(r['k'][:8]):
        p=f"med/{r['id']}~{i}.jpg"
        if not os.path.exists(p):T.append((x['u'].replace('/original.','/medium.'),p))
def h(t):subprocess.run(['curl','-s','-f','-m','40','--retry','2','-A','BirdLearningApp/1.0 (generic client)','-o',t[1],t[0]])
with ThreadPoolExecutor(6) as e:list(e.map(h,T))
print(len(T),len(os.listdir('med')))
