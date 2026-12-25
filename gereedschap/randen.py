"""Maakt de doorzichtige randen van de tekeningen kleiner: python3 gereedschap/randen.py
Bijna de helft van een tekening ging op aan de doorzichtigheid (ALPH) en niet aan de vogel zelf. Alleen dat deel wordt
vervangen. De kleuren (VP8) blijven byte voor byte gelijk. Draai dit na kleiner.py; nog een keer draaien verandert niets meer."""
import io, os, struct, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'trek-vogels', 'app', 'fotos')
KWALITEIT = 73  # 40 stappen; onder de 71 zijn het er te weinig en zie je trapjes in schaduw en weerspiegeling


def delen(b):
    assert b[:4] == b'RIFF' and b[8:12] == b'WEBP'
    i, uit = 12, []
    while i < len(b):
        n = struct.unpack('<I', b[i + 4 : i + 8])[0]
        uit.append((b[i : i + 4], b[i + 8 : i + 8 + n]))
        i += 8 + n + (n & 1)
    return uit


def bouw(d):
    s = b''.join(t + struct.pack('<I', len(x)) + x + b'\0' * (len(x) & 1) for t, x in d)
    return b'RIFF' + struct.pack('<I', len(s) + 4) + b'WEBP' + s


def een(naam):
    pad = os.path.join(MAP, naam)
    with open(pad, 'rb') as f:
        oud = f.read()
    d = delen(oud)
    if not any(t == b'ALPH' for t, _ in d):
        return len(oud), len(oud), 0
    a = Image.open(io.BytesIO(oud)).convert('RGBA')
    m = io.BytesIO()
    a.save(m, 'WEBP', method=6, quality=10, alpha_quality=KWALITEIT)
    alph = next(x for t, x in delen(m.getvalue()) if t == b'ALPH')
    nieuw = bouw([(t, alph if t == b'ALPH' else x) for t, x in d])
    if len(nieuw) > len(oud) * 0.93:
        return len(oud), len(oud), 0
    n = Image.open(io.BytesIO(nieuw)).convert('RGBA')
    fout = np.abs(np.asarray(n, int)[..., 3] - np.asarray(a, int)[..., 3])
    if n.size != a.size or fout.max() > 24:
        return len(oud), len(oud), int(fout.max())
    with open(pad, 'wb') as f:
        f.write(nieuw)
    return len(oud), len(nieuw), int(fout.max())


if __name__ == '__main__':
    with ProcessPoolExecutor(4) as e:
        r = list(e.map(een, sorted(n for n in os.listdir(MAP) if n.endswith('.webp')), chunksize=8))
    print(f'{sum(x[0] for x in r) / 1e6:.1f} MB -> {sum(x[1] for x in r) / 1e6:.1f} MB,', sum(x[1] < x[0] for x in r), 'veranderd, grootste verschil in doorzichtigheid', max(x[2] for x in r), 'van 255')
