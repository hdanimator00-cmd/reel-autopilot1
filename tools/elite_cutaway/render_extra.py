"""The second December batch uses the same cutaway camera and captions."""
import math

from . import render as core
from .dec18_extra import EPISODES
from .render import (AMBER, BLUE, CREAM, INK, PALE, RED, arrow, box, card, ease,
                     mix, oval, tx)


def stage(d):
    box(d, (75, 325, 645, 946), PALE, 29, INK)


def ink_meter(d, i, t, p, tag):
    stage(d)
    sheet_y = mix(509, 645, ease(t * 2)) if i == 2 else 509
    box(d, (220, 422, 500, sheet_y + 55), CREAM, 8)
    for j in range(3):
        d.line((249, sheet_y + 15*j, 472 - 23*j, sheet_y + 15*j), fill=INK, width=3)
    box(d, (124, 495, 596, 654), '#668da9', 28)
    box(d, (182, 557, 538, 613), INK, 11, None)
    x=mix(206, 520, ease(t*.7))
    if i == 1:
        box(d, (x-16, 565, x+16, 603), AMBER, 4)
        for j in range(4):
            y=623 + (t*90+j*19)%73
            oval(d,x,y,5,7,INK)
    fill = 1 if i==0 else mix(.9, .36, ease(t * 1.4))
    box(d,(166,704,556,754),CREAM,12)
    box(d,(174,712,174+374*fill,746),BLUE,8,None)
    card(d,150,794,420,102,tag,p=t*2)


def tire(d, i, t, p, tag):
    stage(d)
    x, y = 360, 602
    oval(d,x,y,208,208,INK,'#54748f',5)
    for j in range(32):
        theta=j*math.tau/32 + .13*ease(t)
        d.line((x+191*math.cos(theta),y+191*math.sin(theta),
                x+206*math.cos(theta+.035),y+206*math.sin(theta+.035)), fill='#aac6da',width=4)
    oval(d,x,y,132,132,'#a9c9d8','#698ba4',4)
    oval(d,x,y,58,58,BLUE,INK,4)
    for j in range(5):
        theta=j*math.tau/5
        oval(d,x+83*math.cos(theta),y+83*math.sin(theta),13,13,INK)
    box(d,(198,707,522,774),CREAM,12)
    code='DOT … 2319'
    if i>=2:
        code='23   |   19'
        arrow(d,287,775,260,817,RED)
        arrow(d,430,775,461,817,RED)
        tx(d,'WEEK',253,839,22)
        tx(d,'YEAR',464,839,22)
    tx(d,code,360,740,35)
    tx(d,tag,360,903,23)


def pool_clock(d, i, t, p, tag):
    stage(d)
    d.rectangle((79,643,641,910), fill=BLUE)
    for h in range(3):
        line=[(x,660+h*77+10*math.sin(x*.026-t*3+h)) for x in range(84,640,8)]
        d.line(line,fill='#74a5bb',width=3)
    left=mix(90,150,ease(t*1.6))
    box(d,(left,479,left+190,774),CREAM,45)
    box(d,(left+38,751,left+151,824),INK,9,None)
    tx(d,'SPF 50',left+95,563,35)
    tx(d,'WATER RESISTANT',left+95,622,19,width=164)
    tx(d,'80 MIN',left+95,671,24)
    oval(d,488,602,97,97,CREAM,INK,5)
    d.arc((401,515,575,689),-90,-90+round(mix(45,252,ease(t))),fill=RED,width=9)
    tx(d,'80',488,593,43)
    tx(d,'MIN',488,631,18)
    card(d,154,834,412,83,tag,p=t*2)


def hotel(d, i, t, p, tag):
    stage(d)
    dx=mix(-75,0,ease(t*2))
    box(d,(111+dx,400,611+dx,917),CREAM,17)
    tx(d,'ROOM QUOTE',361+dx,471,46)
    rows=[('Room','$100'),('Required fee','+$20'),('Total before tax','$120')]
    for j,(label,value) in enumerate(rows):
        if j>i:
            break
        yy=550+j*95
        if j==i or (j==2 and i>=2):
            box(d,(139+dx,yy-31,583+dx,yy+31),AMBER,8,None)
        tx(d,label,162+dx,yy,29,INK,'consolab.ttf','lm')
        tx(d,value,559+dx,yy,31,INK,'consolab.ttf','rm')
    tx(d,tag,361+dx,872,21)


