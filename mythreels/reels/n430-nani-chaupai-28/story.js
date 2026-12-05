// n430-nani-chaupai-28: Nani ki Chalisa v2, chaupai 28 (part 30/43). Written by tools/nani_v2.py, look in kit/nani.js (cfg.v2).
KATHA((h) => {
  const N = NANI(h, { cno: 28, part: 30, l1: 'और मनोरथ जो कोई लावै', l2: 'सोइ अमित जीवन फल पावै', r1: 'b01', r2: 'b04', r3: 'b08', v2: {"m1": "जो कोई भी मनोरथ लेकर आपके पास आता है,", "m2": "उसे ऐसा फल मिलता है, जिसकी जीवन में कोई सीमा नहीं।"} });
  const { A, HOME, SCENE, char } = N;
  const S = {
    h1: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b02: SCENE('palace', 'wide', (ctx, t) => { MYTH.aura(ctx, 360, 640, 260, t); char(ctx, 'villager', 180, 1170, 0.66, t, { arms: 'namaste' }); char(ctx, 'yashoda', 360, 1170, 0.66, t, { arms: 'namaste' }); char(ctx, 'sage', 540, 1170, 0.66, t, { flip: true, arms: 'namaste' }); MYTH.petals(ctx, 720, t, h.first('b02'), 14); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); N.mandala(ctx, 360, 700, 255, t);  char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); MYTH.petals(ctx, 720, t, 0, 14); }, undefined),
    b05: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 420); MYTH.sun(ctx, 360, 420, 90, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b05'), 22); }),
    b06: HOME({}, { arms: 'up', jump: true, face: { eyes: 'happy', mouth: 'grin' } }, 'boy'),
    b07: HOME({ arms: 'point', face: { eyes: 'happy', mouth: 'grin' } }, { arms: 'cover', face: { eyes: 'closed', mouth: 'grin' } }, 'mid'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'सच्ची इच्छा + मेहनत 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: चारों जुग परताप तुम्हारा', 350, 32);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { gentle: true, series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '30/43', hook: 'मन की सच्ची इच्छा\nका फल!', gold: ['हनुमान', 'राम', 'सीता', 'लंका', 'महावीर'],
     noSub: ["h1", "b01", "b04"], sound: (k, h) => NANI(h, { cno: 28, part: 30, l1: 'और मनोरथ जो कोई लावै', l2: 'सोइ अमित जीवन फल पावै', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
