"""Maakt de vogelpakketten: python3 gereedschap/pakketten.py
Elk hoofdstuk (HOOFD in uitleg.js) is een zip met alle tekeningen en geluiden van zijn vogels, in pakketten/. De naam eindigt op het
begin van zijn controlecode, dus een veranderd pakket is altijd een nieuw bestand. Soorten zonder hoofdstuk komen in 'extra'.
app/pakketten.txt is voor de plugin (naam: controlecode en grootte), app/pakken.js voor de app (naam: soorten).
Met --site <map>: pak alles uit zoals de plugin dat op de site doet, voor de tests."""
import hashlib, io, json, pathlib, re, subprocess, sys, zipfile

R = pathlib.Path(__file__).resolve().parent.parent
A, M, P = R / 'trek-vogels' / 'app', R / 'media', R / 'pakketten'
BESTAND = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*\.(?:webp|avif|mp3)')


def indeling():
    """{hoofdstuk: [soorten]}, rechtstreeks uit de app gelezen."""
    js = "const fs=require('fs');const v=require('./vogels.js');console.log(JSON.stringify([(0,eval)(fs.readFileSync('uitleg.js','utf8').split('\\n').slice(1).join('\\n').replace(/^const HOOFD/m,'var HOOFD')+';HOOFD'),v.map(x=>x.id)]))"
    hoofd, ids = json.loads(subprocess.run(['node', '-e', js], cwd=A, capture_output=True, text=True, check=True).stdout)
    uit = {k: i for l in hoofd.values() for k, _, i in l}
    zit = [i for l in uit.values() for i in l]
    assert len(zit) == len(set(zit)), 'een soort zit in twee hoofdstukken'
    if los := [i for i in ids if i not in zit]:
        uit['extra'] = los
    return uit


def maak():
    per = {}
    for map_ in ('fotos', 'geluid'):
        for f in sorted((M / map_).iterdir()):
            assert BESTAND.fullmatch(f.name), f'vreemde naam: {f.name}'
            per.setdefault(re.split(r'[-.]', f.name)[0], []).append(f)
    P.mkdir(exist_ok=True)
    lijst, soorten = {}, {}
    for naam, ids in indeling().items():
        b = io.BytesIO()
        with zipfile.ZipFile(b, 'w', zipfile.ZIP_STORED) as z:  # beeld en geluid zijn al gecomprimeerd; vaste datum, dus zelfde inhoud is zelfde zip
            for f in sorted((f for i in ids for f in per.pop(i)), key=lambda f: f.name):
                z.writestr(zipfile.ZipInfo(f.name, (2020, 1, 1, 0, 0, 0)), f.read_bytes())
        sha = hashlib.sha256(b.getvalue()).hexdigest()
        vol = f'{naam}-{sha[:8]}'
        lijst[vol], soorten[vol] = [sha, len(b.getvalue())], ' '.join(ids)
        if not (P / f'{vol}.zip').exists():
            (P / f'{vol}.zip').write_bytes(b.getvalue())
    assert not per, f'beelden zonder vogel: {list(per)}'
    # wat de vorige uitgave nog gebruikt blijft staan: een site kan daar net mee bezig zijn
    vorig = subprocess.run(['git', 'show', 'HEAD:trek-vogels/app/pakketten.txt'], cwd=R, capture_output=True, text=True).stdout
    for f in P.glob('*.zip'):
        if f.stem not in lijst and f.stem not in json.loads(vorig or '{}'):
            f.unlink()
    rij = lambda d: '{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in d.items()) + '\n}'
    (A / 'pakketten.txt').write_text(rij(lijst) + '\n')
    (A / 'pakken.js').write_text('// Welke soort zit in welk vogelpakket. Gemaakt met gereedschap/pakketten.py, niet met de hand aanpassen.\nconst PAKKEN = ' + rij(soorten) + ';\n')
    return lijst


def op_site(doel):
    for vol in json.loads((A / 'pakketten.txt').read_text()):
        if not (d := pathlib.Path(doel) / 'trek-media' / vol).exists():
            zipfile.ZipFile(P / f'{vol}.zip').extractall(d)


if __name__ == '__main__':
    if sys.argv[1:2] == ['--site']:
        op_site(sys.argv[2])
    else:
        l = maak()
        print(len(l), 'pakketten', round(sum(x[1] for x in l.values()) / 1e6, 1), 'MB')
