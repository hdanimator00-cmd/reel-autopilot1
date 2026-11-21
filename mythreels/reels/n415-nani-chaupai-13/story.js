// n415-nani-chaupai-13: Nani ki Chalisa, chaupai 13 (part 15/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 13, part: 15, l1: 'सहस बदन तुम्हरो जस गावैं', l2: 'अस कहि श्रीपति कंठ लगावैं', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('ocean', 'push', (ctx, t) => { N.shesh(ctx, 360, 1160, 1.0, t); }),
    b02: SCENE('heaven', 'wide', (ctx, t) => { N.shesh(ctx, 560, 1100, 0.7, t); char(ctx, 'rama', 250, 1170, 0.8, t, { arms: 'point', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 560); char(ctx, 'rama', 310, 1170, 0.8, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 440, 1170, 0.72, t, { flip: true, arms: 'open', face: { eyes: 'closed', mouth: 'smile', tears: true } }); }),
    b05: SCENE('court', 'mid', (ctx, t) => { MYTH.aura(ctx, 360, 640, 260, t); char(ctx, 'rama', 320, 1170, 0.8, t, { arms: 'open', halo: true }); char(ctx, 'hanuman', 420, 1170, 0.72, t, { flip: true, arms: 'open', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 22); }),
    b06: SCENE('court', 'wide', (ctx, t) => { char(ctx, 'vali', 140, 1170, 0.6, t, { as: 'sugriva', arms: 'up', style: { cloth: '#3a8a5a' } }); char(ctx, 'hanuman', 360, 1170, 0.7, t, { arms: 'namaste', halo: true }); char(ctx, 'lakshman', 580, 1170, 0.6, t, { flip: true, arms: 'up' }); }),
    b07: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'अच्छे काम की तारीफ़ आती है 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: सनकादिक ब्रह्मादि मुनीसा', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '15/43', hook: 'हज़ार मुँह भी\nकम पड़ जाएँ!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 13, part: 15, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
