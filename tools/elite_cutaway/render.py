"""December Elite illustrated cutaways. Draws every element in code."""
import wave
import argparse
import concurrent.futures
import json
import math
import os
import subprocess
import sys
from functools import lru_cache
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[2]
BATCH=ROOT/'out/batch-18dec/elite'
sys.path.insert(0,str(ROOT/'tools'))
from diorama_make import align_lines
from elite_cutaway.dec18 import EPISODES

W,H,FPS=720,1280,24
BG='#15416a'
INK='#213f5b'
CREAM='#fff3d4'
PALE='#cfe8ef'
BLUE='#81c8df'
AMBER='#ffcd80'
RED='#c76b63'
FONT=Path(os.environ['WINDIR'])/'Fonts'

@lru_cache(maxsize=140)
def font(size,kind):
    return ImageFont.truetype(str(FONT/kind),size)

def tx(d,text,x,y,size=34,color=INK,kind='ariblk.ttf',anchor='mm',width=610):
    while size>12 and d.textlength(text,font=font(size,kind))>width:
        size-=1
    d.text((x,y),text,font=font(size,kind),fill=color,anchor=anchor)

def ease(x):
    x=max(0,min(1,x))
    return x*x*(3-2*x)

def mix(a,b,p):
    return a+(b-a)*p

def box(d,b,fill=CREAM,r=18,outline=INK,width=3):
    d.rounded_rectangle(b,radius=r,fill=fill,outline=outline,width=width)

def arrow(d,x,y,a,b,col=INK,width=5):
    d.line((x,y,a,b),fill=col,width=width)
    theta=math.atan2(b-y,a-x)
    d.polygon([(a,b),(a-17*math.cos(theta-.45),b-17*math.sin(theta-.45)),
                    (a-17*math.cos(theta+.45),b-17*math.sin(theta+.45))],fill=col)

def rule(d,pts,p,col=INK,width=4):
    lengths=[math.dist(a,b) for a,b in zip(pts,pts[1:])]
    left=sum(lengths)*ease(p)
    for a,b,length in zip(pts,pts[1:],lengths):
        u=min(1,left/length)
        x,y=mix(a[0],b[0],u),mix(a[1],b[1],u)
        d.line((*a,x,y),fill=col,width=width)
        if u<1:
            return x,y
        left-=length
    return pts[-1]

def base(d,org,head,t,progress):
    d.rectangle((42,125,677,1020),outline='#2d6590',width=2)
    tx(d,'ELITES ENDGAME',54,75,23,CREAM,'consolab.ttf','lm')
    tx(d,'ILLUSTRATED CUTAWAY',666,75,17,BLUE,'consolab.ttf','rm')
    d.line((54,113,666,113),fill=BLUE,width=2)
    tx(d,head,54,220,59,CREAM,'ariblk.ttf','lm',612)
    d.line((54,1111,666,1111),fill='#5192ae',width=2)
    d.line((54,1111,54+round(612*progress),1111),fill=AMBER,width=3)
    tx(d,'SOURCE / '+org,54,1144,18,CREAM,'consolab.ttf','lm')

def oval(d,x,y,rx,ry,c,edge=None,w=2):
    d.ellipse((x-rx,y-ry,x+rx,y+ry),fill=c,outline=edge,width=w)

def card(d,x,y,w,h,title,summary=None,p=1):
    yy=round(y+57*(1-ease(p)))
    box(d,(x+7,yy+12,x+w+7,yy+h+12),'#527a91',17,None)
    box(d,(x,yy,x+w,yy+h),CREAM,17,INK)
    tx(d,title,x+w/2,yy+(h*.40 if summary else h*.50),40,INK,width=w-31)
    if summary:
        d.line((x+20,yy+h*.60,x+w-20,yy+h*.60),fill='#8ba5ad',width=2)
        tx(d,summary,x+w/2,yy+h*.79,23,INK,'consolab.ttf',width=w-36)

def egg_object(d,x,y,s,cut=False):
    rx,ry=61*s,91*s
    oval(d,x,y,rx,ry,CREAM,INK,4)
    if cut:
        oval(d,x,y+25*s,31*s,31*s,AMBER,'#a87858')
        d.chord((x-rx+7,y-ry+7,x+rx-7,y+ry-7),222,318,fill=PALE,outline=INK,width=3)

