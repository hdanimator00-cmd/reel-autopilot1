// mx-027-100-pushups Musclyth (What Happens If… #7), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'teal', shots: {
  hook: [{ set: 'gym', who: [['hero', 'pushup', 'angry']], cam: 'low', move: 'push', text: [['hook', '100 PUSH-UPS A DAY:\nSHOULDERS OF A *90-YEAR-OLD*.']] }, { set: 'park', who: [['granny', 'walk', 'tired', 0, -0.4, 0.4]], cam: 'wide', text: [['hook', '100 PUSH-UPS A DAY:\nSHOULDERS OF A *90-YEAR-OLD*.']] }],
  promise: { set: 'gym', who: [['coach', 'slowclap', 'unimpressed']], cam: 'mid', text: [['bounce', 'THE ONE MOVE THAT FIXES IT 👀', { c: 'blue' }]] },
  start: [{ set: 'gym', who: [['hero', 'pushup', 'pain']], cam: 'low', fx: 'sweat', text: [['counter', 'DAY 1 · REPS', [0, 50]]] }, { set: 'gym', who: [['hero', 'pushup', 'smug']], cam: 'mid', text: [['counter', 'DAY 30 · REPS', [50, 100]]] }],
  chest: { set: 'office', who: [['hero', 'flex', 'evil', 0, -1.4]], cam: 'wide', text: [['card', 'CHEST FIRST INTO ROOMS 😎', { c: 'green' }]] },
  imbalance: [{ set: 'stage', pal: 'gold', bars: [['FRONT', 1.0, 'green'], ['BACK', 0.3, 'red']], text: [['card', 'PUSH-UPS TRAIN', { c: 'dark' }]] }],
  posture: [{ set: 'stage', pal: 'alarm', gauge: [0.2, 0.8], text: [['card', 'SHOULDERS PULLED FORWARD', { c: 'red' }]] }, { set: 'office', who: [['hero', 'tired', 'tired', 0, -1.4]], cam: 'mid', text: [['slam', 'HELLO, HUNCHBACK', { size: 70 }]] }],
  fix: [{ set: 'gym', who: [['hero', 'row', 'angry', 0, 0, 0.6, 'barbell']], cam: 'mid', text: [['card', 'FOR EVERY PUSH, A PULL', { c: 'green' }]] }, { set: 'bedroom', who: [['hero', 'sleep', 'sleep', 0.4]], cam: 'top', text: [['card', 'REST DAYS ✓', { c: 'blue' }], ['tick', '', { at: 0.5 }]] }],
  comment: { set: 'gym', who: [['hero', 'shrug', 'sideeye']], cam: 'wide', text: [['big', 'HOW FAR DID YOU GET?', { y: 230, size: 50 }], ['card', 'COMMENT 👇', { c: 'dark', y: 1000 }]] },
  loop: { set: 'gym', who: [['hero', 'pushup', 'angry']], cam: 'low', move: 'pull', text: [['card', '100 A DAY…', { c: 'dark' }]] } } });
