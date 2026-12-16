// n439-nani-chaupai-37 — Nani ki Chalisa v2, part 39/43.
KATHA((h) => {
  const N = NANI(h, {"cno":37,"part":39,"l1":"जय जय जय हनुमान गोसाईं","l2":"कृपा करहु गुरुदेव की नाईं","r1":"b01","r2":"b04","r3":"b08","v2":{"m1":"हे स्वामी हनुमान, आपकी जय हो।","m2":"गुरुदेव के समान हम पर कृपा करें।"}});
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('forest', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b00: HOME({arms:'bless'},{arms:'open',face:{eyes:'happy',mouth:'smile'}},'nani'),
    b01: SCENE('forest', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b02: SCENE('forest','mid',(ctx,t)=>{ MYTH.aura(ctx,480,650,240,t); char(ctx,'hanuman',480,1170,.78,t,{flip:true,arms:'bless',halo:true}); char(ctx,'villager',220,1170,.66,t,{arms:'namaste'});},{time:'dawn'}),
    b03: HOME({}, {arms:'open',face:{eyes:'wide',mouth:'o'}}, 'boy'),
    b04: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'open',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b05: SCENE('court','mid',(ctx,t)=>{ MYTH.rays(ctx,720,1280,t,280,520); char(ctx,'rama',250,1170,0.8,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); char(ctx,'hanuman',510,1170,0.66,t,{flip:true,pose:'sit',arms:'namaste',face:{eyes:'closed',mouth:'smile'}}); MYTH.petals(ctx,720,t,h.first('b05'),18); }),
    b06: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'boy'),
    b07: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    b08: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    end: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'wide'),
  };
  N.label(S.b08, 'b08', "गुरु की सीख अपनाओ 🙏", 340, 46);
  N.label(S.end, 'end', "अगले भाग में: जो सत बार पाठ कर कोई", 350, 32);
  const o2 = S.end.over; S.end.over = (ctx,W,H_,t) => { o2(ctx,W,H_,t); h.cardOn('end',-3,'जय श्री राम 🚩',{y:450,size:60})(ctx,W,H_,t); };
  return N.wrap(S);
}, { gentle:true, series:'पूरी हनुमान चालीसा · नानी की कहानी', part:'39/43', hook:"हनुमान जी से गुरु जैसी कृपा", gold:['हनुमान','राम','सीता','महावीर'], noSub:['h1','b01','b04'], sound:(k,h)=>NANI(h,{"cno":37,"part":39,"l1":"जय जय जय हनुमान गोसाईं","l2":"कृपा करहु गुरुदेव की नाईं","r1":"b01","r2":"b04","r3":"b08"}).sound(k) });
