"""Telt per maand de meldingen van vogels die al in de app zitten en ook in dit gebied voorkomen.
Gebruik: python3 5-ook.py <map met soorten.json> <werkmap> <id>=<wetenschappelijke naam> … Schrijft <werkmap>/ook.json."""
import json, subprocess, sys, time, urllib.parse as u
streken = json.load(open(sys.argv[1] + '/soorten.json'))['streken']; G = 'https://api.gbif.org/v1/'; R = {}
def get(x):
    for _ in range(5):
        r = subprocess.run(['curl', '-sS', '-f', '-m', '20', '-A', 'BirdLearningApp/1.0 (generic client)', x], capture_output=True, text=True).stdout
        try: return json.loads(r)
        except ValueError: time.sleep(2)
    sys.exit('geen antwoord van ' + x)
for a in sys.argv[3:]:
    i, naam = a.split('='); k = get(G + 'species/match?' + u.urlencode({'name': naam, 'class': 'Aves'})); k = k.get('acceptedUsageKey') or k['usageKey']
    for l, s in streken.items():
        d = get(f'{G}occurrence/search?taxonKey={k}&{s}&year=2015,2025&limit=0&facet=month&facetLimit=12&occurrenceStatus=PRESENT'); c = [0] * 12
        for x in (d['facets'][0]['counts'] if d['facets'] else []): c[int(x['name']) - 1] = x['count']
        R.setdefault(i, {})[l] = c; print(i, l, sum(c))
json.dump(R, open(sys.argv[2] + '/ook.json', 'w'))
