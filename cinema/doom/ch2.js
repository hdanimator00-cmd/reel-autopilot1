// Chapter 2 "A child of Latveria". Floor y = 300 (cm), eye height ~ y 150. Actors are 3D (K.c3 / K.crowd3); sets are painted.
(() => {
  const { shot } = FILM, wt = K.wt, PI = Math.PI;
  const NIGHT = (S, t) => K.sky('#05070c', '#0d1220', '#1a1a26', { stars: 160, t });
  const WARM = ['#ffb070', 2.2, -1], WARMRIM = ['#ffcf9a', 2.4];

  // 2.1 aerial: the mountain kingdom, castle on its hill, the walled town, wagons and tents at the edge
  shot('2.1o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = lerp(-1900, -1600, ez(u)); cam.z = lerp(-3000, -1200, ez(u)); cam.tilt = -0.14; cam.x = lerp(-600, 300, ez(u));
    K.sky('#2a3448', '#7a6a6a', '#c89070', { sun: [S.W * 0.78, S.CY - 160, 40], t, clouds: 0.7 });
    K.ridge(26000, 300, 6000, 2, '#3a4458', { sharp: 1, snow: 'rgba(230,235,245,0.7)', blur: 3 }); K.ridge(16000, 300, 3200, 7, '#2a3242', { sharp: 1, snow: 'rgba(220,226,238,0.55)' });
    K.ground(300, '#34442a');
    const clear = [[-3700, -200, 2600, 7900], [-5900, -2100, 4100, 5600], [200, 3200, 7500, 10000]];
    K.forest(300, -9000, 9000, 3000, 14000, 300, 3, { h: 900, col: '#1a3a22', clear, queue: 1 });
    K.put(9000, () => { K.hill(1650, 300, 8300, 1900, 760, '#3e5230'); K.castle(1600, -400, 9000, 2.2, '#7a7880'); });
    for (let i = 0; i < 12; i++) { const r = S.hash(i * 3.7), x = -3400 + (i % 4) * 800 + r * 120, z = 5800 + Math.floor(i / 4) * 560 + S.hash(i) * 140;
      K.put(z, () => K.cottage(x, 300, z, { w: 330 + r * 150, h: 230 + S.hash(i + 5) * 80, d: 300, lit: i % 3 !== 1, roof: ['#7a3424', '#4e3a2c', '#8a5030'][i % 3], t: i % 4 === 0 ? t : null })); }
    for (let i = 0; i < 9; i++) { const x = -5300 + i * 330, z = 4500 + (i % 3) * 260; K.put(z, () => (i % 2 ? K.tent(x, 300, z, ['#8a5a32', '#6a3a4a', '#4a5a6a'][i % 3], 180) : K.wagon(x, 300, z, ['#6a3a1c', '#2e4a5a', '#7a2a22'][i % 3]))); }
    K.put(4900, () => K.campfire(-3900, 300, 4900, t, 0.8));
    K.flush();
    K.fadeIn(t, 0, 1.2); return { bloom: 0.4, shadow: '#e0d6cc', vignette: 0.6 }; });

  // 2.2 the lamp-lit wagon: Werner grinds herbs at the table; Cynthia by the charms with the baby
  function wagonInside(S, t, lampA = 1) { K.room(-320, 320, -60, 300, 760, '#24160c', '#160d06', { tex: S.STONE, texA: 0.2 });
    for (let i = 0; i < 9; i++) { const x = -360 + i * 90, [sx, sy, k] = S.P(x, -110, 880); S.g.strokeStyle = 'rgba(30,20,12,0.9)'; S.g.lineWidth = 2 * k; S.g.beginPath(); S.g.moveTo(sx, sy); S.g.lineTo(sx + Math.sin(t + i) * 3 * k, sy + (60 + (i % 3) * 30) * k); S.g.stroke();
      S.g.fillStyle = ['#7a6040', '#4a6a40', '#8a3a2a'][i % 3]; S.g.beginPath(); S.g.arc(sx + Math.sin(t + i) * 3 * k, sy + (66 + (i % 3) * 30) * k, 9 * k, 0, PI * 2); S.g.fill(); }
    const [lx, ly, lk] = S.P(-60, -40, 600); S.g.fillStyle = '#2a1a0c'; S.g.fillRect(lx - 14 * lk, ly - 30 * lk, 28 * lk, 36 * lk); S.flame(lx, ly - 30 * lk, 16 * lk * lampA, t, 2); S.glow(lx, ly, 1100 * lk, 'rgba(255,160,80,A)', 0.3 * lampA); }
  shot('2.2o', (S, t, u, s) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(170, 260, ez(u)); cam.x = lerp(40, -30, ez(u)); wagonInside(S, t);
    K.box(-300, -60, 210, 300, 560, 700, '#4a3020', { light: { x: -0.6, y: -0.9 } }); const [bx, by, bk] = S.P(-180, 210, 580); S.g.fillStyle = '#6a6458'; S.g.beginPath(); S.g.ellipse(bx, by, 40 * bk, 16 * bk, 0, 0, PI * 2); S.g.fill();
    K.c3('werner', -150, 300, 720, t, { move: 'interact', speed: 0.6, turn: 0.15, key: WARM, rim: WARMRIM, amb: 0.3 });
    K.c3('cynthia', 140, 300, 690, t, { move: 'idle', turn: -0.5, seed: 2, key: ['#ffb070', 1.8, 1], rim: ['#8affb8', 2.6], amb: 0.25 });
    const [cx, cy, ck] = S.P(122, 180, 660); S.g.fillStyle = '#d8cfbe'; S.g.beginPath(); S.g.ellipse(cx, cy, 22 * ck, 13 * ck, -0.4, 0, PI * 2); S.g.fill();      // the baby in her arms
    K.fadeIn(t, s.start, 0.5); return { bloom: 0.5, shadow: '#e6d2bf' }; });

  // 2.3 two portraits: the father in warm lamplight, the mother in green candlelight, the baby between them
  shot('2.3o', (S, t, u) => { const { cam, lerp, ez, g } = S; g.fillStyle = '#0b0806'; g.fillRect(0, 0, S.W, S.H); cam.y = 150; cam.z = lerp(0, 10, ez(u));
    const frame = (x0, col) => { g.save(); g.strokeStyle = '#7a5a2a'; g.lineWidth = 26; g.shadowColor = 'rgba(0,0,0,0.8)'; g.shadowBlur = 30; g.strokeRect(x0, 220, 560, 640); g.strokeStyle = '#c89a4a'; g.lineWidth = 4; g.strokeRect(x0 + 14, 234, 532, 612); g.restore();
      const gr = g.createRadialGradient(x0 + 280, 480, 40, x0 + 280, 520, 420); gr.addColorStop(0, col); gr.addColorStop(1, '#070504'); g.fillStyle = gr; g.fillRect(x0 + 16, 236, 528, 608); };
    frame(140, '#4a2c16'); frame(S.W - 700, '#0e3a24');
    g.save(); g.beginPath(); g.rect(156, 236, 528, 608); g.clip(); K.c3('werner', -78, 300, 170, t, { move: 'idle', turn: 0.35, key: ['#ffb070', 2.6, -1], rim: ['#ffcf9a', 1.5], amb: 0.3 }); g.restore();
    g.save(); g.beginPath(); g.rect(S.W - 684, 236, 528, 608); g.clip(); K.c3('cynthia', 78, 300, 170, t, { move: 'idle', turn: -0.35, seed: 3, key: ['#8affb8', 2.6, 1], rim: ['#8affb8', 2.2], amb: 0.2 }); g.restore();
    S.glow(S.W / 2, S.CY + 40, 220, 'rgba(255,220,170,A)', 0.35); g.fillStyle = '#d8cfbe'; g.beginPath(); g.ellipse(S.W / 2, S.CY + 60, 60, 34, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a6a52'; g.beginPath(); g.arc(S.W / 2 - 36, S.CY + 48, 16, 0, PI * 2); g.fill();
    return { bloom: 0.45, shadow: '#e2d4c4' }; });

  // 2.4 night forest: the circle of candles, the bargain, the red shadow with burning eyes rising in the smoke
  shot('2.4o', (S, t, u, s) => { const { cam, lerp, ez } = S, rise = S.seg(t, wt(s, 'bargain') - 1, wt(s, 'mephisto')); cam.y = lerp(150, 90, ez(u)); cam.z = lerp(300, 650, ez(u)); cam.tilt = lerp(0.04, 0.16, ez(u));
    NIGHT(S, t); K.ground(300, '#0a0c0a'); K.forest(120, -4000, 4000, 1400, 6000, 300, 11, { h: 800, col: '#050806' });
    K.demon(0, 300, 2400, t, 1.1 * (0.4 + 0.6 * rise), rise);
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; K.candle(Math.cos(a) * 260, 300, 1300 + Math.sin(a) * 160, t, 1.4, i); }
    K.c3('cynthia', 0, 300, 1300, t, { move: 'spell', turn: PI, key: ['#ff5030', 2.5 * rise + 0.6, 1], rim: ['#ff3a20', 3 + 3 * rise], amb: 0.12 });
    K.smoke(0, 200, 1800, t, 220, 'rgba(90,20,20,A)', 0.35 * rise); return { bloom: 0.6, shadow: '#e8c8c0', vignette: 0.8 }; });

  // 2.5 red light bursts over a village; then stillness: one candle going out, a small child at a wagon door
  shot('2.5o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, t2 = wt(s, 'worse') - 0.3;
    if (t < t2) { const k = (t - s.start) / (t2 - s.start); cam.y = -200; cam.z = lerp(-800, -500, k); NIGHT(S, t); K.ground(300, '#0c0a0a');
      for (let i = 0; i < 9; i++) { const x = -2400 + i * 600, z = 2400 + (i % 2) * 500; K.box(x, x + 360, 20, 300, z, z + 300, '#3a3030', { windows: [[0.4, 0.4, 60, 50, 1]] }); K.roof(x - 20, x + 380, 20, z - 10, z + 310, 160, '#2a2020'); }
      const b = Math.max(0, Math.sin(k * PI)); S.rays(S.W / 2, S.CY - 300, S.W / 2, S.H, 3000, 'rgba(255,40,20,A)', 0.4 * b, t, 14); S.glow(S.W / 2, S.CY - 200, 1400, 'rgba(255,40,20,A)', 0.55 * b);
      K.embers(t, 160, { x0: -2000, x1: 2000, y0: -1200, y1: 300, z0: 600, z1: 3000 }, { col: 'rgba(255,80,40,A)' }); K.flash(t, s.start + 0.3, '255,60,40', 0.8); return { bloom: 0.7, shadow: '#f0c8c0' }; }
    cam.y = 190; cam.z = 150; g.fillStyle = '#050403'; g.fillRect(0, 0, S.W, S.H); K.room(-500, 500, -150, 300, 1400, '#1a120c', '#0c0806');
    const out = 1 - S.seg(t, t2 + 3.5, t2 + 4.5); K.candle(-160, 120, 420, t, 1.2 * Math.max(0.05, out), 2); if (out < 1) K.smoke(-160, 40, 420, t, 30, 'rgba(160,160,160,A)', 0.4 * (1 - out));
    S.glow(S.W / 2 - 200, S.CY, 600, 'rgba(255,150,70,A)', 0.25 * out);
    K.box(80, 480, -150, 300, 760, 800, '#2a1c12'); K.c3('boy', 250, 300, 720, t, { move: 'idle', key: ['#ffb070', 1.2 * out + 0.2, -1], rim: ['#9ab0ff', 1.5], amb: 0.15 });
    return { bloom: 0.5, shadow: '#d8ccc0', vignette: 0.8 }; });

  // 2.6 soldiers on horseback ride into the camp; the healer stands in front of his son; the officer points to the castle
  shot('2.6o', (S, t, u) => { const { cam, lerp, ez } = S, ride = ez(Math.min(1, u * 1.6)); cam.y = 140; cam.z = lerp(700, 950, ez(u)); cam.x = lerp(-150, 100, ez(u));
    K.sky('#4a4a58', '#8a7a78', '#b0988a'); K.castle(5200, -200, 16000, 2.6, '#3a3c44', 0); K.ridge(20000, 300, 2600, 5, '#3c4452', { snow: 'rgba(220,225,235,0.6)' }); K.ground(300, '#3a3226');
    K.wagon(-1500, 300, 2600, '#4a2c18'); K.tent(-700, 300, 3200, '#6a4a32'); K.wagon(1600, 300, 3000, '#3a2414'); K.campfire(-300, 300, 2400, t, 0.6);
    const hz = lerp(4200, 2100, ride), mv = ride < 0.98 ? 'walk' : 'idle';
    [[-250, 0], [300, 0.4], [-700, 0.8]].forEach(([dx, sd], i) => { const z = hz + i * 380; K.c3('horse', 700 + dx, 300, z, t, { id: 'horse' + i, move: mv, turn: PI + 0.25, seed: sd, key: ['#ffd0a0', 1.8, -1], rim: ['#ffe0c0', 2], amb: 0.45 });
      K.c3(i ? 'soldier' : 'officer', 700 + dx, 300 - 95, z + 10, t, { id: 'rider' + i, move: i || ride < 0.98 ? 'sit' : 'sitpistol', turn: PI + 0.25 - (i || ride < 0.98 ? 0 : 1.2), key: ['#ffd0a0', 1.8, -1], rim: ['#ffe0c0', 2], amb: 0.45 }); });
    K.c3('werner', -60, 300, 1650, t, { move: 'idle', turn: 0.9, key: ['#ffd0a0', 1.8, -1], rim: ['#ffe0c0', 2], amb: 0.45 }); K.c3('boy', -220, 300, 1760, t, { move: 'idle', turn: 0.7, key: ['#ffd0a0', 1.6, -1], rim: ['#ffe0c0', 2], amb: 0.45 });
    return { bloom: 0.35, shadow: '#e6dccf', vignette: 0.65 }; });

  // 2.7 a cold castle bedroom, a still figure in the bed; then the father carrying his son up a mountain path as snow begins
  shot('2.7o', (S, t, u, s) => { const { cam, lerp, ez } = S, t2 = wt(s, 'he', 1) && s.words[Math.floor(s.words.length * 0.45)].start;
    if (t < t2) { cam.y = 60; cam.z = lerp(250, 400, ez((t - s.start) / (t2 - s.start))); K.room(-700, 700, -500, 300, 1500, '#2a2e36', '#1a1c20', { tex: S.STONE, texA: 0.3 });
      S.g.fillStyle = 'rgba(150,170,210,0.18)'; S.g.fillRect(S.W * 0.62, S.BAR + 60, 160, 300); K.box(-450, 350, 170, 300, 900, 1250, '#3a3a40'); K.box(-450, -380, -80, 300, 1250, 1290, '#2a2a30');
      K.c3('cynthia', -60, 170, 1060, t, { id: 'baronwife', move: 'death', turn: PI / 2, key: ['#9ab0d8', 1.4, 1], rim: ['#c8d8ff', 1.5], amb: 0.2, noShadow: 1 }); return { bloom: 0.3, shadow: '#c8d0dc', vignette: 0.75 }; }
    const k = ez((t - t2) / (s.start + 15 - t2)); cam.y = 120; cam.z = lerp(600, 850, k); cam.x = lerp(-300, 200, k); K.sky('#3a4250', '#6a7280', '#9aa2ae'); K.ridge(14000, 300, 4200, 3, '#4a5260', { sharp: 1, snow: 'rgba(230,236,244,0.8)' });
    K.ground(300, '#bfc5ce'); K.forest(90, -5000, 5000, 1800, 9000, 300, 7, { h: 700, col: '#2a3238', snow: 'rgba(230,236,244,0.7)' });
    const wx = lerp(-500, 500, k); K.c3('werner', wx, 300, 1500, t, { move: 'walk', turn: PI / 2 - 0.3, speed: 0.8, key: ['#c8d4e6', 1.6, -1], rim: ['#ffffff', 1.5], amb: 0.5 });
    K.c3('boy', wx - 22, 300 - 115, 1530, t, { id: 'boycarried', move: 'sit', turn: PI / 2 - 0.3, key: ['#c8d4e6', 1.6, -1], rim: ['#ffffff', 1.5], amb: 0.5, noShadow: 1 });
    K.snow(t, 260 * S.seg(t, t2, t2 + 4), 6000, 0.8); return { bloom: 0.35, shadow: '#d4dae2', vignette: 0.6 }; });

  // 2.8 blizzard: the father kneels and wraps his cloak around the boy; torches approach in the distance
  shot('2.8o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 180; cam.z = lerp(520, 680, ez(u)); cam.x = Math.sin(t * 0.4) * 30;
    K.sky('#2a2f38', '#4a5260', '#6a727e'); K.ground(300, '#9aa2ae'); K.forest(60, -4000, 4000, 2500, 8000, 300, 13, { h: 700, col: '#3a4450', snow: 'rgba(220,228,238,0.8)' });
    for (let i = 0; i < 5; i++) { const [tx, ty, tk] = S.P(-1400 + i * 260 + Math.sin(t * 0.5 + i) * 30, 120, 5200 - u * 900); S.flame(tx, ty, 26 * tk * 6, t, i); }
    K.c3('werner', 0, 300, 1000, t + 3, { move: 'kneel', turn: 0.35, key: ['#c8d4e6', 1.4, -1], rim: ['#ffffff', 1.8], amb: 0.45, fog: ['#6a727e', 1200, 6000] });
    K.c3('boy', 60, 300, 940, t, { move: 'crouch', turn: -0.3, key: ['#c8d4e6', 1.4, -1], rim: ['#ffffff', 1.8], amb: 0.45 });
    K.snow(t, 700, 4000, 2.8, { size: 3.6 }); S.fog(200, 1600, t * 3, 'rgba(200,210,225,0.7)', 0.35, 3); return { bloom: 0.35, shadow: '#d0d6de', vignette: 0.7 }; });

  // 2.9 the campfire: Boris puts a blanket around the boy; the boy stares into the flames
  shot('2.9o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 190; cam.z = lerp(560, 700, ez(u)); cam.x = lerp(-120, 60, ez(u)); NIGHT(S, t); K.ground(300, '#120e0a');
    K.wagon(-1300, 300, 2600, '#2a1a10'); K.tent(1100, 300, 2900, '#3a2a1c'); K.campfire(0, 300, 1100, t, 1.1);
    K.c3('boris', -170, 300, 1180, t, { move: 'kneel', turn: 0.9, key: ['#ff9a50', 2.6, 1], rim: ['#7a8ab0', 1.2], amb: 0.12 });
    K.c3('boy', 140, 300, 1220, t, { move: 'sit', turn: -0.8, key: ['#ff9a50', 2.6, -1], rim: ['#7a8ab0', 1.2], amb: 0.12 });
    return { bloom: 0.55, shadow: '#eadac8', vignette: 0.8 }; });

  // 2.10 the boy alone in the wagon opens his mother's chest; green light spills across his face
  shot('2.10o', (S, t, u, s) => { const { cam, lerp, ez } = S, open = S.seg(t, wt(s, 'opened') - 0.6, wt(s, 'opened') + 0.4); cam.y = 170; cam.z = lerp(380, 520, ez(u)); wagonInside(S, t, 0.5);
    K.box(-170, 170, 200, 300, 700, 860, '#3a2412'); const [lx, ly, lk] = S.P(0, 200, 700); S.g.save(); S.g.fillStyle = '#2a180c'; S.g.translate(lx, ly); S.g.transform(1, 0, 0, 1 - open * 1.6, 0, 0); S.g.fillRect(-170 * lk, -30 * lk, 340 * lk, 30 * lk); S.g.restore();
    if (open > 0) { S.glow(lx, ly - 20 * lk, 900 * lk, 'rgba(90,255,160,A)', 0.55 * open); S.rays(lx, ly, lx, ly - 900 * lk, 700 * lk, 'rgba(120,255,180,A)', 0.25 * open, t, 7); K.embers(t, 60 * open, { x0: -200, x1: 200, y0: -300, y1: 200, z0: 650, z1: 900 }, { col: 'rgba(150,255,200,A)' }); }
    K.c3('boy', 0, 300, 980, t, { move: open > 0.2 ? 'crouch' : 'idle', turn: PI, key: ['#7dffb0', 0.4 + 2.4 * open, 1], rim: ['#ffb070', 1.2], amb: 0.15 });
    return { bloom: 0.6, shadow: '#cfe0d6', vignette: 0.8 }; });
})();

