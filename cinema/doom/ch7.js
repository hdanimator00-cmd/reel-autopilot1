// Chapter 7 "Doom against the world". The rival's allies are original power figures (stone, flame, shimmer), never costumes.
(() => {
  const { shot } = FILM, PI = Math.PI;
  const at = (s, f) => s.words[Math.min(s.words.length - 1, Math.floor(s.words.length * f))].start;
  const NIGHT = (S, t) => K.sky('#03050a', '#0a1020', '#1a1a2a', { stars: 220, t });
  const RIM = (c, i = 3.5) => ({ key: ['#ffffff', 0.6, -1], rim: [c, i], amb: 0.08 });
  function flameAura(S, x, y, z, t) { const [sx, sy, k] = S.P(x, y, z); S.glow(sx, sy - 90 * k, 260 * k, 'rgba(255,120,30,A)', 0.4); for (let i = 0; i < 6; i++) S.flame(sx + (i - 2.5) * 14 * k, sy - (30 + i * 26) * k, 22 * k, t, i); }
  function skyline(S, z = 7000) { for (let i = 0; i < 18; i++) K.tower(-5200 + i * 620, z + (i % 3) * 300, 420, 1400 + S.hash(i) * 2600, '#0e121a', i, 0.3); }

  // 7.1 two silhouettes face each other across a city skyline: the armoured king, and a tall scientist with three allies behind him
  shot('7.1o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 170; cam.z = lerp(250, 420, ez(u)); NIGHT(S, t); S.plane(300, -40000, 40000, S.cam.z + 30, 12000, '#06080c'); skyline(S, 5200);
    K.c3('ruler', -420, 300, 1050, t, { move: 'idle', turn: PI / 2, eyes: 0.9, wind: 1, ...RIM('#7dffb0') });
    K.crowd3([['stoneman', 620, 1500, { turn: -PI / 2 + 0.3 }], ['shimmer', 820, 1350, { turn: -PI / 2 + 0.2, seed: 2 }]], 300, t, RIM('#9ac8ff'));
    flameAura(S, 980, 300, 1650, t); K.c3('flameman', 980, 300, 1650, t, { move: 'idle', turn: -PI / 2, ...RIM('#ffb070'), alpha: 0.9 });
    K.c3('rival', 380, 300, 1080, t, { move: 'idle', turn: -PI / 2, ...RIM('#9ac8ff') }); return { bloom: 0.55, shadow: '#cdd4e0', vignette: 0.8 }; });

  // 7.2 fast montage: a skyscraper lifted into space; a time portal with a sailing ship inside; two figures with their shadows swapped
  shot('7.2o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S, a = at(s, 0.33), b = at(s, 0.66);
    if (t < a) { const k = (t - s.start) / (a - s.start); cam.y = 100; cam.z = 0; cam.tilt = lerp(0.1, 0.35, k); K.sky('#000000', '#06081a', '#2a3a6a', { stars: 300, t });
      const lift = ez(k) * 3000; K.tower(0, 4000, 900, 3800 + 0 * lift, '#2a3240', 3, 0.5); K.embers(t, 120, { x0: -800, x1: 800, y0: -lift, y1: 300 - lift, z0: 3600, z1: 4400 }, { col: 'rgba(200,220,255,A)' });
      g.fillStyle = `rgba(0,0,0,${0})`; const [, gy] = P(0, 300, 4000); g.save(); g.translate(0, -lift * 0.12); g.restore(); return { bloom: 0.5, shadow: '#cfd6e6', vignette: 0.8 }; }
    if (t < b) { g.fillStyle = '#04030a'; g.fillRect(0, 0, S.W, S.H); const cx = S.W / 2, cy = S.CY;
      for (let i = 0; i < 50; i++) { const a2 = i * 0.45 + t * 2, r = (i * 9 + t * 60) % 420; g.strokeStyle = `rgba(190,150,255,${0.5 * (1 - r / 420)})`; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r, a2, a2 + 1.1); g.stroke(); }
      g.save(); g.translate(cx + Math.sin(t) * 20, cy + 60); g.fillStyle = '#1a120c'; g.beginPath(); g.moveTo(-170, 0); g.lineTo(170, 0); g.lineTo(130, 60); g.lineTo(-130, 60); g.closePath(); g.fill(); g.fillRect(-6, -220, 10, 220); g.fillRect(-90, -170, 8, 170);
      g.fillStyle = '#d8d0b8'; g.beginPath(); g.moveTo(4, -210); g.quadraticCurveTo(90, -150, 4, -60); g.fill(); g.beginPath(); g.moveTo(-82, -160); g.quadraticCurveTo(-20, -110, -82, -60); g.fill(); g.restore(); S.glow(cx, cy, 520, 'rgba(170,120,255,A)', 0.35); return { bloom: 0.6, vignette: 0.85 }; }
    cam.y = 150; cam.z = 200; K.sky('#2a2a34', '#3a3a44', '#4a4a54'); K.ground(300, '#5a5a62');
    const sh = (x, z, kind) => { const [sx, sy, k] = P(x, 300, z); g.save(); g.translate(sx, sy); g.transform(1, 0, -1.4, 0.35, 0, 0); g.fillStyle = 'rgba(0,0,0,0.55)';
      if (kind === 'ruler') { g.beginPath(); g.moveTo(-60 * k, 0); g.lineTo(-90 * k, -520 * k); g.quadraticCurveTo(0, -640 * k, 90 * k, -520 * k); g.lineTo(60 * k, 0); g.fill(); } else { g.fillRect(-30 * k, -560 * k, 60 * k, 560 * k); g.beginPath(); g.arc(0, -590 * k, 34 * k, 0, PI * 2); g.fill(); } g.restore(); };
    sh(-500, 1400, 'rival'); sh(500, 1400, 'ruler');
    K.c3('ruler', -500, 300, 1400, t, { move: 'idle', turn: 0.4, eyes: 0.5, key: ['#ffffff', 2, 1], rim: ['#7dffb0', 2], amb: 0.4 }); K.c3('rival', 500, 300, 1400, t, { move: 'idle', turn: -0.4, key: ['#ffffff', 2, 1], rim: ['#9ac8ff', 2], amb: 0.4 });
    return { bloom: 0.3, shadow: '#e0e0e6', vignette: 0.7 }; });

  // 7.3 he stands over a chessboard, one move from winning, but looks up at his opponent's empty chair instead of the board
  shot('7.3o', (S, t, u) => { const { cam, lerp, ez, g, P } = S; cam.y = 80; cam.z = lerp(250, 400, ez(u)); K.room(-1000, 1000, -700, 300, 1800, '#141818', '#0a0c0c', { tex: S.STONE, texA: 0.4 });
    K.box(-260, 260, 160, 300, 900, 1300, '#2a1e14'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) K.quad([[-240 + c * 60, 158, 920 + r * 48], [-180 + c * 60, 158, 920 + r * 48], [-180 + c * 60, 158, 968 + r * 48], [-240 + c * 60, 158, 968 + r * 48]], (r + c) % 2 ? '#d8d0c0' : '#1a1614');
    for (let i = 0; i < 9; i++) { const [px, py, pk] = P(-200 + S.hash(i) * 400, 158, 950 + S.hash(i + 3) * 320); g.fillStyle = i % 2 ? '#e8e0d0' : '#101010'; g.beginPath(); g.moveTo(px - 12 * pk, py); g.lineTo(px - 6 * pk, py - 50 * pk); g.arc(px, py - 56 * pk, 9 * pk, 0, PI * 2); g.lineTo(px + 12 * pk, py); g.fill(); }
    K.box(-120, 120, 60, 300, 1450, 1560, '#2a2420'); K.box(-120, 120, -260, 60, 1540, 1560, '#2a2420');
    K.c3('ruler', 0, 300, 760, t, { move: 'idle', turn: PI, eyes: 0.6, key: ['#7dffb0', 1.4, 1], rim: ['#7dffb0', 3], amb: 0.12 }); const [lx, ly, lk] = P(0, -500, 1100); S.glow(lx, ly, 1200 * lk, 'rgba(200,230,220,A)', 0.2);
    return { bloom: 0.45, shadow: '#cfdcd6', vignette: 0.85 }; });

  // 7.4 he crackles with silver cosmic energy; then a patchwork planet of mismatched lands, and him glowing gold above it
  shot('7.4o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, a = at(s, 0.5);
    if (t < a) { cam.y = 150; cam.z = lerp(300, 500, ez((t - s.start) / (a - s.start))); NIGHT(S, t); K.ground(300, '#0a0a10');
      K.c3('ruler', 0, 300, 900, t, { move: 'spell', turn: 0, eyes: 1, key: ['#e0e8ff', 2.6, 1], rim: ['#ffffff', 5], amb: 0.2 });
      g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const [sx, sy] = S.P(0, 120, 900); let x = sx, y = sy; g.strokeStyle = `rgba(220,230,255,${0.5 + 0.5 * S.hash(Math.floor(t * 12) + i)})`; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 7; k++) { x += (S.hash(i * 7 + k + Math.floor(t * 10)) - 0.5) * 140; y += (S.hash(i * 3 + k + Math.floor(t * 10)) - 0.6) * 120; g.lineTo(x, y); } g.stroke(); } g.restore();
      const [sx, sy] = S.P(0, 120, 900); S.glow(sx, sy, 600, 'rgba(210,225,255,A)', 0.45); return { bloom: 0.7, shadow: '#d8e0ee', vignette: 0.8 }; }
    g.fillStyle = '#02030a'; g.fillRect(0, 0, S.W, S.H); K.sky('#000000', '#020410', '#060a1a', { stars: 300, t }); const cx = S.W / 2, cy = S.CY + 260, R = 420;
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.clip(); const cols = ['#5a7a3a', '#c8a060', '#e8eef4', '#3a6a8a', '#8a3a2a', '#4a4a5a', '#2a5a3a'];
    for (let i = 0; i < 26; i++) { g.fillStyle = cols[i % cols.length]; g.beginPath(); for (let j = 0; j < 6; j++) { const a2 = j / 6 * PI * 2; g.lineTo(cx + (S.hash(i) - 0.5) * 2 * R + Math.cos(a2) * 140, cy + (S.hash(i + 30) - 0.5) * 2 * R + Math.sin(a2) * 120); } g.fill(); }
    const sh = g.createRadialGradient(cx - R * 0.4, cy - R * 0.5, R * 0.2, cx, cy, R); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.75)'); g.fillStyle = sh; g.fillRect(cx - R, cy - R, 2 * R, 2 * R); g.restore();
    S.cam.y = 150; S.cam.z = 0; S.glow(cx, S.CY - 220, 500, 'rgba(255,210,110,A)', 0.6); K.c3('godking', 0, -60, 900, t, { move: 'idle', turn: 0, eyes: 0.8, key: ['#ffd890', 2.8, 1], rim: ['#ffe8a0', 5], amb: 0.4, shadow: false });
    return { bloom: 0.7, shadow: '#e8dcc8', vignette: 0.75 }; });

  // 7.5 the golden glow flickers and drains away; reflected in the metal mask, for a moment, is the small boy in the snow
  shot('7.5o', (S, t, u) => { const { ez, g, lerp } = S, drain = ez(S.seg(u, 0, 0.45)), refl = S.seg(u, 0.5, 0.65) * (1 - S.seg(u, 0.85, 0.98)); g.fillStyle = '#030303'; g.fillRect(0, 0, S.W, S.H);
    const cx = S.W / 2, cy = S.CY, sc = lerp(9.4, 10.4, ez(u)); S.glow(cx, cy - 60, 900, 'rgba(255,200,90,A)', 0.55 * (1 - drain) * (0.7 + 0.3 * Math.sin(t * 20)));
    // the power drains away from him as golden sparks; his eyes fade from gold to a dim green
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const ph = (S.hash(i) + t * 0.25) % 1, a = (1 - ph) * (1 - drain * 0.7); g.fillStyle = `rgba(255,${190 + i % 40},90,${a * 0.8})`; const r = 160 + ph * 700, an = S.hash(i + 3) * PI * 2; g.beginPath(); g.arc(cx + Math.cos(an) * r, cy - 80 + Math.sin(an) * r * 0.7 - ph * 120, 2 + S.hash(i + 7) * 3, 0, PI * 2); g.fill(); } g.restore();
    C2.draw(g, 'ruler', cx, cy + 182 * sc - 130, sc, { view: 0.12, t, light: [0.6 - drain * 1.2, -0.8], rim: drain < 0.5 ? 'rgba(255,214,140,0.8)' : 'rgba(125,255,176,0.5)', eyes: 0.95 - drain * 0.55, eyeCol: drain < 0.5 ? '#ffe090' : '#7dffb0' });
    const sh = g.createLinearGradient(0, 0, S.W, 0); sh.addColorStop(0, `rgba(0,0,0,${0.15 + drain * 0.5})`); sh.addColorStop(0.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, `rgba(0,0,0,${0.3 + drain * 0.4})`); g.fillStyle = sh; g.fillRect(0, 0, S.W, S.H);
    if (refl > 0) S.glow(cx - 120, cy - 60, 200, 'rgba(200,215,240,A)', 0.25 * refl);
    return { bloom: 0.55, vignette: 0.85, cover: 'soft' }; });

  // 7.6 a stone circle at night under a full moon; he stands alone as the great red shadow rises in front of him
  shot('7.6o', (S, t, u) => { const { cam, lerp, ez } = S, rise = S.seg(u, 0.1, 0.6); cam.y = 160; cam.z = lerp(-300, 200, ez(u)); K.sky('#04060c', '#0c1222', '#1a1e2e', { stars: 160, t, moon: [S.W * 0.78, S.BAR + 130, 60] });
    K.ground(300, '#0e1010'); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, x = Math.cos(a) * 900, z = 1700 + Math.sin(a) * 500; K.box(x - 70, x + 70, -220, 300, z, z + 60, '#3a3c40'); }
    K.demon(0, 300, 2500, t, 1.3 * (0.3 + 0.7 * rise), rise); K.c3('ruler', 0, 300, 1100, t, { move: 'idle', turn: PI, eyes: 0.8, key: ['#ff5030', 1.5 * rise + 0.4, 1], rim: ['#ff3a20', 2 + 3 * rise], amb: 0.1 });
    return { bloom: 0.6, shadow: '#e4cec8', vignette: 0.85 }; });

  // 7.7 he and a caped sorcerer descend into a burning underworld; a woman's spirit rises into light, then turns her face away
  shot('7.7o', (S, t, u) => { const { cam, lerp, ez, g } = S, rise = ez(S.seg(u, 0.35, 0.8)), away = S.seg(u, 0.75, 0.95); cam.y = 140; cam.z = lerp(300, 450, ez(u)); K.sky('#2a0604', '#6a1408', '#c83a10');
    K.ridge(9000, 300, 1800, 3, '#1a0402', { sharp: 1 }); K.ground(300, '#1a0804'); K.embers(t, 260, { x0: -2500, x1: 2500, y0: -1500, y1: 300, z0: 600, z1: 5000 }, { col: 'rgba(255,120,40,A)' });
    for (let i = 0; i < 7; i++) { const [fx, fy, fk] = S.P(-2400 + i * 800, 300, 3000 + (i % 2) * 800); S.flame(fx, fy, 160 * fk, t, i); }
    K.c3('ruler', -300, 300, 1000, t, { move: 'idle', turn: PI - 0.3, eyes: 0.6, key: ['#ff7a30', 2.2, 1], rim: ['#ff9a40', 3], amb: 0.15 }); K.c3('sorcerer', 280, 300, 1050, t, { move: 'spell', turn: PI + 0.3, key: ['#ff7a30', 2.2, -1], rim: ['#ffd08a', 3], amb: 0.15 });
    const [sx, sy] = S.P(0, 300 - rise * 900, 2200); S.glow(sx, sy - 140, 600, 'rgba(255,240,210,A)', 0.6 * rise);
    if (rise > 0) K.c3('cynthia', 0, 300 - rise * 900, 2200, t, { id: 'spirit', move: 'idle', turn: lerp(0, PI * 0.9, away), key: ['#fff4e0', 3, 1], rim: ['#ffffff', 5], amb: 0.8, alpha: 0.75, shadow: false });
    return { bloom: 0.7, shadow: '#f2d8c8', vignette: 0.8 }; });

  // 7.8 he stands alone at the edge of the underworld, watching a point of light rise out of sight; he does not move
  shot('7.8o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 180; cam.z = lerp(120, 240, ez(u)); K.sky('#1a0402', '#4a0e06', '#8a2a0a'); K.ground(300, '#120402');
    K.embers(t, 140, { x0: -2000, x1: 2000, y0: -1200, y1: 300, z0: 1500, z1: 5000 }, { col: 'rgba(255,110,40,A)' }); const [lx, ly] = [S.W / 2 + 120, lerp(S.CY - 60, S.BAR - 40, ez(u))]; S.glow(lx, ly, 160, 'rgba(255,250,230,A)', 0.9);
    K.c3('ruler', -120, 300, 760, 0, { move: 'idle', turn: PI, eyes: 0.4, key: ['#ff7a30', 1, 1], rim: ['#ff9a40', 3], amb: 0.1 }); return { bloom: 0.6, shadow: '#e8d0c4', vignette: 0.85 }; });

  // 7.9 stars going out one by one; from the darkness a single world forms, and above it a figure in white armour on a towering throne
  shot('7.9o', (S, t, u) => { const { g, ez, lerp } = S; g.fillStyle = '#000'; g.fillRect(0, 0, S.W, S.H); const out = S.seg(u, 0, 0.45), form = ez(S.seg(u, 0.4, 0.8));
    for (let i = 0; i < 300; i++) if (S.hash(i * 7) > out) { g.fillStyle = '#e8f0ff'; g.fillRect(S.hash(i) * S.W, S.BAR + S.hash(i + 9) * S.PH, 1.8, 1.8); }
    if (form > 0) { const cx = S.W / 2, cy = S.H - S.BAR + 520, R = 900 * form; const gr = g.createRadialGradient(cx, cy - R * 0.6, R * 0.2, cx, cy, R); gr.addColorStop(0, '#6a7a5a'); gr.addColorStop(1, '#0a0e12'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.fill();
      S.glow(cx, S.CY - 160, 500, 'rgba(255,240,200,A)', 0.4 * form); g.fillStyle = '#d8d4c8'; g.beginPath(); g.moveTo(cx - 70, S.CY + 160); g.lineTo(cx - 50, S.CY - 230); g.lineTo(cx, S.CY - 300); g.lineTo(cx + 50, S.CY - 230); g.lineTo(cx + 70, S.CY + 160); g.closePath(); g.globalAlpha = form; g.fill(); g.globalAlpha = 1;
      S.cam.y = 150; S.cam.z = 0; K.c3('godking', 0, -10, 1400, t, { move: 'sit', turn: 0, eyes: form, key: ['#fff0d0', 2.5, 1], rim: ['#ffffff', 4], amb: 0.5, shadow: false, alpha: form }); }
    return { bloom: 0.6, vignette: 0.85 }; });

  // 7.10 the white-armoured figure on his throne, a vast kneeling crowd below; close on his hand, gripping the armrest too tightly
  shot('7.10o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, a = at(s, 0.6);
    if (t < a) { cam.y = 60; cam.z = lerp(-600, -200, ez((t - s.start) / (a - s.start))); cam.tilt = 0.12; K.sky('#6a6458', '#9a9282', '#b8ae9c'); K.ground(300, '#7a7262');
      K.box(-260, 260, -900, 300, 2900, 3100, '#a8a294'); K.box(-120, 120, -1500, -900, 3000, 3100, '#b8b2a4'); K.c3('godking', 0, -900, 2980, t, { move: 'sit', turn: 0, eyes: 0.8, key: ['#fff0d0', 2, -1], rim: ['#ffe0a0', 3], amb: 0.6 });
      const list = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) list.push(['villager', -1600 + c * 400 + (r % 2) * 200, 1200 + r * 380, { move: 'crouch', turn: PI, seed: r * 9 + c }]);
      K.crowd3(list.sort((p, q) => q[2] - p[2]), 300, t, { key: ['#fff0d0', 1.6, -1], rim: ['#ffffff', 1.4], amb: 0.5 }); return { bloom: 0.3, shadow: '#f4efe6', vignette: 0.65 }; }
    g.fillStyle = '#4a463e'; g.fillRect(0, 0, S.W, S.H); const k = ez((t - a) / (s.start + 14 - a)); g.fillStyle = '#6a645a'; g.fillRect(0, S.CY + 40, S.W, 200);
    const grip = 0.5 + 0.5 * Math.sin(t * 9) * k; g.save(); g.translate(S.W / 2, S.CY + 10); g.scale(1.6, 1.6); const gr = g.createLinearGradient(-120, -60, 120, 60); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#c8ccd2'); gr.addColorStop(1, '#7a7e84');
    g.fillStyle = gr; g.beginPath(); g.roundRect(-140, -50, 230, 90, 30); g.fill(); [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.roundRect(-120 + i * 52, 10 - grip * 4, 40, 70 + grip * 6, 14); g.fill(); }); g.restore();
    return { bloom: 0.2, shadow: '#f2ede4', vignette: 0.75 }; });

  // 7.11 the white-armoured figure and the scientist face to face in an empty hall; close on the mask; a long pause
  shot('7.11o', (S, t, u) => { const { cam, lerp, ez } = S, k = ez(u); cam.y = 150 - 20 * k; cam.z = lerp(0, 760, k); cam.x = lerp(0, -160, k); K.room(-1200, 1200, -900, 300, 2400, '#6a665e', '#4a463e');
    const [lx, ly, lk] = S.P(0, -700, 2300); S.glow(lx, ly, 900 * lk, 'rgba(255,250,240,A)', 0.18);
    K.c3('godking', -260, 300, 1150, t, { move: 'idle', turn: PI / 2, eyes: 0.6, key: ['#fff8ec', 2, 1], rim: ['#ffffff', 2], amb: 0.6 }); K.c3('rival', 260, 300, 1150, t, { move: 'idle', turn: -PI / 2, key: ['#fff8ec', 2, 1], rim: ['#ffffff', 2], amb: 0.6 });
    return { bloom: 0.25, shadow: '#efe9e0', vignette: 0.7 }; });
})();

