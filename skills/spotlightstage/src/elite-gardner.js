//@CARDS
[
    { place: 'BOSTON, 1990', lines: ['$500 MILLION', 'IN 81 MINUTES'] },
    { place: 'THE NIGHT', lines: ['TWO FAKE', 'POLICEMEN'] },
    { place: 'THE BASEMENT', lines: ['BOTH GUARDS', 'HANDCUFFED'] },
    { place: 'THE GALLERY', count: [[13, 'WORK', 'WORKS']], pre: '', sub: 'CUT FROM FRAMES' },
    { place: 'TODAY', lines: ['$10M REWARD', 'UNCLAIMED'] },
  ]
//@ART
      // the gallery: dark green damask, then the museum's front door at night, parting
      const gallery = walls((c) => { c.fillStyle = '#1e3a2e'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.fillStyle = 'rgba(200,180,120,0.08)'; for (let y = 0.6; y < 8.6; y += 0.6) for (let x = -WALLW; x < WALLW; x += 0.6) { c.beginPath(); c.ellipse(x + (Math.round(y / 0.6) % 2) * 0.3, y, 0.12, 0.2, 0, 0, TAU); c.fill(); }
        c.fillStyle = '#5a3a22'; c.fillRect(-WALLW, 0, WALLW * 2, 1.0); c.fillStyle = GOLD; c.fillRect(-WALLW, 1.0, WALLW * 2, 0.06); label(c, 'ISABELLA STEWART GARDNER MUSEUM', 0, 7.6, 0.17, '700 100px "Oswald"', '#e8d8a8'); });
      const frameArt = (w, h, paint) => [{ pts: rect(-w / 2 - 0.14, 0, w / 2 + 0.14, h + 0.28), holes: [rect(-w / 2, 0.14, w / 2, h + 0.14)], fill: GOLD }, ...(paint ? [{ pts: rect(-w / 2, 0.14, w / 2, h + 0.14), fill: '#2a2a30', cut: false }, { draw: paint }] : [])];
      const storm = (c) => { c.fillStyle = '#3a4a5a'; c.fillRect(-0.7, 0.14, 1.4, 1.0); c.fillStyle = '#1a2a3a'; c.beginPath(); c.moveTo(-0.7, 0.14); c.quadraticCurveTo(-0.2, 0.7, 0.7, 0.3); c.lineTo(0.7, 0.14); c.fill();
        c.fillStyle = '#6a4a2a'; c.beginPath(); c.moveTo(-0.3, 0.45); c.lineTo(0.3, 0.6); c.lineTo(0.2, 0.4); c.lineTo(-0.25, 0.32); c.fill(); c.fillStyle = '#e8e0cc'; c.beginPath(); c.moveTo(0, 0.55); c.lineTo(0.05, 1.05); c.lineTo(0.3, 0.6); c.fill(); };
      const concert = (c) => { c.fillStyle = '#4a4030'; c.fillRect(-0.55, 0.14, 1.1, 1.1); c.fillStyle = '#c8a050'; c.fillRect(-0.45, 0.25, 0.4, 0.3); [[-0.25, '#e8d8b0'], [0.05, '#8a2a2a'], [0.3, '#2a3a5a']].forEach(([x, col]) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, 0.6, 0.1, 0.22, 0, 0, TAU); c.fill(); c.fillStyle = SKINC; c.beginPath(); c.arc(x, 0.88, 0.06, 0, TAU); c.fill(); c.fillStyle = col; }); };
      const frames = [[-1.0, 3.0, 1.4, 1.0, storm], [0.9, 3.2, 1.1, 1.1, concert]].map(([x, y, w, h, p], i) => { const f = H(frameArt(w, h, null), Z.far + 0.12, [[-0.4, h + 0.28], [0.4, h + 0.28]], 100 + i); f.position.set(x, y, f.position.z); const pic = H([{ pts: rect(-w / 2, 0.14, w / 2, h + 0.14), fill: '#2a2a30' }, { draw: p }], Z.far + 0.1, [], 110 + i); pic.userData.home = [x, y]; return { f, pic }; });
      const door = H([{ pts: rect(-1.2, 0, 1.2, 3.4), fill: '#3a2a1a' }, { pts: rect(-1.0, 0.1, -0.05, 3.2), fill: '#5a3a22', cut: false }, { pts: rect(0.05, 0.1, 1.0, 3.2), fill: '#5a3a22', cut: false }, { pts: ell(-0.2, 1.6, 0.06, 0.06, 10), fill: GOLD, cut: false }, { pts: ell(0.2, 1.6, 0.06, 0.06, 10), fill: GOLD, cut: false }, { draw(c) { label(c, '280 THE FENWAY', 0, 3.0, 0.12, '700 100px "Oswald"', '#e8d8a8'); } }], Z.mid, [], 120);
      const moon = H([{ pts: ell(0, 0, 0.4, 0.4, 24), fill: '#f4ecd0' }], Z.far - 0.1, [], 121);
      const cops = [A(1.75, { coat: '#1e2a4a', hat: 'cap', hatCol: '#1e2a4a', badge: true, moustache: '#1a1410' }, 84), A(1.7, { coat: '#1e2a4a', hat: 'cap', hatCol: '#1e2a4a', badge: true, glasses: true }, 85)];
      const guard = A(1.65, { coat: '#6a6a72', hair: '#5a3418', mood: 'shock' }, 86, 1);
      const cuffs = H(P.handcuffs(), Z.will, [[0, 0.38]], 122); cuffs.scale.setScalar(1.6);
      const knife = H([{ pts: [[-0.5, 0], [0.3, 0], [0.5, 0.06], [0.3, 0.12], [-0.5, 0.12]], fill: '#c8ccd2' }, { pts: rect(-0.8, 0.0, -0.5, 0.12), fill: '#1a1a1e' }], Z.plane, [[-0.6, 0.12]], 123);
      const reward = H([{ pts: rect(-1.1, 0, 1.1, 1.5), fill: '#f4ecd8' }, { draw(c) { label(c, 'REWARD', 0, 1.25, 0.24, '800 100px "Playfair Display"', '#1a1a1a'); label(c, '$10,000,000', 0, 0.8, 0.32, '700 100px "Oswald"', CRIMSON); label(c, 'FOR INFORMATION · FBI', 0, 0.4, 0.1, '700 100px "Oswald"', '#1a1a1a'); } }], Z.will, [[-0.8, 1.5], [0.8, 1.5]], 124);
      const ACT = {
        tints: ['#ffd890', '#9ab4e8', '#d0d4dc', '#ffc98a', '#ffe2bd'],
        update(t) {
          // hook: the paintings are pulled out of their frames, leaving them empty
          const night = seg(t, CUE.c1 - 0.2, CUE.c1 + 0.6) * (1 - seg(t, CUE.c3 - 0.4, CUE.c3 + 0.4)); door.position.set(0, 7.5 * (1 - night), door.position.z); door.visible = night > 0.01; moon.position.set(-1.4, 6.0 + 3 * (1 - night), moon.position.z); moon.visible = night > 0.01;
          frames.forEach(({ f, pic }, i) => { const [x, y] = pic.userData.home, cutA = seg(t, 1.2 + i * 0.5, 1.9 + i * 0.5, E.in) * (1 - seg(t, CUE.c3 - 0.2, CUE.c3 + 0.2)), cutB = seg(t, CUE.c3 + 0.6 + i * 0.7, CUE.c3 + 1.3 + i * 0.7, E.in);
            const gone = t < CUE.c3 ? cutA : cutB; pic.position.set(x, y + 8 * gone, pic.position.z); f.visible = pic.visible = night < 0.99; });
          cops.forEach((g, i) => slideX(g, t, -2.05 + i * 0.5, CUE.c1 + 0.4 + i * 0.3, CUE.c4, -6, -7));
          slideX(guard, t, -1.0, CUE.c2 - 0.2, CUE.c3 - 0.2, 6, 6); fly(cuffs, t, -0.5, 2.6, CUE.c2 + 0.8, CUE.c3 - 0.2, { ease: E.outBack });
          fly(knife, t, 0.4, 4.6, CUE.c3 + 0.2, CUE.c4); knife.rotation.z = -0.6 + 0.3 * Math.sin(t * 3);
          fly(reward, t, 0.1, 4.6, CUE.c4 + 0.6, null, { ease: E.outBack });
        },
        follow: (t) => [t < CUE.c2 + 0.5 ? cops[0].position.x + 0.3 : guard.position.x, 1.4, Z.crowd],
        spot2: (t) => [[0, 3.6, Z.far + 0.1], 0.3 + 0.5 * (1 - seg(t, CUE.c1 - 0.2, CUE.c1 + 0.4)) + 0.5 * seg(t, CUE.c3, CUE.c3 + 0.4)],
        top: (t) => [[0.1, 5.2, Z.will], 0.2 + 0.9 * seg(t, CUE.c4 + 0.6, CUE.c4 + 1.2)],
        horizon: (t) => seg(t, CUE.c1, CUE.c1 + 0.6) * (1 - seg(t, CUE.c3 - 0.3, CUE.c3 + 0.3)) * 0.8,
      };
//@MUSIC
[['B2', 'F#3', 'D4', 'A4'], ['G2', 'D3', 'B3', 'F#4']]
//@SOUND
      for (let i = 0; i < 2; i++) k.play('slap', 1.2 + i * 0.5, { gain: 0.3 }); k.play('thud', CUE.c1 + 0.8, { gain: 0.4, f: 100 }); k.play('thud', CUE.c1 + 1.1, { gain: 0.4, f: 100 });
      k.play('key', CUE.c2 + 0.9, { gain: 0.45 }); k.play('slap', CUE.c2 + 1.0, { gain: 0.3 }); for (let i = 0; i < 2; i++) k.play('erase', CUE.c3 + 0.7 + i * 0.7, { dur: 0.5, gain: 0.4 });
      k.play('stamp', CUE.c4 + 0.9, { gain: 0.5 }); k.play('bell', CUE.c4 + 1.6, { gain: 0.3 });
