// Chapter 3 "The prodigy". Floor y = 300, eye height ~ y 150.
(() => {
  const { shot } = FILM, wt = K.wt, PI = Math.PI;
  const NIGHT = (S, t) => K.sky('#05070c', '#0d1220', '#1a1a26', { stars: 140, t });
  function study(S, t) { K.room(-360, 360, -80, 300, 820, '#1c140e', '#120c08', { tex: S.STONE, texA: 0.25 });
    for (let i = 0; i < 7; i++) { const x = -330 + i * 95, h = 60 + (i % 3) * 50; K.box(x, x + 70, 300 - h, 300, 700, 760, ['#4a2a18', '#2a3a4a', '#5a4a2a'][i % 3]); }
    [[-260, 140], [250, 120]].forEach(([x, y], i) => { K.box(x - 22, x + 22, y - 70, y, 640, 680, '#1a2a24'); const [jx, jy, jk] = S.P(x, y - 35, 638); S.glow(jx, jy, 160 * jk, i ? 'rgba(255,170,80,A)' : 'rgba(90,255,160,A)', 0.3); });
    for (let i = 0; i < 6; i++) { const [gx, gy, gk] = S.P(-200 + i * 70, -20 + (i % 2) * 40, 800), c = S.g; c.save(); c.translate(gx, gy); c.rotate(t * (i % 2 ? 0.4 : -0.4)); c.strokeStyle = '#5a4a30'; c.lineWidth = 5 * gk; c.beginPath(); c.arc(0, 0, 26 * gk, 0, PI * 2); c.stroke();
      for (let k = 0; k < 8; k++) { c.rotate(PI / 4); c.fillStyle = '#5a4a30'; c.fillRect(24 * gk, -4 * gk, 9 * gk, 8 * gk); } c.restore(); } }

  // 3.1 older now: reading by candlelight among stacks of books, gears, wires and glass jars
  shot('3.1o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 160; cam.z = lerp(200, 330, ez(u)); cam.x = lerp(-60, 40, ez(u)); study(S, t);
    K.box(-170, 170, 200, 300, 560, 660, '#3a2412'); K.candle(-120, 200, 580, t, 1.3, 1); K.candle(130, 200, 600, t, 1.1, 2);
    K.c3('youth', 10, 300, 690, t, { move: 'sittalk', speed: 0.3, turn: 0, key: ['#ffb070', 2.2, -1], rim: ['#7dffb0', 1.6], amb: 0.12 });
    const [bx, by, bk] = S.P(0, 190, 560); S.g.fillStyle = '#d8cba8'; S.g.fillRect(bx - 60 * bk, by - 6 * bk, 120 * bk, 8 * bk); return { bloom: 0.55, shadow: '#e8d6c2', vignette: 0.8 }; });

  // 3.2 the workbench: a spell book open beside a half-built machine with glowing symbols etched into its casing
  shot('3.2o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S, glow = S.seg(t, wt(s, 'by') - 1, wt(s, 'did')); cam.y = 90; cam.z = lerp(120, 320, ez(u)); cam.x = lerp(160, -120, ez(u)); study(S, t);
    K.box(-420, 420, 190, 300, 520, 700, '#2e1e10');
    const [px, py, pk] = P(-180, 188, 560); g.save(); g.translate(px, py); g.fillStyle = '#e2d6b6'; g.beginPath(); g.moveTo(-110 * pk, 0); g.quadraticCurveTo(-55 * pk, -16 * pk, 0, 0); g.quadraticCurveTo(55 * pk, -16 * pk, 110 * pk, 0); g.lineTo(110 * pk, 10 * pk); g.lineTo(-110 * pk, 10 * pk); g.fill();
    g.strokeStyle = 'rgba(60,30,20,0.6)'; g.lineWidth = 1.5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-95 * pk, -6 * pk + i * 2.5 * pk); g.lineTo(-20 * pk, -8 * pk + i * 2.5 * pk); g.stroke(); } g.restore();
    K.box(60, 300, 20, 190, 560, 680, '#3a4040', { light: { x: 0.6, y: -0.7 } }); K.box(110, 250, -60, 20, 590, 650, '#4a5050');
    const [mx, my, mk] = P(180, 100, 558); g.save(); g.strokeStyle = `rgba(140,255,190,${0.25 + 0.7 * glow})`; g.shadowColor = '#7dffb0'; g.shadowBlur = 16 * glow; g.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + t * 0.2; g.beginPath(); g.arc(mx + Math.cos(a) * 70 * mk, my + Math.sin(a) * 50 * mk, 9 * mk, 0, PI * 1.5); g.stroke(); } g.beginPath(); g.arc(mx, my, 40 * mk, 0, PI * 2); g.stroke(); g.restore();
    S.glow(mx, my, 400 * mk, 'rgba(90,255,160,A)', 0.3 * glow); K.embers(t, 30 * glow, { x0: 60, x1: 300, y0: -100, y1: 190, z0: 540, z1: 690 }, { col: 'rgba(150,255,200,A)' }); K.candle(-330, 190, 600, t, 1.2, 3);
    return { bloom: 0.6, shadow: '#e2d8cc', vignette: 0.8 }; });

  // 3.3 a nobleman's chest of gold melts into smoke; soldiers chase a hooded teenager who vanishes in a flash
  shot('3.3o', (S, t, u, s) => { const { cam, lerp, ez } = S, t2 = wt(s, 'he') > s.start + 2 ? s.words[Math.floor(s.words.length * 0.5)].start : s.start + 6;
    if (t < t2) { const k = (t - s.start) / (t2 - s.start), melt = S.seg(k, 0.35, 0.8); cam.y = 160; cam.z = lerp(280, 380, k); K.room(-600, 600, -300, 300, 1100, '#2a1e18', '#1a120c', { tex: S.STONE, texA: 0.3 });
      K.box(-120, 120, 210, 300, 700, 800, '#4a2a14'); const [cx, cy, ck] = S.P(0, 205, 700); S.glow(cx, cy, 500 * ck, 'rgba(255,200,90,A)', 0.6 * (1 - melt));
      S.g.fillStyle = `rgba(255,205,90,${1 - melt})`; for (let i = 0; i < 16; i++) { S.g.beginPath(); S.g.arc(cx + (S.hash(i) - 0.5) * 200 * ck, cy - S.hash(i + 3) * 26 * ck, 9 * ck, 0, PI * 2); S.g.fill(); }
      K.smoke(0, 180, 720, t, 90, 'rgba(120,110,100,A)', 0.5 * melt);
      K.c3('officer', 60, 300, 900, t, { id: 'noble', move: melt > 0.3 ? 'hithead' : 'pickup', turn: PI + 0.4, key: ['#ffc070', 2.4 * (1 - melt) + 0.5, 1], rim: ['#ffd0a0', 1.4], amb: 0.2 }); return { bloom: 0.6, shadow: '#eadac6' }; }
    const k = (t - t2) / (s.start + 14 - t2), tf = t2 + 3; cam.y = 150; cam.z = lerp(-200, 300, ez(k)); cam.x = lerp(-300, 200, ez(k)); NIGHT(S, t); K.ground(300, '#16120e');
    for (let i = 0; i < 6; i++) { const x = -2200 + i * 800; K.box(x, x + 600, -500, 300, 2200, 2600, '#2a2624', { windows: [[0.3, 0.3, 80, 90, i % 2], [0.7, 0.4, 80, 90, 0]] }); K.roof(x - 20, x + 620, -500, 2190, 2610, 260, '#1a1614'); }
    const tx = lerp(-200, 900, ez(Math.min(1, k * 1.2))); if (t < tf) K.c3('teen', tx, 300, 1300, t, { move: 'sprint', turn: PI / 2, key: ['#ffb070', 1.4, -1], rim: ['#9ab0ff', 2], amb: 0.25 });
    K.crowd3([['soldier', tx - 500, 1350, { move: 'run', turn: PI / 2 }], ['soldier', tx - 780, 1500, { move: 'run', turn: PI / 2, seed: 2 }], ['soldier', tx - 1050, 1300, { move: 'run', turn: PI / 2, seed: 4 }]], 300, t, { key: ['#ffb070', 1.4, -1], rim: ['#9ab0ff', 2], amb: 0.25 });
    if (t > tf - 0.1 && t < tf + 1.5) { const [fx, fy, fk] = S.P(tx, 200, 1300); S.glow(fx, fy, 1400 * fk * Math.exp(-(t - tf) * 2), 'rgba(220,255,240,A)', 1); } K.flash(t, tf, '220,255,235', 0.4);
    return { bloom: 0.6, shadow: '#d8d4d0' }; });

  // 3.4 the teenager hides in a dark alley as soldiers with torches run past; a wooden gallows in the square behind them
  shot('3.4o', (S, t, u) => { const { cam, lerp, ez, g, P } = S; cam.y = 170; cam.z = lerp(0, 160, ez(u)); NIGHT(S, t);
    K.box(-1400, -300, -700, 300, 300, 1900, '#1c1a18'); K.box(300, 1400, -700, 300, 300, 1900, '#1e1c1a'); K.ground(300, '#121010', S.cam.z + 30, 6000);
    const [gx, gy, gk] = P(0, 300, 3600); g.fillStyle = '#2a1c10'; g.fillRect(gx - 160 * gk, gy - 520 * gk, 24 * gk, 520 * gk); g.fillRect(gx - 160 * gk, gy - 520 * gk, 300 * gk, 22 * gk); g.fillRect(gx - 240 * gk, gy - 120 * gk, 480 * gk, 20 * gk);
    g.strokeStyle = '#3a2a1a'; g.lineWidth = 3 * gk; g.beginPath(); g.moveTo(gx + 100 * gk, gy - 500 * gk); g.lineTo(gx + 100 * gk, gy - 330 * gk); g.stroke();
    const run = (t * 0.45) % 1, sx = lerp(-1500, 1500, run); K.crowd3([['soldier', sx, 2400, { move: 'run', turn: PI / 2 }], ['soldier', sx - 300, 2700, { move: 'run', turn: PI / 2, seed: 3 }]], 300, t, { key: ['#ff9a50', 2.4, 1], rim: ['#ffb070', 2], amb: 0.15 });
    [[sx + 30, 2400], [sx - 270, 2700]].forEach(([x, z], i) => { const [fx, fy, fk] = P(x + 30, 120, z); S.flame(fx, fy, 22 * fk * 4, t, i); S.glow(fx, fy, 520 * fk, 'rgba(255,140,60,A)', 0.22); });
    K.c3('teen', -320, 300, 700, t, { move: 'crouch', turn: 0.9, key: ['#ff9a50', 0.6, 1], rim: ['#ffb070', 1.4], amb: 0.06 });
    return { bloom: 0.5, shadow: '#e0d0c0', vignette: 0.85 }; });

  // 3.5 a man in a suit and hat walks into the camp with a briefcase; behind him, the faint image of a city and a university
  shot('3.5o', (S, t, u) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(400, 600, ez(u)); K.sky('#5a6a80', '#9aa0a8', '#c8b8a0'); K.ridge(18000, 300, 3000, 4, '#5a6474', { snow: 'rgba(230,234,240,0.6)' });
    g.save(); g.globalAlpha = 0.18 + 0.1 * Math.sin(t); for (let i = 0; i < 12; i++) K.tower(-3000 + i * 520, 9000, 380, 1200 + S.hash(i) * 1800, '#8a96a8', i, 0); K.box(1200, 2600, -700, 300, 8000, 8400, '#a8aeb8'); K.roof(1150, 2650, -700, 7990, 8410, 400, '#9aa0aa'); g.restore();
    K.ground(300, '#4a4030'); K.wagon(-1300, 300, 2400, '#4a2c18'); K.tent(1300, 300, 2600, '#6a4a32'); K.wagon(600, 300, 3200, '#3a2414');
    K.c3('suitman', lerp(900, 150, ez(Math.min(1, u * 1.3))), 300, 1200, t, { move: u < 0.75 ? 'formalwalk' : 'idle', turn: -PI / 2 + 0.4, key: ['#ffd8b0', 2, 1], rim: ['#ffffff', 1.5], amb: 0.5 });
    K.crowd3([['youth', -250, 1250, { turn: 0.8 }], ['boris', -480, 1350, { turn: 0.9 }]], 300, t, { key: ['#ffd8b0', 2, 1], rim: ['#ffffff', 1.5], amb: 0.5 });
    return { bloom: 0.35, shadow: '#e8e0d6', vignette: 0.6 }; });

  // 3.6 the young man boards a ship; on the dock a young woman watches him go, growing smaller as the ship pulls away
  shot('3.6o', (S, t, u) => { const { cam, lerp, ez, g, P } = S, away = ez(S.seg(u, 0.3, 1)); cam.y = 120; cam.z = lerp(200, 300, ez(u)); K.sky('#4a5468', '#a8988a', '#e0b890', { sun: [S.W * 0.3, S.CY + 40, 50] });
    K.ridge(20000, 300, 900, 6, '#5a6070'); S.plane(300, -40000, 40000, 2200, 30000, '#3a4a5a');
    for (let i = 0; i < 60; i++) { const [wx, wy, wk] = P(-3000 + S.hash(i) * 6000, 300, 2300 + S.hash(i + 5) * 6000); g.fillStyle = `rgba(255,220,170,${0.25 + 0.25 * Math.sin(t * 2 + i)})`; g.fillRect(wx, wy, 30 * wk * 6, 2); }
    S.plane(300, -2000, 600, S.cam.z + 30, 2200, '#3a2c22'); const sz = lerp(3000, 9000, away), sx = lerp(700, 1600, away);
    K.box(sx - 900, sx + 900, 60, 300, sz, sz + 500, '#1a1c20'); K.box(sx - 400, sx + 300, -220, 60, sz + 100, sz + 400, '#d8d4cc', { windows: [[0.1, 0.3, 60, 40, 1], [0.4, 0.3, 60, 40, 1], [0.7, 0.3, 60, 40, 1]] });
    K.box(sx - 80, sx + 80, -560, -220, sz + 180, sz + 320, '#8a2a20'); K.smoke(sx, -560, sz + 250, t, 160, 'rgba(80,80,90,A)', 0.35);
    K.c3('woman', -500, 300, 900, t, { move: 'idle', turn: PI * 0.85, key: ['#ffb070', 2, 1], rim: ['#ffd0a0', 2], amb: 0.4, wind: 1 });
    return { bloom: 0.45, shadow: '#ecdccc', vignette: 0.6 }; });

  // 3.7 small on a busy city street, looking up at towers of glass and steel; then a gleaming lab, lights switching on in rows
  shot('3.7o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, t2 = s.words[Math.floor(s.words.length * 0.55)].start;
    if (t < t2) { const k = ez((t - s.start) / (t2 - s.start)); cam.y = 180; cam.z = 0; cam.tilt = lerp(0.05, 0.42, k); K.sky('#6a8aa8', '#a8c0d4', '#d8e0e6');
      [[-1400, 2200, 700, 4200], [-500, 3200, 600, 5200], [600, 2600, 700, 4600], [1500, 2000, 600, 3800], [-2300, 3000, 700, 3600], [2400, 3400, 700, 5600]].forEach(([x, z, w, h], i) => K.tower(x, z, w, h, ['#4a5a6c', '#5a6a7a', '#3a4a5c'][i % 3], i, 0.25));
      K.ground(300, '#3a3a3e', S.cam.z + 30, 2000); K.crowd3([['delegate', -400, 700, { move: 'walk', turn: PI / 2 }], ['villagerF', 500, 900, { move: 'walk', turn: -PI / 2, seed: 2 }], ['suitman', 900, 650, { move: 'formalwalk', turn: -PI / 2 }]], 300, t, { key: ['#ffffff', 2, 1], rim: ['#d0e0ff', 1.5], amb: 0.6 });
      K.c3('student', 0, 300, 520, t, { move: 'idle', turn: PI, key: ['#ffffff', 2, 1], rim: ['#d0e0ff', 1.5], amb: 0.6 }); return { bloom: 0.35, shadow: '#e4ecf2', vignette: 0.55 }; }
    const k = (t - t2) / (s.start + 14 - t2); cam.y = 120; cam.z = lerp(-300, 200, ez(k)); K.room(-1200, 1200, -500, 300, 2600, '#5a626c', '#3a4048');
    for (let r = 0; r < 6; r++) { const on = t > t2 + 0.4 + r * 0.35, z = 600 + r * 340; K.box(-700, 700, -500, -480, z, z + 60, on ? '#f4f8ff' : '#4a5058'); if (on) { const [lx, ly, lk] = S.P(0, -470, z + 30); S.glow(lx, ly, 1400 * lk, 'rgba(220,235,255,A)', 0.07); } }
    for (let i = 0; i < 4; i++) K.box(-900 + i * 520, -650 + i * 520, 140, 300, 1500, 1800, '#c8ccd2');
    g.fillStyle = `rgba(0,0,0,${0.7 * (1 - S.seg(t, t2 + 0.3, t2 + 2.4))})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.5, shadow: '#e8eef6', vignette: 0.5 }; });

  // 3.8 a sunny campus: a cheerful student holds out his hand; the young man from Latveria walks past without taking it
  shot('3.8o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(300, 420, ez(u)); K.sky('#5a9ad0', '#a8d0ec', '#e8f2f8', { sun: [S.W * 0.8, S.BAR + 80, 50], sunGlow: 'rgba(255,240,200,A)' });
    K.box(-2400, 2400, -900, 300, 5000, 5600, '#c8b8a0', { windows: Array.from({ length: 12 }, (_, i) => [0.05 + i * 0.08, 0.3, 120, 220, 0]) }); K.roof(-2450, 2450, -900, 4990, 5610, 500, '#6a5048');
    K.ground(300, '#5a8a40'); S.plane(301, -300, 300, S.cam.z + 30, 5000, '#bcae96'); K.forest(14, -4000, -1500, 3000, 4800, 300, 3, { col: '#2a4a2a', h: 900 }); K.forest(14, 1500, 4000, 3000, 4800, 300, 6, { col: '#2a4a2a', h: 900 });
    const vx = lerp(-700, 600, ez(u));
    K.c3('rival', 160, 300, 1100, t, { move: u < 0.55 ? 'talk' : 'idle', turn: -0.6 + u * 0.4, key: ['#fff0d8', 2.6, 1], rim: ['#ffffff', 1.5], amb: 0.7 });
    K.c3('student', vx, 300, 1180, t, { move: 'walk', turn: PI / 2, key: ['#fff0d8', 2.6, 1], rim: ['#ffffff', 1.5], amb: 0.7 }); return { bloom: 0.4, shadow: '#f4f0ea', vignette: 0.45, grain: 0.1 }; });

  // 3.9 split screen: two students at two desks in two rooms, both writing equations late at night, mirror images
  shot('3.9o', (S, t, u) => { const { cam, lerp, ez, g } = S; ['student', 'rival'].forEach((who, i) => { g.save(); g.beginPath(); g.rect(i * S.W / 2, 0, S.W / 2, S.H); g.clip();
      cam.x = i ? 3000 : -3000; cam.sx = (i ? 1 : -1) * S.W / 4; cam.y = 150; cam.z = lerp(250, 320, ez(u)); const X = cam.x;
      K.room(X - 450, X + 450, -150, 300, 900, i ? '#1a2230' : '#22180f', i ? '#10141c' : '#140e08'); K.box(X - 200, X + 200, 200, 300, 600, 720, i ? '#2a3442' : '#3a2412');
      const [lx, ly, lk] = S.P(X + (i ? -150 : 150), 170, 610); S.glow(lx, ly, 700 * lk, i ? 'rgba(200,220,255,A)' : 'rgba(255,180,100,A)', 0.45);
      K.c3(who, X, 300, 740, t, { id: who + 'desk', move: 'sittalk', speed: 0.25, turn: 0, key: i ? ['#cfe0ff', 2, 1] : ['#ffb070', 2, -1], rim: ['#ffffff', 1], amb: 0.12 }); g.restore(); });
    cam.sx = 0; g.fillStyle = '#000'; g.fillRect(S.W / 2 - 3, 0, 6, S.H); return { bloom: 0.45, shadow: '#e0dcd8', vignette: 0.7 }; });
})();

// ================================================================ chapter 3, animated
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2, c3 = K.c3, crowd = K.crowd3;
  const FIRE = { key: ['#ffb070', 1.8, -1], rim: ['#ffc890', 2.2], amb: 0.3 }, NIGHTL = { key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 }, DAY = { key: ['#fff0d8', 1.6, -1], rim: ['#fff4e0', 2], amb: 0.6 }, LAB = { key: ['#d8f0ff', 1.6, -1], rim: ['#ffffff', 2], amb: 0.55 };
  const study = (S, t, o = {}) => { K.room(-700, 700, -200, 300, 1500, o.wall || '#2a1a10', '#140c06', { tex: S.STONE, texA: 0.25 }); K.box(-400, 400, 160, 300, 900, 1100, '#4a3020'); };
  const sea = (S, t, o = {}) => { K.sky(o.top || '#2a3448', o.mid || '#6a7488', o.bot || '#c8b8a8', { t, clouds: 0.8, sun: o.sun }); S.plane(300, -40000, 40000, S.cam.z + 30, 40000, o.water || '#1e3a4e');
    const g = S.g; g.strokeStyle = 'rgba(220,235,255,0.25)'; g.lineWidth = 1.5; for (let r = 0; r < 40; r++) { const z = S.cam.z + 200 + r * r * 14; for (let i = 0; i < 6; i++) { const x = S.cam.x + (S.hash(r * 7 + i) - 0.5) * 5000 + Math.sin(t + r) * 60, [a, b, k] = P2(S, x, 300, z); g.beginPath(); g.moveTo(a - 60 * k, b); g.quadraticCurveTo(a, b - 6 * k, a + 60 * k, b); g.stroke(); } } };
  const P2 = (S, x, y, z) => S.P(x, y, z);
  const ship = (S, t, x, z) => { const bob = Math.sin(t * 1.3) * 12; K.box(x - 600, x + 600, 220 + bob, 330 + bob, z, z + 300, '#2a2420'); K.box(x - 300, x + 260, 80 + bob, 220 + bob, z + 60, z + 240, '#d8d0c0', { windows: [[0.1, 0.3, 40, 40, 1], [0.4, 0.3, 40, 40, 1], [0.7, 0.3, 40, 40, 1]] });
    K.box(x - 60, x + 40, -180 + bob, 80 + bob, z + 120, z + 200, '#9a2a20'); K.smoke(x - 10, -200 + bob, z + 160, t, 120, 'rgba(70,70,70,A)', 0.35); };

  // ---------------------------------------------------------------- 3.1
  const reading = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, day = S.seg(lt, 0, D); cam.y = 170; cam.z = lerp(520, 600, ez(lt / D)); study(S, t);
    K.candle(-280, 160, 1000, t, 1 - day * 0.5); c3('teen', 0, 300, 1150, t, { move: 'sittalk', turn: 0.1, key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2], amb: 0.3 });
    for (let i = 0; i < 3; i++) { const ph = (lt * 1.4 + i / 3) % 1, [bx, by, bk] = P(60, 155, 980); g.save(); g.translate(bx, by); g.scale(Math.cos(ph * PI), 1); g.fillStyle = '#eadfc4'; g.fillRect(0, -40 * bk, 80 * bk, 50 * bk); g.restore(); }
    g.fillStyle = `rgba(255,236,200,${0.15 * day})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.5, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  const tinker = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 160; cam.z = lerp(600, 680, ez(lt / D)); study(S, t, { wall: '#1e1a16' }); K.candle(300, 160, 1000, t);
    [[-120, 120, 44, 1], [-40, 110, 28, -1.6], [40, 125, 36, 1.2]].forEach(([x, y, r, sp], i) => { const [gx, gy, gk] = P(x, y, 990); g.save(); g.translate(gx, gy); g.rotate(t * sp); g.strokeStyle = '#c8a040'; g.lineWidth = 6 * gk; g.beginPath(); g.arc(0, 0, r * gk, 0, TAU); g.stroke(); for (let k = 0; k < 10; k++) { g.rotate(TAU / 10); g.fillStyle = '#c8a040'; g.fillRect(r * gk - 2, -4 * gk, 10 * gk, 8 * gk); } g.restore(); });
    const [sx, sy] = P(0, 140, 990); if (Math.sin(t * 9) > 0.3) { S.glow(sx, sy, 90, 'rgba(255,230,160,A)', 0.9); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(255,220,140,0.8)'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (S.hash(i + Math.floor(t * 9)) - 0.5) * 120, sy - S.hash(i * 3 + Math.floor(t * 9)) * 80); g.stroke(); } }
    c3('teen', 40, 300, 1180, t, { move: 'interact', turn: 0.05, key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2], amb: 0.3 }); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  shot('3.1', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.1o')], ['he', reading], ['then', tinker]]));

  // ---------------------------------------------------------------- 3.2
  const merge = (S, t, lt, D) => { const { g } = S, m = S.ez(S.seg(lt, 0.3, D * 0.85)); g.fillStyle = '#05070a'; g.fillRect(0, 0, S.W, S.H); const cx = S.W / 2, cy = S.CY;
    const lx = cx - 420 * (1 - m), rx = cx + 420 * (1 - m); g.save(); g.lineWidth = 4; g.strokeStyle = 'rgba(125,255,176,0.9)'; g.shadowColor = '#7dffb0'; g.shadowBlur = 20; for (let r = 0; r < 3; r++) { g.beginPath(); g.arc(lx, cy, 70 + r * 40, t * (r % 2 ? 1 : -1), t * (r % 2 ? 1 : -1) + 4.5); g.stroke(); } g.restore();
    g.save(); g.translate(rx, cy); g.rotate(t * 0.8); g.strokeStyle = '#d8b048'; g.lineWidth = 16; g.beginPath(); g.arc(0, 0, 110, 0, TAU); g.stroke(); for (let k = 0; k < 12; k++) { g.rotate(TAU / 12); g.fillStyle = '#d8b048'; g.fillRect(104, -12, 30, 24); } g.restore();
    if (m > 0.9) S.glow(cx, cy, 500, 'rgba(200,255,200,A)', (m - 0.9) * 8); return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  const build = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(400, 520, ez(lt / D)); cam.x = lerp(-150, 100, ez(lt / D)); K.room(-900, 900, -400, 300, 1700, '#1e1c1a', '#0e0c0a', { tex: S.STONE, texA: 0.3 });
    const h = S.ez(S.seg(lt, 0, D)); K.box(-160, 160, 300 - 60 - h * 220, 300, 1250, 1450, '#3a4048', { light: { x: -0.5, y: -0.7 } }); K.box(-60, 60, 300 - 60 - h * 220 - 120 * h, 300 - 60 - h * 220, 1300, 1400, '#5a646e');
    const [sx, sy] = P(170, 300 - 60 - h * 220, 1240); if (Math.sin(t * 13) > 0) { S.glow(sx, sy, 120, 'rgba(160,220,255,A)', 1); for (let i = 0; i < 8; i++) { g.strokeStyle = 'rgba(200,240,255,0.9)'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (S.hash(i + Math.floor(t * 13)) - 0.2) * 160, sy + (S.hash(i * 5 + Math.floor(t * 13))) * 120); g.stroke(); } }
    c3('teen', 320, 300, 1250, t, { move: 'interact', turn: -PI / 2 + 0.2, key: ['#a0d8ff', 1.8, -1], rim: ['#c8e8ff', 2.4], amb: 0.3 }); return { bloom: 0.6, shadow: '#d0d8e0', vignette: 0.75, cover: 0 }; };
  const works = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, on = S.seg(lt, 0.1, 0.5), lift = ez(S.seg(lt, 0.3, D)) * 160; cam.y = 140; cam.z = lerp(520, 600, ez(lt / D)); K.shake(lt, [0.15], 10);
    K.room(-900, 900, -400, 300, 1700, '#1e1c1a', '#0e0c0a', { tex: S.STONE, texA: 0.3 }); K.box(-160, 160, 20 - lift, 240 - lift, 1250, 1450, '#3a4048'); const [dx, dy] = P(0, 130 - lift, 1240);
    S.glow(dx, dy, 400, 'rgba(125,255,176,A)', on * (0.6 + 0.2 * Math.sin(t * 20))); for (let i = 0; i < 3; i++) K.ring(0, 250 - lift * 0.3, 1350, 200 + ((lt * 300 + i * 120) % 500), 0.5 * on * (1 - ((lt * 300 + i * 120) % 500) / 500), 'rgba(125,255,176,A)');
    c3('teen', 380, 300, 1150, t, { move: 'hit', turn: -PI / 2 + 0.3, key: ['#7dffb0', 1.8, -1], rim: ['#9affc8', 2.4], amb: 0.3, expr: 'surprised' }); return { bloom: 0.7, shadow: '#c8d8d0', vignette: 0.75, cover: 0 }; };
  shot('3.2', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.2o')], ['where', merge], ['by', build], ['and', works]]));

  // ---------------------------------------------------------------- 3.3
  const gold = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, melt = S.seg(lt, D * 0.35, D * 0.9); cam.y = 160; cam.z = lerp(420, 500, ez(lt / D)); K.room(-800, 800, -500, 300, 1600, '#3a2a40', '#1a1420', { pool: 'rgba(255,214,140,0.2)' });
    c3('delegate', -120, 300, 1150, t, { move: 'interact', turn: PI / 2 - 0.3, key: ['#ffd890', 1.8, -1], rim: ['#ffe0a0', 2], amb: 0.4, expr: melt > 0.3 ? 'surprised' : 'warm' });
    const [hx, hy, hk] = P(10, 160, 1100); for (let i = 0; i < 3; i++) { g.fillStyle = '#e8b830'; const h2 = 22 * hk * (1 - melt); g.fillRect(hx - 40 * hk + i * 28 * hk, hy - h2, 24 * hk, h2); if (melt > 0) { g.fillStyle = 'rgba(232,184,48,0.8)'; g.beginPath(); g.ellipse(hx - 28 * hk + i * 28 * hk, hy + melt * 140 * hk, 6 * hk, 10 * hk, 0, 0, TAU); g.fill(); } }
    c3('teen', lerp(260, 900, ez(S.seg(lt, D * 0.3, D))), 300, 1250, t, { move: lt > D * 0.3 ? 'walk' : 'idle', turn: lt > D * 0.3 ? PI / 2 : -PI / 2, key: ['#ffd890', 1.8, -1], rim: ['#ffe0a0', 2], amb: 0.4, expr: 'warm' });
    return { bloom: 0.5, shadow: '#e8dcc8', vignette: 0.7, cover: 0 }; };
  const escape = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, bomb = D * 0.45, gone = S.seg(lt, bomb, bomb + 0.3); cam.x = lerp(-300, 300, ez(lt / D)); cam.y = 150; cam.z = 300; K.shake(lt, [bomb], 16);
    K.sky('#04060c', '#101828', '#1c2438', { stars: 80, t }); K.ground(300, '#1c1e1c'); for (let i = 0; i < 6; i++) K.cottage(-2400 + i * 820, 300, 2600, { w: 640, d: 600, h: 380, lit: 1, roof: '#4e3a2c' });
    const tx = lerp(-600, 400, Math.min(lt, bomb) / bomb); if (gone < 1) c3('teen', tx, 300, 1500, t, { move: 'run', turn: PI / 2, alpha: 1 - gone, ...NIGHTL });
    [0, 1, 2].forEach((i) => { const sx = lerp(-1300 - i * 220, 300 - i * 140, Math.min(lt, bomb) / bomb); c3('soldier', sx, 300, 1450 + i * 90, t, { move: lt < bomb ? 'run' : i % 2 ? 'hit' : 'death', turn: PI / 2, seed: i, ...NIGHTL }); });
    if (lt > bomb) { const [bx, by] = P(tx, 200, 1500); S.glow(bx, by, 700, 'rgba(125,255,176,A)', K.kick(lt, bomb, 0.5)); K.smoke(tx, 260, 1500, t, 300, 'rgba(90,200,140,A)', 0.55 * (1 - S.seg(lt, bomb + 1, D))); }
    return { bloom: 0.6, shadow: '#c8d0dc', vignette: 0.75, cover: 0 }; };
  const legend = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(600, 720, ez(lt / D)); K.camp(t, { fx: 0, fz: 1600 });
    const L = [['teen', 0, 1250, { move: 'talk', turn: 0, ...FIRE }]]; for (let i = 0; i < 7; i++) { const a = PI * 0.15 + i / 6 * PI * 0.7; L.push([['villager', 'villagerF', 'child', 'oldwoman'][i % 4], Math.cos(a) * 420, 1600 + Math.sin(a) * 260, { move: Math.sin(t * 3 + i) > 0 ? 'spell' : 'talk', turn: PI + Math.cos(a) * 0.6, seed: i }]); }
    crowd(L, 300, t, FIRE); return { bloom: 0.6, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  shot('3.3', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.3o')], ['sold', gold, -0.3], ['he', escape], ['among', legend]]));

  // ---------------------------------------------------------------- 3.4
  const sneak = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 300; cam.x = lerp(-200, 200, ez(lt / D)); K.sky('#04060c', '#101828', '#1c2438', { stars: 80, t }); K.ground(300, '#1a1c1a');
    K.box(-3000, 3000, -500, 300, 2400, 2600, '#3a3a3e'); const a = Math.sin(t * 0.9) * 0.6, [lx, ly] = P(800, -300, 2300), [tx, ty] = P(800 + Math.sin(a) * 900, 300, 1500);
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(lx, ly, tx, ty); gr.addColorStop(0, 'rgba(255,230,170,0.5)'); gr.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(lx, ly); g.lineTo(tx - 160, ty); g.lineTo(tx + 160, ty); g.closePath(); g.fill(); g.restore();
    c3('soldier', 800, 300, 2200, t, { move: 'idle', turn: -0.4 + Math.sin(t * 0.9) * 0.4, ...NIGHTL }); c3('teen', lerp(-700, 500, lt / D), 300, 1500, t, { move: 'crouchwalk', speed: 0.6, turn: PI / 2, ...NIGHTL });
    return { bloom: 0.5, shadow: '#c8d0dc', vignette: 0.8, cover: 0 }; };
  const gallows = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 200; cam.z = lerp(300, 420, ez(lt / D)); cam.tilt = 0.08; K.sky('#1a1c24', '#3a3c48', '#5a5a64', { t, clouds: 0.9 }); K.ground(300, '#1e1e1c');
    K.box(-300, 300, 100, 300, 1700, 1900, '#2a2018'); K.box(-260, -220, -700, 100, 1780, 1820, '#2a2018'); K.box(-260, 200, -700, -660, 1780, 1820, '#2a2018');
    const sw = Math.sin(t * 1.2) * 0.15, [ax, ay, ak] = P(120, -660, 1800); g.strokeStyle = '#8a7a5a'; g.lineWidth = 3 * ak; g.beginPath(); g.moveTo(ax, ay); const ex = ax + Math.sin(sw) * 300 * ak, ey = ay + Math.cos(sw) * 300 * ak; g.lineTo(ex, ey); g.stroke(); g.beginPath(); g.ellipse(ex, ey + 24 * ak, 18 * ak, 26 * ak, 0, 0, TAU); g.stroke();
    for (let i = 0; i < 200; i++) { const x = (S.hash(i) * S.W + t * 80) % S.W, y = (S.hash(i + 9) * S.H + t * 900) % S.H; g.strokeStyle = 'rgba(200,210,230,0.25)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 22); g.stroke(); }
    c3('teen', -430, 300, 1050, t, { move: 'idle', turn: PI / 2 + 0.3, ...NIGHTL, expr: 'stern' }); return { bloom: 0.35, shadow: '#c8ccd4', vignette: 0.8, cover: 0 }; };
  const nobles = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(300, 420, ez(lt / D)); K.room(-1000, 1000, -600, 300, 1800, '#4a2a2a', '#1e1010', { pool: 'rgba(255,214,140,0.2)' }); K.candle(-500, 160, 1400, t); K.candle(500, 160, 1400, t);
    crowd([['delegate', -200, 1300, { move: 'talk', turn: PI / 2 }], ['suitman', 180, 1300, { move: 'talk', turn: -PI / 2, seed: 2 }], ['officer', 0, 1550, { move: 'sittalk', turn: 0 }]], 300, t, { key: ['#ffd890', 1.6, -1], rim: ['#ffe0a0', 2], amb: 0.4 }); return { bloom: 0.5, shadow: '#e8dcc8', vignette: 0.7, cover: 0 }; };
  const armed = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 160; cam.z = lerp(200, 500, ez(lt / D)); cam.x = 0; K.sky('#2a2a34', '#5a5054', '#8a7064', { t }); K.ground(300, '#2a2622');
    const L = []; for (let i = 0; i < 9; i++) L.push(['soldier', -1200 + i * 300, 1500 + (i % 2) * 120, { move: 'walk', seed: 0, turn: 0 }]); crowd(L, 300, t, { key: ['#ffc890', 1.6, -1], rim: ['#ffd8a0', 2], amb: 0.35 }); return { bloom: 0.4, shadow: '#e0d6cc', vignette: 0.7, cover: 0 }; };
  const changed = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 160; cam.z = lerp(800, 880, ez(lt / D)); K.room(-700, 700, -400, 300, 1500, '#1e1a16', '#0e0c0a', { tex: S.STONE, texA: 0.3 });
    c3('teen', 0, 300, 1200, t, { move: 'torch', turn: 0.1, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3], amb: 0.25, expr: 'stern' }); const [hx, hy] = P(30, 300 - 205, 1190); S.glow(hx, hy, 220, 'rgba(90,255,160,A)', 0.9 * S.seg(lt, 0.2, 0.8));
    return { bloom: 0.7, shadow: '#c8d8d0', vignette: 0.8, cover: 0 }; };
  shot('3.4', (S, t, u, s) => K.beats(S, t, s, [[null, sneak], ['if', gallows], ['but', K.old('3.4o')], ['powerful', nobles, -0.5], ['they', armed], ['and', changed]]));

  // ---------------------------------------------------------------- 3.5
  const route = (S, t, lt, D) => { const { g } = S, a = S.seg(lt, 0.2, D * 0.9); g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, S.W, S.H);
    [[1350, 380, 300, 220], [520, 420, 260, 330]].forEach(([x, y, w, h], i) => { g.fillStyle = '#bca47a'; g.beginPath(); for (let k = 0; k <= 24; k++) { const an = k / 24 * TAU, r = 1 + (S.fbm(i * 5 + k * 0.5, i) - 0.5) * 0.6; g.lineTo(x + Math.cos(an) * w * r, y + Math.sin(an) * h * r); } g.fill(); });
    const p0 = [1300, 360], p1 = [620, 380], cx = 960, cy = 180, q = (u2) => [(1 - u2) * (1 - u2) * p0[0] + 2 * (1 - u2) * u2 * cx + u2 * u2 * p1[0], (1 - u2) * (1 - u2) * p0[1] + 2 * (1 - u2) * u2 * cy + u2 * u2 * p1[1]];
    g.strokeStyle = '#8a1a1a'; g.lineWidth = 4; g.setLineDash([14, 10]); g.beginPath(); for (let i = 0; i <= 40 * a; i++) { const [x, y] = q(i / 40); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]); const [sx, sy] = q(a); g.fillStyle = '#3a2010'; g.beginPath(); g.arc(sx, sy, 9, 0, TAU); g.fill();
    g.font = '600 26px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#3a2010'; g.textAlign = 'center'; g.fillText('LATVERIA', 1300, 330); g.globalAlpha = S.seg(lt, D * 0.6, D); g.fillText('NEW YORK', 620, 350); g.globalAlpha = 1; return { bloom: 0.2, shadow: '#f0e4d0', vignette: 0.5, cover: 0 }; };
  const crossing = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 60; cam.z = 0; cam.x = lerp(-400, 400, ez(lt / D)); sea(S, t, { sun: [S.W * 0.8, S.CY - 60, 40] }); ship(S, t, lerp(-900, 900, lt / D), 4200);
    c3('suitman', lerp(-900, 900, lt / D) + 300, 80 + Math.sin(t * 1.3) * 12, 4170, t, { move: 'idle', turn: 0.3, ...DAY }); return { bloom: 0.45, shadow: '#e8e0d8', vignette: 0.6, cover: 0 }; };
  const offer = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(700, 780, ez(lt / D)); K.camp(t, { fx: 900, fz: 2000 }); const give = S.seg(lt, 0.3, 1.0);
    c3('suitman', 160, 300, 1300, t, { move: give < 1 ? 'interact' : 'idle', turn: -PI / 2, ...FIRE }); c3('teen', -120, 300, 1300, t, { move: 'interact', turn: PI / 2, ...FIRE, expr: give >= 1 ? 'surprised' : 'neutral' });
    const [lx, ly] = P(lerp(80, -40, give), 300 - 120, 1290); g.fillStyle = '#f0e8d8'; g.fillRect(lx - 20, ly - 14, 40, 28); S.glow(lx, ly, 80, 'rgba(255,240,200,A)', 0.5);
    crowd([['villagerF', -500, 1700, { move: 'idle', turn: PI / 2 }], ['child', -620, 1650, { move: 'idle', turn: PI / 2 }], ['boris', 520, 1750, { move: 'idle', turn: -PI / 2 - 0.3 }]], 300, t, FIRE); return { bloom: 0.6, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  shot('3.5', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.5o')], ['it', route], ['a', crossing], ['full', offer, -0.45]]));

  // ---------------------------------------------------------------- 3.6
  const farewell = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 300; cam.x = 200; sea(S, t, { top: '#4a5a74', mid: '#a8a8b0', bot: '#e8c8a8', water: '#2a4a5e' }); S.plane(299, -3000, 400, S.cam.z + 30, 1600, '#4a3a2a');
    ship(S, t, lerp(1200, 2200, ez(lt / D)), 2600); c3('teen', lerp(1200, 2200, ez(lt / D)) - 200, 80 + Math.sin(t * 1.3) * 12, 2580, t, { move: 'torch', turn: -0.6, ...DAY });
    c3('valeria', -200, 300, 1200, t, { move: 'torch', turn: PI / 2 + 0.4, ...DAY, expr: 'sad', wind: 1 }); return { bloom: 0.45, shadow: '#efe4d8', vignette: 0.6, cover: 0 }; };
  const deck = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 160; cam.z = lerp(700, 760, ez(lt / D)); sea(S, t, { top: '#04060c', mid: '#0c1424', bot: '#1c2a3a', water: '#0a1620' }); K.box(-1200, 1200, 260, 330, 900, 1800, '#2a2420');
    c3('teen', 0, 260, 1250, t, { move: 'idle', turn: PI - 0.4, ...NIGHTL, wind: 1 }); return { bloom: 0.4, shadow: '#c8d0dc', vignette: 0.8, cover: 0 }; };
  const shore = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = lerp(150, -200, ez(lt / D)); cam.z = lerp(600, 0, ez(lt / D)); sea(S, t, { top: '#2a3448', mid: '#6a6c7c', bot: '#a89890', water: '#223a4a' }); S.plane(299, -3000, 3000, S.cam.z + 30, 1700, '#5a4a3a');
    c3('valeria', 0, 300, 1300, t, { move: 'idle', turn: PI, ...DAY, wind: 1 }); return { bloom: 0.35, shadow: '#e0d8d0', vignette: 0.7, cover: 0 }; };
  shot('3.6', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.6o')], ['he', farewell], ['he', deck], ['not', shore, -0.6]]));

  // ---------------------------------------------------------------- 3.7
  const labWonder = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.x = lerp(-300, 300, ez(lt / D)); cam.y = 150; cam.z = 300; K.room(-1400, 1400, -700, 300, 2000, '#c8d0d8', '#8a9098', { pool: 'rgba(220,240,255,0.25)' });
    for (let i = 0; i < 5; i++) { const x = -1100 + i * 520; K.box(x - 150, x + 150, -100, 300, 1600, 1800, '#d8dce0', {}); const [cx, cy, ck] = P(x, 0, 1599); g.fillStyle = '#0a1a14'; g.fillRect(cx - 90 * ck, cy - 50 * ck, 180 * ck, 100 * ck); g.strokeStyle = '#60ffa0'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k <= 30; k++) { const xx = cx - 85 * ck + k * 5.6 * ck; g.lineTo(xx, cy + Math.sin(k * 0.7 + t * 6 + i) * 30 * ck); } g.stroke(); }
    c3('student', lerp(-500, 500, lt / D), 300, 1200, t, { move: 'walk', speed: 0.6, turn: PI / 2, ...LAB, expr: 'surprised' }); return { bloom: 0.45, shadow: '#e8ecf0', vignette: 0.55, cover: 0 }; };
  const crowdAlone = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 600; K.sky('#5a7090', '#a8b8c8', '#e0e4e8', { t }); K.ground(300, '#6a6e72'); for (let i = 0; i < 5; i++) K.box(-3000 + i * 1300, -2000 + i * 1300, -2400, 300, 4000, 4400, '#3a4250', { windows: [[0.2, 0.2, 200, 200, 1], [0.6, 0.5, 200, 200, 0]] });
    const L = [['student', 0, 1300, { move: 'idle', turn: 0, ...LAB, expr: 'sad' }]]; for (let i = 0; i < 10; i++) { const dir = i % 2 ? 1 : -1, x = ((S.hash(i) * 3000 + t * 500 * dir) % 3000 + 3000) % 3000 - 1500; L.push([['suitman', 'villagerF', 'delegate', 'reed'][i % 4], x, 1000 + (i % 5) * 120, { move: 'walk', speed: 1.3, turn: dir * PI / 2, seed: i, blur: 1.5 }]); }
    crowd(L, 300, t, DAY); return { bloom: 0.4, shadow: '#e8ecf0', vignette: 0.6, cover: 0 }; };
  shot('3.7', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.7o')], ['laboratories', labWonder], ['what', crowdAlone]]));

  // ---------------------------------------------------------------- 3.8
  const greet = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(800, 880, ez(lt / D)); K.sky('#6a9ad0', '#b8d0e8', '#f0f0e8', { t, sun: [S.W * 0.85, S.BAR + 60, 40] }); K.ground(300, '#5a8a40'); K.forest(30, -4000, 4000, 3000, 7000, 300, 3, { h: 700 });
    c3('reed', 140, 300, 1250, t, { move: lt < D * 0.5 ? 'talk' : 'interact', turn: -PI / 2 + 0.3, ...DAY, expr: 'warm' }); c3('student', -160, 300, 1250, t, { move: 'idle', turn: PI / 2 - 0.3, ...DAY, expr: 'stern' }); return { bloom: 0.35, shadow: '#f2ece0', vignette: 0.5, cover: 0 }; };
  const reedClose = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(990, 1020, ez(lt / D)); cam.x = 60; K.sky('#6a9ad0', '#b8d0e8', '#f0f0e8', { t }); K.ground(300, '#5a8a40');
    c3('reed', 60, 300, 1300, t, { move: 'talk', turn: -0.2, ...DAY, expr: 'warm' }); return { bloom: 0.35, shadow: '#f2ece0', vignette: 0.5, cover: 0 }; };
  const refuse = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 700; K.sky('#6a9ad0', '#b8d0e8', '#f0f0e8', { t }); K.ground(300, '#5a8a40'); const go = S.seg(lt, 0.2, D);
    c3('reed', 260, 300, 1250, t, { move: 'idle', turn: -PI / 2, ...DAY, expr: 'sad' }); c3('student', lerp(-100, -900, ez(go)), 300, 1250, t, { move: go > 0.05 ? 'walk' : 'idle', turn: -PI / 2, ...DAY, expr: 'stern' }); return { bloom: 0.35, shadow: '#f2ece0', vignette: 0.5, cover: 0 }; };
  const door = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 170; cam.z = lerp(600, 680, ez(lt / D)); K.room(-600, 600, -350, 300, 1400, '#3a4048', '#1e2024', { pool: 'rgba(200,220,255,0.15)' }); K.box(-300, 300, 160, 300, 1100, 1300, '#4a3a2a'); K.candle(200, 160, 1150, t);
    c3('student', 0, 300, 1150, t, { move: 'sit', turn: 0.2, ...NIGHTL, expr: 'stern' }); return { bloom: 0.45, shadow: '#d0d6e0', vignette: 0.8, cover: 0 }; };
  shot('3.8', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.8o')], ['friendly', greet], ['his', reedClose], ['victor', refuse], ['he', door]]));

  // ---------------------------------------------------------------- 3.9
  const equals = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(700, 800, ez(lt / D)); g.fillStyle = '#05060a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a0c10');
    const [ax, ay] = P(-260, 150, 1300), [bx, by] = P(260, 150, 1300); S.glow(ax, ay, 400, 'rgba(255,160,80,A)', 0.5); S.glow(bx, by, 400, 'rgba(120,180,255,A)', 0.5); if (Math.sin(t * 7) > 0) K.bolt(g, ax + 60, ay, bx - 60, by, Math.floor(t * 7), 3, '#ffffff', '#c8d8ff');
    c3('student', -260, 300, 1300, t, { move: 'idle', turn: PI / 2, key: ['#ffa060', 2, -1], rim: ['#ffc080', 3], amb: 0.25 }); c3('reed', 260, 300, 1300, t, { move: 'idle', turn: -PI / 2, key: ['#80b0ff', 2, 1], rim: ['#a0c8ff', 3], amb: 0.25 }); return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  const grudge = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(1000, 1040, ez(lt / D)); K.room(-1000, 1000, -500, 300, 2200, '#2a3038', '#14161a');
    crowd([['reed', 500, 1900, { move: 'talk', turn: -0.5, ...LAB, expr: 'warm' }], ['suitman', 760, 1950, { move: 'talk', turn: -PI / 2, seed: 3, ...LAB }], ['villagerF', 300, 2000, { move: 'idle', turn: PI / 2, seed: 2, ...LAB }]], 300, t, { blur: 3 });
    c3('student', -80, 300, 1300, t, { move: 'idle', turn: 0.4, key: ['#7dffb0', 1.8, -1], rim: ['#9affc8', 2], amb: 0.25, expr: 'angry' }); return { bloom: 0.55, shadow: '#c8d8d0', vignette: 0.85, cover: 0 }; };
  shot('3.9', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('3.9o')], ['reed', equals], ['forgive', grudge, -1.3]]));
})();
