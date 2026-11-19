//@CARDS
[
    { place: 'NEW ORLEANS, 2005', lines: ['BOUGHT FOR', '$1,175'] },
    { place: 'A SMALL AUCTION', lines: ['DAMAGED', '& IGNORED'] },
    { place: 'THE STUDIO', lines: ['UNDER THE PAINT:', 'DA VINCI?'] },
    { place: "CHRISTIE'S, 2017", lines: ['19 MINUTES', 'OF BIDDING'] },
    { place: 'SOLD', count: [[450, 'MILLION', 'MILLION']], sub: 'WHERE IS IT NOW?' },
  ]
//@ART
      // a small wood-panelled auction room, then Christie's red salon (walls part)
      const room = walls((c) => { c.fillStyle = '#6a4a2a'; c.fillRect(-WALLW, 0, WALLW * 2, 8.6); c.strokeStyle = 'rgba(30,15,5,0.5)'; c.lineWidth = 0.04; for (let x = -WALLW; x < WALLW; x += 0.5) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 8.6); c.stroke(); }
        label(c, 'ST. CHARLES AUCTION · LOT 664', 0, 7.5, 0.16, '700 100px "Oswald"', '#e8d8a8'); });
      const salon = flat([{ pts: rect(-WALLW, 0, WALLW, 8.6), fill: '#7a1420' }, { draw(c) { c.fillStyle = 'rgba(255,220,160,0.06)'; for (let x = -WALLW; x < WALLW; x += 0.4) c.fillRect(x, 0, 0.2, 8.6); label(c, "CHRISTIE'S · NEW YORK", 0, 7.6, 0.2, '700 100px "Oswald"', GOLD); } }], Z.far - 0.05, 150);
      // the painting: a robed figure, one hand raised, a glass orb; a brown overpainted layer that is peeled away
      const pW = 1.3, pH = 1.8;
      const mundi = (c) => { c.fillStyle = '#14100c'; c.fillRect(-pW / 2, 0.14, pW, pH); c.fillStyle = '#2a3a6a'; c.beginPath(); c.moveTo(-0.5, 0.14); c.lineTo(0.5, 0.14); c.lineTo(0.3, 1.2); c.lineTo(-0.3, 1.2); c.fill();
        c.fillStyle = SKINC; c.beginPath(); c.ellipse(0, 1.42, 0.17, 0.21, 0, 0, TAU); c.fill(); c.fillStyle = '#5a3a1a'; c.beginPath(); c.ellipse(0, 1.52, 0.22, 0.24, 0, Math.PI, 0); c.fill(); c.fillRect(-0.22, 1.1, 0.07, 0.4); c.fillRect(0.15, 1.1, 0.07, 0.4);
        c.fillStyle = SKINC; c.fillRect(0.25, 0.95, 0.06, 0.28); c.fillStyle = 'rgba(220,235,255,0.55)'; c.beginPath(); c.arc(-0.22, 0.6, 0.2, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 0.015; c.stroke(); };
      const frame = H([{ pts: rect(-pW / 2 - 0.15, 0, pW / 2 + 0.15, pH + 0.28), holes: [rect(-pW / 2, 0.14, pW / 2, pH + 0.14)], fill: GOLD }, { pts: rect(-pW / 2, 0.14, pW / 2, pH + 0.14), fill: '#14100c' }, { draw: mundi }], Z.plane, [[-0.5, pH + 0.28], [0.5, pH + 0.28]], 151);
      const dirt = H([{ pts: rect(-pW / 2, 0.14, pW / 2, pH + 0.14), fill: '#5a4020' }, { draw(c) { c.strokeStyle = 'rgba(20,10,0,0.55)'; c.lineWidth = 0.012; for (let i = 0; i < 26; i++) { c.beginPath(); c.moveTo(-0.6 + (i * 0.37) % 1.2, 0.2 + (i * 0.71) % 1.7); c.lineTo(-0.5 + (i * 0.53) % 1.1, 0.3 + (i * 0.29) % 1.6); c.stroke(); } c.fillStyle = 'rgba(30,20,8,0.5)'; c.beginPath(); c.ellipse(0, 1.4, 0.2, 0.25, 0, 0, TAU); c.fill(); } }], Z.plane + 0.02, [], 152);
      const tag = H(P.priceTag('$1,175'), Z.plane + 0.05, [[0.4, 0.25]], 153);
      const dealers = [A(1.7, { coat: '#3a4a6a', hair: '#5a3418', glasses: true, mood: 'smile' }, 91), A(1.7, { coat: '#5a4a3a', hair: '#8a8a8a', mood: 'smile' }, 92)];
      const restorer = A(1.65, { coat: '#f4f0e6', hairBack: '#3a2414', hair: '#3a2414', glasses: true }, 93, 1);
      const brush = H([{ pts: rect(-0.02, 0, 0.02, 0.5), fill: '#6a4a2a' }, { pts: [[-0.04, 0.5], [0.04, 0.5], [0.02, 0.62], [-0.02, 0.62]], fill: '#c8a050' }], Z.plane + 0.08, [], 154);
      const who = H(P.sign('LEONARDO DA VINCI?', '#1a1a1e', '#e8c060', 2.2).slice(1), Z.will, [[0, 1.45]], 155);
      const gavelP = H(P.gavel(), Z.will, [], 156); gavelP.scale.setScalar(1.6); const clock = H(P.clock(4), Z.will, [[0, 0.98]], 157); clock.scale.setScalar(0.9);
      const bidders = A(1.5, { coat: '#2a2a30', hold: 'sign', holdText: '$400M' }, 94, 1), bidder2 = A(1.55, { coat: '#3a2a3a', hold: 'sign', holdText: '$450M' }, 95, 1);
      const ACT = {
        tints: ['#ffd890', '#ffc98a', '#ffe2bd', '#ffc98a', '#ffd890'],
        update(t) {
          room.part(t, CUE.c3 - 0.6); salon.visible = t > CUE.c3 - 0.8;
          const up = seg(t, 0.2, 1.0, E.out); frame.position.set(0.3, 2.3 + 7 * (1 - up) + (t > CUE.c4 + 2.6 ? 9 * seg(t, CUE.c4 + 2.6, CUE.c4 + 3.6, E.in) : 0), frame.position.z); frame.rotation.z = 0.015 * Math.sin(t * 1.3);
          const peel = seg(t, CUE.c2 + 0.6, CUE.c2 + 2.8, E.inOut); dirt.position.set(frame.position.x + peel * 2.2, frame.position.y + peel * 1.2, dirt.position.z); dirt.rotation.z = -peel * 0.5; dirt.visible = peel < 0.99;
          tag.position.set(frame.position.x + 0.8, frame.position.y + 0.3, tag.position.z); tag.visible = t < CUE.c2 + 0.4; tag.rotation.z = 0.1 * Math.sin(t * 2);
          dealers.forEach((g, i) => slideX(g, t, -1.9 + i * 0.6, CUE.c1 - 0.2 + i * 0.3, CUE.c2 + 0.2, -6, -6));
          slideX(restorer, t, -1.5, CUE.c2, CUE.c3 - 0.4, 6, 6); brush.position.set(frame.position.x - 0.5 + 0.3 * Math.sin(t * 2), frame.position.y + 0.8, brush.position.z); brush.visible = t > CUE.c2 + 0.3 && t < CUE.c3 - 0.4;
          fly(who, t, 0.2, 3.95, CUE.c2 + 2.4, CUE.c3 - 0.3, { ease: E.outBack });
          fly(clock, t, -1.3, 4.6, CUE.c3 + 0.3, CUE.c4 + 0.3); gavelP.position.set(-1.0, 3.0 + 7 * (1 - seg(t, CUE.c3 + 0.6, CUE.c3 + 1.2)) + 8 * seg(t, CUE.c4 + 2.4, CUE.c4 + 3.0), gavelP.position.z); gavelP.rotation.z = t > CUE.c4 && t < CUE.c4 + 0.4 ? -0.6 : 0.2 * Math.sin(t * 4);
          slideX(bidders, t, -1.9, CUE.c3 + 0.5, null, -6); slideX(bidder2, t, -1.3, CUE.c3 + 0.9, null, -6);
        },
        follow: (t) => [t < CUE.c3 ? (t < CUE.c2 ? dealers[0].position.x + 0.3 : restorer.position.x) : bidders.position.x + 0.3, 1.4, Z.crowd],
        spot2: (t) => [[frame.position.x, frame.position.y + 1.0, Z.plane], 0.5 + 0.4 * seg(t, CUE.c2 + 2.0, CUE.c2 + 2.8)],
        top: (t) => [[0.3, 3.8, Z.plane], 0.3 + 0.7 * seg(t, CUE.c4, CUE.c4 + 0.5)],
        horizon: (t) => seg(t, CUE.c4 + 2.6, CUE.c4 + 3.6) * 0.8,
      };
//@MUSIC
[['D3', 'A3', 'F#4', 'C#5'], ['B2', 'F#3', 'D4', 'A4']]
//@SOUND
      k.play('stamp', 1.0, { gain: 0.4 }); k.play('slap', CUE.c1 + 0.5, { gain: 0.3 }); k.play('paper', CUE.c2 + 0.7, { dur: 1.5, gain: 0.5 }); k.play('sparkle', CUE.c2 + 2.6, { gain: 0.4, n: 4 });
      for (let i = 0; i < 6; i++) k.play('tick', CUE.c3 + 0.4 + i * 0.5, { gain: 0.3 }); k.play('stamp', CUE.c4 + 0.1, { gain: 0.6 }); k.play('success', CUE.c4 + 0.5, { gain: 0.4, f: 'C6' }); k.play('whoosh', CUE.c4 + 2.7, { dur: 1.0, gain: 0.3 });
