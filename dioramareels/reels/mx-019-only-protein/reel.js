// mx-019-only-protein Musclyth (What Happens If… #5), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'sunset', shots: {
  hook: [{ set: 'kitchen', who: [['big', 'eat', 'happy', 0, -1.6, 0, 'chicken']], cam: 'mid', move: 'push', text: [['hook', 'ONLY PROTEIN, 30 DAYS:\nYOU *STARVE* ON A FULL PLATE.']] }, { set: 'kitchen', who: [['big', 'tired', 'tired', 0, -1.6]], cam: 'close', text: [['hook', 'ONLY PROTEIN, 30 DAYS:\nYOU *STARVE* ON A FULL PLATE.']] }],
  promise: { set: 'kitchen', who: [['skinny', 'slowclap', 'unimpressed', -0.5, -1.6], ['big', 'eat', 'happy', 0.5, -1.7, 0, 'chicken']], cam: 'wide', text: [['bounce', 'EXPLORERS NAMED IT 👀', { c: 'gold' }]] },
  plan: [{ set: 'kitchen', who: [['big', 'eat', 'happy', 0, -1.6, 0, 'chicken']], cam: 'mid', text: [['counter', 'DAY', [1, 2]], ['card', '🍗 CHICKEN', { c: 'gold', at: 0.4 }]] }, { set: 'kitchen', who: [['big', 'dance', 'shock', 0, -1.6]], cam: 'wide', text: [['counter', 'DAY', [2, 3]], ['slam', 'BAWK BAWK 🐔', { size: 80, c: '#ffd23f', at: 0.4 }]] }],
  liver: [{ set: 'stage', pal: 'gold', organ: 'liver', text: [['card', 'LIVER: PROTEIN → ENERGY', { c: 'gold' }]] }, { set: 'stage', pal: 'alarm', gauge: [0.5, 1.0], text: [['slam', 'OVERWHELMED', { size: 80 }]] }],
  starve: [{ set: 'stage', pal: 'teal', donut: 0.95, text: [['card', 'NO FAT · NO CARBS', { c: 'red' }]] }, { set: 'kitchen', who: [['big', 'faint', 'dead', 0, -1.6]], cam: 'wide', text: [['card', 'HUNGRY · WEAK · SICK 🤢', { c: 'red' }]] }],
  name: { set: 'park', who: [['detective', 'shrug', 'sideeye', 0, -0.4]], cam: 'mid', text: [['slam', 'RABBIT STARVATION 🐇', { size: 64, c: '#ffffff' }]] },
  tip: { set: 'stage', pal: 'lime', props: ['chicken', 'rice', 'apple', 'eggs'], text: [['card', 'PROTEIN + FATS + CARBS ✓', { c: 'green' }], ['tick', '', { at: 0.6 }]] },
  comment: { set: 'kitchen', who: [['big', 'point', 'smirk', 0, -1.6]], cam: 'wide', text: [['yesno', '30 DAYS OF CHICKEN?']] },
  loop: { set: 'kitchen', who: [['big', 'eat', 'happy', 0, -1.6, 0, 'chicken']], cam: 'mid', move: 'pull', text: [['card', 'STARVING ON A FULL PLATE…', { c: 'dark' }]] } } });
