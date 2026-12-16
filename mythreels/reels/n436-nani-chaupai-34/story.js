// n436-nani-chaupai-34 — Nani ki Chalisa v2, part 36/43.
KATHA((h) => {
  const N = NANI(h, {"cno":34,"part":36,"l1":"अंत काल रघुबर पुर जाई","l2":"जहाँ जन्म हरि भक्त कहाई","r1":"b01","r2":"b04","r3":"b08","v2":{"m1":"जीवन के अंत में भक्त श्री राम के धाम को जाता है।","m2":"फिर जन्म होने पर भी हरि का भक्त कहलाता है।"}});
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('palace', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b00: HOME({arms:'bless'},{arms:'open',face:{eyes:'happy',mouth:'smile'}},'nani'),
    b01: SCENE('palace', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b02: SCENE('palace','mid',(ctx,t)=>{ MYTH.rays(ctx,720,1280,t,280,520); char(ctx,'rama',250,1170,0.8,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); char(ctx,'hanuman',510,1170,0.66,t,{flip:true,pose:'sit',arms:'namaste',face:{eyes:'closed',mouth:'smile'}}); MYTH.petals(ctx,720,t,h.first('b05'),18); }),
    b03: HOME({}, {arms:'open',face:{eyes:'wide',mouth:'o'}}, 'boy'),
    b04: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'open',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b05: SCENE('court','mid',(ctx,t)=>{ MYTH.rays(ctx,720,1280,t,280,520); char(ctx,'rama',250,1170,0.8,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); char(ctx,'hanuman',510,1170,0.66,t,{flip:true,pose:'sit',arms:'namaste',face:{eyes:'closed',mouth:'smile'}}); MYTH.petals(ctx,720,t,h.first('b05'),18); }),
    b06: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'boy'),
    b07: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    b08: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    end: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'wide'),
  };
  N.label(S.b08, 'b08', "जीवन भर राम भक्ति 🙏", 340, 46);
  N.label(S.end, 'end', "अगले भाग में: और देवता चित्त न धरई", 350, 32);
  const o2 = S.end.over; S.end.over = (ctx,W,H_,t) => { o2(ctx,W,H_,t); h.cardOn('end',-3,'जय श्री राम 🚩',{y:450,size:60})(ctx,W,H_,t); };
  return N.wrap(S);
}, { gentle:true, series:'पूरी हनुमान चालीसा · नानी की कहानी', part:'36/43', hook:"भक्ति जीवन भर साथ रहती है", gold:['हनुमान','राम','सीता','महावीर'], noSub:['h1','b01','b04'], sound:(k,h)=>NANI(h,{"cno":34,"part":36,"l1":"अंत काल रघुबर पुर जाई","l2":"जहाँ जन्म हरि भक्त कहाई","r1":"b01","r2":"b04","r3":"b08"}).sound(k) });
