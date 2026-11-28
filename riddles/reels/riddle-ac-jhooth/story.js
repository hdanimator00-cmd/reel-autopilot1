(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly } = F, { pop, txt, hatOn } = F.kit;

  const snow = (c, t) => { for (let i = 0; i < 40; i++) circ(c, 70 + (i * 97) % 230 + Math.sin(t * 2 + i) * 6, 400 + (t * (26 + i % 5 * 8) + i * 41) % 290, 3 + i % 3, '#ffffff'); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 6, s2: 4, r1: 3, r2: 9 },
    think: ['*Jhooth kaise pakda?*', 'Comment karo'], cta: ['Deewar dekhi thi?', 'Comment karo'],
    caps: { hook: ["Naukar bola *'main AC theek kar raha tha'*. Problem? *Shimla, December.*", 42], s1: ['Dopahar mein *tijori khaali*. Ghar mein sirf naukar', 44], s2: ['Inspector ne *poora kamra* dekha', 48], r1: ['*AC hai hi nahi!*', 64], r2: ['Sirf *angithi* aur *heater*. Kaunsa AC?', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 40, 380, 290, 330, 14, '#7a4a2a'); rr(c, 55, 395, 260, 300, 8, '#7fa8d8'); poly(c, [[55, 640], [130, 520], [200, 640]], '#e8f2ff'); poly(c, [[150, 660], [240, 500], [315, 660]], '#d6e6fa'); rr(c, 55, 650, 260, 45, 4, '#ffffff'); snow(c, t); line(c, [[185, 395], [185, 695]], 10, '#7a4a2a'); tag(c, 185, 735, 'SHIMLA', P.navy, 1, { size: 24 });
      rr(c, 520, 390, 160, 120, 10, '#fff6ea'); rr(c, 520, 390, 160, 36, 10, '#d12f52'); txt(c, 'DECEMBER', 600, 410, 22, '#fff'); txt(c, '❄', 600, 468, 50, '#2f6bd8');
      rr(c, 400, 600, 190, 190, 10, '#8a3d2c'); rr(c, 430, 660, 130, 130, [60, 60, 0, 0], '#1c0f14'); for (let i = 0; i < 3; i++) { const h = 50 + Math.sin(t * 9 + i * 2) * 14; poly(c, [[450 + i * 36, 785], [466 + i * 36, 785 - h], [482 + i * 36, 785]], i === 1 ? '#ffe066' : '#ef7435'); } rr(c, 385, 585, 220, 24, 6, '#a96f30');
      rr(c, 625, 700, 80, 110, 14, '#4a4a5a'); for (let i = 0; i < 4; i++) rr(c, 637, 718 + i * 22, 56, 8, 4, '#ff8a3a'); glow(c, 665, 750, 80, P.orange, 0.5);
      rr(c, 290, 790, 120, 100, 10, '#5a5a6a'); rr(c, 302, 802, 70, 76, 6, '#24242e'); rr(c, 380, 800, 52, 90, 6, '#6e7090'); txt(c, 'KHAALI', 337, 842, 18, '#ffd23f');
      critter(c, 'lion', 150, 1110, 0.48, t, { mood: id === 'think' || id === 's2' ? 'think' : 'ok', seed: 1, hat: hatOn('#2b4fb8', '★') }); tag(c, 150, 1135, 'Inspector', P.navy, 1, { size: 26 });
      if (hot) glow(c, 540, 990, 190, P.pink, 0.45); critter(c, 'monkey', 540, 1110, 0.5, t, { mood: hot ? 'scared' : 'sly', seed: 3 }); rr(c, 505, 1015, 70, 34, 8, '#e8dcc8'); tag(c, 540, 1135, 'Naukar', hot ? '#d12f52' : P.navy, 1, { size: 26 });
      if (id === 'hook' || id === 's1') bubble(c, 470, 870, 'Main AC theek|kar raha tha!', 540, 950, pop(u, 0.2), { size: 28 });
      if (id === 'r2') { tag(c, 495, 560, 'ANGITHI', '#d12f52', pop(u, 0.6), { size: 28 }); tag(c, 640, 665, 'HEATER', '#d12f52', pop(u, 1.4), { size: 26 }); tag(c, 360, 330, 'AC: KAHIN NAHI ✗', '#d12f52', pop(u, 2.6), { size: 34 }); }
    },
  });
})();
