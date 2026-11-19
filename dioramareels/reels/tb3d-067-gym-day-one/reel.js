// tb3d-067-gym-day-one Thought Bubble 3D (k.tb template): Day 1 at the gym vs Day 2 🏋️
STORY((k) => k.tb({ hook: "DAY 1 AT THE GYM\nVS *DAY 2*.", tag: 'SEND TO WHO QUITS ON DAY 2 👇', punch: { sky: '#ff8ab8' }, cast: { neha: { body: 'f', look: 'b' }, trainer: { body: 'm', look: 'c' } },
  sets: { gym: { type: 'gym', at: { neha: [-0.6, 0.7, 0.3], trainer: [0.6, 0.2, -0.4] } } },
  shots: { hook: { set: 'gym', noBubble: true, cam: 'two', counter: ['DAY', '1 💪'] }, train: { set: 'gym', counter: ['SQUATS', (u) => '' + Math.round(u * 100)] }, day2: { set: 'gym', counter: ['DAY', '2 🥲'] },
  twist: { set: 'gym', boom: ['🦵', 0.4] } } }), { assets: [...(window.TB_ASSETS || []), 'mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/male-d', 'mini/male-e', 'mini/male-f', 'mini/female-a', 'mini/female-b', 'mini/female-c', 'mini/female-d', 'mini/female-e', 'mini/female-f', 'humans/ual1'] });
