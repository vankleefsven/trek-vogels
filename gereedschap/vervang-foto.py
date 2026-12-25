"""Vervangt een foto in de app door een betere. Gebruik in een map met foto's: python3 vervang-foto.py <kaders.json> <regels.json>
regels: [{"id":"kea","k":"m","bestand":"98","a":"maker","l":"CC BY 4.0","p":"link"}], de foto staat in vol/<id>-<bestand>.jpg."""
import json, os, re, sys
kaders, regels = sys.argv[1:3]; HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HIER, '../trek-vogels/app')
if kaders != 'vogelkaders.json': os.replace(kaders, 'vogelkaders.json')
sys.argv = ['x', APP]; sys.path.insert(0, HIER)
import uitsnijden as snij
F = open(APP + '/fotos.js').read(); i = F.index('const FOTOS=') + 12; foto, e = json.JSONDecoder().raw_decode(F[i:])
vv = HIER + '/vogelvak.json'; vak = json.load(open(vv))
for r in json.load(open(regels)):
    id, k, w, h, x, b, v = snij.maak((r['id'], r['k'], r['bestand']))
    oud = foto[id].get(k, {}).get('f', 2); foto[id][k] = dict(a=r['a'], l=r['l'], p=r['p'], w=w, h=h, x=x, y=50, f=oud + 1); vak[f'{id}-{k}'] = b; print(id, k, w, h, 'verlengd', v)
open(APP + '/fotos.js', 'w').write(F[:i] + json.dumps(foto, ensure_ascii=False, separators=(',', ':')) + F[i + e:]); json.dump(vak, open(vv, 'w'))
