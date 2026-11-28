// Chapter 8 "Legacy". The artist's desk is an anonymous 1960s desk: no real person is shown.
(() => {
  const { shot } = FILM, PI = Math.PI;
  const at = (s, f) => s.words[Math.min(s.words.length - 1, Math.floor(s.words.length * f))].start;
  const paper = (S, x, y, w, h) => { const g = S.g; g.fillStyle = '#ece4d0'; g.fillRect(x, y, w, h); g.save(); g.globalAlpha = 0.18; g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(S.STONE, 'repeat'); g.fillRect(x, y, w, h); g.restore(); };
  // a rough pencil sketch of the hooded, armoured figure, drawn up to fraction k (0..1)
  function sketch(S, cx, cy, s, k, t, ink = 'rgba(40,36,32,A)') { const g = S.g, L = [
      [[0, -300], [-70, -230], [-90, -120], [-60, -60]], [[0, -300], [70, -230], [90, -120], [60, -60]], [[-45, -180], [0, -200], [45, -180], [40, -110], [0, -90], [-40, -110], [-45, -180]],
      [[-30, -160], [-8, -160]], [[8, -160], [30, -160]], [[-60, -60], [-150, -20], [-170, 120], [-120, 360]], [[60, -60], [150, -20], [170, 120], [120, 360]],
      [[-150, -20], [-200, 40], [-230, 200]], [[150, -20], [200, 40], [230, 200]], [[-80, 0], [80, 0], [70, 160], [-70, 160], [-80, 0]], [[-120, 360], [-40, 380], [40, 380], [120, 360]]];
    const n = L.length * k; g.save(); g.translate(cx, cy); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
    L.forEach((ln, i) => { const f = Math.max(0, Math.min(1, n - i)); if (f <= 0) return; for (let p2 = 0; p2 < 2; p2++) { g.strokeStyle = ink.replace('A', 0.5 + p2 * 0.35); g.lineWidth = 2.6 / s; g.beginPath();
      const m = Math.max(2, Math.ceil(ln.length * f)); ln.slice(0, m).forEach(([x, y], j) => { const jx = x + (S.hash(i * 9 + j + p2 * 3) - 0.5) * 6, jy = y + (S.hash(i * 5 + j + p2) - 0.5) * 6; j ? g.lineTo(jx, jy) : g.moveTo(jx, jy); }); g.stroke(); } }); g.restore(); }

  // 8.1 a 1960s artist's desk: pencils, ink, a drawing board with a rough sketch of an armoured, hooded figure
  shot('8.1o', (S, t, u) => { const { g, ez, lerp } = S; g.fillStyle = '#2a1c12'; g.fillRect(0, 0, S.W, S.H); const z = lerp(1, 1.12, ez(u)); g.save(); g.translate(S.W / 2, S.CY); g.scale(z, z); g.translate(-S.W / 2, -S.CY);
    S.glow(S.W * 0.3, S.BAR, 1400, 'rgba(255,220,160,A)', 0.4); paper(S, 520, 170, 880, 760); sketch(S, 960, 600, 1.0, ez(S.seg(u, 0.05, 0.9)), t);
    g.fillStyle = '#111'; g.beginPath(); g.ellipse(320, 760, 70, 40, 0, 0, PI * 2); g.fill(); g.fillStyle = '#0a0a0a'; g.fillRect(270, 690, 100, 70);
    [[1500, 400, 0.4], [1520, 470, 0.35], [1480, 540, 0.5]].forEach(([x, y, r]) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#c8a040'; g.fillRect(0, -7, 260, 14); g.fillStyle = '#e8c8a0'; g.beginPath(); g.moveTo(260, -7); g.lineTo(300, 0); g.lineTo(260, 7); g.fill(); g.restore(); });
    const n = ez(S.seg(u, 0.05, 0.9)), px = 960 + Math.sin(t * 3) * 120 * (1 - n), py = 600 - 200 + n * 300; g.save(); g.translate(px, py); g.rotate(-0.6); g.fillStyle = '#d8b880'; g.fillRect(-10, -260, 20, 260); g.fillStyle = '#2a1a10'; g.beginPath(); g.moveTo(-10, 0); g.lineTo(0, 30); g.lineTo(10, 0); g.fill();
    K.hand(g, 30, -215, 0.95, Math.PI - 0.2, '#c8946a', { curl: 0.85, sleeve: '#3a3e4a' }); g.restore(); g.restore(); return { bloom: 0.35, shadow: '#f0e4d0', vignette: 0.7 }; });

  // 8.2 pages turn on the drawing board: a castle, a throne, then small panels of a camp, a woman, a machine, a mask
  shot('8.2o', (S, t, u) => { const { g, ez } = S; g.fillStyle = '#2a1c12'; g.fillRect(0, 0, S.W, S.H); S.glow(S.W * 0.3, S.BAR, 1400, 'rgba(255,220,160,A)', 0.4);
    const page = Math.min(2, Math.floor(u * 3)), flip = (u * 3) % 1; paper(S, 520, 170, 880, 760); g.strokeStyle = '#1a1612'; g.lineWidth = 4;
    const ink = (fn) => { g.save(); g.strokeStyle = '#1a1612'; g.fillStyle = '#1a1612'; g.lineWidth = 3; fn(); g.restore(); };
    if (page === 0) ink(() => { g.beginPath(); g.moveTo(700, 860); g.lineTo(700, 500); g.lineTo(760, 430); g.lineTo(820, 500); g.lineTo(820, 860); g.moveTo(820, 640); g.lineTo(1100, 640); g.lineTo(1100, 860); g.moveTo(1100, 860); g.lineTo(1100, 460); g.lineTo(1160, 390); g.lineTo(1220, 460); g.lineTo(1220, 860); g.moveTo(600, 860); g.lineTo(1320, 860); g.stroke(); });
    if (page === 1) ink(() => { g.beginPath(); g.moveTo(860, 860); g.lineTo(860, 420); g.lineTo(960, 280); g.lineTo(1060, 420); g.lineTo(1060, 860); g.moveTo(800, 860); g.lineTo(1120, 860); g.stroke(); sketch(S, 960, 650, 0.55, 1, t); });
    if (page === 2) { const P2 = [[560, 210], [970, 210], [560, 560], [970, 560]]; P2.forEach(([x, y], i) => { g.strokeRect(x, y, 390, 330); ink(() => { g.beginPath();
      if (i === 0) { g.moveTo(x + 40, y + 300); g.lineTo(x + 120, y + 200); g.lineTo(x + 200, y + 300); g.moveTo(x + 220, y + 300); g.lineTo(x + 220, y + 220); g.lineTo(x + 340, y + 220); g.lineTo(x + 340, y + 300); }
      if (i === 1) { g.arc(x + 195, y + 120, 40, 0, PI * 2); g.moveTo(x + 195, y + 160); g.quadraticCurveTo(x + 120, y + 300, x + 100, y + 320); g.moveTo(x + 195, y + 160); g.quadraticCurveTo(x + 270, y + 300, x + 290, y + 320); }
      if (i === 2) { g.rect(x + 60, y + 60, 100, 240); g.moveTo(x + 260, y + 300); g.lineTo(x + 260, y + 120); g.quadraticCurveTo(x + 300, y + 60, x + 340, y + 120); g.lineTo(x + 340, y + 300); }
      if (i === 3) { g.moveTo(x + 130, y + 100); g.quadraticCurveTo(x + 195, y + 60, x + 260, y + 100); g.lineTo(x + 250, y + 260); g.quadraticCurveTo(x + 195, y + 300, x + 140, y + 260); g.closePath(); g.moveTo(x + 150, y + 160); g.lineTo(x + 180, y + 160); g.moveTo(x + 210, y + 160); g.lineTo(x + 240, y + 160); }
      g.stroke(); }); }); }
    if (flip > 0.75 && page < 2) { const f = ez((flip - 0.75) / 0.25); g.save(); g.fillStyle = '#e4dcc8'; g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 30; g.beginPath(); g.moveTo(1400, 170); g.lineTo(1400 - 880 * f, 170 + 60 * Math.sin(f * PI)); g.lineTo(1400 - 880 * f, 930 - 60 * Math.sin(f * PI)); g.lineTo(1400, 930); g.fill(); g.restore(); }
    return { bloom: 0.3, shadow: '#f0e4d0', vignette: 0.7 }; });

  // 8.3 the sketch turns into a full figure, rotating slowly: steel plates, rivets, the hooded cloak, the unreadable mask
  shot('8.3o', (S, t, u) => { const { g, ez } = S, k = S.seg(u, 0.05, 0.35); g.fillStyle = '#06080a'; g.fillRect(0, 0, S.W, S.H); S.cam.y = 120; S.cam.z = 0; S.glow(S.W / 2, S.CY, 900, 'rgba(90,255,160,A)', 0.18);
    if (k < 1) { g.save(); g.globalAlpha = 1 - k; paper(S, 520, 170, 880, 760); sketch(S, 960, 600, 1, 1, t); g.restore(); }
    K.c3('ruler', 0, 300, 520, t, { move: 'idle', turn: u * PI * 1.6 - 0.4, eyes: 0.8, key: ['#fff0dc', 2.4, -1], rim: ['#7dffb0', 4.5], amb: 0.2, alpha: k, shadow: false });
    return { bloom: 0.55, shadow: '#cfdcd6', vignette: 0.8 }; });

  // 8.4 a row of dark silhouettes of masked, cloaked villains fading into the distance, all in the shadow of the first one
  shot('8.4o', (S, t, u) => { const { cam, lerp, ez } = S; cam.y = 140; cam.z = lerp(-100, 200, ez(u)); cam.x = lerp(-300, 100, ez(u)); K.sky('#0a0c10', '#1a1e26', '#2a2e36'); K.ground(300, '#121418');
    const kinds = ['ruler', 'traveler', 'guard', 'teen', 'armorSuit', 'sorcerer', 'guard', 'traveler']; const list = kinds.map((n, i) => [n, 350 + i * 260, 1000 + i * 700, { id: 'v' + i, turn: -0.4, seed: i }]).slice(1);
    K.crowd3(list.sort((a, b) => b[2] - a[2]), 300, t, { key: ['#ffffff', 0.8, 1], rim: ['#aab8c8', 4], amb: 0.15, fog: ['#1a1e26', 1500, 7000] });
    K.c3('ruler', -150, 300, 700, t, { move: 'idle', turn: 0.3, eyes: 0.8, wind: 1, key: ['#ffffff', 0.5, -1], rim: ['#7dffb0', 4], amb: 0.06 });
    const g = S.g, gr = g.createLinearGradient(0, 0, S.W, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, S.W, S.H);
    return { bloom: 0.45, shadow: '#cfd6de', vignette: 0.85 }; });

  // 8.5 quiet images: him looking over his city at dawn; an old portrait of a dark-haired woman; a gloved hand on a signed document
  shot('8.5o', (S, t, u, s) => { const { cam, lerp, ez, g } = S, a = at(s, 0.34), b = at(s, 0.67);
    if (t < a) { cam.y = 60; cam.z = lerp(-200, 0, ez((t - s.start) / (a - s.start))); K.sky('#3a4a6a', '#c88a7a', '#f0c090', { sun: [S.W * 0.7, S.CY + 60, 60], sunGlow: 'rgba(255,200,140,A)' });
      S.plane(1400, -40000, 40000, 2000, 30000, '#3a3030'); for (let i = 0; i < 26; i++) { const x = -5000 + i * 400, z = 4000 + (i % 4) * 700; K.box(x, x + 300, 1400 - 200 - (i % 3) * 120, 1400, z, z + 300, '#4a3a3a', { windows: [[0.3, 0.3, 60, 40, i % 2]] }); }
      S.plane(300, -800, 800, S.cam.z + 30, 900, '#2a2626'); K.c3('ruler', 180, 300, 520, t, { move: 'idle', turn: PI - 0.4, wind: 0.8, key: ['#ffb080', 2, 1], rim: ['#ffd0a0', 3], amb: 0.2 }); return { bloom: 0.5, shadow: '#f0dcd0', vignette: 0.65 }; }
    if (t < b) { g.fillStyle = '#0a0806'; g.fillRect(0, 0, S.W, S.H); g.save(); g.strokeStyle = '#6a4a20'; g.lineWidth = 30; g.strokeRect(700, 200, 520, 640); g.restore(); g.save(); g.beginPath(); g.rect(715, 215, 490, 610); g.clip();
      const gr = g.createRadialGradient(960, 480, 40, 960, 520, 420); gr.addColorStop(0, '#3a2a1c'); gr.addColorStop(1, '#0a0604'); g.fillStyle = gr; g.fillRect(715, 215, 490, 610);
      cam.y = 150; cam.z = 0; K.c3('cynthia', 0, 300, 170, t, { id: 'portrait', move: 'idle', turn: 0.15, key: ['#ffc890', 2.2, -1], rim: ['#ffd8a8', 1.2], amb: 0.25, shadow: false }); g.restore();
      g.fillStyle = 'rgba(200,170,120,0.08)'; g.fillRect(715, 215, 490, 610); return { bloom: 0.4, shadow: '#eee0cc', vignette: 0.8 }; }
    g.fillStyle = '#1a120c'; g.fillRect(0, 0, S.W, S.H); paper(S, 560, 260, 800, 560); g.fillStyle = 'rgba(30,24,20,0.6)'; for (let i = 0; i < 12; i++) g.fillRect(620, 320 + i * 30, 640 - (i % 3) * 80, 4);
    g.strokeStyle = '#1a1a40'; g.lineWidth = 3; g.beginPath(); g.moveTo(900, 760); for (let i = 0; i < 20; i++) g.lineTo(900 + i * 14, 760 + Math.sin(i * 1.3) * 14); g.stroke();
    const gr2 = g.createLinearGradient(1000, 500, 1300, 700); gr2.addColorStop(0, '#8b9493'); gr2.addColorStop(1, '#0a0c0c'); g.fillStyle = gr2; g.beginPath(); g.roundRect(1060, 560, 220, 140, 40); g.fill(); [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.roundRect(1000 + i * 4, 560 + i * 34, 80, 28, 12); g.fill(); }); g.fillRect(1260, 600, 500, 80);
    return { bloom: 0.3, shadow: '#f0e4d0', vignette: 0.75 }; });

  // 8.6 a reader's hands hold an open comic; in the reflection of the page, the mask slowly becomes an ordinary human face
  shot('8.6o', (S, t, u) => { const { g, ez, lerp } = S, m = ez(S.seg(u, 0.3, 0.85)); g.fillStyle = '#1a1612'; g.fillRect(0, 0, S.W, S.H); S.glow(S.W / 2, S.BAR, 1200, 'rgba(255,230,190,A)', 0.3);
    paper(S, 470, 230, 980, 640); g.strokeStyle = '#1a1612'; g.lineWidth = 4; g.beginPath(); g.moveTo(960, 230); g.lineTo(960, 870); g.stroke(); [[500, 260, 430, 280], [500, 560, 430, 280], [990, 260, 430, 580]].forEach(([x, y, w, h]) => g.strokeRect(x, y, w, h));
    g.save(); g.beginPath(); g.rect(990, 260, 430, 580); g.clip(); g.fillStyle = '#0c0e10'; g.fillRect(990, 260, 430, 580); S.cam.y = 128; S.cam.z = 0; S.cam.sx = 245;
    K.c3('ruler', 0, 300, 100, 0, { id: 'mfaceA', move: 'idle', eyes: 0.6, key: ['#fff0dc', 2, -1], rim: ['#7dffb0', 2], amb: 0.3, alpha: 1 - m, shadow: false });
    K.c3('student', 0, 300, 100, 0, { id: 'mfaceB', move: 'idle', key: ['#fff0dc', 2, -1], rim: ['#ffd8b0', 1.5], amb: 0.35, alpha: m, shadow: false }); S.cam.sx = 0;
    const sh = g.createLinearGradient(990, 260, 1420, 840); sh.addColorStop(0, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); g.fillStyle = sh; g.fillRect(990, 260, 430, 580); g.restore();
    K.hand(g, 400, 760, 1.3, 1.25, '#c8946a', { curl: 0.35, sleeve: '#4a3a30' }); K.hand(g, 1520, 760, 1.3, -1.25, '#c8946a', { curl: 0.35, flip: 1, sleeve: '#4a3a30' }); return { bloom: 0.35, shadow: '#efe4d4', vignette: 0.75 }; });

  // 8.7 him in a different, lighter suit of armour, standing between ordinary people and a falling building
  shot('8.7o', (S, t, u) => { const { cam, lerp, ez, g, P } = S, fall = ez(S.seg(u, 0, 0.7)); cam.y = 170; cam.z = lerp(0, 220, ez(u)); K.sky('#4a5468', '#8a8a90', '#aaa4a0'); K.ground(300, '#4a4644');
    const [bx, by] = P(600, 300, 2600); g.save(); g.translate(bx, by); g.rotate(-0.25 * fall); g.translate(-bx, -by); K.tower(900, 2600, 700, 3600, '#4a5060', 2, 0.2); g.restore();
    K.smoke(500, 0, 2200, t, 300, 'rgba(120,115,110,A)', 0.5); K.embers(t, 120, { x0: -400, x1: 1400, y0: -1500, y1: 200, z0: 1600, z1: 2800 }, { col: 'rgba(220,210,200,A)' });
    S.glow(S.W / 2 + 120, S.CY - 140, 600, 'rgba(150,255,200,A)', 0.25 + 0.1 * Math.sin(t * 6));
    K.crowd3([['villagerF', -500, 1200, { move: 'crouch', turn: 0.4 }], ['child', -320, 1150, { move: 'crouch', turn: 0.3, seed: 2 }], ['villager', -700, 1350, { move: 'crouch', turn: 0.5, seed: 4 }]], 300, t, { key: ['#ffffff', 1.6, 1], rim: ['#d0e0ff', 1.6], amb: 0.45 });
    K.c3('armorLight', 50, 300, 1050, t, { move: 'spell', turn: PI - 0.5, eyes: 0.8, key: ['#ffffff', 2.2, 1], rim: ['#9affc8', 3], amb: 0.4, wind: 1 }); return { bloom: 0.45, shadow: '#e4e6ea', vignette: 0.65 }; });

  // 8.8 back to the university room from chapter four: the desk, the notes, one line of numbers glowing faintly
  shot('8.8o', (S, t, u) => { const { cam, lerp, ez, g, P } = S; cam.y = lerp(40, 70, ez(u)); cam.z = lerp(120, 260, ez(u)); K.room(-600, 600, -300, 300, 1100, '#22262c', '#121418');
    K.box(-320, 320, 200, 300, 640, 820, '#3a2e22'); for (let i = 0; i < 9; i++) { const [px, py, pk] = P(-260 + (i % 3) * 180, 196, 660 + Math.floor(i / 3) * 50); g.save(); g.translate(px, py); g.rotate((S.hash(i) - 0.5) * 0.4); g.fillStyle = '#d8d2c2'; g.fillRect(-60 * pk, -8 * pk, 120 * pk, 12 * pk); g.restore(); }
    const [hx, hy, hk] = P(40, 192, 700), gl = 0.4 + 0.3 * Math.sin(t * 1.5); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(120,255,180,${gl})`; g.fillRect(hx - 60 * hk, hy - 2 * hk, 120 * hk, 4 * hk); g.restore(); S.glow(hx, hy, 260 * hk, 'rgba(120,255,180,A)', 0.4 * gl);
    S.motes(60, { x0: -400, x1: 400, y0: -200, y1: 200, z0: 500, z1: 1000 }, t, { speed: 0.02, fall: 0.03, size: 2, alpha: 0.5, col: 'rgba(220,230,255,A)' }); return { bloom: 0.5, shadow: '#d6dcde', vignette: 0.85 }; });

  // 8.9 the throne room from the opening: the mask fills the screen, then the camera pulls back slowly into darkness; fade out
  shot('8.9o', (S, t, u, s) => { const { g, ez, lerp } = S, back = ez(S.seg(u, 0.15, 0.85)); g.fillStyle = '#020403'; g.fillRect(0, 0, S.W, S.H);
    const [wx, wy] = [S.W / 2, S.CY - 60]; S.glow(wx, wy, lerp(1400, 500, back), 'rgba(110,255,170,A)', lerp(0.15, 0.3, back));
    S.cam.y = lerp(168, 110, back); S.cam.z = lerp(905, -500, back); K.c3('ruler', 0, 300, 1000, t, { move: 'sit', turn: 0, eyes: 0.9 * (1 - S.seg(u, 0.85, 0.97)), key: ['#ffb070', 1, -1], rim: ['#7dffb0', 5], amb: 0.08, shadow: false });
    const end = S.seg(u, 0.82, 1); if (end > 0) { g.fillStyle = `rgba(0,0,0,${end})`; g.fillRect(0, 0, S.W, S.H); } return { bloom: 0.55, shadow: '#bfd2cb', vignette: 0.9 }; });
})();

// ================================================================ chapter 8, animated
(() => {
  const { shot } = FILM, PI = Math.PI, TAU = PI * 2, c3 = K.c3, crowd = K.crowd3;
  const DOOM = { eyes: 0.9, wind: 1 }, GRN = { key: ['#7dffb0', 1.8, 1], rim: ['#9affc8', 2.6], amb: 0.25 }, DAY = { key: ['#fff0d8', 1.6, -1], rim: ['#fff4e0', 2], amb: 0.6 }, WARM = { key: ['#ffc890', 1.8, -1], rim: ['#ffd8a0', 2.4], amb: 0.45 };
  const desk = (S) => { const g = S.g, gr = g.createRadialGradient(S.W / 2, S.CY, 100, S.W / 2, S.CY, S.W * 0.7); gr.addColorStop(0, '#5a4028'); gr.addColorStop(1, '#1a120a'); g.fillStyle = gr; g.fillRect(0, 0, S.W, S.H); };
  const panel = (S, x, y, w, h, a, fn) => { const g = S.g; g.save(); g.globalAlpha = a; g.fillStyle = '#f2ead8'; g.fillRect(x - 8, y - 8, w + 16, h + 16); g.beginPath(); g.rect(x, y, w, h); g.clip(); fn(g, x, y, w, h); g.restore(); g.save(); g.globalAlpha = a; g.strokeStyle = '#1a1612'; g.lineWidth = 4; g.strokeRect(x, y, w, h); g.restore(); };
  const fig = (g, n, x, y, sc, o = {}) => C2.draw(g, n, x, y, sc, { view: 0.15, t: o.t || 0, light: [-0.6, -0.8], ...o });

  // ---------------------------------------------------------------- 8.1
  const months = (S, t, lt, D) => { desk(S); const g = S.g, n = Math.floor(lt * 2.2);
    for (let i = 0; i <= n; i++) { const a = S.seg(lt, i / 2.2, i / 2.2 + 0.3), x = 560 + (S.hash(i) - 0.5) * 200, y = 160 + (S.hash(i + 3) - 0.5) * 80 - (1 - a) * 300; g.save(); g.translate(x + 400, y + 300); g.rotate((S.hash(i + 5) - 0.5) * 0.3); g.translate(-400, -300);
      panel(S, 0, 0, 800, 600, a, (c, px, py, w, h) => { c.fillStyle = ['#c83a2a', '#2a5aa0', '#d8a020', '#2a8a4a'][i % 4]; c.fillRect(px, py, w, h); fig(c, ['ruler', 'reed', 'stoneman', 'flameman', 'sue'][i % 5], px + w / 2, py + h + 380, 3.2, { expr: 'stern', eyes: 0.8 }); c.font = '900 64px "Anton", Impact, sans-serif'; c.fillStyle = '#fff6d8'; c.textAlign = 'center'; c.fillText(['No. 5', 'No. 6', 'No. 7', 'No. 8', 'No. 9', 'No. 10'][i % 6], px + w / 2, py + 90); }); g.restore(); }
    return { bloom: 0.3, shadow: '#f0e4d0', vignette: 0.7, cover: 0 }; };
  shot('8.1', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.1o')], ['he', months]]));

  // ---------------------------------------------------------------- 8.2
  const complete = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(500, 650, ez(lt / D)); K.sky('#1a1418', '#4a3a40', '#8a6a60', { t, clouds: 0.7 }); K.castle(0, -400, 6000, 3, '#3a3c44'); K.ground(300, '#1e1c1a');
    c3('ruler', 0, 300, 1300, t, { ...DOOM, move: 'talk', turn: 0.2, key: ['#ffb070', 1.8, -1], rim: ['#7dffb0', 2.6], amb: 0.35 }); const a = S.seg(lt, D * 0.4, D * 0.55);
    if (a > 0) { const bx = S.W * 0.66, by = S.H * 0.28; g.save(); g.globalAlpha = a; g.fillStyle = '#f8f4e8'; g.beginPath(); g.ellipse(bx, by, 260, 90, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(bx - 120, by + 60); g.lineTo(bx - 220, by + 160); g.lineTo(bx - 60, by + 80); g.fill(); g.font = '900 52px "Anton", Impact, sans-serif'; g.fillStyle = '#1a1612'; g.textAlign = 'center'; g.fillText('DOOM DECREES IT!', bx, by + 18); g.restore(); }
    return { bloom: 0.5, shadow: '#eed6c8', vignette: 0.75, cover: 0 }; };
  const originPage = (S, t, lt, D) => { desk(S); const q = D / 4, sets = [['victorBoy', '#3a2a1a'], ['cynthia', '#123a28'], ['victorStudent', '#0a2a2a'], ['ruler', '#1a2a1a']];
    sets.forEach(([n, bg], i) => { const a = S.seg(lt, i * q, i * q + 0.3), x = 300 + (i % 2) * 680, y = 70 + Math.floor(i / 2) * 470; panel(S, x, y, 640, 430, a, (c, px, py, w, h) => { c.fillStyle = bg; c.fillRect(px, py, w, h);
      if (i === 2) S.glow(px + w * 0.7, py + h * 0.4, 200, 'rgba(90,255,160,A)', 0.8); if (i === 1) S.glow(px + w / 2, py + h * 0.5, 220, 'rgba(90,255,160,A)', 0.5); fig(c, n, px + w / 2, py + h + 10, i === 0 ? 2.0 : 1.9, { t, eyes: i === 3 ? 0.9 : 0, expr: ['sad', 'stern', 'surprised', 'stern'][i] }); }); });
    return { bloom: 0.35, shadow: '#f0e4d0', vignette: 0.7, cover: 0 }; };
  shot('8.2', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.2o')], ['the', complete], ['two', K.old('8.2o')], ['the', originPage], ['almost', K.old('8.2o')]]));

  // ---------------------------------------------------------------- 8.3
  const steel = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(1000, 1080, ez(lt / D)); g.fillStyle = '#050608'; g.fillRect(0, 0, S.W, S.H);
    c3('ruler', 0, 300, 1400, t, { ...DOOM, move: 'idle', turn: lerp(0.8, 0.05, ez(S.seg(lt, 0, D * 0.6))), key: ['#d8e4f0', 2, -1], rim: ['#ffffff', 3], amb: 0.3 }); const sx = lerp(-200, S.W + 200, S.seg(lt, D * 0.3, D * 0.8));
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(sx - 80, 0, sx + 80, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(sx - 80, 0, 160, S.H); g.restore(); return { bloom: 0.55, vignette: 0.85, cover: 0 }; };
  const lineup = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(300, 500, ez(lt / D)); g.fillStyle = '#0a0a0e'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#121216');
    const L = []; ['#3a5a3a', '#4a6a4a', '#2a4a3a', '#1e4a2a', '#2e5a3a'].forEach((c, i) => L.push(['ruler', -1200 + i * 600, 1500, { ...DOOM, move: 'idle', turn: 0, key: [['#ffd8a0', '#ffffff', '#c8d8ff', '#a8ffc8', '#ffe0c0'][i], 1.6, -1], rim: ['#7dffb0', 2], amb: 0.3 + i * 0.05, alpha: S.seg(lt, i * 0.3, i * 0.3 + 0.4) }]));
    crowd(L, 300, t); g.font = '600 30px "Cormorant Garamond", Georgia, serif'; g.fillStyle = '#d8dce0'; g.textAlign = 'center'; ['1962', '1975', '1990', '2005', 'TODAY'].forEach((y, i) => { const [x, yy] = S.P(-1200 + i * 600, 330, 1500); g.globalAlpha = S.seg(lt, i * 0.3, i * 0.3 + 0.4); g.fillText(y, x, yy + 40); }); g.globalAlpha = 1;
    return { bloom: 0.5, vignette: 0.8, cover: 0 }; };
  shot('8.3', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.3o')], ['cold', steel], ['the', lineup]]));

  // ---------------------------------------------------------------- 8.4
  const outOfPage = (S, t, lt, D) => { desk(S); const g = S.g, a = S.ez(S.seg(lt, 0.2, D)); panel(S, 560, 170, 800, 600, 1, (c, px, py, w, h) => { c.fillStyle = '#2a3a2a'; c.fillRect(px, py, w, h); });
    g.save(); g.globalAlpha = 1; fig(g, 'ruler', S.W / 2, S.CY + 300 + 200 * (1 - a), 2.2 + a * 1.6, { t, eyes: 0.9, rim: 'rgba(125,255,176,0.6)' }); g.restore(); S.glow(S.W / 2, S.CY - 100, 300 + a * 300, 'rgba(90,255,160,A)', 0.3); return { bloom: 0.55, shadow: '#f0e4d0', vignette: 0.7, cover: 0 }; };
  const pattern = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = 400; cam.x = lerp(-300, 300, ez(lt / D)); K.sky('#0a0608', '#1a1014', '#2a1a1e', { t, clouds: 0.5 }); K.ground(300, '#100c0c');
    const L = []; for (let i = 0; i < 7; i++) L.push(['ruler', -1800 + i * 600, 1600 + (i % 2) * 200, { move: 'idle', turn: (i - 3) * 0.12, key: [['#ff5040', '#5080ff', '#c8c8d0', '#ffb040', '#a050ff', '#50ffa0', '#ff8080'][i], 1.6, -1], rim: [['#ff5040', '#5080ff', '#ffffff', '#ffb040', '#a050ff', '#50ffa0', '#ff8080'][i], 2.4], amb: 0.12, eyes: 0.8, eyeCol: '#ff4030', seed: i }]);
    crowd(L, 300, t); return { bloom: 0.6, vignette: 0.8, cover: 0 }; };
  const shadowWall = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(600, 700, ez(lt / D)); K.room(-1200, 1200, -800, 300, 2200, '#2a2a30', '#141418');
    g.save(); g.globalAlpha = 0.6; g.filter = 'blur(6px)'; const [wx, wy] = P(150, 300, 2199); C2.draw(g, 'ruler', wx, wy + 40, 3.6, { view: 0, t: 0, light: [0, -1] }); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#000'; g.fillRect(0, 0, S.W, S.H); g.restore();
    c3('ruler', -200, 300, 1500, t, { move: 'idle', turn: 0.4, key: ['#202024', 0.6, -1], rim: ['#ff3020', 3], amb: 0.05, eyes: 0.9, eyeCol: '#ff3020' }); S.glow(S.W * 0.3, S.CY - 300, 600, 'rgba(255,220,190,A)', 0.3); return { bloom: 0.55, vignette: 0.85, cover: 0 }; };
  shot('8.4', (S, t, u, s) => K.beats(S, t, s, [[null, outOfPage], ['the', pattern], ['many', shadowWall]]));

  // ---------------------------------------------------------------- 8.5
  const genius = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 140; cam.z = lerp(500, 600, ez(lt / D)); K.room(-1200, 1200, -800, 300, 2000, '#0e1a22', '#080c10', { tex: S.STONE, texA: 0.3 });
    for (let i = 0; i < 3; i++) { const [cx, cy] = P(-600 + i * 600, -300, 1900); g.save(); g.translate(cx, cy); g.rotate(t * (i % 2 ? -0.6 : 0.6)); g.strokeStyle = 'rgba(125,255,176,0.7)'; g.lineWidth = 3; for (let r = 0; r < 3; r++) { g.beginPath(); g.arc(0, 0, 60 + r * 30, r, r + 4.4); g.stroke(); } g.restore(); S.glow(cx, cy, 200, 'rgba(90,255,160,A)', 0.3); }
    c3('ruler', 0, 300, 1300, t, { ...DOOM, move: 'interact', turn: PI - 0.2, ...GRN }); return { bloom: 0.65, vignette: 0.8, cover: 0 }; };
  const country = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(600, 700, ez(lt / D)); K.sky('#3a3050', '#c07060', '#f0b070', { t, sun: [S.W * 0.7, S.CY + 20, 60], clouds: 0.6 }); K.ground(300, '#5a5a3a');
    for (let i = 0; i < 5; i++) K.cottage(-2000 + i * 900, 300, 3200, { w: 600, d: 500, h: 320, lit: 1, t: i % 2 ? t : null });
    crowd([['ruler', -300, 1300, { ...DOOM, move: 'idle', turn: PI - 0.4 }], ['child', 200, 2100, { move: 'torch', turn: PI + 0.3 }], ['child', 360, 2200, { move: Math.sin(t * 5) > 0 ? 'torch' : 'idle', turn: PI, seed: 2 }]], 300, t, WARM); return { bloom: 0.5, shadow: '#f0d8c0', vignette: 0.6, cover: 0 }; };
  const grave = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(800, 880, ez(lt / D)); K.sky('#1a2030', '#4a4a5a', '#7a6a6a', { t, clouds: 0.8 }); K.ground(300, '#2a3024');
    K.box(140, 260, 60, 300, 1600, 1640, '#6a6a70'); const [fx, fy, fk] = P(180, 296, 1560); g.fillStyle = '#c82040'; [-1, 0, 1].forEach((i) => { g.beginPath(); g.arc(fx + i * 8 * fk, fy - 4 * fk, 6 * fk, 0, TAU); g.fill(); });
    c3('ruler', -80, 300, 1500, t, { ...DOOM, move: 'kneel', turn: PI / 2 - 0.2, key: ['#c8d0e0', 1.4, -1], rim: ['#7dffb0', 2], amb: 0.35 }); return { bloom: 0.45, shadow: '#d8d8dc', vignette: 0.8, cover: 0 }; };
  const honor = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = lerp(700, 780, ez(lt / D)); K.room(-1200, 1200, -800, 300, 2000, '#3a2a2a', '#1a1212', { pool: 'rgba(255,214,160,0.25)' }); const sh = S.seg(lt, 0.4, 1.0);
    crowd([['ruler', -200, 1350, { ...DOOM, move: sh > 0 ? 'interact' : 'idle', turn: PI / 2 - 0.2 }], ['delegate', 200, 1350, { move: sh > 0 ? 'interact' : 'idle', turn: -PI / 2 + 0.2 }]], 300, t, WARM);
    if (sh >= 1) { const [hx, hy] = P(0, 300 - 120, 1330); S.glow(hx, hy, 120, 'rgba(255,220,150,A)', K.kick(lt, 1.0, 1)); } return { bloom: 0.5, shadow: '#eed6c8', vignette: 0.75, cover: 0 }; };
  shot('8.5', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.5o')], ['brilliant', genius, -0.8], ['he', country], ['he', grave], ['he', honor]]));

  // ---------------------------------------------------------------- 8.6
  const might = (S, t, lt, D) => { const { cam, g, P } = S; cam.y = 150; cam.z = 500; K.shake(lt, [0.3, 1.2], 20); K.sky('#0a0608', '#2a1420', '#4a2030', { t, clouds: 0.8 }); K.ground(300, '#1a1014');
    c3('ruler', -400, 300, 1500, t, { ...DOOM, move: 'push', turn: PI / 2, ...GRN }); const [a, b] = P(-260, 140, 1500); for (let i = 0; i < 3; i++) K.bolt(g, a, b, S.W + 100, b + (i - 1) * 120, Math.floor(t * 14) + i * 7, 7, '#e8fff0', '#60ffa0');
    crowd(['avSoldier', 'avThunder', 'avGiant'].map((n, i) => [n, 500 + i * 300, 1500 + i * 100, { move: 'hit', turn: -PI / 2 }]), 300, t, GRN); return { bloom: 0.7, vignette: 0.8, cover: 0 }; };
  const human = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(1220, 1260, ez(lt / D)); g.fillStyle = '#060608'; g.fillRect(0, 0, S.W, S.H);
    c3('ruler', 0, 300, 1550, t, { move: 'idle', turn: 0.1, key: ['#ffd8b0', 1.6, -1], rim: ['#ffe0c0', 2], amb: 0.35, eyes: 0.5 }); return { bloom: 0.5, vignette: 0.9, cover: 0 }; };
  shot('8.6', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.6o')], ['not', might], ['human', human, -1.1], ['everyone', K.old('8.6o')]]));

  // ---------------------------------------------------------------- 8.7
  const rescue = (S, t, lt, D) => { const { cam, lerp, ez, g, P } = S; cam.y = 60; cam.z = 300; K.sky('#5a7aa0', '#b0c0d0', '#e8e4d8', { t, clouds: 0.8 }); K.ground(300, '#4a4a4c');
    for (let i = 0; i < 6; i++) K.box(-3000 + i * 1100, -2300 + i * 1100, -2400 - (i % 3) * 600, 300, 3600, 4000, '#5a6270', { windows: [[0.3, 0.2, 200, 300, 0], [0.6, 0.5, 200, 300, 1]] });
    const fall = S.seg(lt, 0, D * 0.5), catchT = S.seg(lt, D * 0.45, D * 0.55), py = lerp(-1300, -100, fall), hx = lerp(-600, 60, ez(S.seg(lt, 0, D * 0.5))), hy = -120;
    c3('heroArmor', hx, hy + 180, 1300, t, { move: 'push', turn: PI / 2, ...DAY, rim: ['#7dffb0', 2.6], eyes: 0.9, shadow: false }); const [fx, fy, fk] = P(hx, hy + 180, 1300); S.flame(fx, fy + 6, 30 * fk, t, 4); S.glow(fx, fy, 160 * fk, 'rgba(160,220,255,A)', 0.7);
    c3('villagerF', catchT > 0 ? hx + 70 : 130, catchT > 0 ? hy + 90 : py, 1300, t, { move: catchT > 0 ? 'sit' : 'hit', turn: 0, ...DAY, shadow: false });
    crowd([['villager', -600, 1200, { move: catchT > 0 ? 'spell' : 'idle', turn: PI }], ['child', -400, 1150, { move: catchT > 0 ? 'torch' : 'idle', turn: PI }]], 300, t, DAY); return { bloom: 0.45, shadow: '#ece4d8', vignette: 0.6, cover: 0 }; };
  shot('8.7', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.7o')], ['after', rescue]]));

  // ---------------------------------------------------------------- 8.8
  const notThis = (S, t, lt, D, kind) => { const { cam, lerp, ez, g, P } = S; cam.y = 150; cam.z = 600; K.room(-1200, 1200, -800, 300, 2000, '#1e1a1e', '#0e0c0e');
    if (kind === 0) crowd([['ruler', -200, 1400, { ...DOOM, move: S.seg(lt, 0.2, 0.6) < 1 ? 'torch' : 'idle', turn: PI / 2 }], ['villager', 200, 1400, { move: 'crouch', turn: -PI / 2 }]], 300, t, WARM);
    else { for (let i = 0; i < 30; i++) { const [cx, cy, ck] = P(-60 + (i % 6) * 24, 290 - Math.floor(i / 6) * 10, 1300); g.fillStyle = '#e8b830'; g.beginPath(); g.ellipse(cx, cy, 12 * ck, 5 * ck, 0, 0, TAU); g.fill(); } c3('ruler', -300, 300, 1400, t, { ...DOOM, move: 'idle', turn: lerp(PI / 2, -PI / 2, ez(S.seg(lt, 0.2, 0.8))), ...WARM }); }
    const a = S.seg(lt, D * 0.5, D * 0.7); g.strokeStyle = `rgba(220,40,40,${a})`; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(S.W / 2 - 220 * a, S.CY - 220 * a); g.lineTo(S.W / 2 + 220 * a, S.CY + 220 * a); g.moveTo(S.W / 2 + 220 * a, S.CY - 220 * a); g.lineTo(S.W / 2 - 220 * a, S.CY + 220 * a); g.stroke();
    return { bloom: 0.5, shadow: '#e8dcd0', vignette: 0.8, cover: 0 }; };
  const pride = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(1240, 1280, ez(lt / D)); S.g.fillStyle = '#050608'; S.g.fillRect(0, 0, S.W, S.H); c3('ruler', 0, 300, 1550, t, { ...DOOM, move: 'idle', turn: 0.05, key: ['#7dffb0', 2.2, 1], rim: ['#9affc8', 3], amb: 0.2, eyes: 1 });
    K.title('PRIDE', t, t - lt + 0.05, t - lt + D + 0.6, { size: 150, col: '#e8f6ee' }); return { bloom: 0.65, vignette: 0.9, cover: 0 }; };
  shot('8.8', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.8o')], ['not', (S, t, lt, D) => notThis(S, t, lt, D, 0)], ['not', (S, t, lt, D) => notThis(S, t, lt, D, 1)], ['pride', pride], ['the', K.old('8.8o')]]));

  // ---------------------------------------------------------------- 8.9
  const couldBe = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(400, 600, ez(lt / D)); K.sky('#8ab0e0', '#d8e4f0', '#fff4e0', { t, sun: [S.W * 0.5, S.BAR + 100, 60] }); K.ground(300, '#c8c0a8');
    const L = [['ruler', 0, 1500, { ...DOOM, move: 'spell', turn: 0, ...DAY, rim: ['#ffffff', 3] }]]; for (let i = 0; i < 12; i++) L.push([['villager', 'villagerF', 'child', 'oldwoman'][i % 4], -1400 + i * 250, 1100 + (i % 3) * 120, { move: Math.sin(t * 4 + i) > 0 ? 'spell' : 'torch', turn: PI, seed: i, expr: 'warm' }]);
    crowd(L, 300, t, DAY); g.fillStyle = 'rgba(255,250,235,0.18)'; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.6, shadow: '#f8f0e4', vignette: 0.5, cover: 0 }; };
  const alone = (S, t, lt, D) => { const { cam, lerp, ez } = S; cam.y = 150; cam.z = lerp(700, 900, ez(lt / D)); S.g.fillStyle = '#05060a'; S.g.fillRect(0, 0, S.W, S.H); K.ground(300, '#0a0a0e'); c3('ruler', 0, 300, 1500, t, { ...DOOM, move: 'idle', turn: 0.3, key: ['#9ab0d8', 1.4, -1], rim: ['#7dffb0', 2], amb: 0.2 }); return { bloom: 0.5, vignette: 0.9, cover: 0 }; };
  const wrong = (S, t, lt, D) => { const { g } = S; g.fillStyle = '#05060a'; g.fillRect(0, 0, S.W, S.H); const a = Math.min(S.seg(lt, 0, 0.5), 1 - S.seg(lt, D * 0.6, D)); g.save(); g.globalAlpha = a; g.font = '400 110px "Cormorant Garamond", Georgia, serif'; g.textAlign = 'center'; g.fillStyle = '#e8e4dc';
    ['I', 'was', 'wrong.'].forEach((w, i) => { const dy = S.seg(lt, D * 0.6, D) * (40 + i * 30); g.fillText(w, S.W / 2 - 300 + i * 270 + (i === 2 ? 60 : 0), S.CY + 30 + dy); }); g.restore(); return { bloom: 0.4, vignette: 0.85, cover: 0 }; };
  const putOn = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = 1240; g.fillStyle = '#050606'; g.fillRect(0, 0, S.W, S.H); const m = S.seg(lt, D * 0.35, D * 0.6); K.shake(lt, [D * 0.6], 12);
    c3('bandaged', 0, 300, 1550, t, { move: 'idle', turn: 0.1, key: ['#c8d0e0', 1.6, -1], rim: ['#ffffff', 2], amb: 0.3, alpha: 1 - m }); c3('ruler', 0, 300, 1550, t, { ...DOOM, move: 'idle', turn: 0.1, ...GRN, alpha: m, eyes: m }); K.pop(lt, D * 0.6, '200,255,220', 0.3); return { bloom: 0.6, vignette: 0.9, cover: 0 }; };
  const never = (S, t, lt, D) => { const { cam, lerp, ez, g } = S; cam.y = 150; cam.z = lerp(1100, 700, ez(lt / D)); g.fillStyle = '#040505'; g.fillRect(0, 0, S.W, S.H); K.ground(300, '#080909');
    c3('ruler', 0, 300, 1550, t, { ...DOOM, move: 'idle', turn: 0, ...GRN, eyes: 0.9 }); K.title('DOCTOR DOOM', t, t - lt + D * 0.35, t - lt + D + 3, { size: 120, col: '#e8f6ee' }); g.fillStyle = `rgba(0,0,0,${S.seg(lt, D * 0.75, D + 0.4)})`; g.fillRect(0, 0, S.W, S.H); return { bloom: 0.6, vignette: 0.9, cover: 0 }; };
  shot('8.9', (S, t, u, s) => K.beats(S, t, s, [[null, K.old('8.9o')], ['he', couldBe], ['all', alone], ['i', wrong], ['instead', putOn], ['and', never]]));
})();
