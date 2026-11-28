// 3D actor layer for the painted 2.5D engine. Real rigged bodies (Quaternius CC0, via dioramareels/kit lib3d.js) with the
// 43-clip animation library, costume pieces built on their bones (hood, cloak, iron mask, armour, robes, hats, helmets),
// rendered on the GPU with a camera that matches FILM's camera, then composited into the painting at their depth.
// World mapping: engine (x, y, z) in cm, y down, camera looks +z  ->  three (x/100, -y/100, -z/100), camera looks -Z.
(() => {
  const T = THREE, S = FILM, W = S.W, H = S.H;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(W, H, false); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.1;
  const cam = new T.PerspectiveCamera(2 * Math.atan(S.CY / S.F) * 180 / Math.PI, W / H, 0.05, 3000);
  const scene = new T.Scene(), hemi = new T.HemisphereLight(0x8899aa, 0x221a14, 0.25), key = new T.DirectionalLight(0xffb070, 1.6), rim = new T.DirectionalLight(0x80ffb0, 3.2), rim2 = new T.DirectionalLight(0x80ffb0, 1.6);
  scene.add(hemi, key, rim, rim2, key.target, rim.target, rim2.target);
  const cache = {}, col = (c) => new T.Color(c).convertSRGBToLinear();
  const M = (c, o = {}) => new T.MeshStandardMaterial({ color: col(c), roughness: o.rough ?? 0.85, metalness: o.metal ?? 0, side: T.DoubleSide, emissive: col(o.emit || '#000000'), emissiveIntensity: o.ei ?? 1 });

  // costume pieces, built in world space around the bones of a body standing at the origin (facing +Z), then attached
  function bone(root, re) { let f = null; root.traverse((b) => { if (!f && b.isBone && re.test(b.name)) f = b; }); return f; }
  function dressUp(out, sp) {
    out.updateMatrixWorld(true); const k = (sp.h || 1.78) / 1.78, head = bone(out, /^head$/i), spine = bone(out, /spine_?0?3|spine2|chest/i) || bone(out, /spine/i), pelvis = bone(out, /^pelvis$|hips/i);
    const hp = head.getWorldPosition(new T.Vector3()), sp3 = spine.getWorldPosition(new T.Vector3()), pp = pelvis.getWorldPosition(new T.Vector3()), P = sp.parts || {};
    const on = (b, mesh) => { mesh.updateMatrixWorld(true); b.attach(mesh); mesh.traverse((n) => { if (n.isMesh) n.frustumCulled = false; }); return mesh; };
    if (P.hood) { const g = new T.Mesh(new T.SphereGeometry(0.15 * k, 28, 18, Math.PI * 0.84, Math.PI * 1.32, 0, Math.PI * 0.74), M(P.hood)); g.scale.set(1.08, 1.32, 1.2); g.position.set(hp.x, hp.y + 0.075 * k, hp.z - 0.012 * k); on(head, g);
      const tip = new T.Mesh(new T.ConeGeometry(0.06 * k, 0.13 * k, 16), M(P.hood)); tip.position.set(hp.x, hp.y + 0.25 * k, hp.z - 0.05 * k); tip.rotation.x = -0.35; on(head, tip); }
    if (P.mask) { // an iron faceplate over the whole head: flat-fronted, eye slits, a mouth grille (the face underneath never shows)
      const m = new T.Mesh(new T.SphereGeometry(0.118 * k, 32, 20), M(P.mask, { metal: 0.85, rough: 0.34 })); m.scale.set(0.92, 1.2, 1.04); m.position.set(hp.x, hp.y + 0.07 * k, hp.z + 0.008 * k); on(head, m);
      const plate = new T.Mesh(new T.BoxGeometry(0.15 * k, 0.18 * k, 0.07 * k), M(P.mask, { metal: 0.9, rough: 0.28 })); plate.position.set(hp.x, hp.y + 0.05 * k, hp.z + 0.115 * k); on(head, plate);
      const brow = new T.Mesh(new T.BoxGeometry(0.16 * k, 0.022 * k, 0.04 * k), M(P.mask, { metal: 0.9, rough: 0.3 })); brow.position.set(hp.x, hp.y + 0.108 * k, hp.z + 0.15 * k); on(head, brow);
      [-1, 1].forEach((s) => { const e = new T.Mesh(new T.BoxGeometry(0.042 * k, 0.011 * k, 0.012 * k), M('#000000', { emit: P.eyes || '#000000', ei: 2.5 })); e.position.set(hp.x + s * 0.036 * k, hp.y + 0.083 * k, hp.z + 0.152 * k); e.userData.eye = 1; on(head, e); });
      for (let i = 0; i < 4; i++) { const gr = new T.Mesh(new T.BoxGeometry(0.008 * k, 0.034 * k, 0.012 * k), M('#050505')); gr.position.set(hp.x + (i - 1.5) * 0.016 * k, hp.y + 0.0 * k, hp.z + 0.152 * k); on(head, gr); } }
    if (P.cloak) { const len = sp3.y - 0.02 * k, c = new T.Mesh(new T.CylinderGeometry(0.2 * k, 0.36 * k, len, 32, 6, true, Math.PI * 0.36, Math.PI * 1.28), M(P.cloak, { rough: 0.9 }));
      c.position.set(sp3.x, sp3.y + 0.12 * k - len / 2, sp3.z - 0.07 * k); c.userData.cloak = 1; on(spine, c); }
    if (P.cape) { const len = sp3.y * 0.95, c = new T.Mesh(new T.CylinderGeometry(0.19 * k, 0.32 * k, len, 24, 4, true, Math.PI * 0.55, Math.PI * 0.9), M(P.cape, { rough: 0.8 })); c.position.set(sp3.x, sp3.y + 0.1 * k - len / 2, sp3.z - 0.09 * k); c.userData.cloak = 1; on(spine, c); }
    if (P.collar) { const c = new T.Mesh(new T.CylinderGeometry(0.16 * k, 0.12 * k, 0.24 * k, 20, 1, true, Math.PI * 0.5, Math.PI * 1.0), M(P.collar)); c.position.set(sp3.x, sp3.y + 0.28 * k, sp3.z - 0.03 * k); on(spine, c); }
    if (P.pauldrons) ['l', 'r'].forEach((s) => { const b = bone(out, new RegExp(`upperarm_${s}|${s === 'l' ? 'Left' : 'Right'}Arm`, 'i')); if (!b) return; const bp = b.getWorldPosition(new T.Vector3());
      const p = new T.Mesh(new T.SphereGeometry(0.085 * k, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), M(P.pauldrons, { metal: 0.85, rough: 0.35 })); p.scale.set(1.15, 0.8, 1.1); p.position.set(bp.x, bp.y + 0.015 * k, bp.z); on(b, p); });
    if (P.coat || P.dress) { const top = sp3.y + 0.16 * k, bot = P.dress ? 0.03 * k : pp.y - 0.45 * k, len = top - bot, c = P.coat || P.dress;            // a coat or dress over the body
      const m = new T.Mesh(new T.CylinderGeometry(0.17 * k, P.dress ? 0.3 * k : 0.23 * k, len, 28, 4, true, P.dress ? 0 : Math.PI * 0.12, P.dress ? Math.PI * 2 : Math.PI * 1.76), M(c, { rough: 0.95 }));
      m.scale.set(1.15, 1, 1.0); m.position.set(sp3.x, top - len / 2, sp3.z - 0.01 * k); on(spine, m);
      const sh = new T.Mesh(new T.SphereGeometry(0.17 * k, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.4), M(c, { rough: 0.95 })); sh.scale.set(1.25, 0.7, 0.85); sh.position.set(sp3.x, top - 0.02 * k, sp3.z - 0.01 * k); on(spine, sh); }
    if (P.tunic || P.robe || P.skirt) { const top = P.robe ? sp3.y + 0.02 * k : pp.y + 0.08 * k, bot = P.robe || P.skirt ? 0.03 * k : pp.y - 0.42 * k, len = top - bot, c = P.tunic || P.robe || P.skirt;
      const r = new T.Mesh(new T.CylinderGeometry(P.robe ? 0.17 * k : 0.155 * k, (P.robe || P.skirt) ? 0.27 * k : 0.2 * k, len, 28, 3, true), M(c, { rough: 0.92 })); r.position.set(pp.x, top - len / 2, pp.z); on(P.robe ? spine : pelvis, r); }
    if (P.hat) { const b = new T.Mesh(new T.CylinderGeometry(0.17 * k, 0.17 * k, 0.012 * k, 28), M(P.hat)), c = new T.Mesh(new T.CylinderGeometry(0.095 * k, 0.1 * k, 0.12 * k, 24), M(P.hat));
      b.position.set(hp.x, hp.y + 0.16 * k, hp.z); c.position.set(hp.x, hp.y + 0.22 * k, hp.z); on(head, b); on(head, c); }
    if (P.helmet) { const h = new T.Mesh(new T.SphereGeometry(0.135 * k, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), M(P.helmet, { metal: 0.7, rough: 0.4 })); h.position.set(hp.x, hp.y + 0.09 * k, hp.z - 0.005 * k); on(head, h); }
    if (P.cap) { const h = new T.Mesh(new T.CylinderGeometry(0.11 * k, 0.12 * k, 0.07 * k, 24), M(P.cap)); h.position.set(hp.x, hp.y + 0.17 * k, hp.z); on(head, h); const v = new T.Mesh(new T.BoxGeometry(0.16 * k, 0.01 * k, 0.08 * k), M(P.cap)); v.position.set(hp.x, hp.y + 0.14 * k, hp.z + 0.1 * k); on(head, v); }
    if (P.beard) { const b = new T.Mesh(new T.SphereGeometry(0.075 * k, 16, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), M(P.beard, { rough: 1 })); b.scale.set(1, 1.2, 0.9); b.position.set(hp.x, hp.y + 0.02 * k, hp.z + 0.04 * k); on(head, b); }
    if (P.bandage) { const b = new T.Mesh(new T.SphereGeometry(0.112 * k, 24, 16, 0, Math.PI * 2, Math.PI * 0.12, Math.PI * 0.62), M(P.bandage, { rough: 1 })); b.scale.set(1, 1.2, 1.1); b.position.set(hp.x, hp.y + 0.07 * k, hp.z + 0.005 * k); on(head, b); }
    if (P.longHair) { const b = new T.Mesh(new T.CapsuleGeometry(0.09 * k, 0.3 * k, 6, 16), M(P.longHair, { rough: 0.7 })); b.scale.set(1.1, 1, 0.55); b.position.set(hp.x, hp.y - 0.08 * k, hp.z - 0.07 * k); on(head, b); }
    if (sp.child) { head.scale.setScalar(1.22); }
    if (sp.metal) out.traverse((n) => { if (n.isSkinnedMesh) { n.material.metalness = sp.metal; n.material.roughness = 0.4; } });
  }
  // get (or build once) the body for an actor id
  function body(id, sp) { if (cache[id]) return cache[id];
    const out = sp.animal ? LIB.animal(sp.animal, { h: sp.h }) : LIB.human({ body: sp.body || 'm', h: sp.h || 1.78, top: sp.top || '#222', bottom: sp.bottom || '#1a1a1a', shoes: sp.shoes || '#111', skin: sp.skin || '#c9a58a', hair: sp.hair || '#1a120c', hairStyle: sp.hairStyle || 'short', real: true });
    if (!sp.animal) { out.traverse((n) => { if (n.isSkinnedMesh && n.material) { n.material.normalMap = null; n.material.roughness = 0.95; n.material.needsUpdate = true; } }); dressUp(out, sp); }   // no muscle detail: painted clothes read as cloth
    return (cache[id] = out); }

  // draw a group of actors in one GPU pass and composite it onto the frame (where this call sits in the painter's order)
  // list: [{ id, spec, x, y, z, turn (radians, 0 = facing camera), move, t, speed, eyes }], o: { key: [col, intensity, side], rim: [col, intensity], amb, blur, fog: [col, near, far], alpha }
  function draw(list, o = {}) {
    cam.position.set(S.cam.x / 100, -S.cam.y / 100, -S.cam.z / 100); cam.rotation.set(S.cam.tilt || 0, 0, 0); if (S.cam.sx) cam.setViewOffset(W, H, -S.cam.sx, 0, W, H); else cam.clearViewOffset(); cam.updateMatrixWorld(true);
    const kc = o.key || ['#ffb070', 1.6, -1], rc = o.rim || ['#80ffb0', 3.2]; hemi.intensity = o.amb ?? 0.25; if (o.sky) hemi.color.set(o.sky);
    key.color.set(kc[0]); key.intensity = kc[1]; rim.color.set(rc[0]); rim.intensity = rc[1]; rim2.color.set(rc[0]); rim2.intensity = rc[1] * 0.6;
    let cx = 0, cz = 0; list.forEach((a) => { cx += a.x / 100; cz += -a.z / 100; }); cx /= list.length || 1; cz /= list.length || 1;
    key.position.set(cx + (kc[2] || -1) * 3, 4, cz + 4); key.target.position.set(cx, 1, cz); rim.position.set(cx + 2, 3, cz - 6); rim.target.position.set(cx, 1, cz); rim2.position.set(cx - 2.5, 2, cz - 6); rim2.target.position.set(cx, 1, cz);
    scene.fog = o.fog ? new T.Fog(col(o.fog[0]), o.fog[1] / 100, o.fog[2] / 100) : null;
    const g = S.g; list.forEach((a) => { const b = body(a.id, a.spec); b.position.set(a.x / 100, -a.y / 100, -a.z / 100); b.rotation.set(0, a.turn || 0, 0); b.pose(a.move || 'idle', (a.t || 0) + (a.seed || 0), a.speed || 1);
      if (a.spec && a.spec.parts && a.spec.parts.mask) b.traverse((n) => { if (n.userData.eye) n.material.emissiveIntensity = 2.5 * (a.eyes || 0); });
      b.traverse((n) => { if (n.userData.cloak) n.rotation.x = Math.sin((a.t || 0) * 1.3 + (a.seed || 0)) * 0.03 + (a.wind || 0) * Math.sin((a.t || 0) * 3) * 0.05; });
      scene.add(b); if (o.shadow !== false && !a.noShadow) { const [sx, sy, k] = S.P(a.x, a.y, a.z); g.save(); g.globalAlpha = 0.55; g.filter = `blur(${Math.max(2, 6 * k)}px)`; g.fillStyle = '#000'; g.beginPath(); g.ellipse(sx, sy, 38 * k, 8 * k, 0, 0, Math.PI * 2); g.fill(); g.restore(); } });
    R.setClearColor(0x000000, 0); R.clear(); R.render(scene, cam); list.forEach((a) => scene.remove(body(a.id, a.spec)));
    g.save(); if (o.blur > 0.4) g.filter = `blur(${o.blur.toFixed(1)}px)`; if (o.alpha != null) g.globalAlpha = o.alpha; g.drawImage(cv, 0, 0); g.restore();
  }
  window.A3 = { draw, body, T, renderer: R };
})();
