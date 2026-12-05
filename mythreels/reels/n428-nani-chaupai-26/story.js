// n428-nani-chaupai-26: Nani ki Chalisa v2, chaupai 26 (part 28/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 26, part: 28, l1: 'संकट तें हनुमान छुड़ावै', l2: 'मन क्रम बचन ध्यान जो लावै', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "हनुमान जी संकटों से छुड़ा देते हैं,", "m2": "जो मन, कर्म और वचन से उनका ध्यान करता है।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('forest', 'mid', (ctx, t) => { const k = N.u('b02', t); char(ctx, 'sita', 250, 1170, 0.78, t, { pose: 'sit', arms: k > 0.6 ? 'open' : 'cover', face: { eyes: k > 0.6 ? 'wide' : 'sad', mouth: k > 0.6 ? 'o' : 'frown' } }); char(ctx, 'hanuman', 520, 1170, 0.5, t, { flip: true, arms: 'namaste' }); if (k > 0.55) N.ring(ctx, 360, 760, 0.9, t, h.first('b02') + 3.6); }, { time: 'night' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { pose: 'sit', arms: 'namaste', halo: true, face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'sita', 250, 1170, 0.78, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 510, 1170, 0.66, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 16); }),
    b06: HOME({}, { arms: 'chin', jump: false, face: { eyes: 'half', mouth: 'calm' } }, 'boy'),
    b07: HOME({ arms: 'point' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'मन, काम, बात: तीनों सच्चे 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: सब पर राम तपस्वी राजा', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '28/43', hook: 'सीता माँ का संकट\nकैसे कटा?', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 26, part: 28, l1: 'संकट तें हनुमान छुड़ावै', l2: 'मन क्रम बचन ध्यान जो लावै', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
