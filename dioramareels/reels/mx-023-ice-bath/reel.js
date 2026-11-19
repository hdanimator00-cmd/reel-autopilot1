// mx-023-ice-bath Musclyth (What Happens If… #6), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'ocean', shots: {
  hook: [{ set: 'park', who: [['big', 'shiver', 'nervous', 0, -0.4]], cam: 'mid', move: 'push', fx: 'sweat', text: [['hook', 'ICE BATH AFTER EVERY WORKOUT:\nYOUR GAINS *FREEZE*.']] }, { set: 'inside', text: [['hook', 'ICE BATH AFTER EVERY WORKOUT:\nYOUR GAINS *FREEZE*.'], ['slam', '🧊', { y: 800, size: 140 }]] }],
  promise: { set: 'park', who: [['coach', 'shrug', 'sideeye', 0, -0.4]], cam: 'mid', text: [['bounce', 'THE STUDY AT THE END 👀', { c: 'blue' }]] },
  viking: [{ set: 'park', who: [['big', 'shout', 'scream', 0, -0.4]], cam: 'low', shake: 0.02, text: [['card', 'SCREAMS 🗣️', { c: 'blue' }], ['card', 'SHIVERS 🥶', { c: 'violet', at: 0.4 }]] }, { set: 'park', who: [['big', 'flex', 'wink', 0, -0.4]], cam: 'wide', fx: 'confetti', text: [['card', 'POSTS IT 📸', { c: 'dark' }]] }],
  repair: { set: 'inside', text: [['card', 'BLOOD FLOW + REPAIR SIGNALS 🔧', { c: 'gold' }]] },
  cold: [{ set: 'stage', pal: 'ocean', gauge: [0.8, 0.2], text: [['card', 'COLD = BRAKES 🛑', { c: 'blue' }]] }, { set: 'inside', text: [['slam', 'FEWER BUILDERS', { size: 80, c: '#3ad0ff' }]] }],
  study: [{ set: 'stage', pal: 'ocean', bars: [['COOL-DOWN', 1.0, 'green'], ['ICE BATH', 0.7, 'cyan']], text: [['card', 'MUSCLE GAINED · 12 WEEKS', { c: 'dark' }]] }, { set: 'stage', pal: 'ocean', line: true, text: [['card', 'STRENGTH TOO', { c: 'red' }]] }],
  tip: { set: 'park', who: [['hero', 'thumbs', 'sideeye', 0, -0.4]], cam: 'mid', text: [['card', 'REST DAYS ✓', { c: 'green' }], ['card', 'NOT STRAIGHT AFTER LIFTING', { c: 'red', at: 0.4 }]] },
  comment: { set: 'park', who: [['big', 'point', 'smirk', 0, -0.4]], cam: 'wide', text: [['yesno', 'DO YOU ICE BATH?']] },
  loop: { set: 'park', who: [['big', 'shiver', 'nervous', 0, -0.4]], cam: 'mid', move: 'pull', text: [['card', 'GAINS FREEZING…', { c: 'dark' }]] } } });
