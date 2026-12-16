// n442-nani-chaupai-40 — Nani ki Chalisa v2, part 42/43.
KATHA((h) => {
  const N = NANI(h, {"cno":40,"part":42,"l1":"तुलसीदास सदा हरि चेरा","l2":"कीजै नाथ हृदय मँह डेरा","r1":"b01","r2":"b04","r3":"b08","v2":{"m1":"तुलसीदास सदा श्री हरि के सेवक हैं।","m2":"हे नाथ, मेरे हृदय में निवास कीजिए।"}});
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('forest', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b00: HOME({arms:'bless'},{arms:'open',face:{eyes:'happy',mouth:'smile'}},'nani'),
    b01: SCENE('forest', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b02: SCENE('forest','mid',(ctx,t)=>{const k=N.u('b02',t); char(ctx,'sage',270,1170,.78,t,{as:'tulsidas',pose:'sit',arms:'namaste',face:{eyes:'closed',mouth:'smile'}}); MYTH.aura(ctx,490,640,120+180*k,t); char(ctx,'hanuman',490,1170,.68,t,{flip:true,arms:'bless',halo:true});},{time:'dusk'}),
    b03: HOME({}, {arms:'open',face:{eyes:'wide',mouth:'o'}}, 'boy'),
    b04: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'open',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b05: SCENE('forest','mid',(ctx,t)=>{const k=N.u('b02',t); char(ctx,'sage',270,1170,.78,t,{as:'tulsidas',pose:'sit',arms:'namaste',face:{eyes:'closed',mouth:'smile'}}); MYTH.aura(ctx,490,640,120+180*k,t); char(ctx,'hanuman',490,1170,.68,t,{flip:true,arms:'bless',halo:true});},{time:'dusk'}),
    b06: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'boy'),
    b07: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    b08: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    end: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'wide'),
  };
  N.label(S.b08, 'b08', "हृदय में भक्ति 🙏", 340, 46);
  N.label(S.end, 'end', "अगले भाग में: पवन तनय संकट हरन, मंगल मूरति रूप", 350, 32);
  const o2 = S.end.over; S.end.over = (ctx,W,H_,t) => { o2(ctx,W,H_,t); h.cardOn('end',-3,'जय श्री राम 🚩',{y:450,size:60})(ctx,W,H_,t); };
  return N.wrap(S);
}, { gentle:true, series:'पूरी हनुमान चालीसा · नानी की कहानी', part:'42/43', hook:"तुलसीदास जी की सबसे प्यारी प्रार्थना", gold:['हनुमान','राम','सीता','महावीर'], noSub:['h1','b01','b04'], sound:(k,h)=>NANI(h,{"cno":40,"part":42,"l1":"तुलसीदास सदा हरि चेरा","l2":"कीजै नाथ हृदय मँह डेरा","r1":"b01","r2":"b04","r3":"b08"}).sound(k) });
