"""Nieuwe versie uitgeven: python3 gereedschap/uitgeven.py 4.2.0
Zet het versienummer in de plugin, maakt de zip en versie.json. Na een push naar main haalt de site hem zelf op."""
import hashlib, json, pathlib, re, sys, zipfile
R = pathlib.Path(__file__).resolve().parent.parent
v = sys.argv[1]
assert re.fullmatch(r'\d+\.\d+\.\d+', v), 'gebruik een nummer als 4.2.0'
P = R / 'trek-vogels'
for naam, regels in {
    'trek-vogels.php': [(r'(\* Version: )[\d.]+', 1), (r"(TREK_VERSIE = ')[\d.]+", 1)],
    'readme.txt': [(r'(Stable tag: )[\d.]+', 1)],
}.items():
    s = (P / naam).read_text()
    for patroon, _ in regels:
        s, n = re.subn(patroon, lambda m: m[1] + v, s, count=1)
        assert n == 1, patroon
    (P / naam).write_text(s)
for oud in R.glob('trek-vogels-*.zip'):
    oud.unlink()
f = R / f'trek-vogels-{v}.zip'
with zipfile.ZipFile(f, 'w', zipfile.ZIP_DEFLATED) as z:
    for x in sorted(P.rglob('*')):
        if x.is_file():
            z.write(x, x.relative_to(R).as_posix())
(R / 'versie.json').write_text(json.dumps({'versie': v, 'sha256': hashlib.sha256(f.read_bytes()).hexdigest()}) + '\n')
print(f.name)
