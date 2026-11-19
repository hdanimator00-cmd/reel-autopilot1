// 005 "Under the bed" — cold blue night. hook: dark bedroom, the phone on the nightstand lights up | photo: the photo — you, asleep, 3:01 |
// corner: the room seen from that corner; something darker in the dark | breath: your face on the pillow, eyes wide |
// second: a new photo — you, eyes open, from low down | end: under the bed: a phone's glow, a hand, two eyes.
Object.assign(C, { sky0: '#bfe0ff', sky1: '#3a6ac8', sky2: '#0e1a44', sky3: '#02040c', rim: '#8ac8ff', ink: '#020308', ink2: '#0a1028' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#1c2a52', GLOW = '#cfe4ff', WHT = '#e8f4ff';
  const sleeper = (x, y, s, eyes) => { g.save(); g.translate(x, y); g.scale(s, s); path('M-40 -6 Q-30 -40 0 -40 Q30 -40 40 -6 Z', '#e0e6f0', { shadow: false }); g.fillStyle = C.ink; g.beginPath(); g.ellipse(0, -22, 20, 17, 0, 0, TAU); g.fill();
    path('M-60 0 Q0 -30 120 -10 L130 40 L-60 40 Z', '#2a3a6a', { shadow: false }); if (eyes) { g.save(); g.fillStyle = WHT; g.shadowColor = WHT; g.shadowBlur = 10; [-7, 7].forEach((ex) => { g.beginPath(); g.ellipse(ex, -24, 4 * eyes, 3.2 * eyes, 0, 0, TAU); g.fill(); }); g.fillStyle = C.ink; [-7, 7].forEach((ex) => { g.beginPath(); g.arc(ex, -24, 1.4, 0, TAU); g.fill(); }); g.restore(); } g.restore(); };
  const room1 = () => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); room(t, WALL, 300, 120, 480, 360, () => { sky(t, { x: 400, y: 220, r: 50 }); hills(330, C.ink2, 14, 2); }, { curtain: '#0e1630' }); path('M0 690 L540 690 L540 800 L0 800 Z', '#0a1024', { shadow: false }); };
  const photoOf = (w, h, eyes, low) => { g.save(); g.fillStyle = '#0c1430'; g.fillRect(0, 34, w, 170); g.save(); g.beginPath(); g.rect(0, 34, w, 170); g.clip(); g.translate(w / 2, low ? 190 : 150); g.scale(low ? 1.3 : 0.9, low ? 1.3 : 0.9);
    g.fillStyle = '#3a4a7a'; g.fillRect(-90, 0, 180, 40); sleeper(-10, 0, 1, eyes); g.restore(); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, 34, w, 170); g.restore();
    g.fillStyle = '#fff'; g.font = '700 11px Arial'; g.fillText('Photos', 10, 20); g.fillStyle = '#9ab'; g.font = '10px Arial'; g.fillText(eyes ? 'Today 3:03 AM' : 'Today 3:01 AM', 10, 222); g.fillText('Unknown device', 10, 238); };

  if (shot === 'hook') { const tL = c.wt('hook', 'lit'), on = seg(t, tL - 0.1, tL + 0.2); g.save(); zoomAt(160, 620, 1 + ez(u) * 0.2); room1(); bed(80, 620, 380, '#1a2650', { lump: 1, lumpCol: '#2a3a6a' });
    path('M0 620 L70 620 L70 700 L0 700 Z', '#0e1430', { shadow: false }); g.save(); g.translate(36, 612); g.fillStyle = '#05070c'; g.fillRect(-18, -6, 36, 8); if (on > 0) { g.globalAlpha = on; g.fillStyle = GLOW; g.shadowColor = GLOW; g.shadowBlur = 40; g.fillRect(-16, -5, 32, 5);
      g.globalAlpha = on * 0.25; g.beginPath(); g.moveTo(-16, -5); g.lineTo(-90, -200); g.lineTo(90, -200); g.lineTo(16, -5); g.fill(); } g.restore(); g.restore(); }

  if (shot === 'photo') { g.save(); zoomAt(270, 420, 1 + ez(u) * 0.12); g.fillStyle = '#04060c'; g.fillRect(0, 0, W, BAND); phone(270, 420, 1.6, (w, h) => photoOf(w, h, 0, false), { glow: 'rgba(200,220,255,0.5)' }); g.restore(); }

  if (shot === 'corner') { g.save(); zoomAt(lerp(200, 120, ez(u)), 420, 1 + ez(u) * 0.4); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.fillStyle = '#121c3a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(200, 120); g.lineTo(200, 640); g.lineTo(0, 800); g.fill();
    g.fillStyle = '#0a1024'; g.beginPath(); g.moveTo(200, 640); g.lineTo(540, 640); g.lineTo(540, 800); g.lineTo(0, 800); g.fill(); g.save(); g.globalAlpha = 0.55 + 0.1 * Math.sin(t); wolfman(150, 660, 1.6, { t, thin: 1, slump: 0.3, reach: 0, eyes: 0 }); g.restore(); g.restore(); }

  if (shot === 'breath') { const tN = c.wt('breath', 'breathing'); g.save(); zoomAt(270, 460, 1.25 + ez(u) * 0.25); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M60 420 L480 420 L480 700 L60 700 Z', '#1a2650', { shadow: false });
    sleeper(270, 470, 3.0, 1); g.save(); g.globalAlpha = 0.15 * Math.max(0, Math.sin((t - tN) * 2.2)) * seg(t, tN, tN + 0.5); g.fillStyle = '#cfe4ff'; g.beginPath(); g.ellipse(420, 380, 60, 30, 0, 0, TAU); g.fill(); g.restore(); g.restore(); }

  if (shot === 'second') { const tA = c.wt('second', 'arrived'); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.15); g.fillStyle = '#04060c'; g.fillRect(0, 0, W, BAND);
    phone(270, 420, 1.6, (w, h) => { if (t < tA) photoOf(w, h, 0, false); else photoOf(w, h, 1, true); }, { glow: 'rgba(200,220,255,0.5)' }); g.restore(); }

  if (shot === 'end') { const tU = c.wt('end', 'under'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.2); g.fillStyle = '#03050c'; g.fillRect(0, 0, W, BAND); path('M0 0 L540 0 L540 300 L0 300 Z', '#1a2650', { shadow: false });
    for (let i = 0; i < 6; i++) { g.fillStyle = '#0e1430'; g.fillRect(i * 100, 300, 16, 40); } path('M0 300 L540 300 L540 330 L0 330 Z', '#0e1430', { shadow: false });
    const a = seg(t, tU - 0.2, tU + 0.8); g.save(); g.globalAlpha = a; g.fillStyle = GLOW; g.shadowColor = GLOW; g.shadowBlur = 40; g.fillRect(240, 520, 70, 36); g.restore();
    g.save(); g.globalAlpha = a; g.fillStyle = C.ink; g.beginPath(); g.ellipse(275, 560, 60, 16, 0, 0, TAU); g.fill(); g.restore();
    const e = seg(t, tU + 0.6, tU + 1.4); g.save(); g.globalAlpha = e; g.fillStyle = WHT; g.shadowColor = WHT; g.shadowBlur = 14; [[250, 470], [292, 470]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 7, 4, 0, 0, TAU); g.fill(); }); g.fillStyle = C.ink; [[250, 470], [292, 470]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 2, 0, TAU); g.fill(); }); g.restore(); g.restore(); }

  dips(t, c);
};
