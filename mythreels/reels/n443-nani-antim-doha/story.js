// n443-nani-antim-doha — Nani ki Chalisa v2, part 43/43.
KATHA((h) => {
  const N = NANI(h, {"cno":41,"part":43,"l1":"पवन तनय संकट हरन, मंगल मूरति रूप","l2":"राम लखन सीता सहित, हृदय बसहु सुर भूप","r1":"b01","r2":"b04","r3":"b08","label":"अंतिम दोहा","v2":{"m1":"हे पवनपुत्र, संकट हरने वाले मंगलमय स्वरूप,","m2":"श्री राम, लक्ष्मण और सीता सहित हमारे हृदय में निवास कीजिए।"}});
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b00: HOME({arms:'bless'},{arms:'open',face:{eyes:'happy',mouth:'smile'}},'nani'),
    b01: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b02: SCENE('heaven','wide',(ctx,t)=>{ MYTH.rays(ctx,720,1280,t,360,520); char(ctx,'rama',360,1170,.76,t,{arms:'bless',halo:true}); char(ctx,'sita',160,1170,.65,t,{arms:'namaste'}); char(ctx,'lakshman',560,1170,.65,t,{hold:'bow'}); char(ctx,'hanuman',360,1250,.43,t,{pose:'sit',arms:'namaste'}); MYTH.petals(ctx,720,t,0,20);}),
    b03: HOME({}, {arms:'open',face:{eyes:'wide',mouth:'o'}}, 'boy'),
    b04: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'open',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b05: SCENE('heaven','wide',(ctx,t)=>{ MYTH.rays(ctx,720,1280,t,360,520); char(ctx,'rama',360,1170,.76,t,{arms:'bless',halo:true}); char(ctx,'sita',160,1170,.65,t,{arms:'namaste'}); char(ctx,'lakshman',560,1170,.65,t,{hold:'bow'}); char(ctx,'hanuman',360,1250,.43,t,{pose:'sit',arms:'namaste'}); MYTH.petals(ctx,720,t,0,20);}),
    b06: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'boy'),
    b07: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    b08: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    end: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'wide'),
  };
  N.label(S.b08, 'b08', "पूरी चालीसा संपन्न 🙏", 340, 46);
  N.label(S.end, 'end', "सम्पूर्ण हनुमान चालीसा", 350, 32);
  const o2 = S.end.over; S.end.over = (ctx,W,H_,t) => { o2(ctx,W,H_,t); h.cardOn('end',-3,'जय श्री राम 🚩',{y:450,size:60})(ctx,W,H_,t); };
  return N.wrap(S);
}, { gentle:true, series:'पूरी हनुमान चालीसा · नानी की कहानी', part:'43/43', hook:"पूरी चालीसा का अंतिम दोहा", gold:['हनुमान','राम','सीता','महावीर'], noSub:['h1','b01','b04'], sound:(k,h)=>NANI(h,{"cno":41,"part":43,"l1":"पवन तनय संकट हरन, मंगल मूरति रूप","l2":"राम लखन सीता सहित, हृदय बसहु सुर भूप","r1":"b01","r2":"b04","r3":"b08","label":"अंतिम दोहा"}).sound(k) });
