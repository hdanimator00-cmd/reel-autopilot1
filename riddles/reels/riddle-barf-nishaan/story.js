(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, line } = F, { pop } = F.kit;
  const SNOW = '#f4f8ff';
  const prints = (c, hot) => { for (let i = 0; i < 7; i++) { const x = 360 + Math.sin(i) * 14, y = 1220 - i * 70; circ(c, x - 12, y, 11, hot ? '#d12f52' : '#9aa8c0'); circ(c, x + 12, y - 20, 11, hot ? '#d12f52' : '#9aa8c0'); } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 7, s2: 6, r1: 2.5, r2: 10 },
    think: ['*Chor kahan hai?*', 'Comment karo'], cta: ['Nishaan ki disha dekhi?', 'Comment karo'],
    caps: { hook: ['*Barf* aur *biscuit gayab!*', 50], s1: ['Teeno bahar: *humne nahi liya*', 46], s2: ['Nishaan *sirf andar* jaate hain', 48], r1: ['*Abhi bhi andar!*', 58], r2: ['Bahar aaya hi nahi. *Mez ke neeche!*', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      c.fillStyle = SNOW; c.fillRect(0, 900, 720, 380);
      rr(c, 230, 520, 260, 400, 14, '#c98a3a'); rr(c, 300, 700, 120, 220, 10, '#7a4a2a'); tag(c, 360, 545, 'BAKERY', '#7a4a2a', 1, { size: 30 });
      if (hot) { rr(c, 300, 700, 120, 220, 10, '#3a2a20'); rr(c, 310, 840, 100, 16, 4, '#c98a3a'); line(c, [[350, 900], [330 - Math.sin(t * 6) * 10, 880]], 14, '#e8742a'); glow(c, 360, 860, 120, P.pink, 0.5); }
      prints(c, hot);
      [['rabbit', 'Khargosh', 110], ['goat', 'Bakri', 600]].forEach(([k, n, x], i) => { critter(c, k, x, 1080, 0.42, t, { mood: id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1110, n, P.navy, 1, { size: 24 }); });
      critter(c, 'monkey', 610, 870, 0.36, t, { mood: 'ok', seed: 5 }); tag(c, 610, 895, 'Bandar', P.navy, 1, { size: 22 });
      for (let i = 0; i < 40; i++) circ(c, (i * 131) % 720, ((t * 60 + i * 97) % 900), 4, '#ffffff');
      if (id === 's2') tag(c, 470, 1060, 'SIRF ANDAR ↑', '#d12f52', pop(u, 0.4), { size: 28 });
      if (hot) tag(c, 360, 640, 'LOMDI ANDAR!', '#d12f52', pop(u, 0.6), { size: 30 });
    },
  });
})();
