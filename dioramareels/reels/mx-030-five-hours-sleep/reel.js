// mx-030-five-hours-sleep Musclyth (What Happens If… #8), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'violet', shots: {
  hook: [{ set: 'bedroom', who: [['hero', 'tired', 'tired', 0, -0.6]], cam: 'mid', move: 'push', text: [['hook', 'SLEEP 5 HOURS + LIFT?\nMUSCLES WORK *FOR NOTHING*.']] }, { set: 'gym', who: [['hero', 'curl', 'tired']], cam: 'wide', text: [['hook', 'SLEEP 5 HOURS + LIFT?\nMUSCLES WORK *FOR NOTHING*.']] }],
  promise: { set: 'bedroom', who: [['hero', 'shock', 'shock', 0, -0.6]], cam: 'close', text: [['bounce', 'THE DIET STUDY IS BRUTAL 👀', { c: 'violet' }]] },
  grind: [{ set: 'gym', who: [['hero', 'deadlift', 'pain']], cam: 'mid', text: [['card', 'TRAINS AT 6 AM', { c: 'dark' }]] }, { set: 'bedroom', who: [['hero', 'sit', 'tired', 0, -0.6]], cam: 'mid', text: [['card', 'SLEEPS AT 1 AM 📱', { c: 'violet' }]] }],
  synth: [{ set: 'stage', pal: 'gold', bars: [['SLEPT', 1.0, 'green'], ['NO SLEEP', 0.82, 'red']], text: [['card', 'MUSCLE BUILDING −18%', { c: 'red' }]] }],
  cortisol: { set: 'stage', pal: 'alarm', gauge: [0.4, 0.9], text: [['slam', 'CORTISOL ↑', { size: 80 }], ['card', 'BREAKS MUSCLE DOWN', { c: 'red', at: 0.5 }]] },
  diet: [{ set: 'stage', pal: 'teal', bars: [['8.5 H SLEEP', 1.0, 'cyan'], ['5.5 H SLEEP', 1.0, 'violet']], text: [['card', 'SAME WEIGHT LOST', { c: 'dark' }]] }],
  twist: [{ set: 'stage', pal: 'alarm', bars: [['FAT LOST', 0.45, 'gold'], ['MUSCLE LOST', 0.9, 'red']], text: [['slam', 'MORE MUSCLE, LESS FAT', { size: 60 }]] }, { set: 'gym', who: [['hero', 'flex', 'cry']], cam: 'close', text: [['card', 'SHORT SLEEPERS 😬', { c: 'red' }]] }],
  tip: { set: 'bedroom', who: [['hero', 'sleep', 'sleep', 0, -0.6]], cam: 'wide', text: [['card', 'DARK ROOM + 7 HOURS ✓', { c: 'green' }], ['tick', '']] },
  comment: { set: 'bedroom', who: [['hero', 'slowclap', 'unimpressed', 0, -0.6]], cam: 'wide', text: [['big', 'HOW MANY HOURS?', { y: 230 }], ['card', 'COMMENT BELOW 👇', { c: 'dark', y: 1000 }]] },
  loop: { set: 'bedroom', who: [['hero', 'tired', 'tired', 0, -0.6]], cam: 'mid', move: 'pull', text: [['card', 'FOR NOTHING…', { c: 'dark' }]] } } });
