#!/usr/bin/env python3
"""Toy channel: the 7 true stories + 1 comedy the owner picked (16 Nov 2026), made to the views rules:
20-35 s, payoff in the first line, twist ending, share line at the end. Reuses the helpers in new10.py.
python3 tools/toy_batch/new7.py"""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, 'new10.py'), encoding='utf-8').read()
g = {'__file__': os.path.join(HERE, 'new10.py')}
exec(SRC.split("fixchain('223")[0], g)                                   # write, B/C/Sp, fixchain
exec('def comedy' + SRC.split('def comedy', 1)[1].split("comedy('226")[0], g)
exec('GEN = ' + SRC.split('GEN = ', 1)[1].split("story('228")[0], g)    # VOICE, PRE, ASSETS, X, story()
comedy, story, X = g['comedy'], g['story'], g['X']
g['X'] = X + r"""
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
"""
story = g['story']
g['ASSETS'] = g['ASSETS'][:-1] + ", 'animals/dog', 'animals/husky', 'buildings/cottage', 'buildings/village_house', 'buildings/house_v2', 'props/hay']"
TAGS = ['truestory', 'didyouknow', 'history', 'weird', '3danimation', 'facts', 'mindblown']

story('233-ate-aeroplane', 'This man ate a whole aeroplane ✈️🍴', "Michel Lotito ate a full Cessna 150. Piece by piece. Over two years 🤯\nSend this to the friend who eats everything 😂",
 'What is the weirdest thing YOU ever ate? 👇', TAGS + ['monsieurmangetout', 'guinness'],
 ['Wikipedia, "Michel Lotito" (Monsieur Mangetout, 1950-2007; ate a Cessna 150 from 1978 to 1980; about 1 kg of metal a day; also bicycles, TVs, shopping carts and a coffin; stomach and intestine linings twice normal thickness)', 'Guinness World Records: awarded a brass plaque for strangest diet, which he reportedly ate'],
 'truestory', [
  ('hook', 'This man ate a whole aeroplane.'),
  ('who', 'Michel Lotito, from France. Doctors said his stomach walls were twice as thick as normal.'),
  ('how', 'He cut the plane into tiny pieces, and ate about one kilo of metal a day.'),
  ('time', 'It took him two years. From nineteen seventy eight to nineteen eighty.', 'It took him 2 years. 1978 to 1980.'),
  ('more', 'He also ate bicycles, TVs, shopping trolleys, and a coffin.'),
  ('twist', 'Guinness gave him a brass plaque for it. He ate that too.'),
  ('cta', 'Send this to the friend who eats everything.')],
 r"""
  const ml = k.add(J({ top: '#2a5aaa', bottom: '#2a2a30', hair: '#3a2a1a', h: 1.72 }), [1.6, 0, 1.0], -0.9, park);
  const pl = plane(park, -0.6, -0.6, 1.1);
  const shots = {
    hook: (t, kk) => { k.only(park); pl.scale.setScalar(1.1); ml.pose('talk', t); ov = (ctx) => { k.hookText(ctx, 'THIS MAN ATE A\nWHOLE *AEROPLANE*.'); }; return k.cam([3.4 - kk * 0.8, 1.8, 4.4], [0, 1.0, -0.2], 44); },
    who: (t, kk) => { k.only(park); ml.pose('idle', t); ov = (ctx) => { k.card(ctx, 'MICHEL LOTITO 🇫🇷', { y: 200, bg: '#2a5aaa', size: 38 }); if (kk > 0.4) k.card(ctx, 'STOMACH WALLS x2 THICK', { y: 290, bg: '#c8202a', size: 32 }); }; return k.close(ml, { d: 3.2, side: 0.3 }); },
    how: (t, kk) => { k.only(park); pl.scale.setScalar(1.1 - kk * 0.15); ml.pose(Math.sin(t * 6) > 0 ? 'pickup' : 'idle', t); ov = (ctx) => { k.counter(ctx, 'METAL A DAY', '≈ 1 KG', { y: 200 }); }; return k.cam([2.6, 1.4, 2.6], [0.6, 1.0, 0], 42); },
    time: (t, kk) => { k.only(park); pl.scale.setScalar(0.95 - kk * 0.55); ml.pose('idle', t); ov = (ctx) => { k.counter(ctx, 'YEAR', `${Math.round(1978 + kk * 2)}`, { y: 200 }); }; return k.cam([0, 3.0, 5.6], [0, 0.8, -0.4], 46); },
    more: (t, kk) => { k.only(park); pl.visible = false; ml.pose('celebrate', t); ov = (ctx) => { ['🚲 BICYCLES', '📺 TVs', '🛒 TROLLEYS', '⚰️ A COFFIN'].forEach((s, i) => { if (kk > i * 0.2) k.card(ctx, s, { y: 200 + i * 86, bg: ['#2a8a2a', '#2a5aaa', '#e8a03a', '#1a1d22'][i], size: 34 }); }); }; return k.close(ml, { d: 3.6, side: -0.3 }); },
    twist: (t, kk) => { k.only(park); pl.visible = false; ml.pose(kk > 0.5 ? 'celebrate' : 'talk', t); ov = (ctx) => { k.card(ctx, '🏅 GUINNESS PLAQUE', { y: 200, bg: '#c8a020', size: 36 }); if (kk > 0.5) k.big(ctx, 'HE ATE IT TOO.', { y: 340, size: 64, col: '#ff3a3a' }); }; return k.close(ml, { d: 2.8, side: 0.2 }); },
    cta: (t, kk) => { k.only(park); pl.visible = false; ml.pose('idle', t); ov = (ctx) => { k.big(ctx, 'SEND THIS TO', { y: 260, size: 56 }); k.big(ctx, 'THE FRIEND WHO', { y: 360, size: 54, col: '#ffd23f' }); k.big(ctx, 'EATS EVERYTHING', { y: 422, size: 54, col: '#ffd23f' }); }; return k.close(ml, { d: 3.4, side: -0.2 }); },
  };""")