def egg(d,i,t,p,tag):
    box(d,(79,417,641,934),'#dbede5',40,INK)
    box(d,(84,555,636,929),'#72b1cf',33,None)
    d.rectangle((84,555,636,620),fill='#72b1cf')
    if i==0:
        egg_object(d,219,mix(497,821,ease(p*2.4)),.93)
        egg_object(d,500,603+4*math.sin(t*4.4),.93)
        d.line((86,555,635,555),fill=PALE,width=4)
    elif i<=2:
        z=ease(p*2.5)
        x=mix(515,360,z)
        y=mix(603,721,z)
        s=mix(1.04,1.83,z)
        egg_object(d,x,y,s,True)
        mark=(x+11,y-91*s+24)
        if p>.16:
            bx,by=rule(d,[mark,(460,493),(573,493)],p*2,INK,4)
            oval(d,*mark,5,5,INK)
            tx(d,'AIR CELL',570,466,23,INK,'consolab.ttf','rm')
    else:
        egg_object(d,268,683,1.51,True)
        card(d,386,608,209,162,'FLOATS?','YES',p*2)
        card(d,386,795,209,104,'SAFE?','CAN’T TELL',p*2)
    tx(d,tag,360,984,25,CREAM,'consolab.ttf',width=590)

def barcode(d,i,t,p,tag):
    face=i<=1
    flip=ease(p*2) if i==2 else 1
    width=round(525*(.20+.8*abs(math.cos(math.pi*flip)))) if i==2 else 525
    x=360-width//2
    y=round(453+36*(1-ease(p*2)))
    box(d,(x+9,y+12,x+width+9,y+360),'#7195a5',11,None)
    box(d,(x,y,x+width,y+345),CREAM,11,INK)
    if face:
        bars=[3,6,2,5,4,2,7,4,6,2,5,7,6,3,5,2,6,7,4,4,6,2,8,3,3,5,6,4,3,6,5,2,4,7]
        pos=x+62
        for bar in bars:
            d.rectangle((pos,y+39,pos+bar,y+230),fill=INK)
            pos+=bar+5
        tx(d,'5 0 1   • • • •   • • • • • •',360,y+271,23,INK,'consolab.ttf')
        if i==0:
            lx=x+52+397*ease(p*1.55)
            d.line((lx,y+23,lx,y+248),fill=RED,width=4)
        else:
            box(d,(x+56,y+245,x+146,y+297),None,4,RED,4)
    elif i==2 and width>=215:
        tx(d,'FACTORY',360,y+126,65,INK,width=width-22)
        tx(d,'ANYWHERE',360,y+226,48,RED,width=width-22)
    elif i>=3:
        tx(d,'COUNTRY OF ORIGIN',360,y+71,28,INK,'consolab.ttf')
        d.line((x+25,y+106,x+width-25,y+106),fill='#b3a997',width=2)
        tx(d,'MADE IN VIETNAM',360,y+192,57,INK,'ariblk.ttf',width=465)
        tx(d,'ILLUSTRATIVE EXAMPLE',360,y+284,21,RED,'consolab.ttf')
    tx(d,tag,360,930,26,CREAM,'consolab.ttf')

def battery(d,x,y,s=1,fill=CREAM):
    box(d,(x-93*s,y-55*s,x+93*s,y+55*s),fill,13,INK,4)
    d.rectangle((x-44*s,y-17*s,x+37*s,y+17*s),outline=INK,width=3)
    d.rectangle((x+37*s,y-7*s,x+47*s,y+7*s),fill=INK)
    d.rectangle((x-37*s,y-10*s,x+14*s,y+10*s),fill=AMBER)

