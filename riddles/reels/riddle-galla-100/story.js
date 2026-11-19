(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, stat } = F, { pop, txt } = F.kit; const parcel = (c, x, y, s, col) => { if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s); rr(c, -50, -40, 100, 80, 10, col); rr(c, -50, -8, 100, 16, 4, '#d12f52'); c.restore(); };
  const note = (c, x, y, v, s = 1, col = '#7ac46a') => { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -70, -34, 140, 68, 8, col); rr(c, -60, -24, 120, 48, 6, 'rgba(255,255,255,.35)'); txt(c, '₹' + v, 0, 2, 32, '#0f3a1a'); c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 8, r1: 2.5, r2: 10 },
    think: ['*Kul nuksaan?*', '₹ comment karo'], cta: ['₹170 bola tha?', 'Comment karo'],
    caps: { hook: ['Galle se *₹100 chori!*', 54], s1: ['Usi note se *₹70 ka saamaan*, *₹30 wapas*', 42], r1: ['*Sirf ₹100!*', 66], r2: ['₹100 wapas aaya. Gaya: *₹70 + ₹30*', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 60, 640, 600, 120, 16, '#c98a3a'); tag(c, 360, 610, 'HAATHI KI DUKAAN', '#7a4a2a', 1, { size: 26 });
      rr(c, 80, 660, 130, 80, 10, '#5a3a20'); txt(c, 'GALLA', 145, 700, 22, '#ffd23f');
      critter(c, 'elephant', 470, 1060, 0.55, t, { mood: id === 'r1' || id === 'r2' ? 'shock' : 'ok', seed: 1 }); critter(c, 'monkey', 170, 1060, 0.5, t, { mood: 'happy', seed: 2 });
      if (id === 'hook') note(c, 145 + Math.min(1, u / 2) * 0, 700 + Math.min(1, u / 2.5) * 280, 100, 0.9);
      if (id === 's1') { note(c, 300, 820, 100, 0.9 * (1 - pop(u, 2.4))); parcel(c, 300, 860, pop(u, 3), '#ffd23f'); tag(c, 300, 790, '₹70 SAAMAAN', '#0f6b58', pop(u, 3), { size: 24 }); note(c, 240, 930, 30, 0.8 * pop(u, 5), '#b8d870'); }
      if (id === 'r1' || id === 'r2') { stat(c, 360, 380, '₹100', '', 1, { size: 96, bg: '#d12f52' }); }
      if (id === 'r2') { tag(c, 200, 520, '₹70 saamaan', '#0f6b58', pop(u, 2), { size: 28 }); tag(c, 520, 520, '+ ₹30 chhutta', '#0f6b58', pop(u, 3), { size: 28 }); }
    },
  });
})();