story('234-emu-war', 'Australia went to war with birds. And lost 🪶🔫', "1932. Soldiers. Machine guns. 20,000 emus. The emus won 😂\nSend this to someone who thinks they always win 👇",
 'Team emu or team army? 👇', TAGS + ['emuwar', 'australia', 'funny', 'emu'],
 ['Wikipedia, "Emu War" (Western Australia, Nov-Dec 1932; about 20,000 emus; Major G.P.W. Meredith with two Lewis guns; 9,860 rounds for 986 confirmed kills by his own report; the operation was called off)', 'Meredith later compared the birds to tanks and said a division of soldiers able to take bullets like them could face any army'],
 'truestory', [
  ('hook', 'Australia went to war with birds. And lost.'),
  ('when', 'Nineteen thirty two. About twenty thousand emus were eating the farmers\' wheat.', '1932. About 20,000 emus were eating the farmers\' wheat.'),
  ('army', 'So the army sent soldiers with two machine guns.'),
  ('run', 'The emus split up and ran. Faster than the trucks could follow.'),
  ('bullets', 'Almost ten thousand bullets later, the army gave up and went home.', 'Almost 10,000 bullets later, the army gave up and went home.'),
  ('twist', 'Their major said, with soldiers as tough as those birds, he could beat any army in the world.'),
  ('cta', 'Birds one, army zero. Send this to someone who thinks they always win.', 'Birds 1, army 0. Send this to someone who thinks they always win.')],
 r"""
  const fm = k.farm(); const E = []; for (let i = 0; i < 9; i++) E.push(emu(fm, -3 + (i % 3) * 1.4 + (i * 0.37 % 0.5), -1.5 - Math.floor(i / 3) * 1.2, 0.9 + (i % 2) * 0.15));
  const sol = [0, 1].map((i) => k.add(J({ top: '#6a6a3a', bottom: '#5a5a30', hair: '#2a1a10', h: 1.75 }), [2.2 + i * 0.8, 0, 1.6], -1.0, fm));
  const truck = k.add(k.car({ color: '#5a6a3a' }), [3.4, 0, -0.4], -PI / 2, fm);
  const flock = (t, sp) => E.forEach((e, i) => { run(e, t * sp, i); e.rotation.y = sp > 1 ? PI : 0; e.position.x = (-3 + (i % 3) * 1.4) - (sp > 1 ? ((t * 2 + i) % 3) : 0); });
  const shots = {
    hook: (t, kk) => { k.only(fm); flock(t, 2); sol.forEach((s) => s.pose('point', t)); ov = (ctx) => { k.hookText(ctx, 'AUSTRALIA WENT TO\nWAR WITH *BIRDS*.'); if (kk > 0.5) k.card(ctx, 'AND LOST.', { y: 860, bg: '#c8202a', size: 44 }); }; return k.cam([4.4 - kk, 2.2, 5.2], [0, 1.0, -1.0], 46); },
    when: (t, kk) => { k.only(fm); flock(t, 0.4); sol.forEach(hide); ov = (ctx) => { k.card(ctx, '1932 · WESTERN AUSTRALIA', { y: 200, bg: '#e8a03a', size: 32 }); k.counter(ctx, 'EMUS', `${Math.round(kk * 20000).toLocaleString()}`, { y: 300 }); }; return k.cam([0, 3.0, 6.0], [-0.8, 0.8, -2.0], 46); },
    army: (t, kk) => { k.only(fm); sol.forEach((s) => { show(s); s.pose('walk', t); }); flock(t, 0.4); ov = (ctx) => { k.card(ctx, '🪖 SOLDIERS', { y: 200, bg: '#5a6a3a', size: 36 }); if (kk > 0.4) k.card(ctx, '2 MACHINE GUNS', { y: 290, bg: '#1a1d22', size: 34 }); }; return k.close(sol[0], { d: 3.4, side: 0.4 }); },
    run: (t, kk) => { k.only(fm); flock(t, 2.2); truck.position.x = 3.4 - kk * 1.5; sol.forEach((s) => s.pose('run', t)); ov = (ctx) => { k.card(ctx, 'EMUS: 50 KM/H 💨', { y: 200, bg: '#2a8a2a', size: 36 }); }; return k.cam([1.4, 1.4, 3.4], [-1.0, 1.0, -1.4], 44); },
    bullets: (t, kk) => { k.only(fm); flock(t, 1.6); sol.forEach((s) => s.pose('headlow', t)); ov = (ctx) => { k.counter(ctx, 'BULLETS', `${Math.round(kk * 9860).toLocaleString()}`, { y: 200 }); if (kk > 0.6) k.stamp(ctx, 'MISSION FAILED', (kk - 0.6) * 3, 360, 900); }; return k.cam([3.0, 2.0, 4.0], [0, 1.0, -0.6], 44); },
    twist: (t, kk) => { k.only(fm); flock(t, 0.6); sol[0].pose('talk', t); ov = (ctx) => { k.card(ctx, 'THE MAJOR:', { y: 200, bg: '#1a1d22', size: 34 }); k.card(ctx, 'SOLDIERS LIKE THESE BIRDS', { y: 290, bg: '#5a6a3a', size: 30 }); if (kk > 0.5) k.card(ctx, 'COULD BEAT ANY ARMY', { y: 380, bg: '#c8202a', size: 32 }); }; return k.close(sol[0], { d: 3.2, side: -0.3 }); },
    cta: (t, kk) => { k.only(fm); flock(t, 1); sol.forEach(hide); ov = (ctx) => { k.big(ctx, 'BIRDS 1 · ARMY 0', { y: 260, size: 62, col: '#ffd23f' }); k.card(ctx, 'SEND TO SOMEONE WHO "ALWAYS WINS"', { y: 860, bg: '#1a1d22', size: 28 }); }; return k.cam([0, 2.4, 4.6], [-0.8, 1.2, -1.4], 46); },
  };""")