def luggage(d,i,t,p,tag):
    path=ease(p*1.65)
    box(d,(100,383,620,922),'#c3e2eb',27,INK)
    d.rectangle((122,557,596,896),fill='#89c2d6')
    for j in range(3):
        box(d,(155+146*j,416,266+146*j,524),'#7db9d2',15,INK)
    x=round(199+49*path) if i==0 else 186
    y=630
    d.arc((x+48,y-55,x+164,y+24),180,360,fill=INK,width=13)
    box(d,(x,y,x+210,y+256),'#446986',25,INK)
    for j in range(4):
        a=x+39+j*44
        d.line((a,y+29,a,y+232),fill='#90bdd3',width=3)
    if i==0:
        card(d,x+136,y+6,123,95,'TAG',p=path)
    elif i<=2:
        q=ease(p*1.62) if i==2 else 0
        battery(d,mix(x+104,511,q),mix(748,550,q)-91*math.sin(math.pi*q),.83)
        if q>.15:
            arrow(d,350,702,469,591,CREAM)
    else:
        battery(d,479,604,.94)
        card(d,420,714,159,89,'CABIN',p=path)
    tx(d,tag,360,982,25,CREAM,'consolab.ttf',width=586)

def plug(d,x,y,color):
    box(d,(x,y,x+190,y+73),color,18,INK)
    box(d,(x+164,y+16,x+247,y+57),CREAM,16,INK)
    box(d,(x+175,y+22,x+233,y+51),INK,12,None)

def cables(d,i,t,p,tag):
    box(d,(62,394,658,917),'#c6e4ee',21,INK)
    for j,col in enumerate((BLUE,AMBER)):
        y=493+j*195
        x=round(mix(67,104,ease(p*2)))
        plug(d,x,y,col)
        d.line((355,y+36,598,y+36),fill='#6f9bb4',width=11)
        if i<=1:
            q=ease(p*(1.15 if j==0 else 2.1))
            d.line((355,y+36,355+round(241*q),y+36),fill=INK if j==0 else '#b47748',width=11)
            tx(d,'DATA TRANSFER',475,y+98,22,INK,'consolab.ttf')
        else:
            tx(d,['Gbps','W'][j] if i>=3 else ['SPEED','POWER'][j],477,y+35,43,INK)
            tx(d,['DATA SPEED','POWER RATING'][j],474,y+101,21,INK,'consolab.ttf')
    tx(d,tag,360,978,25,CREAM,'consolab.ttf')

def hearing(d,i,t,p,tag):
    box(d,(66,395,654,926),'#c5e1ec',25,INK)
    d.rectangle((87,782,631,889),fill='#427393')
    for j in range(10):
        x=96+j*57
        amp=(35+24*abs(math.sin(j*.6+t*7)))*(1-.65*ease(p*(1.24 if i<=1 else 0)))
        d.line((x,665-amp,x,665+amp),fill=RED,width=11)
    center=(331,638)
    oval(d,*center,82,118,CREAM,INK,5)
    oval(d,310,601,31,18,INK)
    box(d,(355,666,408,822),CREAM,20,INK)
    if i>=2:
        card(d,420,479,191,132,'NRR','CHECK LABEL',p*2)
    tx(d,tag,360,981,24,CREAM,'consolab.ttf',width=585)

def brake(d,i,t,p,tag):
    box(d,(64,407,656,924),'#c7e6ee',24,INK)
    if i==0:
        d.polygon([(282,466),(438,466),(618,845),(101,845)],fill='#5c7891')
        for j in range(6):
            u=(j*.19+t*.18)%1
            y=465+350*u*u
            d.line((360,y,360,y+4+26*u),fill=CREAM,width=round(2+7*u))
        oval(d,360,810,136,95,None,INK,14)
        card(d,252,745,216,85,'BRAKE',p=ease(p*2))
    elif i==1:
        card(d,111,477,497,137,'DRIVE LOG','HARD BRAKE EVENT',p*2)
        route=[(126,688),(232,663),(337,673),(389,803),(549,806),(613,784)]
        x,y=rule(d,route,p*1.63,INK,7)
        oval(d,x,y,11,11,RED)
    elif i==2:
        for j,(x,s) in enumerate(((86,'CAR'),(276,'REPORT'),(466,'INSURER'))):
            if p>.14*j:
                card(d,x,573,169,158,s,p=(p-.14*j)*2.7)
                if j:
                    arrow(d,x-21,646,x-4,646,INK,3)
    else:
        card(d,118,517,474,157,'5-YEAR BAN','GM / REPORTING AGENCIES',p*2)
        card(d,118,710,474,141,'CHECK YOUR SETTINGS','WHAT DOES YOUR CAR SHARE?',p*2)
    tx(d,tag,360,982,24,CREAM,'consolab.ttf')

