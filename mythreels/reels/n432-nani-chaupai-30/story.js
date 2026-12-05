// n432-nani-chaupai-30: Nani ki Chalisa v2, chaupai 30 (part 32/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 30, part: 32, l1: 'साधु संत के तुम रखवारे', l2: 'असुर निकंदन राम दुलारे', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "आप साधु और संतों के रक्षक हैं,", "m2": "असुरों का नाश करने वाले, और श्री राम के दुलारे हैं।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('forest', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, { time: 'dusk' }),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('forest', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, { time: 'day' }),
    b02: SCENE('forest', 'wide', (ctx, t) => { char(ctx, 'sage', 230, 1170, 0.76, t, { as: 'kalanemi', pose: 'sit', arms: 'bless', face: { eyes: 'half', mouth: 'grin' } }); char(ctx, 'hanuman', 520, 1170, 0.72, t, { flip: true, arms: 'namaste', face: { eyes: 'calm', mouth: 'calm' } }); }, { time: 'dusk' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('battle', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('forest', 'mid', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'asura', 230, 1170, 0.72, t, { arms: k > 0.4 ? 'cover' : 'fist', face: { eyes: k > 0.4 ? 'wide' : 'angry', mouth: k > 0.4 ? 'o' : 'grin' } }); char(ctx, 'hanuman', 510, 1170, 0.8, t, { flip: true, arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }); MYTH.shock(ctx, 360, 700, t, h.first('b05') + 1.2); }, { time: 'dusk' }),
    b06: HOME({}, { arms: 'chin', jump: false, face: { eyes: 'half', mouth: 'calm' } }, 'boy'),
    b07: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 300, 520); char(ctx, 'rama', 280, 1170, 0.82, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 500, 1170, 0.7, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b07'), 16); }),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'सच्चाई पहचानो 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: अष्ट सिद्धि नौ निधि के दाता', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '32/43', hook: 'नकली साधु बना\nराक्षस पकड़ा गया!', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 30, part: 32, l1: 'साधु संत के तुम रखवारे', l2: 'असुर निकंदन राम दुलारे', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
