// 235-posted-himself Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.
STORY((k) => {
  const { T, PI } = k; let ov = null;
  const J = (o = {}) => k.LIB.human(Object.assign({ body: 'm', top: '#16161a', bottom: '#1c1c22', shoes: '#0a0a0c', hair: '#141010', hairStyle: 'short', skin: '#e3ad82', sleeves: true }, o));
  const chip = (s = 1) => { const g = new T.Group(); const b = new T.Mesh(new T.BoxGeometry(0.5, 0.06, 0.5), k.M('#1a1d22', 0.4, 0.4)); g.add(b); const c = new T.Mesh(new T.BoxGeometry(0.3, 0.07, 0.3), new T.MeshStandardMaterial({ color: '#7aff3a', emissive: '#4adf1a', emissiveIntensity: 1.4 })); c.position.y = 0.02; g.add(c);
    for (let i = 0; i < 6; i++) [-1, 1].forEach((sx) => { const p = new T.Mesh(new T.BoxGeometry(0.04, 0.02, 0.08), k.M('#d8c070', 0.3, 0.9)); p.position.set(-0.2 + i * 0.08, -0.01, sx * 0.27); g.add(p); }); g.scale.setScalar(s); return g; };
  const cash = (n = 6) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.BoxGeometry(0.32, 0.06, 0.16), k.M(i % 2 ? '#3a8a4a' : '#4a9a5a', 0.6)); m.position.set((i % 3) * 0.05, i * 0.065, (i % 2) * 0.03); m.castShadow = true; g.add(m); } return g; };
  const hide = (...a) => a.forEach((o) => { if (o) o.visible = false; }); const show = (...a) => a.forEach((o) => { if (o) o.visible = true; });
  const tag = (ctx, txt, y = 200, bg = '#1a1d22', size = 36) => k.card(ctx, txt, { y, bg, size });
  const green = (ctx, a = 0.1) => k.tint(ctx, '#4adf1a', a);

  const officeP = k.place(k.LIB.place.office()), street = k.place(k.LIB.place.street({ night: false })), park = k.place(k.LIB.place.park()), court = k.place(k.LIB.place.courtroom()), sky = k.place(k.LIB.place.room({ wall: '#dfe8ff', floor: 'tiles', window: false }));
  const desk = (pl, x, z) => { const t2 = new T.Mesh(new T.BoxGeometry(1.8, 0.08, 0.8), k.M('#6a4420', 0.5)); t2.position.set(x, 0.85, z); pl.add(t2); const f = new T.Mesh(new T.BoxGeometry(1.8, 0.8, 0.06), k.M('#5a3a1a', 0.5)); f.position.set(x, 0.42, z + 0.38); pl.add(f); return t2; };
  const paperStack = (pl, x, y, z, n = 8) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const p = new T.Mesh(new T.BoxGeometry(0.42, 0.02, 0.3), k.M('#f4f4f0', 0.8)); p.position.set((i % 2) * 0.02, i * 0.025, 0); p.rotation.y = (i % 3) * 0.05; g.add(p); } g.position.set(x, y, z); pl.add(g); return g; };
  const award = (pl, x, y, z) => { const g = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(0.12, 0.06, 0.25, 20), new T.MeshStandardMaterial({ color: '#ffd23f', metalness: 0.8, roughness: 0.25 })); c.position.y = 0.2; g.add(c); const b = new T.Mesh(new T.BoxGeometry(0.2, 0.08, 0.2), k.M('#2a2a2a', 0.5)); g.add(b); g.position.set(x, y, z); pl.add(g); return g; };
  const cat = (pl, x, z, s = 1) => { const g = new T.Group(); const M2 = k.M('#e8a03a', 0.7); const b = new T.Mesh(new T.SphereGeometry(0.22, 18, 14), M2); b.scale.set(1.3, 0.9, 0.9); b.position.y = 0.2; g.add(b); const h = new T.Mesh(new T.SphereGeometry(0.16, 18, 14), M2); h.position.set(0.28, 0.38, 0); g.add(h);
    [-1, 1].forEach((sz) => { const e = new T.Mesh(new T.ConeGeometry(0.06, 0.12, 8), M2); e.position.set(0.3, 0.55, sz * 0.08); g.add(e); const ey = new T.Mesh(new T.SphereGeometry(0.025, 8, 8), k.M('#1a1a1a', 0.3)); ey.position.set(0.42, 0.42, sz * 0.06); g.add(ey); });
    const tl = new T.Mesh(new T.CylinderGeometry(0.03, 0.02, 0.4, 8), M2); tl.position.set(-0.32, 0.35, 0); tl.rotation.z = 0.6; g.add(tl); g.position.set(x, 0, z); g.scale.setScalar(s); pl.add(g); return g; };
  const rock = (pl, x, z, s, col = '#8a7a6a') => { const m = new T.Mesh(new T.DodecahedronGeometry(1, 0), k.M(col, 0.95)); m.position.set(x, s * 0.6, z); m.scale.set(s * 1.3, s, s); m.castShadow = m.receiveShadow = true; pl.add(m); return m; };
  const sapling = (pl, x, z, s = 1) => { const g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 0.4, 8), k.M('#6a4420', 0.7)); st.position.y = 0.2; g.add(st); const l = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), k.M('#3a9a3a', 0.8)); l.position.y = 0.45; g.add(l); g.position.set(x, 0, z); g.scale.setScalar(s); pl.add(g); return g; };
  const bigTree = (pl, x, z, s = 1) => { const g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.14 * s, 0.2 * s, 1.6 * s, 10), k.M('#6a4420', 0.7)); st.position.y = 0.8 * s; g.add(st); const l = new T.Mesh(new T.SphereGeometry(0.8 * s, 14, 12), k.M('#2f8a3a', 0.85)); l.position.y = 2.0 * s; g.add(l); g.position.set(x, 0, z); pl.add(g); return g; };

  const box = (pl, w, h, d, col, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), k.M(col, 0.6)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pl.add(m); return m; };
  const plane = (pl, x, z, s = 1) => { const p = new T.Group(); const W2 = '#f4f4f4', R2 = '#c8202a';
    [[2.6, 0.5, 0.5, W2, 0, 0.9, 0], [0.5, 0.08, 3.2, W2, 0.1, 1.0, 0], [0.5, 0.06, 1.2, W2, -1.1, 1.0, 0], [0.4, 0.6, 0.06, R2, -1.15, 1.35, 0], [0.12, 0.6, 0.12, '#2a2a2a', 1.35, 0.9, 0], [0.4, 0.2, 0.42, '#7ab8ff', 0.6, 1.15, 0]]
      .forEach(([w, h, d, c, px, py, pz]) => box(p, w, h, d, c, px, py, pz));
    [[0.3, -0.5], [0.3, 0.5], [-0.9, 0]].forEach(([px, pz]) => { const wh = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 0.08, 14), k.M('#1a1a1a', 0.6)); wh.rotation.x = PI / 2; wh.position.set(px, 0.15, pz); p.add(wh); });
    p.position.set(x, 0, z); p.scale.setScalar(s); pl.add(p); return p; };
  const emu = (pl, x, z, s = 1) => { const e = new T.Group(); const Bd = k.M('#2a2018', 0.9), Nk = k.M('#3a4a6a', 0.8), Lg = k.M('#4a3a2a', 0.8);
    const b = new T.Mesh(new T.SphereGeometry(0.35, 14, 12), Bd); b.scale.set(1.3, 0.9, 0.9); b.position.y = 1.0; e.add(b);
    const n = new T.Mesh(new T.CylinderGeometry(0.06, 0.08, 0.7, 8), Nk); n.position.set(0.32, 1.45, 0); n.rotation.z = -0.3; e.add(n);
    const h = new T.Mesh(new T.SphereGeometry(0.11, 12, 10), Nk); h.position.set(0.45, 1.82, 0); e.add(h);
    const bk = new T.Mesh(new T.ConeGeometry(0.04, 0.14, 8), k.M('#2a2a2a', 0.6)); bk.rotation.z = -PI / 2; bk.position.set(0.58, 1.8, 0); e.add(bk);
    e.legs = [-1, 1].map((sz) => { const l = new T.Mesh(new T.CylinderGeometry(0.035, 0.03, 0.75, 6), Lg); l.position.set(0, 0.4, sz * 0.12); e.add(l); return l; });
    e.position.set(x, 0, z); e.scale.setScalar(s); pl.add(e); return e; };
  const run = (e, t, i = 0) => { e.legs.forEach((l, j) => { l.rotation.z = Math.sin(t * 14 + i + j * PI) * 0.6; }); e.position.y = Math.abs(Math.sin(t * 14 + i)) * 0.08; };
  const crate = (pl, x, z, s = 1) => { const c = new T.Group(); box(c, 1.1, 0.9, 0.8, '#b8864a', 0, 0.45, 0); [-0.45, 0, 0.45].forEach((px) => box(c, 0.06, 0.92, 0.82, '#8a5a2a', px, 0.45, 0));
    const lb = new T.Mesh(new T.PlaneGeometry(0.6, 0.2), new T.MeshBasicMaterial({ map: k.tex(256, 80, (cx, w, h) => { cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.fillStyle = '#c8202a'; cx.font = '700 44px sans-serif'; cx.textAlign = 'center'; cx.fillText('FRAGILE', w / 2, 56); }) }));
    lb.position.set(0.2, 0.55, 0.41); c.add(lb); c.position.set(x, 0, z); c.scale.setScalar(s); pl.add(c); return c; };
  const bench = (pl, x, z, col = '#c8202a') => { const b = new T.Group(); box(b, 2.2, 0.1, 0.55, col, 0, 0.45, 0); box(b, 2.2, 0.5, 0.08, col, 0, 0.75, -0.25); [-0.9, 0.9].forEach((px) => box(b, 0.08, 0.45, 0.5, '#555', px, 0.22, 0)); b.position.set(x, 0, z); pl.add(b); return b; };
  const train = (pl, x, z, col = '#2a5aaa') => { const tr = new T.Group(); box(tr, 2.8, 2.2, 8, col, 0, 1.5, 0); box(tr, 2.82, 0.6, 7, '#bfe0ff', 0, 1.9, 0); box(tr, 2.84, 0.15, 8.02, '#f4f4f4', 0, 1.2, 0); tr.position.set(x, 0, z); pl.add(tr); return tr; };
  const flash = (ctx, u) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, u); ctx.fillStyle = '#fffbe8'; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); };

  const air = k.place(k.LIB.place.street({ night: false }));
  const rs = k.add(J({ top: '#3a6a3a', bottom: '#2a2a30', hair: '#c8a060', h: 1.8 }), [1.4, 0, 0.8], -0.6, air);
  const cr = crate(air, 0, 0, 1.2); const pln = plane(air, -3.2, -2.4, 1.6);
  const shots = {
    hook: (t, kk) => { k.only(air); show(cr); hide(rs); cr.rotation.y = Math.sin(t * 3) * 0.05; ov = (ctx) => { k.hookText(ctx, 'HE POSTED HIMSELF\nHOME. IN A *BOX*.'); }; return k.cam([2.2 - kk * 0.6, 1.4, 2.8], [0, 0.6, 0], 42); },
    who: (t, kk) => { k.only(air); show(rs); rs.pose('headlow', t); ov = (ctx) => { k.card(ctx, '1964 · LONDON 🇬🇧', { y: 200, bg: '#2a5aaa', size: 36 }); if (kk > 0.45) k.counter(ctx, 'MONEY', '£0', { y: 300 }); }; return k.close(rs, { d: 3.2, side: 0.3 }); },
    box: (t, kk) => { k.only(air); show(rs); rs.pose(kk < 0.5 ? 'pickup' : 'kneel', t); ov = (ctx) => { k.card(ctx, '💧 WATER  🥫 FOOD  🔦 TORCH', { y: 200, bg: '#1a1d22', size: 30 }); }; return k.cam([2.4, 1.6, 2.6], [0.4, 0.6, 0], 42); },
    trip: (t, kk) => { k.only(air); hide(rs); cr.position.x = kk * -2.2; ov = (ctx) => { k.card(ctx, 'LONDON ✈️ PERTH', { y: 200, bg: '#2a5aaa', size: 38 }); k.counter(ctx, 'HOURS IN A BOX', `${Math.round(kk * 63)}`, { y: 300 }); }; return k.cam([2.4, 2.0, 4.2], [-1.6, 1.0, -1.2], 44); },
    hot: (t, kk) => { k.only(air); hide(rs); cr.position.x = -1.0; ov = (ctx) => { k.card(ctx, 'BOMBAY · HOT RUNWAY 🥵', { y: 200, bg: '#c8202a', size: 34 }); ctx.save(); ctx.fillStyle = 'rgba(255,120,20,0.18)'; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); }; return k.cam([0.6, 0.9, 2.0], [-1.0, 0.6, 0], 40); },
    twist: (t, kk) => { k.only(air); show(rs); cr.position.x = 0; rs.pose('celebrate', t); ov = (ctx) => { k.card(ctx, '📦 CASH ON DELIVERY', { y: 200, bg: '#2a8a2a', size: 34 }); if (kk > 0.5) k.card(ctx, '🎂 HOME FOR HER BIRTHDAY', { y: 290, bg: '#c87ad8', size: 32 }); }; return k.close(rs, { d: 3.0, side: -0.3 }); },
    cta: (t, kk) => { k.only(air); show(rs); rs.pose('idle', t); ov = (ctx) => { k.big(ctx, 'SEND THIS TO', { y: 260, size: 56 }); k.big(ctx, 'SOMEONE WHO', { y: 360, size: 56, col: '#ffd23f' }); k.big(ctx, 'MISSES HOME', { y: 424, size: 56, col: '#ffd23f' }); }; return k.close(rs, { d: 3.6, side: 0.3 }); },
  };
  return { shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } };
}, { assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer', 'animals/dog', 'animals/husky', 'buildings/cottage', 'buildings/village_house', 'buildings/house_v2', 'props/hay'] });
