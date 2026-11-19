// 106 "Third Kid" — long-form (owner 19 Nov 2026), warm amber lamp-light. 33 shots, 7 chapters:
// job (a note on the fridge: no hide and seek after midnight) · eve (counting three heads; "can she sleep in here too?") ·
// mid ("we're already hiding") · gig (three giggles; one from the bolted attic) · note ("P.S. We only have two kids", "Ready or not" in crayon) ·
// found (the hatch opens; lights out; a small cold hand) · after ("she never lets go of the ones she likes").
Object.assign(C, { sky0: '#ffe0a0', sky1: '#e08a1a', sky2: '#4a2a0a', sky3: '#100802', rim: '#ffb84a', ink: '#060402', ink2: '#1a1006' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#3a2410', FLOOR = '#1a0e06', WOOD = '#2a1808', PALE = '#fff4e0';
  const push = (cx, cy, a = 1, b = 1.12) => zoomAt(cx, cy, lerp(a, b, ez(u)));
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.1, hair: 'long', eyes: 0, ...o });
  const ellie = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.4, hair: 'long', eyes: 0, ...o });
  const max = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.4, eyes: 0, ...o });
  const third = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.45, hair: 'long', robe: 1, thin: 1, eyes: 1, eyeCol: PALE, ...o });
  const parent = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });
  const lit = (x, y, r, a = 0.25, col = '255,190,100') => { const lg = g.createRadialGradient(x, y, 0, x, y, r); lg.addColorStop(0, `rgba(${col},${a})`); lg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = lg; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wall = (col = WALL, dark = 0) => { g.fillStyle = col; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.2)'; for (let x = -600; x < 1200; x += 40) g.fillRect(x, 0, 2, 640); path('M0 640 L540 640 L540 800 L0 800 Z', FLOOR, { shadow: false }); if (dark) { g.fillStyle = `rgba(0,0,0,${dark})`; g.fillRect(0, 0, W, BAND); } };
  const lampStand = (x, y, on = 1) => { g.fillStyle = C.ink; g.fillRect(x - 2, y - 150, 4, 150); path(`M${x - 22} ${y - 150} L${x + 22} ${y - 150} L${x + 14} ${y - 186} L${x - 14} ${y - 186} Z`, on ? '#ffb84a' : '#3a2410', { shadow: false }); if (on) lit(x, y - 160, 200, 0.3); };
  // the note on the fridge; lines appear as they are read; ps / crayon reveal at the bottom
  const note = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.03); path('M-90 -120 L90 -120 L90 120 L-90 120 Z', '#f4ecd8', { blur: 16 }); g.fillStyle = '#c84a3a'; g.beginPath(); g.arc(0, -112, 7, 0, TAU); g.fill();
    g.fillStyle = '#2a2a3a'; g.font = 'italic 13px Georgia'; ['Ellie & Max', '- Bed by 8', '- No sweets', '- NO hide and seek', '  after midnight!'].forEach((l, i) => { if ((o.n == null ? 5 : o.n) > i) g.fillText(l, -76, -84 + i * 22); });
    if (o.ps) { g.save(); g.globalAlpha = o.ps; g.font = 'italic 8px Georgia'; g.fillText('P.S. We only have two kids.', -76, 52); g.restore(); }
    if (o.crayon) { g.save(); g.globalAlpha = o.crayon; g.fillStyle = '#d01818'; g.font = '700 18px "Comic Sans MS", cursive'; g.rotate(-0.06); g.fillText('READY OR NOT', -74, 92); g.restore(); } g.restore(); };
  const kitchen = (dark = 0) => { wall('#4a2e14', dark); path('M150 140 L330 140 L330 640 L150 640 Z', '#d8cbb0', { rim: C.rim, rimA: 0.2 }); g.fillStyle = '#a89a80'; g.fillRect(150, 330, 180, 4); g.fillRect(304, 200, 8, 100); };
  const kidsRoom = (dark = 0, o = {}) => { wall('#2e1c0c', dark); bed(40, 620, 180, '#4a2a10', { sheet: '#7a5a30' }); bed(320, 620, 180, '#4a2a10', { sheet: '#7a5a30' }); path('M230 640 L310 640 L310 360 L230 360 Z', WOOD, { rim: C.rim, rimA: o.wardrobe || 0.2 }); g.fillStyle = '#c8a050'; g.fillRect(266, 490, 3, 14); g.fillRect(272, 490, 3, 14);
    if (o.hatch != null) { const op = o.hatch; path('M200 0 L340 0 L340 40 L200 40 Z', '#1a0e06', { shadow: false }); g.save(); g.fillStyle = '#000'; g.fillRect(210, 4, 120, 32); g.restore(); g.save(); g.translate(210, 36); g.scale(1, 1 - op); g.fillStyle = WOOD; g.fillRect(0, -32, 120, 32); g.fillStyle = '#c8a050'; if (op < 0.1) g.fillRect(56, -20, 8, 10); g.restore(); } };
  const giggle = (x, y, a = 1) => { g.save(); g.globalAlpha = a * (0.5 + 0.5 * Math.sin(t * 6)); g.strokeStyle = PALE; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x, y, 10 + i * 9 + ((t * 20) % 9), -0.7, 0.7); g.stroke(); } g.restore(); };
  const ladder = (x, y0, y1) => { g.strokeStyle = WOOD; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 24, y0); g.lineTo(x - 30, y1); g.moveTo(x + 24, y0); g.lineTo(x + 30, y1); g.stroke(); g.lineWidth = 3; for (let y = y0 + 20; y < y1; y += 34) { const k = (y - y0) / (y1 - y0); g.beginPath(); g.moveTo(x - 24 - 6 * k, y); g.lineTo(x + 24 + 6 * k, y); g.stroke(); } };

  const S = {
    j01: () => { push(270, 560, 1.0, 1.15); sky(t, { x: 380, y: 200, r: 80 }); hills(600, C.ink2, 20, 5); g.fillStyle = '#2a1a0a'; g.beginPath(); g.moveTo(240, 800); g.lineTo(300, 800); g.lineTo(290, 700); g.lineTo(276, 700); g.fill(); house(170, 700, 220, 170, { windows: [[0.15, 0.3, 0.22, 0.28, true], [0.6, 0.3, 0.22, 0.28, true]], rim: C.rim, chimney: 1 }); ground(700); tree(-120, 700, 1.1); tree(640, 700, 1.0); },
    j02: () => { push(270, 560, 1.15, 1.25); wall(); lit(270, 300, 400, 0.25); parent(330, 790, 1.2, { face: 1, walk: 2 }); parent(420, 790, 1.15, { face: 1, walk: 2.2, hair: 'long', robe: 1 }); me(150, 800, 1.1, { face: 1 }); },
    j03: () => { push(270, 400, 1.0, 1.2); kitchen(); note(240, 260, 0.9, { n: Math.ceil(seg(u, 0, 0.9) * 5) }); },
    j04: () => { zoomAt(270, 330, lerp(1.2, 1.3, ez(u))); wall(); lit(270, 300, 300, 0.25); me(270, 980, 2.4, { front: 1 }); },
    v01: () => { push(270, 560, 1.25, 1.35); wall(); lampStand(60, 650); path('M120 650 L420 650 L420 580 L120 580 Z', '#4a2a10', { rim: C.rim, rimA: 0.3 }); g.save(); g.fillStyle = 'rgba(160,220,255,0.18)'; g.fillRect(450, 420, 90, 140); g.restore(); me(180, 660, 0.9, { face: 1 }); ellie(260, 664, 0.65, { face: 1 }); max(320, 664, 0.65, { face: 1 }); },
    v02: () => { push(270, 560, 1.2, 1.35); wall(); lampStand(60, 650); ellie(220, 760, 0.85, { front: 1 }); max(320, 760, 0.85, { front: 1 }); g.save(); g.fillStyle = PALE; g.font = '700 30px Georgia'; g.textAlign = 'center'; [['1', 220, 520, 0.15], ['2', 320, 520, 0.4], ['3', 480, 560, 0.7]].forEach(([n, x, y, k]) => { g.globalAlpha = seg(u, k, k + 0.15); g.fillText(n, x, y); }); g.restore(); },
    v03: () => { const k = seg(u, 0.55, 0.75); push(270, 500, 1.2, 1.4); wall('#2a1a0a', 0.3); path('M380 640 L540 640 L540 300 L380 300 Z', '#0a0604', { shadow: false }); g.save(); g.globalAlpha = 1 - k; third(470, 640, 0.75, { front: 1, eyes: 0.8 }); g.restore(); ellie(150, 780, 0.9, { face: 1 }); max(240, 780, 0.9, { face: 1 }); },
    v04: () => { push(470, 460, 1.5, 1.7); wall('#2a1a0a', 0.3); path('M380 640 L540 640 L540 300 L380 300 Z', '#0a0604', { shadow: false }); },
    v05: () => { push(270, 560, 1.2, 1.3); kidsRoom(0.2); g.fillStyle = C.ink; [[70, 596], [350, 596]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 16, 0, TAU); g.fill(); }); lampStand(520, 650); },
    v06: () => { zoomAt(150, 560, lerp(1.8, 2.0, ez(u))); kidsRoom(0.3); g.fillStyle = C.ink; [[70, 596], [350, 596]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 16, 0, TAU); g.fill(); }); },
    v07: () => { push(270, 200, 1.2, 1.6); kidsRoom(0.3, { hatch: 0 }); max(120, 640, 0.75, { face: 1, wave: 0.9 }); },
    m01: () => { push(270, 420, 1.1, 1.3); wall('#1e1206', 0.4); for (let i = 0; i < 9; i++) path(`M${60 + i * 50} ${700 - i * 50} L${110 + i * 50} ${700 - i * 50} L${110 + i * 50} ${750 - i * 50} L${60 + i * 50} ${750 - i * 50} Z`, '#2a1808', { shadow: false }); },
    m02: () => { push(270, 500, 1.2, 1.3); wall('#2e1c0c', 0.2); doorway(170, 240, 200, 400, WOOD, 1, () => { g.fillStyle = '#120a04'; g.fillRect(170, 240, 200, 400); ellie(235, 640, 0.9, { front: 1 }); max(305, 640, 0.9, { front: 1 }); }); },
    m03: () => { zoomAt(270, 330, lerp(1.2, 1.3, ez(u))); wall(); lit(270, 300, 300, 0.25); me(270, 980, 2.4, { front: 1, wave: seg(u, 0.4, 0.6) * 0.6 }); },
    m04: () => { zoomAt(270, 520, lerp(1.6, 1.8, ez(u))); wall('#2e1c0c', 0.2); doorway(170, 240, 200, 400, WOOD, 1, () => { g.fillStyle = '#120a04'; g.fillRect(170, 240, 200, 400); ellie(235, 640, 0.9, { front: 1, grin: seg(u, 0.4, 0.8) * 0.3 }); max(305, 640, 0.9, { front: 1, grin: seg(u, 0.4, 0.8) * 0.3 }); }); },
    m05: () => { push(270, 420, 1.1, 1.2); wall('#1e1206', 0.4); for (let i = 0; i < 9; i++) path(`M${60 + i * 50} ${700 - i * 50} L${110 + i * 50} ${700 - i * 50} L${110 + i * 50} ${750 - i * 50} L${60 + i * 50} ${750 - i * 50} Z`, '#2a1808', { shadow: false }); ellie(lerp(120, 420, ez(u)), lerp(690, 390, ez(u)), 0.7, { face: 1, walk: 3 }); max(lerp(60, 360, ez(u)), lerp(740, 440, ez(u)), 0.7, { face: 1, walk: 3 }); },
    g01: () => { push(270, 560, 1.2, 1.3); kidsRoom(0.35, { hatch: 0 }); },
    g02: () => { push(270, 500, 1.5, 1.7); kidsRoom(0.35, { hatch: 0, wardrobe: 0.6 }); giggle(270, 470); },
    g03: () => { push(130, 650, 1.8, 2.0); kidsRoom(0.35, { hatch: 0 }); giggle(130, 670); },
    g04: () => { push(270, 60, 1.8, 2.2); kidsRoom(0.35, { hatch: 0 }); giggle(270, 20, 1); g.save(); g.fillStyle = '#c8a050'; g.shadowColor = '#ffb84a'; g.shadowBlur = 10; g.fillRect(266, 16, 8, 10); g.restore(); },
    n01: () => { push(270, 420, 1.1, 1.2); kitchen(0.3); note(240, 260, 0.9); me(470, 800, 1.2, { face: -1, walk: u < 0.7 ? 2.6 : 0 }); },
    n02: () => { zoomAt(240, 330, lerp(2.0, 2.4, ez(u))); kitchen(0.3); note(240, 260, 0.9, { ps: seg(u, 0.5, 0.9) * 0.5 }); },
    n03: () => { zoomAt(220, 312, lerp(3.4, 3.8, ez(u))); kitchen(0.3); note(240, 260, 0.9, { ps: 1 }); },
    n04: () => { zoomAt(240, 340, lerp(2.8, 3.1, ez(u))); kitchen(0.3); note(240, 260, 0.9, { ps: 1, crayon: seg(u, 0.25, 0.6) }); },
    f01: () => { push(270, 560, 1.3, 1.4); wall('#2a1a0a', 0.3); lampStand(60, 650); me(270, 790, 1.2, { front: 1, clutch: 0.6 }); ellie(200, 790, 0.8, { face: 1 }); max(340, 790, 0.8, { face: -1 }); },
    f02: () => { push(270, 60, 1.6, 1.8); kidsRoom(0.4, { hatch: seg(u, 0.2, 0.9) }); },
    f03: () => { push(270, 300, 1.2, 1.35); kidsRoom(0.45, { hatch: 1 }); ladder(270, 40, 640); third(270, lerp(160, 420, ez(u)), 0.75, { front: 1, eyes: 1 }); },
    f04: () => { const tO = c.wt('f04', 'out'); push(270, 560, 1.3, 1.4); wall('#2a1a0a', 0.3); lampStand(60, 650, t < tO ? 1 : 0); me(270, 790, 1.2, { front: 1, clutch: 0.6 }); ellie(200, 790, 0.8, { face: 1 }); max(340, 790, 0.8, { face: -1 }); if (t > tO) { g.fillStyle = 'rgba(0,0,0,0.92)'; g.fillRect(0, 0, W, BAND); } },
    f05: () => { const tF = c.wt('f05', 'found'); g.fillStyle = '#020100'; g.fillRect(0, 0, W, BAND); zoomAt(270, 460, lerp(1.0, 1.3, ez(u))); g.save(); g.globalAlpha = seg(u, 0.05, 0.35); g.fillStyle = '#1a1208'; g.beginPath(); g.ellipse(330, 470, 40, 26, 0.3, 0, TAU); g.fill(); g.fillStyle = PALE; g.globalAlpha *= 0.85; g.beginPath(); g.ellipse(250, 480, 22, 15, -0.3, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(268 + i * 3, 462 + i * 7, 9, 3.2, -0.5, 0, TAU); g.fill(); } g.restore();
      const e = seg(t, tF - 0.4, tF + 0.2); if (e > 0) { g.save(); g.fillStyle = PALE; g.shadowColor = PALE; g.shadowBlur = 16; g.globalAlpha = e; [[225, 330], [262, 330]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 6, 4, 0, 0, TAU); g.fill(); }); g.restore(); } },
    a01: () => { push(270, 560, 1.25, 1.35); wall(); g.save(); g.fillStyle = 'rgba(255,220,170,0.12)'; g.fillRect(0, 0, W, BAND); g.restore(); path('M120 650 L420 650 L420 580 L120 580 Z', '#4a2a10', { rim: C.rim, rimA: 0.3 }); g.fillStyle = C.ink; [[220, 586], [300, 588]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 16, 0, TAU); g.fill(); }); },
    a02: () => { push(270, 560, 1.2, 1.3); wall(); parent(330, 790, 1.2, { face: -1, reach: 0.5 }); parent(420, 790, 1.15, { face: -1, hair: 'long', robe: 1 }); me(150, 800, 1.1, { face: 1, reach: 0.4 }); },
    a03: () => { zoomAt(270, 330, lerp(1.2, 1.35, ez(u))); wall(); lit(270, 300, 300, 0.2); parent(270, 980, 2.4, { front: 1, hair: 'long', robe: 1 }); },
    a04: () => { zoomAt(270, 460, lerp(1.4, 1.7, ez(u))); g.fillStyle = '#0a0604'; g.fillRect(0, 0, W, BAND); lit(270, 460, 260, 0.2); g.fillStyle = C.ink; g.save(); g.translate(250, 470); g.rotate(-0.3); roundRect(-40, -26, 80, 52, 20); g.fill(); for (let i = 0; i < 4; i++) { roundRect(30, -24 + i * 13, 34, 10, 5); g.fill(); } g.restore();
      const sq = Math.max(0, Math.sin(t * 2.2)) ** 6 * seg(u, 0.5, 0.7); g.save(); g.globalAlpha = 0.7 * sq; g.fillStyle = PALE; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(300 + i * 2, 440 + i * 12, 10, 3.6, -0.3, 0, TAU); g.fill(); } g.restore(); },
  };
  g.save(); (S[shot] || (() => {}))(); g.restore();
  // after the last line: the attic hatch, open; two pale eyes, and a small hand waving
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { g.fillStyle = '#060402'; g.fillRect(0, 0, W, BAND); third(270, 1060, 3.2, { front: 1, eyes: 1, grin: 0.6 }); });
  dips(t, c);
};
