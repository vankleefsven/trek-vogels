from PIL import Image
for w,h in((375,667),(390,844),(402,874)):
    c=Image.new('RGB',(5*(w+8),2*(h+8)),'#f0f')
    for i in range(10):
        try:c.paste(Image.open(f'v-{w}-{i}.png').convert('RGB'),(i%5*(w+8),i//5*(h+8)))
        except FileNotFoundError:pass
    c.save(f'zv-{w}.png')