story('235-posted-himself', 'He posted himself home. In a box ✈️📦', "1964. Broke in London, Reg Spiers mailed himself to Australia in a wooden crate. 63 hours 📦\nSend this to someone who misses home 🏠",
 'Would you get in the box? 👇', TAGS + ['regspiers', 'australia', 'travel'],
 ['Wikipedia, "Reg Spiers" (Australian javelin thrower; in 1964, stranded in London without money, shipped himself in a crate built with friend John McSorley from Heathrow to Perth; about 63 hours; sent cash on delivery)', 'BBC / ABC interviews: he wanted to get home for his daughter\'s birthday; the crate sat in the heat at Bombay airport'],
 'truestory', [
  ('hook', 'He posted himself home. In a box.'),
  ('who', 'Nineteen sixty four. Reg Spiers, an Australian athlete, was stuck in London with no money.', '1964. Reg Spiers, an Australian athlete, was stuck in London with no money.'),
  ('box', 'A friend built him a wooden crate. He climbed in with water, tinned food and a torch.'),
  ('trip', 'London to Perth. Sixty three hours in a box.', 'London to Perth. 63 hours in a box.'),
  ('hot', 'In Bombay, the crate sat on the hot runway for hours.'),
  ('twist', 'He sent it cash on delivery. So he didn\'t even pay for his own ticket. And he made it home for his daughter\'s birthday.'),
  ('cta', 'Send this to someone who misses home.')],
 r"""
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
  };""")

story('236-airport-18-years', 'He lived in an airport for 18 years ✈️🛋️', "Mehran Karimi Nasseri lived in Paris airport from 1988 to 2006. His story became a Hollywood film. The ending is the saddest part 💔\nSend this to someone who's always at the airport ✈️",
 'Could you live in an airport? 👇', TAGS + ['airport', 'paris', 'theterminal', 'sad'],
 ['Wikipedia, "Mehran Karimi Nasseri" (lived in Terminal 1 of Charles de Gaulle Airport, Paris, from 1988 to 2006 after losing his refugee papers; inspired the 2004 film The Terminal)', 'AP / BBC (Nov 2022): he returned to the airport weeks before his death and died there, in Terminal 2F, on 12 Nov 2022'],
 'emotional', [
  ('hook', 'He lived in an airport for eighteen years.', 'He lived in an airport for 18 years.'),
  ('who', 'Mehran Karimi Nasseri lost his refugee papers. In nineteen eighty eight he landed in Paris, and could not leave.', 'Mehran Karimi Nasseri lost his refugee papers. In 1988 he landed in Paris, and could not leave.'),
  ('life', 'He slept on a red bench in Terminal One. He washed in the toilets, and wrote his diary every day.'),
  ('film', 'His story inspired a Hollywood film, The Terminal.'),
  ('leave', 'In two thousand six he got sick, and finally left.', 'In 2006 he got sick, and finally left.'),
  ('twist', 'Sixteen years later, he came back to the same airport. And died there.', '16 years later, he came back to the same airport. And died there.'),
  ('cta', 'Send this to someone who is always at the airport.')],
 r"""
  const term = k.place(k.LIB.place.room({ w: 9, d: 7, h: 3.6, wall: '#dfe4e8', floor: 'tiles', window: true }));
  const bn = bench(term, 0, -0.6); const nas = k.add(J({ top: '#3a3a5a', bottom: '#2a2a30', hair: '#2a2a2a', h: 1.72, glasses: '#1a1a1a' }), [0, 0, 0.1], 0, term);
  const bags = [box(term, 0.6, 0.5, 0.35, '#5a3a22', 1.4, 0.25, -0.6), box(term, 0.5, 0.4, 0.3, '#2a5aaa', 1.5, 0.7, -0.6)];
  const shots = {
    hook: (t, kk) => { k.only(term); nas.pose('idle', t); ov = (ctx) => { k.hookText(ctx, 'HE LIVED IN AN\n*AIRPORT* FOR 18 YEARS.'); }; return k.cam([2.6 - kk * 0.8, 1.6, 3.4], [0, 0.9, -0.4], 44); },
    who: (t, kk) => { k.only(term); nas.pose('headlow', t); ov = (ctx) => { k.card(ctx, '1988 · PARIS ✈️', { y: 200, bg: '#2a5aaa', size: 36 }); if (kk > 0.45) k.card(ctx, 'NO PAPERS. NO EXIT.', { y: 290, bg: '#c8202a', size: 34 }); }; return k.close(nas, { d: 3.0, side: 0.3 }); },
    life: (t, kk) => { k.only(term); nas.pose('idle', t); ov = (ctx) => { k.card(ctx, 'HOME: A RED BENCH', { y: 200, bg: '#c8202a', size: 36 }); if (kk > 0.45) k.card(ctx, '📓 A DIARY EVERY DAY', { y: 290, bg: '#1a1d22', size: 32 }); }; return k.cam([-2.0, 1.4, 2.6], [0, 0.7, -0.5], 42); },
    film: (t, kk) => { k.only(term); nas.pose('talk', t); ov = (ctx) => { k.card(ctx, '🎬 HOLLYWOOD FILM', { y: 200, bg: '#c8a020', size: 36 }); if (kk > 0.4) k.big(ctx, '"THE TERMINAL"', { y: 320, size: 60, col: '#ffd23f' }); }; return k.close(nas, { d: 3.2, side: -0.3 }); },
    leave: (t, kk) => { k.only(term); k.walk(nas, [0, 0, 0.1], [3.5, 0, 1.8], kk, 'walk', t); ov = (ctx) => { k.counter(ctx, 'YEAR', '2006', { y: 200 }); }; return k.cam([0, 2.2, 5.0], [0.6, 0.8, 0], 46); },
    twist: (t, kk) => { k.only(term); nas.position.set(0, 0, 0.1); nas.rotation.y = 0; nas.pose('headlow', t); ov = (ctx) => { k.counter(ctx, 'YEAR', '2022', { y: 200 }); if (kk > 0.45) k.card(ctx, 'HE CAME BACK. AND DIED HERE.', { y: 330, bg: '#1a1d22', size: 30 }); k.vignette(ctx, 0.7); }; return k.cam([1.6 - kk * 0.4, 1.3, 2.4], [0, 0.8, -0.4], 40); },
    cta: (t, kk) => { k.only(term); nas.pose('idle', t); ov = (ctx) => { k.big(ctx, 'SEND THIS TO', { y: 260, size: 56 }); k.big(ctx, 'SOMEONE ALWAYS', { y: 360, size: 50, col: '#ffd23f' }); k.big(ctx, 'AT THE AIRPORT ✈️', { y: 417, size: 50, col: '#ffd23f' }); }; return k.cam([0, 2.0, 4.6], [0, 0.9, -0.4], 46); },
  };""", potential=10)

