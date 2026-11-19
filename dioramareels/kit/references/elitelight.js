/* elitelight.js: Elites Endgame neon lighting pass (owner approved v2, 15 Nov 2026). Only active when a reel sets window.ELITE_LIGHT = 1
   at the top of its reel.js (the 57 unposted Elites reels). */
// coloured rim + side light that follow the camera target, colour grade,
// a moving neon wash, soft glow, vignette. Keeps the reel's own scene and lights.
(() => { const D = window.D, T = D.THREE, S = D.scene; const lin = (c) => new T.Color(c).convertSRGBToLinear();
  const PAL = [['#ff3ad0', '#3ad0ff'], ['#ffc23a', '#ff3ad0'], ['#3affea', '#ffc23a'], ['#9a6aff', '#3ad0ff'], ['#ff6a3a', '#3ad0ff']];
  const rim = new T.SpotLight(0xffffff, 0, 30, 0.8, 0.9, 1.3); S.add(rim); S.add(rim.target); const side = new T.PointLight(0xffffff, 0, 20, 1.3); S.add(side); const pool = new T.PointLight(0xffffff, 0, 10, 1.6); S.add(pool); const mine = new Set([rim, side, pool]);
  let pi = 0, last = null; const tmp = document.createElement('canvas'); tmp.width = 720; tmp.height = 1280; const tx = tmp.getContext('2d'); const gc = document.createElement('canvas'); gc.width = 360; gc.height = 640; const gx = gc.getContext('2d');
  const orig = D.render3d;
  D.render3d = (ctx, view) => { if (!window.ELITE_LIGHT) return orig(ctx, view); S.traverse((o) => { if (!o.isLight || mine.has(o)) return; if (o.userData.elSet !== o.intensity) o.userData.elBase = o.intensity; o.intensity = o.userData.elBase * (o.isAmbientLight || o.isHemisphereLight ? 0.6 : 0.72); o.userData.elSet = o.intensity; });
    const L = new T.Vector3(...view.look), P0 = new T.Vector3(...view.pos), dist = P0.distanceTo(L), s = Math.max(1, dist);
    if (!last || last.distanceTo(L) > Math.max(1.2, dist * 0.6)) { if (last) pi = (pi + 1) % PAL.length; last = L.clone(); }
    const [ca, cb] = PAL[pi], fwd = L.clone().sub(P0).normalize(), up = new T.Vector3(0, 1, 0), right = fwd.clone().cross(up).normalize();
    rim.color.copy(lin(ca)); rim.intensity = (window.EL_RIM || 9) * s * s / 4; rim.distance = s * 6; rim.position.copy(L).addScaledVector(fwd, 1.4 * s).addScaledVector(up, 1.0 * s).addScaledVector(right, 0.5 * s); rim.target.position.copy(L);
    side.color.copy(lin(cb)); side.intensity = (window.EL_SIDE || 2.6) * s; pool.color.copy(lin(ca)); pool.intensity = 2.2 * s; pool.distance = s * 3; pool.position.copy(L).addScaledVector(up, -0.9 * s).addScaledVector(fwd, -0.3 * s); side.distance = s * 5; side.position.copy(L).addScaledVector(right, -1.4 * s).addScaledVector(up, 0.3 * s).addScaledVector(fwd, 0.2 * s);
    orig(ctx, view);
    tx.filter = 'saturate(1.35) contrast(1.16) brightness(0.93)'; tx.drawImage(ctx.canvas, 0, 0); tx.filter = 'none'; ctx.drawImage(tmp, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const lg = ctx.createLinearGradient(0, 0, 720, 1280); lg.addColorStop(0, ca + '30'); lg.addColorStop(1, cb + '30'); ctx.fillStyle = lg; ctx.fillRect(0, 0, 720, 1280); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const tt = performance.now() / 1000; [[90, ca], [630, cb]].forEach(([bx, col], i) => { const sw = Math.sin(tt * 0.6 + i * 2) * 60; const g2 = ctx.createLinearGradient(bx, 0, 360 + sw, 1100); g2.addColorStop(0, col + '55'); g2.addColorStop(1, col + '00'); ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(bx - 40, 0); ctx.lineTo(bx + 40, 0); ctx.lineTo(360 + sw + 220, 1150); ctx.lineTo(360 + sw - 220, 1150); ctx.closePath(); ctx.globalAlpha = 0.35; ctx.fill(); });
      ctx.globalAlpha = 1; for (let i = 0; i < 14; i++) { const x = (i * 137) % 720, y = 40 + (i * 89) % 420, r = 14 + (i % 4) * 9; const g3 = ctx.createRadialGradient(x, y, 0, x, y, r); const col = i % 2 ? ca : cb; g3.addColorStop(0, col + '66'); g3.addColorStop(1, col + '00'); ctx.fillStyle = g3; ctx.fillRect(x - r, y - r, r * 2, r * 2); } ctx.restore();
    const fl = ctx.createLinearGradient(0, 820, 0, 1280); fl.addColorStop(0, 'rgba(6,4,18,0)'); fl.addColorStop(1, 'rgba(6,4,18,0.4)'); ctx.fillStyle = fl; ctx.fillRect(0, 820, 720, 460);
    gx.filter = 'blur(12px) brightness(1.0)'; gx.clearRect(0, 0, 360, 640); gx.drawImage(ctx.canvas, 0, 0, 360, 640); gx.filter = 'none'; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.3; ctx.drawImage(gc, 0, 0, 720, 1280); ctx.restore();
    const vg = ctx.createRadialGradient(360, 620, 260, 360, 640, 860); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(6,4,18,0.62)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, 720, 1280); };
})();
