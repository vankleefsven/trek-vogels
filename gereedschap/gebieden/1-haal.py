"""Haalt per soort op: GBIF-nummer, Rode Lijst, foto's (iNaturalist, CC0 of CC BY), geluiden en meldingen per maand.
Gebruik: python3 1-haal.py <map met soorten.json> <werkmap>. Schrijft <werkmap>/gbif.json en kleine foto's in k/."""
import json,subprocess,urllib.parse as u,time,os,sys,concurrent.futures as cf
C=json.load(open(sys.argv[1]+'/soorten.json'));os.chdir(sys.argv[2]);os.makedirs('k',exist_ok=True)
UA='BirdLearningApp/1.0 (generic client)';G='https://api.gbif.org/v1/';L='license=CC0_1_0&license=CC_BY_4_0';INAT='datasetKey=50c9509d-22c7-4a22-a47d-8c48425ef4a7'
def get(url):
    for i in range(6):
        r=subprocess.run(['curl','-sS','-f','-m','30','-A',UA,url],capture_output=True,text=True).stdout
        try:return json.loads(r)
        except Exception:time.sleep(2+2*i)
    print('mislukt',url);return {}
def een(a):
    i,(s,r)=a;m=get(G+'species/match?name='+u.quote(s));k=m.get('acceptedUsageKey') or m['usageKey'];S=C['streken'][r]
    R=dict(key=k,naam=m.get('canonicalName'),streek=r,iucn=get(G+f'species/{k}/iucnRedListCategory').get('code'),foto=[],jaar={})
    gezien=set()
    for soort,x in (('m',S+'&lifeStage=Adult&limit=80'),('m',S+'&limit=100'),('m','lifeStage=Adult&limit=80'),('v','sex=Female&limit=60'),('w','sex=Male&limit=40'),('j','lifeStage=Juvenile&limit=80'),('j',S+'&lifeStage=Juvenile&limit=60')):
        wie={}
        for o in get(G+f'occurrence/search?taxonKey={k}&mediaType=StillImage&{L}&{INAT}&{x}').get('results',[]):
            for q in o['media'][:1]:
                l=q.get('license') or ''
                if 'inaturalist-open-data' in q.get('identifier','') and ('zero' in l or '/by/' in l) and q['identifier'] not in gezien and wie.get(q.get('rightsHolder'),0)<3:
                    wie[q.get('rightsHolder')]=wie.get(q.get('rightsHolder'),0)+1;gezien.add(q['identifier'])
                    R['foto'].append(dict(k=soort,u=q['identifier'],a=q.get('rightsHolder') or q.get('creator') or '',l=l,p=o.get('references') or '',m=o.get('month'),c=o.get('stateProvince') if o.get('countryCode')=='US' else o.get('countryCode'),s=o.get('sex'),ls=o.get('lifeStage')))
    g=[];zien=set()
    for x in (L,'datasetKey=b7ec1bf8-819b-11e2-bad2-00145eb45e9a'):
        for o in get(G+f'occurrence/search?taxonKey={k}&mediaType=Sound&limit=60&{x}').get('results',[]):
            for q in o['media']:
                l=q.get('license') or o.get('license') or '';w=q.get('identifier','')
                if q.get('type')=='Sound' and ('zero' in l or '/by/' in l or '/by-sa/' in l) and w.startswith('http') and w not in zien:
                    zien.add(w);g.append(dict(u=w,l=l,a=q.get('rightsHolder') or q.get('creator') or '',p=o.get('references') or f"https://www.gbif.org/occurrence/{o['key']}",b=o.get('behavior')))
    R['g']=g
    for q,c in C['streken'].items():
        d=get(G+f'occurrence/search?taxonKey={k}&{c}&year=2015,2025&limit=0&facet=month&facetLimit=12&occurrenceStatus=PRESENT');t=[0]*12
        for z in (d['facets'][0]['counts'] if d.get('facets') else []):t[int(z['name'])-1]=z['count']
        R['jaar'][q]=t
    return i,R
if __name__=='__main__':
    with cf.ThreadPoolExecutor(5) as ex:R=dict(ex.map(een,C['soorten'].items()))
    # alle vogelmeldingen per maand, om te rekenen met het aandeel in plaats van het aantal
    alle={}
    for q,c in C['streken'].items():
        d=get(G+f'occurrence/search?taxonKey=212&{c}&year=2015,2025&limit=0&facet=month&facetLimit=12&occurrenceStatus=PRESENT');t=[0]*12
        for z in d['facets'][0]['counts']:t[int(z['name'])-1]=z['count']
        alle[q]=t
    json.dump(dict(soorten=R,alle=alle),open('gbif.json','w'))
    def f(a):
        if not os.path.exists(a[1]):subprocess.run(['curl','-sS','-f','-m','20','-o',a[1],a[0].rsplit('/',1)[0]+'/small.'+a[0].rsplit('.',1)[1].split('?')[0]],capture_output=True)
    with cf.ThreadPoolExecutor(14) as ex:list(ex.map(f,[(c['u'],f'k/{s}-{i}.jpg') for s,r in R.items() for i,c in enumerate(r['foto'])]))
    for i,r in R.items():print(i,r['key'],r['naam'],r['iucn'],{x:sum(f['k']==x for f in r['foto']) for x in 'mvwj'},'geluid',len(r['g']),{l:sum(c) for l,c in r['jaar'].items()})
