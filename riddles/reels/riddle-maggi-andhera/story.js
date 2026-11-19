(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ } = F, { pop, txt } = F.kit;
  const maggi = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -60, -40, 120, 80, 10, '#ffd23f'); rr(c, -60, -40, 120, 22, 8, '#d12f52'); txt(c, 'MAGGI', 0, 10, 26, '#d12f52'); c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 8, s2: 7.5, r1: 2.5, r2: 8 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Aapne pakda?', 'Comment karo'],
    caps: { hook: ['2 baje *bijli gayi*, Maggi gayab!', 48], s1: ['Ullu: *padh raha tha*. Bakri: *so rahi thi*', 40], s2: ['Bhalu: *kuch nahi dikha*... par *neeli chaadar*', 40], r1: ['*Bhalu!*', 70], r2: ['Kuch nahi dikha? *Rang kaise dikha?*', 44] },
    scene(c, t, id, u, d) {
      SET.bedroom(c, t);
      const dark = id === 'hook' ? Math.min(0.62, u * 0.5) : 0.62; c.fillStyle = `rgba(6,4,24,${dark})`; c.fillRect(0, 0, 720, 1280);
      rr(c, 470, 420, 210, 160, 12, '#c98a3a'); tag(c, 575, 440, 'RASOI', '#7a4a2a', 1, { size: 22 }); if (id === 'hook') { maggi(c, 575, 520, 0.8 * (1 - pop(u, 2.2, 0.4))); tag(c, 575, 620, 'GAYAB!', '#d12f52', pop(u, 2.4), { size: 30 }); }
      circ(c, 120, 300, 46, '#f4f0e8'); tag(c, 120, 380, '2:00 AM', P.navy, 1, { size: 26 });
      const hot = id === 'r1' || id === 'r2';
      [['owl', 'Ullu', 140], ['goat', 'Bakri', 360], ['bear', 'Bhalu', 580]].forEach(([k, n, x], i) => { if (hot && i === 2) glow(c, x, 900, 220, P.pink, 0.5);
        critter(c, k, x, 1060, 0.5, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1085, n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      if (id === 's1') { bubble(c, 160, 780, 'Padh raha tha,|phir bijli gayi', 140, 900, pop(u, 0.3), { size: 24 }); bubble(c, 380, 760, 'So rahi thi,|kuch nahi pata', 360, 900, pop(u, 3.6), { size: 24 }); }
      if (id === 's2') { bubble(c, 470, 720, 'Kuch nahi dikha...|chor ki chaadar NEELI thi', 570, 880, pop(u, 0.3), { size: 24 }); }
      if (id === 'r2') { tag(c, 360, 640, 'ANDHERE MEIN RANG?', '#d12f52', pop(u, 0.5), { size: 34 }); }
    },
  });
})();