def receipt(d,i,t,p,tag):
    y=round(417+92*(1-ease(p*2.1)))
    box(d,(103,y+11,617,y+482),'#6094a9',10,None)
    box(d,(92,y,606,y+472),CREAM,10,INK)
    tx(d,'DINNER BILL',350,y+69,44)
    data=(('Meal','$50.00'),('Service charge','+$10.00'),('Subtotal','$60.00'),('Extra tip','_____'))
    for j,(name,value) in enumerate(data):
        yy=y+151+67*j
        if (j==3 and i==0) or (j==1 and i in (1,2,3) and p>.20):
            box(d,(112,yy-23,584,yy+27),AMBER,4,None)
        tx(d,name,126,yy,24,INK,'consolab.ttf','lm')
        tx(d,value,569,yy,29,INK,'consolab.ttf','rm')
        d.line((118,yy+30,580,yy+30),fill='#9eb1b1',width=2)
    tx(d,tag,360,985,24,CREAM,'consolab.ttf')

def screen(d,x,y,w,h):
    box(d,(x,y,x+w,y+h),INK,16)
    box(d,(x+14,y+14,x+w-14,y+h-18),'#79b4d1',8,None)
    d.line((x+15,y+57,x+w-15,y+57),fill=INK,width=2)
    for j in range(3):
        oval(d,x+29+j*16,y+37,4,4,CREAM)
    d.polygon([(x,y+h),(x+w,y+h),(x+w+45,y+h+47),(x-45,y+h+47)],fill='#9bb7ca',outline=INK,width=3)

def avast(d,i,t,p,tag):
    if i==0:
        screen(d,111,466,498,350)
        tx(d,'BLOCK TRACKING',360,609,41)
        box(d,(240,694,480,756),AMBER,12,INK)
        tx(d,'INSTALL' if p<.43 else 'INSTALLED',360,725,27)
        x=mix(551,412,ease(p*2.3))
        y=mix(791,731,ease(p*2.3))
        d.polygon([(x,y),(x+5,y+29),(x+14,y+17),(x+25,y+17)],fill=CREAM,outline=INK)
    elif i==1:
        screen(d,101,470,442,319)
        for j in range(3):
            yy=599+48*j
            d.line((142,yy,463-j*42,yy),fill=INK,width=5)
        q=ease(p*1.63)
        card(d,mix(215,408,q),mix(602,700,q)-105*math.sin(math.pi*q),211,139,'DATA','TO BUYERS',p=1)
    elif i==2:
        card(d,92,493,536,329,'FTC SETTLEMENT',p=p*2)
        if p>.17:
            tx(d,'$16.5 MILLION',360,741,57,INK)
    else:
        screen(d,111,463,498,334)
        tx(d,'PRIVACY SETTINGS',360,597,39)
        card(d,150,680,420,100,'WHO GETS THE DATA?',p=p*2)
    tx(d,tag,360,983,25,CREAM,'consolab.ttf',width=589)

def shoe(d,x,y,s=1):
    pts=[(-106,21),(-94,3),(-55,2),(-14,-38),(24,-43),(48,-10),(97,15),(111,36),
         (88,47),(-94,47),(-109,39)]
    d.polygon([(x+a*s,y+b*s) for a,b in pts],fill=CREAM,outline=INK,width=3)
    d.line((x-89*s,y+31*s,x+97*s,y+31*s),fill=RED,width=round(5*s))
    for j in range(3):
        d.line((x+(-19+j*14)*s,y+(-24+j*9)*s,x+(24+j*15)*s,y+(-34+j*9)*s),fill=INK,width=3)

