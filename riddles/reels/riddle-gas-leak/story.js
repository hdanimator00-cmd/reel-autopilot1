(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 4.5, r1: 2.5, r2: 13 },
    think: ['*Tum kya karoge?*', 'Comment karo'], cta: ['Pehle kya karte?', 'Comment karo'],
    caps: { hook: ['Raat. Andhera. *Gas ki smell!*', 52], s1: ['Haath *switch* par... *ruko!*', 54], r1: ['*Switch mat chhoona!*', 58], r2: ['Regulator band → *khidki kholo* → bahar', 42] },
    scene(c, t, id, u, d) {
      SET.bedroom(c, t); c.fillStyle = 'rgba(6,4,24,.55)'; c.fillRect(0, 0, 720, 1280);
      rr(c, 420, 520, 260, 200, 12, '#9aa0a8'); rr(c, 470, 470, 70, 50, 8, '#d12f52'); txt(c, 'GAS', 505, 600, 30, P.ink);
      for (let i = 0; i < 6; i++) { const k = ((t * 0.4 + i / 6) % 1); oval(c, 480 - k * 260, 560 - k * 140, 30 + k * 40, 16 + k * 20, `rgba(190,230,120,${0.5 * (1 - k)})`); }
      rr(c, 120, 520, 70, 100, 10, '#f4f0e8'); rr(c, 140, 540, 30, 40, 6, id === 's1' ? '#ffd23f' : '#d8d8e0'); if (id === 's1' || id === 'r1') glow(c, 155, 570, 110, P.pink, 0.5);
      critter(c, 'elephant', 250, 1060, 0.55, t, { mood: id === 'r1' ? 'shock' : 'scared', seed: 1 });
      if (id === 'r1' || id === 'r2') tag(c, 155, 470, 'CHINGAARI = KHATRA', '#d12f52', pop(u, 0.3), { size: 26 });
      if (id === 'r2') { tag(c, 520, 760, '1. REGULATOR BAND', '#0f6b58', pop(u, 5), { size: 24 }); tag(c, 520, 820, '2. KHIDKI KHOLO', '#0f6b58', pop(u, 6.5), { size: 24 }); tag(c, 520, 880, '3. BAHAR NIKLO', '#0f6b58', pop(u, 8), { size: 24 }); }
    },
  });
})();
