/* pulse3d.js: the Musclyth premium 3D look (owner approved p3d-001-grow-in-sleep, 13 Nov 2026: "Perfect!").
   Dark gym with neon rim lights, a muscular lifter, glowing muscle-fibre worlds, nerve signals, studio pedestals and
   3D bar charts. Use it inside a reel: STORY((k) => { const P = PULSE3D(k); const g = P.gym(); ... }, { assets: P3D_ASSETS }).
   Sets (each is a group already placed with k.place, show one per shot with k.only(set)):
     P.gym({ rack })        dark gym; .man (the lifter), .db (dumbbell in his right hand), .curl(t), .spot
     P.fibreWorld(o)        muscle-fibre tunnel; .update(t, { tear, fix, contract, relax, shake }) 0..1 each
     P.studio()             black studio floor for charts, pedestals and props
     P.bed()                moonlit bedroom with a sleeper
   Props: P.dumbbell(), P.treadmill() (.update(t, speed)), P.heart() (.beat(t, bpm)), P.jar() (pickle jar), P.bottle(),
     P.shaker() (salt), P.battery() (.level(u)), P.battery2d(ctx, x, y, u) an on-screen draining battery, P.bars(set, cols) (.grow([h...], u)), P.pedestals(set, icons, gap)
     P.nerve(set, pts, col, n) glowing nerve with travelling pulses (.update(t, rate, bright)), P.glow(set, col, size) a soft
     additive light ball (.at(x, y, z), .pulse(t, a)), P.cloud(set, n, col). 2D, pinned to 3D points (crisp on any background):
     P.screen(set, p), P.glow2d(ctx, x, y, r, 'r,g,b', a), P.zap2d(ctx, x, y, r, t, a), P.path2d(ctx, set, pts, t, col, a) a glowing signal path
   Bones: P.bonePos(man, 'calf_r', set) world position of a bone in that set's space (Head, spine_03, pelvis, thigh_r,
     calf_r, foot_r, hand_r, lowerarm_r ... are the UAL rig names). Overlays: P.hook(ctx, text, tag) big hook + series tag,
     P.label(ctx, text, x, y, col, size). Colours: P.C (red, orange, gold, blue, cyan, green). */
