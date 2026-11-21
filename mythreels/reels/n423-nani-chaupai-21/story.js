// n423-nani-chaupai-21: Nani ki Chalisa, chaupai 21 (part 23/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 21, part: 23, l1: 'राम दुआरे तुम रखवारे', l2: 'होत न आज्ञा बिनु पैसारे', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('palace', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', hold: 'gada', face: { eyes: 'calm', mouth: 'calm' } }); }),
    b02: SCENE('palace', 'wide', (ctx, t) => { char(ctx, 'rama', 520, 1100, 0.6, t, { pose: 'sit', arms: 'bless', halo: true }); char(ctx, 'hanuman', 220, 1170, 0.78, t, { arms: 'hips', hold: 'gada' }); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('palace', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'point', hold: 'gada', face: { eyes: 'angry', mouth: 'calm' } }); }),
    b05: SCENE('palace', 'mid', (ctx, t) => { char(ctx, 'hanuman', 230, 1170, 0.8, t, { arms: 'point', hold: 'gada', face: { eyes: 'angry' } }); char(ctx, 'asura', 540, 1170, 0.68, t, { flip: true, arms: 'cover', face: { eyes: 'wide', mouth: 'o' } }); }),
    b06: HOME({}, { arms: 'point', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b07: SCENE('heaven', 'mid', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 480, 520); char(ctx, 'rama', 500, 1170, 0.76, t, { arms: 'bless', halo: true }); char(ctx, 'hanuman', 240, 1170, 0.72, t, { arms: 'namaste', halo: true }); }),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'पहले हनुमान जी 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: सब सुख लहै तुम्हारी सरना', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '23/43', hook: 'राम जी के द्वार के\nरखवाले!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 21, part: 23, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
