// Chapter 5 "The mask". Floor y = 300, eye height ~ y 150.
(() => {
  const { shot } = FILM, wt = K.wt, PI = Math.PI;
  const NIGHT = (S, t) => K.sky('#05070c', '#0d1220', '#1a1a26', { stars: 140, t });
  const at = (s, f) => s.words[Math.min(s.words.length - 1, Math.floor(s.words.length * f))].start;
  const TRAV = (o) => ({ key: ['#ffd8a8', 2, -1], rim: ['#ffe0c0', 1.8], amb: 0.45, ...o });

  // 5.1 a cloaked traveller with a covered face: deserts, crowded markets, and a red line tracing his route on an old map
  shot('5.1o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, a = at(s, 0.33), b = at(s, 0.66);
    if (t < a) { const k = (t - s.start) / (a - s.start); cam.y = 160; cam.z = lerp(0, 200, k); K.sky('#d8a070', '#f0c890', '#f8e0b0', { sun: [S.W * 0.7, S.CY - 120, 60], sunGlow: 'rgba(255,230,170,A)' });
      K.ridge(9000, 300, 700, 2, '#c89060'); K.ridge(5000, 300, 400, 8, '#d8a070'); K.ground(300, '#e0b080');
      K.c3('traveler', lerp(-400, 300, k), 300, 1300, t, TRAV({ move: 'walk', turn: PI / 2, speed: 0.8, wind: 1 })); return { bloom: 0.45, shadow: '#f4e2cc', vignette: 0.55 }; }
    if (t < b) { const k = (t - a) / (b - a); cam.y = 150; cam.z = lerp(100, 300, k); K.sky('#4a3a40', '#8a6050', '#c08a60'); K.ground(300, '#5a4030');
      for (let i = 0; i < 6; i++) { const x = -2000 + i * 800; K.box(x, x + 500, 0, 300, 2400, 2700, ['#7a3a2a', '#3a5a6a', '#8a7a3a'][i % 3]); K.quad([[x - 60, 0, 2380], [x + 560, 0, 2380], [x + 560, -40, 2200], [x - 60, -40, 2200]], ['#c84a3a', '#3a7a9a', '#c8a03a'][i % 3]); }
      const crowd = []; for (let i = 0; i < 10; i++) crowd.push([['villager', 'villagerF', 'oldwoman', 'delegate'][i % 4], -1500 + S.hash(i) * 3000, 1400 + S.hash(i + 9) * 800, { move: 'walk', turn: i % 2 ? PI / 2 : -PI / 2, seed: i }]);
      crowd.sort((p, q) => q[2] - p[2]); K.crowd3(crowd, 300, t, TRAV({ amb: 0.35 })); K.c3('traveler', 0, 300, 900, t, TRAV({ move: 'walk', turn: PI * 0.9, amb: 0.35 })); return { bloom: 0.45, shadow: '#ead8c6', vignette: 0.6 }; }
    const k = (t - b) / (s.start + 15 - b); g.fillStyle = '#c8b088'; g.fillRect(0, 0, S.W, S.H); g.save(); g.globalAlpha = 0.35; g.fillStyle = g.createPattern(S.STONE, 'repeat'); g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, S.W, S.H); g.restore();
    g.fillStyle = '#a88a60'; [[300, 380, 260, 160], [820, 330, 330, 200], [1300, 470, 200, 250], [560, 700, 180, 110], [1600, 300, 220, 140]].forEach(([x, y, rx, ry], i) => { g.beginPath(); for (let j = 0; j < 20; j++) { const a2 = j / 20 * PI * 2, r = 1 + (S.hash(i * 20 + j) - 0.5) * 0.4; g.lineTo(x + Math.cos(a2) * rx * r, y + Math.sin(a2) * ry * r); } g.fill(); });
    const pts = [[420, 330], [700, 420], [980, 360], [1180, 480], [1420, 430], [1600, 330]], n = k * (pts.length - 1); g.strokeStyle = '#a01a14'; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(...pts[0]);
    for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - (i - 1)); g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } g.stroke(); g.setLineDash([]);
    pts.slice(0, Math.floor(n) + 1).forEach(([x, y]) => { g.fillStyle = '#a01a14'; g.beginPath(); g.arc(x, y, 9, 0, PI * 2); g.fill(); }); return { bloom: 0.25, shadow: '#f0e2cc', vignette: 0.75 }; });

  // 5.2 a ruined temple, a torch held up to carved walls; then a dusty library, turning the pages of a huge old book
  shot('5.2o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S, a = at(s, 0.5);
    if (t < a) { const k = (t - s.start) / (a - s.start); cam.y = 160; cam.z = lerp(100, 300, k); K.room(-900, 900, -900, 300, 1600, '#2a2420', '#14100c', { tex: S.STONE, texA: 0.5 });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const [x, y, kk] = P(-700 + c * 280, -700 + r * 230, 1598); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3 * kk * 3; g.beginPath(); g.arc(x, y, 50 * kk, 0, PI * 2); g.moveTo(x - 50 * kk, y); g.lineTo(x + 50 * kk, y); g.moveTo(x, y - 50 * kk); g.lineTo(x, y + 50 * kk); g.stroke(); }
      K.c3('traveler', -100, 300, 1000, t, { move: 'torch', turn: PI - 0.3, key: ['#ff9a50', 2.4, 1], rim: ['#ffb070', 1.6], amb: 0.1 });
      const [fx, fy, fk] = P(-30, 60, 960); S.flame(fx, fy, 30 * fk * 2, t, 2); S.glow(fx, fy, 600 * fk, 'rgba(255,140,60,A)', 0.3); return { bloom: 0.55, shadow: '#eadac8', vignette: 0.85 }; }
    const k = (t - a) / (s.start + 14 - a); cam.y = 60; cam.z = lerp(200, 300, k); K.room(-900, 900, -700, 300, 1400, '#2a1e14', '#1a120c');
    for (let r = 0; r < 6; r++) for (let c = 0; c < 18; c++) K.quad([[-860 + c * 96, -680 + r * 160, 1396], [-790 + c * 96, -680 + r * 160, 1396], [-790 + c * 96, -560 + r * 160, 1396], [-860 + c * 96, -560 + r * 160, 1396]], ['#5a2a18', '#3a4a2a', '#6a5a2a', '#2a2a4a'][(r * 18 + c) % 4]);
    K.box(-400, 400, 160, 300, 700, 900, '#3a2614'); const [bx, by, bk] = P(0, 158, 760), flip = (t * 0.6) % 1;
    g.fillStyle = '#d8c8a0'; g.fillRect(bx - 260 * bk, by - 10 * bk, 520 * bk, 12 * bk); g.save(); g.translate(bx, by - 4 * bk); g.scale(Math.cos(flip * PI), 1); g.fillStyle = '#e8dab4'; g.fillRect(0, -8 * bk, 250 * bk, 8 * bk); g.restore();
    S.motes(120, { x0: -600, x1: 600, y0: -600, y1: 200, z0: 400, z1: 1200 }, t, { speed: 0.02, fall: 0.03, size: 2, alpha: 0.6, col: 'rgba(255,230,180,A)' }); S.rays(S.W * 0.2, S.BAR, S.W * 0.55, S.H - S.BAR, 400, 'rgba(255,220,160,A)', 0.25, t, 5);
    K.c3('traveler', 0, 300, 980, t, { move: 'interact', speed: 0.4, turn: PI, key: ['#ffd8a0', 2, -1], rim: ['#ffe0b0', 1.4], amb: 0.2 }); return { bloom: 0.5, shadow: '#eadcc8', vignette: 0.8 }; });

  // 5.3 enormous snow peaks; a tiny figure climbs, stumbles, and falls face down in the snow
  shot('5.3o', (S, t, u, s) => { const { cam, lerp, ez } = S, fall = at(s, 0.6); cam.y = lerp(-200, -100, ez(u)); cam.z = lerp(-800, -300, ez(u)); cam.tilt = 0.05;
    K.sky('#3a4a62', '#8a9ab0', '#c8d2de'); K.ridge(24000, 300, 4200, 5, '#8a96a8', { sharp: 1, snow: 'rgba(245,248,252,0.95)', blur: 2 }); K.ridge(12000, 300, 2000, 11, '#6a7688', { sharp: 1, snow: 'rgba(240,244,250,0.9)' });
    K.ground(300, '#e8ecf2'); K.c3('traveler', lerp(-100, 120, Math.min(1, (t - s.start) / (fall - s.start))), 300, 1800, t < fall ? t : t - fall, TRAV({ move: t < fall ? 'walk' : 'death', turn: PI * 0.7, speed: t < fall ? 0.5 : 1, key: ['#e0e8f4', 1.8, -1], rim: ['#ffffff', 1.4], amb: 0.6 }));
    K.snow(t, 400, 5000, 2.2); return { bloom: 0.35, shadow: '#dfe4ec', vignette: 0.6 }; });

  // 5.4 robed monks carry the traveller through the gates of a monastery built into a cliff; inside, scrolls, bronze, lamps
  shot('5.4o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S, a = at(s, 0.55);
    if (t < a) { const k = (t - s.start) / (a - s.start); cam.y = 120; cam.z = lerp(0, 300, k); K.sky('#3a4a62', '#7a8aa0', '#a8b4c4');
      K.box(-3000, 3000, -2600, 300, 3000, 3600, '#5a5a60'); K.box(-500, 500, -700, 300, 2980, 3000, '#7a3416'); K.roof(-600, 600, -700, 2960, 3020, 300, '#3a2a20');
      K.box(-200, 200, -450, 300, 2970, 2985, '#1a1410'); const [lx, ly, lk] = P(0, -200, 2970); S.glow(lx, ly, 900 * lk, 'rgba(255,190,110,A)', 0.4);
      K.ground(300, '#d8dee6'); const z = lerp(1500, 2700, ez(k));
      K.crowd3([['monk', -110, z, { move: 'walk', turn: PI, speed: 0.6 }], ['monk', 110, z + 30, { move: 'walk', turn: PI, speed: 0.6, seed: 2 }], ['monk', -110, z + 200, { move: 'walk', turn: PI, speed: 0.6, seed: 4 }], ['monk', 110, z + 230, { move: 'walk', turn: PI, speed: 0.6, seed: 6 }]], 300, t, TRAV({ amb: 0.55 }));
      K.c3('traveler', 0, 165, z + 110, 0, TRAV({ move: 'death', t: 5, turn: PI / 2, amb: 0.55, noShadow: 1 })); K.snow(t, 200, 5000, 1.2); return { bloom: 0.4, shadow: '#e4e8ee', vignette: 0.6 }; }
    const k = (t - a) / (s.start + 14 - a); cam.y = 140; cam.z = lerp(100, 300, k); cam.x = lerp(-200, 200, k); K.room(-900, 900, -700, 300, 1500, '#4a2a18', '#2a180c', { tex: S.STONE, texA: 0.3 });
    for (let i = 0; i < 6; i++) { const [lx, ly, lk] = P(-700 + i * 280, -400, 1400); g.fillStyle = '#8a6a2a'; g.beginPath(); g.ellipse(lx, ly, 26 * lk, 18 * lk, 0, 0, PI * 2); g.fill(); S.flame(lx, ly - 10 * lk, 14 * lk * 3, t, i); S.glow(lx, ly, 500 * lk, 'rgba(255,170,80,A)', 0.3); }
    for (let i = 0; i < 12; i++) K.box(-850 + (i % 6) * 280, -800 + (i % 6) * 280, -150 + Math.floor(i / 6) * 160, -20 + Math.floor(i / 6) * 160, 1440, 1480, '#d8c8a0');
    K.crowd3([['monk', -400, 1100, { move: 'idle', turn: 0.4 }], ['monk', 420, 1050, { move: 'talk', turn: -0.5, seed: 3 }]], 300, t, { key: ['#ffb070', 2.2, -1], rim: ['#ffcf9a', 1.6], amb: 0.2 }); return { bloom: 0.55, shadow: '#eadac6', vignette: 0.75 }; });

  // 5.5 he studies among the monks; time passes; now he stands at the front of the hall and the monks bow to him
  shot('5.5o', (S, t, u, s) => { const { cam, lerp, ez } = S, a = at(s, 0.5), k = ez(u); cam.y = 150; cam.z = lerp(0, 250, k); K.room(-1000, 1000, -800, 300, 1800, '#4a2a18', '#2a180c', { tex: S.STONE, texA: 0.3 });
    const [lx, ly, lk] = S.P(0, -300, 1790); S.glow(lx, ly, 1300 * lk, 'rgba(255,190,110,A)', 0.35);
    if (t < a) { K.crowd3([['monk', -300, 1200, { move: 'sittalk', turn: 0.5 }], ['monk', 300, 1250, { move: 'sit', turn: -0.5, seed: 3 }], ['traveler', 0, 1000, { move: 'sit', turn: PI, id: 'travsit' }]], 300, t, { key: ['#ffb070', 2.2, -1], rim: ['#ffcf9a', 1.6], amb: 0.2 });
      const g = S.g; g.fillStyle = `rgba(0,0,0,${0.3 * Math.abs(Math.sin(t * 1.2))})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.5, shadow: '#eadac6', vignette: 0.75 }; }
    const list = []; for (let i = 0; i < 8; i++) list.push(['monk', -700 + (i % 4) * 460, 900 + Math.floor(i / 4) * 300, { move: 'crouch', turn: PI, seed: i }]);
    K.crowd3(list.sort((p, q) => q[2] - p[2]).filter((q) => q[2] > 1000), 300, t + 3, { key: ['#ffb070', 2.2, -1], rim: ['#ffcf9a', 1.6], amb: 0.2 });
    K.c3('traveler', 0, 300, 1550, t, { move: 'idle', turn: 0, key: ['#ffb070', 2.2, -1], rim: ['#ffcf9a', 2], amb: 0.2 });
    K.crowd3(list.filter((q) => q[2] < 1000), 300, t + 3, { key: ['#ffb070', 2.2, -1], rim: ['#ffcf9a', 1.6], amb: 0.2 }); return { bloom: 0.5, shadow: '#eadac6', vignette: 0.75 }; });

  // 5.6 a forge deep in the mountain: monks hammer glowing plates of metal, laid out like a suit
  shot('5.6o', (S, t, u) => { const { cam, lerp, ez, g, P } = S; cam.y = 130; cam.z = lerp(100, 350, ez(u)); cam.x = lerp(-150, 150, ez(u)); K.room(-1100, 1100, -800, 300, 1600, '#2a1a12', '#120a06', { tex: S.STONE, texA: 0.5 });
    const [fx, fy, fk] = P(0, 200, 1500); S.flame(fx, fy, 160 * fk, t, 1); S.flame(fx - 60 * fk, fy, 110 * fk, t, 5); S.glow(fx, fy, 1800 * fk, 'rgba(255,110,30,A)', 0.5);
    K.box(-300, 300, 200, 300, 900, 1100, '#2a2a2a'); [[-200, 'chest'], [0, 'g'], [180, 'b']].forEach(([x], i) => { const [px, py, pk] = P(x, 196, 1000); g.fillStyle = `rgba(255,${120 + 60 * Math.sin(t * 3 + i)},40,1)`; g.shadowColor = '#ff7a20'; g.shadowBlur = 20;
      g.beginPath(); g.roundRect(px - 60 * pk, py - 14 * pk, 120 * pk, 14 * pk, 6 * pk); g.fill(); g.shadowBlur = 0; });
    K.crowd3([['monk', -420, 1050, { move: 'sword', turn: 0.9, speed: 1.4 }], ['monk', 420, 1000, { move: 'sword', turn: -0.9, speed: 1.4, seed: 0.5 }]], 300, t, { key: ['#ff8a30', 2.8, 1], rim: ['#ffb070', 2], amb: 0.1 });
    K.embers(t, 160, { x0: -500, x1: 500, y0: -600, y1: 250, z0: 800, z1: 1400 }); return { bloom: 0.65, shadow: '#f0d8c4', vignette: 0.8 }; });

  // 5.7 the empty suit of armour on its frame, firelight moving across it; the scarred man's shadow falls over it
  shot('5.7o', (S, t, u) => { const { cam, lerp, ez, g } = S; cam.y = lerp(220, 100, ez(u)); cam.z = lerp(250, 450, ez(u)); cam.tilt = 0.06; K.room(-800, 800, -700, 300, 1300, '#2a1a12', '#120a06', { tex: S.STONE, texA: 0.5 });
    const fl = 1.4 + 0.6 * Math.sin(t * 5) * Math.sin(t * 2.3); K.c3('armorSuit', 0, 300, 900, 0, { move: 'idle', key: ['#ff9a40', fl * 2.6, 1], rim: ['#ff8a30', 2.6], amb: 0.3 });
    const sh = S.seg(u, 0.35, 0.8); const gr = g.createLinearGradient(S.W * (1.2 - sh), 0, S.W * (1.6 - sh), 0); gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, S.W, S.H);
    return { bloom: 0.55, shadow: '#f0d8c4', vignette: 0.85 }; });

  // 5.8 tongs lift a glowing orange mask from the fire; a monk raises his hands in warning; armoured hands take it anyway
  shot('5.8o', (S, t, u, s) => { const { lerp, ez, g } = S, take = S.seg(t, at(s, 0.6), at(s, 0.8)); g.fillStyle = '#0a0604'; g.fillRect(0, 0, S.W, S.H); S.cam.y = 150; S.cam.z = 0;
    K.c3('monk', -380, 300, 900, t, { move: u > 0.3 ? 'spell' : 'idle', turn: 0.6, key: ['#ff8a30', 2.4, 1], rim: ['#ffb070', 1.5], amb: 0.08, blur: 4 });
    const cx = S.W / 2 + 160, cy = lerp(S.CY + 200, S.CY - 20, ez(Math.min(1, u * 2))), heat = 1 - take * 0.5;
    S.flame(S.W / 2 + 160, S.H - S.BAR + 20, 260, t, 3); S.glow(cx, cy, 500, 'rgba(255,120,30,A)', 0.5 * heat);
    g.save(); g.translate(cx, cy); g.shadowColor = '#ff8a30'; g.shadowBlur = 40 * heat; const gr = g.createLinearGradient(-90, -120, 90, 130); gr.addColorStop(0, `rgb(255,${220 - take * 120},${150 - take * 100})`); gr.addColorStop(1, `rgb(${200 - take * 120},${70 - take * 30},20)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(-90, -70); g.quadraticCurveTo(0, -140, 90, -70); g.lineTo(80, 90); g.quadraticCurveTo(0, 140, -80, 90); g.closePath(); g.fill(); g.shadowBlur = 0;
    g.fillStyle = '#1a0a04'; [-34, 34].forEach((dx) => g.fillRect(dx - 24, -22, 48, 9)); g.fillRect(-26, 62, 52, 6); g.restore();
    if (take < 0.5) { g.strokeStyle = '#2a2420'; g.lineWidth = 12; g.beginPath(); g.moveTo(cx - 110, cy - 40); g.lineTo(cx - 420, cy - 300); g.moveTo(cx + 110, cy - 40); g.lineTo(cx + 380, cy - 300); g.stroke(); }
    else { [-1, 1].forEach((sd) => { const hx = cx + sd * 150, gr2 = g.createLinearGradient(hx - 60, cy - 60, hx + 60, cy + 60); gr2.addColorStop(0, '#9aa3a2'); gr2.addColorStop(0.5, '#3a4141'); gr2.addColorStop(1, '#0a0c0c');
      g.fillStyle = gr2; g.beginPath(); g.roundRect(hx - 50, cy - 60, 100, 120, 24); g.fill(); g.fillRect(hx + sd * 40, cy - 30, sd * 400, 70); }); }
    K.embers(t, 120, { x0: -400, x1: 600, y0: -400, y1: 300, z0: 500, z1: 1200 }); return { bloom: 0.65, shadow: '#f0d8c4', vignette: 0.85 }; });

  // 5.9 steam clears: the fully armoured figure stands in the monastery doorway, green cloak moving in the wind, the mountains behind
  shot('5.9o', (S, t, u, s) => { const { cam, lerp, ez, g } = S; cam.y = lerp(240, 200, ez(u)); cam.z = lerp(300, 780, ez(u)); cam.tilt = 0.1; K.sky('#5a6a84', '#a8b4c4', '#e0e4ea', { sun: [S.W * 0.62, S.CY - 140, 50], sunGlow: 'rgba(255,240,220,A)' });
    K.ridge(20000, 300, 3600, 4, '#7a8698', { sharp: 1, snow: 'rgba(248,250,252,0.95)', blur: 2 }); K.ridge(10000, 300, 1600, 9, '#5a6678', { sharp: 1, snow: 'rgba(240,244,250,0.85)' });
    K.box(-1400, -300, -900, 300, 1200, 1300, '#3a3230', { light: { x: 0.6, y: -0.6 } }); K.box(300, 1400, -900, 300, 1200, 1300, '#3a3230', { light: { x: -0.6, y: -0.6 } }); K.box(-1400, 1400, -1200, -900, 1200, 1300, '#2e2826');
    K.ground(300, '#c8ced8', S.cam.z + 30, 1250); K.c3('ruler', 0, 300, 1250, t, { move: 'idle', turn: 0, eyes: 0.7, wind: 1.4, key: ['#fff0dc', 1.6, -1], rim: ['#ffffff', 4], amb: 0.25 });
    const st = 1 - S.seg(t, s.start, s.start + 4); if (st > 0) { K.smoke(0, 300, 1100, t, 380, 'rgba(230,230,235,A)', 0.6 * st); g.fillStyle = `rgba(235,238,242,${0.6 * st})`; g.fillRect(0, 0, S.W, S.H); }
    K.snow(t, 140, 4000, 1.6); return { bloom: 0.45, shadow: '#e6eaf0', vignette: 0.65 }; });
})();

