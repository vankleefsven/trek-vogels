# kandidaten: alleen CC0 en CC BY, door iNaturalist bevestigd (research grade staat in GBIF), Europa eerst
import time,json,subprocess,urllib.parse,os,re
from concurrent.futures import ThreadPoolExecutor
UA="BirdLearningApp/1.0 (generic client)"
def g(u):
    for i in range(6):
        try:
            d=json.loads(subprocess.run(['curl','-s','-m','40','-A',UA,u],capture_output=True).stdout)
            if isinstance(d,dict) and ('results' in d or 'matchType' in d):return d
        except Exception:pass
        time.sleep(2+4*i)
    return {}
N=json.load(open('namen.json'));M=dict(x.split('=') for x in open('sci.txt').read().strip().split(';'))
print('zonder latijn:',[n for n in N if n not in M],'nieuw:',len(N))
def slug(n):return re.sub('[^a-z0-9]+','-',n.lower()).strip('-')
def een(n):
    f='k/'+slug(n)+'.json'
    if os.path.exists(f):return n,json.load(open(f))
    r=zoek(n)
    if r[1]['k']:json.dump(r[1],open(f,'w'),ensure_ascii=False)
    return r
def zoek(n):
    s=M[n];m=g('https://api.gbif.org/v1/species/match?class=Aves&name='+urllib.parse.quote(s));k=m.get('acceptedUsageKey') or m.get('usageKey');nl=[]
    if k:nl=[v['vernacularName'] for v in g(f'https://api.gbif.org/v1/species/{k}/vernacularNames?limit=300').get('results',[]) if v.get('language')=='nld']
    uit=[]
    for reg in('&continent=EUROPE',''):
        if len(uit)>=10:break
        for sx in('',):
            for lic in('CC0_1_0','CC_BY_4_0'):
                d=g(f'https://api.gbif.org/v1/occurrence/search?taxonKey={k}&mediaType=StillImage&datasetKey=50c9509d-22c7-4a22-a47d-8c48425ef4a7&license={lic}&limit=60{reg}{sx}')
                for r in d.get('results',[]):
                    for x in r.get('media',[])[:1]:
                        l=x.get('license','')
                        if 'inaturalist-open-data' in x.get('identifier','') and ('publicdomain/zero' in l or '/by/4.0' in l) and all(x['identifier']!=q['u'] for q in uit):
                            uit.append(dict(u=x['identifier'],l='CC0' if 'zero' in l else 'CC BY 4.0',a=x.get('rightsHolder') or x.get('creator') or r.get('recordedBy') or '',p=r.get('occurrenceID') or r.get('references'),sx=r.get('sex'),st=r.get('lifeStage')))
    return n,dict(id=slug(n),s=s,gbif=m.get('canonicalName'),mt=m.get('matchType'),nl=nl,k=sorted(uit,key=lambda x:(x['st'] or '').lower() in('juvenile','immature','nestling','hatchling','chick') or (x['sx'] or '').lower()=='female')[:26])
if __name__=='__main__':
    os.makedirs('k',exist_ok=True)
    with ThreadPoolExecutor(4) as e:R=dict(e.map(een,N))
    json.dump(R,open('kand.json','w'),ensure_ascii=False)
    for n,r in R.items():
        if r['mt']!='EXACT' or len(r['k'])<5 or not any(n.lower() in v.lower() for v in r['nl']):print(n,'|',r['s'],r['mt'],r['gbif'],len(r['k']),sorted(set(r['nl']))[:4])
