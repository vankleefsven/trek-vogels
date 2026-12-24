# Rekent het contrast van de kleuren per streek na (WCAG: 4,5 voor tekst).
import re
s=open('../trek-vogels/app/app.css').read()
L=lambda h:sum(w*(x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4) for w,x in zip((.2126,.7152,.0722),[int(h[i:i+2],16)/255 for i in (1,3,5)]))
C=lambda a,b:(max(L(a),L(b))+.05)/(min(L(a),L(b))+.05)
g=lambda n:re.findall('--'+n+r':light-dark\((#\w{6}),(#\w{6})\)',s)
ink,stil=g('ink')[-1],g('stil')[-1];slecht=0
for (g1,g2),li,a,b,c in zip(re.findall(r'--g1:(#\w{6});--g2:(#\w{6});--licht',s),g('licht'),g('a'),g('b'),g('c')):
    r={'wit/knop':min(C('#ffffff',g1),C('#ffffff',g2))}
    for m in (0,1):
        for n,t in (('ink',ink[m]),('stil',stil[m]),('licht',li[m])):r[n+'ld'[m]]=min(C(t,x[m]) for x in (a,b,c))
    slecht+=sum(x<4.5 for x in r.values());print({k:round(x,1) for k,x in r.items()})
print('te laag:',slecht)
