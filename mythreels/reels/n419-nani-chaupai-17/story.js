// n419-nani-chaupai-17: Nani ki Chalisa, chaupai 17 (part 19/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 17, part: 19, l1: 'तुम्हरो मंत्र बिभीषन माना', l2: 'लंकेस्वर भए सब जग जाना', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('palace', 'push', (ctx, t) => { char(ctx, 'kubera', 360, 1170, 0.82, t, VIB({ arms: 'namaste' })); }),
    b02: SCENE('palace', 'mid', (ctx, t) => { char(ctx, 'hanuman', 230, 1170, 0.72, t, { arms: 'point', face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'kubera', 500, 1170, 0.74, t, VIB({ flip: true, arms: 'chin' })); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('palace', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'kubera', 360, 1170, 0.84, t, VIB({ arms: 'up', face: { eyes: 'happy', mouth: 'smile' } })); }),
    b05: SCENE('palace', 'wide', (ctx, t) => { char(ctx, 'rama', 220, 1170, 0.78, t, { arms: 'bless', halo: true }); char(ctx, 'kubera', 500, 1170, 0.74, t, VIB({ flip: true, arms: 'namaste', face: { eyes: 'happy' } })); MYTH.petals(ctx, 720, t, h.first('b05'), 18); }),
    b06: SCENE('sky', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'kubera', 360, 1170, 0.82, t, VIB({ arms: 'bless', halo: true })); }, { time: 'day' }),
    b07: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'अच्छी सलाह मानो 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: जुग सहस्र जोजन पर भानू', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '19/43', hook: 'रावण का भाई\nबना लंका का राजा!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 17, part: 19, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
