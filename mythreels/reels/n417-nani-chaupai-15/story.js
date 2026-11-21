// n417-nani-chaupai-15: Nani ki Chalisa, chaupai 15 (part 17/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 15, part: 17, l1: 'जम कुबेर दिगपाल जहाँ ते', l2: 'कबि कोबिद कहि सके कहाँ ते', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('underworld', 'push', (ctx, t) => { char(ctx, 'yama', 360, 1170, 0.82, t, { arms: 'namaste' }); }),
    b02: SCENE('heaven', 'wide', (ctx, t) => { char(ctx, 'yama', 150, 1170, 0.62, t, { arms: 'namaste' }); char(ctx, 'kubera', 360, 1170, 0.7, t, { arms: 'namaste' }); char(ctx, 'indra', 580, 1170, 0.64, t, { flip: true, arms: 'namaste' }); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('forest', 'push', (ctx, t) => { char(ctx, 'sage', 360, 1170, 0.82, t, { pose: 'sit', arms: 'chin', face: { eyes: 'open', mouth: 'o' } }); }, { time: 'dusk' }),
    b05: SCENE('forest', 'mid', (ctx, t) => { char(ctx, 'sage', 220, 1170, 0.66, t, { pose: 'sit', arms: 'chin', face: { eyes: 'closed' } }); char(ctx, 'sage', 500, 1170, 0.66, t, { as: 'kavi', flip: true, pose: 'sit', arms: 'open', style: { cloth: '#3a6ad8' }, face: { eyes: 'wide', mouth: 'o' } }); MYTH.stars(ctx, 720, 1280, t); }, { time: 'night' }),
    b06: SCENE('space', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 600, 300, t); char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }),
    b07: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'कुछ बातें मन से मानो 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: तुम उपकार सुग्रीवहिं कीन्हा', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '17/43', hook: 'यमराज भी\nगुण गाते हैं!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 15, part: 17, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
