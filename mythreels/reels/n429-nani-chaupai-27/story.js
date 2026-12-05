// n429-nani-chaupai-27: Nani ki Chalisa v2, chaupai 27 (part 29/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 27, part: 29, l1: 'सब पर राम तपस्वी राजा', l2: 'तिन के काज सकल तुम साजा', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "तपस्वी राजा श्री राम सबसे श्रेष्ठ हैं,", "m2": "उनके सब काम आपने ही सँवारे।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('forest', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'namaste', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, { time: 'day' }),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('palace', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'rama', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('forest', 'wide', (ctx, t) => { char(ctx, 'lakshman', 170, 1170, 0.66, t, { hold: 'bow' }); char(ctx, 'rama', 360, 1170, 0.74, t, { arms: 'rest', hold: 'bow', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'sita', 560, 1170, 0.68, t, { flip: true, arms: 'namaste' }); }, { time: 'day' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('sky', 'wide', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'hanuman', 200 + 300 * k, 1060 - 260 * k, 0.6, t, { pose: 'fly', lean: -0.4, arms: 'fly', hold: k > 0.45 ? 'mountain' : undefined, face: { eyes: 'happy', mouth: 'smile' } }); }, { time: 'dawn' }),
    b06: HOME({}, { arms: 'open', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b07: SCENE('court', 'mid', (ctx, t) => { char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.62, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); }),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'सेवा ही सबसे बड़ा काम 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: और मनोरथ जो कोई लावै', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '29/43', hook: 'राजा होकर भी\nतपस्वी क्यों?', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 27, part: 29, l1: 'सब पर राम तपस्वी राजा', l2: 'तिन के काज सकल तुम साजा', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
