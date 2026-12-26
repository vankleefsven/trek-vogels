"""Geeft de beelden en geluiden van een vogel een nieuw nummer als er iets aan is veranderd: python3 gereedschap/beeldversie.py
Een telefoon bewaart een bestand een jaar lang onder zijn adres. Krijgt een foto of tekening een andere inhoud onder dezelfde
naam, dan blijft de oude dus staan, tenzij het adres (?f=nummer) verandert. beeldversie.json onthoudt van elke vogel die ooit in
de app zat het laatste nummer, ook als hij er nu niet in zit. uitgeven.py draait dit vanzelf. Met --kijk verandert er niets."""
import hashlib, json, pathlib, re, sys

R = pathlib.Path(__file__).resolve().parent
A = R.parent / 'trek-vogels' / 'app'


def bij(kijk=False):
    lijst = json.loads((R / 'beeldversie.json').read_text())
    anders = []
    for soort, map_, begin in (('beeld', 'fotos', 2), ('geluid', 'geluid', 1)):
        per = {}
        for f in sorted((R.parent / 'media' / map_).iterdir()):
            if f.suffix in ('.webp', '.mp3'):
                per.setdefault(f.stem.split('-')[0], []).append(f)
        for id_, l in per.items():
            h = hashlib.sha256()
            for f in l:
                h.update(f.name.encode() + b'\0' + hashlib.sha256(f.read_bytes()).digest())
            sha, oud = h.hexdigest()[:16], lijst[soort].get(id_)
            if oud and oud[1] == sha:
                continue
            lijst[soort][id_] = [oud[0] + 1 if oud else begin, sha]
            anders.append(f'{soort} {id_} {lijst[soort][id_][0]}')
        tabel = {i: lijst[soort][i][0] for i in sorted(per) if lijst[soort][i][0] != begin}
        naam = {'beeld': 'BEELDV', 'geluid': 'GELUIDV'}[soort]
        s = (A / 'fotos.js').read_text()
        n, k = re.subn(rf'(\b{naam}=)\{{[^}}]*\}}', lambda m: m[1] + json.dumps(tabel, separators=(',', ':')), s)
        assert k == 1, naam
        if n != s:
            anders.append(naam)
            if not kijk:
                (A / 'fotos.js').write_text(n)
    if not kijk:
        rij = lambda d: '{\n' + ',\n'.join(f'  {json.dumps(i)}: {json.dumps(d[i])}' for i in sorted(d)) + '\n}'
        (R / 'beeldversie.json').write_text(f'{{"beeld": {rij(lijst["beeld"])},\n"geluid": {rij(lijst["geluid"])}}}\n')
    return anders


if __name__ == '__main__':
    kijk = '--kijk' in sys.argv
    a = bij(kijk)
    print('\n'.join(a) or 'niets veranderd')
    sys.exit(bool(a) and kijk)
