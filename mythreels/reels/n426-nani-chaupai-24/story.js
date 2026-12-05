// n426-nani-chaupai-24: Nani ki Chalisa v2, chaupai 24 (part 26/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 24, part: 26, l1: 'भूत पिसाच निकट नहिं आवै', l2: 'महाबीर जब नाम सुनावै', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "भूत और पिशाच पास नहीं आते,", "m2": "जब महावीर हनुमान जी का नाम सुनाया जाता है।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('village', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, { time: 'night' }),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('village', 'push', (ctx, t) => { N.mandala(ctx, 360, 700, 255, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }, { time: 'night' }),
    b02: SCENE('village', 'wide', (ctx, t) => { const k = N.u('b02', t); MYTH.dark(ctx, 720, 1280, 0.45 * (1 - k)); MYTH.aura(ctx, 360, 640, 120 + 260 * k, t); char(ctx, 'villager', 220, 1170, 0.72, t, { arms: 'namaste', face: { eyes: k > 0.4 ? 'happy' : 'sad', mouth: k > 0.4 ? 'smile' : 'frown' } }); char(ctx, 'hanuman', 500, 1170, 0.72, t, { flip: true, arms: 'bless', halo: true }); }, { time: 'night' }),
    b03: HOME({}, { arms: 'cover', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('village', 'mid', (ctx, t) => { const k = N.u('b05', t); N.mandala(ctx, 470, 700, 200 * k + 40, t); char(ctx, 'hanuman', 480, 1170, 0.8, t, { flip: true, arms: 'bless', hold: 'gada', halo: true }); N.nati(ctx, 220, 1170, 0.66, t, { arms: k > 0.5 ? 'namaste' : 'cover', face: { eyes: k > 0.5 ? 'happy' : 'sad', mouth: k > 0.5 ? 'smile' : 'frown' } }); }, { time: 'night' }),
    b06: HOME({}, { arms: 'up', jump: true, face: { eyes: 'happy', mouth: 'grin' } }, 'boy'),
    b07: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }, 'mid'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'डर लगे, तो जय हनुमान 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: नासै रोग हरै सब पीरा', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '26/43', hook: 'इस नाम के आगे\nकोई डर नहीं टिकता!', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 24, part: 26, l1: 'भूत पिसाच निकट नहिं आवै', l2: 'महाबीर जब नाम सुनावै', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
