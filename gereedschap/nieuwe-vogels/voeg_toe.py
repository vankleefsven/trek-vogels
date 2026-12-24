"""Zet de tien nieuwe soorten in de app. Draai vanuit de werkmap met vol/, gr.json, g/, kies.txt en vogelkaders.json.
Mag vaker: wat er al staat wordt vervangen."""
import json, os, re, subprocess, sys
R = '/home/user/trek-vogels/'; A = R + 'trek-vogels/app/'; O = '/home/user/trek/bron/'
K = json.load(open('keus.json')); M = json.load(open('meer.json')); G = json.load(open('gbif.json'))
KIES = [r.split() for r in open('kies.txt') if r.strip()]; NIEUW = [r[0] for r in KIES]
def lic(l): return 'CC0' if 'zero' in l else 'CC BY ' + re.search(r'/([\d.]+)/', l).group(1)
def bron(s, r): return (K[s][r[0]] if r[0] != 'x' else M[f'{s}-{r[1]}'])[int(r[1:] if r[0] != 'x' else r[2:])]
d = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
def lees(naam, F):
    i = F.index(naam + '=') + len(naam) + 1; v, e = json.JSONDecoder().raw_decode(F[i:]); return v, i, i + e
F = open(A + 'fotos.js').read()
def zet(naam, fn):
    global F
    v, i, e = lees(naam, F); v = fn(v) or v; F = F[:i] + d(v) + F[e:]
def fotos(v):
    for s, *p in KIES:
        v[s] = {}
        for q in p:
            k, c = q.split(':'); x = bron(s, c); v[s][k] = dict(a=x['a'] or 'Onbekend', l=lic(x['l']), p=x['p'], w=1, h=1, x=50, y=50)
zet('const FOTOS', fotos)
# geluid
GEL = {'ooievaar': 7, 'kuifkoekoek': 2, 'rotslijster': 4, 'visarend': 1}; gr = {(r['s'], r['i']): r for r in json.load(open('gr.json'))}
for s, i in GEL.items():
    flt = 'highpass=f=600,highpass=f=500' if s != 'ooievaar' else 'highpass=f=350'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '22050', '-ac', '1', '-ss', str(gr[s, i]['t']), '-t', '10', '-i', f'g/{s}-{i}.pcm', '-af', flt + ',loudnorm=I=-18:TP=-2,afade=t=in:d=0.15,areverse,afade=t=in:d=0.6,areverse', '-ar', '32000', '-b:a', '56k', '-map_metadata', '-1', f'{A}geluid/{s}.mp3'], check=True)
zet('GELUID', lambda v: v.update({s: dict(a=gr[s, i]['a'], l=lic(gr[s, i]['l']), p=gr[s, i]['p']) for s, i in GEL.items()}))
zet('RODELIJST', lambda v: v.update({s: G[s]['iucn'] for s in NIEUW}))
# maanden, zelfde berekening als extra() in fotos-maken.py
J = json.load(open(O + 'jaar.json')); ALLE = J.pop('alle'); J.update({s: v for s, v in json.load(open('jaar.json')).items() if s in NIEUW})
Y = {}
for i, v in J.items():
    for l in 'nems':
        c = v.get(l) or [0] * 12
        if sum(c) < 100: continue
        r = [c[m] / max(1, ALLE[l][m]) for m in range(12)]; Y.setdefault(i, {})[l] = [round(100 * x / max(r)) for x in r]
NU = {l: [[i for n, i in sorted(((v.get(l) or [0] * 12)[m], i) for i, v in J.items())[::-1] if n >= 5][:12] for m in range(12)] for l in 'nems'}
zet('JAAR', lambda v: Y); zet('NU', lambda v: NU)
MT = {'ooievaar': ['155-215', '2,3-4,5 kg'], 'monniksgier': ['250-310', '6,3-12,5 kg'], 'kuifkoekoek': ['', '125 g'], 'vorkstaart': ['60-70', ''], 'visarend': ['127-180', '0,9-2,1 kg'], 'kroonkraan': ['180-200', '3-4 kg'], 'goliath': ['185-230', '4-5 kg'], 'nimmerzat': ['150-165', '1,9-2,3 kg']}
zet('MAAT', lambda v: v.update(MT))
W = {s: {t: open(f'{s}-{t}.txt').readline().strip() for t in ('en', 'nl')} for s in NIEUW}
zet('WIKI', lambda v: v.update(W))
open(A + 'fotos.js', 'w').write(F)
# teksten
T = json.loads(subprocess.run(['node', '-e', "console.log(JSON.stringify(require('./tekst.js')))"], capture_output=True, text=True).stdout)
V = open(A + 'vogels.js').read()
for s in NIEUW: V = re.sub(r"\{id:'%s',.*?\},?\n(?=\{id:|\];)" % s, '', V, flags=re.S)
i = V.index("{id:'heremiet'"); V = V[:i] + T['e'].lstrip('\n') + V[i:]
i = V.index('\n];'); V = V[:i].rstrip(',') + ',\n' + T['s'].strip().rstrip(',') + V[i:]
open(A + 'vogels.js', 'w').write(V)
# uitsnijden, met behoud van de oude kaders
vv = R + 'gereedschap/vogelvak.json'; oud = json.load(open(vv))
print(subprocess.run([sys.executable, R + 'gereedschap/uitsnijden.py', A.rstrip('/'), 'snede.jpg'], capture_output=True, text=True))
n = json.load(open(vv)); json.dump({**oud, **n}, open(vv, 'w')); print(len(oud), len(n))
print(subprocess.run(['node', '-e', "const V=require('%svogels.js');console.log(V.length,V.map(v=>v.r).join(''))" % A], capture_output=True, text=True))
