"""Convierte las láminas de art_raw en www/img."""
import os,sys,json
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__)); A=R+'/art_raw/'; O=R+'/www/img/'
def key(im):
    a=np.asarray(im.convert('RGB')).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]
    m=g-np.maximum(r,b); al=np.clip(1-(m-30)/110,0,1); g2=np.where(m>12,np.maximum(r,b)+4,g)
    return Image.fromarray(np.dstack([r,g2,b,al*255]).clip(0,255).astype(np.uint8),'RGBA')
def cells(f,c,r,names,size):
    im=Image.open(A+f); w,h=im.width/c,im.height/r; out={}
    for j,n in enumerate(names):
        x,y=j%c,j//c; k=key(im.crop((round(x*w),round(y*h),round((x+1)*w),round((y+1)*h)))); bb=k.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox(); k=k.crop(bb); k.thumbnail((size,size),Image.LANCZOS); k.save(O+n+'.webp',quality=86,method=4); out[n]=k.size
    return out
def bg(n,s,q=80): Image.open(A+n+'.png').convert('RGB').resize(s,Image.LANCZOS).save(O+n+'.webp',quality=q,method=4)
def icon():
    im=Image.open(A+'icon.png').convert('RGB'); P=R+'/android/res/'
    for d in ('mipmap-xxxhdpi','drawable-nodpi'): os.makedirs(P+d,exist_ok=True)
    im.resize((192,192),Image.LANCZOS).save(P+'mipmap-xxxhdpi/icon.png'); full=im.resize((432,432),Image.LANCZOS); full.paste(im.resize((336,336),Image.LANCZOS),(48,48)); full.save(P+'drawable-nodpi/icon_full.png')
with ThreadPoolExecutor(6) as ex:
    f=[ex.submit(cells,'enemies.png',3,2,['beetle','moth','jelly','spiny','toad','ghost'],260),ex.submit(cells,'props.png',4,2,['brazier0','brazier1','orb','crystal','column','lantern','fern','statue'],300),ex.submit(cells,'boss.png',1,1,['boss'],700)]
    g=[ex.submit(bg,f'bg{i}',(1440,960)) for i in range(1,5)]+[ex.submit(bg,'title',(1620,1080),84),ex.submit(icon)]
    for x in f: print(x.result())
    [x.result() for x in g]
