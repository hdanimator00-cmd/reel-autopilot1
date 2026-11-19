// mx-026-stopping-steroids Musclyth (Steroids: The Truth #7), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'violet', shots: {
  hook: [{ set: 'gym', who: [['big', 'celebrate', 'starry']], cam: 'mid', move: 'push', fx: 'confetti', text: [['hook', 'STARTING STEROIDS: *SUPERHERO*.']] }, { set: 'apartment', who: [['big', 'sit', 'tired', 0.4, -2.2]], cam: 'wide', text: [['hook', 'STOPPING: NO REASON\nTO LEAVE THE *SOFA*.']] }],
  promise: { set: 'lair', who: [['banker', 'idle', 'unimpressed', 0, -0.8]], cam: 'mid', text: [['bounce', 'THE REAL VILLAIN 👀', { c: 'red' }]] },
  start: [{ set: 'gym', who: [['big', 'bench', 'angry', 0, 0, 0, 'barbell']], cam: 'mid', text: [['counter', 'WEEK', [0, 1]], ['card', 'STRONGER ⬆', { c: 'green', at: 0.4 }]] }, { set: 'park', who: [['big', 'run', 'happy', 0, -0.4, 0.4]], cam: 'wide', text: [['card', 'UNSTOPPABLE 🎬', { c: 'gold' }]] }],
  stop: [{ set: 'stage', pal: 'alarm', gauge: [0.9, 0.05], text: [['card', 'OWN TESTOSTERONE: OFF', { c: 'red' }]] }, { set: 'office', who: [['ceo', 'sit', 'sleep', 0.95, -0.4, -1.4]], cam: 'mid', text: [['card', 'FACTORY: CLOSED 🔒', { c: 'dark' }]] }],
  crash: [{ set: 'apartment', who: [['big', 'tired', 'tired', 0, -1.6]], cam: 'mid', text: [['battery', 'DRIVE', [1, 0.1]], ['card', 'TIRED · FLAT · NO DRIVE', { c: 'red' }]] }, { set: 'stage', pal: 'violet', line: true, text: [['card', 'GAINS MELTING 📉', { c: 'dark' }]] }],
  months: { set: 'apartment', who: [['big', 'sit', 'tired', 0.4, -2.2]], cam: 'wide', text: [['counter', 'MONTHS', [1, 12]]] },
  trap: [{ set: 'stage', pal: 'alarm', props: ['vial'], text: [['card', 'BACK ON… TO FEEL NORMAL', { c: 'red' }]] }, { set: 'lair', who: [['banker', 'celebrate', 'evil', 0, -0.8]], cam: 'wide', text: [['slam', 'THE TRAP 🪤', { size: 100 }]] }],
  comment: { set: 'gym', who: [['hero', 'point', 'smirk']], cam: 'wide', text: [['big', 'STARTING OR STOPPING?', { y: 230, size: 50 }], ['card', 'COMMENT WHICH 👇', { c: 'dark', y: 1000 }]] },
  loop: { set: 'gym', who: [['big', 'celebrate', 'starry']], cam: 'mid', move: 'pull', text: [['card', 'SUPERHERO…', { c: 'dark' }]] } } });