// ================================================================ chapter 7, animated
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2, c3 = K.c3, crowd = K.crowd3;
  const DOOM = { eyes: 0.9, wind: 1 }, NIGHTL = { key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 }, GRN = { key: ['#7dffb0', 1.8, 1], rim: ['#9affc8', 2.6], amb: 0.25 }, RED = { key: ['#ff5040', 1.8, 1], rim: ['#ff8060', 2.6], amb: 0.25 }, DAY = { key: ['#fff0d8', 1.6, -1], rim: ['#fff4e0', 2], amb: 0.6 }, GOLD = { key: ['#ffe0a0', 2, -1], rim: ['#fff0c0', 3], amb: 0.5 };
  const space = (S, t, o = {}) => { const g = S.g; g.fillStyle = '#020308'; g.fillRect(0, 0, S.W, S.H); for (let i = 0; i < 260; i++) { g.globalAlpha = 0.3 + S.hash(i + 2) * 0.7; g.fillStyle = '#e8f0ff'; g.fillRect((S.hash(i) * S.W - S.cam.x * 0.05 + S.W) % S.W, S.hash(i + 9) * S.H, 1.6, 1.6); } g.globalAlpha = 1;
    S.glow(S.W * 0.3, S.H * 0.3, 700, o.neb || 'rgba(120,80,200,A)', 0.25); S.glow(S.W * 0.75, S.H * 0.7, 600, o.neb2 || 'rgba(60,120,200,A)', 0.2); };
  const night = (S, t) => { K.sky('#04060c', '#0c1424', '#1a2236', { t, stars: 100, clouds: 0.5 }); K.ground(300, '#14161a'); for (let i = 0; i < 7; i++) K.box(-3200 + i * 1000, -2500 + i * 1000, -2200 - (i % 3) * 700, 300, 4200, 4600, '#1e2430', { windows: [[0.2, 0.2, 140, 200, 1], [0.6, 0.4, 140, 200, i % 2], [0.3, 0.7, 140, 200, 1]] }); };

  // ---------------------------------------------------------------- 7.1
  const team = (S, t, lt, D) => { const { cam, lerp, ez, P } = S; cam.y = 170; cam.z = lerp(400, 600, ez(lt / D)); cam.tilt = -0.04; night(S, t);
    const [fx, fy, fk] = P(560, 160, 1500); S.glow(fx, fy, 260 * fk, 'rgba(255,140,50,A)', 0.8); S.flame(fx, fy + 90 * fk, 90 * fk, t, 2);
    crowd([['reed', -120, 1400, { move: 'idle', turn: 0.2 }], ['sue', -380, 1500, { move: 'idle', turn: 0.4 }], ['stoneman', 220, 1450, { move: 'idle', turn: -0.3 }], ['flameman', 560, 1500, { move: 'spell', turn: -0.4, y: 300 - 40 * Math.sin(t * 2) - 60 }]], 300, t, { key: ['#a0c0ff', 1.8, -1], rim: ['#c8d8ff', 2.6], amb: 0.4 });
    return { bloom: 0.6, shadow: '#cdd4e0', vignette: 0.75, cover: 0 }; };
  const brawl = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, hits = [0.3, 1.1, 1.9, 2.7]; cam.x = lerp(-200, 200, ez(lt / D)); cam.y = 150; cam.z = 500; K.shake(lt, hits, 22); night(S, t);
    const k = Math.min(3, Math.floor(lt / (D / 4))), dx = -350, dz = 1500; c3('ruler', dx, 300, dz, t, { ...DOOM, move: k % 2 ? 'push' : 'spell', turn: PI / 2, ...GRN });
    const tg = [['stoneman', 'hit'], ['flameman', 'spell'], ['reed', 'run'], ['sue', 'spell']][k]; const x = 350 - S.seg(lt, k * D / 4, k * D / 4 + 0.4) * 120; c3(tg[0], x, tg[0] === 'flameman' ? 220 : 300, dz, t, { move: tg[1], turn: -PI / 2, key: ['#a0c0ff', 1.8, -1], rim: ['#c8d8ff', 2.4], amb: 0.4 });
    const [a, b] = P(dx + 120, 140, dz), [c, d] = P(x - 60, 150, dz); if ((lt % (D / 4)) < 0.35) K.bolt(g, a, b, c, d, Math.floor(t * 20), 6, '#e8fff0', '#60ffa0'); if (k === 1) { const [fx, fy] = P(x, 120, dz); S.glow(fx, fy, 200, 'rgba(255,140,50,A)', 0.9); }
    hits.forEach((h) => K.pop(lt, h, '220,255,230', 0.18)); return { bloom: 0.65, shadow: '#cdd4e0', vignette: 0.7, cover: 0 }; };
  shot('7.1', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.1o')], ['reed', team], ['rivalry', brawl, -0.5]]));

  // ---------------------------------------------------------------- 7.2
  const liftoff = (S, t, lt, D) => { const { cam, lerp, ez, P } = S, up = Math.pow(S.seg(lt, 0.2, D), 1.6) * 6000; cam.y = lerp(100, -600, ez(lt / D)); cam.z = 0; cam.tilt = lerp(0.05, 0.35, ez(lt / D)); K.shake(lt, [0.2], 18 * (1 - S.seg(lt, 0.5, 2)));
    K.sky('#02040a', '#0a1430', '#1a2a50', { t, stars: 200 }); K.ground(300, '#10141c'); K.box(-300, 300, -2400 - up, 300 - up, 3000, 3300, '#2a3850', { windows: [[0.2, 0.1, 80, 120, 1], [0.6, 0.3, 80, 120, 1], [0.3, 0.6, 80, 120, 1], [0.7, 0.8, 80, 120, 1]] });
    const [fx, fy, fk] = P(0, 300 - up, 3000); S.flame(fx, fy + 20, 160 * fk, t, 9); S.glow(fx, fy, 900 * fk, 'rgba(255,160,80,A)', 0.8); K.smoke(0, 260, 3100, t, 500, 'rgba(90,90,100,A)', 0.5); return { bloom: 0.65, vignette: 0.75, cover: 0 }; };
  const timeWarp = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#04020a'; g.fillRect(0, 0, S.W, S.H); const cx = S.W / 2, cy = S.CY;
    for (let i = 0; i < 40; i++) { const r = ((i * 40 + lt * 300) % 1600); g.strokeStyle = `rgba(${150 + i * 2},120,255,${0.5 * (1 - r / 1600)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy, r, r * 0.6, lt + i * 0.2, 0, TAU); g.stroke(); }
    ['reed', 'sue', 'stoneman', 'flameman'].forEach((n, i) => { const a = lt * 2 + i * PI / 2, r = 260 + Math.sin(lt * 3) * 40; g.save(); g.globalAlpha = 0.85; C2.draw(g, n, cx + Math.cos(a) * r * 1.6, cy + Math.sin(a) * r * 0.6 + 120, 0.9, { view: 0.3, t, light: [0, -1], rim: 'rgba(200,180,255,0.7)', pose: { lean: Math.sin(a) } }); g.restore(); });
    return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  const swap = (S, t, lt, D) => { const { cam, g, P } = S; cam.y = 150; cam.z = 700; g.fillStyle = '#06060a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a0a0e'); const m = S.seg(lt, D * 0.3, D * 0.6);
    const [a, b] = P(-300, 130, 1400), [c, d] = P(300, 130, 1400); if (m > 0 && m < 1) for (let i = 0; i < 2; i++) K.bolt(g, a, b, c, d, Math.floor(t * 15) + i * 9, 4, '#ffffff', i ? '#80b0ff' : '#60ffa0');
    c3(m < 0.5 ? 'ruler' : 'reed', -300, 300, 1400, t, { move: m > 0 && m < 1 ? 'hit' : 'idle', turn: PI / 2, ...(m < 0.5 ? GRN : { key: ['#80b0ff', 1.8, -1], rim: ['#a0c8ff', 2.4], amb: 0.3 }) });
    c3(m < 0.5 ? 'reed' : 'ruler', 300, 300, 1400, t, { move: m > 0 && m < 1 ? 'hit' : 'idle', turn: -PI / 2, ...(m < 0.5 ? { key: ['#80b0ff', 1.8, 1], rim: ['#a0c8ff', 2.4], amb: 0.3 } : GRN) }); K.pop(lt, D * 0.45, '255,255,255', 0.4); return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  const plans = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(600, 700, ez(lt / D)); K.room(-1000, 1000, -700, 300, 1800, '#0e1a22', '#080c10', { tex: S.STONE, texA: 0.3 });
    const [px, py, pk] = P(0, 150, 1250); g.fillStyle = '#0a2a4a'; g.fillRect(px - 260 * pk, py - 20 * pk, 520 * pk, 60 * pk); g.strokeStyle = 'rgba(160,220,255,0.8)'; g.lineWidth = 1.5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(px - 240 * pk + i * 60 * pk, py - 10 * pk); g.lineTo(px - 200 * pk + i * 60 * pk, py + 30 * pk); g.stroke(); }
    for (let i = 0; i < 5; i++) { const [hx, hy] = P(-300 + i * 150, -150 - Math.sin(t * 2 + i) * 40, 1350); g.strokeStyle = 'rgba(125,255,176,0.7)'; g.strokeRect(hx - 40, hy - 30, 80, 60); S.glow(hx, hy, 60, 'rgba(90,255,160,A)', 0.4); }
    c3('ruler', 0, 300, 1400, t, { ...DOOM, move: 'interact', turn: PI, ...GRN }); return { bloom: 0.6, vignette: 0.8, cover: 0 }; };
  const fails = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, b = 0.4; cam.y = 150; cam.z = 500; K.shake(lt, [b], 26); night(S, t); if (lt > b) { const [ex, ey] = P(-200, 0, 1800); S.glow(ex, ey, 600, 'rgba(255,150,70,A)', K.kick(lt, b, 0.8)); K.smoke(-200, 200, 1800, t, 300, 'rgba(80,70,60,A)', 0.5); }
    c3('ruler', -300, 300, 1400, t, { ...DOOM, move: lt < b + 0.5 ? 'hit' : 'kneel', turn: PI / 2, ...GRN }); c3('reed', 350, 300, 1450, t, { move: 'idle', turn: -PI / 2, key: ['#80b0ff', 1.8, -1], rim: ['#a0c8ff', 2.4], amb: 0.35, expr: 'warm' }); return { bloom: 0.6, shadow: '#cdd4e0', vignette: 0.75, cover: 0 }; };
  shot('7.2', (S, t, u, s) => K.beats(S, t, s, [[null, liftoff], ['he', timeWarp], ['he', swap], ['every', plans], ['every', fails]]));

  // ---------------------------------------------------------------- 7.3
  const chess = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#060808'; g.fillRect(0, 0, S.W, S.H); const cx = S.W / 2, cy = S.CY + 140;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { const x = cx - 560 + c * 140 + r * 20, y = cy - 120 + r * 50; g.fillStyle = (r + c) % 2 ? '#d8d0c0' : '#2a2a2e'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 140, y); g.lineTo(x + 160, y + 50); g.lineTo(x + 20, y + 50); g.closePath(); g.fill(); }
    const mv = S.ez(S.seg(lt, 0.3, D * 0.7)); g.fillStyle = '#1a3a2a'; g.beginPath(); g.ellipse(cx - 200 + mv * 280, cy - 20 - Math.sin(mv * PI) * 120, 26, 60, 0, 0, TAU); g.fill(); S.glow(cx - 200 + mv * 280, cy - 60 - Math.sin(mv * PI) * 120, 100, 'rgba(90,255,160,A)', 0.5);
    g.fillStyle = '#e8e4dc'; g.beginPath(); g.ellipse(cx + 260, cy + 40, 26, 60, 0, 0, TAU); g.fill(); K.hand(g, cx - 200 + mv * 280, cy - 120 - Math.sin(mv * PI) * 120, 1.2, PI, '#6a7078', { curl: 0.7, sleeve: '#1e4a2a' }); return { bloom: 0.5, vignette: 0.85, cover: 0 }; };
  const stage = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(300, 500, ez(lt / D)); g.fillStyle = '#04040a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a0a0e');
    const [sx, sy] = P(-300, -1500, 1600), [tx, ty] = P(-300, 300, 1600); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(sx, sy, tx, ty); gr.addColorStop(0, 'rgba(255,240,210,0.05)'); gr.addColorStop(1, 'rgba(255,240,210,0.35)'); g.fillStyle = gr; g.beginPath(); g.moveTo(sx - 20, sy); g.lineTo(tx - 260, ty); g.lineTo(tx + 260, ty); g.lineTo(sx + 20, sy); g.fill(); g.restore();
    c3('ruler', -300, 300, 1600, t, { ...DOOM, move: 'talk', turn: PI / 2 - 0.3, key: ['#fff0d8', 2, -1], rim: ['#ffffff', 3], amb: 0.4 }); c3('reed', 500, 300, 1200, t, { move: 'idle', turn: -PI / 2 - 0.2, key: ['#80a0d0', 1, 1], amb: 0.15 }); return { bloom: 0.6, vignette: 0.85, cover: 0 }; };
  const opening = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, br = S.seg(lt, D * 0.5, D * 0.6); cam.y = 150; cam.z = lerp(800, 900, ez(lt / D)); night(S, t);
    const [dx, dy, dk] = P(-200, 300, 1500), r = 330 * dk; if (br < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(125,255,176,${0.7 * (1 - br)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(dx, dy - r * 0.2, r * 1.1, r * 1.25, 0, PI, 0); g.stroke(); g.restore(); }
    if (br > 0) for (let i = 0; i < 12; i++) { const a = S.hash(i) * PI + PI, e = br * 200 + (lt - D * 0.6) * 300; g.fillStyle = 'rgba(160,255,200,0.7)'; g.fillRect(dx + Math.cos(a) * (r + e), dy - r * 0.2 + Math.sin(a) * (r + e), 8, 3); }
    c3('ruler', -200, 300, 1500, t, { ...DOOM, move: br > 0 ? 'hit' : 'spell', turn: PI / 2, ...GRN }); c3('reed', 200, 300, 1500, t, { move: 'interact', turn: -PI / 2, key: ['#80b0ff', 1.8, -1], rim: ['#a0c8ff', 2.4], amb: 0.35 }); K.pop(lt, D * 0.5, '200,255,220', 0.3); return { bloom: 0.6, shadow: '#cdd4e0', vignette: 0.75, cover: 0 }; };
  shot('7.3', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.3o')], ['doom', chess], ['he', stage], ['again', opening]]));

  // ---------------------------------------------------------------- 7.4
  const ascend = (S, t, lt, D) => { const { cam, lerp, ez, g } = S, k = ez(lt / D); cam.y = 150; cam.z = 700; space(S, t); g.fillStyle = `rgba(40,70,120,${0.6 * (1 - k)})`; g.fillRect(0, 0, S.W, S.H); for (let i = 0; i < 12; i++) { const y = ((S.hash(i) * S.H + lt * 900) % (S.H + 400)) - 200; S.glow(S.hash(i + 3) * S.W, y, 200, 'rgba(220,230,255,A)', 0.25 * (1 - k)); }
    c3('ruler', 0, 300 - k * 80, 1400, t, { ...DOOM, move: 'spell', turn: 0.1, key: ['#c8d8ff', 1.8, -1], rim: ['#ffffff', 3], amb: 0.45, shadow: false }); return { bloom: 0.6, vignette: 0.75, cover: 0 }; };
  const surfer = (S, t, lt, D) => { const { cam, g, P } = S; cam.y = 150; cam.z = 600; space(S, t); const drain = S.seg(lt, 0.3, D * 0.9);
    c3('herald', 380, 200 + drain * 200, 1500, t, { move: drain > 0.7 ? 'hit' : 'spell', turn: -PI / 2, key: ['#e0e8ff', 2, -1], rim: ['#ffffff', 4], amb: 0.6, shadow: false, alpha: 1 - drain * 0.4 });
    c3('ruler', -380, 300, 1500, t, { ...DOOM, move: 'push', turn: PI / 2, key: ['#d8e4ff', 2, -1], rim: ['#ffffff', 2 + drain * 4], amb: 0.3 + drain * 0.4, shadow: false });
    const [a, b] = P(280, 110 + drain * 200, 1500), [c, d] = P(-260, 140, 1500); for (let i = 0; i < 3; i++) K.bolt(g, a, b, c, d, Math.floor(t * 12) + i * 5, 4, '#ffffff', '#c8d8ff'); return { bloom: 0.75, vignette: 0.8, cover: 0 }; };
  const allPower = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(400, 200, ez(lt / D)); space(S, t, { neb: 'rgba(255,200,120,A)' }); const [px, py] = P(0, 1600, 4000); g.save(); g.translate(px, py); g.scale(1, 0.5); S.glow(0, 0, 900, 'rgba(120,160,220,A)', 0.4); g.restore();
    const up = ez(S.seg(lt, 0, D)); c3('ruler', 0, 300 - up * 260, 1300, t, { ...DOOM, move: 'spell', turn: 0, key: ['#fff0c0', 2.2, -1], rim: ['#fff8e0', 5], amb: 0.6, shadow: false, eyes: 1 }); const [hx, hy] = P(0, 300 - up * 260 - 120, 1300);
    S.glow(hx, hy, 200 + up * 700, 'rgba(255,230,160,A)', 0.6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.4; K.bolt(g, hx, hy, hx + Math.cos(a) * (300 + up * 600), hy + Math.sin(a) * (200 + up * 400), i * 3 + Math.floor(t * 6), 3, '#fffbe8', '#ffc860'); } return { bloom: 0.8, vignette: 0.75, cover: 0 }; };
  shot('7.4', (S, t, u, s) => K.beats(S, t, s, [[null, ascend], ['stole', surfer, -0.4], ['years', K.old('7.4o')], ['he', allPower]]));

  // ---------------------------------------------------------------- 7.5
  const leaking = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 160; cam.z = lerp(900, 980, ez(lt / D)); g.fillStyle = '#05050a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a0a0e');
    c3('ruler', 0, 300, 1400, t, { ...DOOM, move: 'kneel', turn: 0.2, key: ['#ffe0a0', 1.6 * (1 - S.seg(lt, 0, D)), -1], rim: ['#ffe8c0', 3], amb: 0.25, eyes: 0.9 - S.seg(lt, 0, D) * 0.6 });
    const [hx, hy] = P(0, 180, 1400); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 60; i++) { const ph = (S.hash(i) + lt * 0.6) % 1; g.fillStyle = `rgba(255,220,140,${(1 - ph) * 0.8})`; g.beginPath(); g.arc(hx + (S.hash(i + 2) - 0.5) * 200 + (S.hash(i + 5) - 0.5) * ph * 600, hy - ph * 500, 3, 0, TAU); g.fill(); } g.restore();
    return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  const inside = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#030304'; g.fillRect(0, 0, S.W, S.H); g.save(); g.globalAlpha = 0.35; g.filter = 'blur(2px)'; C2.draw(g, 'ruler', S.W / 2, S.CY + 560, 3.2, { view: 0, t, light: [0, -1], rim: 'rgba(125,255,176,0.6)' }); g.restore();
    g.save(); g.beginPath(); g.ellipse(S.W / 2, S.CY + 40, 170, 250, 0, 0, TAU); g.clip(); S.glow(S.W / 2, S.CY + 60, 240, 'rgba(200,220,255,A)', 0.25 + 0.1 * Math.sin(t * 2)); C2.draw(g, 'victorBoy', S.W / 2, S.CY + 260, 1.5, { view: 0.2, t, light: [0, -1], expr: 'sad', pose: { sit: 1 } }); g.restore();
    return { bloom: 0.5, vignette: 0.9, cover: 0 }; };
  shot('7.5', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.5o')], ['not', leaking], ['somewhere', inside]]));

  // ---------------------------------------------------------------- 7.6
  const stones = (S, t, lt, D, o = {}) => { K.sky('#04060c', '#1a1424', '#2a1a2a', { t, stars: 80, moon: [S.W * 0.8, S.BAR + 100, 40], clouds: 0.6 }); K.ground(300, '#141814'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, x = Math.cos(a) * 1300, z = 2600 + Math.sin(a) * 700; K.box(x - 90, x + 90, -500 - (i % 3) * 120, 300, z, z + 100, '#3a3a40'); } };
  const summon = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(300, 600, ez(lt / D)); stones(S, t); const rise = ez(S.seg(lt, D * 0.35, D));
    const [cx, cy] = P(0, 300, 2600); g.save(); g.translate(cx, cy); g.scale(1, 0.25); S.glow(0, 0, 700, 'rgba(255,50,30,A)', 0.6 * rise); g.restore(); c3('demon', 0, 300 + (1 - rise) * 400, 2700, t, { move: 'idle', shadow: false, ...RED, amb: 0.5, alpha: rise });
    c3('ruler', 0, 300, lerp(1300, 1800, ez(S.seg(lt, 0, D * 0.5))), t, { ...DOOM, move: lt < D * 0.5 ? 'walk' : 'idle', turn: PI, ...GRN }); return { bloom: 0.65, vignette: 0.8, cover: 0 }; };
  const duel = (S, t, lt, D, lose) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 700; cam.x = Math.sin(t * 0.5) * 150; K.shake(lt, [0.4, 1.2, 2.0], 16); stones(S, t); const down = lose ? ez(S.seg(lt, 0.6, 1.4)) : 0;
    c3('demon', 300, 300, 2400, t, { move: 'idle', shadow: false, ...RED, amb: 0.5 }); c3('ruler', lerp(-300, -700, down), 300, 1700, t, { ...DOOM, move: lose ? (down > 0.8 ? 'death' : down > 0 ? 'hit' : 'push') : (Math.floor(t * 2) % 2 ? 'push' : 'spell'), turn: PI / 2 + 0.3, ...GRN });
    const [a, b] = P(-180, 130, 1700), [c, d] = P(220, 0, 2350); if (!lose || down < 0.2) K.bolt(g, a, b, c - (Math.sin(t * 3) * 100), d, Math.floor(t * 16), 5, '#e8fff0', '#60ffa0'); K.bolt(g, c, d, a + 80, b, Math.floor(t * 13) + 5, 6, '#fff0e0', '#ff4030');
    if (lose) { const [sx, sy] = P(0, 0, 2000); g.fillStyle = `rgba(120,10,10,${0.25 * down})`; g.fillRect(0, 0, S.W, S.H); } return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  shot('7.6', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.6o')], ['once', summon], ['every', (S, t, lt, D) => duel(S, t, lt, D, 0)], ['every', (S, t, lt, D) => duel(S, t, lt, D, 1)]]));

  // ---------------------------------------------------------------- 7.7
  const hellfire = (S, t) => { const g = S.g; K.sky('#1a0404', '#5a1008', '#c83a10', { t, clouds: 0.9 }); K.ridge(9000, 300, 2000, 6, '#2a0808', { sharp: 1 }); K.ground(300, '#2a0a06'); K.embers(t, 260, { x0: -2500, x1: 2500, y0: -1500, y1: 300, z0: 600, z1: 4000 }, { col: 'rgba(255,110,50,A)' }); };
  const descend = (S, t, lt, D) => { const { cam, lerp, ez } = S, dn = ez(lt / D); cam.y = 150 + dn * 600; cam.z = 300; hellfire(S, t);
    crowd([['ruler', -150, 1400, { ...DOOM, move: 'walk', speed: 0.6, turn: PI - 0.2, y: 300 + dn * 600 }], ['sorcerer', 180, 1450, { move: 'spell', turn: PI + 0.2, y: 300 + dn * 600 }]], 300, t, RED); return { bloom: 0.7, shadow: '#f0c8c0', vignette: 0.8, cover: 0 }; };
  const freed = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, br = S.seg(lt, 0.4, 0.8), up = ez(S.seg(lt, 0.6, D)); cam.y = 120; cam.z = 600; hellfire(S, t); K.shake(lt, [0.6], 16);
    for (let i = 0; i < 4; i++) { const [ax, ay] = P(-500 + i * 330, 300, 1800), [bx, by] = P(-40 + i * 25, 100 - up * 200, 1800), cut = br > 0.5; g.strokeStyle = 'rgba(255,90,50,0.9)'; g.lineWidth = 4; g.setLineDash([12, 8]); g.beginPath(); g.moveTo(ax, ay); g.lineTo(cut ? ax + (bx - ax) * 0.4 : bx, cut ? ay + (by - ay) * 0.4 + up * 200 : by); g.stroke(); g.setLineDash([]); }
    K.ghost('cynthia', 0, 200 - up * 300, 1800, t, '220,255,235', 0.7, { move: 'spell' }); const [lx, ly] = P(0, -300, 1800); S.glow(lx, ly, 600, 'rgba(255,250,220,A)', 0.5 * up); K.pop(lt, 0.6, '255,250,230', 0.4);
    crowd([['ruler', -700, 1500, { ...DOOM, move: 'spell', turn: PI / 2 + 0.4 }], ['sorcerer', 700, 1500, { move: 'spell', turn: -PI / 2 - 0.4 }]], 300, t, RED); return { bloom: 0.75, vignette: 0.8, cover: 0 }; };
  const turnsAway = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(900, 980, ez(lt / D)); hellfire(S, t); const tw = ez(S.seg(lt, D * 0.4, D * 0.8));
    K.ghost('cynthia', 250, 300 - 60, 1500, t, '220,255,235', 0.65 * (1 - S.seg(lt, D * 0.75, D)), { move: 'idle', turn: lerp(-PI / 2, PI / 2 + 0.4, tw), expr: 'sad' }); c3('ruler', -250, 300, 1450, t, { ...DOOM, move: 'interact', turn: PI / 2 - 0.2, ...RED }); return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  const lostLove = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = lerp(150, -400, ez(lt / D)); cam.z = lerp(800, 300, ez(lt / D)); cam.tilt = lerp(0, -0.3, ez(lt / D)); hellfire(S, t); c3('ruler', 0, 300, 1500, t, { ...DOOM, move: 'kneel', turn: 0.2, ...RED, eyes: 0.5 }); return { bloom: 0.6, shadow: '#f0c8c0', vignette: 0.85, cover: 0 }; };
  shot('7.7', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.7o')], ['together', descend], ['cynthia', freed], ['but', turnsAway], ['he', lostLove]]));

  // ---------------------------------------------------------------- 7.8
  const walkAlone = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 120; cam.z = 300; K.sky('#2a0a10', '#a03a20', '#f09050', { sun: [S.W * 0.5, S.CY + 40, 70], t, clouds: 0.6 }); K.ground(300, '#2a1410'); c3('ruler', 0, 300, lerp(1200, 3200, lt / D), t, { ...DOOM, move: 'walk', speed: 0.6, turn: PI, key: ['#ff9050', 1, 1], rim: ['#ffb070', 4], amb: 0.1 }); return { bloom: 0.65, shadow: '#f0c8b0', vignette: 0.75, cover: 0 }; };
  shot('7.8', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.8o')], ['he', walkAlone]]));

  // ---------------------------------------------------------------- 7.9
  const collapse = (S, t, lt, D) => { const { g } = S; space(S, t, { neb: 'rgba(255,80,60,A)' }); K.shake(lt, [0.3, 1.0, 1.8], 14);
    [[0.3, 0.4, 160], [0.7, 0.35, 120], [0.5, 0.7, 200]].forEach(([x, y, r], i) => { const cx = S.W * x + Math.sin(lt + i) * 40 * lt, cy = S.H * y, br = S.seg(lt, 0.5 + i * 0.5, 1.5 + i * 0.5);
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, e = br * 260; g.fillStyle = ['#3a6aa0', '#8a5a3a', '#4a8a4a'][i]; g.beginPath(); g.moveTo(cx + Math.cos(a) * e, cy + Math.sin(a) * e); g.arc(cx + Math.cos(a + 0.5) * e, cy + Math.sin(a + 0.5) * e, r, a, a + TAU / 6); g.closePath(); g.fill(); } S.glow(cx, cy, r * 2, 'rgba(255,240,200,A)', br * 0.6); });
    for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(S.hash(i) * S.W, 0); g.lineTo(S.hash(i + 3) * S.W, S.H * S.seg(lt, i * 0.2, i * 0.2 + 1)); g.stroke(); } return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  const gather = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 500; space(S, t); const k = ez(S.seg(lt, 0, D * 0.6)), cx = S.W / 2 + 200, cy = S.CY - 40;
    for (let i = 0; i < 14; i++) { const a = S.hash(i) * TAU, r = (1 - k) * (500 + S.hash(i + 3) * 400) + 60 * S.hash(i + 5); g.fillStyle = ['#3a6aa0', '#8a5a3a', '#4a8a4a', '#a0a0a8'][i % 4]; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.7, 40 + S.hash(i + 2) * 40, 0, TAU); g.fill(); }
    S.glow(cx, cy, 300, 'rgba(255,240,200,A)', 0.4 * k); c3('godking', -500, 300, 1500, t, { move: 'spell', turn: PI / 2, ...GOLD, eyes: 0.9, eyeCol: '#ffe9a0', shadow: false }); return { bloom: 0.75, vignette: 0.8, cover: 0 }; };
  shot('7.9', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.9o')], ['in', collapse], ['only', K.old('7.9o')], ['he', gather]]));

  // ---------------------------------------------------------------- 7.10
  const palace = (S, t, o = {}) => { K.room(-1600, 1600, -1100, 300, 2600, o.wall || '#d8d0c0', '#a8a090', { pool: 'rgba(255,240,200,0.3)' }); K.box(-300, 300, 160, 300, 2200, 2500, '#e8e0d0'); };
  const kneelAll = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = lerp(100, 0, ez(lt / D)); cam.z = lerp(300, 500, ez(lt / D)); palace(S, t); const L = [['godking', 0, 2300, { move: 'pistol', turn: 0, y: 160, eyes: 0.9, eyeCol: '#ffe9a0' }]];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) L.push([['soldier', 'villager', 'delegate'][r], -1200 + i * 400, 1100 + r * 300, { move: S.seg(lt, 0.2 + i * 0.06 + r * 0.1, 0.5 + i * 0.06 + r * 0.1) < 1 ? 'idle' : 'kneel', turn: PI, seed: i }]); crowd(L, 300, t, GOLD); return { bloom: 0.5, shadow: '#f2ece0', vignette: 0.6, cover: 0 }; };
  const cheer = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 300; cam.x = lerp(-300, 300, ez(lt / D)); K.sky('#8ab0e0', '#d8e4f0', '#fff4e0', { t, sun: [S.W * 0.8, S.BAR + 80, 50] }); K.ground(300, '#c8c0a8');
    const L = []; for (let i = 0; i < 16; i++) L.push([['villager', 'villagerF', 'child', 'oldwoman'][i % 4], -1600 + i * 210, 1300 + (i % 3) * 220, { move: Math.sin(t * 4 + i) > 0 ? 'spell' : 'torch', turn: PI, seed: i, expr: 'warm' }]); crowd(L, 300, t, DAY); return { bloom: 0.4, shadow: '#f2ece0', vignette: 0.5, cover: 0 }; };
  const family = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(800, 880, ez(lt / D)); palace(S, t); crowd([['godking', 0, 1600, { move: 'idle', turn: 0, eyes: 0.9, eyeCol: '#ffe9a0' }], ['sue', -320, 1620, { move: 'idle', turn: 0.4 }], ['rivalKid', 280, 1580, { move: 'idle', turn: -0.4 }]], 300, t, GOLD); return { bloom: 0.5, shadow: '#f2ece0', vignette: 0.6, cover: 0 }; };
  const years = (S, t, lt, D) => { const { cam } = S, k = lt / D, season = Math.floor(k * 8) % 4; cam.y = 100; cam.z = 0; K.sky(['#6a9ad0', '#e0a060', '#5a6474', '#8ac0a0'][season], '#d8e0e8', '#f0f0e8', { t: t * 8, clouds: 0.9 }); K.ground(300, ['#5a8a40', '#a07a3a', '#d8dce4', '#6aa050'][season]);
    K.castle(0, -400, 7000, 3.2, '#e8e0d0'); return { bloom: 0.4, vignette: 0.6, cover: 0 }; };
  const sleepless = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(1500, 1700, ez(lt / D)); palace(S, t, { wall: '#3a3a48' }); S.g.fillStyle = 'rgba(10,14,30,0.5)'; S.g.fillRect(0, 0, S.W, S.H);
    c3('godking', 0, 160, 2350, t, { move: 'sit', turn: 0, key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.25, eyes: 0.6, eyeCol: '#ffe9a0' }); return { bloom: 0.5, vignette: 0.85, cover: 0 }; };
  shot('7.10', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.10o')], ['absolute', kneelAll], ['a', cheer], ['even', family], ['for', years], ['and', sleepless]]));

  // ---------------------------------------------------------------- 7.11
  const confront = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(600, 700, ez(lt / D)); palace(S, t, { wall: '#bcb4a4' }); crowd([['godking', -250, 1600, { move: 'idle', turn: PI / 2, eyes: 0.9, eyeCol: '#ffe9a0' }], ['reed', 250, 1600, { move: 'talk', turn: -PI / 2 }]], 300, t, GOLD); return { bloom: 0.5, shadow: '#f2ece0', vignette: 0.7, cover: 0 }; };
  const answer = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(1240, 1280, ez(lt / D)); palace(S, t, { wall: '#8a8478' }); c3('godking', 0, 300, 1550, t, { move: 'idle', turn: 0.2, ...GOLD, eyes: 0.9 - S.seg(lt, 0, D) * 0.5, eyeCol: '#ffe9a0' }); return { bloom: 0.5, vignette: 0.85, cover: 0 }; };
  const yes = (S, t, lt, D) => { const r = answer(S, t, 2 + lt, 3); S.g.fillStyle = `rgba(0,0,0,${S.seg(lt, 0.4, D)})`; S.g.fillRect(0, 0, S.W, S.H); return r; };
  shot('7.11', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('7.11o')], ['and', confront], ['doom', answer], ['yes', yes]]));
})();
