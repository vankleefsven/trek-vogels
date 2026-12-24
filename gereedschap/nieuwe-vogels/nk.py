from PIL import Image
S='/tmp/claude-0/s/530244927096/scratchpad/';I='ooievaar monniksgier kuifkoekoek vorkstaart rotslijster visarend kroonkraan slangenhals goliath nimmerzat'.split()
c=Image.new('RGB',(12*300,2*655),'#f0f')
L=[f'nk-{i}{k}' for i in I for k in ('','2')]+['nk-light-e','nk-light-s','nk-dark-e','nk-dark-s']
for n,l in enumerate(L):c.paste(Image.open(S+l+'.png').convert('RGB').resize((296,644)),(n%12*300,n//12*655))
c.save(S+'nk.png')