// ================================================================ chapter 5, animated
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2, c3 = K.c3, crowd = K.crowd3;
  const LAMP = { key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2], amb: 0.3 }, SNOWL = { key: ['#d0dcf0', 1.6, -1], rim: ['#ffffff', 2], amb: 0.55 }, FORGE = { key: ['#ff9050', 2, 1], rim: ['#ffb070', 2.6], amb: 0.25 }, GRN = { key: ['#7dffb0', 1.8, 1], rim: ['#9affc8', 2.6], amb: 0.25 };
  const snowMts = (S, t, o = {}) => { K.sky(o.top || '#3a4454', '#7a8494', '#aab2c0', { t, clouds: 0.8 }); K.ridge(16000, 300, 4200, 3, '#7a8494', { sharp: 1, snow: 'rgba(240,244,250,0.85)', blur: 3 }); K.ridge(8000, 300, 1600, 8, '#6a7484', { sharp: 1, snow: 'rgba(240,244,250,0.9)' }); K.ground(300, '#b4bece'); };
  const monastery = (S, t, o = {}) => K.room(-1300, 1300, -800, 300, 2200, o.wall || '#4a2a1c', '#2a1a10', { tex: S.STONE, texA: 0.3, pool: 'rgba(255,190,120,0.25)' });

  // ---------------------------------------------------------------- 5.1
  const travel = (S, t, lt, D) => { const { cam } = S, k = Math.min(2, Math.floor(lt / (D / 3))), x = lt * 110; cam.x = x; cam.y = 160; cam.z = 600;
    if (k === 0) { K.sky('#8a4a2a', '#c8804a', '#e8b070', { sun: [S.W * 0.8, S.CY - 160, 50], t, clouds: 0.2 }); K.ridge(9000, 300, 700, 3, '#a8703a', {}); K.ridge(4000, 300, 300, 7, '#b8804a', {}); K.ground(300, '#b07a40'); }
    else if (k === 1) { K.sky('#5a6474', '#9aa4b4', '#d0d6e0', { t }); K.ridge(9000, 300, 2400, 5, '#6a7484', { sharp: 1, snow: 'rgba(240,244,250,0.8)' }); K.ground(300, '#dfe4ea'); K.snow(t, 500, 3000, 2); }
    else { K.sky('#0a0c14', '#1a1e2a', '#2a2e3a', { t }); K.ground(300, '#1a1c20'); for (let i = -2; i < 4; i++) K.box(x - 2000 + i * 900 - (x % 900), x - 1300 + i * 900 - (x % 900), -900, 300, 1900, 2300, '#2a2c32', { windows: [[0.3, 0.3, 120, 160, i % 2]] }); }
    c3('traveler', x, 300, 1300, t, { move: 'walk', speed: 0.7, turn: PI / 2, wind: 1, ...(k === 2 ? { key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 } : { key: ['#ffd8b0', 1.6, -1], rim: ['#fff0d8', 2], amb: 0.5 }) });
    if (k === 2) { c3('villagerF', x + 380, 300, 1450, t, { move: 'idle', turn: -PI / 2 + Math.min(1, (lt - D * 2 / 3) * 2) * PI, key: ['#9ab0d8', 1.4, -1], amb: 0.3 }); const g = S.g; g.strokeStyle = 'rgba(200,210,230,0.3)'; for (let i = 0; i < 200; i++) { const rx = (S.hash(i) * S.W + t * 80) % S.W, ry = (S.hash(i + 9) * S.H + t * 1100) % S.H; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 5, ry + 24); g.stroke(); } }
    return { bloom: 0.4, shadow: '#e8e0d8', vignette: 0.7, cover: 0 }; };
  shot('5.1', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('5.1o')], ['he', travel]]));

  // ---------------------------------------------------------------- 5.2
  const archives = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, temple = lt > D / 2; cam.y = 150; cam.z = lerp(200, 500, ez(lt / D)); cam.x = lerp(-200, 200, ez(lt / D));
    if (!temple) { K.room(-1200, 1200, -900, 300, 2000, '#2a1a10', '#140c06', { tex: S.STONE, texA: 0.3 }); for (let i = 0; i < 6; i++) { const x = -1100 + i * 400; K.box(x, x + 300, -800, 300, 1700, 1800, '#3a2414'); for (let r = 0; r < 6; r++) for (let b = 0; b < 8; b++) { const [bx, by, bk] = P(x + 20 + b * 34, -760 + r * 170, 1699); g.fillStyle = ['#6a2a1c', '#2a3a5a', '#5a4a1a', '#2a4a2a'][(b + r + i) % 4]; g.fillRect(bx, by, 28 * bk, 130 * bk); } }
      K.candle(-200, 160, 1300, t); c3('traveler', 0, 300, 1300, t, { move: 'interact', turn: PI - 0.3, ...LAMP }); for (let i = 0; i < 40; i++) { const [mx, my] = P(-50 + S.hash(i) * 300, -200 + ((S.hash(i + 3) * 600 + t * 30) % 600), 1350); g.fillStyle = 'rgba(255,230,180,0.5)'; g.fillRect(mx, my, 2, 2); } }
    else { K.sky('#3a2a40', '#a06a60', '#e8a870', { sun: [S.W * 0.3, S.CY, 50], t, clouds: 0.6 }); K.ground(300, '#3a4a2a'); K.forest(60, -5000, 5000, 2500, 8000, 300, 6, { h: 900, col: '#1a3a22' });
      [[-900, 1800, 900], [-500, 1900, 500], [400, 1800, 1100], [900, 2000, 300]].forEach(([x, z, h]) => K.box(x - 90, x + 90, 300 - h, 300, z, z + 180, '#8a8070', { light: { x: -0.7, y: -0.5 } })); K.box(-1000, 1000, -700, -600, 1800, 1980, '#8a8070');
      c3('traveler', lerp(-300, 200, (lt - D / 2) / (D / 2)), 300, 1300, t, { move: 'walk', speed: 0.6, turn: PI / 2 + 0.3, key: ['#ffb070', 1.6, -1], rim: ['#ffd0a0', 2], amb: 0.45 }); }
    return { bloom: 0.45, shadow: '#e8dcc8', vignette: 0.75, cover: 0 }; };
  const mystic = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(700, 780, ez(lt / D)); K.room(-800, 800, -400, 300, 1600, '#2a1a2a', '#140c14'); K.box(-200, 200, 180, 300, 1200, 1350, '#3a2414');
    const [bx, by, bk] = P(0, 140, 1270); S.glow(bx, by, 220, 'rgba(160,120,255,A)', 0.6 + 0.3 * Math.sin(t * 3)); g.fillStyle = 'rgba(200,180,255,0.6)'; g.beginPath(); g.arc(bx, by, 40 * bk, 0, TAU); g.fill();
    c3('oldwoman', 260, 300, 1400, t, { move: 'spell', turn: -PI / 2 + 0.3, key: ['#b0a0ff', 1.6, 1], rim: ['#c8b8ff', 2], amb: 0.3 }); c3('traveler', -280, 300, 1350, t, { move: 'idle', turn: PI / 2 - 0.2, key: ['#b0a0ff', 1.6, 1], rim: ['#c8b8ff', 2], amb: 0.3 });
    return { bloom: 0.6, vignette: 0.8, cover: 0 }; };
  const letGo = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = 800; g.fillStyle = '#06080a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a0c0e');
    K.ghost('cynthia', 300, 300, 1500, t, '160,255,200', 0.55 * (1 - S.seg(lt, D * 0.3, D)), { move: 'interact', turn: -PI / 2 }); c3('traveler', -150, 300, 1400, t, { move: 'idle', turn: lerp(PI / 2, -PI / 2, ez(S.seg(lt, D * 0.2, D * 0.6))), key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 });
    return { bloom: 0.6, vignette: 0.85, cover: 0 }; };
  const want = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(1000, 1080, ez(lt / D)); g.fillStyle = '#05060a'; g.fillRect(0, 0, S.W, S.H);
    c3('traveler', 0, 300, 1350, t, { move: 'torch', turn: 0.15, ...GRN, eyes: 0.6, eyeCol: '#7dffb0' }); const [hx, hy] = P(30, 300 - 200, 1340);
    for (let i = 0; i < 3; i++) K.bolt(g, hx, hy, hx + Math.cos(t * 3 + i * 2) * 260, hy + Math.sin(t * 4 + i) * 200, Math.floor(t * 12) + i, 3, '#e8fff0', '#60ffa0'); S.glow(hx, hy, 260, 'rgba(90,255,160,A)', 0.7);
    return { bloom: 0.75, vignette: 0.85, cover: 0 }; };
  shot('5.2', (S, t, u, s) => K.beats(S, t, s, [[null, archives], ['questioned', mystic, -0.4], ['somewhere', K.old('5.2o')], ['saving', letGo], ['he', want]]));

  // ---------------------------------------------------------------- 5.3
  const climb = (S, t, lt, D) => { const { cam, lerp } = S, x = lt * 70; cam.x = x + 100; cam.y = 60; cam.z = 500; cam.tilt = 0.06; snowMts(S, t); c3('traveler', x, 300, 1300, t, { move: 'walk', speed: 0.5, turn: PI / 2, wind: 1, ...SNOWL, lean: 0.3 }); K.snow(t, 900, 3000, 3.4, { size: 3.6 }); return { bloom: 0.35, shadow: '#c8d0dc', vignette: 0.7, cover: 0 }; };
  const collapse = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 170; cam.z = lerp(800, 900, ez(lt / D)); snowMts(S, t, { top: '#4a5464' }); const f = S.seg(lt, D * 0.35, D * 0.6);
    c3('traveler', 0, 300, 1350, t, { move: f <= 0 ? 'walk' : f < 1 ? 'kneel' : 'death', speed: 0.3, turn: PI / 2, wind: 1, ...SNOWL }); K.snow(t, 900, 3000, 3.2, { size: 3.6 }); return { bloom: 0.35, shadow: '#d7dde6', vignette: 0.75, cover: 0 }; };
  shot('5.3', (S, t, u, s) => K.beats(S, t, s, [[null, climb], ['he', collapse], ['once', K.old('5.3o')]]));

  // ---------------------------------------------------------------- 5.4
  const rescue = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 300; snowMts(S, t, { top: '#3a4454' }); const z = lerp(2600, 1500, ez(lt / D));
    const [gx, gy] = P(0, -100, 3200); K.box(-400, 400, -500, 300, 3200, 3400, '#4a3a30'); S.glow(gx, gy + 60, 160, 'rgba(255,190,110,A)', 0.5);
    const L = [['monk', -120, z, { move: 'walk', turn: PI, seed: 0 }], ['monk', 120, z + 20, { move: 'walk', turn: PI, seed: 0.3 }], ['monk', -300, z + 300, { move: 'torch', turn: PI, seed: 1 }]]; crowd(L, 300, t, { key: ['#ffb070', 1.6, 1], rim: ['#ffd0a0', 2], amb: 0.4 });
    c3('traveler', 0, 300 - 110, z - 10, t, { move: 'death', turn: PI / 2, shadow: false, ...SNOWL }); L.slice(2).forEach(([, x, zz]) => { const [tx, ty, tk] = P(x - 40, 300 - 210, zz - 10); S.flame(tx, ty, 26 * tk, t, 3); S.glow(tx, ty, 300 * tk, 'rgba(255,150,70,A)', 0.5); });
    K.snow(t, 700, 4000, 2.6); return { bloom: 0.45, shadow: '#d7dde6', vignette: 0.75, cover: 0 }; };
  const scrolls = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(600, 700, ez(lt / D)); monastery(S, t); K.candle(-300, 160, 1350, t); K.candle(300, 160, 1350, t);
    const op = ez(S.seg(lt, 0.3, D * 0.7)), [sx, sy, sk] = P(0, 140, 1300); g.fillStyle = '#e8d8b0'; g.fillRect(sx - 200 * sk * op, sy - 60 * sk, 400 * sk * op, 120 * sk); S.glow(sx, sy, 300 * sk, 'rgba(255,220,150,A)', 0.5 * op);
    g.fillStyle = 'rgba(120,60,20,0.7)'; for (let i = 0; i < 10; i++) if (i / 10 < op) g.fillRect(sx - 180 * sk + i * 36 * sk, sy - 40 * sk, 20 * sk, 80 * sk * S.hash(i + 2));
    crowd([['monk', -220, 1400, { move: 'interact', turn: PI / 2 }], ['traveler', 240, 1400, { move: 'interact', turn: -PI / 2 }]], 300, t, LAMP); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  const secrets = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(500, 620, ez(lt / D)); monastery(S, t, { wall: '#2a2020' });
    const [cx, cy] = P(0, -100, 1600); g.save(); g.translate(cx, cy); g.rotate(t * 0.5); g.strokeStyle = '#d8b048'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.stroke(); for (let k = 0; k < 12; k++) { g.rotate(TAU / 12); g.fillStyle = '#d8b048'; g.fillRect(114, -10, 24, 20); } g.restore();
    g.save(); g.strokeStyle = 'rgba(125,255,176,0.9)'; g.lineWidth = 3; g.shadowColor = '#7dffb0'; g.shadowBlur = 16; for (let r = 0; r < 3; r++) { g.beginPath(); g.arc(cx, cy, 190 + r * 50, -t * (r % 2 ? 1 : -1), -t * (r % 2 ? 1 : -1) + 4); g.stroke(); } g.restore();
    c3('traveler', 0, 300, 1250, t, { move: 'spell', turn: PI - 0.15, ...GRN }); return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  shot('5.4', (S, t, u, s) => K.beats(S, t, s, [[null, rescue], ['they', scrolls], ['secrets', secrets]]));

  // ---------------------------------------------------------------- 5.5
  const surpass = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(500, 600, ez(lt / D)); monastery(S, t); const big = ez(S.seg(lt, 0.2, D * 0.8));
    const [mx, my] = P(-380, 300 - 200, 1400), [vx, vy] = P(300, 300 - 200, 1400); S.glow(mx, my, 80, 'rgba(255,200,120,A)', 0.8); S.flame(mx, my, 20, t, 1);
    for (let i = 0; i < 4; i++) K.ring(300, 300 - 200, 1400, 60 + big * 300 + i * 40, 0.6 * big, 'rgba(125,255,176,A)'); S.glow(vx, vy, 120 + big * 400, 'rgba(90,255,160,A)', 0.7 * big);
    c3('monk', -380, 300, 1450, t, { move: big > 0.5 ? 'crouch' : 'torch', turn: PI / 2, ...LAMP, expr: big > 0.5 ? 'surprised' : 'neutral' }); c3('traveler', 300, 300, 1450, t, { move: 'spell', turn: -PI / 2, ...GRN }); return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  const master = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = lerp(100, -100, ez(lt / D)); cam.z = lerp(200, 400, ez(lt / D)); monastery(S, t); K.box(-500, 500, 200, 300, 1700, 2000, '#3a2418');
    const L = [['traveler', 0, 1850, { move: 'pistol', turn: 0, y: 200 }]]; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) L.push(['monk', -800 + i * 400, 1100 + r * 300, { move: S.seg(lt, 0.2 + i * 0.1, 0.6 + i * 0.1) < 1 ? 'idle' : 'kneel', turn: PI, seed: i }]);
    crowd(L, 300, t, LAMP); return { bloom: 0.55, shadow: '#e6d2bf', vignette: 0.75, cover: 0 }; };
  shot('5.5', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('5.5o')], ['then', surpass], ['in', master]]));

  // ---------------------------------------------------------------- 5.6
  const forge = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(400, 520, ez(lt / D)); monastery(S, t, { wall: '#3a1a10' }); const beat = (lt * 2.2) % 1, hits = [];
    for (let i = 0; i < 3; i++) { const x = -700 + i * 700; K.box(x - 90, x + 90, 200, 300, 1500, 1580, '#2a2a2e'); const [ax, ay] = P(x, 200, 1500); g.fillStyle = '#ffb050'; g.fillRect(ax - 40, ay - 8, 80, 8); S.glow(ax, ay, 120, 'rgba(255,150,60,A)', 0.6);
      c3('monk', x + 170, 300, 1520, t, { move: 'sword', speed: 1.4, turn: -PI / 2, ...FORGE, seed: i * 0.3 }); if (Math.sin(t * 14 + i * 2) > 0.8) for (let k = 0; k < 6; k++) { g.strokeStyle = 'rgba(255,220,140,0.9)'; g.beginPath(); g.moveTo(ax, ay - 8); g.lineTo(ax + (S.hash(k + i + Math.floor(t * 14)) - 0.5) * 140, ay - S.hash(k * 7 + i) * 120); g.stroke(); } }
    K.embers(t, 160, { x0: -1000, x1: 1000, y0: -600, y1: 300, z0: 1200, z1: 1800 }); return { bloom: 0.6, shadow: '#f0d0b8', vignette: 0.75, cover: 0 }; };
  const blueprint = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#0a2a4a'; g.fillRect(0, 0, S.W, S.H); g.strokeStyle = 'rgba(160,210,255,0.15)'; g.lineWidth = 1; for (let x = 0; x < S.W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, S.H); g.stroke(); } for (let y = 0; y < S.H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(S.W, y); g.stroke(); }
    g.save(); g.globalAlpha = 0.9; g.filter = 'grayscale(1) brightness(2.2)'; g.globalCompositeOperation = 'screen'; C2.draw(g, 'armorSuit', S.W / 2, S.CY + 420, 2.6, { view: 0, t: 0, light: [0, -1] }); g.restore();
    g.font = '600 28px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#c8e4ff'; g.strokeStyle = '#c8e4ff'; g.lineWidth = 1.5; [['LABORATORY', 520, 330, 880, 360], ['ARSENAL', 1300, 470, 1040, 520], ['FORTRESS', 520, 700, 880, 640]].forEach(([l, x, y, tx, ty], i) => { const a = S.seg(lt, i * 0.35, i * 0.35 + 0.4); g.globalAlpha = a; g.fillText(l, x - (x < 960 ? 160 : 0), y); g.beginPath(); g.moveTo(x, y - 8); g.lineTo(tx, ty); g.stroke(); }); g.globalAlpha = 1;
    return { bloom: 0.5, vignette: 0.6, cover: 0 }; };
  const emptyArmour = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(700, 1050, ez(lt / D)); monastery(S, t, { wall: '#2a1a14' }); K.candle(-300, 120, 1250, t); c3('armorSuit', 0, 300, 1350, t, { move: 'idle', turn: 0, ...FORGE, eyes: 0 }); return { bloom: 0.55, shadow: '#e8d0c0', vignette: 0.85, cover: 0 }; };
  shot('5.6', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('5.6o')], ['it', forge], ['laboratory', blueprint, -0.3], ['hide', emptyArmour, -0.8]]));

  // ---------------------------------------------------------------- 5.7
  const masks = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 300; cam.x = lerp(-300, 300, ez(lt / D)); K.sky('#1a1020', '#3a2030', '#6a3a3a', { t, stars: 40 }); K.ground(300, '#2a1e1e');
    const L = []; for (let i = 0; i < 9; i++) L.push([['villager', 'villagerF', 'suitman', 'delegate'][i % 4], -1400 + i * 340, 1300 + (i % 3) * 200, { move: 'walk', speed: 0.6, turn: (i % 2 ? 1 : -1) * PI / 2, seed: i }]); crowd(L, 300, t, { key: ['#ffb070', 1.6, -1], rim: ['#ffd0a0', 2], amb: 0.35 });
    L.forEach(([, x, z], i) => { const xx = x + Math.sin(t * 6 + i) * 0, [mx, my, mk] = P(xx, 300 - 165, z - 15); g.fillStyle = ['#e8e0d0', '#c8a040', '#a02020'][i % 3]; g.beginPath(); g.ellipse(mx, my, 13 * mk, 9 * mk, 0, 0, TAU); g.fill(); g.fillStyle = '#000'; g.fillRect(mx - 8 * mk, my - 2 * mk, 5 * mk, 3 * mk); g.fillRect(mx + 3 * mk, my - 2 * mk, 5 * mk, 3 * mk); });
    return { bloom: 0.5, shadow: '#e8d0c8', vignette: 0.75, cover: 0 }; };
  const become = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(800, 900, ez(lt / D)); g.fillStyle = '#07080a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0c0c0e'); const m = S.seg(lt, 0.3, D * 0.9), clang = Math.floor(m * 6);
    c3('traveler', 0, 300, 1350, t, { move: 'idle', turn: 0, ...FORGE, alpha: 1 - m }); c3('ruler', 0, 300, 1350, t, { move: 'idle', turn: 0, ...FORGE, rim: ['#7dffb0', 2.6], eyes: m * 0.9, alpha: m, wind: 1 });
    const [hx, hy] = P(S.hash(clang) * 160 - 80, 300 - 40 - clang * 28, 1340); const a = 1 - ((m * 6) % 1); S.glow(hx, hy, 140, 'rgba(255,200,120,A)', a * (m < 1 ? 1 : 0)); return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  shot('5.7', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('5.7o')], ['most', masks], ['victor', become]]));

  // ---------------------------------------------------------------- 5.8
  const glowing = (S, t, lt, D) => { const { g } = S, cx = S.W / 2, cy = S.CY - 20; g.fillStyle = '#080404'; g.fillRect(0, 0, S.W, S.H); S.glow(cx, cy, 600, 'rgba(255,120,40,A)', 0.6);
    g.save(); g.translate(cx, cy); g.scale(2.4, 2.4); const gr = g.createLinearGradient(0, -100, 0, 110); gr.addColorStop(0, '#fff0c0'); gr.addColorStop(0.5, '#ff9a40'); gr.addColorStop(1, '#c83a10'); g.fillStyle = gr; g.beginPath(); g.moveTo(-70, -80); g.quadraticCurveTo(0, -120, 70, -80); g.lineTo(62, 70); g.quadraticCurveTo(0, 110, -62, 70); g.closePath(); g.fill();
    g.fillStyle = '#2a0804'; [-28, 28].forEach((dx) => g.fillRect(dx - 18, -20, 36, 7)); for (let i = 0; i < 5; i++) g.fillRect(-20 + i * 10, 44, 4, 18); g.strokeStyle = '#3a2a20'; g.lineWidth = 6; g.beginPath(); g.moveTo(80, -10); g.lineTo(220, 40); g.moveTo(80, 10); g.lineTo(220, 60); g.stroke(); g.restore();
    for (let i = 0; i < 6; i++) { const ph = (lt * 0.4 + i / 6) % 1; S.glow(cx + Math.sin(i * 2 + t) * 80, cy - 200 - ph * 300, 80 + ph * 120, 'rgba(220,220,220,A)', 0.2 * (1 - ph)); } return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  const beg = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(500, 600, ez(lt / D)); monastery(S, t, { wall: '#3a1a10' }); K.campfire(0, 300, 1900, t, 1.2);
    crowd([['traveler', 0, 1500, { move: 'interact', turn: 0, ...FORGE }], ['monk', -400, 1300, { move: 'spell', turn: PI / 2 - 0.3, ...FORGE }], ['monk', 400, 1300, { move: 'kneel', turn: -PI / 2 + 0.3, ...FORGE }], ['monk', -650, 1500, { move: 'spell', turn: PI / 2, ...FORGE, seed: 2 }]], 300, t); return { bloom: 0.6, shadow: '#f0d0b8', vignette: 0.8, cover: 0 }; };
  const raise = (S, t, lt, D) => { const { cam, lerp, ez, P } = S; cam.y = 150; cam.z = lerp(1000, 1060, ez(lt / D)); S.g.fillStyle = '#080404'; S.g.fillRect(0, 0, S.W, S.H);
    c3('traveler', 0, 300, 1300, t, { move: 'torch', turn: 0.1, ...FORGE, expr: 'stern' }); const [mx, my] = P(30, 300 - 215 + S.seg(lt, 0, D) * 40, 1280); S.glow(mx, my, 200, 'rgba(255,140,50,A)', 0.9); return { bloom: 0.7, vignette: 0.9, cover: 0 }; };
  const press = (S, t, lt, D) => { const { cam, g } = S; cam.y = 150; cam.z = 1060; K.shake(lt, [0.15, 0.3], 30); g.fillStyle = '#080404'; g.fillRect(0, 0, S.W, S.H);
    c3('ruler', 0, 300, 1300, t, { move: 'hithead', turn: 0.1, ...FORGE, eyes: 0.3 }); const [mx, my] = S.P(0, 300 - 178, 1300); S.glow(mx, my, 300 + lt * 200, 'rgba(255,140,50,A)', 1 - S.seg(lt, 0.4, D));
    for (let i = 0; i < 8; i++) { const ph = (lt * 0.7 + i / 8) % 1; S.glow(mx + Math.sin(i * 2) * 80 * ph, my - ph * 300, 60 + ph * 100, 'rgba(230,230,230,A)', 0.3 * (1 - ph)); } K.pop(lt, 0.15, '255,220,180', 0.6); return { bloom: 0.8, vignette: 0.9, cover: 0 }; };
  shot('5.8', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('5.8o')], ['it', glowing], ['monks', beg, -0.3], ['he', raise], ['he', press]]));

  // ---------------------------------------------------------------- 5.9
  const doors = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 300; snowMts(S, t, { top: '#3a4454' }); const op = ez(S.seg(lt, 0.2, D * 0.7));
    K.box(-900, 900, -900, 300, 2400, 2700, '#5a4a40', {}); const [dx, dy, dk] = P(0, 300, 2399); g.fillStyle = '#ffb060'; g.fillRect(dx - 200 * dk * op, dy - 520 * dk, 400 * dk * op, 520 * dk); S.glow(dx, dy - 260 * dk, 500 * dk, 'rgba(255,170,90,A)', op * 0.7);
    if (op > 0.3) c3('ruler', 0, 300, 2380, t, { move: 'idle', turn: 0, key: ['#ffb060', 1, -1], rim: ['#ffc080', 4], amb: 0.05, eyes: 0.9 }); K.snow(t, 600, 4000, 2.4); return { bloom: 0.55, shadow: '#d7dde6', vignette: 0.75, cover: 0 }; };
  const orphan = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 900; snowMts(S, t); K.ghost('boy', 0, 300, 1500, t, '230,240,255', 0.7 * (1 - S.seg(lt, 0.3, D)), { move: 'idle', turn: 0.2 }); K.snow(t, 900, 3000, 3, { size: 3.8 }); return { bloom: 0.4, shadow: '#c8d0dc', vignette: 0.7, cover: 0 }; };
  const doctor = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 120; cam.z = lerp(200, 500, ez(lt / D)); snowMts(S, t, { top: '#3a4454' }); K.box(-900, 900, -900, 300, 2800, 3100, '#5a4a40', {});
    const L = [['ruler', 0, lerp(2600, 1250, lt / D), { move: 'walk', speed: 0.7, turn: 0, eyes: 0.9, wind: 1, key: ['#d0dcf0', 1.8, -1], rim: ['#7dffb0', 3], amb: 0.45 }]]; [-1, 1].forEach((sd) => { for (let i = 0; i < 3; i++) L.push(['monk', sd * (380 + i * 160), 1900 + i * 250, { move: 'kneel', turn: -sd * PI / 2 }]); });
    crowd(L, 300, t, SNOWL); K.snow(t, 700, 4000, 2.4); K.title('DOCTOR DOOM', t, S.sceneAt(t).end - 2.6, S.sceneAt(t).end + 0.4, { size: 110, col: '#e8f6ee' }); return { bloom: 0.5, shadow: '#d7dde6', vignette: 0.75, cover: 0 }; };
  shot('5.9', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('5.9o')], ['there', doors], ['victor', orphan], ['walked', doctor, -0.8]]));
})();
