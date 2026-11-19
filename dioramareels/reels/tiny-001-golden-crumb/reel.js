// tiny-001 Thought Bubble "Tiny Civilisation" sample: a tiny village under the fridge finds a giant crumb; the robot vacuum (the Beast) comes.
// The world is giant around normal-size k.toon people: fridge, crumb, floor tiles and vacuum are built ~20x.
STORY((k) => { const { T, PI } = k; const L = (c) => new T.Color(c).convertSRGBToLinear(); const M = (c, r = 0.6, m = 0) => new T.MeshStandardMaterial({ color: L(c), roughness: r, metalness: m }); const G = (c, i = 1.5) => new T.MeshStandardMaterial({ color: L(c), emissive: L(c), emissiveIntensity: i });
  const B = (w, h, d, m, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
  const Cy = (rt, rb, h, m, x, y, z, s = 28) => { const o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, s), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
  const W = new T.Group(); k.place(W); let dimmed = false; const night = () => { if (dimmed) return; dimmed = true; (k.S || W.parent).traverse((o) => { if (o.isLight && !W.getObjectById(o.id)) { o.intensity *= o.isHemisphereLight || o.isAmbientLight ? 0.25 : 0.3; if (o.color) o.color.lerp(new T.Color('#8aa0d8'), 0.5); } }); }; // night-time kitchen: dim the harness lights, keep our warm ones
  // floor: big cream tiles with grout
  const fl = new T.Mesh(new T.PlaneGeometry(200, 200), M('#b8643a', 0.45)); fl.rotation.x = -PI / 2; fl.receiveShadow = true; W.add(fl);
  for (let i = -8; i <= 8; i++) { W.add(B(0.25, 0.02, 200, M('#5a2a18'), i * 9, 0.01, 0)); W.add(B(200, 0.02, 0.25, M('#5a2a18'), 0, 0.01, i * 9 - 3)); }
  // the fridge: white wall, its bottom 5 m above the floor, giant feet, a dark gap where the village lives
  const fr = B(60, 60, 40, M('#3ab0a0', 0.3), 0, 35, -24); W.add(fr); const fu = B(60, 0.6, 40, M('#1e5a52', 0.8), 0, 4.9, -24); W.add(fu);
  [[-26, -6], [26, -6], [-26, -40], [26, -40]].forEach(([x, z]) => W.add(Cy(1.6, 2.0, 5, M('#3a3e46', 0.5, 0.4), x, 2.5, z)));
  const grill = B(56, 1.2, 0.4, M('#1a1d22', 0.6), 0, 4.0, -4.2); W.add(grill); for (let i = 0; i < 40; i++) W.add(B(0.5, 1.0, 0.5, M('#0e1014'), -27 + i * 1.4, 4.0, -4.0));
  // the village under the fridge: bottle-cap houses, a coin plaza, a matchbox hall, a thread-spool tower, fairy lights
  const V = new T.Group(); W.add(V); const capCols = ['#d8302a', '#2a6ae0', '#2ab870', '#ffb020', '#8a4ad8'];
  [[-5, -8], [-2, -10], [2, -9.5], [5, -8.5], [-7.5, -11], [7.5, -11.5], [0, -13]].forEach(([x, z], i) => { const h = new T.Group(); h.position.set(x, 0, z); V.add(h);
    const c = Cy(1.1, 1.15, 0.9, M(capCols[i % 5], 0.35, 0.5), 0, 0.45, 0, 32); h.add(c); for (let j = 0; j < 20; j++) { const r = B(0.08, 0.9, 0.12, c.material, Math.cos(j / 20 * PI * 2) * 1.15, 0.45, Math.sin(j / 20 * PI * 2) * 1.15); r.rotation.y = -j / 20 * PI * 2; h.add(r); }
    h.add(B(0.45, 0.65, 0.08, M('#3a2416'), 0, 0.33, 1.12)); const win = new T.Mesh(new T.CircleGeometry(0.16, 14), G('#ffd27a', 1.8)); win.position.set(0.55, 0.55, 0.98); win.rotation.y = 0.5; h.add(win); });
  const coin = Cy(2.0, 2.0, 0.14, M('#d8a838', 0.25, 0.8), 0, 0.07, -5.2, 40); V.add(coin);
  const mb = B(2.6, 1.6, 1.6, M('#c8402a', 0.7), -9.5, 0.8, -7); V.add(mb); V.add(B(2.62, 0.5, 1.62, M('#e8d8b0', 0.7), -9.5, 1.0, -7));
  const sp = Cy(0.9, 0.9, 3.2, M('#2a8ae8', 0.6), 9.5, 1.6, -7.5); V.add(sp); V.add(Cy(1.2, 1.2, 0.25, M('#b0884a'), 9.5, 0.12, -7.5)); V.add(Cy(1.2, 1.2, 0.25, M('#b0884a'), 9.5, 3.1, -7.5));
  const bulbs = []; for (let i = 0; i <= 24; i++) { const u = i / 24, x = -10 + u * 20, y = 3.6 - Math.sin(u * PI) * 1.1; const b = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), G(['#ffd27a', '#ff8a6a', '#8ae8ff'][i % 3], 2)); b.position.set(x, y, -6.2); V.add(b); bulbs.push(b); }
  const vl = new T.PointLight('#ffc070', 4.5, 26); vl.position.set(0, 3, -6); V.add(vl);
  // the Golden Biscuit: a 2.6 m crumb on the open floor
  const crumb = new T.Mesh(new T.DodecahedronGeometry(1.3, 1), new T.MeshStandardMaterial({ color: L('#e8a030'), roughness: 0.8, flatShading: true, emissive: L('#7a3a00'), emissiveIntensity: 0.25 })); crumb.scale.set(1.25, 0.8, 1.05); crumb.position.set(0.6, 1.0, 2.2); crumb.castShadow = true; W.add(crumb);
  for (let i = 0; i < 26; i++) { const s = new T.Mesh(new T.SphereGeometry(0.09, 6, 4), M('#a86a20', 0.9)); const a = i * 2.4, e = (i % 7) / 7 * 1.2 - 0.3; s.position.set(Math.cos(a) * 1.45 * Math.cos(e), Math.sin(e) * 0.95, Math.sin(a) * 1.25 * Math.cos(e)); crumb.add(s); }
  const glow = new T.PointLight('#ffd060', 0, 12); glow.position.set(0.6, 3, 3); W.add(glow);
  // the Beast: a giant robot vacuum (14 m wide) with a red eye
  const vac = new T.Group(); W.add(vac); vac.add(Cy(7, 7.2, 1.6, M('#2a2f6a', 0.35, 0.3), 0, 0.95, 0, 48)); vac.add(Cy(6.6, 6.8, 0.25, M('#4a56c8', 0.25, 0.5), 0, 1.85, 0, 48));
  vac.add(Cy(7.25, 7.25, 0.55, M('#111317', 0.6), 0, 0.5, 0, 48)); const eye = new T.Mesh(new T.SphereGeometry(0.35, 14, 10), G('#ff2a2a', 3)); eye.position.set(-5.6, 1.4, 3.6); vac.add(eye);
  const brush = new T.Group(); brush.position.set(-5.2, 0.15, 4.2); vac.add(brush); for (let i = 0; i < 3; i++) { const b = B(2.4, 0.06, 0.12, M('#ffd23f'), 0, 0, 0); b.rotation.y = i * PI / 3; brush.add(b); }
  const ev = new T.PointLight('#ff3030', 0, 16); ev.position.set(-5.6, 2, 4); vac.add(ev);
  const dust = []; for (let i = 0; i < 40; i++) { const p = new T.Mesh(new T.SphereGeometry(0.05 + (i % 3) * 0.03, 6, 4), M('#bdb2a0', 1)); W.add(p); dust.push(p); }
  // tiny people (normal-size cartoon cast)
  const looks = [{ skin: '#f2c49b', hair: 'short', hairCol: '#3a2416', top: '#d8302a', bottom: '#2a3048' }, { skin: '#c88a5a', hair: 'long', hairCol: '#1a1010', top: '#ffd23f', bottom: '#3a4a6a' },
    { skin: '#8a5a3a', hair: 'curly', hairCol: '#140c08', top: '#2ab870', bottom: '#2a2a3a' }, { skin: '#f4caa4', hair: 'pony', hairCol: '#e8a030', top: '#ff5a8a', bottom: '#3a4a8a' },
    { skin: '#d8a070', hair: 'spiky', hairCol: '#5a3018', top: '#2a8ae8', bottom: '#3a3a4a' }, { skin: '#b07850', hair: 'bun', hairCol: '#140c08', top: '#8a4ad8', dress: '#8a4ad8' },
    { skin: '#f2c49b', hair: 'short', hairCol: '#6a3018', top: '#ff8a2a', bottom: '#2a2a3a', age: 'kid' }, { skin: '#e8b890', hair: 'bob', hairCol: '#2a1a10', top: '#3ac8b8', bottom: '#4a3a6a' }];
  const crowd = looks.map((o, i) => { const p = k.toon(Object.assign({ seed: i }, o)); W.add(p); return p; });
  const elder = k.toon({ skin: '#f2c49b', hair: 'short', hairCol: '#eeeeee', beard: '#eeeeee', glasses: true, top: '#c87a4a', bottom: '#5a4a3a', age: 'old', extra: ['cane'], seed: 9 }); W.add(elder);
  const ring = (i, n, r, cx, cz) => [cx + Math.cos(PI * 1.12 + i / (n - 1) * PI * 0.76) * r, cz + Math.sin(PI * 1.12 + i / (n - 1) * PI * 0.76) * r * 0.8]; // behind the crumb, facing the camera
  const place = (t, mode, kk = 0) => { crowd.forEach((p, i) => { let x, z, ry = 0, pose = '', mood = '';
      if (mode === 'village') { x = -6 + (i % 4) * 3.6 + Math.sin(i * 7) * 0.6; z = -3.2 - Math.floor(i / 4) * 1.6; ry = 0.3 * Math.sin(i); pose = i % 3 ? '' : 'walk'; }
      else if (mode === 'gather') { const u = Math.min(1, kk * 1.6); const [ex, ez] = ring(i, crowd.length, 3.2, 0.6, 2.2); const sx = -6 + (i % 4) * 3.6, sz = -3.2 - Math.floor(i / 4) * 1.6; x = sx + (ex - sx) * u; z = sz + (ez - sz) * u; ry = u < 1 ? Math.atan2(0.6 - x, 2.2 - z) : 0.2 * Math.sin(i); pose = u < 1 ? 'walk' : 'cheer'; mood = 'excited'; }
      else if (mode === 'look') { const [ex, ez] = ring(i, crowd.length, 3.2, 0.6, 2.2); x = ex; z = ez; ry = 1.3; mood = 'scared'; }
      else { const [ex, ez] = ring(i, crowd.length, 3.2, 0.6, 2.2); const u = Math.min(1, kk * 1.3); x = ex + (ex * 0.2 - ex) * u; z = ez + (-6 - ez) * u - i * 0.15 * u; ry = PI; pose = 'run'; mood = 'scared'; }
      p.position.set(x, 0, z); p.rotation.y = ry; p.tick(t + i * 0.37, false, mood, pose); });
    elder.position.set(-1.6, 0, 3.6); elder.rotation.y = 0.5; };
  const vacAt = (x, z, t) => { vac.position.set(x, 0, z); brush.rotation.y = t * 9; eye.material.emissiveIntensity = 2 + Math.sin(t * 6) * 1; };
  const dustTo = (t, on) => dust.forEach((p, i) => { p.visible = on; if (!on) return; const u = ((t * 0.6 + i * 0.137) % 1); const sx = -14 + (i * 7.3) % 28, sz = -2 + (i * 3.1) % 8; p.position.set(sx + (vac.position.x - 5 - sx) * u, 0.2 + Math.sin(u * PI) * 1.5, sz + (vac.position.z + 3 - sz) * u); });
  let ov = null; const shake = (t, a) => [Math.sin(t * 37) * a, Math.sin(t * 29) * a * 0.6];
  return { lens: 24, sky: '#1a1440', wall: '#1a1440', capStyle: 'film', minDist: 1.6,
    shots: {
      hook: (t, kk) => { night(); place(t, 'village'); elder.visible = false; crumb.visible = false; vacAt(60, -10, t); dustTo(t, false); glow.intensity = 0; ov = (ctx) => k.hookText(ctx, "THERE'S A CIVILISATION\nUNDER YOUR *FRIDGE*.", { size: 56 });
        return k.cam([1.5 - kk * 1.5, 1.4, 6.5 - kk * 3.5], [0, 1.6, -6], 42, { dark: true }); },
      crumb: (t, kk) => { place(t, 'gather', kk); elder.visible = false; crumb.visible = true; vacAt(60, -10, t); dustTo(t, false); glow.intensity = 1.5 + kk * 2; ov = (ctx) => { if (kk > 0.35) k.card(ctx, '🍪 DISCOVERY OF THE CENTURY', { y: 1060, bg: '#d8902a', size: 36 }); };
        return k.cam([2.0 - kk * 1.5, 2.6, 8.5 - kk * 1.2], [0.4, 0.9, 0.6], 42, { dark: true }); },
      elder: (t, kk) => { place(t, 'gather', 1); elder.visible = true; elder.tick(t, true, 'proud', kk > 0.5 ? 'cheer' : ''); vacAt(60, -10, t); dustTo(t, false); glow.intensity = 3.5;
        ov = (ctx) => { if (kk > 0.45) k.card(ctx, '✨ THE GOLDEN BISCUIT ✨', { y: 300, bg: '#b8801a', size: 44 }); };
        return k.cam([-0.6, 1.3, 6.4 - kk * 0.6], [-1.4, 1.3, 3.6], 34, { dark: true }); },
      shake: (t, kk) => { place(t, 'look'); elder.visible = true; elder.tick(t, false, 'scared', ''); vacAt(34 - kk * 8, 3, t); dustTo(t, true); glow.intensity = 2; const [sx, sy] = shake(t, 0.06 + kk * 0.1); ov = (ctx) => k.vignette(ctx, 0.3 + kk * 0.3);
        return k.cam([-7.5 + sx, 1.3 + sy, 3.8], [6, 1.4, 0.4], 46, { dark: true }); },
      beast: (t, kk) => { place(t, 'run', kk); elder.visible = false; vacAt(19 - kk * 6, 3.5, t); dustTo(t, true); ev.intensity = 4; const [sx, sy] = shake(t, 0.12); ov = (ctx) => { k.vignette(ctx, 0.6); if (kk > 0.15 && kk < 0.55) k.boom(ctx, (kk - 0.15) / 0.4, 360, 880, 'THE BEAST'); };
        return k.cam([1.5 + sx, 0.35 + sy, 7.5], [12, 3.2, 3], 62, { dark: true }); },
      outro: (t, kk) => { place(t, 'run', 1); elder.visible = false; vacAt(14 - kk * 12, 5, t); dustTo(t, true); crumb.visible = kk < 0.45; if (kk < 0.45) crumb.position.x = 0.6 + kk * 6; ev.intensity = 3;
        ov = (ctx) => { k.vignette(ctx, 0.5); k.card(ctx, 'SEND THIS TO A CRUMB DROPPER 👇', { y: 1185, bg: '#d8504a', size: 30 }); };
        return k.cam([0, 1.2, -5.5], [2, 1.4, 6], 50, { dark: true }); } },
    over: (ctx) => { if (ov) ov(ctx); ov = null; },
    score: (kit, st) => { kit.play('sparkle', st('crumb') + 0.4, { gain: 0.3, minor: true }); kit.play('ding', st('elder') + 1.2, { gain: 0.4, minor: true }); kit.play('success', st('elder') + 1.4, { gain: 0.3, minor: true });
      kit.play('riser', st('shake') - 0.6, { dur: 1.2, gain: 0.25, minor: true }); for (let i = 0; i < 6; i++) kit.play('thud', st('shake') + 0.2 + i * 0.45, { gain: 0.35, minor: true });
      kit.play('impact', st('beast') + 0.3, { gain: 0.6, minor: true }); kit.play('buzz', st('beast') + 0.2, { dur: 2.5, gain: 0.15, minor: true }); kit.play('whoosh', st('outro'), { dur: 0.4, gain: 0.25, minor: true }); } };
}, { assets: ['humans/ual1'] });
