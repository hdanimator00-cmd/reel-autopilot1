//@CARDS
[
    { place: 'PICK ONE', lines: ['$1,000,000', 'OR 1¢ DOUBLED'] },
    { place: 'DAY 10', lines: ['$5.12', 'BAD CHOICE?'] },
    { place: 'DAY 20', lines: ['$5,242', 'MOST PEOPLE QUIT'] },
    { place: 'DAY 28', lines: ['$1.34', 'MILLION'] },
    { place: 'DAY 30', lines: ['$5.37', 'MILLION'] },
  ]
//@ART
      // a counting-house stage: green baize backdrop with a day board; a chooser at centre; the penny pile grows, slowly, then all at once
      const room = walls((c) => { c.fillStyle = '#16301e'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(255,230,160,0.06)'; for (let x = -WALLW; x < WALLW; x += 0.4) c.fillRect(x, 0, 0.2, 8.6);
        c.fillStyle = '#c99a3a'; c.fillRect(-WALLW, 6.9, WALLW * 2, 0.08); label(c, 'THE PENNY CHALLENGE', 0, 7.5, 0.3, '700 100px "Oswald"', '#e8d4a0'); });
      const chooser = A(1.75, { coat: '#3a3a4a', hair: '#3a2416', mood: 'shock' }, 96);
      // hook: the briefcase of a million, and one copper penny
      const brief = H(P.briefcase(), Z.will, [[-0.3, 0.75], [0.3, 0.75]], 150); brief.scale.setScalar(1.6);
      const bTag = H([{ pts: rect(-0.9, 0, 0.9, 0.45), fill: '#f4ecd8' }, { draw(c) { label(c, '$1,000,000', 0, 0.23, 0.3, '700 100px "Oswald"', '#2a6a2a'); } }], Z.will + 0.05, [[-0.7, 0.45], [0.7, 0.45]], 151);
      const coin = (r, seed) => H([{ pts: ell(0, r, r, r, 40), fill: '#c8743a' }, { pts: ell(0, r, r * 0.82, r * 0.82, 40), fill: '#d8884a', cut: false }, { draw(c) { label(c, '1¢', 0, r, r * 0.9, '700 100px "Oswald"', '#7a3a14'); } }], Z.will, [[0, 2 * r]], seed);
      const penny = coin(0.55, 152);
      const vs = H([{ pts: ell(0, 0.3, 0.32, 0.3, 30), fill: '#a8141c' }, { draw(c) { label(c, 'OR', 0, 0.3, 0.28, '700 100px "Oswald"', '#ffffff'); } }], Z.will + 0.08, [[0, 0.6]], 153);
      // the day board: one card per milestone, swapped as the days pass
      const DAYS = [['DAY 1', '1¢'], ['DAY 10', '$5.12'], ['DAY 20', '$5,242'], ['DAY 28', '$1.34M'], ['DAY 29', '$2.68M'], ['DAY 30', '$5.37M']];
      const day = DAYS.map(([d, v], i) => H([{ pts: rect(-1.0, 0, 1.0, 1.15), fill: '#f4ecd8' }, { pts: rect(-1.0, 0.82, 1.0, 1.15), fill: '#a8141c', cut: false }, { draw(c) { label(c, d, 0, 0.985, 0.24, '700 100px "Oswald"', '#ffffff'); label(c, v, 0, 0.42, 0.42, '700 100px "Oswald"', i >= 3 ? '#2a7a2a' : '#1a1a1a'); } }], Z.will, [[-0.8, 1.15], [0.8, 1.15]], 160 + i));
      // the pile: coins first (tiny), then cash stacks raining in, faster and faster
      const coins = Array.from({ length: 10 }, (_, i) => coin(0.22, 170 + i)); const cash = Array.from({ length: 16 }, (_, i) => H(P.cashStack(), Z.plane, [], 190 + i));
      cash.forEach((g, i) => g.scale.setScalar(0.8 + 0.15 * (i % 3)));
      const T = (k) => CUE['c' + k] || D;
      const ACT = {
        props: false,   // the day board, briefcase and penny pile carry the story
        tints: ['#ffd890', '#d0d4dc', '#b8c8b0', '#b8e8b0', '#ffe28a'],
        update(t) {
          room.part(t, D + 5);
          slideX(chooser, t, -1.75, -0.4, null, -6); chooser.rotation.y = 0.15 * Math.sin(t * 0.8);
          fly(brief, t, -0.7, 3.1, 0.25, T(1) - 0.3, { ease: E.outBack }); fly(bTag, t, -0.7, 4.35, 0.6, T(1) - 0.3, { ease: E.outBack });
          fly(vs, t, 0.05, 3.9, 1.1, T(1) - 0.3, { ease: E.outBack }); fly(penny, t, 0.95, 3.3, 1.5, T(1) - 0.3, { ease: E.outBack });
          // day board: each card flown in at its moment, out when the next arrives
          const w1 = (k) => CUE.c1 + (T(2) - CUE.c1) * k, at = [T(1) - 0.1, w1(0.45), T(2), T(3), T(3) + (T(4) - T(3)) * 0.5, T(4)];
          day.forEach((g, i) => fly(g, t, 0.95, 3.9, at[i], i + 1 < at.length ? at[i + 1] - 0.05 : null, { ease: E.outBack, dur: 0.45 }));
          // coins appear one by one through days 1-20 (slow), then cash rains from day 28 (sudden)
          coins.forEach((g, i) => { const tin = T(1) + (T(3) - T(1)) * (i / coins.length); fly(g, t, -1.5 + (i % 5) * 0.5, 2.1 + Math.floor(i / 5) * 0.55, tin, T(3) + 0.4, { dur: 0.35, drop: 4, ease: E.outBack }); });
          cash.forEach((g, i) => { const tin = T(3) + 0.2 + (T(4) + 2.6 - T(3)) * Math.pow(i / cash.length, 0.6) * 0.62; fly(g, t, -1.4 + (i % 6) * 0.55, 0.2 + Math.floor(i / 6) * 0.72, tin, null, { dur: 0.4, ease: E.outBack, drop: 6 }); });
          chooser.position.y = t > T(4) ? 0.08 * Math.abs(Math.sin(t * 7)) : 0;
        },
        follow: (t) => [chooser.position.x + 0.1, 1.5, Z.crowd],
        spot2: (t) => [[0.2, 1.0, Z.plane], seg(t, T(3), T(3) + 0.6) * 0.9],
        top: (t) => [[0.95, 4.2, Z.will], 0.6 + 0.4 * seg(t, T(4), T(4) + 0.5)],
        horizon: (t) => 0.3 + 0.7 * seg(t, T(4), T(4) + 0.8),
      };
//@MUSIC
[['A2', 'E3', 'C4', 'G4'], ['C3', 'G3', 'E4', 'B4']]
//@SOUND
      for (let i = 0; i < 10; i++) k.play('coin', CUE.c1 + (CUE.c3 - CUE.c1) * (i / 10) + 0.05, { gain: 0.16 });
      for (let i = 0; i < 16; i++) k.play('paper', CUE.c3 + 0.25 + (CUE.c4 + 2.6 - CUE.c3) * Math.pow(i / 16, 0.6) * 0.62, { dur: 0.25, gain: 0.22, pan: (i % 2 ? 0.4 : -0.4) });
      k.play('ding', CUE.c4 + 0.2, { gain: 0.5 }); k.play('thud', CUE.c4 + 1.0, { gain: 0.35, f: 70 });
