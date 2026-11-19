(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, parrot, circ, oval, line } = F, { pop } = F.kit;
  const rain = (c, t, x0, x1, y0, y1) => { c.strokeStyle = 'rgba(160,200,255,.7)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = x0 + ((i * 53) % (x1 - x0)), y = y0 + ((t * 700 + i * 97) % (y1 - y0)); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 22); c.stroke(); } };
  const drips = (c, t, x, y) => { for (let i = 0; i < 6; i++) { const yy = y + ((t * 160 + i * 30) % 120); circ(c, x - 50 + i * 20, yy, 5, '#7ab8ff'); } };
  const garland = (c, t) => { for (let i = 0; i < 14; i++) { const x = 30 + i * 50, y = 150 + Math.sin(i * 0.9) * 18; circ(c, x, y, 13, i % 2 ? '#ff8a1a' : '#ffd23f'); } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 7.5, s2: 6.5, r1: 3.5, r2: 10 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Sookhe pankh dekhe the?', 'Comment karo'],
    caps: { hook: ['Shaadi mein *haar chori!* Baahar baarish', 46], s1: ['Bhalu: *andar khana*. Lomdi: *andar mehndi*', 40], s2: ['Tota: *baarish mein naach raha tha*', 44], r1: ['*Tota!* Pankh dekho', 56], r2: ['Baarish mein tha? *Pankh sookhe kaise?*', 44] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); garland(c, t);
      rr(c, 470, 300, 220, 300, 14, '#24305e'); rain(c, t, 480, 680, 310, 590); tag(c, 580, 330, 'BAAHAR BAARISH', P.navy, 1, { size: 20 });
      rr(c, 40, 420, 150, 110, 12, '#d12f52'); tag(c, 115, 445, 'HAAR', '#7a1a30', 1, { size: 22 }); if (id === 'hook') { glow(c, 115, 480, 90, P.yellow, 0.5); tag(c, 115, 500, 'GAYAB!', '#d12f52', pop(u, 0.6), { size: 28 }); }
      critter(c, 'goat', 600, 820, 0.42, t, { mood: 'ok', seed: 9 }); drips(c, t, 600, 700); tag(c, 600, 840, 'Bakri (bheegi)', '#2f6bd8', 1, { size: 22 });
      const hotP = id === 'r1' || id === 'r2';
      critter(c, 'bear', 130, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); tag(c, 130, 1085, 'Bhalu', P.navy, 1, { size: 26 });
      critter(c, 'fox', 330, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'ok', seed: 2 }); tag(c, 330, 1085, 'Lomdi', P.navy, 1, { size: 26 });
      if (hotP) glow(c, 540, 930, 200, P.pink, 0.45); parrot(c, 540, 930, 1.1, t, 3); tag(c, 540, 1085, 'Tota', hotP ? '#d12f52' : P.navy, 1, { size: 26 });
      if (id === 's1') { bubble(c, 150, 820, 'Andar|khana kha raha tha', 130, 900, pop(u, 0.3), { size: 24 }); bubble(c, 340, 760, 'Andar mehndi|lagwa rahi thi', 330, 900, pop(u, 3.4), { size: 24 }); }
      if (id === 's2') bubble(c, 400, 760, 'Baarish mein|naach raha tha!', 520, 880, pop(u, 0.3), { size: 26 });
      if (hotP) { tag(c, 540, 800, 'SOOKHE PANKH!', '#d12f52', pop(u, 0.5), { size: 30 }); if (id === 'r2') tag(c, 600, 760, 'BHEEGI', '#2f6bd8', pop(u, 0.4), { size: 28 }); }
    },
  });
})();
