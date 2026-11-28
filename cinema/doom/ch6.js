// Chapter 6 "The king". Floor y = 300, eye height ~ y 150.
(() => {
  const { shot } = FILM, PI = Math.PI;
  const at = (s, f) => s.words[Math.min(s.words.length - 1, Math.floor(s.words.length * f))].start;
  const DAY = ['#fff0dc', 2.2, -1], DAYRIM = ['#ffffff', 1.6];
  function street(S, t, o = {}) { K.ground(300, o.ground || '#5a5248'); const rq = S.plane(301, -500, 500, S.cam.z + 30, 9000, o.road || '#7a7066'); if (rq) K.tile(S.g, rq, 0.45);
    const walls = ['#d8c8a4', '#c8a888', '#b8b8a8', '#d0b890', '#a8b0a0'], roofs = ['#7a3424', '#5a3a2c', '#8a4a2a'];
    for (let i = 7; i >= 0; i--) [-1, 1].forEach((sd) => { const z = 900 + i * 900, x = sd * 900, h = 760 + (i % 3) * 140;
      K.cottage(sd < 0 ? x - 700 : x + 20, 300, z, { w: 680, d: 800, h, roofH: 260, wall: walls[(i * 2 + (sd > 0)) % 5], roof: roofs[(i + (sd > 0)) % 3], lit: o.night ? 1 : 0, beam: '#3a2618' }); }); }

  // 6.1 the armoured figure on a ridge above the mountain kingdom, the old grey castle below
  shot('6.1o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = lerp(-60, -120, ez(u)); cam.z = lerp(-500, -200, ez(u)); cam.x = lerp(-250, 150, ez(u)); K.sky('#3a4458', '#8a7a78', '#d8a078', { sun: [S.W * 0.25, S.CY - 40, 50] });
    K.ridge(26000, 2000, 5000, 2, '#4a5468', { sharp: 1, snow: 'rgba(230,235,245,0.7)', blur: 3 }); S.plane(2000, -40000, 40000, 3000, 30000, '#2e3a2a'); K.forest(160, -9000, 9000, 4000, 16000, 2000, 3, { h: 900, col: '#18241c' });
    K.castle(1800, 1400, 11000, 2, '#4a4c52'); for (let i = 0; i < 10; i++) { const x = -800 + (i % 5) * 300, z = 9400 + Math.floor(i / 5) * 300; K.box(x, x + 220, 1840, 2000, z, z + 220, '#5a4a3a'); K.roof(x - 15, x + 235, 1840, z - 10, z + 230, 90, '#3a2a20'); }
    S.plane(300, -900, 900, cam.z + 40, 1400, '#2a2622'); K.c3('ruler', 120, 300, 330, t, { move: 'idle', turn: PI - 0.3, wind: 1.5, key: ['#ffb080', 1.8, -1], rim: ['#ffd0a0', 3.5], amb: 0.25 });
    return { bloom: 0.45, shadow: '#e6dcd2', vignette: 0.65 }; });

  // 6.2 the castle gates blown open, soldiers dropping their weapons; the armoured figure walks up to an empty throne and sits
  shot('6.2o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, a = at(s, 0.5);
    if (t < a) { const k = (t - s.start) / (a - s.start), bl = S.seg(k, 0.1, 0.25); cam.y = 150; cam.z = lerp(-200, 100, ez(k)); K.sky('#2a2a34', '#4a4a56', '#6a6a72');
      K.box(-2400, 2400, -1400, 300, 2600, 3000, '#3a3c42'); K.box(-500, 500, -1000, 300, 2560, 2600, '#0a0a0c');
      [-1, 1].forEach((sd) => { const o2 = bl * 0.9; K.quad([[sd * 500 * (1 - o2) + 0 * sd, -1000, 2560], [sd * 500, -1000, 2560 - o2 * 500], [sd * 500, 300, 2560 - o2 * 500], [sd * 500 * (1 - o2), 300, 2560]], '#4a3420'); });
      K.ground(300, '#2a2622'); K.crowd3([['soldier', -600, 1500, { move: bl > 0 ? 'hit' : 'idle', turn: PI - 0.4 }], ['soldier', 500, 1600, { move: bl > 0 ? 'hithead' : 'idle', turn: PI + 0.3, seed: 2 }], ['soldier', -150, 1900, { move: bl > 0 ? 'hit' : 'idle', turn: PI, seed: 4 }]], 300, (t - s.start - 1.5 > 0 ? t - s.start - 1.5 : 0), { key: ['#ffb070', 2.4, 1], rim: ['#ffb070', 2], amb: 0.25 });
      K.smoke(0, 0, 2400, t, 300, 'rgba(90,90,90,A)', 0.5 * bl); K.flash(t, s.start + (a - s.start) * 0.15, '255,230,200', 0.5); K.embers(t, 100 * bl, { x0: -800, x1: 800, y0: -800, y1: 300, z0: 1800, z1: 2600 });
      return { bloom: 0.5, shadow: '#e2dcd4', vignette: 0.7 }; }
    const k = (t - a) / (s.start + 14 - a); cam.y = 60; cam.z = lerp(100, 400, ez(k)); K.room(-1200, 1200, -1100, 300, 2600, '#1a1e1e', '#0e1010', { tex: S.STONE, texA: 0.5 });
    const [wx, wy, wk] = S.P(0, -500, 2590); S.glow(wx, wy, 1300 * wk, 'rgba(110,255,170,A)', 0.3); K.box(-200, 200, -300, 300, 2200, 2300, '#22282a'); K.box(-300, 300, 220, 300, 1900, 2300, '#1a1e1e');
    K.c3('ruler', 0, 220, lerp(1500, 2150, Math.min(1, k * 1.4)), k > 0.72 ? (k - 0.72) * 14 : t, { move: k > 0.72 ? 'sitdown' : 'walk', turn: k > 0.72 ? 0 : PI, speed: 0.6, eyes: 0.7, key: ['#ffb070', 1.4, -1], rim: ['#7dffb0', 4], amb: 0.12 });
    return { bloom: 0.55, shadow: '#bfd2cb', vignette: 0.8 }; });

  // 6.3 townspeople watch from doorways and windows as he passes; an old woman lowers her head; a child stares openly
  shot('6.3o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(0, 200, ez(u)); K.sky('#5a6070', '#9a9a9a', '#c8b8a0'); street(S, t);
    K.crowd3([['villager', -560, 1300, { turn: 1.2 }], ['villagerF', 600, 1500, { turn: -1.2, seed: 2 }], ['villager', -580, 2300, { turn: 1.2, seed: 4 }], ['villagerF', 590, 2500, { turn: -1.3, seed: 5 }]], 300, t, { key: DAY, rim: DAYRIM, amb: 0.45 });
    K.c3('oldwoman', 420, 300, 1000, t, { move: u > 0.4 ? 'crouch' : 'idle', turn: -1.1, key: DAY, rim: DAYRIM, amb: 0.45 }); K.c3('child', -380, 300, 900, t, { move: 'idle', turn: 0.9, key: DAY, rim: DAYRIM, amb: 0.45 });
    K.c3('ruler', lerp(-150, 150, ez(u)) * 0, 300, lerp(2200, 1200, ez(u)), t, { move: 'formalwalk', turn: 0, speed: 0.6, eyes: 0.5, key: DAY, rim: ['#7dffb0', 2.5], amb: 0.45 });
    return { bloom: 0.35, shadow: '#e8e2d8', vignette: 0.6 }; });

  // 6.4 a rebuilt capital with a huge dark castle above it; rows of identical metal guards along the streets
  shot('6.4o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = lerp(0, -300, ez(u)); cam.z = lerp(-400, 100, ez(u)); cam.tilt = 0.06; K.sky('#2a3040', '#5a5a68', '#8a8078');
    K.castle(0, -1800, 14000, 4.2, '#1e2024', 1); K.box(-6000, 6000, -1800, -1700, 12000, 13800, '#26282c'); street(S, t, { ground: '#3a3a3c', road: '#4a4a4c' });
    const list = []; for (let i = 0; i < 12; i++) [-1, 1].forEach((sd) => list.push(['guard', sd * 380, 900 + i * 420, { id: `g${sd}${i}`, turn: -sd * PI / 2, seed: 0 }])); list.sort((a, b) => b[2] - a[2]);
    K.crowd3(list, 300, 0.5, { key: ['#cfd8e0', 1.6, -1], rim: ['#9ab0d0', 2], amb: 0.35, fog: ['#5a5a68', 2000, 7000] }); return { bloom: 0.4, shadow: '#d8dce2', vignette: 0.7 }; });

  // 6.5 bright daytime streets: a full market, children walking to school, clean squares
  function market(S, t) { K.sky('#5a9ad0', '#a8d0ec', '#e8f2f8', { sun: [S.W * 0.82, S.BAR + 60, 50], sunGlow: 'rgba(255,240,200,A)' }); street(S, t, { ground: '#8a7a62', road: '#9a8a74' });
    for (let i = 0; i < 4; i++) { const z = 1400 + i * 700; [-1, 1].forEach((sd) => { K.box(sd * 520 - 120, sd * 520 + 120, 160, 300, z, z + 200, '#7a5a3a'); K.quad([[sd * 520 - 150, 60, z - 20], [sd * 520 + 150, 60, z - 20], [sd * 520 + 150, 20, z + 220], [sd * 520 - 150, 20, z + 220]], ['#c84a3a', '#3a8aa8', '#e0b040', '#4a9a5a'][(i + sd + 2) % 4]); }); } }
  shot('6.5o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(0, 300, ez(u)); market(S, t);
    const list = [['child', -120, 1100, { move: 'walk', turn: PI }], ['child', 60, 1180, { move: 'walk', turn: PI, seed: 2 }], ['villagerF', 280, 1600, { move: 'walk', turn: -0.2, seed: 3 }], ['villager', -300, 1900, { move: 'talk', turn: 0.8, seed: 4 }], ['villagerF', -420, 2200, { move: 'idle', turn: 1.2, seed: 5 }], ['villager', 340, 2600, { move: 'walk', turn: PI, seed: 6 }], ['oldwoman', 150, 3000, { move: 'walk', turn: 0, seed: 7 }]];
    K.crowd3(list.sort((a, b) => b[2] - a[2]), 300, t, { key: DAY, rim: DAYRIM, amb: 0.6 }); return { bloom: 0.22, shadow: '#f2eee6', vignette: 0.5, grain: 0.1 }; });

  // 6.6 the same streets; the camera pulls up to show metal guards on every corner and the castle looming over everything
  shot('6.6o', (S, t, u) => { const { cam, lerp, ez } = S, k = ez(u); cam.y = lerp(150, -1700, k); cam.z = lerp(300, -700, k); cam.tilt = lerp(0, -0.42, k); market(S, t); K.castle(0, -1300, 9800, 3.2, '#1e2024', 1);
    K.crowd3([['villagerF', 280, 1600, { move: 'walk', turn: -0.2 }], ['villager', -300, 1900, { move: 'talk', turn: 0.8 }], ['child', -100, 1300, { move: 'walk', turn: PI }]], 300, t, { key: DAY, rim: DAYRIM, amb: 0.6 });
    const guards = []; for (let i = 0; i < 8; i++) [-1, 1].forEach((sd) => guards.push(['guard', sd * 470, 1000 + i * 900, { id: `w${sd}${i}`, turn: -sd * 0.9 }])); K.crowd3(guards.sort((a, b) => b[2] - a[2]), 300, 0.5, { key: ['#cfd8e0', 1.6, -1], rim: ['#ff8060', 1.2], amb: 0.5 });
    const g = S.g; g.fillStyle = `rgba(10,14,24,${0.35 * k})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.35, shadow: '#dfe2e8', vignette: 0.45 + 0.3 * k }; });

  // 6.7 dusk in a village: a medicine case left on a doorstep; further down the street, an empty house with an open door
  shot('6.7o', (S, t, u, s) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(0, 500, ez(u)); K.sky('#2a2a48', '#8a5a5a', '#e09060', { sun: [S.W * 0.5, S.CY + 40, 60], sunGlow: 'rgba(255,170,110,A)' });
    street(S, t, { night: 1, ground: '#3a3230', road: '#4a4038' }); const [cx, cy, ck] = P(-440, 300, 1300); g.fillStyle = '#5a3a20'; g.fillRect(cx - 40 * ck, cy - 50 * ck, 80 * ck, 50 * ck); g.fillStyle = '#d8d0c0'; g.fillRect(cx - 8 * ck, cy - 44 * ck, 16 * ck, 36 * ck); g.fillRect(cx - 18 * ck, cy - 34 * ck, 36 * ck, 16 * ck);
    const [dx, dy, dk] = P(860, 300, 4000); g.fillStyle = '#050505'; g.fillRect(dx - 90 * dk, dy - 300 * dk, 180 * dk, 300 * dk); g.fillStyle = '#2a1e14'; g.fillRect(dx + 80 * dk, dy - 300 * dk, 40 * dk, 300 * dk);
    K.c3('ruler', lerp(-200, 120, ez(u)), 300, lerp(900, 2600, ez(u)), t, { move: 'walk', turn: PI - 0.15, speed: 0.6, key: ['#ff9a60', 1.6, -1], rim: ['#ffb080', 3], amb: 0.2 });
    return { bloom: 0.5, shadow: '#ead6c8', vignette: 0.75 }; });

  // 6.8 a grand international assembly hall: he stands at a podium among the flags while the delegates look on uneasily
  shot('6.8o', (S, t, u) => { const { cam, lerp, ez, g } = S; cam.y = 60; cam.z = lerp(-300, 200, ez(u)); K.room(-2400, 2400, -1400, 300, 3200, '#3a3640', '#2a2026', { tex: S.STONE, texA: 0.2 });
    for (let i = 0; i < 14; i++) { const x = -2100 + i * 320; K.box(x - 4, x + 4, -900, 300, 3000, 3010, '#8a8a8a'); K.quad([[x + 4, -900, 3005], [x + 180, -900, 3005], [x + 180 + Math.sin(t + i) * 8, -760, 3005], [x + 4, -760, 3005]], ['#a83a3a', '#3a5aa8', '#e0c040', '#3a8a4a', '#e8e8e8', '#6a3a8a'][i % 6]); }
    K.box(-180, 180, 120, 300, 2300, 2400, '#4a3a2a'); K.c3('ruler', 0, 300, 2500, t, { move: 'talk', speed: 0.5, turn: 0, eyes: 0.4, key: ['#fff0dc', 2, -1], rim: ['#7dffb0', 2.5], amb: 0.3 });
    const list = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) list.push(['delegate', -1500 + c * 500 + (r % 2) * 120, 700 + r * 420, { move: 'sit', turn: PI + (c - 3) * 0.12, seed: r * 7 + c }]);
    K.crowd3(list.sort((a, b) => b[2] - a[2]), 300, t, { key: ['#fff0dc', 1.6, -1], rim: ['#ffffff', 1], amb: 0.3 }); return { bloom: 0.35, shadow: '#e6e2e6', vignette: 0.65 }; });

  // 6.9 a glowing globe in the throne room: one small country shines green; his hand reaches toward the rest
  shot('6.9o', (S, t, u) => { const { lerp, ez, g, TAU } = S; g.fillStyle = '#040606'; g.fillRect(0, 0, S.W, S.H); S.cam.y = 120; S.cam.z = 0;
    K.c3('ruler', -620, 300, 900, t, { move: 'idle', turn: 0.7, eyes: 0.8, key: ['#7dffb0', 1.8, 1], rim: ['#7dffb0', 3], amb: 0.1, blur: 3 });
    const cx = S.W / 2 + 180, cy = S.CY - 10, R = 300, rot = t * 0.12; S.glow(cx, cy, R * 2.2, 'rgba(90,170,255,A)', 0.25);
    const sph = g.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R); sph.addColorStop(0, '#2a5a8a'); sph.addColorStop(1, '#06121e'); g.fillStyle = sph; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip(); for (let i = 0; i < 9; i++) { const lon = i * 0.8 + rot, x = cx + Math.sin(lon) * R * 0.85, vis = Math.cos(lon); if (vis < 0) continue; g.fillStyle = `rgba(90,140,110,${0.7 * vis})`;
      g.beginPath(); g.ellipse(x, cy + (S.hash(i) - 0.5) * R * 1.1, R * 0.22 * vis, R * 0.16, 0, 0, TAU); g.fill(); }
    const lon = 2.4 + rot, lv = Math.cos(lon); if (lv > 0) { const x = cx + Math.sin(lon) * R * 0.85; S.glow(x, cy - R * 0.25, 60, 'rgba(120,255,170,A)', 0.9 * lv); g.fillStyle = '#9affc8'; g.beginPath(); g.arc(x, cy - R * 0.25, 9, 0, TAU); g.fill(); } g.restore();
    const reach = ez(S.seg(u, 0.3, 0.9)), hx = lerp(S.W - 150, cx + R * 0.4, reach), hy = cy + 60, gr = g.createLinearGradient(hx - 60, hy - 60, hx + 60, hy + 60); gr.addColorStop(0, '#9aa3a2'); gr.addColorStop(0.5, '#3a4141'); gr.addColorStop(1, '#0a0c0c');
    g.fillStyle = gr; g.beginPath(); g.roundRect(hx - 70, hy - 50, 150, 100, 26); g.fill(); [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.roundRect(hx - 90, hy - 46 + i * 24, 40, 20, 8); g.fill(); }); g.fillRect(hx + 70, hy - 40, 600, 80);
    return { bloom: 0.6, shadow: '#cfd8e0', vignette: 0.8 }; });
})();

// ================================================================ chapter 6, animated
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2, c3 = K.c3, crowd = K.crowd3;
  const DAY = { key: ['#fff0d8', 1.6, -1], rim: ['#fff4e0', 2], amb: 0.6 }, NIGHTL = { key: ['#9ab0d8', 1.4, -1], rim: ['#c8d8ff', 2], amb: 0.3 }, DOOM = { eyes: 0.9, wind: 1 }, GRN = { key: ['#7dffb0', 1.8, 1], rim: ['#9affc8', 2.6], amb: 0.25 };
  const town = (S, t, o = {}) => { const night = o.night, { g, P } = S; K.sky(night ? '#04060c' : o.dusk ? '#3a3050' : '#5a7aa0', night ? '#101828' : o.dusk ? '#c07060' : '#b0c0d0', night ? '#1c2438' : o.dusk ? '#f0b070' : '#e8e4d8', { t, clouds: 0.6, stars: night ? 100 : 0, sun: o.dusk ? [S.W * 0.5, S.CY + 20, 60] : null });
    if (o.castle !== false) K.castle(0, -1400, 11000, 3, '#4a4c54'); K.ground(300, night ? '#1c1e1c' : '#6a6450'); const rq = S.plane(301, -480, 480, S.cam.z + 30, 9000, night ? '#2a2826' : '#8a8070'); if (rq) K.tile(g, rq, 0.45);
    for (let i = 7; i >= 0; i--) [-1, 1].forEach((sd) => { const z = 700 + i * 850; K.cottage(sd < 0 ? -1240 : 560, 300, z, { w: 680, d: 760, h: 700 + (i % 3) * 140, roofH: 240, wall: ['#d8c8a4', '#c8a888', '#b8b8a8', '#d0b890'][(i + (sd > 0)) % 4], roof: ['#7a3424', '#5a3a2c'][i % 2], lit: night || o.dusk ? 1 : 0, beam: '#3a2618' });
      const bx = sd * 557, bz = z + 380, q = [[bx, -260, bz - 80], [bx, -260, bz + 80], [bx + Math.sin(t * 2 + i) * 14, 120, bz + 80], [bx, 180, bz], [bx + Math.sin(t * 2 + i) * 14, 120, bz - 80]].map(([x, y, z2]) => P(x, y, z2));
      if (q.every((p) => p[3] > 20)) { g.fillStyle = '#1a5a36'; g.beginPath(); q.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill(); } }); };

  // ---------------------------------------------------------------- 6.1
  const homeward = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 60; cam.z = lerp(-200, 300, ez(lt / D)); cam.tilt = 0.03; K.sky('#2a3448', '#7a6a6a', '#d0906a', { sun: [S.W * 0.5, S.CY - 20, 50], t, clouds: 0.7 });
    K.ridge(14000, 300, 3000, 2, '#3a4458', { sharp: 1, snow: 'rgba(230,235,245,0.6)', blur: 2 }); K.castle(0, -300, 9000, 2.6, '#4a4c54'); K.ground(300, '#3a4430'); K.forest(80, -6000, 6000, 3500, 8500, 300, 4, { h: 800 });
    c3('ruler', 0, 300, lerp(1200, 2000, lt / D), t, { ...DOOM, move: 'walk', speed: 0.7, turn: PI, key: ['#ffb070', 1.6, 1], rim: ['#ffd0a0', 3], amb: 0.35 }); return { bloom: 0.5, shadow: '#ead6c8', vignette: 0.7, cover: 0 }; };
  const cruelty = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(0, 250, ez(lt / D)); town(S, t, { castle: true });
    crowd([['officer', 0, 1400, { move: 'pistol', turn: -PI / 2 + 0.3 }], ['soldier', -260, 1300, { move: 'sword', turn: -PI / 2 }], ['villager', -520, 1300, { move: 'crouch', turn: PI / 2 }], ['villagerF', -600, 1500, { move: 'kneel', turn: PI / 2 }], ['soldier', 300, 1600, { move: 'push', turn: PI / 2 }], ['oldwoman', 520, 1650, { move: 'hit', turn: -PI / 2 }]], 300, t, DAY);
    return { bloom: 0.35, shadow: '#efe0cc', vignette: 0.6, cover: 0 }; };
  const robotsWake = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(1050, 1100, ez(lt / D)); g.fillStyle = '#04050a'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#08090c');
    for (let i = 0; i < 9; i++) { const x = -1600 + i * 400, on = S.seg(lt, 0.2 + i * 0.12, 0.4 + i * 0.12); c3('guard', x, 300, 2600, t, { move: 'idle', turn: 0, eyes: on, key: ['#405060', 1, -1], rim: ['#80ffb0', 1.5 * on + 0.2], amb: 0.1 }); }
    c3('ruler', 0, 300, 1450, t, { ...DOOM, move: 'idle', turn: 0, key: ['#7dffb0', 1.6, 1], rim: ['#9affc8', 3], amb: 0.2 }); return { bloom: 0.7, vignette: 0.85, cover: 0 }; };
  shot('6.1', (S, t, u, s) => K.beats(S, t, s, [[null, homeward], ['latveria', cruelty], ['they', K.old('6.1o')], ['doom', robotsWake]]));

  // ---------------------------------------------------------------- 6.2
  const siege = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, b = 0.5; cam.y = 140; cam.z = lerp(100, 400, ez(lt / D)); K.shake(lt, [b], 30); K.sky('#1a1418', '#5a3a30', '#c86a3a', { t, clouds: 0.8 }); K.ground(300, '#2a2420');
    K.box(-1400, -250, -900, 300, 2600, 2900, '#5a5a60'); K.box(250, 1400, -900, 300, 2600, 2900, '#5a5a60'); const open = ez(S.seg(lt, b, b + 0.4)); K.box(-250, -250 + 250 * (1 - open), -600, 300, 2620, 2660, '#3a2a1c', { tex: 0 }); K.box(250 - 250 * (1 - open), 250, -600, 300, 2620, 2660, '#3a2a1c', { tex: 0 });
    if (lt > b) { const [ex, ey] = P(0, 0, 2600); S.glow(ex, ey, 900, 'rgba(255,170,90,A)', K.kick(lt, b, 0.6)); K.smoke(0, 200, 2500, t, 300, 'rgba(80,70,60,A)', 0.5); }
    const L = []; for (let i = 0; i < 5; i++) L.push(['guard', -700 + i * 350, 1400 - Math.min(lt, b) * 0 + (i % 2) * 120, { move: lt < b ? 'pistol' : 'walk', turn: PI, eyes: 0.9, seed: 0 }]);
    for (let i = 0; i < 4; i++) L.push(['soldier', -400 + i * 260, 2300 - ez(S.seg(lt, b + 0.3, D)) * 400, { move: lt > b + 0.4 ? 'kneel' : 'hit', turn: 0 }]); crowd(L, 300, t, { key: ['#ffb070', 1.8, -1], rim: ['#ffd0a0', 2.4], amb: 0.4 });
    K.pop(lt, b, '255,220,180', 0.35); return { bloom: 0.6, shadow: '#eed6c8', vignette: 0.7, cover: 0 }; };
  shot('6.2', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('6.2o')], ['regime', siege, -0.5], ['sat', K.old('6.2o'), -1.2]]));

  // ---------------------------------------------------------------- 6.3
  const portraits = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 120; cam.z = 400; cam.x = lerp(-200, 200, ez(lt / D)); K.room(-1300, 1300, -700, 300, 1800, '#4a2a2a', '#1e1010');
    for (let i = 0; i < 3; i++) { const x = -700 + i * 700, fall = ez(S.seg(lt, 0.4 + i * 0.5, 0.9 + i * 0.5)), [fx, fy, fk] = P(x, -250 + fall * 500, 1790); g.save(); g.translate(fx, fy); g.rotate(fall * (i - 1) * 0.6); g.fillStyle = '#8a6a20'; g.fillRect(-130 * fk, -170 * fk, 260 * fk, 340 * fk);
      g.beginPath(); g.rect(-115 * fk, -155 * fk, 230 * fk, 310 * fk); g.clip(); g.fillStyle = '#2a1a1a'; g.fillRect(-115 * fk, -155 * fk, 230 * fk, 310 * fk); C2.draw(g, ['officer', 'delegate', 'officer'][i], 0, (182 * 2.6 - 10) * fk, 2.6 * fk, { view: 0.1, t: 0, light: [-0.6, -0.8], expr: 'stern' }); g.restore(); }
    K.embers(t, 60, { x0: -1000, x1: 1000, y0: -600, y1: 300, z0: 1300, z1: 1800 }); return { bloom: 0.45, shadow: '#e8d8c8', vignette: 0.75, cover: 0 }; };
  const terrified = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 600; town(S, t); const go = ez(S.seg(lt, 0.2, D * 0.8));
    crowd([['villagerF', lerp(-200, -560, go), 1500, { move: go < 1 ? 'run' : 'idle', turn: -PI / 2 }], ['child', lerp(-80, -560, go), 1480, { move: go < 1 ? 'run' : 'idle', turn: -PI / 2 }], ['villager', 300, 1700, { move: 'crouch', turn: PI }], ['ruler', 0, 3600 - lt * 200, { ...DOOM, move: 'walk', turn: PI }]], 300, t, DAY); return { bloom: 0.35, shadow: '#efe0cc', vignette: 0.6, cover: 0 }; };
  const glad = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(700, 800, ez(lt / D)); town(S, t, { dusk: 1 });
    crowd([['oldwoman', -260, 1400, { move: 'idle', turn: PI / 2, expr: 'warm' }], ['child', 120, 1350, { move: Math.sin(t * 6) > 0 ? 'torch' : 'idle', turn: PI / 2 + 0.4, expr: 'warm' }], ['villager', 300, 1550, { move: 'idle', turn: -PI / 2, expr: 'warm' }], ['ruler', 0, 2600, { ...DOOM, move: 'walk', speed: 0.5, turn: -PI / 2 + 0.2 }]], 300, t, { key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2.4], amb: 0.45 });
    return { bloom: 0.5, shadow: '#f0d8c0', vignette: 0.6, cover: 0 }; };
  shot('6.3', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('6.3o')], ["baron's", portraits, -0.5], ['now', K.old('6.3o')], ['some', terrified], ['many', glad]]));

  // ---------------------------------------------------------------- 6.4
  const renamed = (S, t, lt, D) => { const r = K.old('6.4o')(S, t); K.title('DOOMSTADT', t, S.sceneAt(t).start + 1.4, S.sceneAt(t).start + 1.4 + D, { size: 120, col: '#e8f6ee' }); return { ...r, cover: 0 }; };
  const rising = (S, t, lt, D) => { const { cam, lerp, ez, g } = S, up = ez(S.seg(lt, 0, D * 0.9)); cam.y = 100; cam.z = 0; K.shake(lt, [0.1, 0.8, 1.6], 8 * (1 - up)); K.sky('#2a3040', '#6a6a78', '#a89898', { t, clouds: 0.8 });
    K.ridge(14000, 300, 2600, 4, '#3a4252', { sharp: 1, snow: 'rgba(220,228,240,0.6)' }); K.castle(0, -300 + (1 - up) * 2400, 8000, 3, '#3a3c44'); K.hill(0, 300, 7300, 3000, 700, '#2a3424'); K.ground(300, '#2a3424');
    K.smoke(-900, 200, 7400, t, 400, 'rgba(110,100,90,A)', 0.5 * (1 - up)); K.smoke(900, 200, 7400, t + 2, 400, 'rgba(110,100,90,A)', 0.5 * (1 - up)); return { bloom: 0.45, shadow: '#e0d6cc', vignette: 0.7, cover: 0 }; };
  const factory = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 120; cam.z = 200; cam.x = lerp(-200, 200, ez(lt / D)); K.room(-2000, 2000, -1000, 300, 2600, '#2a2e34', '#16181c', { tex: S.STONE, texA: 0.3 });
    K.box(-2000, 2000, 230, 300, 1500, 1700, '#3a3e44'); const L = []; for (let i = 0; i < 8; i++) { const x = ((i * 500 + lt * 300) % 4000) - 2000; L.push(['guard', x, 1600, { move: 'idle', turn: 0, eyes: 0.9, y: 230, seed: 0 }]); }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) L.push(['guard', -1000 + i * 400 + r * 200, 900 + r * 200, { move: 'walk', turn: PI / 2, eyes: 0.9, seed: 0 }]); crowd(L, 300, t, { key: ['#ffb070', 1.6, -1], rim: ['#80ffb0', 2], amb: 0.3 });
    for (let i = 0; i < 3; i++) { const [sx, sy] = P(-1200 + i * 1200, -400, 1500); if (Math.sin(t * 11 + i * 2) > 0.4) { S.glow(sx, sy, 140, 'rgba(255,220,140,A)', 1); } } return { bloom: 0.6, shadow: '#dcd8d0', vignette: 0.75, cover: 0 }; };
  shot('6.4', (S, t, u, s) => K.beats(S, t, s, [[null, renamed], ['raised', rising, -0.5], ['filled', factory, -0.4]]));

  // ---------------------------------------------------------------- 6.5
  const bread = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 160; cam.z = lerp(600, 700, ez(lt / D)); town(S, t);
    K.box(-300, 300, 180, 300, 1200, 1350, '#6a4a2a'); for (let i = 0; i < 9; i++) { const [bx, by, bk] = P(-240 + (i % 5) * 120, 170 - Math.floor(i / 5) * 30, 1200); g.fillStyle = '#c88a40'; g.beginPath(); g.ellipse(bx, by, 40 * bk, 18 * bk, 0, 0, TAU); g.fill(); }
    crowd([['villagerF', -420, 1300, { move: 'interact', turn: PI / 2 }], ['child', 360, 1250, { move: 'walk', turn: -PI / 2 + 0.4, expr: 'warm' }], ['villager', 0, 1500, { move: 'interact', turn: PI, seed: 1 }]], 300, t, DAY); return { bloom: 0.35, shadow: '#f2e8d8', vignette: 0.55, cover: 0 }; };
  const calm = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(200, 500, ez(lt / D)); town(S, t, { night: 1 });
    crowd([['guard', 0, lerp(2400, 1800, lt / D), { move: 'walk', speed: 0.6, turn: PI, eyes: 0.9 }], ['villager', -320, 1300, { move: 'sit', turn: PI / 2 }], ['oldwoman', 380, 1500, { move: 'walk', turn: -PI / 2, seed: 2 }]], 300, t, NIGHTL); return { bloom: 0.5, shadow: '#c8d0dc', vignette: 0.7, cover: 0 }; };
  const school = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = 500; cam.x = lerp(-150, 150, ez(lt / D)); town(S, t);
    const L = []; for (let i = 0; i < 5; i++) L.push(['child', -500 + i * 140 + lt * 120, 1300 + (i % 2) * 80, { move: 'walk', turn: PI / 2, seed: i, expr: 'warm' }]); L.push(['guard', 250 - lt * 60, 1700, { move: 'push', turn: -PI / 2, eyes: 0.9 }]); crowd(L, 300, t, DAY); return { bloom: 0.35, shadow: '#f2e8d8', vignette: 0.55, cover: 0 }; };
  shot('6.5', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('6.5o')], ['there', bread], ['there', calm], ['the', school], ['people', K.old('6.5o'), -0.4]]));

  // ---------------------------------------------------------------- 6.6
  const protest = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 500; town(S, t, { dusk: 1 }); const grab = S.seg(lt, D * 0.35, D * 0.5), away = ez(S.seg(lt, D * 0.5, D));
    const px = lerp(0, 600, away); c3('villager', px, 300, 1400, t, { move: grab < 1 ? 'torch' : 'walk', turn: grab < 1 ? 0 : PI / 2, key: ['#ffc890', 1.6, -1], amb: 0.4, expr: 'angry' });
    if (grab < 1) { const [sx, sy, sk] = P(px + 30, 300 - 260, 1390); g.fillStyle = '#e8e0d0'; g.fillRect(sx - 50 * sk, sy - 40 * sk, 100 * sk, 60 * sk); g.fillStyle = '#8a1a1a'; g.fillRect(sx - 36 * sk, sy - 24 * sk, 72 * sk, 8 * sk); g.fillRect(sx - 36 * sk, sy - 8 * sk, 50 * sk, 8 * sk); }
    crowd([['guard', lerp(-500, px - 160, ez(grab)), 1400, { move: 'walk', turn: PI / 2, eyes: 0.9 }], ['guard', lerp(500, px + 160, ez(grab)), 1420, { move: 'walk', turn: -PI / 2, eyes: 0.9 }], ['villagerF', -600, 1700, { move: 'idle', turn: PI / 2 }], ['villager', 600, 1800, { move: 'idle', turn: -PI / 2, seed: 3 }]], 300, t, { key: ['#ffc890', 1.6, -1], rim: ['#ffd8a0', 2], amb: 0.4 });
    return { bloom: 0.45, shadow: '#f0d8c0', vignette: 0.65, cover: 0 }; };
  const speech = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = lerp(200, 100, ez(lt / D)); cam.z = lerp(0, 300, ez(lt / D)); cam.tilt = 0.12; K.sky('#04060c', '#101828', '#1c2438', { t, stars: 100 });
    K.box(-1800, 1800, -2400, 300, 3200, 3600, '#2a2c32', { windows: [[0.2, 0.3, 160, 240, 1], [0.7, 0.3, 160, 240, 1]] }); K.box(-400, 400, -1000, -880, 3060, 3200, '#3a3c42'); K.ground(300, '#14161a');
    c3('ruler', 0, -1000, 3120, t, { ...DOOM, move: 'pistol', turn: 0, key: ['#7dffb0', 2, 1], rim: ['#9affc8', 3], amb: 0.3 }); [-1, 1].forEach((sd, i) => { const [lx, ly] = P(sd * 1600, -2400, 3200), a = Math.sin(t * 0.8 + i) * 0.5, [tx, ty] = P(sd * 400 + Math.sin(a) * 1200, 300, 1600); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(lx, ly, tx, ty); gr.addColorStop(0, 'rgba(170,255,210,0.3)'); gr.addColorStop(1, 'rgba(170,255,210,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(lx, ly); g.lineTo(tx - 140, ty); g.lineTo(tx + 140, ty); g.closePath(); g.fill(); g.restore(); });
    const L = []; for (let i = 0; i < 24; i++) L.push([['villager', 'villagerF', 'oldwoman', 'child'][i % 4], -1500 + (i % 8) * 420 + (Math.floor(i / 8) % 2) * 200, 1000 + Math.floor(i / 8) * 400, { move: 'idle', turn: PI, seed: i }]); crowd(L, 300, t, NIGHTL);
    return { bloom: 0.55, shadow: '#c8d0dc', vignette: 0.75, cover: 0 }; };
  shot('6.6', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('6.6o')], ['there', protest], ["doom's", K.old('6.6o')], ['obey', speech]]));

  // ---------------------------------------------------------------- 6.7
  const names = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(700, 800, ez(lt / D)); town(S, t, { dusk: 1, castle: false }); const give = S.seg(lt, 0.4, 1.2);
    c3('ruler', 120, 300, 1350, t, { ...DOOM, move: give > 0.5 ? 'interact' : 'idle', turn: -PI / 2 + 0.3, key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2.4], amb: 0.45 }); c3('child', -120, 300, 1350, t, { move: 'interact', turn: PI / 2 - 0.3, key: ['#ffc890', 1.8, -1], amb: 0.45, expr: 'warm' });
    const [fx, fy, fk] = P(lerp(-60, 40, give), 300 - 90, 1330); g.fillStyle = '#c82040'; g.beginPath(); g.arc(fx, fy, 6 * fk, 0, TAU); g.fill(); g.strokeStyle = '#2a6a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, fy + 22 * fk); g.stroke();
    crowd([['villagerF', -420, 1600, { move: 'idle', turn: PI / 2, expr: 'warm' }], ['villager', 420, 1700, { move: 'idle', turn: -PI / 2 }]], 300, t, { key: ['#ffc890', 1.8, -1], amb: 0.45 }); return { bloom: 0.5, shadow: '#f0d8c0', vignette: 0.6, cover: 0 }; };
  const medicine = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 160; cam.z = 500; K.room(-700, 700, -350, 300, 1500, '#3a2a20', '#1a1208'); const dawn = S.seg(lt, 0, D); g.fillStyle = `rgba(255,220,170,${0.1 * dawn})`;
    c3('child', 160, 180, 1200, t, { move: 'death', turn: -PI / 2, shadow: false, key: ['#ffc890', 1.6, -1], amb: 0.4 }); K.box(-60, 420, 180, 300, 1150, 1300, '#4a3020'); c3('villagerF', -140, 300, 1150, t, { move: 'kneel', turn: PI / 2, key: ['#ffc890', 1.6, -1], amb: 0.4, expr: 'worried' });
    const arr = S.seg(lt, D * 0.4, D * 0.7); c3('guard', lerp(-900, -420, ez(arr)), 300, 1350, t, { move: arr < 1 ? 'walk' : 'interact', turn: PI / 2, eyes: 0.9, key: ['#ffc890', 1.6, -1], amb: 0.35 });
    const [bx, by] = P(lerp(-860, -330, ez(arr)), 300 - 120, 1330); S.glow(bx, by, 120, 'rgba(120,255,180,A)', 0.8); g.fillStyle = '#e8f0e8'; g.fillRect(bx - 18, by - 12, 36, 24); g.fillStyle = '#2a8a4a'; g.fillRect(bx - 4, by - 9, 8, 18); g.fillRect(bx - 9, by - 4, 18, 8);
    g.fillRect(0, 0, 0, 0); return { bloom: 0.5, shadow: '#e8d8c8', vignette: 0.7, cover: 0 }; };
  const vanish = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = 500; town(S, t, { night: 1, castle: false }); const take = S.seg(lt, D * 0.3, D);
    if (take < 1) c3('villager', lerp(0, -600, ez(take)), 300, 1500, t, { move: take > 0 ? 'walk' : 'talk', turn: take > 0 ? -PI / 2 : 0, key: ['#9ab0d8', 1.4, -1], amb: 0.3, alpha: 1 - S.seg(take, 0.8, 1) });
    crowd([['guard', lerp(400, -440, ez(take)), 1480, { move: 'walk', turn: take > 0 ? -PI / 2 : -PI / 2, eyes: 0.9 }], ['guard', lerp(-400, -760, ez(take)), 1520, { move: 'walk', turn: -PI / 2, eyes: 0.9 }]], 300, t, NIGHTL); return { bloom: 0.5, shadow: '#c8d0dc', vignette: 0.8, cover: 0 }; };
  const bothTrue = (S, t, lt, D) => { const { g } = S, W2 = S.W / 2; g.save(); g.beginPath(); g.rect(0, 0, W2, S.H); g.clip(); S.cam.x = -400; S.cam.y = 150; S.cam.z = 500; town(S, t, { dusk: 1, castle: false }); crowd([['child', -400, 1300, { move: 'torch', turn: PI / 2, expr: 'warm' }]], 300, t, DAY); g.restore();
    g.save(); g.beginPath(); g.rect(W2, 0, W2, S.H); g.clip(); S.cam.x = 400; town(S, t, { night: 1, castle: false }); g.restore(); g.fillStyle = '#000'; g.fillRect(W2 - 2, 0, 4, S.H); return { bloom: 0.45, vignette: 0.65, cover: 0 }; };
  shot('6.7', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('6.7o')], ['knows', names, -0.5], ['when', medicine], ['and', vanish], ['both', bothTrue]]));

  // ---------------------------------------------------------------- 6.8
  const podium = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(400, 600, ez(lt / D)); K.room(-1800, 1800, -900, 300, 2400, '#2a3a5a', '#14182a', { pool: 'rgba(200,220,255,0.2)' }); K.box(-200, 200, 120, 300, 1800, 1900, '#4a3a2a');
    c3('ruler', 0, 300, 1950, t, { ...DOOM, move: 'talk', turn: 0, key: ['#e0e8ff', 1.8, -1], rim: ['#7dffb0', 2.4], amb: 0.4 }); const L = []; for (let i = 0; i < 8; i++) L.push(['delegate', -1400 + i * 400, 1100 + (i % 2) * 100, { move: 'sit', turn: PI, seed: i }]); crowd(L, 300, t, { key: ['#e0e8ff', 1.6, -1], amb: 0.4 });
    if (Math.sin(t * 5) > 0.92) K.pop(t, t - 0.01, '255,255,255', 0.25); return { bloom: 0.45, shadow: '#dce0e8', vignette: 0.7, cover: 0 }; };
  const flyHome = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S, tb = D * 0.3, up = ez(S.seg(lt, D * 0.5, D)); cam.y = lerp(150, -200, up); cam.z = 300; cam.tilt = up * 0.3; K.shake(lt, [tb], 14);
    K.sky('#4a6a90', '#a0b4c8', '#e0e0d8', { t, clouds: 0.8 }); K.ground(300, '#4a4a4c'); for (let i = 0; i < 6; i++) K.box(-3000 + i * 1100, -2300 + i * 1100, -2400 - (i % 3) * 600, 300, 3600, 4000, '#5a6270', { windows: [[0.3, 0.2, 200, 300, 0], [0.6, 0.5, 200, 300, 1]] });
    const fly = 300 - up * 1600; c3('ruler', -200, fly, 1500, t, { ...DOOM, move: up > 0 ? 'spell' : 'push', turn: up > 0 ? 0 : PI / 2, key: ['#fff0d8', 1.8, -1], rim: ['#7dffb0', 2.6], amb: 0.5, shadow: up === 0 });
    if (up > 0) { const [fx, fy, fk] = P(-200, fly, 1500); S.flame(fx, fy + 10, 40 * fk, t, 5); S.glow(fx, fy, 200 * fk, 'rgba(255,170,90,A)', 0.8); }
    const hit = S.seg(lt, tb, tb + 0.6); c3('avSoldier', lerp(300, 800, ez(hit)), 300, 1500, t, { move: hit > 0.8 ? 'death' : hit > 0 ? 'hit' : 'run', turn: -PI / 2, ...DAY }); if (lt > tb - 0.1 && lt < tb + 0.3) { const [a, b] = P(-120, 150, 1500), [c, d] = P(300, 150, 1500); K.bolt(g, a, b, c, d, Math.floor(t * 20), 6, '#e8fff0', '#60ffa0'); }
    crowd([['officer', 900, 1300, { move: 'idle', turn: -PI / 2 }], ['officer', 1100, 1400, { move: 'interact', turn: -PI / 2, seed: 2 }]], 300, t, DAY); return { bloom: 0.5, shadow: '#ece4d8', vignette: 0.6, cover: 0 }; };
  shot('6.8', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('6.8o')], ['diplomatic', podium], ['he', flyHome]]));

  // ---------------------------------------------------------------- 6.9
  const overlook = (S, t, lt, D) => { const { cam, lerp, ez, P } = S; cam.y = 60; cam.z = lerp(0, 300, ez(lt / D)); cam.x = -300; K.sky('#04060c', '#0c1428', '#1a2848', { t, stars: 160 }); S.plane(300, -40000, 40000, S.cam.z + 30, 30000, '#06080c');
    for (let i = 0; i < 300; i++) { const [lx, ly, lk] = P((S.hash(i) - 0.5) * 8000, 300, 2000 + S.hash(i + 7) * 6000); S.g.fillStyle = S.hash(i + 2) > 0.85 ? 'rgba(125,255,176,0.9)' : 'rgba(255,200,120,0.8)'; S.g.fillRect(lx, ly, 2 * lk + 1, 2 * lk + 1); }
    K.box(-900, 200, 260, 300, 600, 1200, '#2a2c32'); c3('ruler', -300, 260, 1000, t, { ...DOOM, move: 'idle', turn: PI + 0.5, key: ['#9ab0d8', 1.6, 1], rim: ['#7dffb0', 3], amb: 0.2 }); return { bloom: 0.55, shadow: '#c8d2e0', vignette: 0.8, cover: 0 }; };
  const spread = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#0a1418'; g.fillRect(0, 0, S.W, S.H); const a = S.seg(lt, 0.3, D);
    for (let i = 0; i < 14; i++) { const cx = 300 + (i % 5) * 330 + S.hash(i) * 80, cy = 220 + Math.floor(i / 5) * 230 + S.hash(i + 3) * 60, d = Math.hypot(cx - 960, cy - 470) / 900; g.fillStyle = d < a ? `rgba(40,140,80,${0.5 + 0.3 * Math.sin(t * 2 + i)})` : '#2a3438';
      g.beginPath(); for (let k = 0; k <= 12; k++) { const an = k / 12 * TAU, r = 110 + (S.hash(i * 13 + k) - 0.5) * 50; g.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r * 0.8); } g.fill(); g.strokeStyle = '#0a1418'; g.lineWidth = 4; g.stroke(); }
    S.glow(960, 470, 120 + a * 900, 'rgba(90,255,160,A)', 0.3); g.fillStyle = '#7dffb0'; g.beginPath(); g.arc(960, 470, 12, 0, TAU); g.fill(); return { bloom: 0.5, vignette: 0.7, cover: 0 }; };
  const fixing = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 120; cam.z = lerp(400, 500, ez(lt / D)); K.room(-1200, 1200, -900, 300, 2200, '#1a2024', '#0c0e10', { tex: S.STONE, texA: 0.3 });
    const [gx, gy, gk] = P(300, -250, 1800), r = 380 * gk; const sg = g.createRadialGradient(gx - r * 0.3, gy - r * 0.3, r * 0.1, gx, gy, r); sg.addColorStop(0, '#5ab0ff'); sg.addColorStop(1, '#0a2050'); g.fillStyle = sg; g.beginPath(); g.arc(gx, gy, r, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(125,255,176,0.6)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(gx, gy, r, r * Math.abs(Math.cos(t * 0.5 + i * 0.5)), 0, 0, TAU); g.stroke(); }
    c3('ruler', -300, 300, 1400, t, { ...DOOM, move: 'spell', turn: PI / 2 + 0.3, ...GRN }); return { bloom: 0.6, vignette: 0.8, cover: 0 }; };
  const refuses = (S, t, lt, D) => { const r = fixing(S, t, lt, D), { g, P } = S, [gx, gy, gk] = P(300, -250, 1800); K.shake(lt, [0.3], 10); if (lt > 0.3) for (let i = 0; i < 5; i++) { const a = i * 1.3 + 0.4; K.bolt(g, gx, gy, gx + Math.cos(a) * 380 * gk, gy + Math.sin(a) * 380 * gk, i * 7, 3, '#fff0e0', '#ff5040'); }
    g.fillStyle = `rgba(160,20,10,${0.25 * S.seg(lt, 0.3, 1)})`; g.fillRect(0, 0, S.W, S.H); return r; };
  shot('6.9', (S, t, u, s) => K.beats(S, t, s, [[null, overlook], ['if', spread], ['in', K.old('6.9o')], ['fix', fixing, -0.8], ['the', refuses]]));
})();
