import json,subprocess,urllib.parse as u,time,concurrent.futures as cf
K=dict(ooievaar=2481912,monniksgier=5229165,kuifkoekoek=2496464,vorkstaart=2480757,rotslijster=2490955,visarend=2480726,kroonkraan=5228232,slangenhals=2482080,goliath=2480927,nimmerzat=2481936);W=dict(n='NL',e='ES',m='MA',s='SN')
def f(a):
    id,l=a;q=u.urlencode(dict(taxonKey=K[id],country=W[l],year='2015,2025',limit=0,facet='month',facetLimit=12,occurrenceStatus='PRESENT'))
    for _ in range(6):
        r=subprocess.run(['curl','-sS','-f','-m','20','-A','BirdLearningApp/1.0 (generic client)','https://api.gbif.org/v1/occurrence/search?'+q],capture_output=True,text=True).stdout
        try:
            d=json.loads(r);c=[0]*12
            if d['count'] and not d['facets']:raise ValueError
            for x in (d['facets'][0]['counts'] if d['facets'] else []):c[int(x['name'])-1]=x['count']
            return id,l,c
        except Exception:time.sleep(3)
    return id,l,None
R={}
with cf.ThreadPoolExecutor(3) as ex:
    for i,l,c in ex.map(f,[(i,l) for i in K for l in W]):R.setdefault(i,{})[l]=c
json.dump(R,open('jaar.json','w'))
for i,v in R.items():print(i,{l:c if c and sum(c)>=100 else c and sum(c) for l,c in v.items()})
