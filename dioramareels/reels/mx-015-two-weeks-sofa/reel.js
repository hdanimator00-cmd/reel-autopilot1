// mx-015-two-weeks-sofa Musclyth (What Happens If… #4), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'violet', shots: {
  hook: [{ set: 'apartment', who: [['hero', 'sit', 'happy', 0.4, -2.2]], cam: 'mid', move: 'push', text: [['hook', '2 WEEKS ON THE SOFA:\nYOUR LEGS *EAT THEMSELVES*.']] }, { set: 'inside', text: [['hook', '2 WEEKS ON THE SOFA:\nYOUR LEGS *EAT THEMSELVES*.']] }],
  promise: { set: 'apartment', who: [['hero', 'sit', 'shock', 0.4, -2.2]], cam: 'close', text: [['bounce', 'DAY 5 IS WHERE IT STARTS 👀', { c: 'violet' }]] },
  sofa: [{ set: 'apartment', who: [['hero', 'sit', 'happy', 0.4, -2.2]], cam: 'wide', text: [['counter', 'SEASONS', [1, 12]]] }, { set: 'apartment', who: [['hero', 'sleep', 'sleep', 0.4, -2.3]], cam: 'top', text: [['card', 'WILL NOT MOVE 🛋️', { c: 'dark' }]] }],
  signal: { set: 'stage', pal: 'teal', gauge: [0.8, 0.05], text: [['card', 'STEPS: 0', { c: 'red' }], ['card', 'NO REASON TO STAY', { c: 'dark', at: 0.5 }]] },
  eat: [{ set: 'inside', text: [['card', 'BREAKDOWN > BUILDING', { c: 'red' }]] }, { set: 'stage', pal: 'alarm', bars: [['BUILD', 0.5, 'green'], ['BREAK DOWN', 1.0, 'red']], text: [['slam', 'SPARE PARTS 🔩', { size: 80 }]] }],
  study: [{ set: 'stage', pal: 'violet', bars: [['DAY 0', 1.0, 'cyan'], ['DAY 5', 0.95, 'gold'], ['DAY 14', 0.9, 'red']], text: [['card', 'THIGH MUSCLE (YOUNG MEN)', { c: 'dark' }]] }, { set: 'apartment', who: [['hero', 'shiver', 'nervous', 0.4, -2.2]], cam: 'legs', text: [['counter', 'DAYS', [5, 14]]] }],
  older: { set: 'park', who: [['granny', 'walk', 'tired', 0, -0.4, 0.4]], cam: 'wide', text: [['card', 'OLDER? HARDER TO REBUILD', { c: 'red' }]] },
  tip: [{ set: 'park', who: [['hero', 'walk', 'happy', 0, -0.4, 0.4]], cam: 'wide', text: [['card', 'STILL WALK 🚶', { c: 'green' }]] }, { set: 'gym', who: [['hero', 'curl', 'happy', 0, 0, 0.2, 'dumbbell']], cam: 'mid', text: [['card', 'MOVE WHAT CAN MOVE ✓', { c: 'green' }], ['tick', '', { at: 0.5 }]] }],
  comment: { set: 'apartment', who: [['hero', 'point', 'smirk', 0, -1.6]], cam: 'wide', text: [['big', 'LONGEST BREAK?', { y: 230 }], ['card', 'COMMENT THE WEEKS 👇', { c: 'dark', y: 1000 }]] },
  loop: { set: 'apartment', who: [['hero', 'sit', 'happy', 0.4, -2.2]], cam: 'mid', move: 'pull', text: [['card', '2 WEEKS ON THE SOFA…', { c: 'dark' }]] } } });
