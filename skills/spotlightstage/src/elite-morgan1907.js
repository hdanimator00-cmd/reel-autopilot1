//@CARDS
[
    { place: "NEW YORK, 1907", lines: ["HOURS FROM", "COLLAPSE"] },
    { place: "THE PANIC", lines: ["BANKS", "FAILING"] },
    { place: "THE LIBRARY", lines: ["LATE AT", "NIGHT"] },
    { place: "THE DOOR", lines: ["LOCKED.", "NOBODY LEAVES"] },
    { place: "BY DAWN", lines: ["$25 MILLION", "PLEDGED"] },
  ]
//@ART
      // Morgan Locks the Door: a the morgan library backdrop, the main character, and hero props that change on every beat (the motion layer adds more on top)
      const room = walls((c) => { c.fillStyle = '#2a1a10'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(255,230,180,0.06)'; for (let x = -WALLW; x < WALLW; x += 0.45) c.fillRect(x, 0, 0.22, 8.6);
        c.fillStyle = '#c99a3a'; c.fillRect(-WALLW, 6.9, WALLW * 2, 0.08); label(c, "THE MORGAN LIBRARY", 0, 7.5, 0.26, '700 100px "Oswald"', '#e8d4a0'); });
      const actor = A(1.75, { coat: '#111114', hair: '#d8d8d8', moustache: true, hat: 'top', mood: 'sad', hold: 'cane' }, 96);
      const bbx = (items) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const it of items) if (it.pts) for (const p of it.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } return [x0, y0, x1, y1]; };
      const HERO = [
        [0, () => P.sign("1907", '#a8141c', '#ffffff', 1.6).slice(1), 0, 2.9, 1.5],
        [1, () => P.bank(), 0, 2.1, 0.6],
        [1, () => P.sign("CLOSED", '#a8141c', '#ffffff', 1.6).slice(1), 0.2, 3.4, 1.0],
        [2, () => P.mansion(), 0, 2.0, 0.55],
        [3, () => P.key(), -0.3, 2.6, 1.8],
        [3, () => P.padlock(), 0.45, 2.4, 1.3],
        [4, () => P.moneyBag(), 0, 2.2, 1.5],
        [5, () => P.contract(), 0, 2.2, 1.0]
      ].map(([k, mk, x, y, s], i) => { const items = mk(), [x0, y0, x1, y1] = bbx(items), g = H(items, Z.will + (i % 3) * 0.05, [[x0 + (x1 - x0) * 0.25, y1], [x0 + (x1 - x0) * 0.75, y1]], 150 + i); g.scale.setScalar(s); return { g, k, x, y }; });
      const BT = (k) => (k <= 0 ? 0.25 : CUE['c' + k] || D + 1);
      const ACT = {
        tints: ['#ffd890', '#ffe2bd', '#d0d4dc', '#b8e8b0', '#9ab4e8'],
        update(t) {
          room.part(t, D + 5); slideX(actor, t, -1.75, -0.4, null, -6); actor.rotation.y = 0.12 * Math.sin(t * 0.9);
          const per = {}; HERO.forEach((h) => { per[h.k] = (per[h.k] || 0) + 1; const j = per[h.k] - 1; fly(h.g, t, h.x, h.y, BT(h.k) + 0.15 + j * 0.35, BT(h.k + 1) - 0.2 > BT(h.k) + 0.5 ? BT(h.k + 1) - 0.2 : null, { ease: E.outBack }); });
        },
        follow: (t) => [actor.position.x + 0.1, 1.5, Z.crowd],
        spot2: (t) => [[0, 2.6, Z.will], 0.6],
        top: (t) => [[0, 4.2, Z.will], 0.7],
        horizon: (t) => 0.4 + 0.3 * Math.sin(t * 0.5),
      };
//@MUSIC
[['A2', 'E3', 'C4', 'G4'], ['F2', 'C3', 'A3', 'E4']]
//@SOUND
      [CUE.c1, CUE.c2, CUE.c3, CUE.c4, CUE.c5].forEach((t, i) => { k.play(i % 2 ? 'ding' : 'coin', t + 0.2, { gain: 0.25 }); });