story('237-both-bombs', 'He survived BOTH atomic bombs ☢️', "Tsutomu Yamaguchi was in Hiroshima on 6 Aug 1945. He went home to Nagasaki. Three days later… 😳\nSend this to the luckiest person you know 🍀",
 'Luckiest or unluckiest man ever? 👇', TAGS + ['ww2', 'japan', 'hiroshima', 'nagasaki', 'survivor'],
 ['Wikipedia, "Tsutomu Yamaguchi" (1916-2010; Mitsubishi engineer on a business trip in Hiroshima on 6 Aug 1945, about 3 km from the blast; burned, eardrums damaged; returned to Nagasaki and was at work describing the blast when the second bomb hit on 9 Aug; officially recognised as a double survivor in 2009; died aged 93)', 'The Guardian / BBC obituaries, Jan 2010'],
 'truestory', [
  ('hook', 'He survived both atomic bombs.'),
  ('first', 'August sixth, nineteen forty five. Tsutomu Yamaguchi was in Hiroshima for work, when the first bomb fell.', '6 August 1945. Tsutomu Yamaguchi was in Hiroshima for work, when the first bomb fell.'),
  ('hurt', 'Burned and half deaf, he took a train home. To Nagasaki.'),
  ('second', 'Three days later, he was telling his boss about the bomb. Then, the same white flash.', '3 days later, he was telling his boss about the bomb. Then, the same white flash.'),
  ('again', 'He survived that too.'),
  ('twist', 'He lived to ninety three. And spent his life telling the world: never again.', 'He lived to 93. And spent his life telling the world: never again.'),
  ('cta', 'Send this to the luckiest person you know.')],
 r"""
  const ty = k.add(J({ top: '#f0ead8', bottom: '#3a3a3a', hair: '#141010', h: 1.68 }), [0.4, 0, 0.6], -0.4, officeP);
  const boss = k.add(J({ top: '#2a2a30', bottom: '#2a2a30', hair: '#141010', h: 1.7 }), [-0.8, 0, 0.2], 0.8, officeP);
  const shots = {
    hook: (t, kk) => { k.only(officeP); hide(boss); ty.pose('idle', t); ov = (ctx) => { k.hookText(ctx, 'HE SURVIVED *BOTH*\nATOMIC BOMBS.'); flash(ctx, Math.max(0, 1 - kk * 3)); }; return k.close(ty, { d: 3.2 - kk * 0.4, side: 0.3 }); },
    first: (t, kk) => { k.only(sky); ov = (ctx) => { k.card(ctx, '6 AUG 1945 · HIROSHIMA', { y: 200, bg: '#c8202a', size: 32 }); if (kk > 0.5) flash(ctx, 1 - (kk - 0.5) * 2); }; return k.cam([0, 2.0, 4.6 - kk], [0, 1.5, 0], 46); },
    hurt: (t, kk) => { k.only(officeP); hide(boss); ty.pose('headlow', t); ov = (ctx) => { k.card(ctx, '🔥 BURNED · HALF DEAF', { y: 200, bg: '#1a1d22', size: 34 }); if (kk > 0.45) k.card(ctx, '🚆 HOME TO NAGASAKI', { y: 290, bg: '#2a5aaa', size: 34 }); k.vignette(ctx, 0.6); }; return k.close(ty, { d: 3.0, side: -0.3 }); },
    second: (t, kk) => { k.only(officeP); show(boss); ty.pose('talk', t); boss.pose('idle', t); ov = (ctx) => { k.card(ctx, '9 AUG 1945 · NAGASAKI', { y: 200, bg: '#c8202a', size: 32 }); if (kk > 0.7) flash(ctx, 1); }; return k.cam([1.6, 1.5, 2.8], [-0.2, 1.1, 0.3], 42); },
    again: (t, kk) => { k.only(officeP); hide(boss); ty.pose('kneel', 0.5); ov = (ctx) => { flash(ctx, Math.max(0, 0.8 - kk * 2)); if (kk > 0.3) k.big(ctx, 'HE SURVIVED.', { y: 320, size: 64, col: '#ffd23f' }); k.big(ctx, 'AGAIN.', { y: 393, size: 64, col: '#ffd23f' }); }; return k.close(ty, { d: 3.4, side: 0.4 }); },
    twist: (t, kk) => { k.only(officeP); hide(boss); ty.pose('idle', t); ov = (ctx) => { k.counter(ctx, 'LIVED TO', '93', { y: 200 }); if (kk > 0.5) k.card(ctx, '"NEVER AGAIN."', { y: 330, bg: '#1a1d22', size: 40 }); }; return k.close(ty, { d: 3.0, side: -0.2 }); },
    cta: (t, kk) => { k.only(sky); ov = (ctx) => { k.big(ctx, 'SEND THIS TO', { y: 260, size: 56 }); k.big(ctx, 'THE LUCKIEST', { y: 360, size: 52, col: '#ffd23f' }); k.big(ctx, 'PERSON YOU KNOW 🍀', { y: 419, size: 52, col: '#ffd23f' }); }; return k.cam([0, 2.0, 4.0], [0, 1.5, 0], 46); },
  };""", potential=10)

