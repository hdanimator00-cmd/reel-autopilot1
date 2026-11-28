// YouTube thumbnails for the Doctor Doom film (render with ?ch=thumbs&shot=thumbN&still=1). Same 3D cast and grade as the film;
// original designs only (no Marvel logo, no official art). Titles are drawn on the finished frame (FILM.overlay), never graded.
(() => {
  const { shot } = FILM, PI = Math.PI;
  // big words on the final frame: lines = [[text, colour 0 white | 1 accent | 2 red, size factor]]
  const words = (lines, o = {}) => (g) => { const size = o.size || 190; g.save(); g.textAlign = o.align || 'left'; g.textBaseline = 'top'; let y = o.y || 120;
    lines.forEach(([txt, c, f = 1]) => { const sz = size * f; g.font = `400 ${sz}px Anton, Impact, sans-serif`; g.lineJoin = 'round';
      g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = 36; g.shadowOffsetY = 8; g.lineWidth = sz * 0.1; g.strokeStyle = '#000'; g.strokeText(txt, o.x || 90, y); g.shadowBlur = 0; g.shadowOffsetY = 0;
      g.fillStyle = c === 1 ? (o.accent || '#5dff9a') : c === 2 ? '#ff3b2f' : '#ffffff'; g.fillText(txt, o.x || 90, y); y += sz * 1.0; }); g.restore(); };
  const pillars = (S) => { for (let i = 0; i < 6; i++) { const x = i < 3 ? 40 + i * 150 : S.W - 40 - (i - 3) * 150; S.g.fillStyle = '#071010'; S.g.fillRect(x - 45, 0, 90, S.H); S.g.fillStyle = 'rgba(110,255,170,0.3)'; S.g.fillRect(x + (i < 3 ? 41 : -45), 0, 4, S.H); } };

  // 1 THE MAN BEHIND THE MASK: close on the iron mask, eyes burning green, the throne-room light behind
  shot('thumb1', (S) => { const g = S.g; g.fillStyle = '#020504'; g.fillRect(0, 0, S.W, S.H); pillars(S); S.glow(S.W * 0.7, S.CY - 140, 1000, 'rgba(90,255,160,A)', 0.55);
    S.rays(S.W * 0.7, -200, S.W * 0.7, S.H, 800, 'rgba(120,255,180,A)', 0.3, 3, 9); S.cam.y = 122; S.cam.z = 0; S.cam.sx = 420;
    K.c3('ruler', 0, 300, 78, 2, { move: 'idle', eyes: 1, turn: -0.3, key: ['#ffb070', 2, -1], rim: ['#7dffb0', 7], amb: 0.12, shadow: false }); S.cam.sx = 0;
    FILM.overlay = words([['THE MAN', 0], ['BEHIND THE', 0, 0.7], ['MASK', 1, 1.5]], { y: 150, size: 170 }); return { bloom: 0.6, shadow: '#c4d6cf', vignette: 0.75, grain: 0.06 }; });

  // 2 ORPHAN -> TYRANT: the boy alone in the snow / the armoured king in green light, split on a diagonal
  shot('thumb2', (S) => { const g = S.g; g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(S.W * 0.56, 0); g.lineTo(S.W * 0.44, S.H); g.lineTo(0, S.H); g.clip();
    S.cam.y = 170; S.cam.z = 0; S.cam.sx = -470; K.sky('#4a5a72', '#9aa8ba', '#dfe4ea'); K.ground(300, '#e4e8ee', 30, 9000); K.forest(24, -3000, -300, 2500, 7000, 300, 5, { col: '#3a4856', snow: 'rgba(240,244,250,0.85)', h: 600 });
    K.c3('boy', 0, 300, 300, 1, { move: 'idle', turn: 0.25, key: ['#d0dcf0', 1.6, 1], rim: ['#ffffff', 3], amb: 0.55 }); K.snow(2, 600, 3000, 1.5, { size: 4 }); g.restore();
    g.save(); g.beginPath(); g.moveTo(S.W * 0.56, 0); g.lineTo(S.W, 0); g.lineTo(S.W, S.H); g.lineTo(S.W * 0.44, S.H); g.clip(); g.fillStyle = '#010402'; g.fillRect(0, 0, S.W, S.H);
    S.glow(S.W * 0.8, S.CY - 160, 800, 'rgba(90,255,160,A)', 0.6); K.embers(2, 150, { x0: 0, x1: 1400, y0: -600, y1: 300, z0: 300, z1: 1200 }, { col: 'rgba(130,255,190,A)', size: 3 });
    S.cam.y = 135; S.cam.sx = 520; K.c3('ruler', 0, 300, 150, 2, { move: 'idle', eyes: 1, turn: -0.35, key: ['#ffb070', 1.8, -1], rim: ['#7dffb0', 7], amb: 0.1, shadow: false }); S.cam.sx = 0; g.restore();
    g.strokeStyle = '#000'; g.lineWidth = 16; g.beginPath(); g.moveTo(S.W * 0.56, 0); g.lineTo(S.W * 0.44, S.H); g.stroke();
    FILM.overlay = (c) => { words([['ORPHAN', 0]], { x: 70, y: 70, size: 175 })(c); words([['TYRANT', 1]], { x: S.W - 70, y: S.H - 290, size: 190, align: 'right' })(c); };
    return { bloom: 0.5, shadow: '#d6e0da', vignette: 0.55, grain: 0.06 }; });

  // 3 HE WAS ALMOST RIGHT: him close and low against a burning sky, his castle and rows of guards behind
  shot('thumb3', (S) => { const { cam } = S; cam.y = 200; cam.z = 0; cam.tilt = 0.22; K.sky('#140f1c', '#7a3a30', '#ff9a50', { sun: [S.W * 0.36, S.CY + 260, 90], sunGlow: 'rgba(255,150,80,A)' });
    K.castle(-900, 100, 9000, 3.2, '#120f12', 1); K.ground(300, '#120e0c', 30, 9000);
    const gl = []; for (let i = 0; i < 8; i++) [-1, 1].forEach((sd) => gl.push(['guard', -600 + sd * (220 + i * 26), 1100 + i * 420, { id: `tg${sd}${i}`, turn: -sd * 0.5 }])); K.crowd3(gl.sort((a, b) => b[2] - a[2]), 300, 0.5, { key: ['#ff9a60', 1.2, -1], rim: ['#ff7040', 3], amb: 0.15 });
    cam.y = 150; cam.tilt = 0.12; cam.sx = 480; K.c3('ruler', 0, 300, 175, 2, { move: 'idle', eyes: 1, turn: -0.45, wind: 1.4, key: ['#ff9a60', 2, -1], rim: ['#ffc080', 6], amb: 0.12, shadow: false }); cam.sx = 0;
    FILM.overlay = words([['HE WAS', 0, 0.7], ['ALMOST', 0], ['RIGHT', 1, 1.15]], { y: 110, size: 185, accent: '#ffd23a' }); return { bloom: 0.55, shadow: '#f0dcd0', vignette: 0.65, grain: 0.06 }; });

  // 4 ONE MISTAKE: the machine's portal tearing open with burning eyes; the young scientist in its red light
  shot('thumb4', (S) => { const g = S.g; g.fillStyle = '#020202'; g.fillRect(0, 0, S.W, S.H); const cx = S.W * 0.7, cy = S.CY - 60;
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const a = i * 0.47, r = (i * 9) % 560; g.strokeStyle = `rgba(255,${70 + (i % 3) * 40},30,${0.6 * (1 - r / 560)})`; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, r, a, a + 1.3); g.stroke(); } g.restore();
    S.glow(cx, cy, 950, 'rgba(255,60,20,A)', 0.6); [-1, 1].forEach((sd) => { S.glow(cx + sd * 95, cy - 30, 140, 'rgba(255,80,30,A)', 1); S.glow(cx + sd * 95, cy - 30, 36, 'rgba(255,240,180,A)', 1); });
    K.embers(2, 220, { x0: -900, x1: 1300, y0: -700, y1: 300, z0: 300, z1: 1400 }, { col: 'rgba(255,170,90,A)', size: 3.5 }); S.cam.y = 135; S.cam.z = 0; S.cam.sx = -470;
    K.c3('student', 0, 300, 175, 0.6, { move: 'hit', turn: 0.9, key: ['#ff6a30', 3, 1], rim: ['#ffb070', 6], amb: 0.08, shadow: false }); S.cam.sx = 0;
    FILM.overlay = words([['ONE', 0, 0.8], ['MISTAKE', 2, 1.15]], { x: S.W - 70, y: S.H - 470, size: 180, align: 'right' }); return { bloom: 0.7, shadow: '#f2d4c8', vignette: 0.7, grain: 0.06 }; });

  // 5 HE NEVER TOOK IT OFF: the half-lit mask, and the red demon's eyes waiting in the dark behind him
  shot('thumb5', (S) => { const g = S.g; g.fillStyle = '#020101'; g.fillRect(0, 0, S.W, S.H); S.cam.y = 150; S.cam.z = 0; K.demon(1500, 300, 3800, 2, 1.4, 0.95);
    S.cam.y = 122; S.cam.sx = -380; K.c3('ruler', 0, 300, 78, 2, { move: 'idle', eyes: 1, turn: 0.5, key: ['#ff5a30', 2.4, 1], rim: ['#7dffb0', 6], amb: 0.04, shadow: false }); S.cam.sx = 0;
    FILM.overlay = words([['HE NEVER', 0, 0.75], ['TOOK IT', 0, 0.75], ['OFF', 2, 1.5]], { x: S.W - 70, y: 120, size: 170, align: 'right' }); return { bloom: 0.6, shadow: '#e8d0ca', vignette: 0.75, grain: 0.06 }; });
})();
// ================================================================ 2D movie thumbnail: the cracked mask, the scarred face beneath, "HE WAS RIGHT?"
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2;
  shot('poster', (S) => { const g = S.g, t = 2.3;
    // storm sky, a green-lit castle on the horizon, lightning
    K.sky('#020406', '#0a1a14', '#123a26', { t, clouds: 0.9 }); S.cam.y = 0; S.cam.z = 0; K.ridge(9000, 300, 1400, 4, '#061008', { sharp: 1 }); K.castle(-2600, -200, 7000, 2.2, '#0a0e0c');
    const [cx, cy] = S.P(-2600, -1900, 7000); S.glow(cx, cy, 260, 'rgba(125,255,176,A)', 0.7); K.bolt(g, 120, S.BAR - 40, 420, 620, 7, 6, '#effff4', '#60ffa0'); K.bolt(g, 300, -20, 160, 380, 19, 4, '#effff4', '#60ffa0');
    S.glow(S.W * 0.66, S.CY + 40, 1100, 'rgba(60,255,150,A)', 0.35);
    // the head, huge, on the right: armour mask, with the left half broken away to the scarred face
    const hx = S.W * 0.66, sc = 13, hy = S.CY + 10, fy = hy + 165 * sc, L = [-0.5, -0.8], rim = 'rgba(125,255,176,0.9)';
    C2.draw(g, 'ruler', hx, fy, sc, { view: 0.08, t: 0, light: L, rim, eyes: 1, eyeCol: '#7dffb0' });
    const mx = hx + 22, crack = [[mx - 10, hy - 200], [mx + 22, hy - 120], [mx - 18, hy - 50], [mx + 16, hy + 20], [mx - 14, hy + 90], [mx + 12, hy + 150], [mx - 6, hy + 210]];
    g.save(); g.beginPath(); g.moveTo(hx - 600, hy - 400); crack.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(hx - 600, hy + 400); g.closePath(); g.clip(); g.beginPath(); g.ellipse(mx, hy + 5, 150, 190, 0, 0, TAU); g.clip(); C2.draw(g, 'victorScarred', hx + 10, fy - 80, sc * 1.02, { view: 0.08, t: 0, light: L, rim: 'rgba(255,190,120,0.8)', expr: 'angry' });
    const fire = g.createLinearGradient(hx - 300, 0, hx, 0); fire.addColorStop(0, 'rgba(255,120,40,0)'); fire.addColorStop(1, 'rgba(255,120,40,0.25)'); g.fillStyle = fire; g.fillRect(hx - 600, hy - 400, 600, 800); g.restore();
    // the broken edge: hot and jagged, with sparks and flying shards
    g.save(); g.lineJoin = 'miter'; [[16, 'rgba(255,140,50,0.35)'], [6, 'rgba(255,200,120,0.9)'], [2, '#fff6e0']].forEach(([w, c]) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); crack.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }); g.restore();
    for (let i = 0; i < 14; i++) { const [x, y] = crack[i % crack.length], a = S.hash(i) * TAU, d = 40 + S.hash(i + 3) * 200; g.save(); g.translate(x - Math.abs(Math.cos(a)) * d, y + Math.sin(a) * d * 0.6); g.rotate(a); g.fillStyle = '#7a8288'; g.beginPath(); g.moveTo(-14, -8); g.lineTo(16, -4); g.lineTo(4, 12); g.closePath(); g.fill(); g.strokeStyle = 'rgba(125,255,176,0.8)'; g.lineWidth = 1.5; g.stroke(); g.restore(); }
    K.embers(t, 220, { x0: -1600, x1: 1600, y0: -900, y1: 300, z0: 600, z1: 2400 }, { col: 'rgba(255,170,90,A)' });
    const sh = g.createLinearGradient(0, 0, S.W * 0.55, 0); sh.addColorStop(0, 'rgba(0,0,0,0.75)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(0, 0, S.W, S.H);
    // the words, drawn on the finished frame
    FILM.overlay = (c) => { c.save(); c.textAlign = 'left'; c.textBaseline = 'top'; c.lineJoin = 'round';
      const line = (txt, x, y, sz, fill, tr = 0) => { c.font = `400 ${sz}px Anton, Impact, sans-serif`; c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 40; c.shadowOffsetY = 10; c.lineWidth = sz * 0.09; c.strokeStyle = '#000'; c.strokeText(txt, x, y); c.shadowBlur = 0; c.shadowOffsetY = 0; c.fillStyle = fill; c.fillText(txt, x, y); };
      line('DOCTOR DOOM', 96, 150, 104, '#5dff9a'); line('HE WAS', 90, 270, 230, '#ffffff'); line('RIGHT?', 90, 500, 270, '#ffffff');
      c.fillStyle = '#ff3b2f'; c.fillRect(96, 800, 520, 12); c.restore(); };
    return { bloom: 0.45, shadow: '#e8f0ec', vignette: 0.55, grain: 0.05, cover: 0 }; });
})();
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2;
  const say = (lines) => (c) => { c.save(); c.textBaseline = 'top'; c.lineJoin = 'round'; lines.forEach(([txt, x, y, sz, fill, align = 'left']) => { c.textAlign = align; c.font = `400 ${sz}px Anton, Impact, sans-serif`; c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 40; c.shadowOffsetY = 10; c.lineWidth = sz * 0.09; c.strokeStyle = '#000'; c.strokeText(txt, x, y); c.shadowBlur = 0; c.shadowOffsetY = 0; c.fillStyle = fill; c.fillText(txt, x, y); }); c.restore(); };
  const head = (g, n, x, y, sc, o = {}) => C2.draw(g, n, x, y + 165 * sc, sc, { view: 0.08, t: 0, light: [-0.5, -0.8], ...o });
  // 2 the three words: Doom close, "I WAS WRONG" struck through in red
  shot('poster2', (S) => { const g = S.g, t = 2; g.fillStyle = '#030405'; g.fillRect(0, 0, S.W, S.H); S.glow(S.W * 0.7, S.CY, 900, 'rgba(60,255,150,A)', 0.3);
    head(g, 'ruler', S.W * 0.7, S.CY - 10, 12, { rim: 'rgba(125,255,176,0.9)', eyes: 1, eyeCol: '#7dffb0' }); K.embers(t, 160, { x0: -1500, x1: 1500, y0: -900, y1: 300, z0: 600, z1: 2400 }, { col: 'rgba(125,255,176,A)' });
    const sh = g.createLinearGradient(0, 0, S.W * 0.6, 0); sh.addColorStop(0, 'rgba(0,0,0,0.8)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(0, 0, S.W, S.H);
    FILM.overlay = (c) => { say([['3 WORDS', 90, 120, 150, '#5dff9a'], ['HE NEVER', 90, 290, 170, '#ffffff'], ['SAID', 90, 470, 170, '#ffffff']])(c);
      c.save(); c.font = '400 92px "Cormorant Garamond", Georgia, serif'; c.fillStyle = '#ffffff'; c.fillText('"I was wrong."', 96, 760); c.strokeStyle = '#ff2a20'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 790); c.lineTo(640, 760); c.stroke(); c.restore(); };
    return { bloom: 0.5, vignette: 0.6, grain: 0.05, cover: 0 }; });
  // 3 hero or villain: the same man split down the middle, sunlit hero armour vs green dark iron
  shot('poster3', (S) => { const g = S.g, mid = S.W * 0.62;
    g.save(); g.beginPath(); g.rect(0, 0, mid, S.H); g.clip(); const a = g.createLinearGradient(0, 0, 0, S.H); a.addColorStop(0, '#2a5a9a'); a.addColorStop(1, '#d8a860'); g.fillStyle = a; g.fillRect(0, 0, S.W, S.H); S.glow(mid - 500, 160, 500, 'rgba(255,240,200,A)', 0.35);
    head(g, 'heroArmor', mid - 10, S.CY - 20, 11, { light: [0.4, -0.8], rim: 'rgba(255,255,240,0.9)', eyes: 0.9, eyeCol: '#aef0ff' }); g.restore();
    g.save(); g.beginPath(); g.rect(mid, 0, S.W - mid, S.H); g.clip(); g.fillStyle = '#030605'; g.fillRect(0, 0, S.W, S.H); S.glow(mid + 300, S.CY, 700, 'rgba(60,255,150,A)', 0.35);
    head(g, 'ruler', mid - 10, S.CY - 20, 11, { rim: 'rgba(125,255,176,0.9)', eyes: 1, eyeCol: '#7dffb0' }); g.restore();
    g.save(); [[18, 'rgba(255,200,120,0.4)'], [5, '#fff6e0']].forEach(([w, c]) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 10; i++) g.lineTo(mid + (i % 2 ? 18 : -18), i * S.H / 10); g.stroke(); }); g.restore();
    const sh = g.createLinearGradient(0, 0, S.W * 0.45, 0); sh.addColorStop(0, 'rgba(0,0,0,0.7)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(0, 0, S.W, S.H);
    FILM.overlay = say([['HERO', 80, 140, 220, '#ffffff'], ['OR', 80, 370, 130, '#ffd24a'], ['VILLAIN?', 80, 500, 220, '#5dff9a']]); return { bloom: 0.45, vignette: 0.5, grain: 0.05, cover: 0 }; });
  // 4 the God Emperor: white throne, gold light, an army kneeling
  shot('poster4', (S) => { const g = S.g, t = 2; const bg = g.createRadialGradient(S.W / 2, S.CY - 100, 50, S.W / 2, S.CY, S.W * 0.7); bg.addColorStop(0, '#fff4d0'); bg.addColorStop(0.35, '#d8a040'); bg.addColorStop(1, '#2a1a08'); g.fillStyle = bg; g.fillRect(0, 0, S.W, S.H);
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + 0.1; g.fillStyle = 'rgba(255,230,170,0.08)'; g.beginPath(); g.moveTo(S.W / 2, S.CY - 120); g.lineTo(S.W / 2 + Math.cos(a) * 2000, S.CY - 120 + Math.sin(a) * 2000); g.lineTo(S.W / 2 + Math.cos(a + 0.12) * 2000, S.CY - 120 + Math.sin(a + 0.12) * 2000); g.fill(); } g.restore();
    head(g, 'godking', S.W / 2, S.CY - 110, 8.5, { light: [0, -1], rim: 'rgba(255,240,200,0.9)', eyes: 1, eyeCol: '#ffe9a0' });
    const fl = g.createLinearGradient(0, S.H * 0.72, 0, S.H); fl.addColorStop(0, 'rgba(20,12,4,0)'); fl.addColorStop(1, 'rgba(20,12,4,0.85)'); g.fillStyle = fl; g.fillRect(0, 0, S.W, S.H);
    FILM.overlay = say([['HE BECAME', 960, 70, 120, '#ffffff', 'center'], ['GOD', 1560, 330, 260, '#ffd24a', 'center'], ['…AND STILL', 340, 380, 110, '#ffffff', 'center'], ['LOST', 340, 500, 170, '#ff3b2f', 'center']]); return { bloom: 0.45, shadow: '#fff4e4', vignette: 0.6, grain: 0.05, cover: 0 }; });
  // 5 orphan to tyrant: a small boy in the snow, a giant iron silhouette with green eyes in the storm above him
  shot('poster5', (S) => { const { g, cam } = S, t = 3; cam.y = 220; cam.z = 0; cam.tilt = 0.05; K.sky('#0a1018', '#2a3a48', '#6a7888', { t, clouds: 0.9 }); K.ground(300, '#b4bece');
    g.save(); g.globalAlpha = 0.85; head(g, 'ruler', S.W * 0.6, 300, 8, { light: [0, -1], rim: 'rgba(125,255,176,0.8)', eyes: 1, eyeCol: '#7dffb0' }); g.globalCompositeOperation = 'source-atop'; const fog = g.createLinearGradient(0, 0, 0, S.H); fog.addColorStop(0, 'rgba(10,16,24,0.2)'); fog.addColorStop(1, 'rgba(120,135,150,0.95)'); g.fillStyle = fog; g.fillRect(0, 0, S.W, S.H); g.restore();
    [-1, 1].forEach((sd) => S.glow(S.W * 0.6 + sd * 92, 300 + 8, 120, 'rgba(125,255,176,A)', 0.9)); K.snow(t, 900, 3000, 2.6, { size: 4 });
    K.c3('boy', -330, 300, 560, t, { move: 'idle', turn: PI + 0.3, key: ['#d0dcf0', 1.6, -1], rim: ['#ffffff', 2.5], amb: 0.55 }); S.g.fillStyle = 'rgba(0,0,0,0)';
    FILM.overlay = say([['FROM ORPHAN', 1260, 640, 140, '#ffffff', 'center'], ['TO TYRANT', 1260, 790, 170, '#5dff9a', 'center']]); return { bloom: 0.45, shadow: '#e0e6ee', vignette: 0.6, grain: 0.05, cover: 0 }; });
})();
// ================================================================ channel art for "The Villain Archive"
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2;
  const head = (g, n, x, y, sc, o = {}) => C2.draw(g, n, x, y + 165 * sc, sc, { view: 0.08, t: 0, light: [-0.5, -0.8], ...o });
  const txt = (c, s, x, y, sz, fill, o = {}) => { c.save(); c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.font = `${o.w || 400} ${sz}px ${o.font || 'Anton, Impact, sans-serif'}`; if (o.sp) c.letterSpacing = o.sp + 'px';
    c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = o.blur ?? 30; c.lineJoin = 'round'; if (o.stroke !== false) { c.lineWidth = sz * 0.08; c.strokeStyle = '#000'; c.strokeText(s, x, y); } c.shadowBlur = 0; c.fillStyle = fill; c.fillText(s, x, y); c.restore(); };
  // banner: 1920x1080 here, exported as 2560x1440; everything important inside the centre safe area (1160x318 at this scale)
  shot('banner', (S) => { const g = S.g; const bg = g.createLinearGradient(0, 0, 0, S.H); bg.addColorStop(0, '#05070a'); bg.addColorStop(1, '#0c0a10'); g.fillStyle = bg; g.fillRect(0, 0, S.W, S.H);
    S.glow(S.W / 2, S.CY, 900, 'rgba(60,255,150,A)', 0.18); S.glow(S.W * 0.18, S.CY, 600, 'rgba(255,60,40,A)', 0.2); S.glow(S.W * 0.82, S.CY, 600, 'rgba(255,200,90,A)', 0.2);
    for (let i = 0; i < 160; i++) { g.globalAlpha = 0.2 + S.hash(i) * 0.5; g.fillStyle = '#e8f0ff'; g.fillRect(S.hash(i + 1) * S.W, S.hash(i + 2) * S.H, 1.5, 1.5); } g.globalAlpha = 1;
    // a gallery of villains fading into the dark either side of the title
    [['demon', 0.1, 1.3, 'rgba(255,80,60,0.8)', 300], ['godking', 0.24, 1.8, 'rgba(255,230,160,0.8)', 0], ['ruler', 0.76, 1.8, 'rgba(125,255,176,0.9)', 0], ['herald', 0.9, 1.6, 'rgba(200,220,255,0.8)', 0]].forEach(([n, x, sc, rim, dy]) => {
      g.save(); g.globalAlpha = 0.85; if (n === 'demon') C2.draw(g, n, S.W * x, S.CY + 330, 0.9, { t: 1 }); else C2.draw(g, n, S.W * x, S.CY + 340 + dy, sc, { view: 0.1, t: 0, light: [0, -1], rim, eyes: 1, eyeCol: n === 'ruler' ? '#7dffb0' : '#ffe9a0' }); g.restore(); });
    const fade = g.createLinearGradient(0, 0, S.W, 0); fade.addColorStop(0, 'rgba(5,7,10,0.85)'); fade.addColorStop(0.12, 'rgba(5,7,10,0)'); fade.addColorStop(0.88, 'rgba(5,7,10,0)'); fade.addColorStop(1, 'rgba(5,7,10,0.85)'); g.fillStyle = fade; g.fillRect(0, 0, S.W, S.H);
    const band = g.createLinearGradient(0, S.CY - 170, 0, S.CY + 170); band.addColorStop(0, 'rgba(0,0,0,0)'); band.addColorStop(0.5, 'rgba(0,0,0,0.55)'); band.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = band; g.fillRect(S.W * 0.2, S.CY - 170, S.W * 0.6, 340);
    FILM.overlay = (c) => { txt(c, 'THE VILLAIN ARCHIVE', S.W / 2, S.CY - 30, 120, '#ffffff', { sp: 4 }); c.fillStyle = '#5dff9a'; c.fillRect(S.W / 2 - 300, S.CY + 48, 600, 5);
      txt(c, 'ANIMATED ORIGIN STORIES OF THE GREATEST VILLAINS', S.W / 2, S.CY + 92, 34, '#d8e0dc', { stroke: false, sp: 3, blur: 10 }); txt(c, 'NEW FILM EVERY FRIDAY', S.W / 2, S.CY + 140, 26, '#5dff9a', { stroke: false, sp: 5, blur: 8 }); };
    return { bloom: 0.4, vignette: 0.4, grain: 0.04, cover: 0 }; });
  // profile picture: the iron mask, centred for a circle crop
  shot('avatar', (S) => { const g = S.g; g.fillStyle = '#040605'; g.fillRect(0, 0, S.W, S.H); S.glow(S.W / 2, S.CY, 520, 'rgba(60,255,150,A)', 0.45);
    head(g, 'ruler', S.W / 2, S.CY - 40, 15, { rim: 'rgba(125,255,176,0.9)', eyes: 1, eyeCol: '#7dffb0' });
    const v = g.createRadialGradient(S.W / 2, S.CY, 380, S.W / 2, S.CY, 560); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.9)'); g.fillStyle = v; g.fillRect(0, 0, S.W, S.H);
    return { bloom: 0.45, vignette: 0.2, grain: 0.03, cover: 0 }; });
  // watermark: small "VA" mark for the video corner
  shot('mark', (S) => { const g = S.g; g.fillStyle = '#000'; g.fillRect(0, 0, S.W, S.H); g.save(); g.translate(S.W / 2, S.CY); g.fillStyle = '#0c1a12'; g.beginPath(); g.arc(0, 0, 420, 0, TAU); g.fill(); g.lineWidth = 26; g.strokeStyle = '#5dff9a'; g.stroke(); g.restore();
    FILM.overlay = (c) => txt(c, 'VA', S.W / 2, S.CY + 10, 420, '#ffffff', { stroke: false, blur: 0 }); return { bloom: 0, vignette: 0, grain: 0, cover: 0 }; });
})();
