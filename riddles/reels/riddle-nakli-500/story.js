(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, stat } = F, { pop, txt } = F.kit; const parcel = (c, x, y, s, col) => { if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s); rr(c, -50, -40, 100, 80, 10, col); rr(c, -50, -8, 100, 16, 4, '#d12f52'); c.restore(); };
  const note = (c, x, y, v, s = 1, col = '#c7a0e8', fake) => { if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s); rr(c, -70, -34, 140, 68, 8, col); txt(c, '₹' + v, 0, 2, 32, '#2a0a3a'); if (fake) { c.rotate(-0.3); txt(c, 'NAKLI', 0, 0, 34, '#d12f52'); } c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 8, s2: 6.5, r1: 2.5, r2: 11 },
    think: ['*Kul nuksaan?*', '₹ comment karo'], cta: ['₹1000 bola tha?', 'Comment karo'],
    caps: { hook: ['₹200 ka saamaan, *₹500 ka note*', 48], s1: ['Padosi se chhutta, *₹300 wapas*', 46], s2: ['Note *NAKLI!* Padosi ko *₹500 wapas*', 44], r1: ['*Sirf ₹500!*', 66], r2: ['Padosi: barabar. Gaya: *₹200 + ₹300*', 44] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 40, 640, 380, 120, 16, '#c98a3a'); tag(c, 230, 610, 'LOMDI KI DUKAAN', '#7a4a2a', 1, { size: 24 }); rr(c, 450, 640, 230, 120, 16, '#8aa0c8'); tag(c, 565, 610, 'BAKRI', '#24305e', 1, { size: 24 });
      critter(c, 'bear', 120, 1060, 0.5, t, { mood: 'happy', seed: 1 }); critter(c, 'fox', 330, 1060, 0.5, t, { mood: id === 'r1' || id === 'r2' || id === 's2' ? 'shock' : 'ok', seed: 2 }); critter(c, 'goat', 580, 1060, 0.5, t, { mood: id === 's2' ? 'shock' : 'ok', seed: 3 });
      if (id === 'hook') { parcel(c, 140, 880, pop(u, 0.5), '#ffd23f'); tag(c, 140, 820, '₹200', '#0f6b58', pop(u, 0.5), { size: 26 }); note(c, 250, 860, 500, pop(u, 2.5)); }
      if (id === 's1') { note(c, 470, 860, 500, 1 - pop(u, 2)); [0, 1, 2].forEach((i) => note(c, 210 - i * 14, 900 + i * 12, 100, 0.7 * pop(u, 3.5 + i * 0.4), '#7ac46a')); }
      if (id === 's2') { note(c, 480, 860, 500, 1, '#c7a0e8', true); note(c, 400, 940, 500, pop(u, 3), '#7ac46a'); }
      if (id === 'r1' || id === 'r2') stat(c, 360, 380, '₹500', '', 1, { size: 96, bg: '#d12f52' });
      if (id === 'r2') { tag(c, 565, 520, 'Bakri: barabar ✓', '#0f6b58', pop(u, 1), { size: 26 }); tag(c, 160, 520, '₹200 + ₹300', '#d12f52', pop(u, 4.5), { size: 28 }); }
    },
  });
})();
