// n420-nani-chaupai-18: Nani ki Chalisa, chaupai 18 (part 20/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 18, part: 20, l1: 'जुग सहस्र जोजन पर भानू', l2: 'लील्यो ताहि मधुर फल जानू', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('space', 'push', (ctx, t) => { MYTH.sun(ctx, 360, 600, 180, t); }),
    b02: SCENE('sky', 'wide', (ctx, t) => { MYTH.sun(ctx, 560, 300, 80, t); char(ctx, 'balhanuman', 230, 1170, 0.8, t, { arms: 'point', face: { eyes: 'wide', mouth: 'o', look: [0.6, -0.6] } }); }, { time: 'dawn' }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('sky', 'push', (ctx, t) => { MYTH.sun(ctx, 540, 360, 110, t); char(ctx, 'balhanuman', 300, 1100, 0.7, t, { pose: 'fly', lean: -0.4, arms: 'fly', face: { eyes: 'happy', mouth: 'grin' } }); }, { time: 'dawn' }),
    b05: SCENE('space', 'wide', (ctx, t) => { const k = N.u('b05', t); if (k < 0.8) MYTH.sun(ctx, 560 - 160 * k, 320 + 200 * k, 90 * (1 - k * 0.9), t); char(ctx, 'balhanuman', 160 + 260 * k, 1150 - 500 * k, 0.6, t, { pose: 'fly', lean: -0.6, arms: 'fly', face: { eyes: 'happy', mouth: k > 0.8 ? 'puff' : 'grin' } }); }),
    b06: HOME({}, { arms: 'belly', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b07: SCENE('heaven', 'push', (ctx, t) => { MYTH.aura(ctx, 360, 640, 260, t); char(ctx, 'balhanuman', 360, 1170, 0.86, t, { arms: 'up', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); }),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'हिम्मत हो, तो कुछ दूर नहीं 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: प्रभु मुद्रिका मेलि मुख माहीं', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '20/43', hook: 'सूरज को\nफल समझ लिया!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 18, part: 20, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
