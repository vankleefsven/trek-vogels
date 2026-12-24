from PIL import Image
for m in ('light','dark'):
    c=Image.new('RGB',(6*396,4*336),'#f0f')
    for i in range(21):c.paste(Image.open(f'h-{m}-{i}.png').convert('RGB'),(i%6*396,i//6*336))
    c.save(f'zh-{m}.png')
