// vs-musclyth-voices: Musclyth voice samples for the owner (never posted). Each line is one voice; the card names it.
STORY((k) => { const { T } = k; const B = MB(k); const S = B.sets;
  const hero = B.char({ kind: 'hero' }); S.stage.add(hero); hero.position.set(0, 0, 0.2);
  const org = { l: B.organ('liver'), h: B.organ('heart'), b: B.organ('brain') }; Object.values(org).forEach((o) => { o.position.set(0, 1.0, -0.3); o.scale.setScalar(0.62); o.visible = false; S.stage.add(o); });
  const NAME = { n1: 'A · DOMINIC (NOW)', n2: 'B · LAUREN', n3: 'C · GUY', n4: 'D · TRAVELLER', n5: 'E · DEATH', n6: 'F · VILLAIN', l1: 'LIVER 1 · DAD', l2: 'LIVER 2 · GRANDPA', l3: 'LIVER 3 · UNCLE', h1: 'HEART 1 · GENIE', h2: 'HEART 2 · HERO', h3: 'HEART 3 · ALIEN', b1: 'BRAIN 1 · ROBOT', b2: 'BRAIN 2 · GHOST', b3: 'BRAIN 3 · WAITER' };
  let ov = null; const shots = {};
  Object.keys(NAME).forEach((n) => { shots[n] = (t, kk) => { k.only(S.stage); const o = n[0]; hero.visible = o === 'n'; Object.entries(org).forEach(([key, m]) => { m.visible = key === o; m.rotation.y = Math.sin(t) * 0.4; m.scale.setScalar(0.62 * (1 + Math.abs(Math.sin(t * 9)) * 0.04)); });
    if (o === 'n') hero.pose('talk', t);
    ov = (ctx) => { B.post(ctx, 0.28, t); k.card(ctx, o === 'n' ? 'NARRATOR' : 'TALKING ORGAN', { y: 180, bg: '#0c0a1c', size: 34 }); k.card(ctx, NAME[n], { y: 270, bg: '#c8101e', size: 40 }); };
    return Object.assign(k.cam(o === 'n' ? [0.3, 1.0, 2.6] : [0, 1.2, 2.9], o === 'n' ? [0, 0.75, 0] : [0, 0.95, -0.3], 42, { blur: 4, focus: [0.2, 0.86] }), { tight: true, sky: B.sky.stage }); }; });
  return Object.assign({ shots, over: (ctx) => { if (ov) ov(ctx); ov = null; } }, B.look); }, { assets: [] });