story('238-metro-dogs', "Moscow's stray dogs ride the metro. Alone 🐕🚇", "Some stray dogs in Moscow ride the metro on their own, and get off at the right stop. One of them got a statue 🥹\nSend this to a dog lover 🐶",
 'Would you share your seat? 🐕 👇', TAGS + ['dogs', 'moscow', 'metro', 'cute', 'animals'],
 ['Biologist Andrei Poyarkov (A.N. Severtsov Institute), reported by ABC News / The Financial Times (2010): about 500 stray dogs live in Moscow metro stations and about 20 have learned to ride the trains', 'Wikipedia, "Malchik (dog)": a stray dog that lived at Mendeleyevskaya station, killed in 2001; the bronze statue "Sympathy" stands there since 2007'],
 'emotional', [
  ('hook', 'Some stray dogs in Moscow ride the metro. On their own.'),
  ('cold', 'Moscow winters are freezing. So hundreds of street dogs live inside the metro stations.'),
  ('ride', 'Scientists say about twenty of them have learned to ride the trains.', 'Scientists say about 20 of them have learned to ride the trains.'),
  ('stop', 'They get on, have a nap, and get off at the right stop.'),
  ('people', 'Nobody chases them. People just make space.'),
  ('twist', 'One of them, a dog called Malchik, now has a bronze statue in his station.'),
  ('cta', 'Send this to a dog lover.')],
 r"""
  const st = k.place(k.LIB.place.room({ w: 12, d: 8, h: 3.6, wall: '#d8d2c4', floor: 'tiles', window: false }));
  const tr = train(st, 0, -2.3); tr.rotation.y = PI / 2;
  const sign = box(st, 2.4, 0.5, 0.06, '#c8202a', 0, 3.0, -3.9); const sg = new T.Mesh(new T.PlaneGeometry(2.3, 0.45), new T.MeshBasicMaterial({ map: k.tex(512, 100, (c, w, h) => { c.fillStyle = '#c8202a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '700 64px sans-serif'; c.textAlign = 'center'; c.fillText('Ⓜ METRO', w / 2, 74); }) })); sg.position.set(0, 3.0, -3.86); st.add(sg);
  const dogs = [0, 1, 2].map((i) => k.add(k.LIB.animal(i === 1 ? 'husky' : 'dog', { h: 0.6 }), [-1.2 + i * 1.1, 0, 0.2 - (i % 2) * 0.5], 0, st));
  const rider = k.add(J({ top: '#7a3a3a', bottom: '#2a2a30', hair: '#5a3a1a', h: 1.7 }), [2.2, 0, 0.4], -0.5, st);
  const plinth = box(st, 0.9, 0.7, 0.9, '#5a5a5a', 0, 0.35, 1.0);
  const statue = k.add(k.LIB.animal('dog', { h: 0.7 }), [0, 0.7, 1.0], 0.4, st); statue.traverse((m) => { if (m.isMesh) m.material = new T.MeshStandardMaterial({ color: '#8a6a3a', metalness: 0.8, roughness: 0.35 }); });
  const sit = (on) => { statue.visible = plinth.visible = on; };
  const shots = {
    hook: (t, kk) => { k.only(st); sit(false); show(tr); hide(rider); dogs.forEach((d, i) => k.walk(d, [-3 + i * 1.1, 0, 1.6], [-1.2 + i * 1.1, 0, -0.6], kk, 'walk', t)); ov = (ctx) => { k.hookText(ctx, "MOSCOW'S STRAY DOGS\nRIDE THE *METRO*."); }; return k.cam([1.2 - kk, 1.6, 5.2], [0, 0.8, -1.0], 44); },
    cold: (t, kk) => { k.only(st); sit(false); hide(tr, rider); dogs.forEach((d, i) => { d.position.set(-1.2 + i * 1.1, 0, 0.2); d.rotation.y = 0.3; if (d.pose) d.pose('idle', t); }); ov = (ctx) => { k.counter(ctx, 'MOSCOW WINTER', '−20 °C', { y: 200 }); if (kk > 0.45) k.card(ctx, '🐕 HUNDREDS LIVE INSIDE', { y: 330, bg: '#2a5aaa', size: 32 }); }; return k.cam([0, 2.4, 6.0], [0, 0.8, -1.0], 46); },
    ride: (t, kk) => { k.only(st); sit(false); show(tr); hide(rider); dogs.forEach((d, i) => { d.position.set(-1.2 + i * 1.1, 0, -0.9); d.rotation.y = PI; }); ov = (ctx) => { k.counter(ctx, 'TRAIN RIDERS', `≈ ${Math.round(kk * 20)}`, { y: 200 }); }; return k.cam([1.6, 1.2, 3.4], [0, 0.6, -1.0], 42); },
    stop: (t, kk) => { k.only(st); sit(false); show(tr); hide(rider); tr.position.x = (1 - kk) * 0.6; dogs.forEach((d, i) => k.walk(d, [-1.2 + i * 1.1, 0, -1.0], [-1.6 + i * 1.3, 0, 1.4], kk, 'walk', t)); ov = (ctx) => { k.card(ctx, '😴 NAP → 🚪 RIGHT STOP', { y: 200, bg: '#2a8a2a', size: 34 }); }; return k.cam([-1.4, 1.5, 4.8], [0, 0.7, -0.6], 44); },
    people: (t, kk) => { k.only(st); sit(false); show(tr, rider); rider.pose('idle', t); dogs.forEach((d, i) => { d.position.set(0.4 + i * 0.6, 0, 0.9 + (i % 2) * 0.4); d.rotation.y = 0; }); ov = (ctx) => { k.card(ctx, 'PEOPLE JUST MAKE SPACE ❤️', { y: 200, bg: '#c87ad8', size: 32 }); }; return k.cam([3.2, 1.5, 4.0], [1.2, 0.8, 0.4], 42); },
    twist: (t, kk) => { k.only(st); sit(true); dogs.forEach(hide); hide(rider); ov = (ctx) => { k.card(ctx, 'MALCHIK 🐕', { y: 200, bg: '#c8a020', size: 40 }); if (kk > 0.45) k.card(ctx, 'A BRONZE STATUE, IN HIS STATION', { y: 290, bg: '#1a1d22', size: 28 }); }; return k.cam([0.8 - kk * 0.4, 1.3, 3.4], [0, 1.0, 1.0], 38); },
    cta: (t, kk) => { k.only(st); sit(true); hide(rider); dogs.forEach((d, i) => { show(d); d.position.set(-1.8 + i * 0.9 + (i > 0 ? 1.8 : 0), 0, 1.2); d.rotation.y = 0.2; }); ov = (ctx) => { k.big(ctx, 'SEND THIS TO', { y: 260, size: 56 }); k.big(ctx, 'A DOG LOVER 🐶', { y: 350, size: 62, col: '#ffd23f' }); }; return k.cam([0, 2.0, 6.0], [0, 0.8, 0.0], 46); },
  };""", potential=10)

