// 006 "Own number" — cold teal night in a flat. hook: a dark living room, the phone on the table rings, the screen says your own number |
// voice: you hold it to your ear, breathing in the dark | warning: the front door from inside, you back away from it | knock: the door
// shakes, light under it, a shadow in the gap | check: the family chat on the screen, mum's message an hour old | twist: the call again;
// behind you, in the dark of the room, something that was not there before. Jump scare: its face.
Object.assign(C, { sky0: '#c8fff0', sky1: '#2a9a8a', sky2: '#0a2a30', sky3: '#010608', rim: '#7affe0', ink: '#010405', ink2: '#06161a' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WALL = '#0e2a30', FLOOR = '#061418', GLOW = '#bff8ec', WHT = '#eafff8';
  const me = (x, y, s, o = {}) => wolfman(x, y, s, { t, eyes: 0, ...o });
  const flat = (o = {}) => { g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); room(t, WALL, 330, 110, 490, 340, () => { sky(t, { x: 420, y: 200, r: 44 }); hills(320, C.ink2, 10, 3); [[350, 330, 40, 120], [420, 330, 50, 160]].forEach(([x, y, w, h]) => house(x, y, w, h, { windows: [[0.2, 0.2, 0.2, 0.15, 1], [0.6, 0.5, 0.2, 0.15, 0]] })); }, { curtain: '#071a1e' });
    path('M0 690 L540 690 L540 800 L0 800 Z', FLOOR, { shadow: false }); if (o.sofa !== false) { path('M40 690 L40 600 Q40 580 60 580 L250 580 Q270 580 270 600 L270 690 Z', '#08181c', { rim: C.rim, rimA: 0.25 }); path('M30 690 L30 630 L280 630 L280 690 Z', '#0a1e22', { shadow: false }); } };
  const ring = (k) => Math.sin(t * 30) * 0.06 * k; // the phone buzzing
  const callScreen = (w, h, k = 1) => { g.fillStyle = '#071c20'; g.fillRect(0, 0, w, h); const p = 0.5 + 0.5 * Math.sin(t * 6); g.fillStyle = `rgba(122,255,224,${0.15 + 0.2 * p})`; g.beginPath(); g.arc(w / 2, 100, 38 + p * 10, 0, TAU); g.fill();
    g.fillStyle = '#2a4a4e'; g.beginPath(); g.arc(w / 2, 100, 30, 0, TAU); g.fill(); g.fillStyle = '#9ad'; g.beginPath(); g.arc(w / 2, 92, 10, 0, TAU); g.fill(); g.beginPath(); g.ellipse(w / 2, 118, 16, 10, 0, Math.PI, TAU); g.fill();
    g.fillStyle = '#fff'; g.font = '700 15px Arial'; g.textAlign = 'center'; g.fillText('Me (mobile)', w / 2, 160); g.fillStyle = '#8ab'; g.font = '11px Arial'; g.fillText(k ? 'incoming call…' : 'calling…', w / 2, 178); g.textAlign = 'left';
    g.fillStyle = '#c8303a'; g.beginPath(); g.arc(40, 255, 18, 0, TAU); g.fill(); g.fillStyle = '#2ab060'; g.beginPath(); g.arc(w - 40, 255, 18, 0, TAU); g.fill(); };
  const chat = (w, h) => { g.fillStyle = '#0a1418'; g.fillRect(0, 0, w, h); g.fillStyle = '#16323a'; g.fillRect(0, 0, w, 34); g.fillStyle = '#fff'; g.font = '700 12px Arial'; g.fillText('Family 🏠', 12, 22);
    g.fillStyle = '#8ab'; g.font = '9px Arial'; g.fillText('Mum · 1 hour ago', 12, 58); bubble(10, 64, 120, 'Stuck at work, home late. Lock the door x', '#2a3a44', '#fff', 11);
    g.fillStyle = '#8ab'; g.fillText('Dad · 40 min ago', 12, 150); bubble(10, 156, 96, 'ok 👍', '#2a3a44', '#fff', 11); };
  const door = (x, y, shake = 0, under = 0) => { g.save(); g.translate(Math.sin(t * 47) * shake * 3, 0); doorway(x, y, 150, 300, '#163036'); g.restore(); g.fillStyle = '#051014'; g.fillRect(x - 40, y - 20, 230, 20);
    if (under) { g.save(); g.fillStyle = `rgba(255,236,190,${0.55 * under})`; g.shadowColor = '#ffecbe'; g.shadowBlur = 20; g.fillRect(x, y + 296, 150, 5); g.fillStyle = C.ink; g.fillRect(x + 40 + Math.sin(t * 1.3) * 10, y + 296, 34, 5); g.fillRect(x + 86 + Math.sin(t * 1.3) * 10, y + 296, 30, 5); g.restore(); } };

  if (shot === 'hook') { const tR = c.start + 0.2; g.save(); zoomAt(400, 600, 1.5 + ez(u) * 0.6); flat(); path('M300 690 L300 640 L520 640 L520 690 Z', '#0c2226', { rim: C.rim, rimA: 0.3 });
    g.save(); g.translate(410 + ring(1) * 20, 632); g.rotate(-Math.PI / 2 + 0.06 + ring(1)); phone(0, 0, 0.42, (w, h) => callScreen(w, h), { hand: false, glow: 'rgba(122,255,224,0.9)' }); g.restore();
    if (t > tR) sparks(t, 340, 560, 480, 640, GLOW, 12, 0.6); g.restore(); }

  if (shot === 'voice') { const br = Math.sin(t * 7) * 0.5 + 0.5; g.save(); zoomAt(270, 430, 1.05 + ez(u) * 0.15); g.fillStyle = '#04100f'; g.fillRect(0, 0, W, BAND);
    const rg = g.createRadialGradient(318, 455, 10, 318, 455, 300); rg.addColorStop(0, 'rgba(122,255,224,0.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND);
    me(250, 1000, 3.0, { face: 1, front: 0.15, shake: 0.3 + br * 0.2 }); g.save(); g.translate(318, 455); g.rotate(0.35); phone(0, 0, 0.3, (w, h) => callScreen(w, h, 0), { hand: false, glow: 'rgba(122,255,224,0.8)' }); g.restore();
    for (let i = 0; i < 3; i++) { const k = ((t * 1.4 + i / 3) % 1); g.strokeStyle = `rgba(190,255,240,${0.5 * (1 - k)})`; g.lineWidth = 3; g.beginPath(); g.arc(318, 455, 70 + k * 120, -0.6, 0.6); g.stroke(); } g.restore(); }

  if (shot === 'warning') { const tO = c.wt('warning', 'open'); g.save(); zoomAt(270, 520, 1 + ez(u) * 0.15); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M0 690 L540 690 L540 800 L0 800 Z', FLOOR, { shadow: false }); door(195, 390);
    chainLinks(330, 520, 350, 560, 6, '#7a9a98'); me(lerp(300, 150, seg(t, tO - 0.4, tO + 0.8)), 780, 1.5, { face: 1, front: 0.3, reach: 0.25 }); g.save(); g.translate(lerp(300, 150, seg(t, tO - 0.4, tO + 0.8)) + 40, 600); g.fillStyle = GLOW; g.shadowColor = GLOW; g.shadowBlur = 20; g.fillRect(-4, -10, 10, 16); g.restore(); g.restore(); }

  if (shot === 'knock') { const tK = c.wt('knock', 'knock'), tM = c.wt('knock', "mum's"); const sh = t > tK ? Math.max(0, Math.sin((t - tK) * 9)) ** 6 * (t < tK + 1.2 ? 1 : 0.3) : 0;
    g.save(); zoomAt(270, lerp(520, 600, ez(u)), 1 + ez(u) * 0.4); g.fillStyle = WALL; g.fillRect(0, 0, W, BAND); path('M0 690 L540 690 L540 800 L0 800 Z', FLOOR, { shadow: false }); door(195, 390, sh, seg(t, tM - 0.3, tM + 0.4)); chainLinks(330, 520, 350, 560, 6, '#7a9a98'); g.restore(); }

  if (shot === 'check') { const tH = c.wt('check', 'hour'); g.save(); zoomAt(270, 400, 1 + ez(u) * 0.12); g.fillStyle = '#030b0c'; g.fillRect(0, 0, W, BAND);
    phone(270, 420, 1.45, (w, h) => chat(w, h), { glow: 'rgba(122,255,224,0.6)' }); g.save(); g.globalAlpha = seg(t, tH - 0.2, tH + 0.2) * (0.5 + 0.5 * Math.sin(t * 6)); g.strokeStyle = '#ff5a5a'; g.lineWidth = 4; roundRect(160, 260, 190, 115, 12); g.stroke(); g.restore(); g.restore(); }

  if (shot === 'twist') { const tS = c.wt('twist', 'stops'), tR = c.wt('twist', 'rings'), tW = c.wt('twist', 'whispering'), tI = c.wt('twist', "i'm"); const appear = seg(t, tW - 0.2, tI + 0.4);
    g.save(); zoomAt(270, 520, 1 + ez(u) * 0.25); flat({ sofa: false }); me(330, 780, 1.6, { face: -1, front: 0.1 }); if (t > tR) { g.save(); g.translate(300, 560); g.fillStyle = GLOW; g.shadowColor = GLOW; g.shadowBlur = 30; g.fillRect(-6, -14, 12, 22); g.restore(); }
    const dk = g.createLinearGradient(0, 0, 260, 0); dk.addColorStop(0, 'rgba(1,4,5,0.95)'); dk.addColorStop(0.7, 'rgba(1,4,5,0.75)'); dk.addColorStop(1, 'rgba(1,4,5,0)'); g.fillStyle = dk; g.fillRect(0, 0, 260, BAND); // the dark corner
    if (t > tW - 0.2) { const rc = Math.round(lerp(3, 122, appear)), gc = Math.round(lerp(10, 255, appear)), bc = Math.round(lerp(12, 224, appear)); me(120, 790, 1.85, { face: 1, front: 0.7, slump: 0.4, reach: 0.3 * appear, eyes: appear, eyeCol: WHT, grin: seg(t, tI, tI + 0.8) * 0.5, rim: `rgb(${rc},${gc},${bc})` }); }
    g.restore(); }

  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { g.fillStyle = '#03100f'; g.fillRect(0, 0, W, BAND); const rg = g.createRadialGradient(270, 420, 10, 270, 420, 320); rg.addColorStop(0, 'rgba(122,255,224,0.35)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND);
    wolfman(250, 1060, 3.2, { t, front: 1, eyes: 1, eyeCol: WHT, grin: 0.8, slump: 0.3 }); });
  dips(t, c);
};
