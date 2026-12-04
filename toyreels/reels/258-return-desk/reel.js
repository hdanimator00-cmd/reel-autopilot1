// 258-return-desk Toy channel true story (owner-approved replacement, 15 Nov 2026). Toy people, toy props.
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

  const mat = (c, r = 0.6, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const glow = (c, i = 1.6) => new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i });
  const mesh = (pl, geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; pl.add(o); return o; };
  const box = (pl, w, h, d, c, x, y, z) => mesh(pl, new T.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c, x, y, z);
  const cyl = (pl, r1, r2, h, c, x, y, z, n = 24) => mesh(pl, new T.CylinderGeometry(r1, r2, h, n), typeof c === 'string' ? mat(c) : c, x, y, z);
  const ball = (pl, r, c, x, y, z) => mesh(pl, new T.SphereGeometry(r, 24, 18), typeof c === 'string' ? mat(c) : c, x, y, z);
  const grp = (pl, x = 0, y = 0, z = 0) => { const o = new T.Group(); o.position.set(x, y, z); pl.add(o); return o; };
  const sign = (pl, txt, w, h, bg, col, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: k.tex(512, Math.round(512 * h / w), (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; let s = H * 0.6; c.font = '900 ' + s + 'px sans-serif'; const tw = c.measureText(txt).width; if (tw > W * 0.92) c.font = '900 ' + (s * W * 0.92 / tw) + 'px sans-serif'; c.fillText(txt, W / 2, H / 2); }) })); m.position.set(x, y, z); pl.add(m); return m; };
  const flash = (ctx, u, col = '#fffbe8') => { if (u <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, u); ctx.fillStyle = col; ctx.fillRect(0, 0, 720, 1280); ctx.restore(); };
  const c1 = (ctx, txt, bg = '#1a1d22', size = 36) => k.card(ctx, txt, { y: 210, bg, size });
  const c2 = (ctx, txt, bg = '#c8202a', size = 34) => k.card(ctx, txt, { y: 305, bg, size });
  const send = (ctx, a, b) => { k.big(ctx, 'SEND THIS TO', { y: 240, size: 56 }); k.big(ctx, a, { y: 325, size: 46, col: '#ffd23f' }); if (b) k.big(ctx, b, { y: 390, size: 46, col: '#ffd23f' }); };
  const clamp = (u) => Math.max(0, Math.min(1, u));

  const [hookLine, payoffLine, stageColor, variation] = ["He tried to return a time machine.", "RETURN DESK", "#d7c5dc", 258];
  const stage = k.place(grp(k.root));
  k.only(stage);
  const hero = grp(stage, .32, .44, -.25);
  box(stage,8,.22,8,stageColor,0,-.13,-.6);
  box(stage,2.2,.42,1.65,'#456c82',.18,.20,0);
  for(let x=-3;x<=3;x++) for(let z=-3;z<=2;z++) cyl(stage,.12,.12,.055,stageColor,x*.65,.018,z*.65,12);
  for(let i=0;i<6;i++) box(stage,.7,.45+i%3*.25,.5,i%2?'#dbc074':'#89a0af',-2.55+i*.98,.29,-2.5);
  const witness = k.add(J({top: variation%2 ? '#ce5638' : '#306f94',bottom:'#2b3549'}),[-.68,0,.52],.22,stage);
  cyl(hero,.72,.72,.2,'#305d85',0,1.03,0).rotation.x=PI/2; cyl(hero,.62,.62,.22,'#fff7db',0,1.03,0).rotation.x=PI/2; for(let i=0;i<12;i++){const a=i*PI/6; box(hero,.045,.11,.04,'#354153',Math.sin(a)*.53,1.03+Math.cos(a)*.53,.13).rotation.z=-a;} box(hero,.055,.49,.04,'#d0443b',0,1.27,.16).rotation.z=-.4; box(hero,.06,.31,.04,'#323a4d',-.13,1.03,.18).rotation.z=1.44;box(hero,1.42,.38,.73,'#59637c',0,.22,0); sign(hero,'RETURNS',1.2,.24,'#2c3759','#fff6de',0,.22,.38);
  for (const part of hero.children) part.userData.restY = part.position.y;
  function shot(i, t, u) {
    hero.rotation.y = .12 + (i===1 ? .95*u : .34*Math.sin(t*.85));
    let fall = variation===248 && i===2 ? .65*Math.min(1,u*4)**2 : 0;
    let rise = variation===249 && i===1 ? .8*u : 0;
    for (const part of hero.children) part.position.y = part.userData.restY - fall + rise;
    hero.position.y = variation===248 ? 1.1 : .44;
    witness.pose(i===1?'talk':'idle',t);
    if(i===0) ov = ctx => k.hookText(ctx,hookLine,{y:225,size:52});
    if(i===2) ov = ctx => k.hookText(ctx,payoffLine,{y:225,size:46});
    const views=[[[.35,1.54,4.65],[0,1.02,0]],[[1.45,1.88,4.6],[.02,1.0,-.12]],[[-.55,1.5,4.35],[.01,1.08,0]]];
    const [p,l]=views[i];
    return k.cam([p[0]+.24*u,p[1],p[2]-.39*u],l,42,{sky:stageColor});
  }
  const shots={hook:(t,u)=>shot(0,t,u),setup:(t,u)=>shot(1,t,u),payoff:(t,u)=>shot(2,t,u)};

  return { shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } };
}, { assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple', 'animals/deer'] });
