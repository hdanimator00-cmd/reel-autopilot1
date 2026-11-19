// 102 "No Reflection" — long-form vampire story (owner 19 Nov 2026), violet night. 35 shots, 6 chapters:
// rule (Grandma: never say "come in" after dark) · friend (Mia, who only comes out at night and stares at Lily's neck) ·
// knock (midnight, Mia barefoot at the door) · mirror (the doorway in the hall mirror is empty) · smile (needle teeth, "I'll ask someone else") ·
// morning (her texts; Lily's window open, bed empty, two small handprints on the outside of the glass).
Object.assign(C, { sky0: '#ff6ad0', sky1: '#8a1a9a', sky2: '#2a0a42', sky3: '#0a0414', rim: '#ff5aa8', ink: '#08020c', ink2: '#1a0628' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, RED = '#ff2a3a', WALL = '#4a2458', WOOD = '#3a1830', DUSK = shot === 'friend02';
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.15, eyes: 0, ...o });
  const mia = (x, y, s, o = {}) => wolfman(x, y, s, { t, hair: 'long', robe: 1, headS: 1.05, eyes: 0, eyeCol: RED, ...o });
  const lily = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.35, eyes: 0, ...o });
  const gran = (x, y, s, o = {}) => wolfman(x, y, s, { t, hunch: 0.6, hair: 'long', robe: 1, eyes: 0, ...o });
  const push = (cx, cy, a = 1, b = 1.12) => zoomAt(cx, cy, lerp(a, b, ez(u)));
  const outside = (mx = 270, my = 220, mr = 90) => { sky(t, { x: mx, y: my, r: mr }); hills(560, C.ink2, 20, 3); ground(640); };
  const hall = () => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = -600; x < 1200; x += 36) g.fillRect(x, 0, 2, 640); path('M0 640 L540 640 L540 800 L0 800 Z', '#1a0a1a', { shadow: false }); };
  const street = (mx = 270, my = 210, mr = 100) => { sky(t, { x: mx, y: my, r: mr }); hills(560, C.ink2, 24, 2); [[-480, 160], [-240, 140], [40, 150], [380, 170], [640, 150], [860, 160]].forEach(([x, h], i) => house(x, 700, 190, h, { windows: [[0.15, 0.3, 0.2, 0.28, i % 2 === 0], [0.62, 0.3, 0.2, 0.28, false]], rim: C.rim })); ground(720); };
  const lamp = (x, y) => { g.fillStyle = C.ink; g.fillRect(x - 3, y - 230, 6, 230); g.fillRect(x - 3, y - 230, 40, 5); g.save(); g.fillStyle = '#ffe0a0'; g.shadowColor = '#ffe0a0'; g.shadowBlur = 30; g.beginPath(); g.ellipse(x + 34, y - 222, 10, 5, 0, 0, TAU); g.fill(); g.restore();
    g.save(); g.globalAlpha = 0.15; g.fillStyle = '#ffe0a0'; g.beginPath(); g.moveTo(x + 34, y - 222); g.lineTo(x - 40, y); g.lineTo(x + 110, y); g.fill(); g.restore(); };
  const garlic = (x, y) => { g.save(); g.strokeStyle = '#d8c8a0'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 30); g.lineTo(x, y); g.stroke(); g.fillStyle = '#efe6cc'; g.beginPath(); g.ellipse(x, y + 8, 9, 10, 0, 0, TAU); g.fill(); g.restore(); };
  const msgs = (shown) => phone(270, 420, 1.55, (w, h) => { g.fillStyle = '#1a1a2a'; g.fillRect(0, 0, w, 26); g.fillStyle = '#fff'; g.font = '700 11px Arial'; g.fillText('Mia', 12, 17); g.fillStyle = '#7a7a9a'; g.font = '9px Arial'; g.fillText('7:02 AM', w - 46, 17);
    let y = 40; shown.forEach(([txt, a]) => { if (a <= 0) return; g.save(); g.globalAlpha = a; y += bubble(14, y, 126, txt, txt.includes('sister') ? '#6a0a1a' : '#3a2a5a', '#fff', 11) + 8; g.restore(); }); });

  const S = {
    rule01: () => { push(270, 520); hall(); doorway(300, 300, 170, 340, WOOD); gran(190, 760, 1.35, { face: 1, reach: 0.75, front: 0.3 }); },
    rule02: () => { zoomAt(220, 330, lerp(1.2, 1.35, ez(u))); hall(); gran(230, 980, 2.4, { front: 1, reach: 0.5 }); },
    rule03: () => { push(250, 580); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M0 700 L540 700 L540 800 L0 800 Z', '#1a0a1a', { shadow: false }); bed(140, 640, 300, '#2a1a4a', { lump: 1, lumpCol: '#3a2a5a' }); g.fillStyle = C.ink; g.beginPath(); g.arc(190, 616, 18, 0, TAU); g.fill(); gran(100, 780, 1.3, { face: 1, kneel: 0.5, reach: 0.4 }); },
    rule04: () => { push(270, 360, 1.05, 1.2); room(t, WALL, 150, 120, 390, 500, () => outside(270, 260, 80), { curtain: '#2a0a2a' }); for (let i = 0; i < 6; i++) garlic(170 + i * 40, 150 + Math.sin(t + i) * 2); },
    rule05: () => { push(270, 560); sky(t, { x: 380, y: 200, r: 90 }); hills(600, C.ink2, 20, 6); ground(700); grave(300, 700, 1.4); grave(440, 704, 1.0); grave(-200, 700, 1.1); grave(760, 700, 1.2); me(160, 790, 1.3, { face: 1, slump: 0.3, reach: 0 }); },
    friend01: () => { push(270, 560); street(); lamp(330, 760); mia(380, 760, 1.05, { face: -1, front: 0.6 }); },
    friend02: () => { push(270, 560); sky(t, { x: 270, y: 640, r: 90 }, { c0: '#ffd08a', c1: '#ff6a2a', c2: '#6a1a3a', c3: '#1a0614' }); hills(560, C.ink2, 24, 2); ground(720); path('M60 720 L60 400 L330 400 L330 720 Z', '#1a0614', { shadow: false }); mia(200, 760, 1.2, { face: -1, front: 0.4, clutch: 0.4 }); },
    friend03: () => { push(300, 600); g.fillStyle = '#3a2440'; g.fillRect(0, 0, W, BAND); for (let x = -600; x < 1200; x += 70) { g.fillStyle = '#2a1830'; g.fillRect(x, 300, 50, 340); } path('M0 640 L540 640 L540 800 L0 800 Z', '#1a0e1a', { shadow: false });
      [[120, 1], [190, 1], [380, -1], [450, -1], [-100, 1], [700, -1]].forEach(([x, f]) => me(x, 790, 1.15, { face: f, front: 0.3 })); mia(290, 790, 1.25, { front: 1 }); },
    friend04: () => { push(270, 560); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M60 640 L480 640 L480 656 L60 656 Z', C.ink, { shadow: false }); g.fillStyle = C.ink; g.fillRect(80, 656, 8, 120); g.fillRect(452, 656, 8, 120);
      [[140, 'p'], [270, 'e'], [400, 'p']].forEach(([x, k]) => { g.fillStyle = '#e8e0f0'; g.beginPath(); g.ellipse(x, 636, 26, 6, 0, 0, TAU); g.fill(); if (k === 'p') { g.fillStyle = '#8a4a2a'; g.beginPath(); g.ellipse(x, 632, 14, 5, 0, 0, TAU); g.fill(); } });
      lily(140, 760, 0.9, { face: 1 }); mia(270, 760, 1.1, { front: 1 }); me(400, 770, 1.0, { face: -1 }); },
    friend05: () => { zoomAt(300, 340, lerp(1.2, 1.45, ez(u))); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); mia(180, 1000, 2.6, { front: 0.4, face: 1, eyes: seg(u, 0.4, 0.9) * 0.6 }); lily(430, 900, 1.8, { face: -1 }); },
    friend06: () => { const tL = c.wt('friend06', 'leave'); push(270, 560); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M-600 600 L280 600 L280 640 L-600 640 Z', '#2a1830', { shadow: false }); path('M0 640 L540 640 L540 800 L0 800 Z', '#1a0a1a', { shadow: false });
      lily(160, 770, 1.1, { face: 1, reach: 0.6 }); g.save(); g.fillStyle = '#c8101c'; g.beginPath(); g.arc(205, 650, 2.5, 0, TAU); g.fill(); g.restore(); mia(t < tL ? 380 : lerp(380, 620, seg(t, tL, tL + 1.5)), 780, 1.25, { face: t < tL ? -1 : 1, shake: 0.6, clutch: 0.5, walk: t > tL ? 2 : 0 }); },
    knock01: () => { push(270, 560); g.fillStyle = '#2a1238'; g.fillRect(0, 0, W, BAND); g.save(); g.fillStyle = 'rgba(160,180,255,0.18)'; g.fillRect(380, 380, 140, 100); g.restore(); path('M60 700 L320 700 L320 620 L60 620 Z', '#3a2040', { rim: C.rim, rimA: 0.2 }); me(150, 700, 1.0, { kneel: 0.5, face: 1 }); lily(250, 700, 0.75, { kneel: 0.5, face: 1 }); },
    knock02: () => { const tK = c.wt('knock02', 'knocked'), hit = [0, 0.5, 1.0].map((d) => Math.max(0, 1 - Math.abs(t - tK - d) / 0.12)).reduce((a, b) => Math.max(a, b), 0); push(270, 460, 1.0, 1.15); hall(); g.translate(hit * 3, 0); doorway(160, 200, 220, 440, WOOD); },
    knock03: () => { const hit = [0.2, 0.9, 1.6].map((d) => Math.max(0, 1 - Math.abs(t - c.start - d) / 0.12)).reduce((a, b) => Math.max(a, b), 0); zoomAt(270, 420, 1.2); hall(); g.translate(hit * 4, 0); doorway(160, 200, 220, 440, WOOD); },
    knock04: () => { push(270, 440); hall(); doorway(160, 200, 220, 440, WOOD, 0.35, () => { outside(270, 300, 110); mia(280, 660, 1.2, { front: 1, shake: 0.5 }); }); },
    knock05: () => { zoomAt(270, 330, lerp(1.1, 1.25, ez(u))); outside(270, 220, 150); mia(260, 920, 2.6, { front: 1, shake: 0.3 }); },
    mirror01: () => { push(250, 520); hall(); doorway(160, 200, 220, 440, WOOD, 0.5, () => { outside(270, 300, 110); mia(300, 660, 1.2, { front: 1 }); }); me(120, 800, 1.5, { face: 1, reach: 0.4 }); },
    mirror02: () => { zoomAt(lerp(200, 420, ez(u)), 420, 1.15); hall(); doorway(40, 200, 200, 440, WOOD, 1, () => { outside(140, 300, 90); mia(140, 660, 1.1, { front: 1 }); });
      hallMirror(320, 170, 180, 360, () => { g.fillStyle = '#2a1238'; g.fillRect(300, 150, 240, 400); }); },
    mirror03: () => { push(410, 360, 1.3, 1.5); hall(); hallMirror(320, 170, 180, 360, () => { g.fillStyle = '#2a1238'; g.fillRect(300, 150, 240, 400); g.save(); g.translate(320, 160); g.scale(0.5, 0.5); g.fillStyle = '#060204'; g.fillRect(80, 100, 260, 540); g.save(); g.beginPath(); g.rect(80, 100, 260, 540); g.clip(); outside(200, 300, 120); g.restore(); g.restore(); me(470, 560, 0.6, { face: -1 }); }); },
    mirror04: () => { zoomAt(410, 330, lerp(1.6, 1.9, ez(u))); hall(); hallMirror(320, 170, 180, 360, () => { g.fillStyle = '#2a1238'; g.fillRect(300, 150, 240, 400); g.save(); g.translate(320, 160); g.scale(0.5, 0.5); g.fillStyle = '#060204'; g.fillRect(80, 100, 260, 540); g.save(); g.beginPath(); g.rect(80, 100, 260, 540); g.clip(); outside(200, 300, 120); g.restore(); g.restore(); }); },
    mirror05: () => { push(270, 400, 1.0, 1.05); hall(); doorway(40, 200, 200, 440, WOOD, 1, () => { outside(140, 300, 90); mia(140, 660, 1.1, { front: 1, eyes: 0.7 }); });
      hallMirror(320, 170, 180, 360, () => { g.fillStyle = '#2a1238'; g.fillRect(300, 150, 240, 400); g.save(); g.translate(320, 160); g.scale(0.5, 0.5); g.fillStyle = '#060204'; g.fillRect(80, 100, 260, 540); g.save(); g.beginPath(); g.rect(80, 100, 260, 540); g.clip(); outside(200, 300, 120); g.restore(); g.restore(); });
      const p = Math.max(0, Math.sin(t * 6)) ** 6; g.fillStyle = `rgba(255,42,58,${0.08 * p})`; g.fillRect(0, 0, W, BAND); },
    smile01: () => { push(250, 520); hall(); doorway(160, 200, 220, 440, WOOD, 0.3, () => { outside(270, 300, 110); mia(280, 660, 1.2, { front: 1 }); }); me(110, 800, 1.5, { face: 1, reach: 0.5 }); },
    smile02: () => { zoomAt(270, 330, lerp(1.15, 1.3, ez(u))); outside(270, 220, 150); mia(260, 920, 2.6, { front: 1, grin: seg(u, 0.2, 0.9), eyes: seg(u, 0.5, 1) * 0.8 }); },
    smile03: () => { zoomAt(260, 300, lerp(1.9, 2.3, ez(u))); outside(270, 220, 150); mia(260, 920, 2.6, { front: 1, grin: 1, eyes: 1 }); },
    smile04: () => { zoomAt(260, 320, lerp(1.6, 2.0, ez(u))); outside(270, 220, 150); mia(260, 920, 2.6, { front: 1, grin: 0.6, eyes: 1 }); g.save(); g.globalAlpha = 0.18 + 0.1 * Math.sin(t * 2); g.fillStyle = '#e8e0ff'; g.beginPath(); g.ellipse(260, 520, 80, 40, 0, 0, TAU); g.fill(); g.restore(); },
    smile05: () => { zoomAt(260, 300, lerp(2.0, 2.2, ez(u))); outside(270, 220, 150); mia(260, 920, 2.6, { front: 1, grin: 0.4 + 0.2 * Math.abs(Math.sin(t * 5)), eyes: 1 }); },
    smile06: () => { push(270, 560); street(); lamp(420, 760); mia(lerp(300, 200, ez(u)), 760, lerp(1.1, 0.8, ez(u)), { front: 1, grin: 0.6, eyes: 1, walk: 1.2 }); },
    morning01: () => { push(270, 520); hall(); g.save(); g.fillStyle = `rgba(255,220,180,${0.25 * seg(u, 0.2, 1)})`; g.fillRect(0, 0, W, BAND); g.restore(); doorway(160, 200, 220, 440, WOOD); me(270, 800, 1.4, { kneel: 0.9, front: 0.5, clutch: 0.5 }); },
    morning02: () => { zoomAt(270, 420, 1.0 + ez(u) * 0.08); g.fillStyle = '#0a0612'; g.fillRect(0, 0, W, BAND); msgs([]); },
    morning03: () => { zoomAt(270, 420, 1.05); g.fillStyle = '#0a0612'; g.fillRect(0, 0, W, BAND); msgs([["Why didn't you let me in? I was so hungry.", seg(t, c.start, c.start + 0.4)]]); },
    morning04: () => { zoomAt(270, 420, 1.05); g.fillStyle = '#0a0612'; g.fillRect(0, 0, W, BAND); msgs([["Why didn't you let me in? I was so hungry.", 1]]); },
    morning05: () => { zoomAt(270, 420, 1.05 + ez(u) * 0.1); g.fillStyle = '#0a0612'; g.fillRect(0, 0, W, BAND); msgs([["Why didn't you let me in? I was so hungry.", 1], ["It's okay. Your little sister did.", seg(t, c.start, c.start + 0.4)]]); },
    morning06: () => { push(300, 420); room(t, WALL, 230, 150, 500, 560, () => outside(400, 260, 80), { wind: 1, curtain: '#2a0a2a' }); bed(20, 640, 200, '#2a1a4a', { sheet: '#5a3a6a' }); },
    morning07: () => { zoomAt(130, 600, lerp(1.6, 1.9, ez(u))); room(t, WALL, 230, 150, 500, 560, () => outside(400, 260, 80), { wind: 1, curtain: '#2a0a2a' }); bed(20, 640, 200, '#2a1a4a', { sheet: '#5a3a6a' }); },
    morning08: () => { zoomAt(370, 360, lerp(1.6, 2.0, ez(u))); room(t, WALL, 230, 150, 500, 560, () => outside(400, 260, 80), { wind: 0.4, curtain: '#2a0a2a' });
      g.save(); g.fillStyle = 'rgba(230,220,255,0.35)'; [[330, 330], [400, 320]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 12, 15, 0, 0, TAU); g.fill(); for (let f = 0; f < 4; f++) { g.beginPath(); g.ellipse(x - 9 + f * 6, y - 20, 2.5, 7, 0, 0, TAU); g.fill(); } }); g.restore(); },
  };
  g.save(); (S[shot] || (() => {}))(); g.restore();
  const last = TL.lines[TL.lines.length - 1];
  if (t > last.t1 + 0.6) { g.save(); g.globalAlpha = seg(t, last.t1 + 0.6, last.t1 + 1.2); sky(t, { x: 270, y: 300, r: 190 }); hills(620, C.ink2, 20, 12); path('M60 800 L60 560 L270 420 L480 560 L480 800 Z', C.ink, { rim: C.rim, rimA: 0.4 });
    mia(240, 450, 1.0, { front: 1, eyes: 1, grin: 0.4 }); lily(310, 450, 0.75, { front: 1, eyes: 1, eyeCol: RED, fangs: 1, float: 1 }); g.restore(); }
  dips(t, c, [last.t1 + 0.6]);
};