def cart(d,i,t,p,tag):
    box(d,(62,410,658,923),'#b1d7e6',23,INK)
    if i==0:
        q=ease(p*1.95)
        shoe(d,mix(196,364,q),mix(488,675,q),1.22)
        d.polygon([(205,688),(532,688),(476,829),(249,829)],outline=INK,width=7)
        d.line((205,688,168,643,126,643),fill=INK,width=7)
        oval(d,264,848,14,14,INK)
        oval(d,466,848,14,14,INK)
    elif i==1:
        card(d,114,474,492,135,'ITEM LEFT IN CART',p=p*2)
        q=ease(p*1.5)
        arrow(d,360,629,360,629+128*q,INK)
        card(d,114,757,492,113,'PRICING TOOL',p=p*2)
    else:
        for j,(off,price) in enumerate((('10% OFF','$90 TOTAL'),('20% OFF','$80 TOTAL'))):
            x=87+290*j
            card(d,x,496,253,327,off if i==2 else price,p=p*(1.7+j*.3))
            shoe(d,x+127,711,.73)
        tx(d,'ILLUSTRATIVE / $100 STARTING PRICE',360,869,21,INK,'consolab.ttf')
    tx(d,tag,360,981,25,CREAM,'consolab.ttf')

def gas(d,i,t,p,tag):
    box(d,(68,407,652,926),'#b8deed',23,INK)
    if i==0:
        card(d,112,464,496,190,'CHOOSE FUEL',p=p*2)
        for j,(s,c) in enumerate((('REGULAR',CREAM),('PREMIUM',AMBER))):
            x=125+237*j
            box(d,(x,690,x+220,787),c,10,INK)
            tx(d,s,x+110,739,30)
        if p>.25:
            arrow(d,565,848,497,779,INK)
    elif i<=2:
        d.rectangle((234,482,485,809),fill='#5a85a4',outline=INK,width=5)
        d.rectangle((267,511,450,785),fill=PALE,outline=INK,width=3)
        yy=round(641+58*math.sin(t*5))
        d.rectangle((282,yy,433,yy+57),fill=INK)
        d.line((357,yy+48,357,820),fill=INK,width=13)
        if i==2:
            card(d,432,527,187,151,'AAA','REGULAR ENGINE',p*2)
    else:
        card(d,119,514,484,288,'OWNER’S MANUAL','FUEL REQUIREMENTS',p*2)
    tx(d,tag,360,983,24,CREAM,'consolab.ttf',width=595)

def pantry(d,i,t,p,tag):
    box(d,(62,410,658,930),'#b5dbe7',22,INK)
    p=ease(p*1.7)
    x=round(250-20*p)
    y=round(502-37*p)
    if i<=2:
        d.rounded_rectangle((x,y,x+266,y+379),radius=32,fill=CREAM,outline=INK,width=4)
        oval(d,x+133,y+20,128,39,'#9eabb2',INK,3)
        d.rectangle((x+4,y+120,x+263,y+299),fill=AMBER,outline=INK,width=3)
        tx(d,'PANTRY ITEM',x+133,y+168,32)
        tx(d,'BEST IF USED BY',x+133,y+220,24,INK,'consolab.ttf')
        tx(d,'DEC 12',x+133,y+260,35)
        if i:
            d.rectangle((x+18,y+195,x+249,y+241),outline=RED,width=4)
    else:
        card(d,96,528,528,287,'INFANT FORMULA','FOLLOW THE USE-BY DATE',p)
    tx(d,tag,360,980,24,CREAM,'consolab.ttf')

DRAW={'barcode-prefix':barcode,'floating-egg':egg,'gate-check':luggage,'usb-c':cables,
      'earbuds':hearing,'hard-braking':brake,'service-charge':receipt,'avast-data':avast,
      'abandoned-cart':cart,'premium-gas':gas,'best-by':pantry}

def alignment(folder,beats):
    cache=folder/'timing.json'
    if not cache.exists():
        alignment=align_lines(str(folder/'voice.wav'),[{'say':l} for l,_,_ in beats])
        if alignment is None:
            raise RuntimeError('Word timing unavailable for '+folder.name)
        cache.write_text(json.dumps(alignment),encoding='utf8')
    lo,hi,words=json.loads(cache.read_text(encoding='utf8'))
    with wave.open(str(folder/'voice.wav')) as f:
        after=f.getnframes()/f.getframerate()
    bounds=[0]+[round(FPS*(lo[i]+hi[i-1])*.5)/FPS for i in range(1,len(beats))]+[math.ceil(FPS*after)/FPS]
    if any(b<=a for a,b in zip(bounds,bounds[1:])):
        raise RuntimeError('Non-increasing beat boundaries in '+folder.name)
    return bounds,words

