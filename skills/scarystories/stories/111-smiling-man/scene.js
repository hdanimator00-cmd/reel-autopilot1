// 111 "The smiling man" — sodium-orange empty street. hook: a thin man dancing under a lamp | tall: close on him, head tipped to the sky |
// closer: he dances toward you | cross: he crosses too | shout: he freezes, turns, walks off | run: far away, then he charges |
// end: your window, empty street; then he dances in the hallway behind you.
Object.assign(C, { sky0: '#ffe2a0', sky1: '#c86a14', sky2: '#42200a', sky3: '#0c0603', rim: '#ffbe58', ink: '#070301', ink2: '#1c0e04' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#fffbe8';
  const man = (x, y, s, o = {}) => wolfman(x, y, s, { t, thin: 1, long: 0.55, eyes: 1, eyeCol: WHT, grin: 0.85, front: 1, ...o });
  // the dance: bouncing on toes, one arm waving, the head rolling
  const dance = (x, y, s, o = {}) => { const b = Math.abs(Math.sin(t * 3.4)); man(x + Math.sin(t * 1.7) * 18 * s, y - b * 14 * s, s, { wave: 0.8 + 0.2 * Math.sin(t * 3.4), walk: 3.4, float: 1, headRot: Math.sin(t * 1.7) * 0.28, reach: 0.5 + 0.45 * Math.sin(t * 3.4 + 1.5), ...o }); };
  const post = (x, y, h) => { g.save(); g.fillStyle = C.ink; g.fillRect(x - 4, y - h, 8, h); g.fillRect(x - 4, y - h, 40, 7); const rg = g.createRadialGradient(x + 34, y - h + 14, 3, x + 34, y - h + 14, 120); rg.addColorStop(0, 'rgba(255,210,120,0.7)'); rg.addColorStop(1, 'rgba(255,180,60,0)'); g.fillStyle = rg; g.fillRect(x - 90, y - h - 100, 250, 260); g.fillStyle = '#fff0c0'; g.fillRect(x + 24, y - h + 7, 22, 8); g.restore(); };
  const street = (mx = 390, my = 270, mr = 58) => { sky(t, { x: mx, y: my, r: mr }); [[-20, 220], [80, 300], [170, 190]].forEach(([x, h], i) => house(x, 600, 80, h, { windows: [[0.2, 0.2, 0.2, 0.12, i === 1], [0.6, 0.45, 0.2, 0.12, false]], rim: C.rim })); [[330, 200], [420, 320], [500, 230]].forEach(([x, h]) => house(x, 600, 80, h, { windows: [[0.2, 0.3, 0.2, 0.12, false], [0.6, 0.55, 0.2, 0.12, false]], rim: C.rim }));
    path('M0 600 L540 600 L540 800 L0 800 Z', '#150a03', { shadow: false }); g.fillStyle = 'rgba(255,190,90,0.25)'; for (let i = 0; i < 5; i++) { const y = 612 + i * i * 9 + i * 14; g.fillRect(268 - i * 2, y, 4 + i * 4, 10 + i * 5); } };

  if (shot === 'hook') { const tS = c.wt('hook', 'saw'), look = seg(t, tS - 0.15, tS + 0.15); g.save(); zoomAt(270, 500, 1.1 + ez(u) * 0.12 + look * 0.25); street(); post(70, 690, 340);
    if (look < 0.5) dance(280, 710, 1.35, { front: 0.2 + look, eyes: 0.4, headRot: -0.45 }); else man(280, 715, 1.35, { eyes: 1, grin: 1, reach: 0, headRot: 0.2 * look }); g.restore(); }

  if (shot === 'tall') { g.save(); zoomAt(270, 380, 1 + ez(u) * 0.2); street(420, 240, 50); man(250, 960, 2.5, { grin: seg(u, 0.35, 0.85), headRot: lerp(-0.55, -0.15, seg(u, 0.6, 0.9)), reach: 0, shake: 0.15 }); g.restore(); }

  if (shot === 'closer') { g.save(); zoomAt(270, 520, 1 + ez(u) * 0.08); street(); post(430, 690, 330); const k = ez(u), step = Math.sin(t * 3.4) * 0.05; dance(270, lerp(650, 790, k), lerp(0.75, 1.75, k + step)); g.restore(); }

  if (shot === 'cross') { const tH = c.wt('cross', 'he'), mine = seg(t, c.start + 0.1, tH), his = seg(t, tH, c.end - 0.2); g.save(); zoomAt(270, 540, 1.1); street(130, 260, 55); post(480, 700, 320);
    wolfman(lerp(120, 450, mine), 770, 1.25, { t, walk: mine < 1 ? 3 : 0, face: mine < 1 ? 1 : -1, eyes: 0, shake: his * 0.5 }); dance(lerp(110, 330, his), lerp(680, 750, his), lerp(1.0, 1.4, his), { headRot: -0.6, eyes: 0.8 }); g.restore(); }

  if (shot === 'shout') { const tSt = c.wt('shout', 'stopped'), tTu = c.wt('shout', 'turned'), go = seg(t, tTu, c.end); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.1); street();
    if (t < tSt) dance(330, 725, 1.35); else if (t < tTu) man(330, 725, 1.35, { reach: 0, headRot: 0.35, shake: 0.3 }); else man(lerp(330, 360, go), lerp(725, 625, go), lerp(1.35, 0.5, go), { front: 0, grin: 0, eyes: 0, walk: 2.4, reach: 0 });
    wolfman(90, 800, 1.5, { t, face: 1, eyes: 0, mouth: t < tSt ? 0.4 * Math.abs(Math.sin(t * 9)) : 0 }); g.restore(); }

  if (shot === 'run') { const tAg = c.wt('run', 'stopped'), tR = c.wt('run', 'ran'), r = clamp((t - tR) / Math.max(0.5, c.end - tR)); g.save(); zoomAt(270, 520, 1.15 + r * r * 0.2); street(); post(80, 690, 300);
    if (t < tAg) man(300, 632, 0.5, { front: 0, grin: 0, eyes: 0, walk: 2.4, reach: 0 }); else if (t < tR) man(300, 628, 0.52, { eyes: 1, reach: 0, headRot: 0.3 }); else man(lerp(300, 260, r), lerp(628, 900, r * r), lerp(0.52, 2.7, r * r), { walk: 11, reach: 1, grin: 1, shake: r }); g.restore(); }

  if (shot === 'end') { const tE = c.wt('end', 'empty'), tTh = c.wt('end', 'then'), inside = seg(t, tTh - 0.05, tTh + 0.05); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.18);
    if (inside < 0.5) { if (t < tE - 1.2) { g.fillStyle = '#241206'; g.fillRect(0, 0, W, BAND); doorway(160, 180, 230, 530, '#4a2a12'); wolfman(lerp(30, 150, seg(t, c.start, tE - 1.4)), 770, 1.5, { t, face: 1, reach: 0.8, eyes: 0 }); path('M0 710 L540 710 L540 800 L0 800 Z', '#0a0502', { shadow: false }); }
      else { street(); post(240, 690, 330); windowPOV(t, 70, 140, 470, 660); } }
    else { g.fillStyle = '#1a0c04'; g.fillRect(0, 0, W, BAND); path('M0 0 L150 190 L150 560 L0 800 Z', '#2c1606', { shadow: false }); path('M540 0 L390 190 L390 560 L540 800 Z', '#2c1606', { shadow: false }); path('M0 800 L150 560 L390 560 L540 800 Z', '#0c0603', { shadow: false });
      doorway(215, 270, 110, 290, '#3a1e0a', 0.9, () => { sky(t, { x: 270, y: 360, r: 40 }); }); const k = seg(t, tTh, c.D); dance(270, lerp(590, 740, k), lerp(0.9, 1.6, k), { eyes: 1, grin: 1 }); }
    g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { sky(t, { x: 270, y: 300, r: 170 }); man(250, 1000, 3.0, { grin: 1, reach: 0, headRot: 0.25 }); });
  dips(t, c);
};
