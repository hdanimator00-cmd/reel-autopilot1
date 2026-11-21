// n421-nani-chaupai-19: Nani ki Chalisa, chaupai 19 (part 21/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 19, part: 21, l1: 'प्रभु मुद्रिका मेलि मुख माहीं', l2: 'जलधि लाँघि गये अचरज नाहीं', r1: 'b01', r2: 'b04', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('forest', 'push', (ctx, t) => { char(ctx, 'rama', 260, 1170, 0.8, t, { arms: 'point', halo: true }); char(ctx, 'hanuman', 500, 1170, 0.74, t, { flip: true, arms: 'namaste' }); N.ring(ctx, 380, 880, 0.8, t, h.first('b01') + 0.3); }),
    b02: SCENE('forest', 'push', (ctx, t) => { const k = N.u('b02', t); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'namaste', face: { eyes: 'closed', mouth: k > 0.6 ? 'puff' : 'smile' } }); if (k < 0.6) N.ring(ctx, 360, 560 + 160 * k, 0.7, t); }),
    b03: HOME({}, { arms: 'open', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b04: SCENE('ocean', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1000 + Math.sin(t * 2) * 20, 0.78, t, { pose: 'fly', lean: 0.4, arms: 'fly', face: { eyes: 'calm', mouth: 'puff' } }); }),
    b05: SCENE('ocean', 'wide', (ctx, t) => { const k = N.u('b05', t); char(ctx, 'hanuman', 100 + 520 * k, 980 - Math.sin(k * Math.PI) * 300, 0.55, t, { pose: 'fly', lean: 0.5, arms: 'fly' }); }),
    b06: SCENE('sky', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.84, t, { arms: 'hips', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); }, { time: 'day' }),
    b07: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'भरोसा हो, तो सब आसान 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: दुर्गम काज जगत के जेते', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '21/43', hook: 'मुँह में अँगूठी,\nएक छलाँग में समुद्र!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 19, part: 21, l1: '', l2: '', r1: 'b01', r2: 'b04', r3: 'b08' }).sound(k) });
