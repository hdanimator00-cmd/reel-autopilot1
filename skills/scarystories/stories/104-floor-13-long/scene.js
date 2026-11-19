// 104 "Floor 13" — long-form (owner 19 Nov 2026), sick cyan. 36 shots, 8 chapters:
// building (the tower, the button nobody presses, no floor 13 on the stairs, the caretaker's warning) · hale (chess on Sundays; his funeral, a white rose) ·
// night (home late, finger slips, the lift goes DOWN) · doors (a corridor of soil) · crowd (the building's dead, facing the wall) ·
// turn (Mr Hale turns, soil on his shoulders, the rose in his hand) · escape (up to 12; "were you alone in the lift?") ·
// end (chess pieces next door, "your move", a rose on the mat, 13 still lit).
Object.assign(C, { sky0: '#9affe8', sky1: '#1a8a7a', sky2: '#0a3a3a', sky3: '#020a0a', rim: '#7affe0', ink: '#020606', ink2: '#081414' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#e8fff8', CY = '#7affe0', RED = '#ff3a3a', WALL = '#14302e', DOORC = '#1e3a38';
  const flick = (k = 1) => (hash(Math.floor(t * 12) * 1.7 + k) > 0.9 ? 0.3 : 1);
  const push = (cx, cy, a = 1, b = 1.12) => zoomAt(cx, cy, lerp(a, b, ez(u)));
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.15, eyes: 0, ...o });
  const hale = (x, y, s, o = {}) => wolfman(x, y, s, { t, hunch: 0.5, thin: 1, eyes: 0, ...o });
  const okafor = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });
  const zomb = (x, y, s, o = {}) => wolfman(x, y, s, { t, slump: 0.7, eyes: 0, eyeCol: WHT, ...o });
  const lit = (x, y, r, a = 0.25, col = '122,255,224') => { const lg = g.createRadialGradient(x, y, 0, x, y, r); lg.addColorStop(0, `rgba(${col},${a})`); lg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = lg; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wall = (col = WALL) => { g.fillStyle = col; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.2)'; for (let x = -600; x < 1200; x += 46) g.fillRect(x, 0, 2, 640); path('M0 640 L540 640 L540 800 L0 800 Z', '#0a1414', { shadow: false }); };
  const rose = (x, y, s = 1, soil = 0) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#2a4a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(-4, 40); g.stroke(); g.fillStyle = '#f4f0ea'; g.shadowColor = '#fff'; g.shadowBlur = 10;
    [[0, -6, 7], [-5, -2, 6], [5, -2, 6], [0, 2, 6]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(dx, dy, r, 0, TAU); g.fill(); }); g.shadowBlur = 0; if (soil) { g.fillStyle = `rgba(50,30,14,${0.8 * soil})`; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(hash(i) * 14 - 7, hash(i * 3) * 12 - 8, 2, 0, TAU); g.fill(); } } g.restore(); };
  // the tower block at night: 20 floors of windows, the 13th row dark
  const tower = (L = 1) => { sky(t, { x: 120, y: 160, r: 70 }); hills(700, C.ink2, 14, 6); path('M170 760 L370 760 L370 40 L170 40 Z', C.ink, { rim: C.rim, rimA: 0.35 });
    for (let f = 0; f < 20; f++) for (let k = 0; k < 4; k++) { const y = 720 - f * 34, x = 186 + k * 46, on = f !== 12 && hash(f * 7 + k) > 0.45; g.fillStyle = f === 12 ? '#000' : on ? `rgba(160,255,230,${0.75 * L})` : '#0a1a18'; g.fillRect(x, y, 26, 20); } ground(760); };
  const panel = (lit13, press, others = 0) => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); const lg = g.createLinearGradient(0, 0, 0, BAND); lg.addColorStop(0, 'rgba(122,255,224,0.35)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, BAND);
    path('M150 80 L390 80 L390 720 L150 720 Z', '#2a4644', { rim: CY, rimW: 2, rimA: 0.4 }); ['15', '14', '13', '12', '11', '10', '9', '8', '7', '6'].forEach((nm, i) => { const y = 130 + i * 60, on = (nm === '13' && lit13) || (nm === '12' && others); g.save(); g.fillStyle = on ? RED : '#1a2a2a'; if (on) { g.shadowColor = RED; g.shadowBlur = 24; } g.beginPath(); g.arc(270, y, 20, 0, TAU); g.fill(); g.restore();
      g.fillStyle = on ? '#fff' : (nm === '13' ? '#5a7a78' : '#9ab8b4'); g.font = '700 16px monospace'; g.textAlign = 'center'; g.fillText(nm, 270, y + 6); });
    if (press != null) { g.save(); g.fillStyle = C.ink; g.translate(lerp(430, 290, press), lerp(330, others ? 326 : 266, press)); g.rotate(-0.5); roundRect(-10, -12, 160, 26, 12); g.fill(); g.fillRect(40, -24, 140, 60); g.restore(); } };
  const lift = (L) => { g.fillStyle = '#16302e'; g.fillRect(0, 0, W, BAND); const lg = g.createLinearGradient(0, 0, 0, BAND); lg.addColorStop(0, `rgba(122,255,224,${0.5 * L})`); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, BAND);
    g.fillStyle = `rgba(232,255,248,${0.9 * L})`; g.shadowColor = CY; g.shadowBlur = 30 * L; g.fillRect(150, 30, 240, 10); g.shadowBlur = 0; path('M0 700 L540 700 L540 800 L0 800 Z', '#0c1c1a', { shadow: false }); };
  const display = (txt, x = 270, y = 110, a = 1) => { g.save(); g.fillStyle = '#020606'; g.fillRect(x - 60, y - 40, 120, 60); g.globalAlpha = a; g.fillStyle = RED; g.shadowColor = RED; g.shadowBlur = 16; g.font = '700 40px monospace'; g.textAlign = 'center'; g.fillText(txt, x, y + 6); g.restore(); };
  const corridor = (L) => { g.fillStyle = '#030807'; g.fillRect(0, 0, W, BAND); const rg = g.createRadialGradient(270, 380, 20, 270, 380, 420); rg.addColorStop(0, `rgba(120,255,215,${0.8 * L})`); rg.addColorStop(0.45, `rgba(40,120,100,${0.45 * L})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND);
    g.fillStyle = 'rgba(40,26,12,0.55)'; for (let i = 0; i < 80; i++) g.fillRect(-300 + hash(i * 2.1) * 1140, hash(i * 5.3) * 640, 10, 4); path('M0 640 L540 640 L540 800 L0 800 Z', '#140c06', { shadow: false }); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(60,40,20,0.6)'; g.fillRect(-300 + hash(i) * 1140, 640 + hash(i * 3.3) * 160, 6, 3); }
    sparks(t, 0, 200, W, 640, '#9ab8a8', 30, 0.04); };
  const doors = (open, x0 = 120, x1 = 420, y0 = 180, y1 = 700) => { const half = (x1 - x0) / 2, o = half * open; path(`M${x0 - 700} 0 L${x0} 0 L${x0} ${BAND} L${x0 - 700} ${BAND} Z`, '#0c1818', { shadow: false }); path(`M${x1} 0 L${x1 + 700} 0 L${x1 + 700} ${BAND} L${x1} ${BAND} Z`, '#0c1818', { shadow: false });
    path(`M0 0 L540 0 L540 ${y0} L0 ${y0} Z`, '#0c1818', { shadow: false }); path(`M0 ${y1} L540 ${y1} L540 ${BAND} L0 ${BAND} Z`, '#0a1414', { shadow: false });
    path(`M${x0} ${y0} L${x0 + half - o} ${y0} L${x0 + half - o} ${y1} L${x0} ${y1} Z`, '#2a4644', { rim: CY, rimW: 2, rimA: 0.4 }); path(`M${x1 - half + o} ${y0} L${x1} ${y0} L${x1} ${y1} L${x1 - half + o} ${y1} Z`, '#2a4644', { rim: CY, rimW: 2, rimA: 0.4 }); };
  const rows = (L, turnT = -1, haleFront = 0, extra = {}) => { g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(L);
    [[150, 0.62, 560], [230, 0.6, 556], [310, 0.62, 560], [390, 0.6, 556], [190, 0.72, 600], [350, 0.74, 602]].forEach(([x, s2, y], i) => zomb(x, y, s2, { face: i % 2 ? 1 : -1, front: turnT < 0 ? 0 : seg(t, turnT + i * 0.35, turnT + i * 0.35 + 0.9), eyes: turnT < 0 ? 0 : seg(t, turnT + i * 0.35 + 0.6, turnT + i * 0.35 + 1.2) }));
    hale(280, 690, 0.95, { face: -1, front: haleFront, eyes: extra.eyes || 0, eyeCol: WHT, grin: extra.grin || 0 }); g.restore(); };
  const chess = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#d8e8e0' : '#1a2a28'; g.beginPath(); g.moveTo(-80 + i * 20 - j * 5, -j * 10); g.lineTo(-60 + i * 20 - j * 5, -j * 10); g.lineTo(-65 + i * 20 - (j + 1) * 5, -(j + 1) * 10); g.lineTo(-85 + i * 20 - (j + 1) * 5, -(j + 1) * 10); g.fill(); }
    [[-60, -12, 1], [-20, -22, 0], [20, -14, 1], [50, -28, 0]].forEach(([px, py, w]) => { g.fillStyle = w ? '#f0f8f4' : '#020606'; g.strokeStyle = '#7affe0'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(px - 4, py); g.lineTo(px + 4, py); g.lineTo(px + 2, py - 10); g.arc(px, py - 13, 3, 0, TAU); g.lineTo(px - 2, py - 10); g.closePath(); g.fill(); g.stroke(); }); g.restore(); };
  const flatDoor = (x, y, label, o = {}) => { path(`M${x} ${y} L${x + 150} ${y} L${x + 150} ${y + 340} L${x} ${y + 340} Z`, DOORC, { rim: CY, rimA: 0.3 }); g.fillStyle = '#c8e8e0'; g.font = '700 18px monospace'; g.textAlign = 'center'; g.fillText(label, x + 75, y + 40); g.fillStyle = '#9ab8b4'; g.beginPath(); g.arc(x + 130, y + 180, 5, 0, TAU); g.fill();
    if (o.peep) { g.fillStyle = '#e8fff8'; g.beginPath(); g.arc(x + 75, y + 90, 4, 0, TAU); g.fill(); } if (o.light) { g.save(); g.fillStyle = `rgba(255,230,170,${o.light})`; g.shadowColor = '#ffe0a0'; g.shadowBlur = 20; g.fillRect(x, y + 336, 150, 4); g.restore(); } };
  const phoneText = () => phone(270, 420, 1.4, (w, h) => { g.fillStyle = '#0c1a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '700 11px Arial'; g.fillText('Mum', 12, 17); bubble(14, 40, 120, 'Home yet?', '#2a4a4a', '#fff', 11); bubble(30, 80, 110, 'nearly, in the lift', '#1a6a5a', '#fff', 11); });

  const S = {
    b01: () => { push(270, 420, 1.0, 1.12); tower(); },
    b02: () => { push(270, 250, 1.1, 1.4); panel(false, null); },
    b03: () => { push(270, 420); wall('#10201f'); for (let i = 0; i < 9; i++) path(`M${60 + i * 50} ${700 - i * 44} L${110 + i * 50} ${700 - i * 44} L${110 + i * 50} ${744 - i * 44} L${60 + i * 50} ${744 - i * 44} Z`, '#1e3634', { shadow: false });
      g.save(); g.fillStyle = '#c8e8e0'; g.font = '700 26px monospace'; g.fillText('12', 70, 640); g.fillText('14', 440, 300); g.fillStyle = 'rgba(255,58,58,0.85)'; g.font = '700 16px monospace'; g.fillText('13 ?', 270, 470); g.restore(); },
    b04: () => { push(270, 560, 1.2, 1.3); wall(); lit(200, 300, 300, 0.2); okafor(190, 790, 1.3, { face: 1, reach: seg(u, 0.2, 0.5) * 0.7 }); me(390, 800, 1.0, { face: -1 }); g.fillStyle = C.ink; g.fillRect(150, 690, 6, 100); },
    h01: () => { push(270, 520, 1.2, 1.3); wall(); flatDoor(70, 300, '12B'); flatDoor(330, 300, '12A'); hale(220, 790, 1.2, { face: 1, wave: seg(u, 0.3, 0.6) }); },
    h02: () => { push(270, 560, 1.25, 1.4); wall('#0e2422'); lit(270, 420, 320, 0.3, '255,220,170'); path('M150 660 L390 660 L390 676 L150 676 Z', C.ink, { shadow: false }); g.fillStyle = C.ink; g.fillRect(170, 676, 8, 110); g.fillRect(362, 676, 8, 110); chess(270, 656, 1.1); hale(120, 800, 1.1, { face: 1, reach: 0.4 }); me(430, 800, 0.95, { face: -1, reach: seg(u, 0.4, 0.7) * 0.6 }); },
    h03: () => { push(270, 480); wall('#0a1a19'); bed(140, 620, 280, '#1a2e2c', { sheet: '#3a5a56' }); g.fillStyle = C.ink; g.beginPath(); g.arc(190, 596, 20, 0, TAU); g.fill(); g.save(); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(0, 0, W, BAND); g.restore(); },
    h04: () => { push(270, 560, 1.1, 1.25); sky(t, { x: 380, y: 200, r: 80 }, { c0: '#c8e8e0', c1: '#4a7a74', c2: '#1a3432', c3: '#060e0e' }); hills(600, C.ink2, 20, 6); ground(700); grave(140, 704, 1.1); grave(-200, 700, 1.0); grave(760, 700, 1.2);
      path('M220 700 L420 700 L400 760 L240 760 Z', '#1a0e06', { shadow: false }); me(470, 790, 1.1, { face: -1, reach: seg(u, 0.2, 0.5) * 0.8 }); const rr = seg(u, 0.45, 0.85); rose(lerp(430, 320, rr), lerp(610, 730, rr), 1, 0); },
    n01: () => { push(270, 440, 1.1, 1.2); lift(1); display('G'); me(270, 980, 2.2, { face: 1, front: 0.4 }); },
    n02: () => { push(270, 420, 1.0, 1.1); lift(1); phoneText(); },
    n03: () => { const tT = c.wt('n03', 'thirteen'); zoomAt(270, 266, 1.6); panel(t > tT, seg(t, c.start, tT)); },
    n04: () => { const tD = c.wt('n04', 'down'); push(270, 360, 1.1, 1.3); lift(flick(1)); display('12', 270, 110); me(270, 980, 2.2, { front: 1, shake: t > tD ? 0.6 : 0 }); g.save(); g.translate(0, t > tD ? Math.sin(t * 30) * 2 : 0); g.restore(); },
    n05: () => { const seq = ['12', '11', '10', '13'], k = Math.min(3, Math.floor(seg(u, 0, 0.9) * 4)); zoomAt(270, 110, 2.2 + ez(u) * 0.3); lift(flick(5)); display(seq[k], 270, 110, flick(6)); },
    d01: () => { const op = seg(u, 0.05, 0.5), L = flick(2); push(270, 440); lift(L); g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(L); g.restore(); doors(op); display('13', 270, 120, L); },
    d02: () => { push(270, 420, 1.3, 1.6); corridor(flick(3)); },
    d03: () => { const L = flick(4); push(270, 440, 1.1, 1.2); lift(L); g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(L); if (L < 1) { [[180, 0.6], [270, 0.62], [360, 0.6]].forEach(([x, s2]) => zomb(x, 600, s2, { face: 1 })); } g.restore(); doors(1); },
    c01: () => { push(270, 470, 1.1, 1.3); lift(flick(3)); rows(flick(3)); doors(1); },
    c02: () => { push(230, 480, 1.6, 1.8); rows(flick(5)); doors(1); },
    c03: () => { push(330, 480, 1.8, 2.0); rows(flick(6)); doors(1); g.save(); g.fillStyle = '#d8e8e0'; g.globalAlpha = 0.85; g.fillRect(370, 470, 26, 32); g.fillStyle = '#5a6a68'; g.beginPath(); g.arc(383, 482, 6, 0, TAU); g.fill(); g.fillRect(376, 490, 14, 10); g.restore(); },
    c04: () => { push(270, 440, 1.0, 1.15); lift(flick(7)); rows(flick(7)); doors(1); display('13', 270, 120, flick(8)); },
    t01: () => { const tA = c.wt('t01', 'again'); zoomAt(270, 326, 1.6); panel(true, (Math.sin((t - c.start) * 9) * 0.5 + 0.5) * 0.9 + 0.1, 1); },
    t02: () => { const tT = c.wt('t02', 'turned'); push(280, 520, 1.3, 1.6); rows(flick(2), -1, seg(t, tT - 0.3, tT + 1.4)); doors(1); },
    t03: () => { zoomAt(280, 420, lerp(2.2, 2.6, ez(u))); rows(flick(3), -1, 1, { eyes: 0.6 }); doors(1); rose(300, 600, 0.7, 1); g.fillStyle = 'rgba(40,24,10,0.9)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(250 + hash(i) * 60, 545 + hash(i * 2) * 10, 2, 0, TAU); g.fill(); } },
    t04: () => { zoomAt(280, 330, lerp(1.2, 1.35, ez(u))); corridor(flick(4)); hale(280, 1000, 2.6, { front: 1, eyes: 0.6, eyeCol: WHT, grin: seg(u, 0.2, 0.7) * 0.5 }); },
    t05: () => { zoomAt(280, 310, lerp(1.5, 1.8, ez(u))); corridor(flick(5)); hale(280, 1000, 2.6, { front: 1, eyes: 0.8, eyeCol: WHT, grin: 0.6, reach: seg(u, 0.3, 0.8) * 0.5 }); },
    t06: () => { const t0 = c.start; push(270, 470, 1.2, 1.35); lift(flick(6)); rows(flick(6), t0, 1, { eyes: 0.8, grin: 0.5 }); doors(1); },
    e01: () => { const cl = seg(u, 0.05, 0.35); push(270, 440); lift(1); g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(1); g.restore(); doors(1 - cl); const k = Math.min(1, seg(u, 0.4, 0.9)); display(String(Math.round(lerp(13, 12, k))) === '13' ? '13' : '12', 270, 120); },
    e02: () => { push(270, 560); wall('#0a1a19'); bed(80, 620, 340, '#1a2e2c', { sheet: '#3a5a56', lump: 1, lumpCol: '#4a6a66' }); g.save(); g.fillStyle = `rgba(255,220,170,${0.25 * seg(u, 0.5, 1)})`; g.fillRect(0, 0, W, BAND); g.restore(); },
    e03: () => { push(270, 560, 1.2, 1.3); wall(); g.save(); g.fillStyle = 'rgba(255,240,220,0.1)'; g.fillRect(0, 0, W, BAND); g.restore(); okafor(370, 790, 1.3, { face: -1, front: seg(u, 0.4, 0.8) * 0.5 }); me(160, 800, 1.0, { face: 1, reach: 0.5 }); },
    e04: () => { zoomAt(300, 330, lerp(1.2, 1.35, ez(u))); wall(); okafor(300, 1000, 2.5, { front: 1, shake: 0.2 }); },
    e05: () => { zoomAt(270, 330, lerp(1.2, 1.35, ez(u))); wall(); me(270, 980, 2.4, { front: 1 }); },
    x01: () => { push(270, 480, 1.2, 1.35); wall('#0a1a19'); g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 0, W, BAND); flatDoor(195, 300, '12B', { light: seg(u, 0.3, 0.7) * 0.9 }); },
    x02: () => { push(270, 600, 1.4, 1.6); g.fillStyle = '#060e0e'; g.fillRect(0, 0, W, BAND); lit(270, 600, 260, 0.25, '255,220,170'); chess(270, 640, 1.3); },
    x03: () => { const tK = c.wt('x03', 'knock'); push(270, 470, 1.2, 1.3); wall('#0a1a19'); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, W, BAND); const hit = [0, 0.5, 1.0].map((d) => Math.max(0, 1 - Math.abs(t - tK - d) / 0.12)).reduce((a, b) => Math.max(a, b), 0); g.translate(hit * 3, 0); flatDoor(195, 300, '12A', { peep: 1 }); },
    x04: () => { zoomAt(270, 640, lerp(2.0, 2.4, ez(u))); wall('#0a1a19'); path('M170 660 L370 660 L390 700 L150 700 Z', '#2a3a2a', { shadow: false }); rose(270, 650, 1.1, 1); },
    x05: () => { const L = flick(9); push(270, 270, 1.3, 1.6); panel(true, null); g.save(); g.globalAlpha = 0.3 * (1 - L); g.fillStyle = '#000'; g.fillRect(0, 0, W, BAND); g.restore(); },
  };
  g.save(); (S[shot] || (() => {}))(); g.restore();
  // after the last line: the lift doors open on the lobby... Mr Hale inside, rose in hand, eyes open
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { corridor(1); hale(270, 1060, 3.2, { front: 1, eyes: 1, eyeCol: WHT, grin: 0.9 }); });
  dips(t, c);
};
