// tb3d-063-ac-war Thought Bubble 3D (k.tb template): Dad vs the AC remote ❄️📺
STORY((k) => k.tb({ hook: "DAD VS\nTHE *AC REMOTE*.", tag: 'SEND TO WHO CONTROLS YOUR AC 👇', punch: { sky: '#a0e8ff' }, cast: { kid: { body: 'm', look: 'c' }, dad: { body: 'm', look: 'f' } },
  sets: { bed: { type: 'bedroom', at: { kid: [0.3, -0.6, 0.2, 0.62], dad: [1.4, 0.6, -0.4] }, props: [['remote', 0.9, 0.62, 0.2, 0]] } },
  shots: { hook: { set: 'bed', noBubble: true, cam: 'two', counter: ['AC', '24°'] }, night: { set: 'bed', counter: ['AC', '18° ❄️'] }, bill: { set: 'bed', card: '💸 BILL!!', cardBg: '#d8504a' },
  twist: { set: 'bed', counter: ['AC', '16° 🥶'], boom: ['😴', 0.7] } } }), { assets: [...(window.TB_ASSETS || []), 'mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/male-d', 'mini/male-e', 'mini/male-f', 'mini/female-a', 'mini/female-b', 'mini/female-c', 'mini/female-d', 'mini/female-e', 'mini/female-f', 'humans/ual1'] });
