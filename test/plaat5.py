from PIL import Image;import glob
f=sorted(glob.glob('s-*.png'))
for d in range(0,len(f),12):
    g=f[d:d+12];c=Image.new('RGB',(6*400,2*674),'#888')
    for i,x in enumerate(g):c.paste(Image.open(x).convert('RGB'),(i%6*400,i//6*674))
    c.save(f'z{d//12}.png')
print([x[2:-4] for x in f])