// ================================================================ chapter 2, animated: every scene cut into action beats on the narration
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2;
  const FIRE = { key: ['#ffb070', 1.8, -1], rim: ['#ffc890', 2.2], amb: 0.3 }, NIGHTL = { key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 }, DAY = { key: ['#fff0d8', 1.6, -1], rim: ['#fff4e0', 2], amb: 0.6 };
  const c3 = K.c3, crowd = K.crowd3;
  const village = (S, t, o = {}) => { const night = o.night; K.sky(night ? '#06080e' : '#5a6a84', night ? '#141a2a' : '#a8a0a0', night ? '#2a2a36' : '#d8b890', { t, clouds: 0.6, stars: night ? 120 : 0 });
    K.ridge(12000, 300, 2000, 4, night ? '#141824' : '#5a6478', { sharp: 1, snow: 'rgba(230,235,245,0.5)' }); K.ground(300, night ? '#1c1e1c' : '#4a5434');
    const rq = S.plane(301, -420, 420, S.cam.z + 30, 9000, night ? '#2a2826' : '#7a6a54'); if (rq) K.tile(S.g, rq, 0.4);
    for (let i = 6; i >= 0; i--) [-1, 1].forEach((sd) => { const z = 900 + i * 800; K.cottage(sd < 0 ? -1180 : 520, 300, z, { w: 640, d: 700, h: 320 + (i % 3) * 60, wall: ['#c8b898', '#b8a080', '#a8a898'][(i + (sd > 0)) % 3], roof: ['#6a3424', '#4e3a2c'][i % 2], lit: night ? 1 : 0, t: i % 3 === 0 ? t : null }); }); };
  const forestNight = (S, t, o = {}) => { K.sky('#04060c', '#0c1424', '#1c2438', { stars: 100, t, clouds: 0.5 }); K.ground(300, o.snow ? '#c8d0dc' : '#14180f');
    K.forest(160, -5000, 5000, 1300, 8000, 300, o.seed || 3, { h: 900, col: '#0e1a12', haze: '#1a2438', snow: o.snow ? 'rgba(220,228,240,0.7)' : null }); };

  // ---------------------------------------------------------------- 2.1
  const mapBeat = (S, t, lt, D) => { const { g } = S, k = S.ez(Math.min(1, lt / D)), z = 1 + k * 2.2; g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, S.W, S.H);
    g.save(); g.translate(S.W * 0.55, S.CY); g.scale(z, z); g.translate(-S.W * 0.55, -S.CY);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#c8b088' : '#bca47a'; g.beginPath(); const cx = 300 + S.hash(i) * 1400, cy = 200 + S.hash(i + 4) * 700; for (let a = 0; a <= 24; a++) { const an = a / 24 * TAU, r = 140 + S.fbm(i + a * 0.4, i) * 220; g.lineTo(cx + Math.cos(an) * r * 1.4, cy + Math.sin(an) * r); } g.fill(); }
    g.strokeStyle = 'rgba(90,60,30,0.5)'; g.lineWidth = 1.5; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, i * 80); g.lineTo(S.W, i * 80 + 30); g.stroke(); }
    const px = S.W * 0.55, py = S.CY, a = S.seg(lt, 0.4, 1.6); g.strokeStyle = '#8a1a1a'; g.lineWidth = 3 / z * 1.6; g.beginPath(); g.arc(px, py, 34, -PI / 2, -PI / 2 + TAU * a); g.stroke(); g.fillStyle = '#5a1a10'; g.beginPath(); g.arc(px, py, 4, 0, TAU); g.fill();
    g.globalAlpha = S.seg(lt, 1.0, 1.6); g.font = '600 22px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#3a2010'; g.textAlign = 'center'; g.fillText('LATVERIA', px, py - 46); g.restore();
    const v = g.createRadialGradient(S.W / 2, S.CY, S.H * 0.3, S.W / 2, S.CY, S.H); v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(60,30,10,0.6)'); g.fillStyle = v; g.fillRect(0, 0, S.W, S.H);
    return { bloom: 0.2, shadow: '#f0e4d0', vignette: 0.5, cover: 0 }; };
  const raid = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(-200, 300, ez(lt / D)); cam.x = lerp(-200, 150, ez(lt / D)); village(S, t);
    const L = []; [0, 1, 2].forEach((i) => { const z = 3600 - lt * 700 - i * 300; L.push(['horse', -120 + i * 200, z, { move: 'run', turn: 0.05, seed: i }]); L.push([i ? 'soldier' : 'officer', -120 + i * 200, z + 10, { move: 'sit', turn: 0.05, y: 300 - 95 }]); });
    [['villager', -300, 1500], ['villagerF', 250, 1300], ['child', 360, 1700], ['oldwoman', -380, 2000]].forEach(([n, x, z], i) => { const run = S.seg(lt, 0.2 + i * 0.15, 1.6 + i * 0.15); L.push([n, x + Math.sign(x) * run * 500, z, { move: run > 0 && run < 1 ? 'run' : 'crouch', turn: Math.sign(x) * PI / 2, seed: i }]); });
    crowd(L, 300, t, DAY); return { bloom: 0.35, shadow: '#efe0cc', vignette: 0.6, cover: 0 }; };
  const caravan = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 120; cam.x = 300; cam.z = lerp(0, 250, ez(lt / D)); cam.tilt = 0.02;
    K.sky('#3a4664', '#a08080', '#e0a070', { sun: [S.W * 0.2, S.CY - 30, 50], t, clouds: 0.7 }); K.ridge(12000, 300, 1800, 5, '#3a4250', { sharp: 1 }); K.ground(300, '#5a5a3a');
    S.plane(301, -300, 300, cam.z + 30, 9000, '#7a6a50'); K.box(900, 2600, -300, 300, 2600, 2700, '#6a645c', {}); K.box(1500, 2000, -200, 300, 2580, 2600, '#3a2a1c', { tex: 0 });   // the town wall and its shut gate
    const L = []; for (let i = 0; i < 3; i++) { const z = 3200 + i * 900 - lt * 260; L.push(['horse', 0, z, { move: 'walk', turn: 0.05, seed: i }]); L.push(['villager', -160, z + 120, { move: 'walk', turn: 0.05, seed: i + 3 }]); }
    L.push(['soldier', 1300, 2500, { move: 'push', turn: -PI / 2 + 0.3 }]); L.push(['soldier', 1100, 2450, { move: 'pistol', turn: -PI / 2 + 0.4 }]);
    [...L].sort((a, b) => b[2] - a[2]).forEach((it, j) => { if (it[0] === 'horse') K.wagon(it[1], 300, it[2] + 260, ['#6a3a1c', '#2e4a5a', '#7a2a22'][j % 3]); });
    crowd(L, 300, t, { key: ['#ffc890', 1.8, -1], rim: ['#ffd0a0', 2.4], amb: 0.5 }); return { bloom: 0.45, shadow: '#f0d8c0', vignette: 0.6, cover: 0 }; };
  shot('2.1', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('2.1o')], ['on', mapBeat], ['for', raid], ['hardest', caravan]]));

  // ---------------------------------------------------------------- 2.2
  const campDance = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 120; cam.z = lerp(300, 700, ez(lt / D)); cam.x = Math.sin(t * 0.4) * 120; K.camp(t);
    const L = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * 0.6; L.push([['villager', 'villagerF', 'child', 'villagerF'][i % 4], Math.cos(a) * 420, 1900 + Math.sin(a) * 300, { move: i % 2 ? 'spell' : 'walk', turn: a + PI / 2, seed: i }]); }
    L.push(['villager', 520, 1500, { move: 'sit', turn: -0.6 }]); crowd(L, 300, t, FIRE); return { bloom: 0.6, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  const healer = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(480, 560, ez(lt / D)); cam.x = 0;
    K.room(-700, 700, -300, 300, 1400, '#3a2416', '#1a1008', { tex: S.STONE, texA: 0.25 }); K.candle(-420, 160, 1100, t); K.box(-260, 260, 160, 300, 900, 1100, '#4a3020');
    c3('villager', 0, 160, 1000, t, { move: 'death', turn: PI / 2, shadow: false, ...FIRE }); c3('werner', 280, 300, 880, t, { move: 'interact', turn: -PI / 2, ...FIRE, expr: 'warm' });
    const [sx, sy] = P(-180, 120, 1000); for (let i = 0; i < 5; i++) { const ph = (lt * 0.5 + i * 0.2) % 1; S.glow(sx + Math.sin(i + t) * 20, sy - ph * 200, 50 + ph * 60, 'rgba(255,230,200,A)', 0.15 * (1 - ph)); }
    return { bloom: 0.5, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  const sorceress = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(500, 700, ez(lt / D)); forestNight(S, t, { seed: 6 });
    const [hx, hy] = P(0, 300 - 150, 1300); S.glow(hx, hy, 600, 'rgba(90,255,160,A)', 0.4 + 0.15 * Math.sin(t * 5));
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * 1.2, r = 260 + Math.sin(t * 2 + i) * 40, [lx, ly, lk] = P(Math.cos(a) * r, 300 - 120 - Math.sin(t * 1.5 + i) * 120 - lt * 30, 1300 + Math.sin(a) * r); g.save(); g.translate(lx, ly); g.rotate(t * 3 + i); g.fillStyle = i % 3 ? '#6a8a3a' : '#8a6a2a'; g.beginPath(); g.ellipse(0, 0, 14 * lk, 6 * lk, 0, 0, TAU); g.fill(); g.restore(); }
    K.embers(t, 120, { x0: -500, x1: 500, y0: -400, y1: 300, z0: 1000, z1: 1600 }, { col: 'rgba(120,255,170,A)' });
    c3('cynthia', 0, 300 - S.ez(S.seg(lt, 0.3, 1.8)) * 60, 1300, t, { move: 'spell', turn: 0.15, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3.5], amb: 0.25, eyes: 0.8, eyeCol: '#7dffb0', shadow: false });
    return { bloom: 0.7, shadow: '#c4d6cf', vignette: 0.75, cover: 0 }; };
  shot('2.2', (S, t, u, s) => K.beats(S, t, s, [[null, campDance], ['his', K.old('2.2o')], ['known', healer], ['his', sorceress, -0.2]]));

  // ---------------------------------------------------------------- 2.3
  const patience = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 160; cam.z = lerp(380, 460, ez(lt / D)); cam.x = 40; K.sky('#6a8ab0', '#c8d0d8', '#f0e0c0', { sun: [S.W * 0.85, S.BAR + 80, 50], t, clouds: 0.6 }); K.ground(300, '#5a6a3a');
    K.forest(40, -4000, 4000, 3000, 8000, 300, 2, { h: 700 }); K.wagon(-700, 300, 1800, '#6a3a1c');
    c3('child', 120, 300, 1000, t, { move: 'sit', turn: -0.9, ...DAY }); c3('werner', -120, 300, 980, t, { move: 'interact', turn: PI / 2 - 0.2, ...DAY, expr: 'warm' });
    return { bloom: 0.35, shadow: '#f2e8d8', vignette: 0.5, cover: 0 }; };
  const strength = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, hit = 0.5, fly = S.seg(lt, hit, hit + 1); cam.y = 150; cam.z = 650; cam.x = lerp(-100, 100, ez(lt / D)); K.shake(lt, [hit], 20); forestNight(S, t, { seed: 9 });
    c3('cynthia', -420, 300, 1300, t, { move: 'push', turn: PI / 2, key: ['#7dffb0', 2, -1], rim: ['#9affc8', 3], amb: 0.3, eyes: 0.8, eyeCol: '#7dffb0' });
    const [hx, hy] = P(-280, 150, 1300), [sx, sy] = P(260 + fly * 700, 120 - Math.sin(fly * PI) * 260, 1400);
    if (lt > hit - 0.1) K.bolt(g, hx, hy, sx, sy, Math.floor(t * 10), 4, '#e8fff0', '#60ffa0');
    c3('soldier', 260 + fly * 700, 300 - Math.sin(fly * PI) * 260, 1400, t, { move: fly > 0.8 ? 'death' : fly > 0 ? 'hit' : 'pistol', turn: -PI / 2, key: ['#7dffb0', 1.6, -1], rim: ['#9affc8', 2], amb: 0.3, shadow: fly === 0 });
    K.pop(lt, hit, '160,255,200', 0.25); return { bloom: 0.65, shadow: '#c8d8d0', vignette: 0.75, cover: 0 }; };
  const both = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 170; cam.z = lerp(1600, 1720, ez(lt / D)); g.fillStyle = '#06070a'; g.fillRect(0, 0, S.W, S.H);
    const [bx, by] = P(0, 300 - 80, 2050); [[255, 200, 120, -1], [120, 255, 170, 1]].forEach(([r, gg, b, sd], i) => { const a = t * 1.5 + i * PI; S.glow(bx + Math.cos(a) * 220, by + Math.sin(a) * 90 - 40, 260, `rgba(${r},${gg},${b},A)`, 0.55); });
    c3('boy', 0, 300, 2050, t, { move: 'idle', turn: 0.1, key: ['#ffd8a0', 2, -1], rim: ['#7dffb0', 4], amb: 0.25 });
    return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  const mindFire = (S, t, lt, D) => { const { cam, g, P } = S; cam.y = 190; cam.z = 1640; g.fillStyle = '#05060a'; g.fillRect(0, 0, S.W, S.H); const fire = S.seg(lt, D * 0.45, D * 0.6);
    c3('boy', 0, 300, 2050, t, { move: fire > 0 ? 'torch' : 'interact', turn: 0.2, key: fire > 0 ? ['#7dffb0', 2, 1] : ['#ffd8a0', 2, -1], rim: ['#ffffff', 2], amb: 0.25 });
    const [px, py] = P(fire > 0 ? 30 : -60, fire > 0 ? 300 - 190 : 300 - 110, 2030); if (fire > 0) { S.flame(px, py, 60 * fire, t, 3); S.glow(px, py, 300, 'rgba(90,255,160,A)', 0.6 * fire); }
    else { g.fillStyle = '#e8dcc0'; g.fillRect(px - 50, py - 10, 100, 30); S.glow(px, py, 200, 'rgba(255,220,160,A)', 0.4); }
    return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  shot('2.3', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('2.3o')], ['werner', patience], ['cynthia', strength], ['their', both], ['the', mindFire]]));

  // ---------------------------------------------------------------- 2.4
  const suffer = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(0, 300, ez(lt / D)); K.camp(t, { fx: 600, fz: 2200 }); K.smoke(600, 100, 2200, t, 160, 'rgba(60,50,50,A)', 0.4);
    const L = [['soldier', -200 + lt * 120, 1500, { move: 'walk', turn: PI / 2 }], ['villager', -80 + lt * 120, 1520, { move: 'hit', turn: -PI / 2 }], ['soldier', 300, 1700, { move: 'push', turn: -PI / 2 }], ['villagerF', 120, 1720, { move: 'crouch', turn: PI / 2 }], ['oldwoman', 520, 1800, { move: 'kneel', turn: -PI / 2 }]];
    crowd(L, 300, t, FIRE); c3('cynthia', -900, 300, 900, t, { move: 'idle', turn: PI / 2 + 0.3, ...FIRE, expr: 'angry' }); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  const resolve = (S, t, lt, D) => { const { cam, lerp, ez, P } = S; cam.y = 175; cam.z = lerp(1520, 1580, ez(lt / D)); forestNight(S, t, { seed: 2 });
    c3('cynthia', 0, 300, 1950, t, { move: lt > D * 0.4 ? 'torch' : 'idle', turn: 0.1, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3], amb: 0.3, eyes: S.seg(lt, D * 0.4, D * 0.8) * 0.8, eyeCol: '#7dffb0', expr: 'stern' });
    const [hx, hy] = P(20, 300 - 200, 1940); S.glow(hx, hy, 260, 'rgba(90,255,160,A)', S.seg(lt, D * 0.4, D)); return { bloom: 0.7, shadow: '#c4d6cf', vignette: 0.8, cover: 0 }; };
  const deal = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 60; cam.z = lerp(200, 400, ez(lt / D)); g.fillStyle = '#0a0204'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#1a0606');
    const [dx, dy] = P(0, -300, 2400); S.glow(dx, dy, 1200, 'rgba(255,40,30,A)', 0.5); c3('demon', 0, 300, 2400, t, { move: 'idle', shadow: false, key: ['#ff4030', 2, 1], rim: ['#ff6040', 3], amb: 0.5 });
    c3('cynthia', -380, 300, 1500, t, { move: 'push', turn: PI / 2 - 0.3, key: ['#ff5040', 1.8, 1], rim: ['#ff8060', 2.4], amb: 0.3 });
    const [sx, sy] = P(-160, 140, 1700), [ex, ey] = P(0, -100, 2300), a = S.seg(lt, 0.5, 1.2); if (a > 0) K.bolt(g, sx, sy, sx + (ex - sx) * a, sy + (ey - sy) * a, Math.floor(t * 8), 5, '#ffe0d0', '#ff3020');
    K.embers(t, 160, { x0: -1200, x1: 1200, y0: -1200, y1: 300, z0: 1000, z1: 2800 }, { col: 'rgba(255,90,50,A)' }); return { bloom: 0.75, shadow: '#f0c8c0', vignette: 0.85, cover: 0 }; };
  shot('2.4', (S, t, u, s) => K.beats(S, t, s, [[null, suffer], ['and', resolve], ['so', K.old('2.4o')], ['in', deal]]));

  // ---------------------------------------------------------------- 2.5
  const fall = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(100, 300, ez(lt / D)); K.shake(lt, [0.2], 18); K.camp(t, { fx: -2000 }); const g = S.g;
    const L = [['villager', -400, 1500], ['villagerF', 300, 1600], ['soldier', 600, 1900], ['child', -100, 1800]].map(([n, x, z], i) => [n, x, z, { move: S.seg(lt, 0.2 + i * 0.25, 0.8 + i * 0.25) < 1 ? 'hit' : 'death', turn: i % 2 ? PI / 2 : -PI / 2 }]);
    crowd(L, 300, t, { key: ['#ff5040', 1.8, 1], rim: ['#ff8060', 2.4], amb: 0.3 }); g.fillStyle = 'rgba(160,20,10,0.25)'; g.fillRect(0, 0, S.W, S.H);
    K.embers(t, 220, { x0: -2000, x1: 2000, y0: -1200, y1: 300, z0: 600, z1: 3000 }, { col: 'rgba(255,90,50,A)' }); return { bloom: 0.6, shadow: '#f0c8c0', vignette: 0.8, cover: 0 }; };
  const herEnd = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 160; cam.z = lerp(1100, 1250, ez(lt / D)); forestNight(S, t, { seed: 8 }); g.fillStyle = 'rgba(120,10,10,0.2)'; g.fillRect(0, 0, S.W, S.H);
    const d = S.seg(lt, 0.2, 1.1); c3('cynthia', 0, 300, 1700, t, { move: d < 0.5 ? 'hit' : 'death', turn: PI / 2, key: ['#ff5040', 1.6, 1], rim: ['#ff8060', 2], amb: 0.25 }); return { bloom: 0.55, shadow: '#e8c8c0', vignette: 0.85, cover: 0 }; };
  const soul = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 0; cam.z = 600; g.fillStyle = '#060204'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#120406');
    const [cx, cy] = P(0, 300, 1800); g.save(); g.translate(cx, cy); g.scale(1, 0.2); S.glow(0, 0, 900, 'rgba(255,60,20,A)', 0.8); g.restore();
    const down = ez(S.seg(lt, 0.8, D)), y = lerp(-200, 500, down); K.ghost('cynthia', 0, y, 1800, t, '200,255,220', 0.6 * (1 - down * 0.7), { move: 'spell' });
    for (let i = 0; i < 4; i++) { const [ax, ay] = P(-500 + i * 330, 300, 1800), [bx, by] = P(-40 + i * 25, y - 100, 1800); g.strokeStyle = 'rgba(255,70,40,0.8)'; g.lineWidth = 4; g.setLineDash([12, 8]); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, ay - 80, bx, by); g.stroke(); g.setLineDash([]); }
    K.embers(t, 200, { x0: -1200, x1: 1200, y0: -1000, y1: 300, z0: 1200, z1: 2400 }, { col: 'rgba(255,80,40,A)' }); return { bloom: 0.75, vignette: 0.85, cover: 0 }; };
  shot('2.5', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('2.5o')], ['innocent', fall], ['and', herEnd], ['worse', soul], ['victor', K.old('2.5o')]]));

  // ---------------------------------------------------------------- 2.6
  const keepAway = (S, t, lt, D) => { const { cam, lerp, ez, P } = S; cam.y = 150; cam.z = lerp(800, 900, ez(lt / D)); cam.x = -100; K.camp(t, { fx: -500, fz: 1500 });
    const take = S.seg(lt, D * 0.5, D * 0.75); c3('boy', -200, 300, 1300, t, { move: take < 1 ? 'interact' : 'sit', turn: -PI / 2 + 0.3, ...FIRE }); c3('werner', -40, 300, 1350, t, { move: take > 0 && take < 1 ? 'interact' : 'idle', turn: -PI / 2 - 0.2, ...FIRE });
    const [cx, cy] = P(lerp(-290, -60, take), 300 - lerp(80, 160, take), 1290); S.glow(cx, cy, 90, 'rgba(90,255,160,A)', 0.9 * (1 - take * 0.6)); return { bloom: 0.6, shadow: '#e6d2bf', vignette: 0.7, cover: 0 }; };
  const seized = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 500; cam.x = lerp(-100, 100, ez(lt / D)); K.camp(t, { fx: -900 }); const drag = S.seg(lt, D * 0.35, D);
    const L = [['officer', 400, 1500, { move: 'pistol', turn: -PI / 2 }], ['soldier', -60 + drag * 600, 1450, { move: drag > 0 ? 'walk' : 'push', turn: PI / 2 }], ['werner', 60 + drag * 600, 1470, { move: drag > 0 ? 'walk' : 'hit', turn: PI / 2, expr: 'worried' }], ['soldier', 180 + drag * 600, 1500, { move: 'walk', turn: PI / 2 }], ['boy', -400, 1300, { move: 'idle', turn: PI / 2, expr: 'worried' }]];
    crowd(L, 300, t, FIRE); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  shot('2.6', (S, t, u, s) => K.beats(S, t, s, [[null, keepAway], ['then', K.old('2.6o')], ['wife', seized, -0.75]]));

  // ---------------------------------------------------------------- 2.7
  const dread = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(780, 830, ez(lt / D)); K.room(-600, 600, -500, 300, 1500, '#1a1a24', '#0c0c10', { tex: S.STONE, texA: 0.3 }); K.candle(-200, 200, 1180, t);
    for (let i = 0; i < 2; i++) { const [sx, sy, sk] = P(-380 + i * 700, -100, 1499); g.fillStyle = 'rgba(0,0,0,0.5)'; g.filter = 'blur(6px)'; g.beginPath(); g.ellipse(sx + Math.sin(t + i) * 10, sy, 90 * sk, 300 * sk, 0, 0, TAU); g.fill(); g.filter = 'none'; }
    c3('werner', 0, 300, 1250, t, { move: 'idle', turn: 0.25, key: ['#ffb070', 2, -1], rim: ['#ffc890', 2], amb: 0.2, expr: 'worried' }); return { bloom: 0.5, shadow: '#d8ccc0', vignette: 0.8, cover: 0 }; };
  const flee = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, x = lt * 320; cam.x = x + 100; cam.y = 150; cam.z = 500; forestNight(S, t, { snow: 1, seed: 12 });
    c3('werner', x, 300, 1400, t, { move: 'run', speed: 0.8, turn: PI / 2, ...NIGHTL }); c3('boy', x - 110, 300, 1380, t, { move: 'run', speed: 1, turn: PI / 2, ...NIGHTL });
    for (let i = 0; i < 3; i++) { const [tx, ty, tk] = P(x - 1800 + i * 200 + lt * 60, 120, 2600 + i * 200); S.flame(tx, ty, 20 * tk, t, i); S.glow(tx, ty, 300 * tk, 'rgba(255,140,60,A)', 0.5); }
    K.snow(t, 900, 4000, 3, { size: 3.6 }); return { bloom: 0.45, shadow: '#c8d0dc', vignette: 0.75, cover: 0 }; };
  shot('2.7', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('2.7o')], ['her', dread], ['he', flee]]));

  // ---------------------------------------------------------------- 2.8
  const cloak = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 200; cam.z = lerp(1500, 1560, ez(lt / D)); K.sky('#2a3448', '#5a6474', '#8a94a4', { t }); K.ground(300, '#c8d0dc');
    c3('boy', 60, 300, 1900, t, { move: 'sit', turn: -0.3, ...NIGHTL, expr: 'sad' }); c3('werner', -40, 300, 1920, t, { move: 'interact', turn: 0.9, ...NIGHTL, expr: 'sad' });
    
    K.snow(t, 700, 3000, 2.4); return { bloom: 0.4, shadow: '#c8d0dc', vignette: 0.75, cover: 0 }; };
  const found = (S, t, lt, D) => { const { cam, lerp, ez, P } = S; cam.y = 150; cam.z = 900; K.sky('#3a4460', '#a09098', '#e8b890', { sun: [S.W * 0.7, S.CY + 40, 50], t }); K.ground(300, '#d8dce4');
    const L = [['villager', lerp(1200, 300, ez(S.seg(lt, 0, D))), 1700, { move: 'run', turn: -PI / 2 }], ['villagerF', lerp(1500, 520, ez(S.seg(lt, 0.1, D))), 1800, { move: 'run', turn: -PI / 2 }], ['boris', lerp(1350, 160, ez(S.seg(lt, 0, D))), 1600, { move: 'run', turn: -PI / 2 }], ['boy', -200, 1650, { move: 'sit', turn: PI / 2 }]];
    crowd(L, 300, t, { key: ['#ffd0a0', 1.6, 1], rim: ['#ffe0c0', 2], amb: 0.55 }); K.snow(t, 200, 3000, 1); return { bloom: 0.45, shadow: '#e8dcd0', vignette: 0.6, cover: 0 }; };
  const lost = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = lerp(150, -300, ez(lt / D)); cam.z = lerp(1400, 900, ez(lt / D)); cam.tilt = lerp(0, -0.25, ez(lt / D)); K.sky('#4a5468', '#a0a0a8', '#e0c8b0', { t }); K.ground(300, '#d8dce4');
    c3('werner', 0, 300, 1900, t, { move: 'death', turn: PI / 2, ...DAY, shadow: false }); c3('boy', 140, 300, 1880, t, { move: 'kneel', turn: -PI / 2, ...DAY, expr: 'sad' }); K.snow(t, 300, 3000, 0.6); return { bloom: 0.35, shadow: '#e0d8d0', vignette: 0.7, cover: 0 }; };
  shot('2.8', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('2.8o')], ['werner', cloak], ['when', found], ['father', lost, -0.5]]));

  // ---------------------------------------------------------------- 2.9
  const turnAway = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(800, 880, ez(lt / D)); K.camp(t, { fx: 400, fz: 1600 }); const turn = S.seg(lt, D * 0.35, D * 0.6);
    c3('boris', 140, 300, 1300, t, { move: turn < 0.5 ? 'interact' : 'idle', turn: -PI / 2, ...FIRE, expr: 'sad' }); c3('boy', -100, 300, 1300, t, { move: 'idle', turn: lerp(PI / 2, -PI / 2 - 0.4, turn), ...FIRE, expr: 'stern' }); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  const alone = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 180; cam.z = lerp(1300, 1360, ez(lt / D)); K.camp(t, { fx: 1200, fz: 2600 }); K.wagon(-200, 300, 1900, '#4a2a18', 0);
    c3('boy', 120, 300, 1800, t, { move: 'sit', turn: -0.4, ...NIGHTL, expr: 'sad', seed: Math.sin(t * 9) * 0.05 }); const [ex, ey] = P(140, 300 - 105, 1790); S.glow(ex, ey + S.seg(lt, 0.5, D) * 30, 14, 'rgba(220,235,255,A)', 0.9 * S.seg(lt, 0.4, 0.7));
    return { bloom: 0.5, shadow: '#d0d6e0', vignette: 0.8, cover: 0 }; };
  const remember = (S, t, lt, D) => { const { cam, g, P } = S; cam.y = 240; cam.z = 700; g.fillStyle = '#080404'; g.fillRect(0, 0, S.W, S.H); K.campfire(0, 300, 1300, t, 2.2);
    ['officer', 'soldier', 'cynthia'].forEach((n, i) => { const a = S.seg(lt, i * D * 0.28, i * D * 0.28 + 0.6) * (1 - S.seg(lt, i * D * 0.28 + 1.2, i * D * 0.28 + 1.8)); if (a <= 0) return;
      g.save(); g.globalAlpha = a * 0.5; g.globalCompositeOperation = 'screen'; C2.draw(g, n, S.W / 2 + (i - 1) * 380, S.CY + 1160, 6.4, { view: 0.1, t, light: [0, -1], rim: 'rgba(255,170,90,0.6)', expr: 'angry' }); g.restore(); });
    return { bloom: 0.7, shadow: '#f0c8a0', vignette: 0.85, cover: 0 }; };
  shot('2.9', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('2.9o')], ['but', turnAway], ['he', alone], ['he', remember]]));

  // ---------------------------------------------------------------- 2.10
  const chest = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 170; cam.z = lerp(560, 640, ez(lt / D)); K.room(-500, 500, -150, 300, 1300, '#2a1a10', '#140c06', { tex: S.STONE, texA: 0.25 }); K.candle(300, 220, 1150, t);
    const x = lerp(-300, -60, ez(S.seg(lt, 0.4, D * 0.8))); K.box(x - 110, x + 110, 190, 300, 950, 1080, '#4a2c16'); c3('boy', x + 230, 300, 1000, t, { move: 'push', turn: -PI / 2, ...FIRE }); return { bloom: 0.5, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  const promise = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 205; cam.z = lerp(1520, 1580, ez(lt / D)); g.fillStyle = '#04080a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a1410');
    const [cx, cy] = P(0, 300, 2000); g.save(); g.translate(cx, cy); g.scale(1, 0.3); S.glow(0, 0, 700, 'rgba(90,255,160,A)', 0.7); g.restore();
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 0.7, [bx, by, bk] = P(Math.cos(a) * 300, 300 - 160 - Math.sin(t * 2 + i) * 60, 2000 + Math.sin(a) * 200); g.fillStyle = '#e8dcc0'; g.fillRect(bx - 22 * bk, by - 16 * bk, 44 * bk, 32 * bk); S.glow(bx, by, 60 * bk, 'rgba(120,255,180,A)', 0.5); }
    c3('boy', 0, 300, 2000, t, { move: lt > D * 0.4 ? 'torch' : 'idle', turn: 0.1, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3], amb: 0.25, expr: 'stern', eyes: S.seg(lt, D * 0.4, D) * 0.6, eyeCol: '#7dffb0' });
    K.embers(t, 140, { x0: -600, x1: 600, y0: -600, y1: 300, z0: 1700, z1: 2300 }, { col: 'rgba(120,255,180,A)' }); return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  const mother = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(1200, 1300, ez(lt / D)); g.fillStyle = '#04080a'; g.fillRect(0, 0, S.W, S.H); S.fog(260, 2300, t, 'rgba(90,200,150,0.6)', 0.3);
    K.ghost('cynthia', 260, 300 - 40, 2300, t, '160,255,200', 0.5 * S.seg(lt, 0.3, 1.5), { move: 'interact', turn: -PI / 2 + 0.3 });
    c3('boy', -200, 300, 2000, t, { move: 'interact', turn: PI / 2 - 0.2, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3], amb: 0.25, expr: 'sad' }); return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  shot('2.10', (S, t, u, s) => K.beats(S, t, s, [[null, chest], ['opened', K.old('2.10o'), -0.5], ['and', promise], ['and', mother]]));
})();
