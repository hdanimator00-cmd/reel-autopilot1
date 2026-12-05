// n431-nani-chaupai-29: Nani ki Chalisa v2, chaupai 29 (part 31/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 29, part: 31, l1: 'चारों जुग परताप तुम्हारा', l2: 'है परसिद्ध जगत उजियारा', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "चारों युगों में आपका प्रताप है,", "m2": "जो पूरे जगत में प्रसिद्ध है और उसे उजाला देता है।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('battle', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('space', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'up', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('battle', 'wide', (ctx, t) => { char(ctx, 'arjuna', 300, 1170, 0.78, t, { hold: 'bow', arms: 'rest', face: { eyes: 'calm', mouth: 'calm' } }); MYTH.aura(ctx, 530, 420, 140, t); char(ctx, 'hanuman', 530, 640, 0.34, t, { flip: true, arms: 'hips', halo: true }); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t); MYTH.sun(ctx, 360, 360, 80, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'hanuman', 240, 1170, 0.78, t, { pose: 'sit', arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'bhima', 510, 1170, 0.78, t, { flip: true, arms: 'namaste', hold: 'gada', face: { eyes: 'wide', mouth: 'smile' } }); }, { time: 'day' }),
    b06: HOME({}, { arms: 'chin', jump: false, face: { eyes: 'half', mouth: 'calm' } }, 'boy'),
    b07: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'wide', mouth: 'o' } }, 'mid', (ctx, t) => { MYTH.aura(ctx, 360, 520, 160, t); }),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'अच्छाई हर युग में 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: साधु संत के तुम रखवारे', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '31/43', hook: 'महाभारत में भी\nहनुमान जी थे!', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 29, part: 31, l1: 'चारों जुग परताप तुम्हारा', l2: 'है परसिद्ध जगत उजियारा', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
