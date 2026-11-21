// n413-nani-chaupai-11: Nani ki Chalisa, chaupai 11 (part 13/43). Written by tools/nani_week.py, look in kit/nani.js.
KATHA((h) => {
  const N = NANI(h, { cno: 11, part: 13, l1: 'लाय सजीवन लखन जियाये', l2: 'श्रीरघुबीर हरषि उर लाये', r1: 'b01', r2: 'b05', r3: 'b08' });
  const { A, HOME, SCENE, char } = N;
  const VIB = (o) => Object.assign({ as: 'vibhishana', style: { cloth: '#2a5aaa', cloth2: '#f4c430', belly: false } }, o);
  const S = {
    h1: HOME({}, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }, 'wide'),
    b00: HOME({ arms: 'bless' }, {}, 'nani'),
    b01: SCENE('sky', 'push', (ctx, t) => { char(ctx, 'hanuman', 360, 1100 + Math.sin(t * 2) * 20, 0.8, t, { pose: 'fly', lean: 0.2, arms: 'carry', hold: 'mountain', face: { eyes: 'calm', mouth: 'smile' } }); }, { time: 'night' }),
    b02: SCENE('battle', 'mid', (ctx, t) => { char(ctx, 'lakshman', 470, 1170, 0.72, t, { lean: -1.45, face: { eyes: 'closed', mouth: 'calm' } }); char(ctx, 'rama', 230, 1170, 0.78, t, { arms: 'cover', face: { eyes: 'sad', mouth: 'frown', tears: true } }); }, { time: 'night' }),
    b03: SCENE('sky', 'wide', (ctx, t) => { const k = N.u('b03', t); char(ctx, 'hanuman', 120 + 480 * k, 1000 - Math.sin(k * Math.PI) * 200, 0.62, t, { pose: 'fly', lean: 0.5, arms: 'carry', hold: 'mountain', face: { eyes: 'happy', mouth: 'grin' } }); }, { time: 'night' }),
    b04: HOME({}, { arms: 'up', jump: true, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b05: SCENE('heaven', 'push', (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 560); char(ctx, 'rama', 300, 1170, 0.8, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 450, 1170, 0.72, t, { flip: true, arms: 'open', face: { eyes: 'happy', mouth: 'smile' } }); }),
    b06: SCENE('battle', 'wide', (ctx, t) => { char(ctx, 'lakshman', 160, 1170, 0.7, t, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'rama', 380, 1170, 0.76, t, { arms: 'open', halo: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.7, t, { flip: true, arms: 'open' }); MYTH.petals(ctx, 720, t, h.first('b06'), 20); }),
    b07: HOME({}, { arms: 'namaste', jump: false, face: { eyes: 'wide', mouth: 'o' } }, 'boy'),
    b08: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'mid'),
    end: HOME({ arms: 'bless' }, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }, 'wide'),
  };
  N.label(S.b08, 'b08', 'अपनों के लिए कुछ भी 🙏', 340, 46);
  N.label(S.end, 'end', 'अगले भाग में: रघुपति कीन्ही बहुत बड़ाई', 350, 40);
  const o2 = S.end.over; S.end.over = (ctx, W, H_, t) => { o2(ctx, W, H_, t); h.cardOn('end', -3, 'जय श्री राम 🚩', { y: 450, size: 60 })(ctx, W, H_, t); };
  return N.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '13/43', hook: 'पूरा पहाड़ ही\nउठा लाए!', gold: ['हनुमान', 'राम', 'सीता', 'लंका'],
     noSub: ["h1", "b00", "b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "end"], sound: (k, h) => NANI(h, { cno: 11, part: 13, l1: '', l2: '', r1: 'b01', r2: 'b05', r3: 'b08' }).sound(k) });
