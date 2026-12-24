from PIL import Image,ImageDraw
import sys
def maak(L,uit,k=5):
    c=Image.new('RGB',(k*400+10,-(-len(L)//k)*807+10),'#ddd6cb')
    for i,n in enumerate(L):c.paste(Image.open(n+'.png').convert('RGB'),(10+i%k*400,10+i//k*807))
    c.save(uit)
maak(['l-light-%d'%i for i in range(10)],'zl-light.png');maak(['l-dark-%d'%i for i in range(10)],'zl-dark.png')
