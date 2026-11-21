(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, line } = F, { pop } = F.kit;
  const rain = (c, t) => { for (let i = 0; i < 70; i++) { const x = (i * 97) % 760 - 20, y = ((t * 900 + i * 173) % 1400) - 100; line(c, [[x, y], [x - 16, y + 56]], 5, 'rgba(225,240,255,0.85)'); } };
  const drops = (c, x, y, t) => { for (let i = 0; i < 8; i++) circ(c, x - 50 + (i * 23) % 100, y + ((t * 80 + i * 30) % 110), 10, '#7fc0ff'); };
  const A = [{ k: 'owl', n: 'Ullu', x: 140, wet: true }, { k: 'rabbit', n: 'Khargosh', x: 360 }, { k: 'fox', n: 'Lomdi', x: 580 }];
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 8, s2: 4.5, r1: 3, r2: 10 },
    think: ['*Jhooth kaun?*', 'Naam comment karo'], cta: ['Sookhi lomdi dekhi thi?', 'Comment karo'],
    caps: { hook: ['*Baarish mein chori!* Teen shaqi', 48], s1: ['Ullu: *ped par bheeg raha tha*. Khargosh: *gufa mein*', 38], s2: ['Lomdi: *abhi baarish mein bhaag kar aayi*', 42], r1: ['*Lomdi!* Use dekho', 56], r2: ['Baarish se aayi? *Phir sookhi kaise?*', 46] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2'; c.fillStyle = 'rgba(25,35,70,0.42)'; c.fillRect(0, 0, 720, 1280);
      rr(c, 40, 560, 220, 180, 16, '#c98a3a'); tag(c, 150, 585, 'MOONGFALI', '#7a4a2a', 1, { size: 22 });
      rr(c, 300, 820, 140, 120, 60, '#5a4a40'); tag(c, 370, 800, 'GUFA', P.navy, 1, { size: 22 });
      A.forEach((a, i) => { if (hot && i === 2) glow(c, a.x, 940, 210, P.pink, 0.45);
        critter(c, a.k, a.x, 1060, 0.5, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i });
        if (a.wet) drops(c, a.x, 900, t); tag(c, a.x, 1085, a.n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      rain(c, t);
      if (id === 's1') { bubble(c, 170, 780, 'Ped par|bheeg raha tha', 140, 900, pop(u, 0.3), { size: 24 }); bubble(c, 400, 760, 'Gufa ke|andar thi', 360, 900, pop(u, 3.6), { size: 24 }); }
      if (id === 's2') bubble(c, 540, 780, 'Abhi baarish mein|bhaag kar aayi!', 580, 900, pop(u, 0.3), { size: 24 });
      if (hot) tag(c, 580, 820, 'EKDUM SOOKHI!', '#d12f52', pop(u, 0.4), { size: 30 });
    },
  });
})();
