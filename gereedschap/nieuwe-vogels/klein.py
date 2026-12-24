import json,os,subprocess,concurrent.futures as cf
from PIL import Image,ImageDraw
g=json.load(open('gbif.json'));jobs=[];K={}
for s,x in g.items():
    seen=set();wie={}
    for k,src in (('m',x['man'][:8]+x['m']),('v',x['v']),('j',x['j'])):
        l=[]
        for c in src:
            if c['u'] in seen or 'inaturalist-open-data' not in c['u'] or wie.get(c['a'],0)>3:continue
            seen.add(c['u']);wie[c['a']]=wie.get(c['a'],0)+1;l.append(c)
        l=l[:28 if k=='m' else 14];K.setdefault(s,{})[k]=l
        for i,c in enumerate(l):jobs.append((c['u'],f'k/{s}-{k}{i}.jpg'))
json.dump(K,open('keus.json','w'))
def f(a):
    u,o=a
    if not os.path.exists(o):subprocess.run(['curl','-sS','-f','-m','20','-o',o,u.rsplit('/',1)[0]+'/small.'+u.rsplit('.',1)[1].split('?')[0]],capture_output=True)
with cf.ThreadPoolExecutor(12) as ex:list(ex.map(f,jobs))
W=150
S=list(g)
for n in range(0,10,2):
    im=Image.new('RGB',(W*14,2*(4*W+16)),'white');d=ImageDraw.Draw(im);y=0
    for s in S[n:n+2]:
        d.text((4,y+2),s+' (m m v j)',fill='red')
        for r,(k,o) in enumerate((('m',0),('m',14),('v',0),('j',0))):
            for i in range(14):
                p=f'k/{s}-{k}{i+o}.jpg'
                if os.path.exists(p):
                    try:t=Image.open(p).convert('RGB')
                    except Exception:continue
                    t.thumbnail((W-2,W-2));im.paste(t,(i*W,y+16+r*W));d.text((i*W+2,y+16+r*W),f'{k}{i+o}',fill='yellow',stroke_width=2,stroke_fill='black')
        y+=4*W+16
    im.save(f'vel{n//2}.jpg',quality=85)
print(len(jobs))
