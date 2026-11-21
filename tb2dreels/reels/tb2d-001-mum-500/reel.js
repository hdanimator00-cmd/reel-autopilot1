// tb2d-001-mum-500: Life is a game, level 7: get ₹500 from Mum. You vs Mum in the kitchen, Bro watching with chips.
TB2D({
  room: 'kitchen', level: 7, quest: 'GET ₹500 FROM MUM', lives: 3,
  hook: 'ONLY 1 OPTION WORKS 👀', next: 'SNEAK HOME AFTER 11 P.M.',
  meter: { label: 'SUSPICION', start: 0.3 },
  goal: { icon: '💰', unit: '₹', from: 0, to: 500, win: 1000 },
  boss: 'mum',
  cast: [
    { id: 'you', role: 'player', name: 'YOU', title: 'BROKE SINCE MONDAY', x: 172, turn: 1, mood: 'confident', arms: ['down', 'down'],
      look: { skin: '#c68a5e', hair: 'spiky', hairColor: '#1f1a17', outfit: 'tee', top: '#4f86d9', print: '🎮', pants: '#3b4a6b', shoes: '#e2453c' } },
    { id: 'mum', role: 'boss', name: 'MUM', title: 'UNDEFEATED SINCE FOREVER', emoji: '🤨', x: 548, turn: -1, mood: 'smug', arms: ['hip', 'hold'], prop: 'ladle',
      look: { skin: '#c98a5e', hair: 'bun', hairColor: '#2b1d17', outfit: 'saree', top: '#d6455d', pallu: '#f2b632', trim: '#b8322f', bindi: true, earrings: true } },
    { id: 'bro', role: 'extra', name: 'BRO', x: 360, turn: 0, mood: 'bored', arms: ['down', 'give'], prop: 'chips',
      look: { skin: '#c98b62', hair: 'short', hairColor: '#2a1e18', outfit: 'tee', top: '#3fae5a', pants: '#5a4a3b', shoes: '#2c3440' } },
  ],
});
