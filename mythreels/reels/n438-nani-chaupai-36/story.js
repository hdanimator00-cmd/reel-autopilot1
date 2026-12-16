// n438-nani-chaupai-36 — Nani ki Chalisa v2, part 38/43.
KATHA((h) => {
  const N = NANI(h, {"cno":36,"part":38,"l1":"संकट कटै मिटै सब पीरा","l2":"जो सुमिरै हनुमत बलबीरा","r1":"b01","r2":"b04","r3":"b08","v2":{"m1":"हनुमान जी के स्मरण से संकट और पीड़ा से मुक्ति की प्रार्थना की जाती है।","m2":"जो बलवान वीर हनुमान का स्मरण करता है, उसे साहस मिलता है।"}});
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('ocean', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b00: HOME({arms:'bless'},{arms:'open',face:{eyes:'happy',mouth:'smile'}},'nani'),
    b01: SCENE('ocean', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b02: SCENE('ocean','wide',(ctx,t)=>{const k=N.u('b02',t); char(ctx,'hanuman',140+440*k,960-220*Math.sin(k*Math.PI),0.68,t,{pose:'fly',arms:'fly',halo:true,face:{eyes:'calm',mouth:'smile'}});},{time:'day'}),
    b03: HOME({}, {arms:'open',face:{eyes:'wide',mouth:'o'}}, 'boy'),
    b04: SCENE('heaven', 'push', (ctx,t) => { MYTH.rays(ctx,720,1280,t,360,520); N.mandala(ctx,360,700,255,t); char(ctx,'hanuman',360,1170,0.84,t,{arms:'open',halo:true,face:{eyes:'calm',mouth:'smile'}}); MYTH.petals(ctx,720,t,0,14); }),
    b05: SCENE('heaven','mid',(ctx,t)=>{ MYTH.rays(ctx,720,1280,t,280,520); char(ctx,'rama',250,1170,0.8,t,{arms:'bless',halo:true,face:{eyes:'calm',mouth:'smile'}}); char(ctx,'hanuman',510,1170,0.66,t,{flip:true,pose:'sit',arms:'namaste',face:{eyes:'closed',mouth:'smile'}}); MYTH.petals(ctx,720,t,h.first('b05'),18); }),
    b06: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'boy'),
    b07: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    b08: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'mid'),
    end: HOME({arms:'bless'},{arms:'namaste',face:{eyes:'happy',mouth:'smile'}},'wide'),
  };
  N.label(S.b08, 'b08', "साहस और धैर्य 🙏", 340, 46);
  N.label(S.end, 'end', "अगले भाग में: जय जय जय हनुमान गोसाईं", 350, 32);
  const o2 = S.end.over; S.end.over = (ctx,W,H_,t) => { o2(ctx,W,H_,t); h.cardOn('end',-3,'जय श्री राम 🚩',{y:450,size:60})(ctx,W,H_,t); };
  return N.wrap(S);
}, { gentle:true, series:'पूरी हनुमान चालीसा · नानी की कहानी', part:'38/43', hook:"जब संकट सामने आए", gold:['हनुमान','राम','सीता','महावीर'], noSub:['h1','b01','b04'], sound:(k,h)=>NANI(h,{"cno":36,"part":38,"l1":"संकट कटै मिटै सब पीरा","l2":"जो सुमिरै हनुमत बलबीरा","r1":"b01","r2":"b04","r3":"b08"}).sound(k) });