story('239-one-girl-station', 'Japan kept a train station open for ONE girl 🚉', "Kami-Shirataki station in Hokkaido had one passenger: a schoolgirl. So the railway kept it open, just for her, until she finished school 🥹\nSend this to someone who went to school by train 🚆",
 'Would this happen in your country? 👇', TAGS + ['japan', 'train', 'wholesome', 'school', 'hokkaido'],
 ['Wikipedia, "Kami-Shirataki Station" (JR Hokkaido, Sekihoku Main Line; closed 26 March 2016)', 'CCTV / The Japan Times / BBC (2016): JR Hokkaido kept the station open for its last regular passenger, high-school student Kana Harada, with two stops a day timed to her school day, until she graduated'],
 'emotional', [
  ('hook', 'Japan kept a train station open for one girl.'),
  ('where', 'Kami-Shirataki station, in snowy Hokkaido. Almost nobody used it any more.'),
  ('plan', 'The railway planned to close it. But one schoolgirl, Kana Harada, took the train from there every day.'),
  ('kept', 'So they kept it open. Just two trains a day. One to school, one back home.'),
  ('years', 'Snow or no snow, the train stopped. For one passenger.'),
  ('twist', 'When she graduated, the station closed for good. It was built, in the end, just for her.'),
  ('cta', 'Send this to someone who went to school by train.')],
 r"""
  const sn = k.snow(); const tr = train(sn, 0, -2.6, '#2a8a4a'); tr.rotation.y = PI / 2;
  box(sn, 7, 0.4, 2.2, '#b9b4aa', 0, 0.2, -0.4); const post = box(sn, 0.1, 2.2, 0.1, '#3a3a3a', -2.6, 1.1, 0.4);
  const sg = new T.Mesh(new T.PlaneGeometry(2.0, 0.45), new T.MeshBasicMaterial({ map: k.tex(512, 110, (c, w, h) => { c.fillStyle = '#1d3557'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '700 54px sans-serif'; c.textAlign = 'center'; c.fillText('KAMI-SHIRATAKI', w / 2, 74); }) })); sg.position.set(-2.6, 2.3, 0.46); sn.add(sg);
  const kana = k.add(J({ body: 'f', top: '#1a2a5a', bottom: '#1a2a5a', hair: '#141010', hairStyle: 'long', h: 1.6 }), [0.4, 0.4, 0.2], 0.2, sn);
  const snow = (ctx, t) => { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 80; i++) { const x = (i * 97 + t * 20) % 720, y = (i * 53 + t * (60 + i % 5 * 20)) % 1280; ctx.beginPath(); ctx.arc(x, y, 2 + i % 3, 0, 7); ctx.fill(); } ctx.restore(); };
  const F = (kk) => k.cam([1.4 - kk * 0.6, 1.8, 5.4], [0, 1.0, -0.8], 44);
  const shots = {
    hook: (t, kk) => { k.only(sn); show(tr, kana); kana.pose('idle', t); ov = (ctx) => { snow(ctx, t); k.hookText(ctx, 'A TRAIN STATION\nFOR *ONE* GIRL.'); }; return F(kk); },
    where: (t, kk) => { k.only(sn); hide(tr, kana); ov = (ctx) => { snow(ctx, t); k.card(ctx, 'HOKKAIDO, JAPAN 🇯🇵', { y: 200, bg: '#c8202a', size: 36 }); if (kk > 0.45) k.counter(ctx, 'PASSENGERS', '1', { y: 300 }); }; return k.cam([2.4, 2.6, 7.0 - kk], [-0.6, 0.9, -0.6], 46); },
    plan: (t, kk) => { k.only(sn); hide(tr); show(kana); kana.pose('walk', t); ov = (ctx) => { snow(ctx, t); k.card(ctx, 'PLAN: CLOSE IT ❌', { y: 200, bg: '#1a1d22', size: 34 }); if (kk > 0.45) k.card(ctx, 'KANA HARADA · SCHOOLGIRL', { y: 290, bg: '#2a5aaa', size: 30 }); }; return k.close(kana, { d: 3.0, side: 0.3 }); },
    kept: (t, kk) => { k.only(sn); show(tr, kana); kana.pose('idle', t); tr.position.x = 9 - Math.min(1, kk * 2) * 9; ov = (ctx) => { snow(ctx, t); k.card(ctx, '🚆 7:04 TO SCHOOL', { y: 200, bg: '#2a8a4a', size: 34 }); if (kk > 0.45) k.card(ctx, '🚆 17:08 BACK HOME', { y: 290, bg: '#2a8a4a', size: 34 }); }; return F(0.5); },
    years: (t, kk) => { k.only(sn); show(tr, kana); tr.position.x = 0; kana.pose('idle', t); ov = (ctx) => { snow(ctx, t * 2); k.counter(ctx, 'PASSENGERS TODAY', '1', { y: 200 }); }; return k.cam([-1.8, 2.2, 5.6], [0, 1.0, -0.8], 44); },
    twist: (t, kk) => { k.only(sn); hide(tr); kana.visible = kk < 0.5; kana.pose('idle', t); ov = (ctx) => { snow(ctx, t); k.card(ctx, '🎓 MARCH 2016', { y: 200, bg: '#c8a020', size: 36 }); if (kk > 0.5) k.stamp(ctx, 'STATION CLOSED', (kk - 0.5) * 3, 360, 900); }; return F(kk); },
    cta: (t, kk) => { k.only(sn); show(tr, kana); tr.position.x = 0; kana.pose('idle', t); ov = (ctx) => { snow(ctx, t); k.big(ctx, 'SEND THIS TO', { y: 260, size: 56 }); k.big(ctx, 'SOMEONE WHO WENT', { y: 330, size: 48, col: '#ffd23f' }); k.big(ctx, 'TO SCHOOL BY TRAIN', { y: 390, size: 48, col: '#ffd23f' }); }; return k.close(kana, { d: 3.4, side: -0.3 }); },
  };""", potential=10)

