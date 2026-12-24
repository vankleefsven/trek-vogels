from PIL import Image


def m(naam, f):
    a = [Image.open(x).convert('RGB') for x in f]
    c = Image.new('RGB', (sum(i.width + 8 for i in a), max(i.height for i in a)), '#f0f')
    x = 0
    for i in a:
        c.paste(i, (x, 0))
        x += i.width + 8
    c.save(naam)


T = ('leren', 'spotten', 'lijst')
m('zr-402.png', [f'r-402-dark-leeg-{t}.png' for t in T] + [f'r-402-light-bezig-{t}.png' for t in T])
m('zr-klein.png', [f'r-375-dark-leeg-{t}.png' for t in T] + [f'r-320-light-{s}-{t}.png' for s in ('leeg', 'bezig') for t in T])
