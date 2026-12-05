// n425-nani-chaupai-23: Nani ki Chalisa v2, chaupai 23 (part 25/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 23, part: 25, l1: 'आपन तेज सम्हारो आपै', l2: 'तीनों लोक हाँक तें काँपै', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "अपने तेज को आप ही सँभाल सकते हैं।", "m2": "आपकी एक हाँक से तीनों लोक काँप उठते हैं।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('battle', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'up', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('sky', 'wide', (ctx, t) => { MYTH.sun(ctx, 360, 380, 120, t); MYTH.aura(ctx, 360, 760, 300, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'up', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); }, { time: 'day' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('battle', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('battle', 'wide', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'asura', 190, 1170, 0.66, t, { arms: k > 0.3 ? 'cover' : 'fist', face: { eyes: k > 0.3 ? 'wide' : 'angry', mouth: k > 0.3 ? 'o' : 'frown' } }); char(ctx, 'hanuman', 500, 1170, 0.8, t, { flip: true, arms: 'fist', hold: 'gada', halo: true, face: { eyes: 'angry', mouth: 'shout' } }); MYTH.shock(ctx, 500, 640, t, h.first('b05')); }),
    b06: HOME({}, { arms: 'namaste', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b07: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 260, 560); char(ctx, 'rama', 250, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'hanuman', 510, 1170, 0.66, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); }),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'ताक़त के साथ संयम 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: भूत पिसाच निकट नहिं आवै', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '25/43', hook: 'एक हुंकार और\nतीनों लोक काँपे!', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 23, part: 25, l1: 'आपन तेज सम्हारो आपै', l2: 'तीनों लोक हाँक तें काँपै', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
