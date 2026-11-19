// mx-002-steroid-heart Musclyth (Steroids: The Truth #1), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'violet', shots: {
  hook: [{ set: 'gym', who: [['big', 'flex', 'smug']], cam: 'mid', move: 'push', text: [['hook', 'YOUR ARMS GOT BIGGER.\nSO DID YOUR *HEART*.']] }, { set: 'gym', who: [['big', 'flex', 'smug']], cam: 'close', xray: 0.7, glow: ['chest'], move: 'orbit', text: [['hook', 'YOUR ARMS GOT BIGGER.\nSO DID YOUR *HEART*.']] }],
  promise: { set: 'gym', who: [['hero', 'point', 'talk'], ['skinny', 'shock', 'shock']], cam: 'wide', text: [['bounce', 'THE PART GYMS NEVER POST 👀', { c: 'red' }]] },
  arms: [{ set: 'gym', who: [['big', 'curl', 'smug', 0, 0, 0.3, 'dumbbell']], cam: 'mid', text: [['card', 'MUSCLE GROWTH ↑↑', { c: 'green' }]] }, { set: 'stage', pal: 'lime', bars: [['TRAINING', 0.45, 'cyan'], ['+ STEROIDS', 1.0, 'green']], text: [['card', 'FASTER THAN TRAINING EVER COULD', { c: 'dark' }]] }],
  heart: [{ set: 'stage', pal: 'magenta', organ: 'heart', text: [['slam', 'YOUR HEART IS A MUSCLE', { size: 70, c: '#ffffff' }]] }, { set: 'stage', pal: 'magenta', heartChar: 'idle', face: 'panic', text: [['card', 'IT LISTENS 👂', { c: 'red' }]] }],
  walls: [{ set: 'stage', pal: 'gold', rings: true, text: [['card', 'THICK + STIFF WALLS', { c: 'red' }]] }, { set: 'stage', pal: 'alarm', gauge: [0.8, 0.25], text: [['card', 'PUMP POWER ↓', { c: 'red' }]] }],
  study: [{ set: 'stage', pal: 'ocean', bars: [['NATURAL', 1.0, 'cyan'], ['STEROIDS', 0.7, 'red']], text: [['card', 'BLOOD PUMPED PER BEAT', { c: 'dark' }]] }, { set: 'stage', pal: 'alarm', artery: [0, 0.8], text: [['slam', 'MORE PLAQUE', { size: 80 }]] }],
  mirror: [{ set: 'gym', who: [['big', 'flex', 'smug']], cam: 'close', move: 'orbit', text: [['card', 'MIRROR: HERO 🦸', { c: 'green' }]] }, { set: 'stage', pal: 'lime', heartChar: 'old', text: [['card', 'SCAN: RETIREMENT HOME 👴', { c: 'red' }]] }],
  comment: { set: 'gym', who: [['hero', 'headshake', 'talk'], ['big', 'flex', 'smug', 0.9, -0.4]], cam: 'wide', text: [['yesno', 'WORTH IT?']] },
  loop: { set: 'gym', who: [['big', 'flex', 'smug']], cam: 'mid', move: 'pull', text: [['card', 'YOUR ARMS GOT BIGGER…', { c: 'dark' }]] } } });
