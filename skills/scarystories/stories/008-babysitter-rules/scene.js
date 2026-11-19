// 008 "Third kid" — amber lamplight. hook: the babysitter reads a note on the fridge | rule: the note, close: no hide and seek after midnight |
// ask: the clock strikes 12, two kids in pyjamas ask | giggle: the room is suddenly empty | three: the house in cutaway — three hiding places, three pairs of eyes |
// end: the bottom of the note: P.S. We only have two kids — and the third is right behind her.
Object.assign(C, { sky0: '#ffd08a', sky1: '#c8661a', sky2: '#3a1a08', sky3: '#0a0402', rim: '#ffb04a', ink: '#060302', ink2: '#1a0e06' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#5a3418', AMB = '#ffb04a', WHT = '#fff4e0';
  const sitter = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', eyes: 0, ...o }), kid = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.35, eyes: 0, ...o });
  const lamp = (x, y) => { g.save(); const rg = g.createRadialGradient(x, y, 10, x, y, 360); rg.addColorStop(0, 'rgba(255,200,120,0.45)'); rg.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND); g.restore(); };
  const note = (lines, red) => { g.save(); g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(-150, -170, 310, 360); g.fillStyle = '#f4ead2'; g.fillRect(-155, -180, 310, 360); g.fillStyle = '#c83a2a'; g.beginPath(); g.arc(0, -168, 7, 0, TAU); g.fill();
    g.fillStyle = '#2a1a10'; g.font = 'italic 700 21px Georgia, serif'; lines.forEach((l, i) => g.fillText(l, -130, -120 + i * 34)); if (red) { g.fillStyle = '#a8141c'; g.font = 'italic 700 22px Georgia, serif'; red.forEach((l, i) => g.fillText(l, -130, 110 + i * 32)); } g.restore(); };
  const lines = ['Bedtime: 9pm', 'Snacks in the fridge', 'If the kids want hide and', 'seek after midnight,', 'say NO.'];

  if (shot === 'hook') { g.save(); zoomAt(320, 460, 1 + ez(u) * 0.12); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); lamp(120, 120); path('M300 140 L500 140 L500 720 L300 720 Z', '#c8c0b0', { rim: C.rim, rimA: 0.3 }); g.fillStyle = '#9a9488'; g.fillRect(300, 380, 200, 4);
    g.save(); g.translate(400, 270); g.scale(0.3, 0.3); note(lines); g.restore(); path('M0 720 L540 720 L540 800 L0 800 Z', '#2a1608', { shadow: false }); sitter(200, 780, 1.4, { face: 1, reach: 0.2 }); g.restore(); }

  if (shot === 'rule') { g.save(); zoomAt(270, 400, 1 + ez(u) * 0.1); g.fillStyle = '#c8c0b0'; g.fillRect(0, 0, W, BAND); g.translate(270, 400); g.rotate(-0.03); note(lines); g.restore(); }

  if (shot === 'ask') { const tN = c.wt('ask', 'no'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.12); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); lamp(450, 200); path('M0 700 L540 700 L540 800 L0 800 Z', '#2a1608', { shadow: false });
    g.save(); g.translate(270, 170); g.fillStyle = '#f4ead2'; g.beginPath(); g.arc(0, 0, 50, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -38); g.moveTo(0, 0); g.lineTo(0, -28); g.stroke(); g.restore();
    kid(330, 760, 1.05, { face: -1, front: 0.6 }); kid(420, 760, 0.95, { face: -1, front: 0.6 }); sitter(150, 780, 1.45, { face: 1, reach: seg(t, tN - 0.3, tN) * 0.5 }); g.restore(); }

  if (shot === 'giggle') { g.save(); zoomAt(370, 600, 1 + ez(u) * 0.2); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); lamp(450, 200); path('M0 700 L540 700 L540 800 L0 800 Z', '#2a1608', { shadow: false }); sitter(150, 780, 1.45, { face: 1, front: seg(u, 0.4, 0.8) * 0.6 }); g.restore(); }

  if (shot === 'three') { const tT = c.wt('three', 'three'); g.save(); zoomAt(270, 420, 1 + ez(u) * 0.06); sky(t, { x: 270, y: 120, r: 60 }); path('M30 800 L30 280 L270 120 L510 280 L510 800 Z', '#2a1608', { shadow: false });
    [[60, 300, 210, 230], [290, 300, 200, 230], [60, 550, 440, 230]].forEach(([x, y, w, h], i) => { g.fillStyle = WALL; g.fillRect(x, y, w, h); g.save(); const rg = g.createRadialGradient(x + w / 2, y + 30, 10, x + w / 2, y + 30, 200); rg.addColorStop(0, 'rgba(255,190,110,0.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(x, y, w, h); g.restore(); });
    path('M90 520 L190 520 L190 360 L90 360 Z', '#3a200c', { rim: C.rim, rimA: 0.3 }); path('M320 520 L470 520 L470 470 L320 470 Z', '#3a200c', { shadow: false }); g.fillStyle = '#1a0c04'; g.fillRect(320, 520, 150, 10); // wardrobe, bed
    path(`M380 560 Q${400 + Math.sin(t * 2) * 6} 660 390 780 L470 780 L470 560 Z`, '#7a3a1a', { shadow: false }); // curtain
    [[140, 440, 0.4], [395, 512, 0.8], [425, 620, 1.2]].forEach(([x, y, d], i) => { const a = seg(t, tT + d - 0.2, tT + d + 0.2); g.save(); g.globalAlpha = a; g.fillStyle = i === 2 ? WHT : AMB; g.shadowColor = g.fillStyle; g.shadowBlur = 12; [-6, 6].forEach((dx) => { g.beginPath(); g.ellipse(x + dx, y, 3.5, 2.2, 0, 0, TAU); g.fill(); }); g.restore(); });
    g.restore(); }

  if (shot === 'end') { const tP = c.wt('end', 'p.s.'), tK = c.wt('end', 'kids'); g.save(); if (t < tK + 0.5) { zoomAt(270, 480, 1 + ez(u) * 0.35); g.fillStyle = '#c8c0b0'; g.fillRect(0, 0, W, BAND); g.translate(270, 400); g.rotate(-0.03); note(lines, t > tP - 0.2 ? ['P.S. We only have', 'two kids.'] : null); }
    else { zoomAt(270, 400, 1.05); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); lamp(120, 120); sitter(330, 1100, 2.6, { face: -1, front: 0.2 }); g.save(); g.globalAlpha = seg(t, tK + 0.6, tK + 1.6); kid(110, 860, 1.6, { face: 1, front: 1, eyes: 1, eyeCol: WHT, grin: 0.25 }); g.restore(); }
    g.restore(); }

  if (shot === 'found') { const tF = c.wt('found', 'found'), reach = seg(t, c.start + 0.3, c.wt('found', 'hers')); g.save(); zoomAt(270, 460, 1.2 + ez(u) * 0.3); g.fillStyle = '#1a0e06'; g.fillRect(0, 0, W, BAND); lamp(460, 120);
      g.save(); g.fillStyle = C.ink; g.beginPath(); g.ellipse(400, 470, 70, 34, -0.2, 0, TAU); g.fill(); g.fillRect(420, 440, 140, 60); [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.ellipse(338 - i * 4, 450 + i * 14, 20, 7, 0.1, 0, TAU); g.fill(); }); g.restore(); // her hand
      g.save(); g.fillStyle = '#d8e0e0'; g.shadowColor = '#e8f4ff'; g.shadowBlur = 18; const hx = lerp(80, 300, ez(reach)); g.beginPath(); g.ellipse(hx, 500, 34, 18, 0.2, 0, TAU); g.fill(); g.fillRect(hx - 180, 490, 160, 24); [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.ellipse(hx + 32, 486 + i * 9, 12, 4.5, 0.2, 0, TAU); g.fill(); }); g.restore(); g.restore(); }
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { lamp(270, 300); kid(250, 900, 3.0, { front: 1, eyes: 1, eyeCol: WHT, grin: 0.7 }); });
  dips(t, c, [c.wt('end', 'kids') + 0.5]);
};
