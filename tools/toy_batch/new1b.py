#!/usr/bin/env python3
"""Toy channel: London Beer Flood (swap for the Yamaguchi topic, which was already posted as 237). Same helpers as new5.py.
python tools/toy_batch/new1b.py"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, 'new5.py'), encoding='utf-8').read()
exec(SRC.split('# ------------------------------------------------------------------ 242')[0].replace('sys.argv[1:]', '[]'))

story('247-london-beer-flood', 'A tidal wave of BEER hit London 🍺😳', "London, 1814. A giant vat burst at the Meux brewery, and a wave of dark beer tore through a poor street.\nSend this to your friend who loves beer 🍺",
 'Whose fault was it? 👇', TAGS + ['london', 'beerflood', 'beer', 'disaster'],
 ['Wikipedia, "London Beer Flood" (17 October 1814, Meux and Co\'s Horse Shoe Brewery, Tottenham Court Road; a porter vat about 22 ft high burst after one of its iron hoops had slipped off earlier that afternoon and the clerk George Crick was told it would do no harm; between about 580,000 and 1,470,000 litres released into St Giles; 8 dead, all women and children; inquest verdict that they died casually, accidentally and by misfortune, widely reported as an act of God; the brewery successfully petitioned Parliament for a refund of the excise duty on the lost beer)'],
 'truestory', [
  ('hook', 'In eighteen fourteen, a tidal wave of beer smashed through a London street and killed eight people.', 'In 1814, a tidal wave of beer smashed through a London street and killed eight people.'),
  ('vat', 'At the Meux brewery stood a wooden vat of dark beer, twenty two feet tall.', 'At the Meux brewery stood a wooden vat of dark beer, 22 feet tall.'),
  ('hoop', 'That afternoon, a clerk saw one of its iron hoops slip off. He was told not to worry.'),
  ('burst', 'About an hour later, the vat exploded, and smashed the barrels around it.'),
  ('wave', 'More than half a million litres tore into St Giles, a very poor part of London.'),
  ('dead', 'Walls collapsed. All eight who died were women and children.', 'Walls collapsed. All 8 who died were women and children.'),
  ('court', 'The jury called it an accident. An act of God. So nobody paid.'),
  ('twist', 'And the brewery? It asked the government to refund the tax on the lost beer. And got it.'),
  ('cta', 'Send this to your friend who loves beer.')],
 r"""
  const st = k.place(new T.Group()), brew = k.place(k.LIB.place.room({ w: 10, d: 8, h: 5.5, wall: '#6a3a28', floor: 'wood', window: false, kind: 'none' })), crt = k.place(k.LIB.place.courtroom());
  const BEER = new T.MeshPhysicalMaterial({ color: '#8a3c06', roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.1 }), FOAM = mat('#fff0cc', 0.85);
  const vat = grp(brew, 0, 0, -2.2); cyl(vat, 1.35, 1.55, 3.4, '#8a5424', 0, 1.7, 0, 36); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2; const sl = box(vat, 0.04, 3.38, 0.04, '#5a3010', Math.sin(a) * 1.46, 1.7, Math.cos(a) * 1.46); sl.rotation.set(-Math.cos(a) * 0.058, 0, Math.sin(a) * 0.058); }
  const IR = mat('#3a3a40', 0.35, 0.8); const hoops = [0.35, 1.25, 2.15, 3.05].map((y) => { const h = mesh(vat, new T.TorusGeometry(1.56 - y * 0.058, 0.07, 10, 48), IR, 0, y, 0); h.rotation.x = PI / 2; return h; });
  cyl(vat, 1.37, 1.37, 0.12, '#5a3010', 0, 3.45, 0, 36); sign(vat, 'PORTER', 1.3, 0.38, '#f0e0b8', '#3a1a06', 0, 1.7, 1.56);
  const barrels = [[-2.4, -0.8], [2.4, -0.6], [-2.9, -2.4], [2.9, -2.6]].map(([x, z]) => { const b = grp(brew, x, 0, z); cyl(b, 0.42, 0.42, 1.0, '#7a4a20', 0, 0.5, 0); [0.2, 0.8].forEach((y) => cyl(b, 0.44, 0.44, 0.07, IR, 0, y, 0)); return b; });
  const clerk = k.add(J({ top: '#2a3a4a', bottom: '#2a2a30', hair: '#5a3a1a', h: 1.7 }), [1.5, 0, 0.2], -2.4, brew);
  const owner = k.add(J({ top: '#3a1a1a', bottom: '#1a1a1e', hair: '#9a9a9a', h: 1.78 }), [-1.3, 0, 0.4], 0.5, brew);
  const flood = (pl) => { const w = grp(pl); const L = []; for (let i = 0; i < 26; i++) { const r = 0.85 + (i % 5) * 0.2; const x = -3.6 + (i % 7) * 1.2, z = -(i % 4) * 0.9; const b = ball(w, r, BEER, x, 0, z); const f = ball(w, r * 0.45, FOAM, x, 0, z); b.userData = { i, f, r }; L.push(b); } const sheet = box(w, 12, 0.22, 11, BEER, 0, 0.08, -3); for (let i = 0; i < 40; i++) ball(w, 0.1 + (i % 3) * 0.05, FOAM, -4 + (i * 1.37 % 8), 0.18, -5 + (i * 2.11 % 8)); w.userData.L = L; return w; };
  box(st, 60, 0.1, 80, '#6a625a', 0, -0.06, -10);
  for (let i = 0; i < 70; i++) { const c = box(st, 0.42, 0.04, 0.3, i % 2 ? '#7a7268' : '#58524a', -2.6 + (i * 1.73 % 5.2), 0.0, 5 - (i * 0.97 % 12)); c.castShadow = false; }
  [-1, 1].forEach((s) => { for (let i = 0; i < 7; i++) { const z = 3 - i * 3.1, h = 3.0 + (i * 7 % 3) * 0.55; box(st, 2.4, h, 2.8, ['#8a4a38', '#9a6a48', '#7a5a4a'][(i + (s > 0 ? 1 : 0)) % 3], s * 5.4, h / 2, z); const r = box(st, 2.7, 0.3, 3.0, '#3a2e2a', s * 5.4, h + 0.15, z); box(st, 0.35, 0.8, 0.35, '#5a3a30', s * 5.6, h + 0.6, z - 0.7); [0.9, 2.1].forEach((y) => [-0.65, 0.65].forEach((dz) => box(st, 0.06, 0.6, 0.5, glow('#ffd890', 0.5), s * 4.17, y, z + dz))); } });
  const wSt = flood(st), wBr = flood(brew);
  const surge = (w, t, x, z, h) => { w.position.set(x, 0, z); w.userData.L.forEach((b) => { const { i, f, r } = b.userData; const y = (i % 4 === 0 ? 0.1 : (i % 4) * 0.45) * h + Math.sin(t * 7 + i) * 0.18 * h; const sy = h * (0.8 + (i % 3) * 0.15); b.position.y = y; b.scale.set(1.2, sy, 1); f.position.y = y + r * sy * 0.86; f.scale.set(1.5, 0.55 * h, 1.1); }); };
  const houses = [-1, 1].map((s) => { const h = grp(st, s * 3.4, 0, -2.5); const wall = grp(h); box(wall, 1.4, 2.4, 1.6, '#9a5a44', 0, 1.2, 0); box(wall, 1.6, 0.5, 1.8, '#4a3a34', 0, 2.65, 0); [-0.35, 0.35].forEach((x) => box(wall, 0.35, 0.45, 0.04, '#2a3a50', x, 1.5, 0.82)); h.userData.s = s; return h; });
  const P = [0, 1, 2].map((i) => k.add(J({ body: i === 1 ? 'm' : 'f', top: ['#7a3a5a', '#5a5a3a', '#3a5a7a'][i], bottom: '#2a2a30', hair: '#3a2a1a', h: i === 1 ? 1.7 : 1.6 }), [0, 0, 0], 0, st));
  const flee = (t, z) => P.forEach((p, i) => { show(p); p.position.set(-1.4 + i * 1.4, 0, z + (i % 2) * 0.8); p.rotation.y = 0; p.pose('run', t + i * 0.2); });
  const judge = k.add(J({ top: '#101014', bottom: '#101014', hair: '#d8d8d8', h: 1.8 }), [0.35, 1.0, -3.5], 0, crt); const boss = k.add(J({ top: '#3a1a1a', bottom: '#1a1a1e', hair: '#9a9a9a', h: 1.76 }), [-0.1, 0, -2.1], 0.1, crt);
  const coins = grp(brew, 0, 0, 0.9); for (let i = 0; i < 30; i++) { const c = cyl(coins, 0.13, 0.13, 0.05, mat('#ffcc33', 0.3, 0.85), -0.7 + (i % 5) * 0.34, 0.03 + Math.floor(i / 5) * 0.06, (i % 2) * 0.12); c.userData.i = i; }
  const onStreet = () => { k.only(st); hide(wSt, ...P); houses.forEach((h) => { show(h); h.rotation.set(0, 0, 0); h.position.y = 0; }); };
  const inside = () => { k.only(brew); show(vat, ...barrels); hide(clerk, owner, wBr, coins); vat.scale.set(1, 1, 1); vat.position.set(0, 0, -2.2); barrels.forEach((b) => { b.rotation.set(0, 0, 0); }); hoops[2].position.set(0, 2.15, 0); hoops[2].rotation.set(PI / 2, 0, 0); };
  const shots = {
    hook: (t, kk) => { onStreet(); show(wSt); surge(wSt, t, 0, -5.0 + kk * 2.8, 1.3); flee(t, 0.3 + kk * 1.7); ov = (ctx) => { k.hookText(ctx, 'A TIDAL WAVE\nOF *BEER*.'); if (kk > 0.6) k.card(ctx, '8 PEOPLE DEAD', { y: 920, bg: '#c8202a', size: 40 }); }; return k.cam([0.9, 1.5, 7.2], [0, 1.3, -1.0], 46); },
    vat: (t, kk) => { inside(); show(clerk); clerk.position.set(1.15, 0, 0.4); clerk.rotation.y = -0.5; clerk.pose('idle', t); ov = (ctx) => { c1(ctx, 'LONDON · 1814', '#2a5aaa'); if (kk > 0.45) c2(ctx, '22 FEET OF DARK BEER', '#6a3a10', 32); }; return k.cam([1.4 - kk * 0.9, 1.9, 5.4], [0.1, 1.9, -2.2], 48); },
    hoop: (t, kk) => { inside(); show(clerk, owner); const u = clamp((kk - 0.2) * 4); hoops[2].position.set(u * 0.12, 2.15 - u * 0.75, u * 0.1); hoops[2].rotation.set(PI / 2 + u * 0.16, u * 0.12, 0); clerk.position.set(0.65, 0, 0.5); clerk.rotation.y = -0.6; owner.position.set(-0.65, 0, 0.5); owner.rotation.y = 0.6; clerk.pose('talk', t); owner.pose(kk > 0.6 ? 'talk' : 'idle', t); ov = (ctx) => { c1(ctx, '⚠️ A HOOP SLIPS OFF', '#c8202a', 36); if (kk > 0.62) c2(ctx, 'BOSS: "NO HARM." 🙄', '#1a1d22', 34); }; return k.cam([0.2, 1.8, 5.0 - kk * 0.5], [0, 1.45, -0.8], 46); },
    burst: (t, kk) => { inside(); const u = clamp((kk - 0.4) / 0.6); vat.position.x = kk < 0.4 ? Math.sin(t * 45) * 0.03 : 0; vat.scale.set(1 + u * 0.3, 1 - u * 0.8, 1 + u * 0.3); if (u > 0) { show(wBr); surge(wBr, t, 0, -3.5 + u * 2.4, u * 1.2); barrels.forEach((b, i) => { b.rotation.z = (i % 2 ? 1 : -1) * u * 1.4; }); } ov = (ctx) => { c1(ctx, '1 HOUR LATER ⏱', '#1a1d22', 38); k.boom(ctx, clamp((kk - 0.4) / 0.45), 360, 640, 'BOOM!'); }; return k.cam([1.4, 2.4, 5.8], [0, 1.4, -1.8], 48); },
    wave: (t, kk) => { onStreet(); show(wSt); surge(wSt, t, 0, -9 + kk * 7, 1.6); flee(t, -1.2 + kk * 4.2); ov = (ctx) => { k.counter(ctx, 'LITRES OF BEER', `${Math.round(clamp(kk * 1.5) * 580000).toLocaleString('en-US')}+`, { y: 210 }); if (kk > 0.55) k.card(ctx, 'ST GILES · LONDON', { y: 345, bg: '#c8202a', size: 34 }); }; return k.cam([5.2, 2.6, 6.8], [-0.4, 1.4, -0.8], 46); },
    dead: (t, kk) => { onStreet(); show(wSt); surge(wSt, t * 0.4, 0, -4.4, 0.5); houses.forEach((h) => { const s = h.userData.s, u = clamp(kk * 1.8); h.rotation.z = s * u * 0.55; h.position.y = -u * 0.5; }); ov = (ctx) => { k.vignette(ctx, 0.75); k.counter(ctx, 'KILLED', `${Math.round(clamp(kk * 1.8) * 8)}`, { y: 210 }); if (kk > 0.55) k.card(ctx, 'WOMEN AND CHILDREN', { y: 345, bg: '#1a1d22', size: 32 }); }; return k.cam([1.0 - kk * 0.6, 2.8, 7.4], [0, 1.0, -2.2], 46); },
    court: (t, kk) => { k.only(crt); judge.pose(kk > 0.4 ? 'attack' : 'idle', t); boss.pose(kk > 0.7 ? 'dance' : 'idle', t); ov = (ctx) => { c1(ctx, 'THE VERDICT:', '#1a1d22', 36); if (kk > 0.4) c2(ctx, '"AN ACT OF GOD" 🙏', '#2a5aaa', 36); if (kk > 0.72) k.stamp(ctx, 'NOBODY PAYS', (kk - 0.72) * 4, 360, 880); }; return k.cam([0.4 - kk * 0.3, 2.1, 0.15], [0, 1.25, -2.6], 54); },
    twist: (t, kk) => { inside(); hide(vat); show(owner, coins); owner.position.set(0, 0, 0.1); owner.rotation.y = 0; owner.pose(kk > 0.6 ? 'dance' : 'talk', t); coins.children.forEach((c) => { c.visible = c.userData.i < clamp((kk - 0.5) * 2.4) * 30; }); ov = (ctx) => { c1(ctx, 'THE BREWERY ASKED…', '#1a1d22', 34); if (kk > 0.35) c2(ctx, 'FOR ITS BEER TAX BACK', '#6a3a10', 32); if (kk > 0.75) k.card(ctx, 'AND GOT IT 💰', { y: 400, bg: '#2a8a2a', size: 40 }); }; return k.cam([0.5 - kk * 0.4, 1.7, 5.0 - kk * 0.4], [0, 0.9, 0.4], 44); },
    cta: (t, kk) => { onStreet(); show(wSt); surge(wSt, t, 0, -6, 0.8); show(P[1]); P[1].position.set(0, 0, 1.2); P[1].rotation.y = 0.1; P[1].pose('talk', t); ov = (ctx) => send(ctx, 'YOUR FRIEND WHO', 'LOVES BEER 🍺'); return k.close(P[1], { d: 3.6, side: 0.2 }); },
  };""", potential=10)
print('made', g['OUT'])
