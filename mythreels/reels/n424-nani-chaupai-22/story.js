// n424-nani-chaupai-22: Nani ki Chalisa, chaupai 22 (part 24/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 22, part: 24, l1: 'सब सुख लहै तुम्हारी सरना', l2: 'तुम रच्छक काहू को डर ना', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'cover', face: { eyes: 'sad', mouth: 'frown' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }),
    b02: SCENE('village', 'wide', (ctx, t) => { MYTH.aura(ctx, 360, 560, 260, t); char(ctx, 'villager', 220, 1170, 0.74, t, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'yashoda', 500, 1170, 0.72, t, { flip: true, arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); MYTH.petals(ctx, 720, t, h.first('b02'), 18); }, { time: 'day' }),
    b03: HOME({}, { arms: 'cover', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('village', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 560, 300, t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', halo: true }); }, { time: 'night' }),
    b05: SCENE('village', 'mid', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'hanuman', 470, 1170, 0.84, t, { arms: 'bless', hold: 'gada', halo: true }); N.nati(ctx, 230, 1170, 0.66, t, { arms: k > 0.5 ? 'up' : 'cover', face: { eyes: k > 0.5 ? 'happy' : 'sad', mouth: k > 0.5 ? 'smile' : 'frown' } }); MYTH.dark(ctx, 720, 1280, 0.3 * (1 - k)); }, { time: 'night' }),
    b06: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b07: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }, 'mid'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'जय हनुमान, डर नहीं 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: आपन तेज सम्हारो आपै', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '24/43', hook: 'जिसके रक्षक हनुमान,\nउसे किसका डर?', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 22, part: 24, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
