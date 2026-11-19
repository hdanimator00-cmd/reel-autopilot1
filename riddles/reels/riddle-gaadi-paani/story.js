(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, circ, line } = F, { pop, txt } = F.kit;
  const car = (c, x, y, tilt, win) => { c.save(); c.translate(x, y); c.rotate(tilt); rr(c, -170, -60, 340, 110, 26, '#d12f52'); rr(c, -110, -130, 220, 80, 22, '#d12f52'); rr(c, -96, -118, 90, 60, 10, win ? 'rgba(160,220,255,.35)' : '#cfe8ff'); rr(c, 6, -118, 90, 60, 10, '#cfe8ff'); rr(c, -10, -55, 6, 90, 3, '#8a1a30'); circ(c, -110, 52, 34, P.ink); circ(c, 110, 52, 34, P.ink); c.restore(); };
  const water = (c, t, lvl) => { c.fillStyle = 'rgba(40,110,200,.55)'; c.fillRect(0, lvl, 720, 1280 - lvl); for (let i = 0; i < 8; i++) { c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; c.beginPath(); const y = lvl + 10 + i * 60; c.moveTo(0, y + Math.sin(t * 2 + i) * 6); for (let x = 0; x <= 720; x += 60) c.lineTo(x, y + Math.sin(t * 2 + i + x * 0.02) * 6); c.stroke(); } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 5, r1: 2.5, r2: 11 },
    think: ['*Darwaza ya khidki?*', 'Comment karo'], cta: ['Aap kya karte?', 'Comment karo'],
    caps: { hook: ['Gaadi *nadi mein!* Paani bhar raha hai', 46], s1: ['*Darwaza* kholo... ya *khidki?*', 52], r1: ['*Khidki!*', 70], r2: ['*Belt kholo → Khidki → Bahar*', 50] },
    scene(c, t, id, u, d) {
      SET.river(c, t);
      const lvl = id === 'hook' ? 900 - Math.min(1, u / 4) * 200 : 700; const out = id === 'r2' ? pop(u, 6, 1.2) : 0;
      car(c, 360, 760 + (id === 'hook' ? Math.min(1, u / 2) * 60 : 60), id === 'hook' ? -0.12 : -0.06, id === 'r1' || id === 'r2');
      critter(c, 'monkey', 330, 700 - out * 380, 0.32, t, { mood: out > 0.5 ? 'happy' : 'scared', seed: 1 });
      water(c, t, lvl);
      if (id === 's1' || id === 'think') { tag(c, 250, 560, 'DARWAZA?', P.navy, pop(u, 0.3), { size: 32 }); tag(c, 480, 560, 'KHIDKI?', P.navy, pop(u, 1.4), { size: 32 }); }
      if (id === 'r1' || id === 'r2') { glow(c, 310, 690, 120, P.yellow, 0.6); tag(c, 300, 560, 'KHIDKI ✓', '#0f6b58', 1, { size: 34 }); }
      if (id === 'r2') { for (let i = 0; i < 4; i++) line(c, [[520 + i * 30, 780], [440 + i * 30, 780]], 8, '#ffffff'); tag(c, 560, 880, 'PAANI KA ZOR', '#24305e', pop(u, 1), { size: 26 }); tag(c, 520, 980, 'DARWAZA BAND ✗', '#d12f52', pop(u, 2.5), { size: 28 }); }
    },
  });
})();
