// mx-017-ibuprofen-gains Musclyth (Your Body on Drugs #4), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'teal', shots: {
  hook: [{ set: 'apartment', who: [['hero', 'eat', 'pain', 0, -1.6, 0, 'pills']], cam: 'mid', move: 'push', text: [['hook', 'THAT PAINKILLER MIGHT\nBE *MUGGING* YOUR GAINS.']] }, { set: 'city', who: [['detective', 'point', 'angry', -0.6, 0.2], ['hero', 'shock', 'shock', 0.5, 0.4]], cam: 'wide', text: [['hook', 'THAT PAINKILLER MIGHT\nBE *MUGGING* YOUR GAINS.']] }],
  promise: { set: 'apartment', who: [['hero', 'idle', 'shock', 0, -1.6, 0, 'pills']], cam: 'close', text: [['bounce', 'THE DOSE THAT MATTERS 👀', { c: 'blue' }]] },
  sore: [{ set: 'gym', who: [['hero', 'squat', 'angry', 0, 0, 0.2, 'barbell']], cam: 'low', text: [['card', 'LEG DAY ✓', { c: 'green' }]] }, { set: 'apartment', who: [['hero', 'tired', 'pain', 0, -1.6]], cam: 'mid', text: [['card', 'STAIRS: THE ENEMY 😩', { c: 'red' }]] }],
  swell: [{ set: 'inside', text: [['card', 'SORENESS = BUILDERS ARRIVING 🔧', { c: 'gold' }]] }],
  block: [{ set: 'stage', pal: 'alarm', props: ['pills'], text: [['card', 'ANTI-INFLAMMATORY', { c: 'dark' }]] }, { set: 'inside', text: [['slam', 'BUILDERS TURNED AWAY ⛔', { size: 60 }]] }],
  study: { set: 'stage', pal: 'teal', bars: [['LOW DOSE', 1.0, 'green'], ['HIGH IBUPROFEN', 0.5, 'red']], text: [['card', 'MUSCLE GROWTH IN 8 WEEKS', { c: 'dark' }]] },
  dose: [{ set: 'office', who: [['doctor', 'thumbs', 'sideeye', 0, -1.6]], cam: 'mid', text: [['card', 'SOMETIMES, NORMAL DOSE: OK', { c: 'green' }]] }, { set: 'office', who: [['doctor', 'headshake', 'eyeroll', 0, -1.6]], cam: 'close', text: [['card', 'DAILY + HIGH + JUST SORENESS', { c: 'red' }], ['cross', '', { at: 0.5 }]] }],
  tip: { set: 'park', who: [['hero', 'walk', 'happy', 0, -0.4, 0.4]], cam: 'wide', text: [['card', 'WALK · SLEEP · PROTEIN', { c: 'green' }], ['card', 'REAL PAIN? ASK A DOCTOR', { c: 'blue', at: 0.5 }]] },
  comment: { set: 'apartment', who: [['hero', 'shrug', 'sideeye', 0, -1.6]], cam: 'wide', text: [['yesno', 'PAINKILLERS FOR SORENESS?']] },
  loop: { set: 'apartment', who: [['hero', 'eat', 'pain', 0, -1.6, 0, 'pills']], cam: 'mid', move: 'pull', text: [['card', 'MUGGING YOUR GAINS…', { c: 'dark' }]] } } });
