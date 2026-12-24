import json,subprocess,urllib.parse as u,time,re,os,concurrent.futures as cf
D='/tmp/claude-0/s/530244927096/scratchpad/nieuw/';os.chdir(D);UA='BirdLearningApp/1.0 (generic client)'
S=dict(ooievaar='Ciconia ciconia',monniksgier='Aegypius monachus',kuifkoekoek='Clamator glandarius',vorkstaart='Glareola pratincola',rotslijster='Monticola solitarius',visarend='Pandion haliaetus',kroonkraan='Balearica pavonina',slangenhals='Anhinga rufa',goliath='Ardea goliath',glansspreeuw='Lamprotornis caudatus')
def get(url,n=3):
    for i in range(n):
        r=subprocess.run(['curl','-sS','-m','25','-A',UA,url],capture_output=True,text=True).stdout
        try:return json.loads(r)
        except Exception:time.sleep(3)
    return {}
G='https://api.gbif.org/v1/';L='license=CC0_1_0&license=CC_BY_4_0'
def een(a):
    i,s=a;m=get(G+'species/match?name='+u.quote(s));k=m.get('acceptedUsageKey') or m['usageKey'];R=dict(key=k,naam=m.get('canonicalName'),iucn=get(G+f'species/{k}/iucnRedListCategory').get('code'))
    def foto(x,n=40):
        uit=[]
        for o in get(G+f'occurrence/search?taxonKey={k}&mediaType=StillImage&limit={n}&{L}&{x}').get('results',[]):
            for q in o['media'][:1]:
                l=q.get('license') or o.get('license') or ''
                if ('zero' in l or '/by/' in l) and 'inaturalist' in q.get('identifier',''):uit.append(dict(u=q['identifier'],a=q.get('rightsHolder') or q.get('creator') or '',l=l,p=q.get('references') or o.get('references') or '',m=o.get('month'),c=o.get('countryCode'),s=o.get('sex'),ls=o.get('lifeStage')))
        return uit
    inat='datasetKey=50c9509d-22c7-4a22-a47d-8c48425ef4a7'
    R['m']=foto(inat+'&lifeStage=Adult',60);R['v']=foto(inat+'&sex=Female',24);R['man']=foto(inat+'&sex=Male',24);R['j']=foto(inat+'&lifeStage=Juvenile',40)
    if len(R['m'])<16:R['m']+=foto(inat,60)
    g=[]
    for x in (L,'datasetKey=b7ec1bf8-819b-11e2-bad2-00145eb45e9a'):
        for o in get(G+f'occurrence/search?taxonKey={k}&mediaType=Sound&limit=40&{x}').get('results',[]):
            for q in o['media']:
                l=q.get('license') or o.get('license') or ''
                if q.get('type')=='Sound' and ('zero' in l or '/by/' in l or '/by-sa/' in l) and q.get('identifier','').startswith('http'):g.append(dict(u=q['identifier'],l=l,a=q.get('rightsHolder') or q.get('creator') or '',p=o.get('references') or f"https://www.gbif.org/occurrence/{o['key']}",b=o.get('behavior')))
    R['g']=g;J={}
    for q,c in dict(n='NL',e='ES',m='MA',s='SN').items():
        d=get(G+f'occurrence/search?taxonKey={k}&country={c}&year=2015,2025&limit=0&facet=month&facetLimit=12');f=d['facets'][0]['counts'] if isinstance(d,dict) and d.get('facets') else [];t=[0]*12
        for z in f:t[int(z['name'])-1]=z['count']
        J[q]=t
    R['jaar']=J;return i,R
with cf.ThreadPoolExecutor(6) as ex:R=dict(ex.map(een,S.items()))
json.dump(R,open('gbif.json','w'))
for i,r in R.items():print(i,r['key'],r['naam'],r['iucn'],{x:len(r[x]) for x in ('m','man','v','j','g')},{l:sum(c) for l,c in r['jaar'].items()})
