// n412-nani-chaupai-10: Nani ki Chalisa, chaupai 10 (part 12/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 10, part: 12, l1: 'भीम रूप धरि असुर सँहारे', l2: 'रामचंद्र के काज सँवारे', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('battle', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 620, 260, t); char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'hips', hold: 'gada', halo: true, face: { eyes: 'calm', mouth: 'calm' } }); }, undefined),
    b02: SCENE('battle', 'wide', (ctx, t) => { const k = N.u('b02', t); char(ctx, 'asura', 560, 1170, 0.7, t, { flip: true, arms: k > 0.5 ? 'cover' : 'fist', face: { eyes: k > 0.5 ? 'wide' : 'angry', mouth: 'o' } }); char(ctx, 'hanuman', 230, 1170, 0.6 + 0.3 * Math.min(1, k * 2), t, { arms: k > 0.5 ? 'up' : 'hips', hold: 'gada', face: { eyes: 'angry', mouth: 'shout' } }); if (k > 0.5) MYTH.shock(ctx, 420, 760, t, h.first('b02') + 1); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 260, 560); char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.7, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); }),
    b05: SCENE('court', 'wide', (ctx, t) => { char(ctx, 'lakshman', 160, 1170, 0.66, t, { arms: 'rest', hold: 'bow' }); char(ctx, 'rama', 360, 1170, 0.74, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 570, 1170, 0.66, t, { flip: true, arms: 'namaste' }); }),
    b06: SCENE('heaven', 'push', (ctx, t) => { char(ctx, 'rama', 300, 1170, 0.82, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 520, 1170, 0.55, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b06'), 18); }),
    b07: HOME({}, { arms: 'namaste', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'काम बड़ा, घमंड नहीं 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: लाय सजीवन लखन जियाये', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '12/43', hook: 'हनुमान जी का\nभीम रूप!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 10, part: 12, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
