// 007 "Night shift rules" — fluorescent green over an empty petrol station. hook: the station alone on the road, push to the kiosk, the clock 3:13 |
// rule2: inside, a customer at the counter with no shadow; yours stretches on the floor | rule3: out at the far pump, a man in a yellow coat
// stands still; you duck behind the counter | night: she takes the cigarettes, no shadow | knock: the glass door shakes, nobody outside — then
// he is behind you | twist: he leans in; the light dies and your own shadow is gone. Jump scare: his face.
Object.assign(C, { sky0: '#eaffb8', sky1: '#6a9a2a', sky2: '#16260a', sky3: '#030502', rim: '#d8ff7a', ink: '#030402', ink2: '#0e1a06' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, TUBE = '#efffd0', FLOOR = '#1a220e', WALL = '#2a3618', COAT = '#a8860e', WHT = '#f4ffe0';
  const flick = (k = 1) => 1 - k * (hash(Math.floor(t * 12)) > 0.9 ? 0.5 : 0); // the tube light stutters
  const clerk = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, shirt: '#16220c', ...o });
  const lady = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', robe: '#0a0e06', eyes: 0, ...o });
  const coat = (x, y, s, o = {}) => wolfman(x, y, s, { t, ink: '#5e4a06', rim: '#ffd84a', shirt: COAT, eyes: 0, hunch: 0.2, ...o }); // the yellow coat reads from across the forecourt
  const wallShadow = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.transform(1, 0, -0.55, 0.9, 0, 0); g.translate(-x, -y); wolfman(x + 40, y, s * 1.3, { t, ink: 'rgba(0,0,0,0.28)', rim: 'rgba(0,0,0,0)', eyes: 0, ...o }); g.restore(); };
  const shadowOf = (x, y, s, dir = 1) => { g.save(); g.fillStyle = 'rgba(0,0,0,0.55)'; g.translate(x, y); g.transform(1, 0, dir * -1.4, 0.3, 0, 0); g.beginPath(); g.ellipse(0, -90 * s, 22 * s, 95 * s, 0, 0, TAU); g.fill(); g.restore(); };
  const clock313 = (x, y, s, on = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#0a0a08'; roundRect(-56, -24, 112, 48, 6); g.fill(); g.fillStyle = `rgba(255,60,40,${on})`; g.shadowColor = '#ff3a2a'; g.shadowBlur = 14; g.font = '700 34px "Courier New", monospace'; g.textAlign = 'center'; g.fillText('3:13', 0, 12); g.restore(); };
  const station = (o = {}) => { sky(t, { x: 120, y: 200, r: 60 }); hills(560, C.ink2, 14, 9); ground(700);
    g.fillStyle = '#0c1206'; g.fillRect(0, 700, W, 100); g.fillStyle = 'rgba(239,255,208,0.5)'; for (let x = 0; x < W; x += 70) g.fillRect(x, 750, 36, 4); // road
    const lg = g.createRadialGradient(200, 420, 20, 200, 560, 330); lg.addColorStop(0, `rgba(230,255,190,${0.45 * flick()})`); lg.addColorStop(1, 'rgba(230,255,190,0)'); g.fillStyle = lg; g.fillRect(0, 300, 400, 400);
    path('M30 330 L370 330 L370 300 L30 300 Z', '#0a1006', { rim: C.rim, rimA: 0.5 }); g.save(); g.fillStyle = TUBE; g.shadowColor = TUBE; g.shadowBlur = 22; g.globalAlpha = flick(); g.fillRect(60, 332, 280, 5); g.restore();
    [60, 340].forEach((x) => { g.fillStyle = C.ink; g.fillRect(x - 6, 336, 12, 364); });
    [130, 270].forEach((x) => { path(`M${x - 22} 700 L${x - 22} 590 L${x + 22} 590 L${x + 22} 700 Z`, '#0e1608', { rim: C.rim, rimA: 0.45 }); g.fillStyle = '#3a4a20'; g.fillRect(x - 14, 600, 28, 20); });
    path('M380 700 L380 440 L540 440 L540 700 Z', '#0a1006', { rim: C.rim, rimA: 0.4 }); g.save(); g.fillStyle = TUBE; g.globalAlpha = 0.85 * flick(); g.shadowColor = TUBE; g.shadowBlur = 30; g.fillRect(400, 470, 120, 110); g.restore();
    g.fillStyle = '#16200c'; g.fillRect(400, 560, 120, 20); if (o.inWindow) o.inWindow(); g.strokeStyle = C.ink; g.lineWidth = 4; g.strokeRect(400, 470, 120, 110); };
  const kiosk = (o = {}) => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); const tl = flick(o.flick); g.save(); g.fillStyle = TUBE; g.shadowColor = TUBE; g.shadowBlur = 40; g.globalAlpha = tl * (o.dark ? 1 - o.dark : 1); g.fillRect(120, 40, 300, 8); g.restore();
    const lg = g.createRadialGradient(270, 60, 10, 270, 300, 620); lg.addColorStop(0, `rgba(230,255,190,${0.4 * tl * (1 - (o.dark || 0))})`); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, BAND);
    for (let r = 0; r < 4; r++) { g.fillStyle = '#121a08'; g.fillRect(320, 200 + r * 90, 220, 8); for (let i = 0; i < 9; i++) { g.fillStyle = ['#4a5a2a', '#5a2a1a', '#2a3a4a', '#6a6a2a'][(i + r) % 4]; g.fillRect(328 + i * 23, 200 + r * 90 - 30 - hash(i + r * 9) * 16, 16, 30 + hash(i + r * 9) * 16); } }
    g.save(); g.fillStyle = '#0a1006'; g.fillRect(0, 120, 150, 560); g.fillStyle = '#0e1a10'; g.fillRect(12, 132, 126, 540); sky(t, { x: 90, y: 200, r: 26 }, { }); g.restore();
    g.save(); g.beginPath(); g.rect(12, 132, 126, 540); g.clip(); g.fillStyle = '#030703'; g.fillRect(12, 132, 126, 540); g.fillStyle = '#0a1206'; g.fillRect(12, 560, 126, 112); g.fillStyle = 'rgba(230,255,190,0.08)'; g.beginPath(); g.moveTo(20, 672); g.lineTo(70, 132); g.lineTo(100, 132); g.lineTo(50, 672); g.fill(); if (o.outside) o.outside(); g.restore(); g.fillStyle = '#9aa88a'; g.fillRect(24, 400, 100, 8); g.strokeStyle = '#2a3a18'; g.lineWidth = 8; g.strokeRect(12, 132, 126, 540); // glass door
    clock313(250, 130, 0.9, o.clock || 0.25);
    path('M0 800 L0 700 L540 700 L540 800 Z', FLOOR, { shadow: false }); };
  const counter = () => { path('M150 700 L150 632 L480 632 L480 700 Z', '#121a08', { rim: C.rim, rimA: 0.35 }); g.fillStyle = '#26321a'; g.fillRect(140, 620, 350, 14); };

  if (shot === 'hook') { const tT = c.wt('hook', 'three'); g.save(); zoomAt(460, 520, 1 + ez(u) * 0.9); station({ inWindow: () => clerk(450, 640, 0.55, { face: -1 }) }); g.restore();
    if (t > tT - 0.2) { g.save(); g.globalAlpha = seg(t, tT - 0.2, tT + 0.2); clock313(270, 330, 1.3, 1); g.restore(); } }

  if (shot === 'rule2') { const tN = c.wt('rule2', 'no'), on = seg(t, tN - 0.1, tN + 0.5); g.save(); zoomAt(270, 560, 1 + ez(u) * 0.12); kiosk(); wallShadow(380, 700, 1.15, { face: -1 }); clerk(380, 700, 1.15, { face: -1, front: 0.2 }); counter(); lady(230, 760, 1.5, { face: 1 }); g.save(); g.globalAlpha = on * (0.5 + 0.5 * Math.sin(t * 6)); g.strokeStyle = '#ff5a3a'; g.lineWidth = 3; g.setLineDash([8, 8]); g.beginPath(); g.ellipse(170, 760, 90, 22, 0, 0, TAU); g.stroke(); g.restore(); g.restore(); }

  if (shot === 'rule3') { const tY = c.wt('rule3', 'yellow'), tS = c.wt('rule3', 'see'); g.save(); zoomAt(lerp(270, 160, ez(u)), 600, 1 + ez(u) * 0.6); station({ inWindow: () => clerk(450, lerp(640, 700, seg(t, tS - 0.5, tS + 0.1)), 0.55, { face: -1, kneel: seg(t, tS - 0.5, tS) }) });
    coat(150, 712, 0.95, { face: 1, eyes: seg(t, tY, tY + 0.6), eyeCol: WHT }); g.restore(); }

  if (shot === 'night') { const tG = c.wt('night', 'give'); g.save(); zoomAt(260, 560, 1.15 + ez(u) * 0.15); kiosk(); const p = seg(t, tG - 0.3, tG + 0.4); wallShadow(400, 700, 1.15, { face: -1, reach: p }); clerk(400, 700, 1.15, { face: -1, reach: p }); counter(); lady(210, 760, 1.5, { face: 1, reach: seg(t, tG + 0.3, tG + 0.8) * 0.6 }); g.save(); g.fillStyle = '#d8d0b0'; g.fillRect(lerp(330, 270, p), 604, 22, 14); g.fillStyle = '#8a1a14'; g.fillRect(lerp(330, 270, p), 604, 22, 5); g.restore(); g.restore(); }

  if (shot === 'knock') { const tK = c.wt('knock', 'knock'), tI = c.wt('knock', 'already'), sh = t > tK ? Math.max(0, Math.sin((t - tK) * 10)) ** 6 * (t < tK + 1.3 ? 1 : 0) : 0;
    const tM = c.wt('knock', 'man'); g.save();
    if (t < tM) { g.translate(110, 0); zoomAt(160, 380, 1.7 + ez(u) * 0.15); g.translate(Math.sin(t * 50) * sh * 3, 0); kiosk({ clock: 1 }); if (t > tK) for (let i = 0; i < 3; i++) { const k = ((t - tK) * 1.6 + i / 3) % 1; g.strokeStyle = `rgba(230,255,190,${0.6 * (1 - k) * (t < tK + 1.3 ? 1 : 0)})`; g.lineWidth = 3; g.beginPath(); g.arc(75, 330, 10 + k * 60, 0, TAU); g.stroke(); } }
    else { zoomAt(300, 520, 1.25 + ez(u) * 0.15); kiosk({ clock: 1 }); if (t > tI - 0.1) coat(460, 700, 1.25, { face: -1, front: seg(t, tI, tI + 0.8) * 0.6, eyes: seg(t, tI + 0.2, tI + 0.8), eyeCol: WHT }); clerk(300, 700, 1.15, { face: 1, front: 0.1 }); counter(); }
    g.restore(); }

  if (shot === 'twist') { const tW = c.wt('twist', 'whispers'), tD = c.wt('twist', 'died'), dark = seg(t, tD - 0.2, tD + 0.3) * 0.7; g.save(); zoomAt(320, 420, 1.7 + ez(u) * 0.3); kiosk({ dark, clock: 1 });
    if (t < tD) wallShadow(300, 700, 1.15, { face: 1 }); coat(390, 710, 1.25, { face: -1, hunch: 0.6 * seg(t, c.start, tW), front: 0.3, eyes: seg(t, tW, tW + 0.5), eyeCol: WHT, grin: seg(t, tD, tD + 0.6) * 0.5 }); clerk(300, 700, 1.15, { face: 1, front: 0.3, shake: 0.4, rim: t > tD ? '#6a7a5a' : C.rim }); counter();
    g.restore(); }

  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); coat(250, 1060, 3.2, { front: 1, eyes: 1, eyeCol: WHT, grin: 0.8, hunch: 0 }); });
  dips(t, c);
};
