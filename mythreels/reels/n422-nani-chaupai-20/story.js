// n422-nani-chaupai-20: Nani ki Chalisa, chaupai 20 (part 22/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 20, part: 22, l1: 'दुर्गम काज जगत के जेते', l2: 'सुगम अनुग्रह तुम्हरे तेते', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'cover', face: { eyes: 'sad', mouth: 'frown' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('kailash', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.8, t, { arms: 'carry', hold: 'mountain', face: { eyes: 'calm', mouth: 'calm' } }); }),
    b02: SCENE('ocean', 'wide', (ctx, t) => { char(ctx, 'villager', 360, 1170, 0.78, t, { arms: 'chin', face: { eyes: 'sad', mouth: 'frown' } }); }, undefined),
    b03: HOME({}, { arms: 'point', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }),
    b05: SCENE('village', 'mid', (ctx, t) => { MYTH.aura(ctx, 360, 640, 240, t); char(ctx, 'villager', 360, 1170, 0.8, t, { arms: 'up', face: { eyes: 'happy', mouth: 'grin' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 18); }, { time: 'day' }),
    b06: HOME({}, { arms: 'namaste', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b07: HOME({ arms: 'point' }, { arms: 'namaste' }, 'nani'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'कृपा + मेहनत 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: राम दुआरे तुम रखवारे', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '22/43', hook: 'हर मुश्किल काम\nआसान हो जाए!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 20, part: 22, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
