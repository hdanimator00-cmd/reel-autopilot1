// n427-nani-chaupai-25: Nani ki Chalisa v2, chaupai 25 (part 27/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 25, part: 27, l1: 'नासै रोग हरै सब पीरा', l2: 'जपत निरंतर हनुमत बीरा', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "रोग नष्ट होते हैं और सारी पीड़ा दूर होती है,", "m2": "जब वीर हनुमान जी का निरंतर जप किया जाता है।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'sage', 360, 1170, 0.82, t, { as: 'tulsidas', arms: 'cover', face: { eyes: 'sad', mouth: 'frown' } }); }, { time: 'dusk' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('forest', 'push', (ctx, t) => { const k = N.u('b05', t); MYTH.aura(ctx, 470, 620, 120 + 220 * k, t); char(ctx, 'sage', 270, 1170, 0.74, t, { as: 'tulsidas', pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'calm' } }); if (k > 0.45) char(ctx, 'hanuman', 470, 1170, 0.7, t, { flip: true, arms: 'bless', halo: true }); }, { time: 'dusk' }),
    b06: HOME({}, { arms: 'namaste', jump: false, face: { eyes: 'happy', mouth: 'smile' } }, 'boy'),
    b07: HOME({ arms: 'bless', face: { eyes: 'happy', mouth: 'grin' } }, { arms: 'up', face: { eyes: 'happy', mouth: 'grin' } }, 'mid'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'जप भी, दवा भी 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: संकट तें हनुमान छुड़ावै', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '27/43', hook: 'तुलसीदास जी की\nपीड़ा कैसे गई?', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 25, part: 27, l1: 'नासै रोग हरै सब पीरा', l2: 'जपत निरंतर हनुमत बीरा', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
