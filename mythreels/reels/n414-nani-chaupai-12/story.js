// n414-nani-chaupai-12: Nani ki Chalisa, chaupai 12 (part 14/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 12, part: 14, l1: 'रघुपति कीन्ही बहुत बड़ाई', l2: 'तुम मम प्रिय भरतहि सम भाई', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('court', 'push', (ctx, t) => { char(ctx, 'rama', 360, 1170, 0.84, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); }),
    b02: SCENE('court', 'wide', (ctx, t) => { char(ctx, 'vali', 130, 1170, 0.62, t, { as: 'sugriva', arms: 'namaste', style: { cloth: '#3a8a5a' } }); char(ctx, 'rama', 360, 1170, 0.76, t, { arms: 'point', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 590, 1170, 0.62, t, { flip: true, arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 260, 560); char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 510, 1170, 0.72, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile', tears: true } }); }),
    b05: SCENE('palace', 'mid', (ctx, t) => { char(ctx, 'rama', 280, 1170, 0.78, t, { arms: 'open', halo: true, face: { eyes: 'happy' } }); char(ctx, 'lakshman', 470, 1170, 0.74, t, { as: 'bharat', flip: true, arms: 'open', style: { cloth: '#3a8a5a', cloth2: '#f4c430' }, face: { eyes: 'happy', mouth: 'smile' } }); }),
    b06: SCENE('palace', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 620, 240, t); char(ctx, 'rama', 320, 1170, 0.8, t, { arms: 'open', halo: true }); char(ctx, 'lakshman', 420, 1170, 0.76, t, { as: 'bharat', flip: true, arms: 'open', style: { cloth: '#3a8a5a', cloth2: '#f4c430' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 16); }),
    b07: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'सेवा से प्यार मिलता है 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: सहस बदन तुम्हरो जस गावैं', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '14/43', hook: 'राम जी ने कहा,\nतुम मेरे भाई हो!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 12, part: 14, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
