// 114 "No 13th floor" — brass lift, wine-red hotel. hook: the lift stops, 13 lights up, doors part | rule2: a figure in the corridor calls |
// rule3: inside the lift, a ten-step countdown of lights | stop: the clock-dark lift jolts, display 13 | boy: the smiling bellboy, doors shut |
// room: a card on the pillow | end: the room window shows another lift; the door opens on him.
Object.assign(C, { sky0: '#ffd9a0', sky1: '#8a1c2c', sky2: '#34080f', sky3: '#0a0204', rim: '#ffb066', ink: '#080203', ink2: '#1c070b' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, BRASS = '#8a6a2c', WALL = '#2c0a10';
  // the floor display is a prop: it shows digits
  const display = (x, y, s, num, flick = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#0a0304'; roundRect(-60, -34, 120, 68, 10); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 4; g.stroke(); g.globalAlpha = flick; g.fillStyle = '#ff3a2a'; g.shadowColor = '#ff3a2a'; g.shadowBlur = 22; g.font = '900 44px "Courier New", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(num, 0, 2); g.restore(); };
  const corridor = (hot = 1) => { g.fillStyle = '#3a0e16'; g.fillRect(0, 0, W, BAND); path('M0 0 L190 280 L190 520 L0 800 Z', '#4a121c', { shadow: false }); path('M540 0 L350 280 L350 520 L540 800 Z', '#4a121c', { shadow: false }); path('M0 800 L190 520 L350 520 L540 800 Z', '#16060a', { shadow: false });
    g.fillStyle = '#060102'; g.fillRect(190, 280, 160, 240); [[40, 250, 70, 420], [140, 300, 30, 260], [430, 250, 70, 420], [370, 300, 30, 260]].forEach(([x, y, w, h]) => path(`M${x} ${y} L${x + w} ${y + (x < 270 ? 12 : -12)} L${x + w} ${y + h - 40} L${x} ${y + h} Z`, '#1c0608', { rim: C.rim, rimA: 0.35 }));
    [[120, 270], [420, 270]].forEach(([x, y], i) => { const a = hot * (hash(Math.floor(t * 7) + i * 9) > 0.15 ? 1 : 0.25); const rg = g.createRadialGradient(x, y, 3, x, y, 90); rg.addColorStop(0, `rgba(255,200,120,${0.75 * a})`); rg.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = rg; g.fillRect(x - 90, y - 90, 180, 180); }); };
  // lift doors seen from inside the car; open 0..1 shows what is outside
  const lift = (open, outside, num = '13', flick = 1) => { g.save(); g.fillStyle = '#060102'; g.fillRect(90, 190, 360, 540); g.save(); g.beginPath(); g.rect(90, 190, 360, 540); g.clip(); outside(); g.restore();
    const w = 180 * (1 - open); [[90, 1], [450 - w, -1]].forEach(([x]) => { if (w < 1) return; const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, '#6a4c1c'); gr.addColorStop(0.5, '#b08a3c'); gr.addColorStop(1, '#5a3e16'); g.fillStyle = gr; g.fillRect(x, 190, w, 540); g.strokeStyle = '#2a1a08'; g.lineWidth = 3; g.strokeRect(x, 190, w, 540); });
    path('M0 0 L540 0 L540 800 L450 800 L450 190 L90 190 L90 800 L0 800 Z', WALL, { shadow: false }); g.strokeStyle = BRASS; g.lineWidth = 10; g.strokeRect(86, 186, 368, 548); path('M0 730 L540 730 L540 800 L0 800 Z', '#12040a', { shadow: false });
    g.fillStyle = BRASS; roundRect(470, 380, 50, 170, 8); g.fill(); for (let i = 0; i < 5; i++) { g.fillStyle = i === 2 ? '#ff5a3a' : '#2a1608'; g.beginPath(); g.arc(495, 402 + i * 31, 9, 0, TAU); g.fill(); } g.restore(); display(270, 130, 1, num, flick); };
  const boy = (x, y, s, o = {}) => { wolfman(x, y, s, { t, eyes: 1, eyeCol: '#fff6d8', front: 1, grin: 0.7, reach: 0, ...o }); g.save(); g.translate(x, y - 190 * s); g.scale(s, s); path('M-17 0 L-14 -20 L14 -20 L17 0 Z', '#a0141c', { rim: '#ffd27a', rimA: 0.7 }); g.fillStyle = '#ffd27a'; g.fillRect(-17, -5, 34, 4); g.restore(); };
  const you = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });

  if (shot === 'hook') { const tS = c.wt('hook', 'stops'), tD = c.wt('hook', 'do'), op = seg(t, tS - 0.1, tS + 1.6); g.save(); g.translate(0, Math.abs(t - tS) < 0.25 ? Math.sin(t * 60) * 7 : 0); zoomAt(270, 420, 1 + ez(u) * 0.14); g.fillStyle = WALL; g.fillRect(-60, -60, 660, 200); g.translate(0, 80);
    lift(Math.max(0.08 + 0.05 * Math.sin(t * 2), op * 0.9), () => { corridor(1); boy(270, 540, 0.75, { eyes: seg(t, tD - 0.3, tD + 0.3), grin: 0.5 }); }, t < tS ? String(Math.min(12, 9 + Math.floor(t))) : '13', t < tS ? 1 : (Math.sin(t * 9) > -0.4 ? 1 : 0.35)); g.restore(); }

  if (shot === 'rule2') { const tN = c.wt('rule2', 'knows'); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.16); lift(0.9, () => { corridor(1); const k = seg(t, c.start, c.end); boy(lerp(330, 280, k), lerp(540, 640, k), lerp(0.65, 1.15, k), { wave: seg(t, tN - 0.3, tN + 0.4), mouth: 0.5 * Math.abs(Math.sin(t * 7)) }); }); you(80, 800, 1.5, { face: 1, shake: 0.2 }); g.restore(); }

  if (shot === 'rule3') { const tC = c.wt('rule3', 'count'), k = clamp((t - c.start) / (c.end - c.start)); g.save(); zoomAt(270, 430, 1 + ez(u) * 0.1); lift(0.75 - 0.2 * seg(t, tC, c.end), () => { corridor(0.8); }); for (let i = 0; i < 10; i++) { const on = i < Math.floor(k * 11); g.fillStyle = on ? '#ffd23a' : '#3a1a10'; g.save(); if (on) { g.shadowColor = '#ffd23a'; g.shadowBlur = 16; } g.beginPath(); g.arc(120 + i * 33, 215, 11, 0, TAU); g.fill(); g.restore(); } you(270, 780, 1.5, { front: 1, shake: 0.25 }); g.restore(); }

  if (shot === 'stop') { const tS = c.wt('stop', 'stopped'), t13 = c.wt('stop', 'thirteen'), jolt = Math.exp(-Math.max(0, t - tS) * 3) * (t > tS ? 1 : 0), dark = t > tS && t < tS + 0.5 ? 0.65 : 0; g.save(); g.translate(0, Math.sin(t * 55) * 10 * jolt); zoomAt(270, 300, 1 + seg(t, t13 - 0.4, c.end) * 0.45); lift(0, () => {}, t < t13 - 0.2 ? '12' : '13', 1); you(250, 780, 1.55, { face: 1, eyes: 0, headRot: -0.35 * seg(t, t13 - 0.3, t13 + 0.3) }); g.fillStyle = `rgba(0,0,0,${dark})`; g.fillRect(0, 0, W, BAND); g.restore(); }

  if (shot === 'boy') { const tSa = c.wt('boy', 'said'), tE = c.wt('boy', 'eight'), tN = c.wt('boy', 'nine'), tT = c.wt('boy', 'ten'), shut = seg(t, tT, c.end - 0.15), n = t < tE ? 0 : t < tN ? 8 : t < tT ? 9 : 10; g.save(); zoomAt(270, 420, 1.05 + ez(u) * 0.2); lift(0.92 * (1 - shut), () => { corridor(1); const k = seg(t, tE - 0.4, c.end); boy(270, lerp(590, 700, k), lerp(0.95, 1.55, k), { grin: 0.6 + 0.4 * k, mouth: t > tSa && t < tE ? 0.5 * Math.abs(Math.sin(t * 8)) : 0, reach: seg(t, tN, tT) }); });
    for (let i = 0; i < 10; i++) { g.fillStyle = i < n ? '#ffd23a' : '#3a1a10'; g.beginPath(); g.arc(120 + i * 33, 215, 11, 0, TAU); g.fill(); } g.restore(); }

  if (shot === 'room') { const tL = c.wt('room', 'locked'), tC = c.wt('room', 'card'), card = seg(t, tL + 0.5, tL + 0.9); g.save(); zoomAt(270, 480, 1 + ez(u) * 0.12 + seg(t, tC - 0.4, c.end) * 0.25);
    g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M0 700 L540 700 L540 800 L0 800 Z', '#12040a', { shadow: false });
    if (card < 0.5) { doorway(150, 180, 240, 520, '#3a1810'); you(lerp(10, 130, seg(t, c.start, tL)), 760, 1.5, { face: 1, walk: t < tL ? 5 : 0, reach: 0.8 }); }
    else { bed(60, 560, 420, '#5a1420', {}); path('M120 530 Q230 470 340 530 L340 560 L120 560 Z', '#e8dcd0', {}); g.save(); g.translate(240, 490); g.rotate(-0.12 + Math.sin(t) * 0.02); path('M-70 -45 L70 -45 L70 45 L-70 45 Z', '#fff4dc', {}); g.fillStyle = '#7a0a14'; [-22, -4, 14].forEach((y, i) => g.fillRect(-50, y, 100 - i * 24, 6)); g.beginPath(); g.arc(46, 26, 9, 0, TAU); g.fill(); g.restore(); } g.restore(); }

  if (shot === 'end') { const tW = c.wt('end', 'welcome'), op = seg(t, tW - 0.7, tW + 0.6); g.save(); zoomAt(270, 430, 1 + ez(u) * 0.2); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); doorway(130, 180, 280, 540, '#3a1810', op, () => { corridor(1); boy(250, 700, 1.55, { grin: 1, wave: seg(t, tW, tW + 0.6) }); }); display(270, 115, 0.9, '13', Math.sin(t * 11) > -0.5 ? 1 : 0.3); path('M0 720 L540 720 L540 800 L0 800 Z', '#12040a', { shadow: false }); g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { corridor(1); boy(260, 1040, 3.0, { grin: 1 }); });
  dips(t, c);
};
