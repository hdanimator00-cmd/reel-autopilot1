// 101 "The Chain" — long-form werewolf story (owner 19 Nov 2026: one take per chapter, real 16:9). 39 shots, 6 chapters:
// borrow (the neighbour borrows Dad's chain every full moon) · sounds (dragging, howling, a too-wide smile) · night (Dad sold the chain; it comes out) ·
// roof (it lands on the roof, asks for the chain through the skylight) · dad (Dad chains it like he's done it a hundred times) ·
// morning (Mr. Hale is my uncle; it runs in the family; fur on my knuckles; "we'll need two chains").
const NIGHTP = { sky0: '#ff7a3a', sky1: '#c8141c', sky2: '#4a0612', sky3: '#0e0206', rim: '#ff5a3a', ink: '#0a0206', ink2: '#16040a' };
const DUSK = { sky0: '#ffd08a', sky1: '#ff6a2a', sky2: '#8a1a1a', sky3: '#1a0608', rim: '#ffa04a', ink: '#0a0206', ink2: '#2a0a0a' };
const DAYP = { sky0: '#fff6dc', sky1: '#ffcf8a', sky2: '#c8763a', sky3: '#3a1a0a', rim: '#ffd27a', ink: '#060302', ink2: '#2a160a' };
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, ch = shot.replace(/\d+$/, '');
  Object.assign(C, ch === 'morning' ? DAYP : (shot === 'borrow02' || shot === 'night03' ? DUSK : NIGHTP));
  const WALL = ch === 'morning' ? '#7a5a3a' : '#3a1418', GREY = '#9a9aa0';
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.15, eyes: 0, ...o });
  const hale = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });
  const dad = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, headS: 0.95, ...o });
  const wolf = (x, y, s, o = {}) => wolfman(x, y, s, { t, w: 1, eyes: 1, ...o });
  const push = (cx, cy, a = 1, b = 1.12) => zoomAt(cx, cy, lerp(a, b, ez(u)));
  const street = (mx = 270, my = 210, mr = 110, lit = true) => { sky(t, { x: mx, y: my, r: mr }); hills(560, C.ink2, 24, 2);
    if (WIDE) [[-480, 160], [-260, 140], [620, 150], [840, 170]].forEach(([x, h], i) => house(x, 700, 190, h, { windows: [[0.15, 0.3, 0.2, 0.28, i % 2 === 0 && lit], [0.62, 0.3, 0.2, 0.28, false]], rim: C.rim }));
    ground(720); };
  const ourDoor = (open = 0, inside = '#ffc070') => { path('M200 720 L200 420 L470 420 L470 720 Z', '#2a0e10', { rim: C.rim, rimA: 0.35 }); doorway(300, 470, 120, 250, '#4a1810', open, () => { g.fillStyle = inside; g.fillRect(300, 470, 120, 250); }); };
  const garage = (inner) => { g.fillStyle = '#2a1a16'; g.fillRect(0, 0, W, BAND); for (let x = -600; x < 1200; x += 60) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x, 0, 3, 640); } path('M0 640 L540 640 L540 800 L0 800 Z', '#140a08', { shadow: false });
    g.save(); const rg = g.createRadialGradient(270, 120, 10, 270, 120, 420); rg.addColorStop(0, 'rgba(255,220,160,0.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND); g.restore(); inner(); };
  const hook = (x, y) => { g.strokeStyle = '#5a5a60'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x, y); g.arc(x + 6, y, 6, Math.PI, 0, true); g.stroke(); };
  const hangChain = (x, y, len = 220, col = GREY) => { for (let i = 0; i < 12; i++) { const yy = y + i * len / 12; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.ellipse(x + Math.sin(i + t * 0.6) * 1.5, yy, i % 2 ? 4 : 8, 9, 0, 0, TAU); g.stroke(); } };
  const furTufts = (x, y, n = 8) => { g.save(); g.strokeStyle = '#b8b8b0'; g.lineWidth = 1.2; for (let i = 0; i < n; i++) { const a = hash(i) * TAU; g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 6); g.lineTo(x + Math.cos(a) * 24, y + Math.sin(a) * 14 - 6); g.stroke(); } g.restore(); };
  const dogPeek = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); path('M-30 0 C-30 -24 20 -26 26 -12 L28 0 Z', C.ink, { rim: C.rim, rimW: 2 }); path('M16 -22 C24 -30 36 -26 38 -18 L24 -14 Z', C.ink, { shadow: false }); path('M18 -24 L20 -36 L26 -24 Z', C.ink, { shadow: false }); g.restore(); };
  const skylight = (inner) => { g.fillStyle = '#12060a'; g.fillRect(0, 0, W, BAND); g.save(); g.beginPath(); g.rect(80, 120, 380, 520); g.clip(); inner(); g.fillStyle = 'rgba(200,220,255,0.07)'; g.fillRect(80, 120, 380, 520); g.restore();
    g.strokeStyle = '#2a1010'; g.lineWidth = 14; g.strokeRect(80, 120, 380, 520); g.lineWidth = 8; g.beginPath(); g.moveTo(270, 120); g.lineTo(270, 640); g.moveTo(80, 380); g.lineTo(460, 380); g.stroke(); };
  const scratches = (k) => { for (let i = 0; i < 4; i++) { const p = clamp(k * 4 - i); if (p <= 0) continue; g.save(); g.strokeStyle = 'rgba(255,240,230,0.75)'; g.lineWidth = 2; g.lineCap = 'round'; const x0 = 150 + i * 22; g.beginPath(); g.moveTo(x0, 240); g.lineTo(x0 + 30 * p, 240 + 200 * p); g.stroke(); g.restore(); } };
  const kitchen = () => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); room(t, WALL, 330, 120, 500, 330, () => sky(t, { x: 440, y: 200, r: 40 }, { c0: '#ffffff', c1: '#ffe0a0', c2: '#ffb860', c3: '#c8763a' }), { curtain: '#a86a3a' }); path('M0 600 L540 600 L540 800 L0 800 Z', '#4a3020', { shadow: false }); path('M-600 560 L250 560 L250 600 L-600 600 Z', '#2a1a10', { shadow: false }); };
  const furHand = (k) => { g.save(); g.fillStyle = C.ink; g.beginPath(); g.ellipse(270, 520, 130, 80, -0.1, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(170 + i * 62, 420 - (i === 1 || i === 2 ? 12 : 0), 24, 70, 0.05, 0, TAU); g.fill(); }
    g.strokeStyle = '#c8c8c0'; g.lineWidth = 1.8; for (let i = 0; i < 4; i++) for (let j = 0; j < 14 * k; j++) { const x = 160 + i * 62 + (hash(i * 31 + j) - 0.5) * 30, y = 450 + hash(j * 7 + i) * 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y - 10); g.stroke(); } g.restore(); };

  const S = {
    borrow01: () => { push(320, 560); street(); ourDoor(0); const k = Math.max(0, Math.sin((t - c.start) * 5)) ** 4; hale(250, 790, 1.2, { face: 1, reach: 0.4 + k * 0.3 }); },
    borrow02: () => { push(320, 520); street(270, 300, 140); ourDoor(1); hale(250, 790, 1.2, { face: 1, front: 0.6 }); },
    borrow03: () => { zoomAt(270, 330, lerp(1.1, 1.25, ez(u))); street(270, 200, 160); ourDoor(1); hale(260, 900, 2.8, { front: 1, grin: 0.12 }); },
    borrow04: () => { push(270, 400, 1.1, 1.3); garage(() => { hook(270, 180); hangChain(276, 190, 260); [[120, 300], [420, 300]].forEach(([x, y]) => { g.fillStyle = C.ink; g.fillRect(x - 20, y, 40, 8); }); }); },
    borrow05: () => { push(300, 520); street(); ourDoor(1); hale(250, 790, 1.2, { face: 1, front: 0.4, reach: 0.4 }); chainLinks(280, 650, 300, 740, 7); },
    borrow06: () => { push(270, 600); street(380, 210, 90); fence(-600, 1200, 700, 40, C.ink2); path('M120 710 L120 640 L170 600 L220 640 L220 710 Z', C.ink, { rim: C.rim, rimA: 0.3 }); g.fillStyle = '#000'; g.beginPath(); g.arc(170, 710, 26, Math.PI, 0); g.fill(); },
    borrow07: () => { zoomAt(270, 600, lerp(1.6, 1.9, ez(u))); street(270, 160, 90); ourDoor(0); g.save(); g.strokeStyle = GREY; g.lineWidth = 3; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(250 + i * 15 + Math.sin(i) * 6, 712 - Math.abs(Math.sin(i * 1.3)) * 10, 8, 4.5, i * 0.6, 0, TAU); g.stroke(); } g.restore(); furTufts(270, 706); furTufts(330, 700, 5); },
    sounds01: () => { push(300, 420); room(t, WALL, 120, 120, 470, 560, () => { sky(t, { x: 380, y: 220, r: 80 }); house(160, 560, 260, 200, { windows: [[0.15, 0.3, 0.2, 0.28, true]], rim: C.rim }); ground(560); }, { glass: true }); bed(20, 640, 260, '#2a1018', { lump: 1, lumpCol: '#3a1a22' }); },
    sounds02: () => { push(270, 440, 1.1, 1.25); sky(t, { x: 100, y: 150, r: 60 }); house(70, 760, 400, 520, { windows: [], rim: C.rim }); g.save(); g.fillStyle = '#ffb04a'; g.shadowColor = '#ffb04a'; g.shadowBlur = 30; g.fillRect(140, 330, 260, 300); g.restore();
      g.save(); g.beginPath(); g.rect(140, 330, 260, 300); g.clip(); const pull = Math.sin((t - c.start) * 2.6); wolf(270 + pull * 12, 650, 1.2, { face: 1, eyes: 0, reach: 0.9, arch: 0.5 + pull * 0.3, shake: 0.6 }); chainLinks(160, 470, 260 + pull * 12, 500, 7, '#3a3a40'); g.restore(); g.fillStyle = C.ink; g.fillRect(266, 330, 8, 300); g.fillRect(140, 476, 260, 8); },
    sounds03: () => { const w = seg(u, 0.1, 0.9); push(270, 420); sky(t, { x: 270, y: 300, r: 190 }); hills(620, C.ink2, 20, 8); path('M60 800 L60 560 L270 440 L480 560 L480 800 Z', C.ink, { rim: C.rim, rimA: 0.4 });
      g.save(); g.fillStyle = '#ffb04a'; g.shadowColor = '#ffb04a'; g.shadowBlur = 30; g.fillRect(200, 600, 140, 120); g.restore(); g.save(); g.beginPath(); g.rect(200, 600, 140, 120); g.clip(); wolfman(270, 760, 0.8, { t, w, kneel: 1 - w, howl: seg(u, 0.6, 1), arch: 1 - w, shake: 0.6 * (1 - w) }); g.restore(); },
    sounds04: () => { zoomAt(270, 330, lerp(1.1, 1.3, ez(u))); street(270, 160, 140); hale(260, 900, 2.8, { front: 1, grin: seg(u, 0.4, 0.9) * 0.55 }); },
    sounds05: () => { push(270, 620); street(270, 210, 90); fence(-600, 1200, 700, 40, C.ink2); [[60, 1], [330, -1], [-200, 1], [700, -1]].forEach(([x, f]) => { g.save(); g.translate(x, 704); g.scale(f, 1); dogPeek(0, 0, 0.9 + 0.03 * Math.sin(t * 9 + x)); g.restore(); }); hale(470, 760, 1.0, { face: -1, walk: 2 }); },
    night01: () => { push(270, 520); street(270, 220, 70); dad(180, 790, 1.2, { face: 1, reach: 0.6 }); chainLinks(240, 650, 330, 640, 6); path('M340 720 L340 620 L520 620 L540 660 L540 720 Z', '#2a2a30', { rim: C.rim, rimA: 0.3 }); hale(-300, 790, 1.0, { face: 1 }); },
    night02: () => { push(270, 400, 1.0, 1.2); sky(t, { x: 270, y: 380, r: 240 }); hills(700, C.ink2, 20, 3); ground(740); },
    night03: () => { push(320, 560); street(270, 330, 150); ourDoor(0); },
    night04: () => { push(270, 420, 1.0, 1.15); room(t, WALL, 90, 120, 450, 560, () => { sky(t, { x: 380, y: 220, r: 80 }); house(150, 560, 260, 200, { windows: [[0.15, 0.3, 0.2, 0.28, false], [0.6, 0.3, 0.2, 0.28, false]], rim: C.rim }); ground(560); }, { glass: true }); },
    night05: () => { const tB = c.wt('night05', 'burst'), op = seg(t, tB, tB + 0.25); push(270, 520, 1.1, 1.2); g.translate(Math.sin(t * 50) * Math.max(0, 1 - Math.abs(t - tB) / 0.3) * 6, 0); sky(t, { x: 120, y: 160, r: 70 }); house(40, 760, 460, 480, { windows: [], rim: C.rim }); doorway(220, 470, 120, 290, '#2a0e10', op, () => { g.fillStyle = '#000'; g.fillRect(220, 470, 120, 290); }); },
    night06: () => { push(270, 560, 1.0, 1.12); street(380, 200, 90, false); wolf(lerp(180, 300, ez(u)), 760, 1.7, { face: 1, kneel: 0.35, reach: 0.8, walk: 1.2, eyes: 0.8 }); },
    night07: () => { zoomAt(300, 480, lerp(1.2, 1.5, ez(u))); street(380, 200, 90, false); wolf(300, 760, 1.7, { front: seg(u, 0.4, 0.9), kneel: 0.3, reach: 0.4, headRot: Math.sin(t * 3) * 0.1 * (1 - seg(u, 0.4, 0.9)) }); },
    roof01: () => { const tG = c.wt('roof01', 'garage'); push(270, 520); if (t < tG - 0.3) { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M0 700 L540 700 L540 800 L0 800 Z', '#1a080a', { shadow: false }); bed(60, 640, 420, '#2a1018', { sheet: '#5a2a30' }); me(500, 790, 1.4, { face: -1, walk: 3 }); }
      else { garage(() => { path('M80 640 L80 200 L460 200 L460 640 Z', '#000', { shadow: false }); sky(t, { x: 270, y: 300, r: 80 }); g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 0, W, BAND); hook(270, 120); }); } },
    roof02: () => { const tL = c.wt('roof02', 'landed'), dropY = lerp(-200, 360, seg(t, tL - 0.5, tL)), hit = Math.max(0, 1 - Math.abs(t - tL) / 0.3); g.translate(Math.sin(t * 40) * hit * 6, 0); push(270, 500, 1.0, 1.06); sky(t, { x: 270, y: 260, r: 170 }); hills(600, C.ink2, 20, 8);
      path('M50 800 L50 520 L270 360 L490 520 L490 800 Z', C.ink, { rim: C.rim, rimA: 0.4 }); g.save(); g.fillStyle = '#ffc070'; g.shadowColor = '#ffc070'; g.shadowBlur = 20; g.fillRect(120, 600, 60, 70); g.fillRect(360, 600, 60, 70); g.restore(); wolf(270, Math.min(dropY, 362), 1.05, { face: -1, kneel: t > tL ? 1 - seg(t, tL + 0.2, tL + 1.2) : 0.3, arch: hit }); },
    roof03: () => { push(270, 480); g.fillStyle = '#4a3a44'; g.fillRect(0, 0, W, BAND); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2; for (let x = -600; x < 1200; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 640); g.stroke(); } for (let y = 0; y < 640; y += 40) { g.beginPath(); g.moveTo(-600, y); g.lineTo(1200, y); g.stroke(); }
      path('M0 640 L540 640 L540 800 L0 800 Z', '#2a2026', { shadow: false }); doorway(360, 300, 130, 340, '#3a2a20'); me(220, 790, 1.4, { face: 1, kneel: 0.5, clutch: 0.6, shake: 0.4 }); },
    roof04: () => { push(270, 380); skylight(() => { sky(t, { x: 360, y: 260, r: 110 }); wolf(270, 900, 2.0, { front: seg(u, 0.1, 0.6), reach: 0.9, eyes: 0.9 }); }); scratches(seg(u, 0.2, 0.9)); },
    roof05: () => { push(270, 360, 1.05, 1.2); skylight(() => { sky(t, { x: 380, y: 200, r: 90 }); wolf(250, 1010, 3.0, { front: 1, eyes: 1 }); }); scratches(1); },
    roof06: () => { zoomAt(270, 360, lerp(1.25, 1.4, ez(u))); skylight(() => { sky(t, { x: 380, y: 200, r: 90 }); wolf(250, 1010, 3.0, { front: 1, eyes: 1, grin: 0.2 + 0.3 * Math.abs(Math.sin(t * 5)) }); }); scratches(1); },
    roof07: () => { zoomAt(250, 320, lerp(1.8, 2.3, ez(u))); skylight(() => { sky(t, { x: 380, y: 200, r: 90 }); wolf(250, 1010, 3.0, { front: 1, eyes: 1, grin: 0.3 + 0.5 * Math.abs(Math.sin(t * 3)) }); }); },
    dad01: () => { push(270, 520); street(270, 200, 90); house(150, 720, 260, 200, { windows: [[0.2, 0.3, 0.2, 0.28, false]], rim: C.rim }); const sw = seg(u, 0, 0.6); g.save(); g.globalAlpha = 0.35; g.fillStyle = '#fff6d0'; g.beginPath(); g.moveTo(lerp(-500, 100, sw), 690); g.lineTo(lerp(-100, 600, sw), 600); g.lineTo(lerp(-100, 600, sw), 760); g.fill(); g.restore(); },
    dad02: () => { push(270, 560); street(270, 220, 90); dad(lerp(100, 260, ez(u)), 790, 1.3, { face: 1, walk: 1.6, reach: 0.4 }); chainLinks(lerp(150, 310, ez(u)), 680, lerp(190, 350, ez(u)), 760, 7, '#c8c8d0'); },
    dad03: () => { zoomAt(270, 460, lerp(1.0, 1.1, ez(u))); g.fillStyle = '#12060a'; g.fillRect(0, 0, W, BAND); g.save(); g.shadowColor = '#fff'; g.shadowBlur = 12; hangChain(270, 160, 520, '#e0e0e8'); g.restore(); },
    dad04: () => { push(270, 480); sky(t, { x: 270, y: 220, r: 130 }); path('M-200 800 L-200 470 L270 300 L740 470 L740 800 Z', C.ink, { rim: C.rim, rimA: 0.4 }); wolf(330, 330, 0.9, { face: -1, front: 0.6, kneel: 0.4 }); dad(200, 820, 1.6, { face: 1, reach: 0.5, front: 0.2, headRot: -0.25 }); },
    dad05: () => { const k = seg(u, 0.1, 0.6); push(270, 520); street(270, 220, 100); wolf(lerp(300, 320, k), 760, 1.4, { face: -1, kneel: 0.6, front: 0.4, eyes: 0.6 }); dad(190, 790, 1.4, { face: 1, reach: 0.7 }); if (u > 0.4) chainLinks(250, 650, 330, 620, 6, '#c8c8d0'); },
    dad06: () => { push(270, 440, 1.05, 1.2); room(t, WALL, 90, 120, 450, 560, () => { sky(t, { x: 380, y: 220, r: 80 }); house(180, 560, 260, 200, { windows: [], rim: C.rim }); g.save(); g.fillStyle = '#ffb04a'; g.globalAlpha = 0.8; g.fillRect(240, 470, 80, 90); g.restore(); ground(560); dad(lerp(140, 270, ez(u)), 600, 0.6, { face: 1, walk: 1.5 }); wolf(lerp(190, 300, ez(u)), 600, 0.6, { face: 1, kneel: 0.5, walk: 1.5 }); }, { glass: true }); },
    morning01: () => { push(270, 520); kitchen(); dad(200, 790, 1.4, { face: 1, reach: 0.6 }); g.fillStyle = C.ink; g.fillRect(250, 548, 70, 8); },
    morning02: () => { push(330, 540); kitchen(); path('M260 640 L460 640 L460 652 L260 652 Z', C.ink, { shadow: false }); g.fillStyle = C.ink; g.fillRect(270, 652, 8, 140); g.fillRect(442, 652, 8, 140); me(400, 790, 1.3, { face: -1, front: 0.3 }); dad(150, 790, 1.4, { face: 1 }); },
    morning03: () => { push(270, 360, 1.0, 1.25); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M150 160 L390 160 L390 460 L150 460 Z', '#3a2a14', { rim: '#c8a050', rimA: 0.5 }); g.fillStyle = '#e8d8b0'; g.fillRect(166, 176, 208, 268); g.save(); g.beginPath(); g.rect(166, 176, 208, 268); g.clip(); g.fillStyle = 'rgba(120,80,40,0.35)'; g.fillRect(166, 176, 208, 268); dad(230, 470, 0.85, { front: 1, headS: 1.2 }); hale(310, 470, 0.85, { front: 1, headS: 1.2 }); g.restore(); },
    morning04: () => { zoomAt(270, 330, lerp(1.1, 1.25, ez(u))); kitchen(); dad(260, 900, 2.8, { front: 1 }); },
    morning05: () => { zoomAt(270, 330, 1.25); kitchen(); dad(260, 900, 2.8, { front: 1, headRot: seg(u, 0.2, 0.7) * 0.35 }); },
    morning06: () => { zoomAt(270, 460, lerp(1.0, 1.15, ez(u))); g.fillStyle = '#4a3020'; g.fillRect(0, 0, W, BAND); furHand(seg(u, 0.1, 0.8)); },
    morning07: () => { const tT = c.wt('morning07', 'two'); push(270, 400); if (t < tT + 0.6) { kitchen(); dad(260, 900, 2.8, { front: 1 }); } else { garage(() => { hook(200, 160); hangChain(206, 170, 300); hook(340, 160); hangChain(346, 170, 300, '#e0e0e8'); }); } },
  };
  g.save(); (S[shot] || (() => {}))(); g.restore();
  const last = TL.lines[TL.lines.length - 1];
  if (t > last.t1 + 0.6) { g.save(); const k = seg(t, last.t1 + 0.6, last.t1 + 1.2); g.globalAlpha = k; Object.assign(C, NIGHTP); sky(t, { x: 270, y: 300, r: 190 }); hills(620, C.ink2, 20, 12);
    path('M60 800 L60 560 L270 420 L480 560 L480 800 Z', C.ink, { rim: C.rim, rimA: 0.4 }); wolf(220, 432, 1.0, { face: 1, howl: 1, mouth: 0.6 }); wolfman(330, 432, 0.8, { t, w: 1, face: -1, howl: 1, mouth: 0.6, eyes: 1, headS: 1.1 }); g.restore(); }
  dips(t, c, [last.t1 + 0.6]);
};
