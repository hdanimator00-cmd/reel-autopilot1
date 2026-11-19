// 001 "The chain" — blood moon. hook: the neighbour at your door, you hand him a chain | dog: his yard, an empty kennel, no dog |
// night: full moon, your door stays shut | snap: in his lit window the werewolf rips the chain apart | roof: it lands on your roof |
// sky: looking up through your skylight, claws scrape the glass | end: its face fills the skylight, eyes on you.
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c;
  const man = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });
  const wolf = (x, y, s, o = {}) => wolfman(x, y, s, { t, w: 1, eyes: 1, ...o });

  if (shot === 'hook') { const tC = c.wt('hook', 'chain'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.1); sky(t, { x: 300, y: 230, r: 120 }); hills(560, C.ink2, 24, 2); ground(720);
    doorway(330, 450, 130, 270, '#3a1410', 1, () => { g.fillStyle = '#ffc070'; g.fillRect(330, 450, 130, 270); }); man(420, 790, 1.15, { face: -1, reach: 0.6 }); // your arm, in the lit doorway
    const give = seg(t, tC - 0.6, tC + 0.4); man(230, 790, 1.15, { face: 1, reach: 0.4 + give * 0.3 }); chainLinks(lerp(370, 300, give), 640, lerp(330, 270, give), 700, 8); g.restore(); }

  if (shot === 'dog') { const tN = c.wt('dog', "doesn't"); g.save(); zoomAt(270, 600, 1 + ez(u) * 0.12); sky(t, { x: 380, y: 220, r: 100 }); hills(580, C.ink2, 26, 4); fence(0, 540, 690, 46, C.ink2); ground(700);
    path('M90 700 L90 610 L150 560 L210 610 L210 700 Z', C.ink, { rim: C.rim, rimA: 0.4 }); g.fillStyle = '#000'; g.beginPath(); g.arc(150, 700, 34, Math.PI, 0); g.fill(); // the kennel
    path('M230 700 Q250 684 270 700 Z', C.ink, { shadow: false }); chainLinks(150, 690, 330, 704, 9, '#7a7a80'); man(390, 780, 1.15, { face: -1, front: seg(t, tN - 0.3, tN + 0.6) * 0.8, eyes: seg(t, tN, tN + 0.8) * 0.6 }); g.restore(); }

  if (shot === 'night') { g.save(); zoomAt(270, 420, 1 + ez(u) * 0.08); room(t, '#3a1418', 90, 120, 450, 560, () => { sky(t, { x: 270, y: 300, r: 140 }); hills(500, C.ink2, 20, 6); house(300, 560, 180, 120, { windows: [[0.2, 0.3, 0.22, 0.3, false]], rim: C.rim }); }, { glass: true });
    g.restore(); }

  if (shot === 'snap') { const tS = c.wt('snap', 'snap'), sn = seg(t, tS, tS + 0.25), fl = Math.max(0, 1 - Math.abs(t - tS - 0.05) / 0.2);
    g.save(); zoomAt(270, 420, 1.1 + ez(u) * 0.15); sky(t, { x: 120, y: 160, r: 70 }); house(70, 760, 400, 520, { windows: [], rim: C.rim });
    g.save(); g.fillStyle = '#ffb04a'; g.shadowColor = '#ffb04a'; g.shadowBlur = 30; g.fillRect(140, 330, 260, 300); g.restore(); g.save(); g.beginPath(); g.rect(140, 330, 260, 300); g.clip();
      wolf(270, 650, 1.25, { face: 1, arch: 0.6 * (1 - sn), reach: sn * 0.9, shake: (1 - sn) * 0.8, mouth: fl });
      if (sn < 1) chainLinks(150, 470, 270, 500, 7, '#3a3a40'); for (let i = 0; i < 6; i++) { const a = hash(i) * TAU, d = sn * 120; if (sn > 0) { g.fillStyle = '#3a3a40'; g.fillRect(270 + Math.cos(a) * d, 500 + Math.sin(a) * d + d * d * 0.004, 6, 4); } } g.restore();
    g.fillStyle = C.ink; g.fillRect(266, 330, 8, 300); g.fillRect(140, 476, 260, 8); g.restore(); if (fl > 0) { g.fillStyle = `rgba(255,240,220,${fl * 0.3})`; g.fillRect(0, 0, W, BAND); } }

  if (shot === 'roof') { const tL = c.wt('roof', 'landed'), dropY = lerp(-200, 360, seg(t, tL - 0.5, tL)), hit = Math.max(0, 1 - Math.abs(t - tL) / 0.3);
    g.save(); g.translate(Math.sin(t * 40) * hit * 6, 0); zoomAt(270, 500, 1 + ez(u) * 0.06); sky(t, { x: 270, y: 260, r: 170 }); hills(600, C.ink2, 20, 8);
    path('M50 800 L50 520 L270 360 L490 520 L490 800 Z', C.ink, { rim: C.rim, rimA: 0.4 }); g.save(); g.fillStyle = '#ffc070'; g.shadowColor = '#ffc070'; g.shadowBlur = 20; g.fillRect(120, 600, 60, 70); g.fillRect(360, 600, 60, 70); g.restore();
    wolf(270, Math.min(dropY, 362), 1.05, { face: -1, kneel: t > tL ? 1 - seg(t, tL + 0.2, tL + 1.2) : 0.3, arch: hit }); for (let i = 0; i < 10; i++) if (hit > 0) { g.fillStyle = `rgba(30,10,10,${hit})`; g.fillRect(270 + (hash(i) - 0.5) * 160 * (1.2 - hit), 360 - hash(i * 3) * 50 * (1.2 - hit), 4, 4); }
    g.restore(); }

  const skylight = (inner) => { g.fillStyle = '#12060a'; g.fillRect(0, 0, W, BAND); g.save(); g.beginPath(); g.rect(80, 120, 380, 520); g.clip(); inner(); g.fillStyle = 'rgba(200,220,255,0.07)'; g.fillRect(80, 120, 380, 520); g.restore();
    g.strokeStyle = '#2a1010'; g.lineWidth = 14; g.strokeRect(80, 120, 380, 520); g.lineWidth = 8; g.beginPath(); g.moveTo(270, 120); g.lineTo(270, 640); g.moveTo(80, 380); g.lineTo(460, 380); g.stroke(); };
  const scratches = (k) => { for (let i = 0; i < 4; i++) { const p = clamp(k * 4 - i); if (p <= 0) continue; g.save(); g.strokeStyle = 'rgba(255,240,230,0.75)'; g.lineWidth = 2; g.lineCap = 'round'; const x0 = 150 + i * 22;
    g.beginPath(); g.moveTo(x0, 240); g.lineTo(x0 + 30 * p, 240 + 200 * p); g.stroke(); g.restore(); } };

  if (shot === 'sky') { g.save(); zoomAt(270, 380, 1 + ez(u) * 0.1); skylight(() => { sky(t, { x: 360, y: 260, r: 110 }); wolf(270, 900, 2.0, { front: seg(u, 0.1, 0.6), reach: 0.9, eyes: 0.9 }); /* it crouches over the glass, peering in */ }); scratches(seg(u, 0.2, 0.9)); g.restore(); }

  if (shot === 'end') { const tN = c.wt('end', 'borrow'); g.save(); zoomAt(270, 360, 1.05 + ez(u) * 0.2); skylight(() => { sky(t, { x: 380, y: 200, r: 90 }); 
      wolf(250, 1010, 3.0, { front: 1, eyes: 1, grin: 0.55 + 0.45 * Math.abs(Math.sin((t - tN) * 6)) * seg(t, tN - 0.2, tN + 0.2) * (1 - seg(t, tN + 0.9, tN + 1.2)) }); }); scratches(1); chainLinks(150, 560, 330, 600, 9, '#8a8a90', 4); g.restore(); }

  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 200, r: 160 }); wolfman(250, 1000, 3.4, { t, w: 1, front: 1, eyes: 1, grin: 1 }); });
  dips(t, c);
};
