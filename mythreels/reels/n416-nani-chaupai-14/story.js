// n416-nani-chaupai-14: Nani ki Chalisa, chaupai 14 (part 16/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 14, part: 16, l1: 'सनकादिक ब्रह्मादि मुनीसा', l2: 'नारद सारद सहित अहीसा', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'brahma', 360, 1170, 0.82, t, { arms: 'bless', halo: true }); }),
    b02: SCENE('heaven', 'wide', (ctx, t) => { char(ctx, 'kumara', 150, 1170, 0.6, t, { arms: 'namaste' }); char(ctx, 'brahma', 360, 1170, 0.74, t, { arms: 'bless', halo: true }); char(ctx, 'sage', 580, 1170, 0.66, t, { flip: true, arms: 'namaste', face: { eyes: 'closed' } }); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { char(ctx, 'saraswati', 360, 1170, 0.82, t, { arms: 'bless', halo: true }); }),
    b05: SCENE('heaven', 'wide', (ctx, t) => { N.shesh(ctx, 600, 1080, 0.55, t); char(ctx, 'sage', 170, 1170, 0.66, t, { as: 'narad', arms: 'up', style: { cloth: '#f4c430' }, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'saraswati', 400, 1170, 0.72, t, { arms: 'bless', halo: true }); }),
    b06: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 560); char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'namaste', halo: true, face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 22); }),
    b07: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'सेवा करो, आदर मिलेगा 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: जम कुबेर दिगपाल जहाँ ते', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '16/43', hook: 'देवता और ऋषि भी\nगुण गाते हैं!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 14, part: 16, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
