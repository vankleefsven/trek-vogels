"""Zoekt de vogel in elke foto. Gebruik: python3 vogel-vinden.py <map met fotos> <uit.json>.
Het model (YOLOX-L, Apache-2.0, bestand yolox_l.onnx uit de release 0.1.1rc0 van Megvii-BaseDetection op GitHub) hoort in model/ naast dit script en staat niet in git."""
import sys,json,glob,os,numpy as np,onnxruntime as ort
from PIL import Image,ImageOps
from concurrent.futures import ThreadPoolExecutor
S=os.path.dirname(os.path.abspath(__file__));o=ort.SessionOptions();o.intra_op_num_threads=4
s=ort.InferenceSession(S+'/model/yolox_l.onnx',o);N=640
g=[];st=[]
for k in(8,16,32):
    n=N//k;y,x=np.mgrid[0:n,0:n];g.append(np.stack([x,y],-1).reshape(-1,2));st.append(np.full((n*n,1),k))
g=np.concatenate(g);st=np.concatenate(st)
def vind(im):
    r=N/max(im.size);a=np.full((N,N,3),114,np.float32);t=np.asarray(im.resize((max(1,int(im.width*r)),max(1,int(im.height*r))),Image.BILINEAR),np.float32)[:,:,::-1];a[:t.shape[0],:t.shape[1]]=t
    p=s.run(None,{s.get_inputs()[0].name:a.transpose(2,0,1)[None]})[0][0]
    c=(p[:,:2]+g)*st;wh=np.exp(p[:,2:4])*st;sc=p[:,4]*p[:,5+14];i=np.argsort(-sc)[:300];uit=[]
    for j in i:
        if sc[j]<.25:break
        b=[*(c[j]-wh[j]/2)/r,*(c[j]+wh[j]/2)/r]
        def iou(q):
            w=max(0,min(b[2],q[2])-max(b[0],q[0]));h=max(0,min(b[3],q[3])-max(b[1],q[1]));I=w*h;return I/((b[2]-b[0])*(b[3]-b[1])+(q[2]-q[0])*(q[3]-q[1])-I)
        if all(iou(q)<.5 for q in uit):uit.append([max(0,b[0]),max(0,b[1]),min(im.width,b[2]),min(im.height,b[3]),float(sc[j])])
    return [[round(float(v),3) for v in b] for b in uit]
D=sys.argv[1];R={}
for f in sorted(glob.glob(D+'/*')):
    im=ImageOps.exif_transpose(Image.open(f)).convert('RGB');R[os.path.basename(f)]=dict(w=im.width,h=im.height,b=vind(im))
json.dump(R,open(sys.argv[2],'w'));print(len(R),'foto\'s; zonder vogel:',[k for k,v in R.items() if not v['b']]);print('meerdere:',sum(len(v['b'])>1 for v in R.values()))
