// mx-021-vape-mango Musclyth (Your Body on Drugs #5), kit mbright.js MX.reel template. Narrator only.
MX.reel({ pal: 'magenta', shots: {
  hook: [{ set: 'city', who: [['you', 'drink', 'happy', 0.6, 0.4, 0, 'vape']], cam: 'mid', move: 'push', fx: 'smoke', text: [['hook', 'YOUR VAPE TASTES LIKE MANGO.\nYOUR *VESSELS* TASTE NICOTINE.']] }, { set: 'stage', pal: 'magenta', artery: [0, 0.6], text: [['hook', 'YOUR VAPE TASTES LIKE MANGO.\nYOUR *VESSELS* TASTE NICOTINE.']] }],
  promise: { set: 'city', who: [['you', 'shock', 'shock', 0.6, 0.4]], cam: 'close', text: [['bounce', 'THE PART WITH NO NICOTINE 👀', { c: 'pink' }]] },
  puff: [{ set: 'city', who: [['you', 'drink', 'happy', 0.6, 0.4, 0, 'vape']], cam: 'face', fx: 'smoke', text: [['card', '🥭 MANGO ICE', { c: 'gold' }]] }, { set: 'city', who: [['you', 'celebrate', 'starry', 0.6, 0.4]], cam: 'wide', fx: 'smoke', text: [['card', 'CLOUD SIZE: BUS 🚌', { c: 'dark' }]] }],
  nicotine: [{ set: 'stage', pal: 'alarm', heartChar: 'panic', text: [['card', 'IN SECONDS ⏱️', { c: 'dark' }]] }, { set: 'stage', pal: 'alarm', gauge: [0.3, 0.75], text: [['card', 'HEART RATE ↑ · BP ↑', { c: 'red' }]] }],
  squeeze: [{ set: 'stage', pal: 'magenta', artery: [0.2, 0.85], text: [['slam', 'VESSELS SQUEEZED', { size: 70 }]] }, { set: 'gym', who: [['you', 'tired', 'tired']], cam: 'mid', text: [['card', 'LESS BLOOD TO MUSCLES', { c: 'red' }]] }],
  study: { set: 'stage', pal: 'violet', bars: [['BEFORE', 1.0, 'cyan'], ['AFTER 1 VAPE', 0.66, 'red']], text: [['card', 'NO NICOTINE AT ALL', { c: 'dark' }], ['card', 'VESSELS OPEN LESS', { c: 'red', at: 0.4 }]] },
  gym: { set: 'apartment', who: [['you', 'tired', 'tired', 0, -1.6]], cam: 'wide', text: [['card', 'STAIRS = MOUNTAIN 🏔️', { c: 'dark' }]] },
  comment: { set: 'city', who: [['you', 'shrug', 'sideeye', 0.6, 0.4]], cam: 'wide', text: [['big', 'VAPE, QUIT OR NEVER?', { y: 230, size: 50 }], ['card', 'COMMENT WHICH 👇', { c: 'dark', y: 1000 }]] },
  loop: { set: 'city', who: [['you', 'drink', 'happy', 0.6, 0.4, 0, 'vape']], cam: 'mid', move: 'pull', fx: 'smoke', text: [['card', 'MANGO…', { c: 'dark' }]] } } });
