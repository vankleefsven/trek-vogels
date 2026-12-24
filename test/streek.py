from PIL import Image
for kl in ('light', 'dark'):
    c = Image.new('RGB', (6 * 408, 2 * 880), '#f0f')
    i = 0
    for s in 'nems':
        for k in range(3):
            c.paste(Image.open(f'g-{kl}-{s}{k}.png').convert('RGB'), (i % 6 * 408, i // 6 * 880))
            i += 1
    c.save(f'zg-{kl}.png')