g['comedy']('240-hell-customer-service', "Hell Has A Customer Service Line 😈📞", "😈 Hell's customer service: you are caller number 4 billion.\nSend this to someone who is always on hold 📞",
 'Tag the friend who is ALWAYS on hold 👇',
 [('hook', ['Hell has a customer service line.', 'You are caller number four billion.']),
  ('music', ['The hold music is your own ringtone.', 'On loud. Forever.']),
  ('press', ['Press one to complain.', 'Press two to complain louder.']),
  ('agent', ['Finally, someone picks up.', 'It is the person you ghosted.']),
  ('refund', ['You ask for a refund.', 'They give you store credit. For more hell.']),
  ('twist', ['Then, a quick survey.', 'Rate your call from one to ten.', 'Every answer adds a year.']),
  ('cta', ['Send this to someone who is always on hold.'])],
 r"""  // ==================== The higher powers: hell's customer service (owner picked, 16 Nov 2026) ====================
  makeComedy({
    badge: 'THE HIGHER POWERS', badgeCol: '#6a1a1a',
    captions: { keys: { hell: 'r', billion: 'o', ringtone: 'y', forever: 'r', complain: 'o', louder: 'r', ghosted: 'r', refund: 'g', credit: 'o', survey: 'y', year: 'r', hold: 'o' } },
    beats: ({ V }) => {
      const phone = (S, x, z) => { S.box((p) => add(p, [x, 0.95, z]), 0.5, 0.12, 0.35, [30, 30, 36], { bevel: 0.3 }); S.box((p) => add(p, [x, 1.05, z - 0.05]), 0.5, 0.08, 0.1, [200, 30, 30], { bevel: 0.3 }); };
      const desk = (S, x, z) => S.box((p) => add(p, [x, 0.45, z]), 1.4, 0.9, 0.6, [90, 30, 20], { bevel: 0.2 });
      const sinner = (x, z, rot, ex) => ['prisoner', x, z, rot, ex];
      return {
        hook: { set: 'hell', cam: 'mid', shake: V('hook', 'billion'),
          props: (S) => phone(S, 0.6, 0.2),
          cast: [sinner(-0.2, 0.1, 0.3, (t) => ({ arms: [1.9, 0.3], mouth: 'o', eyes: 'wide' }))],
          tags: [[0, 2.45, -0.4, 'HELL HELPLINE', V('hook', 'hell'), 'red'], [0, 0.35, 0.6, 'CALLER #4,000,000,000', V('hook', 'billion'), 'orange', 1.8]], sfx: [['buzz', V('hook', 'billion'), { gain: 0.4 }]] },
        music: { set: 'hell', cam: 'close', shake: V('music', 'loud'),
          cast: [sinner(0, 0.1, 0, (t) => ({ arms: [2.6, 2.6], mouth: 'frown', eyes: 'angry', bob: Math.abs(Math.sin(t * 9)) * 0.05 }))],
          tags: [[0, 2.3, -0.3, '♪ YOUR RINGTONE ♪', V('music', 'ringtone'), 'yellow', 1.4], [0, 0.35, 0.6, 'ON LOUD. FOREVER.', V('music', 'forever'), 'red', 1.5]] },
        press: { set: 'hell', cam: 'mid',
          cast: [sinner(0, 0.1, 0, { arms: [1.6, 0.3], mouth: 'flat', eyes: 'tired' })],
          tags: [[-0.8, 2.3, -0.3, '1 = COMPLAIN', V('press', 'one'), 'orange', 1.2], [0.8, 2.3, -0.3, '2 = LOUDER', V('press', 'louder'), 'red', 1.1]], sfx: [['ding', V('press', 'one'), { f: 'C6', gain: 0.3 }], ['ding', V('press', 'two'), { f: 'E6', gain: 0.3 }]] },
        agent: { set: 'hell', cam: 'wide',
          props: (S) => { desk(S, 0.9, -0.5); phone(S, 0.9, -0.5); },
          cast: [sinner(-0.9, 0.2, 0.6, { arms: [0.4, 0.4], mouth: 'o', eyes: 'wide', sweat: true }), [null, 0.9, -0.9, Math.PI * 0.95, { mouth: 'grin', suit: true }]],
          tags: [[0.9, 2.45, -0.8, 'THE ONE YOU GHOSTED 👻', V('agent', 'ghosted'), 'red', 1.8]], sfx: [['error', V('agent', 'ghosted'), { gain: 0.35 }]] },
        refund: { set: 'hell', cam: 'mid',
          cast: [['devil', 0.6, -0.2, -0.3, (t) => ({ hold: 'pitchfork', arms: [0.4, 1.8], mouth: 'grin' })], sinner(-0.7, 0.2, 0.4, { arms: [1.2, 1.2], mouth: 'o' })],
          tags: [[-0.7, 2.3, -0.3, 'REFUND?', V('refund', 'refund'), 'green'], [0, 0.35, 0.6, 'STORE CREDIT: MORE HELL', V('refund', 'credit'), 'orange', 1.8]] },
        twist: { set: 'hell', cam: 'close', shake: V('twist', 'year'),
          cast: [sinner(0, 0.1, 0, { arms: [2.6, 2.6], mouth: 'o', eyes: 'wide', sweat: true })],
          tags: [[0, 2.35, -0.3, 'RATE US 1-10 ⭐', V('twist', 'rate'), 'yellow', 1.4], [0, 0.35, 0.6, 'EVERY ANSWER: +1 YEAR', V('twist', 'year'), 'red', 1.8]], sfx: [['error', V('twist', 'year'), { gain: 0.4 }]],
          over: (ctx, W, H_) => { ctx.fillStyle = 'rgba(255,40,20,0.10)'; ctx.fillRect(0, 0, W, H_); } },
        cta: { set: 'hell', cam: 'wide',
          cast: [['devil', 0, -0.4, 0, (t) => ({ arms: [2.4, 2.4], mouth: 'grin', bob: Math.abs(Math.sin(t * 5)) * 0.06 })]],
          tags: [[0, 0.35, 0.6, 'SEND TO SOMEONE ON HOLD 📞', V('cta', 'hold'), 'red', 1.9]] },
      };
    },
  });
""", ['hell', 'customerservice', 'onhold', 'darkhumor', 'funny', 'toybricks', 'animation', 'memes', 'relatable'])
print('made', g['OUT'])
