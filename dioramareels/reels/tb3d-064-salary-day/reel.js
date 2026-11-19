// tb3d-064-salary-day Thought Bubble 3D (k.tb template): Salary day lasts 4 minutes 💸
STORY((k) => k.tb({ hook: "SALARY DAY LASTS\n*4 MINUTES*.", tag: 'SEND TO SOMEONE WAITING FOR SALARY 👇', punch: { sky: '#b8ff9a' }, cast: { you: { body: 'm', look: 'd' }, phone: { ghost: true } },
  sets: { off: { type: 'office', at: { you: [0, -0.9, 0], phone: [1.3, 0.8, -0.6] }, props: [['desk', 0, 0, -0.35, 0]] } },
  shots: { hook: { set: 'off', noBubble: true, counter: ['BALANCE', '₹ 85,000'] }, gone: { set: 'off', counter: ['BALANCE', (u) => '₹ ' + Math.round(85000 * (1 - u) + 42 * u).toLocaleString()] },
  twist: { set: 'off', counter: ['BALANCE', '₹ 42'], boom: ['💀', 0.6] } } }), { assets: [...(window.TB_ASSETS || []), 'mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/male-d', 'mini/male-e', 'mini/male-f', 'mini/female-a', 'mini/female-b', 'mini/female-c', 'mini/female-d', 'mini/female-e', 'mini/female-f', 'humans/ual1'] });
