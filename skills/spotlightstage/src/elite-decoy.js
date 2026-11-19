//@CARDS
[
    { place: "PRICE LISTS", lines: ["ONE OPTION", "IS A TRAP"] },
    { place: "THE ECONOMIST", lines: ["$59 \u00b7 $125", "\u00b7 $125"] },
    { place: "WITH THE DECOY", lines: ["84% PICKED", "$125"] },
    { place: "WITHOUT IT", lines: ["MOST PICKED", "$59"] },
    { place: "RESTAURANTS", lines: ["ONE CRAZY DISH", "SELLS THE REST"] },
  ]
//@ART
      // The Decoy Price: a the price list backdrop, the main character, and hero props that change on every beat (the motion layer adds more on top)
      const room = walls((c) => { c.fillStyle = '#1a1a2a'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(255,230,180,0.06)'; for (let x = -WALLW; x < WALLW; x += 0.45) c.fillRect(x, 0, 0.22, 8.6);
        c.fillStyle = '#c99a3a'; c.fillRect(-WALLW, 6.9, WALLW * 2, 0.08); label(c, "THE PRICE LIST", 0, 7.5, 0.26, '700 100px "Oswald"', '#e8d4a0'); });
      const actor = A(1.75, { coat: '#e85a5a', hair: '#5a3418', hairBack: true, mood: 'shock' }, 96);
      const bbx = (items) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const it of items) if (it.pts) for (const p of it.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } return [x0, y0, x1, y1]; };
      const HERO = [
        [0, () => P.priceTag(), 0, 2.7, 1.8],
        [1, () => P.sign("$59", '#2a6a2a', '#ffffff', 1.6).slice(1), -0.6, 2.9, 0.8],
        [1, () => P.sign("$125", '#a8141c', '#ffffff', 1.6).slice(1), 0.05, 2.9, 0.8],
        [1, () => P.sign("$125", '#2a4ab8', '#ffffff', 1.6).slice(1), 0.7, 2.9, 0.8],
        [2, () => P.newspaper(), 0, 2.0, 0.6],
        [3, () => P.chart(false), 0, 2.5, 1.0],
        [4, () => P.champagne(), -0.3, 2.2, 1.6],
        [4, () => P.priceTag(), 0.4, 2.6, 1.2],
        [5, () => P.scales(), 0, 2.1, 1.2]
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
