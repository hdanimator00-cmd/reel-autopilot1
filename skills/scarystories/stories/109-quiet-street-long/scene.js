// 109 "The Quiet Street" — long-form (owner 19 Nov 2026), ashen grey with a sick pale-green moon. 23 shots, 6 chapters:
// mon (everyone stops talking, mid-step; they all face our house) · tue (curtains, static; every time I look, they're closer) ·
// wed (Dad goes out, says Mr Patel's name; Dad stops talking and turns) · thu ("it's the talking that lets them in"; Dad taps on the glass) ·
// now (Mum stops talking, walks out, faces the window — faces me) · end (the whole street at the glass; "I tried to say my own name").
Object.assign(C, { sky0: '#e4e8dc', sky1: '#8a9284', sky2: '#2a2e28', sky3: '#060706', rim: '#dfe8d0', ink: '#030403', ink2: '#141712' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#2a2c28', PALE = '#eef4e4', GREY = '#5a5e56';
  const push = (cx, cy, a = 1, b = 1.12) => zoomAt(cx, cy, lerp(a, b, ez(u)));
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, headS: 1.15, eyes: 0, ...o });
  const mum = (x, y, s, o = {}) => wolfman(x, y, s, { t, robe: 1, hair: 'long', eyes: 0, eyeCol: PALE, ...o });
  const dad = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, eyeCol: PALE, ...o });
  // a silent neighbour: perfectly still, head slightly tilted, faint pale eyes once they've "turned"
  const still = (x, y, s, o = {}) => wolfman(x, y, s, { t: 0, slump: 0.15, headRot: o.tilt == null ? 0.12 : o.tilt, front: 1, eyes: o.eyes == null ? 0.5 : o.eyes, eyeCol: PALE, ...o });
  const lit = (x, y, r, a = 0.25, col = '230,240,220') => { const lg = g.createRadialGradient(x, y, 0, x, y, r); lg.addColorStop(0, `rgba(${col},${a})`); lg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = lg; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const fog = (a = 0.3) => { for (let i = 0; i < 8; i++) { g.save(); g.globalAlpha = a; g.filter = 'blur(20px)'; g.fillStyle = '#9aa294'; g.beginPath(); g.ellipse(-400 + ((hash(i) * 1400 + t * 6) % 1400), 640 + hash(i * 3) * 120, 220, 30, 0, 0, TAU); g.fill(); g.restore(); } };
  // the street: a row of houses, front gardens with little fences; people at their gates, d = how close they've crept (0..1)
  const street = (d = 0, who = 7, o = {}) => { sky(t, { x: o.mx || 270, y: 180, r: 80 }, { c0: '#eef4d8', c1: '#9aa28a', c2: '#3a3e34', c3: '#080906' }); hills(560, C.ink2, 14, 5);
    [[-560, 150], [-330, 140], [-100, 160], [140, 150], [380, 165], [620, 145], [860, 155]].forEach(([x, h], i) => house(x, 640, 200, h, { windows: [[0.15, 0.3, 0.22, 0.28, false], [0.6, 0.3, 0.22, 0.28, i === 3]], rim: C.rim }));
    ground(660, '#1a1c18'); fence(-700, 1240, 700, 26, '#2a2c26'); const pos = [[-470, 0.82], [-230, 0.8], [0, 0.84], [240, 0.82], [480, 0.84], [720, 0.8], [940, 0.82]];
    pos.slice(0, who).forEach(([x, s2], i) => still(x + 90, lerp(690, 760, d), s2 * lerp(1, 1.18, d), { tilt: 0.08 + 0.1 * hash(i), eyes: o.eyes })); fog(0.22); };
  // a lived-in front room: striped paper, family photos, a lamp, the sofa, and cold moonlight in bars across the wall
  const inside = (dark = 0.2) => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); g.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = -600; x < 1200; x += 44) g.fillRect(x, 0, 2, 640); g.fillStyle = '#1e201c'; g.fillRect(-600, 560, 1800, 80); g.fillStyle = '#3a3c34'; g.fillRect(-600, 556, 1800, 6);
    [[-420, 230, 70, 90], [-300, 260, 50, 60], [640, 220, 80, 100], [770, 250, 56, 70], [40, 200, 64, 80]].forEach(([x, y, w2, h2], i) => { path(`M${x} ${y} L${x + w2} ${y} L${x + w2} ${y + h2} L${x} ${y + h2} Z`, '#141410', { rim: C.rim, rimA: 0.25, blur: 8 }); g.fillStyle = '#4a4c44'; g.fillRect(x + 6, y + 6, w2 - 12, h2 - 12); g.fillStyle = '#141410'; g.beginPath(); g.arc(x + w2 / 2, y + h2 * 0.45, w2 * 0.16, 0, TAU); g.fill(); g.fillRect(x + w2 * 0.3, y + h2 * 0.6, w2 * 0.4, h2 * 0.3); });
    g.save(); g.globalAlpha = 0.16; g.fillStyle = '#dfe8d0'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(560 + i * 70, 120); g.lineTo(600 + i * 70, 120); g.lineTo(380 + i * 90, 640); g.lineTo(320 + i * 90, 640); g.fill(); } g.restore();
    g.fillStyle = C.ink; g.fillRect(-200, 470, 4, 170); path('M-224 470 L-176 470 L-186 430 L-214 430 Z', '#b8b490', { shadow: false }); lit(-200, 460, 220, 0.22, '220,220,180');
    path('M-520 640 L-260 640 L-260 560 L-500 560 Q-530 560 -520 600 Z', '#16180f', { rim: C.rim, rimA: 0.2 }); path('M700 640 L960 640 L960 560 L720 560 Q690 560 700 600 Z', '#16180f', { rim: C.rim, rimA: 0.2 });
    path('M0 640 L540 640 L540 800 L0 800 Z', '#141612', { shadow: false }); g.save(); g.fillStyle = 'rgba(220,230,210,0.5)'; for (let i = 0; i < 40; i++) { g.globalAlpha = 0.2 + 0.3 * hash(i); g.beginPath(); g.arc(-300 + ((hash(i) * 1100 + t * 4) % 1100), (hash(i * 5) * 600 + t * 3 * hash(i * 2)) % 600, 1.2, 0, TAU); g.fill(); } g.restore();
    g.fillStyle = `rgba(0,0,0,${dark})`; g.fillRect(0, 0, W, BAND); const vg = g.createRadialGradient(270, 420, 120, 270, 420, 700); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, BAND); };
  const curtain = (x0, y0, x1, y1, gap = 0, behind = null) => { g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); if (behind) behind(); else street(0.3, 7); g.restore(); const mid = (x0 + x1) / 2, gw = gap * (x1 - x0) / 2;
    path(`M${x0 - 30} ${y0 - 20} L${mid - gw} ${y0 - 20} L${mid - gw + 6} ${y1 + 40} L${x0 - 30} ${y1 + 40} Z`, '#3a3c34', { rim: C.rim, rimA: 0.2 }); path(`M${mid + gw} ${y0 - 20} L${x1 + 30} ${y0 - 20} L${x1 + 30} ${y1 + 40} L${mid + gw - 6} ${y1 + 40} Z`, '#3a3c34', { rim: C.rim, rimA: 0.2 });
    g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * 18, y0); g.lineTo(x0 + i * 18 + 4, y1 + 30); g.stroke(); g.beginPath(); g.moveTo(x1 - i * 18, y0); g.lineTo(x1 - i * 18 - 4, y1 + 30); g.stroke(); } };
  const tv = (x, y) => { path(`M${x - 70} ${y - 50} L${x + 70} ${y - 50} L${x + 70} ${y + 50} L${x - 70} ${y + 50} Z`, '#0a0a0a', { rim: C.rim, rimA: 0.3 }); for (let i = 0; i < 260; i++) { g.fillStyle = hash(i + Math.floor(t * 24) * 3.1) > 0.5 ? '#d8dcd0' : '#2a2c28'; g.fillRect(x - 64 + hash(i * 1.3 + Math.floor(t * 24)) * 128, y - 44 + hash(i * 2.7 + Math.floor(t * 24)) * 88, 4, 3); } lit(x, y, 160, 0.18); };
  const glass = (k = 1) => { g.save(); g.globalAlpha = 0.12 * k; g.fillStyle = '#dfe8d0'; g.beginPath(); g.moveTo(-600, 800); g.lineTo(-200, 0); g.lineTo(-100, 0); g.lineTo(-500, 800); g.fill(); g.beginPath(); g.moveTo(500, 800); g.lineTo(900, 0); g.lineTo(960, 0); g.lineTo(560, 800); g.fill(); g.restore(); };
  // faces pressed to the window: pale hand prints, eyes, the whole street
  const pressed = (k = 1) => { g.fillStyle = '#060706'; g.fillRect(0, 0, W, BAND); [[-420, 1.6], [-180, 1.8], [70, 2.0], [330, 1.9], [580, 1.7], [820, 1.6]].forEach(([x, s2], i) => still(x + 90, 1000 + hash(i) * 60, s2 * 1.9, { eyes: k, tilt: (hash(i * 3) - 0.5) * 0.4 }));
    g.save(); g.fillStyle = 'rgba(238,244,228,0.22)'; for (let i = 0; i < 12; i++) { const hx = -500 + hash(i * 7) * 1500, hy = 120 + hash(i * 9) * 420; g.beginPath(); g.ellipse(hx, hy, 18, 22, 0, 0, TAU); g.fill(); for (let f = 0; f < 4; f++) { g.beginPath(); g.ellipse(hx - 12 + f * 8, hy - 28, 3.5, 10, 0, 0, TAU); g.fill(); } } g.restore(); glass(1); };

  const S = {
    m01: () => { push(270, 520, 1.0, 1.12); street(0, 0); },
    m02: () => { push(190, 620, 1.4, 1.6); street(0, 0); still(190, 700, 1.0, { tilt: 0.05, eyes: 0 }); g.save(); g.strokeStyle = '#7a9a6a'; g.lineWidth = 3; g.beginPath(); g.moveTo(215, 640); g.quadraticCurveTo(260, 650, 280, 700); g.stroke(); g.fillStyle = 'rgba(180,210,230,0.7)'; for (let i = 0; i < 12; i++) g.fillRect(278 + hash(i) * 10, 700 + ((t * 80 + i * 9) % 40), 2, 5); g.restore(); [[150, 696], [260, 698]].forEach(([x, y]) => { g.fillStyle = '#c84a5a'; g.beginPath(); g.arc(x, y - 30, 6, 0, TAU); g.fill(); }); },
    m03: () => { push(270, 560, 1.1, 1.25); street(0, 7, { eyes: 0 }); },
    m04: () => { push(270, 560, 1.2, 1.4); street(0.15, 7, { eyes: seg(u, 0.5, 0.9) * 0.6 }); },
    t01: () => { push(270, 420, 1.1, 1.25); inside(); curtain(150, 160, 390, 520, lerp(0.3, 0, seg(u, 0.1, 0.6))); mum(470, 790, 1.15, { face: -1, reach: seg(u, 0.1, 0.5) * 0.8 }); },
    t02: () => { push(270, 420, 1.15, 1.3); inside(0.4); tv(270, 420); me(120, 790, 1.0, { face: 1 }); },
    t03: () => { zoomAt(270, 380, lerp(1.6, 2.2, ez(u))); inside(0.4); curtain(150, 160, 390, 520, 0.08, () => street(lerp(0.3, 0.7, ez(u)), 7, { eyes: 0.7 })); },
    w01: () => { push(270, 560, 1.15, 1.3); street(0.5, 7, { eyes: 0.6 }); dad(lerp(140, 300, ez(u)), 780, 1.15, { face: 1, walk: u < 0.9 ? 1.4 : 0 }); },
    w02: () => { push(270, 420, 1.2, 1.35); inside(0.3); curtain(150, 160, 390, 520, 0.18, () => { street(0.5, 7, { eyes: 0.6 }); dad(250, 800, 1.1, { face: 1, reach: 0.4 + 0.2 * Math.sin(t * 3) }); }); },
    w03: () => { zoomAt(300, 560, lerp(1.6, 1.8, ez(u))); street(0.5, 7, { eyes: 0.6 }); dad(300, 790, 1.15, { face: 1 }); },
    w04: () => { const tT = c.wt('w04', 'turned'); zoomAt(300, 500, lerp(1.5, 1.9, ez(u))); street(0.5, 7, { eyes: 0.6 }); dad(300, 790, 1.15, { face: 1, front: seg(t, tT - 0.3, tT + 1.6), eyes: seg(t, tT + 1.0, tT + 1.8) * 0.6, slump: 0.15 }); },
    h01: () => { push(270, 560, 1.25, 1.35); inside(0.35); curtain(330, 160, 510, 500, 0); mum(220, 790, 1.2, { front: 0.6, clutch: 0.6 }); me(300, 800, 0.9, { face: -1 }); },
    h02: () => { zoomAt(270, 330, lerp(1.2, 1.35, ez(u))); inside(0.3); mum(270, 980, 2.5, { front: 1 }); },
    h03: () => { const tT = c.wt('h03', 'tapped'), hit = [0, 0.35, 0.7].map((d) => Math.max(0, 1 - Math.abs(t - tT - d) / 0.1)).reduce((a, b) => Math.max(a, b), 0); push(270, 420, 1.3, 1.45); inside(0.45); g.translate(hit * 2, 0); curtain(150, 160, 390, 520, 0.05, () => { street(0.6, 0, {}); dad(270, 760, 1.4, { front: 1, eyes: 0.8, grin: seg(u, 0.5, 0.9) * 0.3 }); }); },
    h04: () => { zoomAt(270, 330, lerp(1.3, 1.45, ez(u))); inside(0.4); me(270, 980, 2.4, { front: 1, shake: 0.3 }); g.fillStyle = C.ink; g.save(); g.translate(240, 300); roundRect(-30, -12, 80, 26, 12); g.fill(); g.restore(); },
    n01: () => { zoomAt(270, 330, lerp(1.2, 1.35, ez(u))); inside(0.3); mum(270, 980, 2.5, { front: 1, headRot: seg(u, 0.3, 0.9) * 0.15 }); },
    n02: () => { push(270, 520, 1.15, 1.3); inside(0.3); doorway(380, 240, 150, 400, '#2a2c26', seg(u, 0.4, 0.7), () => street(0.6, 3, { eyes: 0.6 })); mum(lerp(140, 450, ez(seg(u, 0.25, 1))), 790, 1.15, { face: 1, walk: u > 0.25 && u < 0.98 ? 1.2 : 0 }); },
    n03: () => { push(270, 420, 1.25, 1.4); inside(0.45); curtain(150, 160, 390, 520, 0.25, () => { street(0.7, 7, { eyes: 0.7 }); mum(270, 780, 1.4, { front: 1, eyes: 0.6 }); }); },
    n04: () => { zoomAt(270, 330, lerp(1.4, 1.8, ez(u))); sky(t, { x: 270, y: 180, r: 80 }, { c0: '#eef4d8', c1: '#9aa28a', c2: '#3a3e34', c3: '#080906' }); mum(270, 980, 2.6, { front: 1, eyes: 1, headRot: 0.1 }); glass(1); },
    e01: () => { push(270, 560, 1.25, 1.4); inside(0.5); me(270, 790, 1.2, { front: 0.6, clutch: 0.7, kneel: 0.4 }); },
    e02: () => { zoomAt(270, 400, lerp(1.0, 1.2, ez(u))); pressed(seg(u, 0.1, 0.6)); },
    e03: () => { zoomAt(270, 330, lerp(1.3, 1.6, ez(u))); inside(0.5); me(270, 980, 2.4, { front: 1, shake: 0.4 }); },
    e04: () => { zoomAt(270, 300, lerp(1.6, 2.2, ez(u))); inside(0.6); me(270, 980, 2.4, { front: 1, shake: 0.2, eyes: seg(u, 0.6, 1) * 0.8, eyeCol: PALE }); },
  };
  g.save(); (S[shot] || (() => {}))(); g.restore();
  // after the last line: the narrator's own face, pale eyes open, head tilting like the others
  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { inside(0.6); still(270, 1060, 3.2, { eyes: 1, tilt: 0.2 }); });
  dips(t, c);
};