def decaf(d, i, t, p, tag):
    stage(d)
    x=mix(290,240,ease(t))
    oval(d,x+98,632,76,63,INK)
    oval(d,x+98,632,53,45,PALE)
    box(d,(x-112,556,x+100,750),CREAM,38)
    oval(d,x-6,557,104,30,'#7b4d3c',INK,4)
    for j in range(2):
        pts=[(x-44+j*74+7*math.sin(z*.19+t*4),550-z) for z in range(6,109,5)]
        d.line(pts,fill='#719ab1',width=4)
    tx(d,'DECAF',x-6,653,32)
    if i:
        count=round(mix(0,15,ease(t*1.7)))
        card(d,398,528,198,193,'2–15 mg' if i>=2 else 'TRACE','PER 8 FL OZ' if i>=2 else 'CAFFEINE',t*2)
        for j in range(count):
            oval(d,418+(j%5)*37,752+(j//5)*23,6,6,AMBER,INK)
    tx(d,tag,360,878,25)


def whole_bag(d, i, t, p, tag):
    stage(d)
    pull=ease(t*1.8)*(72 if i>=1 else 0)
    d.polygon([(209,435),(511,435),(493,487),(511,737),(209,737),(227,487)],
              fill=AMBER,outline=INK,width=4)
    d.line((227,480,493,480),fill=INK,width=4)
    if i>=1:
        d.line((360,490,360,720),fill=INK,width=3)
    if i==0:
        card(d,293,529,134,116,'150','CALORIES')
    else:
        card(d,244-pull/6,540,124,103,'150')
        card(d,366+pull/6,540,124,103,'150')
    if i>=2:
        card(d,152,762,416,124,'300 CALORIES','WHOLE BAG / EXAMPLE',t*2)
    else:
        tx(d,tag,360,861,24)


def plastic(d, i, t, p, tag):
    stage(d)
    y=mix(481,528,ease(t*1.2))
    d.polygon([(149,y),(570,y),(530,y+245),(191,y+245)],fill='#99cde0',outline=INK,width=4)
    oval(d,360,y,213,47,CREAM,INK,4)
    d.polygon([(360,y+65),(303,y+172),(417,y+172)],outline=INK,width=7)
    tx(d,'5',360,y+140,44)
    if i >= 2:
        card(d,155,793,410,112,'LOCAL PROGRAM',tag,t*2)
    elif i == 1:
        tx(d,tag,360,838,28)
    else:
        tx(d,'BOTTOM STAMP',360,838,27)


def dishwasher(d, i, t, p, tag):
    stage(d)
    box(d,(149,402,571,899),'#7e9eb4',26)
    box(d,(166,435,554,502),INK,11,None)
    tx(d,'WASH' if i==0 else 'DRY',235,470,24,CREAM)
    oval(d,497,470,13,13,AMBER if i<2 else BLUE)
    box(d,(186,526,534,801),PALE,19)
    shift=60*(1-ease(t*1.8))
    for j in range(5):
        oval(d,228+65*j,674+shift,26,74,CREAM,INK,4)
    if i<2:
        for j in range(4):
            pts=[(245+j*74+8*math.sin(z*.1+t*5),618-z) for z in range(0,62,4)]
            d.line(pts,fill=RED,width=5)
    tx(d,tag,360,857,23,width=360)


DRAW = dict(zip((ep[0] for ep in EPISODES),
    (ink_meter, tire, pool_clock, hotel, decaf, whole_bag, plastic, dishwasher), strict=True))


def main():
    import argparse
    import concurrent.futures

    parser = argparse.ArgumentParser()
    parser.add_argument('mode', choices=['sheet','video'])
    parser.add_argument('ids', nargs='*')
    args = parser.parse_args()
    core.DRAW.update(DRAW)

    def run(ep):
        rid = 'elite-dec18b-' + ep[0]
        folder = core.BATCH / rid
        bounds, words = core.alignment(folder, ep[-1])
        if args.mode == 'sheet':
            core.preview(ep, folder, bounds, words)
        else:
            core.encode(ep, folder, bounds, words, rid)
        print(rid, args.mode, 'OK', flush=True)

    episodes = [ep for ep in EPISODES if not args.ids or ep[0] in args.ids]
    with concurrent.futures.ThreadPoolExecutor(2) as pool:
        list(pool.map(run, episodes))


if __name__ == '__main__':
    main()