window.P3D_ASSETS = ['humans/Superhero_Male', 'humans/Superhero_Male_Light', 'humans/ual1'];
window.PULSE3D = (k) => {
  const { T, M, PI } = k; const P = {};
  P.C = { red: '#ff4a5a', deep: '#c8101e', orange: '#ff6a1a', gold: '#ffcf5a', amber: '#c8901e', blue: '#2a5aaa', cyan: '#3ad0ff', green: '#3ee08a', violet: '#9a6aff' };
  const DOT = P.DOT = k.tex(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  const EM = P.EM = (c, i = 1.4, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, emissive: c, emissiveIntensity: i }, o));
  const mesh = (g, geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  const V = new T.Vector3();
  P.bonePos = (man, name, set) => { const b = man.bone && man.bone(name); if (!b) return [0, 1, 0]; man.updateMatrixWorld(true); b.getWorldPosition(V); set.worldToLocal(V); return [V.x, V.y, V.z]; };
  P.lifterLook = { body: 'm', top: '#111111', bottom: '#0a0a0a', shoes: '#0a0a0a', topless: true, light: true, legs: 'shorts', hair: '#140d08' };
  P.dumbbell = (s = 1) => { const db = new T.Group(); const bar = new T.Mesh(new T.CylinderGeometry(0.025, 0.025, 0.36, 10), M('#c0c6ce', 0.2, 1)); db.add(bar);
    [-0.14, 0.14].forEach((y) => { const p = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 0.08, 18), M('#16181c', 0.35, 0.6)); p.position.y = y; db.add(p); }); db.scale.setScalar(s); return db; };
  // ---- the gym (same set as the approved sample)
  P.gym = (o = {}) => { const gym = new T.Group(); const fl = new T.Mesh(new T.PlaneGeometry(40, 40), M('#0c0d10', 0.28, 0.6)); fl.rotation.x = -PI / 2; fl.receiveShadow = true; gym.add(fl);
    const wall = new T.Mesh(new T.PlaneGeometry(40, 12), M('#0a0a0c', 0.9)); wall.position.set(0, 6, -6); gym.add(wall);
    [[-3, '#19d3ff'], [3, '#ff6a1a']].forEach(([x, c]) => { const s = new T.Mesh(new T.BoxGeometry(0.08, 5, 0.08), EM(c, 3)); s.position.set(x, 2.5, -5.9); gym.add(s); const L = new T.PointLight(c, 3, 9); L.position.set(x, 2.5, -4.5); gym.add(L); });
    const strip = new T.Mesh(new T.BoxGeometry(12, 0.06, 0.06), EM('#ffffff', 2)); strip.position.set(0, 5.2, -5.9); gym.add(strip);
    if (o.rack !== false) { const rack = new T.Group(); for (let i = 0; i < 7; i++) { const d = new T.Group(); const bar = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.42, 10), M('#9aa0a8', 0.25, 1)); bar.rotation.z = PI / 2; d.add(bar);
        [-0.17, 0.17].forEach((x) => { const p = new T.Mesh(new T.CylinderGeometry(0.09 + i * 0.008, 0.09 + i * 0.008, 0.1, 18), M('#16181c', 0.4, 0.5)); p.rotation.z = PI / 2; p.position.x = x; d.add(p); }); d.position.set(-2.4 + i * 0.8, 0.95, -4.6); rack.add(d); }
      const shelf = new T.Mesh(new T.BoxGeometry(6, 0.08, 0.6), M('#202226', 0.4, 0.7)); shelf.position.set(0, 0.85, -4.6); rack.add(shelf); gym.add(rack); }
    const man = gym.man = k.add(k.LIB.human(Object.assign({}, P.lifterLook, o.look || {})), o.at || [0, 0, 0], o.ry == null ? 0.25 : o.ry, gym);
    const db = gym.db = P.dumbbell(); const hand = man.bone && man.bone('hand_r'), fore = man.bone && man.bone('lowerarm_r');
    if (hand && o.dumbbell !== false) { hand.add(db); const ws = Math.max(0.001, hand.getWorldScale(new T.Vector3()).x); db.scale.setScalar(1 / ws); db.position.set(0, 0.05 / ws, 0); }
    const spot = gym.spot = new T.SpotLight('#ffffff', 40, 14, 0.42, 0.6, 1.4); spot.position.set(0.4, 7, 2); spot.target = man; spot.castShadow = true; gym.add(spot);
    gym.curl = (t, sp = 3.2) => { man.pose('idle', t); if (fore) { const c = Math.sin(t * sp) * 0.5 + 0.5; fore.rotateZ(-c * 1.7); } };
    return k.place(gym); };
  // ---- inside the muscle: a tunnel of glowing fibres (same look as the sample), with tears, repair, contraction
  P.fibreWorld = (o = {}) => { const mus = new T.Group(); const n = o.n || 46, L = o.len || 30;
    const fibT = k.tex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#5a0a14'); g.addColorStop(0.5, '#e8455a'); g.addColorStop(1, '#5a0a14'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 6) { c.fillStyle = 'rgba(255,190,200,0.18)'; c.fillRect(0, y, w, 2); } });
    const F = []; const hot = new T.Color('#ff2a10'), calm = new T.Color('#3a0610'), cool = new T.Color('#10304a');
    for (let i = 0; i < n; i++) { const a = i * 2.399, r = 0.25 + Math.sqrt(i) * 0.33; const m = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, L, 14, 1, true), new T.MeshStandardMaterial({ map: fibT, roughness: 0.35, emissive: '#3a0610', emissiveIntensity: 0.6 }));
      m.rotation.x = PI / 2; m.position.set(Math.cos(a) * r, Math.sin(a) * r + 2, -L / 2 + 6); m.userData.home = [m.position.x, m.position.y]; mus.add(m); F.push(m); }
    const tears = [3, 8, 14, 21, 27, 33].map((i) => { const f = F[i % n]; const g = new T.Mesh(new T.CylinderGeometry(0.19, 0.19, 0.5, 14), new T.MeshStandardMaterial({ color: '#0a0204', emissive: '#ff3a1a', emissiveIntensity: 0 })); g.rotation.x = PI / 2; g.position.copy(f.position); g.position.z = -2 - (i % 4) * 1.5; mus.add(g); return g; });
    const PN = 160, pg = new T.BufferGeometry(), pp = new Float32Array(PN * 3); pg.setAttribute('position', new T.BufferAttribute(pp, 3)); const parts = new T.Points(pg, new T.PointsMaterial({ map: DOT, color: '#ffcf5a', size: 0.22, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false })); mus.add(parts);
    const mL = new T.PointLight('#ff5a6a', 4, 12); mL.position.set(0, 3.5, 4); mus.add(mL); const mL2 = new T.PointLight('#5ac8ff', 2, 14); mL2.position.set(-3, 0, -4); mus.add(mL2); mus.lights = [mL, mL2];
    mus.fibres = F; mus.tears = tears;
    mus.update = (t, s = {}) => { const tear = s.tear || 0, fix = s.fix || 0, con = s.contract || 0, rel = s.relax || 0, sh = s.shake || 0;
      F.forEach((f, i) => { const th = (1 + fix * 0.18) * (1 + con * 0.35) * (1 - rel * 0.12); f.scale.set(th, 1 - con * 0.25 + rel * 0.1, th);
        f.material.emissive.copy(calm).lerp(hot, con).lerp(cool, rel); f.material.emissiveIntensity = 0.5 + 0.25 * Math.sin(t * 2 + i) + con * (0.35 + 0.25 * Math.sin(t * 30 + i));
        const j = sh * 0.06; f.position.x = f.userData.home[0] + Math.sin(t * 47 + i * 1.7) * j; f.position.y = f.userData.home[1] + Math.cos(t * 53 + i) * j; });
      tears.forEach((g, i) => { g.material.emissiveIntensity = tear * (2.5 + Math.sin(t * 18 + i) * 1.2) * (1 - fix); g.scale.setScalar(Math.max(0.001, 1 - fix * 0.9)); g.visible = tear > 0; });
      for (let i = 0; i < PN; i++) { const tg = tears[i % tears.length].position, u = ((t * 0.35 + i / PN) % 1); pp.set(fix > 0 ? [tg.x + Math.cos(i) * 3 * (1 - u), tg.y + Math.sin(i * 1.7) * 3 * (1 - u), tg.z + 4 * (1 - u)] : [999, 999, 999], i * 3); }
      pg.attributes.position.needsUpdate = true; parts.material.opacity = Math.min(1, fix * 3); mL.color.set(rel > 0.3 ? '#5ab8ff' : '#ff5a6a'); mL.intensity = 4 + con * 4; };
    return k.place(mus); };
  // ---- a black studio for charts and props
  P.studio = () => { const st = new T.Group(); const sf = new T.Mesh(new T.PlaneGeometry(30, 30), M('#0b0b0e', 0.3, 0.5)); sf.rotation.x = -PI / 2; sf.receiveShadow = true; st.add(sf);
    const sk = new T.PointLight('#ffffff', 1.2, 12); sk.position.set(2, 5, 4); st.add(sk); const rimL = new T.PointLight('#3ad0ff', 1.4, 10); rimL.position.set(-3, 2, -2); st.add(rimL); return k.place(st); };
  P.bars = (st, cols, gap = 1.4, w = 0.8) => { const bars = cols.map((c, i) => { const b = new T.Mesh(new T.BoxGeometry(w, 1, w), new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.25, roughness: 0.3, metalness: 0.2 })); b.castShadow = true;
      b.position.set((i - (cols.length - 1) / 2) * gap, 0, 0); st.add(b); return b; });
    bars.grow = (hs, u) => bars.forEach((b, i) => { b.visible = true; b.scale.y = 0.05 + Math.max(0, Math.min(1, u)) * hs[i]; b.position.y = b.scale.y / 2; }); bars.show = (v) => bars.forEach((b) => { b.visible = v; }); return bars; };
  P.pedestals = (st, items, gap = 1.3) => items.map(([c, ic], i) => { const g = new T.Group(); const p = new T.Mesh(new T.CylinderGeometry(0.45, 0.5, 0.5, 32), M('#15161a', 0.3, 0.7)); p.position.y = 0.25; p.receiveShadow = true; g.add(p);
    const ring = new T.Mesh(new T.TorusGeometry(0.47, 0.02, 8, 48), EM(c, 2.5)); ring.rotation.x = PI / 2; ring.position.y = 0.5; g.add(ring); if (ic) { ic.position.y = 0.95; g.add(ic); } g.ic = ic; g.position.set((i - (items.length - 1) / 2) * gap, 0, 0); st.add(g); return g; });
  // ---- soft glows, electric zaps, particle clouds
  P.glow = (set, col = '#ff3a1a', size = 0.6) => { const s = new T.Sprite(new T.SpriteMaterial({ map: DOT, color: col, transparent: true, blending: T.AdditiveBlending, depthWrite: false, depthTest: false })); s.scale.setScalar(size); set.add(s);
    s.at = (x, y, z) => { s.position.set(x, y, z); return s; }; s.pulse = (t, a = 1, sp = 9) => { s.material.opacity = a * (0.65 + 0.35 * Math.sin(t * sp)); s.scale.setScalar(size * (0.85 + 0.25 * Math.sin(t * sp))); s.visible = a > 0.01; return s; }; return s; };
  // 2D effects pinned to 3D points (they stay crisp and bright on any background): P.screen(set, [x,y,z]) -> [px, py] on the 720x1280 frame
  P.screen = (set, p) => { const v = set.localToWorld(new T.Vector3(p[0], p[1], p[2])).project(D.cam); return [(v.x + 1) * 360, (1 - v.y) * 640, v.z < 1]; };
  P.glow2d = (ctx, x, y, r, col = '255,40,20', a = 1) => { if (a <= 0.01) return; ctx.save(); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${0.95 * a})`); g.addColorStop(0.45, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
  P.zap2d = (ctx, x, y, r, t, a = 1, col = '#ffe14a', n = 6) => { if (a <= 0.01) return; const f = Math.floor(t * 14); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (let z = 0; z < n; z++) { const an = z / n * PI * 2 + f * 0.9; let px = x + Math.cos(an) * r * 0.25, py = y + Math.sin(an) * r * 0.25; ctx.lineWidth = 5 - (z % 2) * 2; ctx.beginPath(); ctx.moveTo(px, py);
      for (let s = 1; s <= 5; s++) { const j = Math.sin(f * 12.9898 + z * 78.233 + s * 37.7) * 43758.5453, rnd = j - Math.floor(j); const d = r * (0.25 + s * 0.15); px = x + Math.cos(an + (rnd - 0.5) * 0.9) * d; py = y + Math.sin(an + (rnd - 0.5) * 0.9) * d; ctx.lineTo(px, py); } ctx.stroke(); } ctx.restore(); };
  P.battery2d = (ctx, x, y, u, label) => { u = Math.max(0, Math.min(1, u)); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.roundRect(x - 70, y - 120, 140, 240, 22); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(x - 45, y - 85, 90, 170, 12); ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 18, y - 100, 36, 12);
    const c = u > 0.5 ? '#3ee08a' : u > 0.25 ? '#ffd23f' : '#ff3a2a'; ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 16; const h = 156 * u; ctx.fillRect(x - 38, y + 78 - h, 76, h); ctx.shadowBlur = 0;
    ctx.font = '900 28px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText(label || `${Math.round(u * 100)}%`, x, y + 112); ctx.restore(); };
  P.path2d = (ctx, set, pts, t, col = '#ffd23f', a = 1, n = 9) => { if (a <= 0.01) return; const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], p[2]))); const S = c.getSpacedPoints(60).map((v) => P.screen(set, [v.x, v.y, v.z]));
    ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.lineWidth = 5; ctx.beginPath(); S.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
    ctx.fillStyle = '#ffffff'; for (let i = 0; i < n; i++) { const u = (t * 0.7 + i / n) % 1, q = S[Math.floor(u * (S.length - 1))]; ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, 7); ctx.fill(); } ctx.restore(); };
  P.cloud = (set, n = 120, col = '#7ae8ff', size = 0.16) => { const g = new T.BufferGeometry(), p = new Float32Array(n * 3); g.setAttribute('position', new T.BufferAttribute(p, 3));
    const pts = new T.Points(g, new T.PointsMaterial({ map: DOT, color: col, size, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); set.add(pts);
    pts.put = (i, x, y, z) => p.set([x, y, z], i * 3); pts.flush = () => { g.attributes.position.needsUpdate = true; }; pts.n = n; return pts; };
  // ---- a glowing nerve: a tube along points with pulses travelling down it
  P.nerve = (set, pts, col = '#ffd23f', n = 18, r = 0.05) => { const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], p[2])));
    const tube = new T.Mesh(new T.TubeGeometry(curve, 80, r, 10, false), EM(col, 0.5, { transparent: true, opacity: 0.85 })); set.add(tube);
    const pulses = P.cloud(set, n, col, r * 9); const nv = { tube, pulses, curve };
    nv.update = (t, rate = 1, bright = 1) => { tube.material.emissiveIntensity = 0.3 + bright * 1.2; pulses.material.opacity = Math.min(1, bright); const m = Math.max(0, Math.round(n * Math.min(1, rate)));
      for (let i = 0; i < n; i++) { if (i >= m) { pulses.put(i, 999, 999, 999); continue; } const u = ((t * 0.55 * (0.6 + rate) + i / n) % 1); const v = curve.getPointAt(u); pulses.put(i, v.x, v.y, v.z); } pulses.flush(); };
    nv.visible = (v) => { tube.visible = v; pulses.visible = v; }; return nv; };
  // ---- props
  P.treadmill = () => { const g = new T.Group(); const dark = M('#1a1c22', 0.45, 0.5), steel = M('#9aa0a8', 0.25, 1);
    mesh(g, new T.BoxGeometry(0.9, 0.14, 2.1), dark, 0, 0.09, 0);
    const beltT = k.tex(64, 256, (c, w, h) => { c.fillStyle = '#0d0e11'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { c.fillStyle = '#23262d'; c.fillRect(0, y, w, 3); } }); beltT.wrapS = beltT.wrapT = T.RepeatWrapping; beltT.repeat.set(1, 4);
    const belt = mesh(g, new T.BoxGeometry(0.72, 0.02, 2.0), new T.MeshStandardMaterial({ map: beltT, roughness: 0.9 }), 0, 0.17, 0);
    [-0.42, 0.42].forEach((x) => { mesh(g, new T.CylinderGeometry(0.025, 0.025, 1.25, 10), steel, x, 0.78, -0.95).rotation.x = 0.18; mesh(g, new T.CylinderGeometry(0.02, 0.02, 0.7, 10), steel, x, 1.0, -0.62).rotation.x = PI / 2; });
    const con = mesh(g, new T.BoxGeometry(0.95, 0.32, 0.14), dark, 0, 1.38, -1.05); con.rotation.x = -0.5; const scr = mesh(g, new T.PlaneGeometry(0.5, 0.18), EM('#3ad0ff', 1.6), 0, 1.4, -0.98); scr.rotation.x = -0.5;
    const glowStrip = mesh(g, new T.BoxGeometry(0.92, 0.02, 0.02), EM('#ff6a1a', 2.2), 0, 0.17, 1.05); g.belt = belt;
    g.update = (t, sp = 1) => { beltT.offset.y = -t * 2.2 * sp; }; return g; };
  P.heart = (col = '#b0102a') => { const s = new T.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(-0.08, -0.38, -0.6, -0.1, -0.6, 0.18); s.bezierCurveTo(-0.6, 0.48, -0.25, 0.6, 0, 0.36); s.bezierCurveTo(0.25, 0.6, 0.6, 0.48, 0.6, 0.18); s.bezierCurveTo(0.6, -0.1, 0.08, -0.38, 0, -0.5);
    const geo = new T.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 6, curveSegments: 24 }); geo.center();
    const h = new T.Mesh(geo, new T.MeshStandardMaterial({ color: col, emissive: '#ff0020', emissiveIntensity: 0.2, roughness: 0.35, metalness: 0.2 })); h.castShadow = true;
    h.beat = (t, bpm = 70) => { const ph = (t * bpm / 60) % 1; const b = Math.exp(-ph * 9) + 0.6 * Math.exp(-Math.max(0, ph - 0.22) * 12) * (ph > 0.22 ? 1 : 0); h.scale.setScalar(1 + b * 0.12); h.material.emissiveIntensity = 0.15 + b * 0.5; return b; }; return h; };
  const glass = (c = '#dfeaf2', op = 0.22) => new T.MeshStandardMaterial({ color: c, roughness: 0.05, metalness: 0, transparent: true, opacity: op, side: T.DoubleSide, depthWrite: false });
  P.jar = () => { const g = new T.Group(); mesh(g, new T.CylinderGeometry(0.3, 0.3, 0.8, 32, 1, true), glass('#e8f4e0', 0.25), 0, 0.4, 0);
    mesh(g, new T.CylinderGeometry(0.28, 0.28, 0.62, 32), new T.MeshStandardMaterial({ color: '#c8d84a', emissive: '#6a7a10', emissiveIntensity: 0.4, transparent: true, opacity: 0.55, roughness: 0.1 }), 0, 0.32, 0);
    for (let i = 0; i < 7; i++) { const p = mesh(g, new T.CapsuleGeometry(0.06, 0.38, 6, 12), M('#3f6a1e', 0.55), Math.cos(i * 2.4) * 0.15, 0.33 + (i % 2) * 0.05, Math.sin(i * 2.4) * 0.15); p.rotation.z = (i % 3 - 1) * 0.25; }
    mesh(g, new T.CylinderGeometry(0.31, 0.31, 0.1, 32), M('#c7a12a', 0.3, 0.9), 0, 0.84, 0); return g; };
  P.bottle = () => { const g = new T.Group(); mesh(g, new T.CylinderGeometry(0.16, 0.16, 0.7, 28, 1, true), glass('#bfe4ff', 0.3), 0, 0.35, 0);
    mesh(g, new T.CylinderGeometry(0.15, 0.15, 0.52, 28), new T.MeshStandardMaterial({ color: '#5ab8ff', emissive: '#1a5a9a', emissiveIntensity: 0.5, transparent: true, opacity: 0.5, roughness: 0.05 }), 0, 0.27, 0);
    mesh(g, new T.CylinderGeometry(0.07, 0.16, 0.14, 24), glass('#bfe4ff', 0.3), 0, 0.77, 0); mesh(g, new T.CylinderGeometry(0.075, 0.075, 0.1, 20), M('#1a6aff', 0.4), 0, 0.88, 0); return g; };
  P.shaker = () => { const g = new T.Group(); mesh(g, new T.CylinderGeometry(0.17, 0.2, 0.55, 28, 1, true), glass('#ffffff', 0.3), 0, 0.28, 0);
    mesh(g, new T.CylinderGeometry(0.16, 0.19, 0.4, 28), M('#f4f4f4', 0.9), 0, 0.2, 0);
    const capT = k.tex(64, 64, (c) => { c.fillStyle = '#c0c6ce'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#222'; [[32, 32], [20, 24], [44, 24], [20, 40], [44, 40]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }); });
    mesh(g, new T.SphereGeometry(0.17, 24, 12, 0, PI * 2, 0, PI / 2), new T.MeshStandardMaterial({ map: capT, metalness: 0.9, roughness: 0.25 }), 0, 0.55, 0); return g; };
  P.battery = () => { const g = new T.Group(); mesh(g, new T.BoxGeometry(0.7, 1.2, 0.5), glass('#ffffff', 0.18), 0, 0.6, 0); mesh(g, new T.BoxGeometry(0.28, 0.12, 0.22), M('#9aa0a8', 0.3, 0.9), 0, 1.26, 0);
    const fill = mesh(g, new T.BoxGeometry(0.6, 1.1, 0.42), EM('#3ee08a', 1.2), 0, 0.6, 0); const cg = new T.Color('#3ee08a'), cr = new T.Color('#ff3a2a');
    g.level = (u) => { u = Math.max(0.02, Math.min(1, u)); fill.scale.y = u; fill.position.y = 0.05 + 0.55 * u; fill.material.color.copy(cr).lerp(cg, u); fill.material.emissive.copy(fill.material.color); }; g.level(1); return g; };
  // ---- the bedroom from the sample
  P.bed = () => { const bed = new T.Group(); const bf = new T.Mesh(new T.PlaneGeometry(30, 30), M('#0d1018', 0.8)); bf.rotation.x = -PI / 2; bed.add(bf); const bw = new T.Mesh(new T.PlaneGeometry(30, 10), M('#0b0e16', 0.9)); bw.position.set(0, 5, -3); bed.add(bw);
    const win = new T.Mesh(new T.PlaneGeometry(1.6, 2.2), EM('#9ab8ff', 0.9)); win.position.set(-1.8, 2.4, -2.95); bed.add(win); const moon = new T.SpotLight('#8ab0ff', 9, 14, 0.5, 0.8, 1.4); moon.position.set(-2.5, 4.5, -1.5); bed.add(moon); moon.target.position.set(0.4, 0.5, 0.4); bed.add(moon.target);
    mesh(bed, new T.BoxGeometry(1.5, 0.45, 2.3), M('#1c1f28', 0.7), 0.4, 0.22, 0.2); mesh(bed, new T.BoxGeometry(1.4, 0.18, 2.2), M('#3a4256', 0.9), 0.4, 0.54, 0.2);
    const sl = bed.man = k.add(k.LIB.human(P.lifterLook), [0.4, 0.72, 1.25], 0, bed); sl.rotation.x = -PI / 2; mesh(bed, new T.BoxGeometry(1.42, 0.12, 1.0), M('#1e2c5a', 0.9), 0.4, 0.86, 0.75);
    return k.place(bed); };
  // ---- 2D overlays
  P.hook = (ctx, text, tag, o = {}) => { k.hookText(ctx, text, { y: o.y || 230, size: o.size || 66 }); if (tag) k.card(ctx, tag, { y: o.tagY || 400, bg: o.tagBg || '#c8101e', size: 28 }); k.vignette(ctx, 0.5); };
  P.label = (ctx, text, x, y, col = '#ffffff', size = 40) => { ctx.save(); ctx.font = `900 ${size}px Nunito, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeText(text, x, y); ctx.fillStyle = col; ctx.fillText(text, x, y); ctx.restore(); };
  P.look = { sky: '#050608', capStyle: 'film', table: false, fog: ['#050608', 0.05], light: { sun: [3, 8, 4], key: 0.5, fill: 0.12, rim: 0.9, color: '#ffffff', shadow: 8, exposure: 1.05, grade: false } };
  return P;
};
