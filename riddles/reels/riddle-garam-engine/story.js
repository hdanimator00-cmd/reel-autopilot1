(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly } = F, { pop, txt, hatOn } = F.kit;

  const bike = (c, x, y, t, hot) => { for (const dx of [-120, 120]) { circ(c, x + dx, y, 62, '#24242e'); circ(c, x + dx, y, 28, '#c8d0e0'); circ(c, x + dx, y, 8, '#24242e'); }
    line(c, [[x - 120, y], [x - 40, y - 80], [x + 60, y - 80], [x + 120, y]], 18, '#d12f52'); rr(c, x - 90, y - 125, 120, 34, 16, '#24242e'); rr(c, x + 10, y - 120, 90, 44, 20, '#d12f52'); line(c, [[x + 120, y], [x + 88, y - 150], [x + 120, y - 165]], 12, '#4a4a5a'); circ(c, x + 108, y - 118, 18, '#ffe066');
    rr(c, x - 45, y - 62, 90, 66, 14, hot ? '#e8603a' : '#8b86a8'); for (let i = 0; i < 3; i++) rr(c, x - 36, y - 52 + i * 18, 72, 7, 3, '#4a4a5a'); line(c, [[x - 40, y + 10], [x - 175, y + 22]], 16, '#9aa0b8');
    for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; c.globalAlpha = (1 - k) * 0.75; const px = x - 28 + i * 28, py = y - 135 - k * 70; line(c, [[px, py + 40], [px + 9, py + 26], [px - 9, py + 12], [px, py]], 5, '#ffffff'); c.globalAlpha = 1; } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 6.5, s2: 4, r1: 3, r2: 9 },
    think: ['*Inspector ne kya pakda?*', 'Comment karo'], cta: ['Garmi dikhi thi?', 'Comment karo'],
    caps: { hook: ["Biwi boli *'do ghante se ghar par hoon'*. Inspector ne bike ka *engine* chhua.", 40], s1: ['Pados mein chori. *Bike aur chaabi* sirf uski', 44], s2: ['Inspector: *jhooth pakda gaya*', 48], r1: ['*Engine garam tha!*', 60], r2: ['2 ghante mein engine *thanda* ho jaata hai', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); const hot = id === 'r1' || id === 'r2';
      rr(c, -100, 940, 920, 400, 0, '#4a4a56'); rr(c, 420, 400, 240, 360, 12, '#7a4a2a'); rr(c, 440, 420, 200, 340, 8, '#9a6a3a'); circ(c, 605, 600, 12, '#ffd23f'); tag(c, 540, 390, 'GHAR', P.navy, 1, { size: 26 });
      circ(c, 150, 450, 62, '#fff6ea'); line(c, [[150, 450], [150 - 40, 450]], 8, P.ink); line(c, [[150, 450], [150, 405]], 6, P.ink); tag(c, 150, 545, 'Raat 9 baje', P.navy, 1, { size: 24 });
      critter(c, 'goat', 540, 920, 0.5, t, { mood: hot ? 'scared' : id === 'think' ? 'sly' : 'ok', seed: 2, hat: F.kit.bows('#ef3f80') }); tag(c, 540, 945, 'Biwi', hot ? '#d12f52' : P.navy, 1, { size: 24 });
      if (hot) glow(c, 280, 1040, 170, P.orange, 0.7); bike(c, 290, 1070, t, hot);
      const reach = id === 'hook' ? pop(u, 3, 0.8) : 1; critter(c, 'lion', 640 - 100 * reach, 1160, 0.46, t, { mood: id === 's2' || hot ? 'sly' : 'think', seed: 1, hat: hatOn('#2b4fb8', '★') }); line(c, [[510 - 20 * reach, 1100], [520 - 170 * reach, 1095 - 45 * reach]], 20, '#d98a22'); circ(c, 520 - 170 * reach, 1095 - 45 * reach, 17, '#f2a93b');
      if (id === 'hook' || id === 's1') bubble(c, 300, 780, 'Do ghante se|ghar par hoon!', 500, 830, pop(u, 0.2), { size: 28 });
      if (id === 'r2') { tag(c, 200, 750, 'Band bike: thandi', P.navy, pop(u, 0.8), { size: 28 }); tag(c, 280, 840, 'Abhi chali: GARAM ✓', '#d12f52', pop(u, 3), { size: 30 }); }
    },
  });
})();
