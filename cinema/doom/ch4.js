// Chapter 4 "The experiment". Floor y = 300, eye height ~ y 150.
(() => {
  const { shot } = FILM, wt = K.wt, PI = Math.PI;
  const NIGHT = (S, t) => K.sky('#05070c', '#0d1220', '#1a1a26', { stars: 140, t });
  const mid = (s, f) => s.words[Math.min(s.words.length - 1, Math.floor(s.words.length * f))].start;
  // the machine: coils, lenses and a carved frame, all pointing at a stone archway; power 0..1, portal 0..1
  function machine(S, t, power, portal, o = {}) { const { g, P } = S;
    K.room(-1300, 1300, -700, 300, 2200, '#14181a', '#0c0e0f', { tex: S.STONE, texA: 0.35 });
    K.box(-900, -560, -520, 300, 1100, 1400, '#2e3436', { light: { x: 0.7, y: -0.6 } }); K.box(-820, -640, -760, -520, 1180, 1320, '#3a4244');
    for (let i = 0; i < 5; i++) { const [cx, cy, ck] = P(-730, -440 + i * 140, 1098), on = power * (0.6 + 0.4 * Math.sin(t * 9 + i)); g.strokeStyle = `rgba(130,255,190,${0.2 + 0.8 * on})`; g.lineWidth = 7 * ck; g.beginPath(); g.ellipse(cx, cy, 120 * ck, 34 * ck, 0, 0, PI * 2); g.stroke(); S.glow(cx, cy, 260 * ck, 'rgba(90,255,160,A)', 0.2 * on); }
    const [lx, ly, lk] = P(-540, -300, 1180); g.fillStyle = '#9ab0b0'; g.beginPath(); g.arc(lx, ly, 36 * lk, 0, PI * 2); g.fill(); S.glow(lx, ly, 120 * lk, 'rgba(200,255,230,A)', 0.4 * power);
    const [ax, ay, ak] = P(420, 300, 1500); g.save(); g.fillStyle = '#2a2826'; g.beginPath(); g.moveTo(ax - 330 * ak, ay); g.lineTo(ax - 330 * ak, ay - 620 * ak); g.quadraticCurveTo(ax, ay - 960 * ak, ax + 330 * ak, ay - 620 * ak); g.lineTo(ax + 330 * ak, ay);
    g.lineTo(ax + 230 * ak, ay); g.lineTo(ax + 230 * ak, ay - 600 * ak); g.quadraticCurveTo(ax, ay - 840 * ak, ax - 230 * ak, ay - 600 * ak); g.lineTo(ax - 230 * ak, ay); g.closePath(); g.fill(); g.restore();
    if (portal > 0) { g.save(); g.beginPath(); g.moveTo(ax - 230 * ak, ay); g.lineTo(ax - 230 * ak, ay - 600 * ak); g.quadraticCurveTo(ax, ay - 840 * ak, ax + 230 * ak, ay - 600 * ak); g.lineTo(ax + 230 * ak, ay); g.closePath(); g.clip();
      g.fillStyle = '#020604'; g.fillRect(ax - 240 * ak, ay - 860 * ak, 480 * ak, 860 * ak); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 40; i++) { const a = i * 0.5 + t * 2.2, r = (i * 9 + t * 40) % 300 * ak; g.strokeStyle = `rgba(${o.red ? 255 : 120},${o.red ? 60 : 255},${o.red ? 40 : 170},${0.5 * portal})`; g.lineWidth = 3; g.beginPath(); g.arc(ax, ay - 380 * ak, r, a, a + 1.2); g.stroke(); }
      if (o.eyes) [-1, 1].forEach((sd) => { S.glow(ax + sd * 50 * ak, ay - 430 * ak, 70 * ak, 'rgba(255,70,30,A)', o.eyes); S.glow(ax + sd * 50 * ak, ay - 430 * ak, 18 * ak, 'rgba(255,230,160,A)', o.eyes); });
      g.restore(); S.glow(ax, ay - 380 * ak, 900 * ak, o.red ? 'rgba(255,60,30,A)' : 'rgba(110,255,170,A)', 0.35 * portal); }
    if (power > 0.1) { S.rays(lx, ly, ax, ay - 380 * ak, 80 * ak, 'rgba(170,255,210,A)', 0.4 * power, t, 4); K.embers(t, 60 * power, { x0: -900, x1: 600, y0: -700, y1: 300, z0: 1000, z1: 1600 }, { col: 'rgba(170,255,220,A)' }); } }

  // 4.1 a lecture hall by day, the young man bored at the back; then a locked door at night, green light leaking from underneath
  shot('4.1o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S, t2 = mid(s, 0.5);
    if (t < t2) { cam.y = 40; cam.z = lerp(-100, 100, ez((t - s.start) / (t2 - s.start))); cam.tilt = -0.08; K.room(-1400, 1400, -800, 300, 2400, '#b8aa90', '#6a5040');
      K.box(-700, 700, -500, -100, 2380, 2400, '#1c2a22'); const list = []; for (let r = 0; r < 4; r++) { const y = 300 - r * 70, z = 800 + r * 320; K.box(-1100, 1100, y - 80, y, z + 90, z + 130, '#5a3a24');
        for (let c = 0; c < 6; c++) if ((r + c) % 3) list.push(['villager', -900 + c * 340 + r * 40, z, { move: 'sit', turn: PI, seed: r * 6 + c, y }]); }
      list.sort((a, b) => b[2] - a[2]).forEach(([n, x, z, a]) => K.c3(n, x, a.y, z, t, { id: `lec${x}_${z}`, move: 'sit', turn: PI, seed: a.seed, key: ['#fff0d8', 1.6, -1], rim: ['#ffffff', 1], amb: 0.6 }));
      K.c3('student', 500, 300 - 210, 1760, t, { move: 'sittalk', speed: 0.2, turn: PI, key: ['#fff0d8', 1.6, -1], rim: ['#ffffff', 1], amb: 0.6 }); return { bloom: 0.3, shadow: '#efe8dc', vignette: 0.55 }; }
    cam.y = 220; cam.z = lerp(300, 600, ez((t - t2) / (s.start + 14 - t2))); K.room(-700, 700, -500, 300, 1400, '#1a1c20', '#0e0f10', { tex: S.STONE, texA: 0.3 });
    K.box(-220, 220, -260, 300, 1380, 1395, '#2a2018'); const [dx, dy, dk] = P(150, 60, 1378); g.fillStyle = '#9a8040'; g.beginPath(); g.arc(dx, dy, 10 * dk, 0, PI * 2); g.fill();
    const [bx, by, bk] = P(0, 300, 1376), fl = 0.7 + 0.3 * Math.sin(t * 7) * Math.sin(t * 3.1); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(120,255,170,${0.8 * fl})`; g.fillRect(bx - 220 * bk, by - 6 * bk, 440 * bk, 6 * bk); g.restore();
    g.save(); g.translate(bx, by); g.scale(1, 0.12); S.glow(0, 0, 900 * bk, 'rgba(90,255,160,A)', 0.45 * fl); g.restore(); return { bloom: 0.6, shadow: '#cfdcd4', vignette: 0.85 }; });

  // 4.2 slow reveal of the tall machine pointing at an empty archway
  shot('4.2o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = lerp(150, 0, ez(u)); cam.z = lerp(-300, 200, ez(u)); cam.x = lerp(-900, 200, ez(u)); cam.tilt = lerp(0.05, 0.16, ez(u)); machine(S, t, 0.25, 0); return { bloom: 0.55, shadow: '#cad8d2', vignette: 0.8 }; });

  // 4.3 dormitory windows: radios, model rockets; the camera drifts to one window glowing an unnatural green
  shot('4.3o', (S, t, u) => { const { cam, lerp, ez, g, P } = S; cam.y = -200; cam.z = 0; cam.x = lerp(-1400, 900, ez(u)); NIGHT(S, t);
    K.box(-3000, 3000, -1500, 300, 2600, 3000, '#3a3430'); for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { const x = -2700 + c * 470, y = -1300 + r * 380, green = r === 2 && c === 9, on = green || S.hash(r * 12 + c) > 0.35;
      K.quad([[x, y, 2598], [x + 260, y, 2598], [x + 260, y + 220, 2598], [x, y + 220, 2598]], green ? '#7dffb0' : on ? '#e8b878' : '#121214');
      if (on && !green) { const [sx, sy, sk] = P(x + 130, y + 220, 2596); g.fillStyle = 'rgba(20,14,10,0.85)'; g.fillRect(sx - 20 * sk, sy - 80 * sk, 40 * sk, 80 * sk); if ((r + c) % 2) { g.beginPath(); g.moveTo(sx + 40 * sk, sy); g.lineTo(sx + 52 * sk, sy - 120 * sk); g.lineTo(sx + 64 * sk, sy); g.fill(); } else g.fillRect(sx + 30 * sk, sy - 40 * sk, 70 * sk, 40 * sk); }
      if (green) { const [sx, sy, sk] = P(x + 130, y + 110, 2596); S.glow(sx, sy, 900 * sk, 'rgba(90,255,160,A)', 0.4 + 0.2 * Math.sin(t * 5)); } }
    K.ground(300, '#121212', S.cam.z + 30, 2600); return { bloom: 0.55, shadow: '#d8d4d0', vignette: 0.7 }; });

  // 4.4 the friendly student at a desk covered in notes, pointing at one line of numbers, worried
  shot('4.4o', (S, t, u) => { const { cam, lerp, ez, g, P } = S; cam.y = 110; cam.z = lerp(380, 470, ez(u)); K.room(-600, 600, -300, 300, 1100, '#2a2e34', '#16181c');
    K.box(-320, 320, 200, 300, 640, 820, '#3a2e22'); for (let i = 0; i < 9; i++) { const [px, py, pk] = P(-260 + (i % 3) * 180, 196, 660 + Math.floor(i / 3) * 50); g.save(); g.translate(px, py); g.rotate((S.hash(i) - 0.5) * 0.4); g.fillStyle = '#e6e0d2'; g.fillRect(-60 * pk, -8 * pk, 120 * pk, 12 * pk); g.restore(); }
    const [hx, hy, hk] = P(40, 192, 700); g.save(); g.strokeStyle = `rgba(255,70,50,${0.5 + 0.5 * Math.sin(t * 4)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(hx, hy, 80 * hk, 14 * hk, 0, 0, PI * 2); g.stroke(); g.restore();
    const [lx, ly, lk] = P(-300, 100, 700); S.glow(lx, ly, 800 * lk, 'rgba(255,210,150,A)', 0.4);
    K.c3('rival', 80, 300, 900, t, { move: 'talk', turn: -0.2, key: ['#ffd8a8', 2.2, -1], rim: ['#cfe0ff', 1.6], amb: 0.3 }); return { bloom: 0.45, shadow: '#e8e0d4', vignette: 0.75 }; });

  // 4.5 the door slams; the young man alone with his back against it, jaw tight, the notes crushed in his fist
  shot('4.5o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S, sh = Math.exp(-(t - s.start) * 6) * 14; cam.y = 120 + Math.sin(t * 60) * sh; cam.z = lerp(420, 520, ez(u)); cam.x = Math.cos(t * 47) * sh;
    K.room(-600, 600, -300, 300, 1000, '#1a1c20', '#0e0f10', { tex: S.STONE, texA: 0.3 }); K.box(-230, 230, -230, 300, 960, 975, '#2a2018');
    const [lx, ly, lk] = P(500, -200, 900); S.glow(lx, ly, 1000 * lk, 'rgba(90,255,160,A)', 0.25);
    K.c3('student', 0, 300, 920, t, { move: 'idle', turn: 0, key: ['#7dffb0', 1.6, 1], rim: ['#ffb070', 1.2], amb: 0.15 });
    const [px, py, pk] = P(40, 170, 880); g.fillStyle = '#d8d2c2'; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, r = (10 + S.hash(i) * 6) * pk; g.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); } g.fill();
    return { bloom: 0.45, shadow: '#d0dcd6', vignette: 0.85 }; });

  // 4.6 the machine powers up; inside the archway a swirling window opens, and a shape forms in it: two burning eyes
  shot('4.6o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = lerp(130, 90, ez(u)); cam.z = lerp(100, 600, ez(u)); cam.x = lerp(-300, 50, ez(u)); cam.tilt = 0.1;
    const p = S.seg(u, 0, 0.35), q = S.seg(u, 0.25, 0.7); machine(S, t, p, q, { eyes: S.seg(u, 0.6, 0.9), red: u > 0.75 });
    K.c3('student', -150, 300, 1250, t, { move: 'spell', turn: PI - 0.5, key: ['#7dffb0', 2.5 * q + 0.5, 1], rim: ['#7dffb0', 3], amb: 0.1 });
    return { bloom: 0.7, shadow: '#cddcd4', vignette: 0.8 }; });

  // 4.7 white flash; cut to black; slow drifting smoke and sparks
  shot('4.7o', (S, t, u, s) => { const { g } = S; g.fillStyle = '#000'; g.fillRect(0, 0, S.W, S.H); S.cam.z = 0; S.cam.y = 150;
    K.smoke(0, 150, 900, t, 260, 'rgba(110,110,110,A)', 0.5 * S.seg(t, s.start + 1, s.start + 3)); K.embers(t, 120, { x0: -800, x1: 800, y0: -400, y1: 400, z0: 500, z1: 1500 }, { col: 'rgba(255,190,120,A)' });
    K.flash(s.start + 0.05 <= t ? t : t, s.start + 0.05, '255,255,255', 1.5); return { bloom: 0.6, vignette: 0.9 }; });

  // 4.8 a hospital room: a bandaged hand lifts a small mirror; the reflection shows one thin scar, then cracks into a ruined image
  shot('4.8o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, crack = S.seg(t, mid(s, 0.55), mid(s, 0.7)); g.fillStyle = '#0c0f12'; g.fillRect(0, 0, S.W, S.H);
    const gr = g.createLinearGradient(0, 0, S.W, 0); gr.addColorStop(0, 'rgba(160,190,220,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, S.W, S.H);
    const cx = S.W / 2 + 120, cy = S.CY - 20, R = 270 + ez(u) * 30; g.save(); g.beginPath(); g.ellipse(cx, cy, R * 0.78, R, 0, 0, PI * 2); g.clip(); g.fillStyle = '#1a2026'; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    cam.y = 128; cam.z = 0; cam.x = 0; cam.sx = 120; K.c3('bandaged', 0, 300, 95, t, { move: 'idle', turn: 0, key: ['#cfe0ff', 1.8, -1], rim: ['#ffffff', 1], amb: 0.35, shadow: false }); cam.sx = 0;
    if (crack > 0) { g.strokeStyle = `rgba(230,240,255,${crack})`; g.lineWidth = 2; for (let i = 0; i < 14; i++) { let x = cx + (S.hash(i) - 0.5) * 60, y = cy + (S.hash(i + 4) - 0.5) * 60; g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 5; k++) { x += Math.cos(i * 0.45 + S.hash(i + k) - 0.5) * 70 * crack; y += Math.sin(i * 0.45 + S.hash(i + k * 2) - 0.5) * 70 * crack; g.lineTo(x, y); } g.stroke(); }
      g.fillStyle = `rgba(10,0,0,${0.35 * crack})`; g.fillRect(cx - R, cy - R, 2 * R, 2 * R); } g.restore();
    g.strokeStyle = '#8a8478'; g.lineWidth = 16; g.beginPath(); g.ellipse(cx, cy, R * 0.78, R, 0, 0, PI * 2); g.stroke(); g.fillStyle = '#6a645a'; g.fillRect(cx - 18, cy + R, 36, 200);
    g.fillStyle = '#d8d2c4'; g.beginPath(); g.roundRect(cx - 70, cy + R + 120, 140, 120, 40); g.fill(); return { bloom: 0.4, shadow: '#d6dde6', vignette: 0.85 }; });

  // 4.9 out through the university gates at night, face in bandages, looking back once at a lit window
  shot('4.9o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(-200, 100, ez(u)); NIGHT(S, t);
    K.box(-2600, 2600, -1600, 300, 5200, 5800, '#2a2a2e', { windows: Array.from({ length: 10 }, (_, i) => [0.05 + i * 0.09, 0.35, 160, 240, i === 6]), glowK: 1.4 }); K.roof(-2650, 2650, -1600, 5190, 5810, 600, '#1a1a1e');
    K.ground(300, '#121214'); [-500, 500].forEach((x) => K.box(x - 70, x + 70, -380, 300, 1800, 1940, '#3a3a3e')); K.quad([[-430, -360, 1860], [430, -360, 1860], [430, -330, 1860], [-430, -330, 1860]], '#1a1a1c');
    const look = S.seg(u, 0.45, 0.6) * (1 - S.seg(u, 0.75, 0.9)), z = lerp(1500, 900, ez(u));
    K.c3('bandaged', lerp(80, -60, ez(u)), 300, z, t, { move: look > 0.5 ? 'idle' : 'walk', turn: lerp(0.1, PI - 0.3, look), speed: 0.7, key: ['#e8b878', 0.6, 1], rim: ['#9ab0ff', 2.2], amb: 0.15 });
    return { bloom: 0.5, shadow: '#d6d8e0', vignette: 0.85 }; });

  // 4.10 a road splits in two in the dark: one path lit and empty; the bandaged figure walks down the other, into shadow
  shot('4.10o', (S, t, u) => { const { cam, lerp, ez, g } = S; cam.y = -60; cam.z = lerp(-300, 200, ez(u)); cam.tilt = -0.05; NIGHT(S, t); K.ground(300, '#0c0c0e');
    K.quad([[-120, 300, S.cam.z + 40], [120, 300, S.cam.z + 40], [140, 300, 2200], [-140, 300, 2200]], '#1a1a1c');
    K.quad([[0, 300, 2200], [140, 300, 2200], [2400, 300, 8000], [1700, 300, 8000]], '#5a5048'); K.quad([[-140, 300, 2200], [0, 300, 2200], [-1700, 300, 8000], [-2400, 300, 8000]], '#0a0a0c');
    for (let i = 0; i < 5; i++) { const [lx, ly, lk] = S.P(300 + i * 400, -200, 2800 + i * 1100); g.fillStyle = '#2a2a2a'; g.fillRect(lx - 3 * lk * 4, ly, 6 * lk * 4, 500 * lk); S.glow(lx, ly, 260 * lk, 'rgba(255,220,160,A)', 0.45); S.glow(lx, ly, 40 * lk, 'rgba(255,240,210,A)', 0.9); }
    K.forest(60, -5000, -800, 3000, 9000, 300, 2, { h: 800, col: '#050706' });
    K.c3('bandaged', lerp(-60, -500, ez(u)), 300, lerp(1500, 3200, ez(u)), t, { move: 'walk', turn: PI + 0.25, speed: 0.7, key: ['#ffd8a0', 0.5, 1], rim: ['#9ab0ff', 1.6], amb: 0.1, fog: ['#05070c', 1000, 4000] });
    return { bloom: 0.5, shadow: '#d6d8e0', vignette: 0.85 }; });
})();

