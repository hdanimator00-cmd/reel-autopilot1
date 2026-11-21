(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, line } = F, { pop } = F.kit;
  const PINK = '#f08ab0';
  const trail = [[150, 1010], [210, 1000], [270, 1012], [330, 1000], [390, 1006], [450, 998], [500, 960], [505, 900], [500, 840], [508, 780], [502, 720]];
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 7.5, s2: 5, r1: 3, r2: 10 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Boondein dekhi thi?', 'Comment karo'],
    caps: { hook: ['*Kulfi chori!* Zameen par *boondein*', 46], s1: ['Bakri: *ghaas*. Lomdi: *nadi par*', 44], s2: ['Bandar: *neeche utra hi nahi*', 48], r1: ['*Bandar!* Boondein dekho', 54], r2: ['Neeche nahi utra? *Boondein kaise?*', 46] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, 60, 900, 170, 110, 14, '#f4e0c0'); tag(c, 145, 880, 'KULFI', '#d12f52', 1, { size: 26 }); for (let i = 0; i < 3; i++) rr(c, 90 + i * 40, 860, 22, 46, 10, PINK);
      rr(c, 480, 560, 50, 470, 12, '#7a4a2a'); circ(c, 505, 540, 130, '#3f9a4a');
      trail.forEach(([x, y], i) => { if (hot) glow(c, x, y, 36, P.yellow, 0.5); circ(c, x, y, 13, PINK); });
      critter(c, 'goat', 160, 1150, 0.42, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); tag(c, 160, 1180, 'Bakri', P.navy, 1, { size: 24 });
      critter(c, 'fox', 330, 1150, 0.42, t, { mood: 'ok', seed: 2 }); tag(c, 330, 1180, 'Lomdi', P.navy, 1, { size: 24 });
      if (hot) glow(c, 520, 640, 170, P.pink, 0.45); critter(c, 'monkey', 520, 700, 0.4, t, { mood: hot ? 'scared' : id === 'think' ? 'think' : 'sly', seed: 3 }); tag(c, 600, 620, 'Bandar', hot ? '#d12f52' : P.navy, 1, { size: 24 });
      if (id === 's1') { bubble(c, 150, 960, 'Ghaas|char rahi thi', 160, 1050, pop(u, 0.3), { size: 22 }); bubble(c, 330, 940, 'Nadi par|thi', 330, 1050, pop(u, 3.4), { size: 22 }); }
      if (id === 's2') bubble(c, 330, 560, 'Ped se neeche|utra hi nahi!', 480, 660, pop(u, 0.3), { size: 24 });
      if (hot) tag(c, 360, 760, 'BOONDEIN UPAR TAK!', '#d12f52', pop(u, 0.4), { size: 28 });
    },
  });
})();
