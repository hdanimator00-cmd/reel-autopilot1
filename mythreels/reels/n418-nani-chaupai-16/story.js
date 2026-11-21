// n418-nani-chaupai-16: Nani ki Chalisa, chaupai 16 (part 18/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 16, part: 18, l1: 'तुम उपकार सुग्रीवहिं कीन्हा', l2: 'राम मिलाय राज पद दीन्हा', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('forest', 'push', (ctx, t) => { char(ctx, 'vali', 360, 1170, 0.82, t, { as: 'sugriva', arms: 'chin', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'sad', mouth: 'frown' } }); }, { time: 'dusk' }),
    b02: SCENE('forest', 'wide', (ctx, t) => { char(ctx, 'vali', 200, 1170, 0.8, t, { arms: 'fist', face: { eyes: 'angry', mouth: 'shout' } }); char(ctx, 'vali', 540, 1170, 0.6, t, { as: 'sugriva', flip: true, arms: 'cover', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'sad' } }); }, { time: 'dusk' }),
    b03: HOME({}, { arms: 'cover', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'rama', 180, 1170, 0.74, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 380, 1170, 0.66, t, { arms: 'point' }); char(ctx, 'vali', 570, 1170, 0.66, t, { as: 'sugriva', flip: true, arms: 'namaste', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'happy' } }); }),
    b05: SCENE('forest', 'push', (ctx, t) => { char(ctx, 'rama', 300, 1170, 0.78, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'vali', 440, 1170, 0.72, t, { as: 'sugriva', flip: true, arms: 'open', style: { cloth: '#3a8a5a', crown: false }, face: { eyes: 'happy', mouth: 'smile' } }); }),
    b06: SCENE('palace', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'vali', 360, 1170, 0.82, t, { as: 'sugriva', arms: 'up', style: { cloth: '#3a8a5a', crown: 'small' }, face: { eyes: 'happy', mouth: 'grin' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 22); }),
    b07: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'अच्छे लोगों से मिलाओ 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: तुम्हरो मंत्र बिभीषन माना', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '18/43', hook: 'एक दोस्ती ने\nराजा बना दिया!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 16, part: 18, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
