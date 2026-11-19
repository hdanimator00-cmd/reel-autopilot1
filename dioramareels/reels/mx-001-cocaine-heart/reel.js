// mx-001 Musclyth (mbright.js), Your Body on Drugs: cocaine and the heart. Video one of the restart.
// v2 (owner, 15 Nov): narrator only, much more movement: 2-3 cuts per line, moving cameras, animated characters, effects.
// Never shows drug use; only the body's reaction. Loop: the last shot glides back to the first frame.
STORY((k) => { const { T, PI } = k; const B = MB(k); const P = B.P; const S = B.sets;
  const hero = B.char({ kind: 'hero' }); const crowd = ['woman', 'coach', 'skinny', 'kid', 'big'].map((kd, i) => { const c = B.char({ kind: kd }); c.position.set(-1.9 + i * 0.95, 0, -1.5 - (i % 2) * 0.5); c.rotation.y = (i - 2) * -0.15; S.party.add(c); return c; });
  S.party.add(hero);
  const heart = B.heartChar(); const oldHeart = B.heartChar({ glasses: true, grey: true, cane: true }); [heart, oldHeart].forEach((h) => S.stage.add(h));
  const tm = P.treadmill(); tm.scale.setScalar(0.38); tm.rotation.y = PI; S.stage.add(tm);
  const art = B.artery(); art.position.set(0, 1.25, -0.3); S.stage.add(art);
  const rings = [0.08, 0.12, 0.17].map((th, i) => { const r = B.wallRing(th, i ? '#d8203a' : '#ff5a6a'); r.position.set(0, 1.3, -0.3); r.scale.setScalar(0.95); S.stage.add(r); return r; });
  const gauge = B.graph('gauge', { val: 0.3 }); gauge.position.set(0, 1.35, -0.3); S.stage.add(gauge);
  const big = B.char({ kind: 'big' }); S.stage.add(big);
  // the will (paper) and the waiting room (chairs + ticket sign)
  const paperT = k.tex(256, 320, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1414'; c.font = '900 46px Georgia, serif'; c.textAlign = 'center'; c.fillText('MY WILL', w / 2, 66); c.fillStyle = '#8a8070'; for (let i = 0; i < 8; i++) c.fillRect(30, 100 + i * 24, w - 60 - (i % 3) * 30, 7); c.fillStyle = '#c8101e'; c.font = 'italic 32px Georgia, serif'; c.fillText('- Heart', w / 2 + 40, 300); });
  const will = B.mesh(S.stage, new T.PlaneGeometry(0.32, 0.4), new T.MeshBasicMaterial({ map: paperT, side: T.DoubleSide }), 0.45, 0.85, 0.3);
  const wait = new T.Group(); S.stage.add(wait); for (let i = 0; i < 4; i++) { const ch = new T.Group(); ch.position.set(-1.2 + i * 0.8, 0, -0.6); wait.add(ch); B.mesh(ch, new T.BoxGeometry(0.42, 0.06, 0.42), B.G('#3a3d58', 0.3), 0, 0.42, 0); B.mesh(ch, new T.BoxGeometry(0.42, 0.45, 0.05), B.G('#3a3d58', 0.3), 0, 0.66, -0.2); B.mesh(ch, new T.BoxGeometry(0.05, 0.42, 0.05), B.G('#9aa0a8', 0.2), 0, 0.21, 0); }
  const signT = k.tex(512, 200, (c, w, h) => { c.fillStyle = '#0c0a1c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff3a3a'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = '#ff5a5a'; c.font = '900 44px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('NOW SERVING', w / 2, 70); c.font = '900 92px "Courier New", monospace'; c.fillText('Nº 24', w / 2, 165); });
  B.mesh(wait, new T.PlaneGeometry(1.3, 0.5), new T.MeshBasicMaterial({ map: signT, toneMapped: false }), 0, 1.9, -1.0);
  const waiters = ['skinny', 'coach'].map((kd, i) => { const c = B.char({ kind: kd }); c.position.set(i ? 1.2 : -1.2, 0.12, -0.55); wait.add(c); return c; });
  const sweat = B.fx(S.stage, 'sweat', 18), sparks = B.fx(S.stage, 'sparks', 30), smoke = B.fx(S.stage, 'smoke', 14), party = B.fx(S.party, 'confetti', 40), alarmSparks = B.fx(S.stage, 'sparks', 40);
  const only = (...vis) => { [heart, oldHeart, tm, art, gauge, big, will, wait, ...rings].forEach((o) => { o.visible = vis.includes(o); }); };
  const partyBeat = (t) => { S.party.update(t); crowd.forEach((c, i) => c.pose(i % 3 === 0 ? 'dance' : i % 3 === 1 ? 'jump' : 'celebrate', t + i * 0.6)); };
  const chest = () => P.screen(S.party, hero.point('chest', S.party));
  const HOOK0 = B.dolly([0.2, 1.1, 3.6], [0.2, 1.1, 3.6], [0, 0.9, 0], [0, 0.9, 0], 0); // first frame of the reel = last frame of the loop
  let ov = null; const post = (ctx, t) => B.post(ctx, 0.3, t);
  const shots = {
    // 1. hook: dancing at the party -> camera rushes into his chest -> x-ray heart revving
    hook: (t, kk) => { k.only(S.party); partyBeat(t); hero.visible = true; const ph = B.phase(kk, [0.45]); hero.position.set(0, 0, 0.1); hero.rotation.y = 0;
      if (ph.i === 0) { hero.pose('dance', t); hero.xray(0); ov = (ctx) => { post(ctx, t); k.hookText(ctx, "COCAINE FLOORS YOUR\nHEART'S *ACCELERATOR*.", { y: 220, size: 58 }); }; return B.view('party', B.dolly(HOOK0[0], [0.1, 1.05, 2.2], [0, 0.9, 0], [0, 0.95, 0], ph.u), 44, { roll: 0.04 * ph.u }); }
      hero.pose('shiver', t, null, 'shock'); hero.xray(0.6 * ph.u); ov = (ctx) => { post(ctx, t); const [x, y] = chest(); P.glow2d(ctx, x, y, 90 + 40 * Math.abs(Math.sin(t * 12)), '255,40,60', 1); P.zap2d(ctx, x, y, 120, t, 1, '#ff6a8a'); k.hookText(ctx, "COCAINE FLOORS YOUR\nHEART'S *ACCELERATOR*.", { y: 220, size: 58 }); B.flash(ctx, ph.u * 6); };
      return B.view('party', B.shake(B.push([0.5, 1.05, 2.0], [0, 1.0, 0], 0.3, ph.u), t, 0.012), 40, { roll: -0.05 }); },
    // 2. the promise: whip around the crowd, card bounces
    last: (t, kk) => { k.only(S.party); partyBeat(t); hero.visible = true; hero.pose('dance', t + 0.3); hero.xray(0); ov = (ctx) => { post(ctx, t); B.bounceCard(ctx, 'THE LAST PART? 👀', t, { y: 230, bg: '#c8101e', size: 44 }); if (kk > 0.35) k.card(ctx, 'NOBODY TELLS YOU', { y: 320, bg: '#0c0a1c', size: 36, at: 0, t: (kk - 0.35) * 8 }); };
      return B.view('party', B.whip(B.orbit([0, 0.9, -0.6], 3.2, -0.9, 0.5, 1.5, kk), kk), 46, { blur: 4, roll: -0.03 }); },
    // 3. heart rate + blood pressure climb -> heart close-up -> the heart writes its will
    party: (t, kk) => { B.paint('stage', 'violet'); const ph = B.phase(kk, [0.4, 0.7]);
      if (ph.i === 0) { k.only(S.party); partyBeat(t); hero.pose('dance', t * 1.6); party.at(0, 1.6, 0).update(t, ph.u); ov = (ctx) => { post(ctx, t); const bpm = Math.round(70 + ph.u * 60); k.counter(ctx, 'HEART RATE', `${bpm} BPM`, { y: 170 }); const [x, y] = chest(); P.glow2d(ctx, x, y, 70 + ph.u * 40, '255,40,60', ph.u); }; return B.view('party', B.orbit([0, 0.9, 0.1], 2.2, 0.6, 0.1, 1.0, ph.u), 42, { roll: 0.04 }); }
      if (ph.i === 1) { k.only(S.stage); only(heart); heart.position.set(0, 0.0, 0.1); heart.pose('panic', t); sweat.at(0, 0.9, 0.2).update(t, (t * 1.5) % 1); ov = (ctx) => { post(ctx, t); k.counter(ctx, 'HEART RATE', `${Math.round(130 + ph.u * 30)} BPM`, { y: 170 }); B.slam(ctx, 'BLOOD PRESSURE ↑↑', ph.u, { y: 330, size: 54 }); }; return B.view('stage', B.shake(B.push([0.2, 0.9, 2.4], [0, 0.75, 0], 0.35, ph.u), t, 0.01), 42); }
      k.only(S.stage); only(heart, will); heart.pose('idle', t, 'pain'); will.position.set(0.42, 0.75 + Math.sin(t * 3) * 0.03, 0.35); will.rotation.set(-0.2, -0.3, Math.sin(t * 2) * 0.1); B.popIn(will, ph.u * 3, 1); ov = (ctx) => { post(ctx, t); k.card(ctx, 'HIS HEART: WRITING A WILL 📝', { y: 200, bg: '#0c0a1c', size: 32 }); };
      return B.view('stage', B.dolly([1.0, 1.0, 1.6], [0.6, 0.9, 1.3], [0.2, 0.75, 0.1], [0.3, 0.8, 0.2], ph.u), 40, { roll: 0.05 }); },
    // 4. "Why are we sprinting? He's on a beanbag!" heart sprints and trips; cut to him chilling on the beanbag; back to the heart
    sofa: (t, kk) => { B.paint('stage', 'teal'); const ph = B.phase(kk, [0.38, 0.62]);
      if (ph.i === 0) { k.only(S.stage); only(heart, tm); heart.position.set(0, 0.11, 0); tm.update(t, 3); heart.pose('run', t, 'talk'); sweat.at(0, 0.95, 0).update(t, (t * 2) % 1); ov = (ctx) => post(ctx, t); return B.view('stage', B.orbit([0, 0.6, 0], 2.0, 0.9, 0.2, 0.9, ph.u), 40, { roll: 0.05 }); }
      if (ph.i === 1) { k.only(S.party); partyBeat(t); hero.position.set(0, 0.14, 0.05); hero.rotation.y = 0.2; hero.pose('sit', t, null, 'smug'); ov = (ctx) => { post(ctx, t); B.slam(ctx, 'HE IS ON A BEANBAG 🛋️', ph.u, { y: 260, size: 46, col: '#ffffff' }); }; return B.view('party', B.whip(B.push([1.4, 0.8, 1.8], [0, 0.6, 0], 0.3, ph.u), ph.u, -1), 42); }
      k.only(S.stage); only(heart, tm); tm.update(t, 3); heart.position.set(0, 0.11, 0); heart.pose('panic', t, 'pain'); heart.rotation.z = Math.sin(t * 20) * 0.1 * (1 - ph.u); ov = (ctx) => { post(ctx, t); B.floatEmoji(ctx, '💦', 360, 520, t, 4); };
      return B.view('stage', B.shake(B.push([0.3, 0.85, 1.8], [0, 0.65, 0], 0.4, ph.u), t, 0.015), 40, { roll: -0.06 }); },
    // 5. the fuel line: travel along the artery while it pinches, blood slows; slam WORK up / BLOOD down
    squeeze: (t, kk) => { B.paint('stage', 'magenta'); k.only(S.stage); only(art); const pin = B.ease.io(Math.min(1, kk * 1.4)); art.update(t, pin); const ph = B.phase(kk, [0.55]);
      ov = (ctx) => { post(ctx, t); k.card(ctx, "THE HEART'S OWN FUEL LINE", { y: 200, bg: '#c8101e', size: 32 }); if (ph.i === 1) { B.slam(ctx, 'WORK ↑', ph.u, { y: 330, size: 70, col: '#ffd23f' }); B.slam(ctx, 'BLOOD ↓', Math.max(0, ph.u - 0.25), { y: 430, size: 70, col: '#ff3a3a' }); } };
      const pl = ph.i === 0 ? B.dolly([-1.4, 1.45, 1.6], [-0.2, 1.35, 1.3], [-1.0, 1.25, -0.3], [0, 1.25, -0.3], ph.u) : B.shake(B.push([0.1, 1.35, 1.3], [0, 1.25, -0.3], 0.35, ph.u), t, 0.008); return B.view('stage', pl, 44, { blur: 3, roll: 0.03 }); },
    // 6. "marathon through a drinking straw... tell my mom I loved her": squeezes, sweats, dramatic slow push, tears
    straw: (t, kk) => { B.paint('stage', 'violet'); k.only(S.stage); only(heart, art); art.update(t, 1); const ph = B.phase(kk, [0.5]); heart.position.set(0, 0, -0.1);
      if (ph.i === 0) { heart.pose('run', t * 1.3, 'pain'); sweat.at(0, 0.9, 0).update(t, (t * 2.2) % 1); ov = (ctx) => { post(ctx, t); k.card(ctx, 'MARATHON THROUGH A STRAW', { y: 200, bg: '#c8101e', size: 32 }); }; return B.view('stage', B.orbit([0, 0.9, -0.2], 2.8, -0.5, 0.3, 1.1, ph.u), 44, { roll: -0.05 }); }
      heart.pose('idle', t, 'pain'); heart.rotation.z = 0.1; ov = (ctx) => { post(ctx, t); k.card(ctx, 'TELL MY MOM I LOVED HER 💔', { y: 200, bg: '#0c0a1c', size: 32 }); B.floatEmoji(ctx, '💧', 330, 640, t, 3, { size: 40 }); };
      return B.view('stage', B.push([0.2, 0.75, 1.9], [0, 0.65, 0], 0.45, B.ease.io(ph.u)), 38, { blur: 8, focus: [0.3, 0.75] }); },
    // 7. risk: gauge whips into the red -> x24 slam with alarm + sparks -> the waiting room
    risk: (t, kk) => { B.paint('stage', 'alarm'); const ph = B.phase(kk, [0.3, 0.62]);
      if (ph.i === 0) { k.only(S.stage); only(gauge); gauge.set(0.3 + B.ease.back(ph.u) * 0.68); ov = (ctx) => { post(ctx, t); k.card(ctx, 'FIRST HOUR', { y: 200, bg: '#0c0a1c', size: 38 }); }; return B.view('stage', B.shake(B.dolly([0, 1.6, 3.2], [0, 1.4, 2.4], [0, 1.2, -0.3], [0, 1.25, -0.3], ph.u), t, 0.006 * ph.u), 44, { blur: 3 }); }
      if (ph.i === 1) { k.only(S.stage); only(gauge); gauge.set(0.98 + Math.sin(t * 30) * 0.02); alarmSparks.at(0.4, 1.35, -0.2).update(t, ph.u); ov = (ctx) => { post(ctx, t); if (Math.sin(t * 14) > 0) k.tint(ctx, '#ff0020', 0.16); k.big(ctx, 'HEART ATTACK RISK', { y: 250, size: 46 }); B.slam(ctx, '×24', ph.u, { y: 420, size: 140 }); }; return B.view('stage', B.shake([[0, 1.4, 2.4], [0, 1.25, -0.3]], t, 0.03 * (1 - ph.u * 0.5)), 44, { blur: 3, roll: Math.sin(t * 6) * 0.03 }); }
      k.only(S.stage); only(wait); hero.visible = false; waiters.forEach((w, i) => w.pose(i ? 'tired' : 'sit', t + i, null, i ? 'tired' : 'shock')); waiters[1].pose('sit', t, null, 'tired'); if (heart.parent !== wait) wait.add(heart); heart.visible = true; heart.position.set(0.4, 0.45, -0.55); heart.scale.setScalar(0.55); heart.pose('idle', t, 'pain');
      ov = (ctx) => { post(ctx, t); k.card(ctx, "THAT'S NOT A PARTY.", { y: 200, bg: '#0c0a1c', size: 34 }); if (ph.u > 0.35) k.card(ctx, "THAT'S A WAITING ROOM 🪦", { y: 290, bg: '#c8101e', size: 34, at: 0, t: (ph.u - 0.35) * 6 }); };
      return B.view('stage', B.dolly([-1.6, 1.1, 2.6], [1.2, 1.1, 2.8], [-0.4, 1.0, -0.6], [0.4, 1.0, -0.6], ph.u), 46, { roll: 0.03 }); },
    // 8. walls: the wall thickens on screen -> stiffer arteries -> big guy flexing his abs, x-ray heart glowing
    walls: (t, kk) => { B.paint('stage', 'gold'); if (heart.parent !== S.stage) { S.stage.add(heart); heart.scale.setScalar(1); } const ph = B.phase(kk, [0.6]);
      if (ph.i === 0) { k.only(S.stage); const w = Math.min(2, Math.floor(ph.u * 3.2)); only(rings[w]); rings[w].rotation.y = Math.sin(t * 1.5) * 0.4; rings[w].rotation.x = Math.sin(t) * 0.15; B.wobble(rings[w], t, 0.03, 4);
        ov = (ctx) => { post(ctx, t); k.card(ctx, 'HEART WALL', { y: 190, bg: '#0c0a1c', size: 36 }); B.slam(ctx, w === 0 ? 'NORMAL' : w === 1 ? '+9%' : '+18% THICKER', ((ph.u * 3.2) % 1), { y: 900, size: 60, col: w ? '#ff3a3a' : '#ffffff' }); if (ph.u > 0.5) k.card(ctx, 'ARTERIES: 30% STIFFER', { y: 280, bg: '#c8101e', size: 30 }); };
        return B.view('stage', B.orbit([0, 1.3, -0.3], 2.8, -0.6, 0.6, 1.5, ph.u), 44, { blur: 3 }); }
      k.only(S.stage); only(big); big.position.set(0, 0, 0.1); big.rotation.y = 0; big.pose('flex', t); big.xray(0.5 + 0.2 * Math.sin(t * 6)); ov = (ctx) => { post(ctx, t); B.bounceCard(ctx, 'EVEN THE ONES WITH ABS 💪', t, { y: 200, bg: '#0c0a1c', size: 32 }); const [x, y] = P.screen(S.stage, big.point('chest', S.stage)); P.glow2d(ctx, x, y, 80 + Math.abs(Math.sin(t * 9)) * 30, '255,40,60', 1); };
      return B.view('stage', B.crane([0, 0.9, 0.1], 2.6, 0.5, 1.5, 0.3, ph.u), 42, { roll: -0.04 }); },
    // 9. grandpa heart hobbles across with a cane, dust puffs, camera tracks
    grandpa: (t, kk) => { B.paint('stage', 'lime'); k.only(S.stage); only(oldHeart); oldHeart.position.set(-1.0 + kk * 1.8, 0, 0.2); oldHeart.rotation.y = PI / 2 - 0.3; oldHeart.pose('old', t); smoke.at(oldHeart.position.x - 0.2, 0.05, 0.25).update(t, (t * 1.2) % 1);
      ov = (ctx) => { post(ctx, t); k.card(ctx, 'AGE: 25', { y: 200, bg: '#0c0a1c', size: 40 }); if (kk > 0.3) B.slam(ctx, 'HEART WALLS: 90 👴', (kk - 0.3) * 2, { y: 310, size: 48, col: '#ffffff' }); };
      return B.view('stage', [[oldHeart.position.x + 0.6, 0.9, 2.0], [oldHeart.position.x, 0.6, 0.2]], 40, { roll: 0.04 }); },
    // 10. comment bait: YES / NO bounce while he shrugs and points
    comment: (t, kk) => { k.only(S.party); partyBeat(t); hero.visible = true; hero.position.set(0, 0, 0.1); hero.rotation.y = 0; hero.pose(kk < 0.5 ? 'point' : 'headshake', t, null, 'talk'); hero.xray(0);
      ov = (ctx) => { post(ctx, t); k.big(ctx, 'STILL A PARTY DRUG?', { y: 230, size: 56 }); B.bounceCard(ctx, 'YES', t, { y: 340, bg: '#1f8a4c', size: 54, rot: -0.08 }); B.bounceCard(ctx, 'NO', t + 0.5, { y: 450, bg: '#c8101e', size: 54, rot: 0.06 }); k.card(ctx, 'COMMENT 👇', { y: 1000, bg: '#0c0a1c', size: 32 }); };
      return B.view('party', B.orbit([0, 1.25, 0.1], 3.0, 0.4, -0.2, 1.35, kk), 42); },
    // 11. loop: glide back to the exact first frame while he starts dancing again
    loop: (t, kk) => { k.only(S.party); partyBeat(t); hero.visible = true; hero.position.set(0, 0, 0.1); hero.rotation.y = 0; hero.pose('dance', t); hero.xray(0); ov = (ctx) => { post(ctx, t); k.card(ctx, '"IT\'S JUST ONE LINE"…', { y: 240, bg: '#0c0a1c', size: 40 }); };
      return B.view('party', B.dolly([1.6, 1.4, 3.0], HOOK0[0], [0, 0.9, -0.3], HOOK0[1], kk), 44); },
  };
  const score = (kit, at) => { kit.play('riser', at('hook', 0.0), { gain: 0.15 }); kit.play('impact', at('hook', 2.4), { gain: 0.3 }); kit.play('whoosh', at('last', 0.05), { gain: 0.3 }); kit.play('pop', at('last', 0.2), { gain: 0.3 });
    for (let i = 0; i < 6; i++) kit.play('tick', at('party', 0.3 + i * 0.3), { gain: 0.18 }); kit.play('impact', at('party', 3.0), { gain: 0.25 }); kit.play('paper', at('party', 5.3), { gain: 0.3 });
    kit.play('whoosh', at('sofa', 2.0), { gain: 0.25 }); kit.play('whoosh', at('sofa', 3.4), { gain: 0.25 }); kit.play('thud', at('squeeze', 3.0), { gain: 0.3 }); kit.play('thud', at('squeeze', 3.6), { gain: 0.3 });
    kit.play('riser', at('risk', 0.0), { gain: 0.2 }); kit.play('impact', at('risk', 2.3), { gain: 0.4 }); kit.play('error', at('risk', 2.4), { gain: 0.25 }); kit.play('ding', at('risk', 5.0), { gain: 0.25 });
    for (let i = 0; i < 3; i++) kit.play('stamp', at('walls', 0.4 + i * 1.3), { gain: 0.25 }); for (let i = 0; i < 4; i++) kit.play('thud', at('grandpa', i * 0.8), { gain: 0.22 }); kit.play('pop', at('comment', 0.3), { gain: 0.3 }); kit.play('pop', at('comment', 0.8), { gain: 0.3 }); kit.play('whoosh', at('loop', 0.1), { gain: 0.2 }); };
  return Object.assign({ shots, score, over: (ctx) => { if (ov) ov(ctx); ov = null; } }, B.look); }, { assets: [] });
