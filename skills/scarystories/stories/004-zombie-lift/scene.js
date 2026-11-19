// 004 "Floor 13" — sick cyan light. hook: the lift panel, one button nobody touches: 13 | press: your finger slips onto it, it lights |
// doors: they open on a dark earth corridor | crowd: the building's dead, facing the wall | turn: your neighbour turns around, close |
// end: he steps in beside you and smiles.
Object.assign(C, { sky0: '#9affe8', sky1: '#1a8a7a', sky2: '#0a3a3a', sky3: '#020a0a', rim: '#7affe0', ink: '#020606', ink2: '#081414' });
window.SCENE = (t) => {
  const c = clock(t), { shot, u } = c, WHT = '#e8fff8', CY = '#7affe0';
  const flick = (k = 1) => (hash(Math.floor(t * 12) * 1.7 + k) > 0.92 ? 0.35 : 1);
  const zomb = (x, y, s, o = {}) => wolfman(x, y, s, { t, slump: 1, eyes: 1, eyeCol: WHT, ...o });
  const lift = (L) => { // the lift car from inside: steel walls, a panel, a display
    g.fillStyle = '#16302e'; g.fillRect(0, 0, W, BAND); const lg = g.createLinearGradient(0, 0, 0, BAND); lg.addColorStop(0, `rgba(122,255,224,${0.5 * L})`); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, BAND);
    g.fillStyle = `rgba(232,255,248,${0.9 * L})`; g.shadowColor = CY; g.shadowBlur = 30 * L; g.fillRect(150, 30, 240, 10); g.shadowBlur = 0; };
  const display = (txt, x = 270, y = 110, a = 1) => { g.save(); g.fillStyle = '#020606'; g.fillRect(x - 60, y - 40, 120, 60); g.globalAlpha = a; g.fillStyle = '#ff3a3a'; g.shadowColor = '#ff3a3a'; g.shadowBlur = 16; g.font = '700 40px monospace'; g.textAlign = 'center'; g.fillText(txt, x, y + 6); g.restore(); };
  const corridor = (L) => { g.fillStyle = '#030807'; g.fillRect(0, 0, W, BAND); const rg = g.createRadialGradient(270, 380, 20, 270, 380, 360); rg.addColorStop(0, `rgba(120,255,215,${0.85 * L})`); rg.addColorStop(0.45, `rgba(40,120,100,${0.5 * L})`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, BAND);
    path('M0 640 L540 640 L540 800 L0 800 Z', '#140c06', { shadow: false }); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(60,40,20,0.6)'; g.fillRect(hash(i) * W, 640 + hash(i * 3.3) * 160, 6, 3); } // wet earth floor
    path('M0 200 L540 200 L540 210 L0 210 Z', '#0a1412', { shadow: false }); sparks(t, 0, 200, W, 640, '#9ab8a8', 30, 0.04); };
  const doors = (open, x0 = 120, x1 = 420, y0 = 180, y1 = 700) => { const half = (x1 - x0) / 2, o = half * open; path(`M${x0 - 140} 0 L${x0} 0 L${x0} ${BAND} L${x0 - 140} ${BAND} Z`, '#0c1818', { shadow: false }); path(`M${x1} 0 L${x1 + 140} 0 L${x1 + 140} ${BAND} L${x1} ${BAND} Z`, '#0c1818', { shadow: false });
    path(`M0 0 L${W} 0 L${W} ${y0} L0 ${y0} Z`, '#0c1818', { shadow: false }); path(`M0 ${y1} L${W} ${y1} L${W} ${BAND} L0 ${BAND} Z`, '#0a1414', { shadow: false });
    path(`M${x0} ${y0} L${x0 + half - o} ${y0} L${x0 + half - o} ${y1} L${x0} ${y1} Z`, '#2a4644', { rim: CY, rimW: 2, rimA: 0.4 }); path(`M${x1 - half + o} ${y0} L${x1} ${y0} L${x1} ${y1} L${x1 - half + o} ${y1} Z`, '#2a4644', { rim: CY, rimW: 2, rimA: 0.4 }); };

  const panel = (lit, press) => { g.fillStyle = '#16302e'; g.fillRect(0, 0, W, BAND); const lg = g.createLinearGradient(0, 0, 0, BAND); lg.addColorStop(0, 'rgba(122,255,224,0.35)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, BAND);
    path('M150 80 L390 80 L390 720 L150 720 Z', '#2a4644', { rim: CY, rimW: 2, rimA: 0.4 }); const nums = ['15', '14', '13', '12', '11', '10', '9', '8', '7', '6'];
    nums.forEach((nm, i) => { const y = 130 + i * 60, on = nm === '13' && lit; g.save(); g.fillStyle = on ? '#ff3a3a' : '#1a2a2a'; if (on) { g.shadowColor = '#ff3a3a'; g.shadowBlur = 24; } g.beginPath(); g.arc(270, y, 20, 0, TAU); g.fill(); g.restore();
      g.fillStyle = on ? '#fff' : (nm === '13' ? '#5a7a78' : '#9ab8b4'); g.font = '700 16px monospace'; g.textAlign = 'center'; g.fillText(nm, 270, y + 6); if (nm === '13' && !lit) { g.strokeStyle = 'rgba(160,200,190,0.5)'; g.lineWidth = 1; g.beginPath(); g.arc(270, y, 23, 0, TAU); g.stroke(); } });
    if (press != null) { g.save(); g.fillStyle = C.ink; g.translate(lerp(430, 290, press), lerp(330, 266, press)); g.rotate(-0.5); roundRect(-10, -12, 160, 26, 12); g.fill(); g.fillRect(40, -24, 140, 60); g.restore(); } };

  if (shot === 'hook') { g.save(); zoomAt(270, 250, 1 + ez(u) * 0.35); panel(false, null); g.restore(); }
  if (shot === 'press') { const tP = c.wt('press', 'pressed'); g.save(); zoomAt(270, 250, 1.35); panel(t > tP + 0.4, seg(t, tP - 0.3, tP + 0.4) * (1 - seg(t, tP + 1.0, tP + 1.6) * 0.4)); g.restore(); }
  if (shot === 'doors') { const op = seg(u, 0.05, 0.45), L = flick(2); g.save(); zoomAt(270, 440, 1 + ez(u) * 0.1); lift(L); g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(L); g.restore(); doors(op); display('13', 270, 120, L); g.restore(); }
  if (shot === 'crowd') { const L = flick(3); g.save(); zoomAt(270, 470, 1.1 + ez(u) * 0.2); g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(L);
    [[150, 0.8], [215, 0.85], [290, 0.8], [360, 0.88], [420, 0.82]].forEach(([x, s2], i) => zomb(x, 660, s2, { face: i % 2 ? 1 : -1, eyes: 0, reach: 0, slump: 0.6 + 0.2 * Math.sin(t * 0.6 + i) })); g.restore(); doors(1); g.restore(); }
  if (shot === 'turn') { const tT = c.wt('turn', 'turned'), tB = c.wt('turn', 'buried'), L = flick(4), z = seg(t, tT + 0.4, tB);
    g.save(); zoomAt(290, lerp(420, 380, z), lerp(1.25, 2.6, ez(z))); g.save(); g.beginPath(); g.rect(120, 180, 300, 520); g.clip(); corridor(L); [[150, 0.8], [215, 0.85], [360, 0.88], [420, 0.82]].forEach(([x, s2], i) => zomb(x, 660, s2, { face: i % 2 ? 1 : -1, eyes: 0, reach: 0, slump: 0.6 }));
    zomb(290, 660, 0.82, { face: -1, front: seg(t, tT - 0.5, tT + 1.2), eyes: seg(t, tT + 0.6, tT + 1.4), reach: 0, slump: 0.6 }); g.restore(); doors(1); g.restore();
    if (t > tB - 0.3) { g.save(); g.globalAlpha = 0; g.restore(); } }
  if (shot === 'end') { const tS = c.wt('end', 'stepped'), tM = c.wt('end', 'smiled'), tT = c.wt('end', 'thanks'), L = flick(6);
    g.save(); zoomAt(270, 360, 1 + ez(u) * 0.15); lift(L); doors(1 - seg(t, tS + 0.6, tS + 2.2)); display('13', 270, 120, L);
    zomb(lerp(330, 300, seg(t, tS - 0.2, tS + 0.8)), lerp(1000, 1060, seg(t, tS - 0.2, tS + 0.8)), 2.6, { front: seg(t, tS, tS + 1.0), slump: 0.4, reach: 0, grin: seg(t, tM - 0.2, tM + 0.8) * 0.8 });
    g.restore(); }

  jumpScare(t, TL.lines[TL.lines.length - 1].t1 + 0.45, () => { corridor(1); zomb(250, 1060, 3.2, { front: 1, eyes: 1, grin: 1, slump: 0.2, reach: 0 }); });
  dips(t, c);
};