// ================================================================ chapter 4, animated
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2, c3 = K.c3, crowd = K.crowd3;
  const NIGHTL = { key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 }, DAY = { key: ['#fff0d8', 1.6, -1], rim: ['#fff4e0', 2], amb: 0.6 }, GRN = { key: ['#7dffb0', 1.8, 1], rim: ['#9affc8', 2.6], amb: 0.25 }, LAMP = { key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2], amb: 0.3 };
  // the dormitory lab: a ring machine on the left, the portal arch at the back
  function lab(S, t, o = {}) { const { g, P } = S; K.room(-1100, 1100, -700, 300, 2000, '#1a2024', '#0c0e10', { tex: S.STONE, texA: 0.3 });
    K.box(-820, -520, -620, 300, 1500, 1700, '#1d2328', { light: { x: 0.5, y: -0.6 } }); const pw = o.power ?? 0.5;
    for (let j = 0; j < 4; j++) { const [cx, cy, ck] = P(-670, -480 + j * 150, 1498), on = pw * (0.5 + 0.5 * Math.sin(t * 6 + j)); g.strokeStyle = `rgba(120,255,190,${0.25 + 0.6 * on})`; g.lineWidth = 6 * ck; g.beginPath(); g.ellipse(cx, cy, 120 * ck, 34 * ck, 0, 0, TAU); g.stroke(); S.glow(cx, cy, 180 * ck, 'rgba(90,255,170,A)', 0.3 * on); }
    K.box(140, 240, -500, 300, 1850, 1950, '#2a3036'); K.box(760, 860, -500, 300, 1850, 1950, '#2a3036'); K.box(140, 860, -600, -500, 1850, 1950, '#2a3036');
    const [px, py, pk] = P(500, -100, 1849), op = o.portal || 0; if (op > 0) { g.save(); g.beginPath(); g.rect(px - 310 * pk, py - 400 * pk, 620 * pk, 800 * pk); g.clip(); g.fillStyle = o.portalCol || '#0a3a24'; g.globalAlpha = op; g.fillRect(px - 310 * pk, py - 400 * pk, 620 * pk, 800 * pk);
      g.strokeStyle = o.swirl || 'rgba(160,255,200,0.8)'; g.lineWidth = 3; for (let i = 0; i < 60; i++) { const a = i * 0.35 + t * 2, r = i * 6 * pk; g.beginPath(); g.arc(px, py, r, a, a + 0.5); g.stroke(); } g.restore(); S.glow(px, py, 600 * pk, (o.glowCol || 'rgba(90,255,170,A)'), 0.5 * op); } }

  // ---------------------------------------------------------------- 4.1
  const corridor = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(0, 400, ez(lt / D)); K.room(-400, 400, -500, 300, 3000, '#1a1e26', '#0e1014', { pool: 'rgba(200,220,255,0.08)' });
    for (let i = 0; i < 4; i++) K.box(-401, -399, -200, 300, 900 + i * 500, 1100 + i * 500, '#2a2018', { tex: 0 }); K.box(-120, 120, -250, 300, 2990, 3000, '#3a2a1c', { tex: 0 });
    const close = S.seg(lt, D * 0.75, D); const [dx, dy, dk] = P(0, 300, 2990); g.fillStyle = `rgba(125,255,176,${0.6 * (1 - close)})`; g.fillRect(dx - 120 * dk, dy - 4 * dk, 240 * dk * (1 - close), 4 * dk);
    if (close < 1) c3('student', 0, 300, lerp(1400, 2900, ez(S.seg(lt, 0, D * 0.75))), t, { move: 'walk', turn: PI, ...NIGHTL, alpha: 1 - close }); return { bloom: 0.5, shadow: '#c8d0dc', vignette: 0.8, cover: 0 }; };
  shot('4.1', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('4.1o')], ['but', corridor]]));

  // ---------------------------------------------------------------- 4.2
  const welding = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 120; cam.z = lerp(700, 800, ez(lt / D)); cam.x = -400; lab(S, t, { power: S.seg(lt, 0, D) });
    const [sx, sy] = P(-500, -300, 1480); if (Math.sin(t * 13) > 0) { S.glow(sx, sy, 120, 'rgba(180,230,255,A)', 1); for (let i = 0; i < 8; i++) { g.strokeStyle = 'rgba(200,240,255,0.9)'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (S.hash(i + Math.floor(t * 13)) - 0.5) * 200, sy + S.hash(i * 5 + Math.floor(t * 13)) * 160); g.stroke(); } }
    c3('student', -360, 300, 1380, t, { move: 'interact', turn: -PI / 2 - 0.2, key: ['#a0d8ff', 1.8, -1], rim: ['#c8e8ff', 2.4], amb: 0.3 }); return { bloom: 0.6, shadow: '#d0d8e0', vignette: 0.75, cover: 0 }; };
  const portrait = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(800, 860, ez(lt / D)); K.room(-600, 600, -300, 300, 1500, '#1a1410', '#0c0a08'); K.candle(-150, 160, 1150, t);
    c3('student', 120, 300, 1250, t, { move: 'interact', turn: -0.4, ...LAMP, expr: 'sad' }); const [fx, fy, fk] = P(-40, 140, 1180); g.fillStyle = '#6a4a20'; g.fillRect(fx - 50 * fk, fy - 64 * fk, 100 * fk, 128 * fk); g.save(); g.beginPath(); g.rect(fx - 42 * fk, fy - 56 * fk, 84 * fk, 112 * fk); g.clip(); g.fillStyle = '#123a28'; g.fillRect(fx - 42 * fk, fy - 56 * fk, 84 * fk, 112 * fk);
    C2.draw(g, 'cynthia', fx, fy + 220 * fk, 1.3 * fk, { view: 0.1, t: 0, light: [-0.6, -0.8] }); g.restore(); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.8, cover: 0 }; };
  const resolveHand = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(900, 980, ez(lt / D)); cam.x = -450; lab(S, t, { power: 0.3 + 0.7 * S.seg(lt, 0.3, 1) });
    c3('student', -430, 300, 1420, t, { move: 'push', turn: -PI / 2 - 0.1, ...GRN, expr: 'stern' }); return { bloom: 0.65, shadow: '#c8d8d0', vignette: 0.8, cover: 0 }; };
  shot('4.2', (S, t, u, s) => K.beats(S, t, s, [[null, welding], ['part', K.old('4.2o')], ['he', portrait], ['he', resolveHand]]));

  // ---------------------------------------------------------------- 4.3
  const rocket = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 160; cam.z = 400; cam.tilt = lerp(0, 0.25, ez(S.seg(lt, 0.6, D))); K.sky('#5a8ac0', '#b0c8e0', '#e8e8e0', { t, clouds: 0.6 }); K.ground(300, '#5a8a40');
    const up = Math.pow(S.seg(lt, 0.5, D), 2) * 4000, [rx, ry, rk] = P(0, 260 - up, 1500); g.fillStyle = '#d8d8dc'; g.fillRect(rx - 10 * rk, ry - 60 * rk, 20 * rk, 60 * rk); g.fillStyle = '#c82020'; g.beginPath(); g.moveTo(rx - 10 * rk, ry - 60 * rk); g.lineTo(rx, ry - 80 * rk); g.lineTo(rx + 10 * rk, ry - 60 * rk); g.fill();
    if (up > 0) { S.flame(rx, ry + 16 * rk, 26 * rk, t, 1); K.smoke(0, 280 - up * 0.3, 1500, t, 60, 'rgba(200,200,200,A)', 0.4); }
    crowd([['villagerF', -300, 1600, { move: up > 0 ? 'spell' : 'idle', turn: 0.4 }], ['suitman', 300, 1650, { move: up > 0 ? 'spell' : 'idle', turn: -0.4, seed: 2 }], ['reed', 500, 1800, { move: 'idle', turn: -0.6 }]], 300, t, DAY); return { bloom: 0.35, shadow: '#f2ece0', vignette: 0.5, cover: 0 }; };
  const alone = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 120; cam.z = lerp(500, 650, ez(lt / D)); K.shake(lt, [D * 0.5], 8); lab(S, t, { power: 1 });
    for (let i = 0; i < 2; i++) { const [a1, b1] = P(-670, -500 + i * 300, 1490), [a2, b2] = P(300 + Math.sin(t * 5 + i) * 200, -300, 1840); if (Math.sin(t * 9 + i * 2) > -0.2) K.bolt(g, a1, b1, a2, b2, Math.floor(t * 9) + i * 7, 3, '#e8fff0', '#60ffa0'); }
    c3('student', 0, 300, 1200, t, { move: 'interact', turn: 0.3, ...GRN }); return { bloom: 0.7, shadow: '#c8d8d0', vignette: 0.8, cover: 0 }; };
  const close = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(900, 1000, ez(lt / D)); cam.x = 380; lab(S, t, { power: 1, portal: 0.35 + 0.25 * Math.sin(t * 7) });
    c3('student', 260, 300, 1500, t, { move: 'interact', turn: 0.9, ...GRN, expr: 'surprised' }); return { bloom: 0.7, shadow: '#c8d8d0', vignette: 0.8, cover: 0 }; };
  shot('4.3', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('4.3o')], ['other', rocket], ['victor', alone], ['close', close, -1.0]]));

  // ---------------------------------------------------------------- 4.4
  const reading = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(980, 1010, ez(lt / D)); K.room(-700, 700, -400, 300, 1700, '#1a2024', '#0c0e10', { tex: S.STONE, texA: 0.3 });
    c3('reed', 0, 300, 1300, t, { move: 'interact', turn: 0.1, ...LAMP, expr: lt > D * 0.4 ? 'worried' : 'neutral' }); const [px, py, pk] = P(-20, 140, 1260); g.fillStyle = '#ece4d0'; g.fillRect(px - 44 * pk, py - 30 * pk, 88 * pk, 60 * pk); g.strokeStyle = 'rgba(40,40,60,0.5)'; for (let l = 0; l < 6; l++) { g.beginPath(); g.moveTo(px - 36 * pk, py - 22 * pk + l * 9 * pk); g.lineTo(px + 36 * pk, py - 22 * pk + l * 9 * pk); g.stroke(); }
    return { bloom: 0.5, shadow: '#e6d2bf', vignette: 0.8, cover: 0 }; };
  const numbers = (S, t, lt, D, red) => { const { g } = S; g.fillStyle = '#0c0e12'; g.fillRect(0, 0, S.W, S.H); g.font = '400 44px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'left';
    const lines = ['Φ = 2.71828 · r₀ / (1 − ε)', 'ε = 0.000413', 'λ = 6.02214', 'Ω = Φ · λ⁻¹ = 0.451'];
    lines.forEach((l, i) => { const a = S.seg(lt, i * 0.25, i * 0.25 + 0.4); g.globalAlpha = a; g.fillStyle = '#d8dce8'; g.fillText(l, 520 + (1 - a) * 40, 330 + i * 110 + Math.sin(t + i) * 4); }); g.globalAlpha = 1;
    if (red) { const a = S.seg(lt, 0.3, 0.8); g.strokeStyle = `rgba(255,60,50,${a})`; g.lineWidth = 4; g.beginPath(); g.ellipse(785, 430, 90 + Math.sin(t * 8) * 4, 40, 0, 0, TAU); g.stroke(); S.glow(785, 430, 160, 'rgba(255,60,50,A)', 0.3 * a); }
    return { bloom: 0.5, vignette: 0.8, cover: 0 }; };
  const crack = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 60; cam.z = lerp(1000, 1150, ez(lt / D)); cam.x = -650; lab(S, t, { power: 0.8 });
    const [cx, cy] = P(-640, -300, 1499); g.strokeStyle = '#ffe0a0'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); for (let i = 0; i < 6; i++) g.lineTo(cx + (S.hash(i) - 0.5) * 80, cy + i * 24 * S.seg(lt, 0.2, D)); g.stroke(); if (Math.sin(t * 17) > 0.6) S.glow(cx, cy, 90, 'rgba(255,220,140,A)', 1);
    return { bloom: 0.65, shadow: '#c8d8d0', vignette: 0.85, cover: 0 }; };
  shot('4.4', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('4.4o')], ['he', reading], ['some', (S, t, lt, D) => numbers(S, t, lt, D, 0)], ['only', (S, t, lt, D) => numbers(S, t, lt, D, 1)], ['but', crack]]));

  // ---------------------------------------------------------------- 4.5
  const throwOut = (S, t, lt, D) => { const { cam, lerp, ez } = S, shove = D * 0.35; cam.y = 150; cam.z = 600; K.shake(lt, [shove, D * 0.85], 14); K.room(-900, 900, -400, 300, 1700, '#1a2024', '#0c0e10', { tex: S.STONE, texA: 0.3 });
    K.box(500, 760, -260, 300, 1690, 1700, lt > D * 0.85 ? '#3a2a1c' : '#0a0a0c', { tex: 0 }); const out = ez(S.seg(lt, shove, D * 0.8));
    c3('reed', lerp(200, 640, out), 300, lerp(1300, 1690, out), t, { move: lt < shove ? 'talk' : out < 1 ? 'hit' : 'walk', turn: -PI / 2 + 0.5, ...LAMP, alpha: 1 - S.seg(lt, D * 0.75, D * 0.85) });
    c3('student', lerp(-60, 300, ez(S.seg(lt, 0, shove))), 300, 1300, t, { move: lt < shove + 0.3 ? 'push' : 'idle', turn: PI / 2, ...LAMP, expr: 'angry' }); return { bloom: 0.5, shadow: '#e6d2bf', vignette: 0.8, cover: 0 }; };
  const pride = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(1080, 1110, ez(lt / D)); g.fillStyle = '#04080a'; g.fillRect(0, 0, S.W, S.H);
    c3('student', 0, 300, 1350, t, { move: 'idle', turn: 0.15, key: ['#7dffb0', 2.2, 1], rim: ['#9affc8', 3], amb: 0.2, expr: 'angry' }); return { bloom: 0.6, vignette: 0.9, cover: 0 }; };
  const tear = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(700, 780, ez(lt / D)); K.room(-700, 700, -400, 300, 1600, '#1a1410', '#0c0a08'); K.campfire(300, 300, 1300, t, 0.7);
    c3('student', -100, 300, 1250, t, { move: 'interact', turn: PI / 2 - 0.3, ...LAMP, expr: 'angry' }); for (let i = 0; i < 12; i++) { const ph = (lt * 0.8 + i / 12) % 1, [px, py, pk] = P(lerp(-20, 300, ph) + Math.sin(i + t) * 40, 150 - Math.sin(ph * PI) * 160 + ph * 120, 1270);
      g.save(); g.translate(px, py); g.rotate(t * 4 + i); g.fillStyle = '#ece4d0'; g.fillRect(-12 * pk, -9 * pk, 24 * pk, 18 * pk); g.restore(); } return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.8, cover: 0 }; };
  shot('4.5', (S, t, u, s) => K.beats(S, t, s, [[null, throwOut], ['to', K.old('4.5o')], ['his', pride], ['he', tear]]));

  // ---------------------------------------------------------------- 4.6
  const worked = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(400, 700, ez(lt / D)); cam.x = 300; lab(S, t, { power: 1, portal: S.seg(lt, 0, 0.8) });
    c3('student', 300, 300, 1350, t, { move: 'spell', turn: PI - 0.2, ...GRN }); return { bloom: 0.75, shadow: '#c8d8d0', vignette: 0.8, cover: 0 }; };
  const torment = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 60; cam.z = lerp(1300, 1400, ez(lt / D)); cam.x = 500; lab(S, t, { power: 1, portal: 1, portalCol: '#3a0806', swirl: 'rgba(255,120,80,0.7)', glowCol: 'rgba(255,80,40,A)' });
    K.ghost('cynthia', 500, 250, 1900, t, '255,190,170', 0.65, { move: 'interact' }); K.embers(t, 120, { x0: 200, x1: 800, y0: -500, y1: 300, z0: 1800, z1: 1900 }, { col: 'rgba(255,90,50,A)' }); return { bloom: 0.75, vignette: 0.85, cover: 0 }; };
  const demonEye = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 0; cam.z = lerp(1300, 1450, ez(lt / D)); cam.x = 500; lab(S, t, { power: 1, portal: 1, portalCol: '#2a0404', swirl: 'rgba(255,60,40,0.6)', glowCol: 'rgba(255,40,30,A)' });
    const [px, py, pk] = P(500, -150, 1848); [-1, 1].forEach((sd) => { S.glow(px + sd * 90 * pk, py, 120 * pk, 'rgba(255,40,30,A)', 1); g.fillStyle = '#ffd0a0'; g.beginPath(); g.ellipse(px + sd * 90 * pk, py, 30 * pk, 14 * pk * (0.4 + 0.6 * S.seg(lt, 0.2, 0.8)), 0, 0, TAU); g.fill(); });
    return { bloom: 0.8, vignette: 0.85, cover: 0 }; };
  shot('4.6', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('4.6o')], ['for', worked], ['through', K.old('4.6o')], ['in', torment], ['others', demonEye, -0.4]]));

  // ---------------------------------------------------------------- 4.7 the machine explodes
  const boom = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, b = 0.35; cam.y = 140; cam.z = 500; K.shake(lt, [b, b + 0.1], 40); lab(S, t, { power: 1, portal: 1 - S.seg(lt, b, b + 0.2) });
    if (lt > b) { const e = lt - b, [ex, ey] = P(-200, -100, 1600); S.glow(ex, ey, 300 + e * 900, 'rgba(255,230,180,A)', 0.6 * (1 - S.seg(e, 0.3, 1.2))); S.glow(ex, ey, 200 + e * 600, 'rgba(255,140,60,A)', 0.8);
      for (let i = 0; i < 24; i++) { const a = S.hash(i) * TAU, sp = 400 + S.hash(i + 3) * 900, [dx, dy, dk] = P(-200 + Math.cos(a) * sp * e, -100 + Math.sin(a) * sp * e * 0.6 + 400 * e * e, 1600 - S.hash(i + 7) * 600 * e); g.save(); g.translate(dx, dy); g.rotate(e * 8 + i); g.fillStyle = '#2a3036'; g.fillRect(-14 * dk, -10 * dk, 28 * dk, 20 * dk); g.restore(); } }
    const fly = ez(S.seg(lt, b, b + 0.7)); c3('student', lerp(0, 500, fly), 300 - Math.sin(fly * PI) * 120, lerp(1200, 900, fly), t, { move: fly < 0.1 ? 'interact' : fly < 0.9 ? 'hit' : 'death', turn: 0.4, ...GRN, shadow: fly > 0.9 });
    K.pop(lt, b, '255,240,220', 0.7, 0.5); return { bloom: 0.8, shadow: '#e8dcd0', vignette: 0.7, cover: 0 }; };
  shot('4.7', (S, t, u, s) => K.beats(S, t, s, [[null, boom]]));

  // ---------------------------------------------------------------- 4.8
  const survived = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 160; cam.z = lerp(700, 800, ez(lt / D)); lab(S, t, { power: 0.05 }); K.smoke(0, 260, 1300, t, 300, 'rgba(70,70,70,A)', 0.5); K.embers(t, 80, { x0: -800, x1: 800, y0: -400, y1: 300, z0: 1000, z1: 1800 });
    c3('student', 0, 300, 1250, t, { move: lt < D * 0.5 ? 'death' : 'kneel', turn: 0.3, ...LAMP }); return { bloom: 0.5, shadow: '#d8ccc0', vignette: 0.85, cover: 0 }; };
  const marked = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(1060, 1090, ez(lt / D)); g.fillStyle = '#07080a'; g.fillRect(0, 0, S.W, S.H);
    c3('bandaged', 0, 300, 1350, t, { move: 'hithead', turn: 0.1, ...LAMP, expr: 'sad' }); return { bloom: 0.5, vignette: 0.9, cover: 0 }; };
  const versions = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#1a1612'; g.fillRect(0, 0, S.W, S.H); const n = Math.min(3, Math.floor(lt / (D / 3)) + 1);
    for (let i = 0; i < n; i++) { const x = 260 + i * 480, y = 200, a = S.seg(lt, i * D / 3, i * D / 3 + 0.3); g.globalAlpha = a; g.fillStyle = '#f2ead8'; g.fillRect(x, y, 420, 560); g.save(); g.beginPath(); g.rect(x + 14, y + 14, 392, 532); g.clip(); g.fillStyle = ['#2a3a5a', '#3a2a2a', '#1a2a1a'][i]; g.fillRect(x, y, 420, 560);
      C2.draw(g, 'victorScarred', x + 210, y + 1180, 5, { view: 0.1, t: 0, light: [-0.6, -0.8], expr: ['stern', 'angry', 'sad'][i] }); g.strokeStyle = '#8a2020'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 180, y + 120); g.lineTo(x + 200 + i * 30, y + 260 + i * 40); if (i === 2) { g.moveTo(x + 150, y + 150); g.lineTo(x + 290, y + 300); } g.stroke(); g.restore(); g.globalAlpha = 1; }
    return { bloom: 0.3, shadow: '#f0e4d0', vignette: 0.6, cover: 0 }; };
  const perfection = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(1050, 1110, ez(lt / D)); g.fillStyle = '#06070a'; g.fillRect(0, 0, S.W, S.H);
    c3('bandaged', -80, 300, 1350, t, { move: 'idle', turn: 0.6, ...LAMP, expr: 'angry' }); return { bloom: 0.5, vignette: 0.9, cover: 0 }; };
  shot('4.8', (S, t, u, s) => K.beats(S, t, s, [[null, survived], ['but', marked], ['how', versions], ['artist', K.old('4.8o')], ['for', perfection], ['he', K.old('4.8o')]]));

  // ---------------------------------------------------------------- 4.9
  const expelled = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 600; K.room(-900, 900, -500, 300, 1700, '#3a3028', '#1a1612', { pool: 'rgba(255,220,170,0.2)' }); K.box(-500, 500, 160, 300, 1350, 1550, '#4a3020');
    c3('suitman', 0, 300, 1600, t, { move: 'pistol', turn: -0.9, ...LAMP, expr: 'stern' }); c3('bandaged', lerp(100, 900, ez(S.seg(lt, D * 0.4, D))), 300, 1150, t, { move: lt > D * 0.4 ? 'walk' : 'idle', turn: lt > D * 0.4 ? PI / 2 : -0.2, ...LAMP });
    return { bloom: 0.45, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  const rain = (S, t, n = 260) => { const g = S.g; g.strokeStyle = 'rgba(200,210,230,0.3)'; g.lineWidth = 1.2; for (let i = 0; i < n; i++) { const x = (S.hash(i) * S.W + t * 80) % S.W, y = (S.hash(i + 9) * S.H + t * 1100) % S.H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 26); g.stroke(); } };
  const blame = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(1060, 1100, ez(lt / D)); K.sky('#04060c', '#0c1220', '#141a26', { t }); K.ground(300, '#0c0e10');
    c3('bandaged', 0, 300, 1350, t, { move: 'idle', turn: 0.2, ...NIGHTL, expr: 'angry' }); rain(S, t); return { bloom: 0.4, shadow: '#c8d0dc', vignette: 0.85, cover: 0 }; };
  const window_ = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 200; cam.z = 300; cam.tilt = 0.22; K.sky('#04060c', '#0c1220', '#141a26', { t }); K.box(-1500, 1500, -2200, 300, 2600, 3000, '#2a2c32', { windows: [[0.45, 0.15, 260, 320, 1]] }); K.ground(300, '#0c0e10');
    const [wx, wy, wk] = P(-150, -1700, 2595); c3('reed', -20, -1350, 2650, t, { move: 'idle', turn: 0, key: ['#ffd890', 1.6, -1], rim: ['#ffe0a0', 2], amb: 0.2 });
    c3('bandaged', -300, 300, 1300, t, { move: 'idle', turn: PI - 0.3, ...NIGHTL }); rain(S, t); return { bloom: 0.45, shadow: '#c8d0dc', vignette: 0.85, cover: 0 }; };
  const enemy = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 300; K.sky('#04060c', '#0c1220', '#141a26', { t }); K.ground(300, '#0c0e10');
    c3('bandaged', 0, 300, lerp(1200, 2600, lt / D), t, { move: 'walk', turn: PI, ...NIGHTL, eyes: 0.6, eyeCol: '#7dffb0' }); rain(S, t); return { bloom: 0.45, shadow: '#c8d0dc', vignette: 0.85, cover: 0 }; };
  shot('4.9', (S, t, u, s) => K.beats(S, t, s, [[null, expelled], ['and', K.old('4.9o')], ['failure', blame, -0.5], ['richards', window_], ['from', enemy]]));

  // ---------------------------------------------------------------- 4.10
  const replay = (S, t, lt, D) => { const r = boom(S, 0, 0.6 + lt * 0.15, 2); S.g.fillStyle = 'rgba(200,200,200,0.35)'; S.g.globalCompositeOperation = 'saturation'; S.g.fillRect(0, 0, S.W, S.H); S.g.globalCompositeOperation = 'source-over'; return r; };
  const fork = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 50; cam.z = lerp(-200, 200, ez(lt / D)); cam.tilt = -0.05; K.sky('#0a0c14', '#1a2030', '#2a3040', { t, stars: 80 }); K.ground(300, '#14161a');
    const lit = S.plane(301, -100, 100, 1400, 6000, '#3a3a30'); const L1 = [[-60, 300, 1400], [60, 300, 1400], [1500, 300, 6000], [1100, 300, 6000]].map(([x, y, z]) => P(x, y, z)), L2 = [[-60, 300, 1400], [60, 300, 1400], [-1100, 300, 6000], [-1500, 300, 6000]].map(([x, y, z]) => P(x, y, z));
    [[L1, 'rgba(255,230,180,0.5)'], [L2, 'rgba(20,10,20,0.9)']].forEach(([q, col]) => { g.fillStyle = col; g.beginPath(); q.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill(); }); const [lx, ly] = P(1300, 100, 6000); S.glow(lx, ly, 400, 'rgba(255,230,180,A)', 0.6);
    const go = ez(S.seg(lt, D * 0.4, D)); c3('bandaged', lerp(0, -400, go), 300, lerp(1300, 2400, go), t, { move: go > 0 ? 'walk' : 'idle', turn: lerp(PI, PI + 0.4, go), ...NIGHTL }); return { bloom: 0.5, vignette: 0.85, cover: 0 }; };
  const mirrorReed = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#06070a'; g.fillRect(0, 0, S.W, S.H); const cx = S.W / 2 + 160, cy = S.CY - 40;
    g.fillStyle = '#c8c0b0'; g.beginPath(); g.ellipse(cx, cy, 250, 340, 0, 0, TAU); g.fill(); g.save(); g.beginPath(); g.ellipse(cx, cy, 230, 320, 0, 0, TAU); g.clip(); g.fillStyle = '#1a2230'; g.fillRect(cx - 260, cy - 340, 520, 680);
    const m = S.seg(lt, D * 0.3, D * 0.6); g.globalAlpha = 1 - m; C2.draw(g, 'victorScarred', cx, cy + 182 * 4.6 - 60, 4.6, { view: 0.1, t: 0, light: [-0.6, -0.8], expr: 'angry' }); g.globalAlpha = m; C2.draw(g, 'reed', cx, cy + 182 * 4.6 - 60, 4.6, { view: 0.1, t: 0, light: [0.6, -0.8], expr: 'neutral' }); g.restore(); g.globalAlpha = 1;
    C2.draw(g, 'victorScarred', S.W * 0.2, S.CY + 182 * 6 + 260, 6, { view: 0.6, face: 1, t, light: [-0.6, -0.8], expr: 'angry' }); return { bloom: 0.5, vignette: 0.9, cover: 0 }; };
  const future = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(600, 760, ez(lt / D)); K.sky('#0a0406', '#2a0c0c', '#5a2014', { t, clouds: 0.9 }); K.ground(300, '#120808');
    K.castle(0, -200, 6000, 2.6, '#1a1c20'); K.embers(t, 200, { x0: -1500, x1: 1500, y0: -1200, y1: 300, z0: 1000, z1: 4000 }); const m = S.seg(lt, 0.3, D * 0.8);
    c3('bandaged', 0, 300, 1500, t, { move: 'idle', turn: 0, ...NIGHTL, alpha: 1 - m }); c3('ruler', 0, 300, 1500, t, { move: 'idle', turn: 0, eyes: 0.9, wind: 1, key: ['#ff8050', 2, -1], rim: ['#7dffb0', 3], amb: 0.2, alpha: m });
    return { bloom: 0.65, shadow: '#e8c8c0', vignette: 0.85, cover: 0 }; };
  shot('4.10', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('4.10o')], ['not', replay], ['not', marked], ['choice', fork, -0.4], ['faced', mirrorReed], ['every', future]]));
})();
