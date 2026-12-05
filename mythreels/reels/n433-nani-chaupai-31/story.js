// n433-nani-chaupai-31: Nani ki Chalisa v2, chaupai 31 (part 33/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 31, part: 33, l1: 'अष्ट सिद्धि नौ निधि के दाता', l2: 'अस बर दीन जानकी माता', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "आप आठ सिद्धियाँ और नौ निधियाँ देने वाले हैं,", "m2": "यह वरदान आपको माता जानकी ने दिया।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('ocean', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'up', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'open', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('sky', 'wide', (ctx, t) => { const k = N.u('b02', t), s = k < 0.45 ? 0.3 : 0.3 + Math.min(1, (k - 0.45) * 3) * 0.6; char(ctx, 'hanuman', 360, 1170, s, t, { arms: 'hips', halo: true, face: { eyes: 'happy', mouth: 'grin' } }); }, { time: 'day' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('forest', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'sita', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, { time: 'night' }),
    b05: SCENE('forest', 'mid', (ctx, t) => { MYTH.aura(ctx, 260, 620, 220, t); char(ctx, 'sita', 250, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 510, 1170, 0.62, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 20); }, { time: 'night' }),
    b06: HOME({}, { arms: 'namaste', jump: false, face: { eyes: 'happy', mouth: 'smile' } }, 'boy'),
    b07: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }, 'mid'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'माँ का आशीर्वाद सबसे बड़ा 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: राम रसायन तुम्हरे पासा', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '33/43', hook: 'सीता माँ का\nसबसे बड़ा वरदान!', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 31, part: 33, l1: 'अष्ट सिद्धि नौ निधि के दाता', l2: 'अस बर दीन जानकी माता', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
