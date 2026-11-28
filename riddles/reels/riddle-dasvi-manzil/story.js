(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ, oval, line, poly } = F, { pop, txt, hatOn } = F.kit;

  const tower = (c, t) => { rr(c, 170, 300, 380, 900, 12, '#d9a45a'); for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) { if (r === 0 && k === 1) continue; rr(c, 205 + k * 115, 330 + r * 130, 80, 90, 8, r === 1 ? '#ffe9a8' : '#7fa8d8'); } };
  const pane = (c) => { line(c, [[250, 560], [330, 420]], 8, 'rgba(255,255,255,.45)'); line(c, [[290, 580], [350, 470]], 5, 'rgba(255,255,255,.35)'); };
  const stool = (c, x, y, tip) => { c.save(); c.translate(x, y); c.rotate(tip); rr(c, -70, -20, 140, 26, 8, '#8a4b24'); line(c, [[-50, 0], [-62, 80]], 14, '#6d3a1b'); line(c, [[50, 0], [62, 80]], 14, '#6d3a1b'); c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 6, s2: 4, r1: 3, r2: 10 },
    think: ['*Kaise bacha?*', 'Comment karo'], cta: ['Sheesha dekha tha?', 'Comment karo'],
    caps: { hook: ['*10vi manzil* se gira, *ek kharoch tak nahi* aayi. Kaise?', 46], s1: ['Bandar *khidki saaf* kar raha tha. Pair phisla!', 44], s2: ['*Na parachute, na jaal*', 52], r1: ['*Andar gira!*', 68], r2: ['*Andar se* saaf kar raha tha, chhote *stool* par', 44] },
    scene(c, t, id, u, d) {
      const hot = id === 'r1' || id === 'r2';
      if (!hot) { SET.warm(c, t); rr(c, -100, 280, 920, 1100, 0, '#7fc4ee'); for (let i = 0; i < 4; i++) oval(c, (i * 230 + t * 18) % 900 - 80, 380 + i * 150, 70, 24, 'rgba(255,255,255,.8)'); tower(c, t);
        rr(c, 245, 395, 230, 200, 10, '#fff6ea'); rr(c, 258, 408, 204, 174, 6, '#bfe3f7');
        c.save(); c.beginPath(); c.rect(258, 408, 204, 174); c.clip(); critter(c, 'monkey', 360, 655, 0.52, t, { mood: id === 's1' && u > 3 ? 'shock' : id === 'think' ? 'think' : 'happy', tilt: id === 's1' && u > 3 ? -0.5 : 0, noShadow: true, seed: 2 }); c.restore();
        const wx = 410 + Math.sin(t * 5) * 22; rr(c, wx - 26, 505 + Math.cos(t * 5) * 14, 52, 34, 8, '#ffd23f'); pane(c); line(c, [[258, 582], [462, 582]], 10, '#fff6ea');
        tag(c, 360, 660, '10vi MANZIL', '#d12f52', 1, { size: 28 });
        if (id === 's2') { tag(c, 200, 850, 'Parachute ✗', P.navy, pop(u, 0.2), { size: 30 }); tag(c, 510, 960, 'Jaal ✗', P.navy, pop(u, 1.4), { size: 30 }); } }
      else { SET.warm(c, t); rr(c, 200, 330, 320, 360, 14, '#fff6ea'); rr(c, 215, 345, 290, 330, 8, '#7fc4ee'); oval(c, 290, 420, 50, 18, '#fff'); for (let i = 0; i < 6; i++) rr(c, 225 + i * 46, 590 + (i % 3) * 22, 34, 85 - (i % 3) * 22, 3, '#8a8ba7'); line(c, [[360, 345], [360, 675]], 10, '#fff6ea'); tag(c, 360, 720, 'Andar ka kamra · 10vi manzil', P.navy, 1, { size: 24 });
        rr(c, 120, 1040, 480, 70, 34, '#6a4fd8'); rr(c, 140, 1030, 440, 30, 15, '#8f7bf0'); stool(c, 190, 940, id === 'r1' ? -pop(u, 0.2, 0.5) * 1.2 : -1.2);
        const k = id === 'r1' ? pop(u, 0.25, 0.7) : 1; critter(c, 'monkey', 270 + 130 * k, 900 + 145 * k * k, 0.56, t, { mood: id === 'r2' ? 'happy' : 'shock', tilt: (1 - k) * 0.5, noShadow: true, seed: 2 });
        if (id === 'r2') { tag(c, 150, 860, 'Stool: 2 foot', '#d12f52', pop(u, 1.8), { size: 28 }); tag(c, 530, 1150, 'Naram gadda', '#d12f52', pop(u, 3.4), { size: 28 }); } }
    },
  });
})();