def subtitle(d,say,words,at):
    tokens=say.split()
    k=next((j for j in range(len(words)-1,-1,-1) if at>=words[j][0]),0)
    start=(k//4)*4
    spans=tokens[start:start+4]
    widths=[d.textlength(word,font=font(30,'consolab.ttf')) for word in spans]
    length=sum(widths)+10*(len(widths)-1)
    x=(W-length)/2
    box(d,(x-20,1035,x+length+20,1094),'#10314e',11,None)
    for j,(word,width) in enumerate(zip(spans,widths)):
        tx(d,word,x,1065,30,AMBER if j+start==k else CREAM,'consolab.ttf','lm')
        x+=width+10

def frame(ep,bounds,words,t,i):
    slug,title,org,sources,beats=ep
    dur=bounds[i+1]-bounds[i]
    u=max(0,t-bounds[i])
    p=u/dur
    im=Image.new('RGB',(W,H),BG)
    d=ImageDraw.Draw(im)
    for y in range(289,1010,25):
        for x in range(62,661,25):
            d.point((x,y),fill='#5180a4')
    say,head,tag=beats[i]
    base(d,org,head,u,t/bounds[-1])
    DRAW[slug](d,i,u,p,tag)
    subtitle(d,say,words[i],t)
    return im

def preview(ep,folder,bounds,words):
    sheet=Image.new('RGB',(1080,384))
    for i in range(len(ep[-1])):
        t=mix(bounds[i],bounds[i+1],.60)
        still=frame(ep,bounds,words,t,i).resize((216,384),Image.Resampling.LANCZOS)
        sheet.paste(still,(216*i,0))
    sheet.save(folder/'contact.jpg')

def run_one(ep,mode):
    slug,title,org,sources,beats=ep
    rid=f'elite-dec18-{slug}'
    folder=BATCH/rid
    bounds,words=alignment(folder,beats)
    if mode=='sheet':
        preview(ep,folder,bounds,words)
        print(rid,'preview',round(bounds[-1],1),'s',flush=True)
        return
    encode(ep,folder,bounds,words,rid)

def encode(ep,folder,bounds,words,rid):
    destination=folder/(rid+'.mp4')
    cmd=['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','720x1280','-r','24',
         '-i','-','-i',str(folder/'voice.wav'),'-c:v','libx264','-threads','2','-preset','fast','-crf','18',
         '-pix_fmt','yuv420p','-c:a','aac','-af','loudnorm=I=-16:TP=-1.5:LRA=7',
         '-movflags','+faststart',str(destination)]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as ff:
        for i,(start,end) in enumerate(zip(bounds,bounds[1:])):
            for k in range(round(FPS*(end-start))):
                midpoint=start+k/FPS
                merged=None
                for j,offset in enumerate((-.00694,0,.00694)):
                    shot=frame(ep,bounds,words,max(start,min(end-1e-5,midpoint+offset)),i)
                    merged=shot if merged is None else Image.blend(merged,shot,1/(j+1))
                ff.stdin.write(merged.tobytes())
        ff.stdin.close()
        if ff.wait():
            raise RuntimeError(rid+' encode failed')
    subprocess.run(['ffmpeg','-v','error','-threads','2','-i',str(destination),'-f','null','NUL'],check=True)
    print(rid,'video verified',flush=True)

def main():
    p=argparse.ArgumentParser()
    p.add_argument('mode',choices=['sheet','video'])
    p.add_argument('ids',nargs='*')
    args=p.parse_args()
    episodes=[ep for ep in EPISODES if not args.ids or ep[0] in args.ids]
    with concurrent.futures.ThreadPoolExecutor(2) as pool:
        futures={pool.submit(run_one,ep,args.mode):ep[0] for ep in episodes}
        errors=[]
        for f in concurrent.futures.as_completed(futures):
            try:
                f.result()
            except Exception as err:
                errors.append(futures[f])
                print(futures[f],str(err),flush=True)
    if errors:
        raise SystemExit('Failed: '+', '.join(errors))

if __name__=='__main__':
    main()

