// 108 "The Churel" — long-form (owner 19 Nov 2026), golden saffron-yellow. 25 shots, 7 chapters:
// road (the banyan road; look at their feet) · arjun (a dare on video; the last frame: his own feet, backwards) · night (the wrong bus stop; a woman in a red sari) ·
// ask ("walk me home?"; the sari hides her feet; anklets behind me) · turn (Arjun on the road, hand out; his feet point backwards) ·
// run (dawn; Grandmother at the door) · home (tea by the fire; the light falls on her feet; "she waits wherever you're going").
Object.assign(C, { sky0: '#fff6b0', sky1: '#e8bc1a', sky2: '#4a3606', sky3: '#0e0a02', rim: '#ffe060', ink: '#060402', ink2: '#2a2006' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, SARI = '#b0101a', WHT = '#fff6e0', ROAD = '#3a2a0a';
  const push = (cx, cy, a = 1, b = 1.12) => zoomAt(cx, cy, lerp(a, b, ez(u)));
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.15, eyes: 0, ...o });
  const arjun = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.1, eyes: 0, ...o });
  const churel = (x, y, s, o = {}) => wolfman(x, y, s, { t, robe: 1, robeCol: '#3a050c', hair: 'long', eyes: 0, eyeCol: WHT, ...o });
  const gran = (x, y, s, o = {}) => wolfman(x, y, s, { t, robe: 1, robeCol: '#2a1206', hair: 'long', hunch: 0.5, eyes: 0, eyeCol: WHT, ...o });
  const lit = (x, y, r, a = 0.25, col = '255,220,120') => { const lg = g.createRadialGradient(x, y, 0, x, y, r); lg.addColorStop(0, `rgba(${col},${a})`); lg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = lg; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const banyan = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = C.ink; g.beginPath(); g.ellipse(0, -250, 190, 95, 0, 0, TAU); g.fill(); g.fillRect(-28, -250, 56, 250); g.strokeStyle = C.ink; g.lineWidth = 2; for (let i = 0; i < 30; i++) { const x0 = -170 + i * 12; g.beginPath(); g.moveTo(x0, -200); g.quadraticCurveTo(x0 + Math.sin(t * 0.8 + i) * 5, -100, x0 + Math.sin(i) * 6, -10 - hash(i) * 70); g.stroke(); } g.restore(); };
  const lamp = (x, y, k = 1) => { g.fillStyle = C.ink; g.fillRect(x - 3, y - 170, 6, 170); const fl = hash(Math.floor(t * 10) + x) > 0.85 ? 0.3 : 1; g.save(); g.fillStyle = '#ffe07a'; g.shadowColor = '#ffe07a'; g.shadowBlur = 30 * fl; g.globalAlpha = (0.6 + 0.4 * fl) * k; g.fillRect(x - 8, y - 186, 16, 18); g.restore(); g.save(); g.globalAlpha = 0.14 * fl * k; g.fillStyle = '#ffe07a'; g.beginPath(); g.moveTo(x, y - 170); g.lineTo(x - 70, y); g.lineTo(x + 70, y); g.fill(); g.restore(); };
  const road = (mx = 270, my = 220, mr = 110) => { sky(t, { x: mx, y: my, r: mr }); hills(600, C.ink2, 18, 4); ground(640); g.fillStyle = ROAD; g.beginPath(); g.moveTo(240, 642); g.lineTo(300, 642); g.lineTo(560, 800); g.lineTo(-20, 800); g.fill(); };
  const anklet = (x, y, a = 1) => { g.save(); g.globalAlpha = a; g.fillStyle = '#ffe060'; g.shadowColor = '#ffe060'; g.shadowBlur = 8; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(x - 12 + i * 4, y + Math.sin(i + t * 9) * 1.2, 1.8, 0, TAU); g.fill(); } g.restore(); };
  // feet seen close: toes point left (forwards) or right (backwards) relative to walking direction
  const feet = (x, y, s, back, col = C.ink, pants = 0, hem = null) => { g.save(); g.translate(x, y); g.scale(s, s); lit(0, -10, 150, 0.45, '255,226,140'); g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(0, 6, 80, 8, 0, 0, TAU); g.fill();
    [-24, 24].forEach((fx) => { const d = back ? 1 : -1; path(`M${fx - 9} -170 L${fx + 9} -170 L${fx + 8} -12 Q${fx + 8 + d * 6} -8 ${fx + d * 30} -6 Q${fx + d * 46} -3 ${fx + d * 42} 3 L${fx - d * 2} 4 Q${fx - d * 12} 3 ${fx - 9} -10 Z`, col, { rim: '#ffe060', rimA: 0.7, blur: 6, dx: 2, dy: 2 });
      g.fillStyle = col; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(fx + d * (38 + k * 1.2), -4 + k * 1.6, 2.2 - k * 0.2, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(255,224,96,0.5)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(fx + d * 6, -12); g.quadraticCurveTo(fx + d * 18, -10, fx + d * 26, -6); g.stroke(); });
    if (pants) { [-24, 24].forEach((fx) => path(`M${fx - 16} -300 L${fx + 16} -300 L${fx + 15} ${-60 - pants * 70} L${fx - 15} ${-60 - pants * 70} Z`, '#141414', { rim: '#ffe060', rimA: 0.45, blur: 6 })); }
    if (hem) hem(); g.restore(); };
  // a sari hem: dark crimson drape, folds, a gold border catching the lamp
  const sariHem = (x, y, s, sw = 0) => { g.save(); g.translate(x + sw, y); g.scale(s, s); const gd = g.createLinearGradient(0, -220, 0, 0); gd.addColorStop(0, '#1a0206'); gd.addColorStop(1, '#4a0610'); path('M-90 -230 L90 -230 Q100 -100 108 -6 L-108 -6 Q-100 -100 -90 -230 Z', gd, { rim: '#ffe060', rimA: 0.35, blur: 10 });
    g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 3; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 22, -220); g.quadraticCurveTo(i * 26 + Math.sin(t * 1.2 + i) * 4, -110, i * 30, -8); g.stroke(); }
    g.save(); g.fillStyle = '#c89a2a'; g.shadowColor = '#ffe060'; g.shadowBlur = 10; g.fillRect(-108, -20, 216, 8); g.fillStyle = '#ffe060'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(-100 + i * 12, -16, 1.6, 0, TAU); g.fill(); } g.restore(); g.restore(); };
  const hut = (dark = 0) => { g.fillStyle = '#4a3410'; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.2)'; for (let y = 0; y < 640; y += 30) g.fillRect(-600, y, 1800, 2); path('M0 640 L540 640 L540 800 L0 800 Z', '#2a1c08', { shadow: false }); lit(120, 600, 260, 0.45, '255,170,60'); g.fillStyle = '#ff9a2a'; g.save(); g.shadowColor = '#ff9a2a'; g.shadowBlur = 30; [[110, 640], [126, 636], [100, 638]].forEach(([fx, fy], i) => { g.beginPath(); g.moveTo(fx - 8, fy); g.quadraticCurveTo(fx, fy - 30 - 8 * Math.sin(t * 7 + i), fx + 8, fy); g.fill(); }); g.restore(); if (dark) { g.fillStyle = `rgba(0,0,0,${dark})`; g.fillRect(0, 0, W, BAND); } };
  const vid = (draw) => phone(270, 420, 1.45, (w, h) => { g.fillStyle = '#0a0802'; g.fillRect(0, 0, w, h); g.save(); draw(w, h); g.restore(); g.fillStyle = '#e0302a'; g.beginPath(); g.arc(14, 14, 4, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.font = '9px Arial'; g.fillText('REC 00:13:07', 22, 17); });

  const S = {
    r01: () => { push(270, 560, 1.0, 1.12); road(); banyan(120, 660, 0.85); lamp(430, 660); },
    r02: () => { push(380, 600, 1.1, 1.3); road(400, 220, 90); banyan(80, 660, 0.85); lamp(250, 660); [[430, 646, 0.8], [490, 648, 0.7], [380, 650, 0.6], [640, 646, 0.9]].forEach(([x, y, s2]) => grave(x, y, s2)); },
    r03: () => { push(270, 560, 1.25, 1.35); hut(); gran(160, 790, 1.2, { face: 1 }); me(380, 800, 0.95, { face: -1 }); },
    r04: () => { zoomAt(270, 330, lerp(1.15, 1.3, ez(u))); road(270, 220, 150); churel(270, 980, 2.6, { front: 1, reach: seg(u, 0.3, 0.8) * 0.5 }); },
    r05: () => { zoomAt(270, 640, lerp(2.0, 2.4, ez(u))); road(); feet(270, 676, 1.15, seg(u, 0.3, 0.5) > 0.5); },
    a01: () => { push(270, 560, 1.15, 1.3); road(); banyan(120, 660, 0.85); lamp(430, 660); arjun(lerp(200, 340, ez(u)), 720, 0.9, { face: 1, walk: 1.6, hold: 'lantern' }); },
    a02: () => { zoomAt(160, 640, lerp(1.6, 2.0, ez(u))); road(); banyan(120, 660, 0.85); g.save(); g.fillStyle = '#1a1a1a'; g.translate(170, 640); g.rotate(0.2); roundRect(-14, -26, 28, 52, 5); g.fill(); g.fillStyle = '#ffe07a'; g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 4); g.fillRect(-10, -20, 20, 38); g.restore(); },
    a03: () => { push(270, 420, 1.1, 1.3); g.fillStyle = '#0a0802'; g.fillRect(0, 0, W, BAND); vid((w, h) => { g.fillStyle = ROAD; g.fillRect(0, 0, w, h); g.translate(w / 2, h * 0.75); feet(0, 0, 0.6, true, C.ink, 1); }); },
    n01: () => { push(270, 560, 1.1, 1.25); road(); lamp(430, 660); const bx = lerp(260, 900, seg(u, 0.4, 1)); path(`M${bx - 110} 690 L${bx + 110} 690 L${bx + 110} 590 L${bx - 100} 590 Z`, C.ink, { rim: C.rim, rimA: 0.4 }); g.save(); g.fillStyle = '#ffe07a'; g.globalAlpha = 0.6; for (let i = 0; i < 4; i++) g.fillRect(bx - 90 + i * 48, 604, 34, 24); g.restore(); me(180, 720, 0.9, { face: 1 }); },
    n02: () => { push(270, 520, 1.2, 1.4); road(); banyan(170, 660, 1.0); lamp(430, 660); },
    n03: () => { push(170, 560, 1.4, 1.6); road(); banyan(120, 660, 0.85); lamp(430, 660); churel(190, 690, 0.95, { face: 1, front: seg(u, 0.4, 0.9) }); },
    k01: () => { zoomAt(270, 330, lerp(1.2, 1.4, ez(u))); road(270, 220, 150); churel(270, 980, 2.6, { front: 1, reach: seg(u, 0.4, 0.8) * 0.6, grin: seg(u, 0.1, 0.4) * 0.15 }); },
    k02: () => { zoomAt(270, 640, lerp(2.0, 2.3, ez(u))); road(); g.save(); g.translate(270, 676); lit(0, -10, 150, 0.45, '255,226,140'); g.restore(); sariHem(270, 676, 0.62, Math.sin(t * 1.4) * 3); },
    k03: () => { const jj = (k) => seg(u, k, k + 0.1); push(270, 560, 1.25, 1.4); road(); lamp(430, 660); me(lerp(300, 380, ez(u)), 760, 1.1, { face: 1, walk: 2.6 }); churel(lerp(120, 290, ez(u)), 760, 1.1, { face: 1, walk: 1.6, front: 0.2 }); anklet(lerp(120, 290, ez(u)), 756, 0.6 + 0.4 * Math.sin(t * 12)); },
    t01: () => { push(270, 460, 1.2, 1.4); road(270, 220, 90); lamp(430, 660); me(270, 1000, 2.2, { face: 1, front: seg(u, 0.2, 0.6) }); },
    t02: () => { zoomAt(270, 420, lerp(1.2, 1.4, ez(u))); road(270, 220, 110); arjun(270, 900, 2.0, { front: 1, reach: seg(u, 0.3, 0.7) * 0.9, eyes: 0.4, eyeCol: WHT, grin: 0.25 }); },
    t03: () => { zoomAt(270, 640, lerp(2.0, 2.3, ez(u))); road(); feet(270, 676, 1.15, true, C.ink, seg(u, 0.4, 0.9)); },
    t04: () => { zoomAt(270, 650, lerp(2.3, 2.6, ez(u))); road(); feet(270, 676, 1.15, true, C.ink, 1); const p = Math.max(0, Math.sin((t - c.start) * 5)) ** 8; g.fillStyle = `rgba(255,220,60,${0.12 * p})`; g.fillRect(0, 0, W, BAND); },
    u01: () => { push(270, 560, 1.2, 1.3); road(); banyan(-100, 660, 0.85); lamp(130, 660); me(lerp(200, 520, ez(u)), 760, 1.1, { face: 1, walk: 3.4 }); churel(lerp(40, 330, ez(u)), 760, 1.1, { face: 1, walk: 2.6, eyes: 0.6 }); arjun(lerp(-40, 250, ez(u)), 760, 1.05, { face: 1, walk: 2.6 }); },
    u02: () => { push(270, 560, 1.1, 1.25); sky(t, { x: 120, y: 520, r: 60 }, { c0: '#fff0c0', c1: '#c8a05a', c2: '#5a4a2a', c3: '#1a140a' }); hills(600, C.ink2, 18, 4); ground(680); path('M260 680 L260 520 L360 460 L460 520 L460 680 Z', '#2a1c08', { rim: C.rim, rimA: 0.3 }); g.save(); g.fillStyle = '#ffb04a'; g.shadowColor = '#ffb04a'; g.shadowBlur = 24; g.fillRect(340, 580, 40, 100); g.restore(); gran(360, 690, 0.85, { front: 1 }); me(lerp(100, 260, ez(u)), 720, 1.0, { face: 1, walk: 2.6 }); },
    h01: () => { push(270, 560, 1.25, 1.35); hut(); gran(220, 790, 1.15, { face: 1, reach: 0.5 }); me(380, 800, 0.95, { face: -1, kneel: 0.8 }); },
    h02: () => { push(220, 680, 1.5, 1.8); hut(); g.save(); g.globalAlpha = seg(u, 0.2, 0.7) * 0.6; g.fillStyle = '#fff2c0'; g.beginPath(); g.moveTo(540, 300); g.lineTo(540, 700); g.lineTo(120, 800); g.lineTo(80, 760); g.fill(); g.restore(); gran(220, 790, 1.15, { face: 1, kneel: 0.9 }); },
    h03: () => { zoomAt(220, 650, lerp(2.3, 2.6, ez(u))); hut(); g.save(); g.globalAlpha = 0.5; g.fillStyle = '#fff2c0'; g.beginPath(); g.moveTo(540, 300); g.lineTo(540, 700); g.lineTo(120, 800); g.lineTo(80, 760); g.fill(); g.restore(); feet(220, 676, 1.0, true, C.ink, 0, () => { g.save(); g.translate(0, -34); g.scale(0.62, 1.4); sariHem(0, 0, 1); g.restore(); }); anklet(196, 662); anklet(244, 662); },
    h04: () => { zoomAt(270, 330, lerp(1.3, 1.6, ez(u))); hut(0.3); gran(270, 980, 2.5, { front: 1, eyes: seg(u, 0.2, 0.6), grin: seg(u, 0.4, 0.9) * 0.6 }); },
    h05: () => { push(270, 440, 1.3, 1.5); hut(0.4); path('M330 240 L490 240 L490 640 L330 640 Z', '#2a1c08', { rim: C.rim, rimA: 0.2 }); const cl = seg(u, 0.5, 0.75); g.save(); g.fillStyle = '#fff2c0'; g.globalAlpha = 0.6 * (1 - cl); g.fillRect(330 + 160 * cl, 240, 160 * (1 - cl), 400); g.restore(); anklet(260, 600, 1); },
  };
  g.save(); (S[shot] || (() => {}))(); g.restore();
  // after the last line: the Churel's face, inches away, hair falling, eyes white
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { hut(0.6); churel(250, 1060, 3.2, { front: 1, eyes: 1, eyeCol: WHT, grin: 0.9 }); });
  dips(t, c);
};
