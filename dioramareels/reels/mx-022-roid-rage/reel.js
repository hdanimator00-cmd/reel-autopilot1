// mx-022-roid-rage Musclyth (Steroids: The Truth #6), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'alarm', shots: {
  hook: [{ set: 'gym', who: [['big', 'shout', 'scream']], cam: 'mid', move: 'push', shake: 0.015, text: [['hook', 'ROID RAGE: REAL, OR\nJUST A *JERK*?']] }, { set: 'gym', who: [['big', 'headshake', 'eyeroll'], ['skinny', 'shiver', 'nervous', 0.9, -0.4]], cam: 'wide', text: [['hook', 'ROID RAGE: REAL, OR\nJUST A *JERK*?']] }],
  promise: { set: 'gym', who: [['coach', 'point', 'smirk']], cam: 'mid', text: [['bounce', 'THE ANSWER IS BOTH 👀', { c: 'red' }]] },
  test: [{ set: 'office', who: [['doctor', 'talk', 'talk', -0.5, -1.6], ['big', 'idle', 'smirk', 0.5, -1.4]], cam: 'wide', text: [['card', 'HIGH-DOSE TESTOSTERONE', { c: 'red' }]] }, { set: 'stage', pal: 'violet', props: ['vial', 'vial'], text: [['card', 'OR A FAKE SHOT · NOBODY KNEW', { c: 'dark' }]] }],
  most: { set: 'stage', pal: 'lime', donut: 0.84, text: [['card', 'MOST: BARELY CHANGED', { c: 'green' }]] },
  few: [{ set: 'stage', pal: 'alarm', gauge: [0.3, 1.0], text: [['card', 'A FEW', { c: 'dark' }]] }, { set: 'gym', who: [['big', 'shout', 'scream']], cam: 'low', shake: 0.03, fx: 'sparks', text: [['slam', 'AGGRESSIVE / MANIC', { size: 66 }]] }],
  roulette: { set: 'lair', who: [['big', 'idle', 'shock', 0, -0.8], ['banker', 'point', 'smug', 0.9, -0.6]], cam: 'wide', text: [['slam', 'ROULETTE 🎰', { size: 90, c: '#ffd23f' }], ['card', 'WHICH MAN ARE YOU?', { c: 'dark', at: 0.4 }]] },
  jerk: { set: 'gym', who: [['big', 'flex', 'evil'], ['woman', 'facepalm', 'eyeroll', 0.9, -0.4]], cam: 'wide', text: [['card', 'JERK BEFORE? STILL A JERK.', { c: 'dark' }]] },
  comment: { set: 'gym', who: [['hero', 'slowclap', 'unimpressed']], cam: 'wide', text: [['big', 'REAL OR EXCUSE?', { y: 230 }], ['card', 'COMMENT WHICH 👇', { c: 'dark', y: 1000 }]] },
  loop: { set: 'gym', who: [['big', 'shout', 'scream']], cam: 'mid', move: 'pull', text: [['card', 'ROID RAGE…', { c: 'dark' }]] } } });
