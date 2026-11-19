(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly, tree, bush } = F, { pop, txt } = F.kit;

  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 5, r1: 3, r2: 12 },
    think: ['*Tum kya karoge?*', 'Comment karo'], cta: ['Aap kya karte?', 'Comment karo'],
    caps: { hook: ['Lift *beech mein atak gayi!*', 54], s1: ['Bhalu: *darwaza kholo, koodo!*', 48], r1: ['*Alarm button dabao!*', 56], r2: ['Darwaza *zabardasti mat* kholo', 50] },
    scene(c, t, id, u, d) {
      SET.office(c, t); const flick = (Math.sin(t * 17) > 0.6) ? 0.5 : 0.25; c.fillStyle = `rgba(6,4,24,${flick})`; c.fillRect(0, 0, 720, 1280);
      rr(c, 80, 300, 560, 820, 16, 'rgba(160,170,190,.35)'); rr(c, 300, 300, 4, 820, 0, P.ink);
      rr(c, 560, 520, 60, 200, 10, '#d8d8e0'); for (let i = 0; i < 4; i++) circ(c, 590, 550 + i * 40, 12, '#9aa0a8'); circ(c, 590, 700, 16, '#ffd23f');
      if (id === 'r1' || id === 'r2') { glow(c, 590, 700, 100, P.yellow, 0.7); tag(c, 470, 760, 'ALARM', '#0f6b58', 1, { size: 26 }); }
      critter(c, 'bear', 220, 1060, 0.5, t, { mood: id === 's1' ? 'sly' : 'scared', seed: 1 }); critter(c, 'rabbit', 440, 1060, 0.45, t, { mood: id === 'think' ? 'think' : 'scared', seed: 2 });
      if (id === 's1') bubble(c, 230, 800, 'Darwaza kholo,|kood jaate hain!', 220, 900, pop(u, 0.3), { size: 26 });
      if (id === 'r2') tag(c, 300, 560, 'ZABARDASTI ✗', '#d12f52', pop(u, 5), { size: 28 });
    },
  });
})();
