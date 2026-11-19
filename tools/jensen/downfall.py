#!/usr/bin/env python3
"""Toy channel: "Jensen's Downfall", 7 parts, darkest humour (owner, 15 Nov 2026: "Use darkest humour create these reel! And start posting them").
Reported facts only. The woman is never named or shown. Spying and smuggling are always "reported"/"alleged", with the denials.
No jokes about the affair, his wife or family. Only real quotes: his memo (reported) and Trump's "legend".
python3 tools/jensen/downfall.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'gen.py')).read().split('exec(open(')[0]
exec(src)  # VOICE, PRE, ROOT
NV = lambda x: x.replace('#8fd400', '#76b900').replace('#4adf1a', '#76b900')
PRE = NV(PRE)
SETS = NV(open(os.path.join(HERE, 'parts.py')).read().split('SETS = r"""')[1].split('"""')[0])
NOTE = '\n\nReported facts and allegations, nothing proven. Not financial advice.'
TAGS = ['jensenhuang', 'nvidia', 'truestory', 'darkhumor', 'business', 'news', '3danimation', 'tech']
SRC = {
 'wiki': 'Wikipedia, "Jensen Huang spying scandal" (accessed 15 Nov 2026)',
 'bbg': 'Bloomberg, "US believes woman close to Nvidia CEO was a China spy, NYT says" (7 Nov 2026)',
 'nbc': 'NBC News, "Nvidia board opens investigation into CEO Jensen Huang" (8 Nov 2026)',
 'memo': 'NVIDIA Newsroom, "A Message to Our Company" (8 Nov 2026)',
 'fortune_ms': 'Fortune, "Inside the $7.5 billion Megaspeed chip network" (11 Nov 2026), citing The Information',
 'dt': 'Digital Trends, "FBI looks into Nvidia CEO\'s alleged spy affair as report claims $7.5 billion in smuggled chips to China" (Nov 2026)',
 'toms': 'Tom\'s Hardware, "Mass smuggling of Nvidia AI GPUs could be the underlying cause of Jensen Huang\'s departure, analysts claim" (Nov 2026)',
 'abc': 'ABC News, "Timeline: The stunning fall of powerful Nvidia CEO Jensen Huang" (Nov 2026)',
 'fortune_d': 'Fortune, "Jensen Huang, Nvidia and the $5.7 trillion downfall" (14 Nov 2026)',
 'cbs': 'CBS News, "Nvidia, Jensen Huang hit with shareholder lawsuit" (Nov 2026): Kistenmacher proposed class action, N.D. Cal. San Jose, filed 9 Nov 2026',
 'cm': 'Carrier Management (13 Nov 2026): Nvidia close 9 Nov $178.67 (-4.27%), 25.3% below the 6 Oct record close of $239.24; about $190 billion lost that day',
 'cnbc': 'CNBC live updates (12 Nov 2026): board accepted Huang\'s resignation 11 Nov, effective immediately; CFO Colette Kress named interim CEO; Trump called him "a legend"; Q3 results 17 Nov; House committee chairs request a closed-door briefing 18 Nov',
}
def S(*k): return [SRC[x] for x in k]


SIMPLE = {
 '216-downfall-1-couldnt-fall': {
  'hook': "Reform school. Dishwasher at Denny's. 30 days from going broke. Nothing could kill this man. Then came one memo.",
  'rise': 'The kid from the reform school built Nvidia. Its chips run almost every AI on Earth.',
  'money': 'By 2025, Nvidia was the first company ever worth 5 trillion dollars. Bigger than whole countries. Some countries had fewer chips than his office.',
  'jacket': 'Black leather jacket. Every stage. Crowds screamed like it was a rock show. It was a spreadsheet.',
  'fan': 'Even the President was a fan. Later, he called him a legend. Nice word. People usually say it at funerals.',
  'peak': "On October 6th 2026, Nvidia's stock hit its highest price ever. 239 dollars.",
  'cliff': 'It never came back. A month later, a secret memo reached the White House. Part 2 is next.'},
 '217-downfall-2-the-memo': {
  'hook': 'US spies say his close friend worked for China. China says that is nonsense. His own company says, we will check.',
  'memo': "News reports say US spies believe China's spy agency had recruited her. And they warned the White House in a secret memo.",
  'deny': 'China says there is no proof. Singapore says it never checked her. Nothing has been proven.',
  'irony': 'The most protected chips on Earth. Bans. Locked factories. Guards. And the weak spot, they claim, was not a hacker. It was a friend.'},
 '218-downfall-3-chips-walked-out': {
  'route': 'The report says the chips went through Megaspeed in Singapore, and a partner company in Malaysia. About 240,000 chips.',
  'where': 'Some of them reportedly ended up at big Chinese tech companies. The exact companies the ban was made for.',
  'joke': 'These chips were built to learn. Looks like they learned how to cross borders.',
  'deny': 'Megaspeed says it did not smuggle anything. US investigators are reportedly looking into it. Nothing has been proven.',
  'twist': 'And who fought hardest in America against those chip bans? Jensen Huang.'},
 '219-downfall-4-the-email': {
  'board': "The same day, his own company's board started an investigation. Into him. With one of the toughest law firms in America.",
  'memo': 'In the email, he said he had cheated on his wife, and that he was deeply sorry.',
  'denial': "He also said he never put America's safety or company secrets at risk. The board said it saw no reason to think he did.",
  'joke': '33 years building a company so rich, it could hire the best lawyers in America to investigate its own founder.'},
 '220-downfall-5-190-billion': {
  'drop': 'On November 9th, the stock fell more than 4 percent, to about 179 dollars. A quarter below its record.',
  'compare': '190 billion dollars. That is more than most companies on Earth are worth. Gone before dinner.',
  'second': 'The next day, the chip smuggling report came out. The stock fell again. Every gain of 2026, gone.',
  'bagholder': "Somewhere, a man who bought at the top still calls it a long term investment. Very long. Maybe his grandkids' problem."},
 '221-downfall-6-effective-immediately': {
  'board': 'On November 11th, the board accepted his resignation. CEO. President. Board member. All of it. Gone in one press release.',
  'kress': "The next day, the company's money chief, Colette Kress, became the temporary boss. From counting the money, to running it.",
  'chair': 'The leather jacket. On an empty chair. The most famous jacket in tech, now looking for a job.',
  'legend': 'The President called him a legend. Nice word. You mostly hear it at funerals.'},
 '222-downfall-7-congress': {
  'results': 'On November 17th, Nvidia shares its first results without him. Wall Street will read every number like a will.',
  'congress': 'The next day, three top US lawmakers want him at a private meeting. No cameras. No leather jacket stage.',
  'voice': 'Experts say Nvidia just lost its loudest voice against chip bans. In Washington, silence is very expensive.',
  'fair': 'Remember. These are news reports and claims. Nothing is proven, and he says he never put security at risk.',
  'comment': 'So. Was he set up, or was it his own fault? Comment.',
  'loop': "Because once, it was reform school. Dishwasher at Denny's. 30 days from going broke. Nothing could kill him."},
}
CAPS = {
 '217-downfall-2-the-memo': "A businesswoman close to Jensen Huang ran a Singapore company that bought lots of Nvidia chips. News reports say US spies believe China's spy agency recruited her, and warned the White House. China and Singapore deny it. Nothing is proven.\nPart 2/7 of Jensen's Downfall 👇",
 '218-downfall-3-chips-walked-out': "A report says about 240,000 banned Nvidia chips, worth about $7.5 billion, went through Megaspeed and a partner company in Malaysia. Some reportedly reached big Chinese tech companies. Megaspeed says it did not smuggle anything. US investigators are reportedly looking into it.\nPart 3/7 of Jensen's Downfall 👇",
 '219-downfall-4-the-email': "8 November 2026: Nvidia's board started an investigation into Jensen Huang and hired a top law firm. The same day, his email to staff said he cheated on his wife and was deeply sorry. He said he never put security or company secrets at risk, and the board said it saw no reason to think he did.\nPart 4/7 of Jensen's Downfall 👇",
 '221-downfall-6-effective-immediately': "11 November 2026: Nvidia's board accepted Jensen Huang's resignation as CEO, president and board member, starting right away. The next day the money chief, Colette Kress, became the temporary boss. No official reason was given and the investigation goes on. The President called him \"a legend\".\nPart 6/7 of Jensen's Downfall 👇",
 '222-downfall-7-congress': "Nvidia shares its first results without Jensen Huang on 17 November 2026. The next day, three top US lawmakers want him at a private meeting. Experts say Nvidia lost its loudest voice against chip bans. Everything here is from news reports; nothing is proven, and he says he never put security at risk.\nFinal part of Jensen's Downfall. Set up, or his own fault? 👇",
}
exec(open(os.path.join(HERE, 'diagrams.py')).read())  # DIAG, ADD, SAY, SHOTS
def build(id, title, caption, comment, sources, lines, js, part, potential=10):
    for sh, txt in SAY.get(id, {}).items(): SIMPLE.setdefault(id, {})[sh] = txt
    for after, sh, txt in ADD.get(id, []):
        i = [x[0] for x in lines].index(after); lines = lines[:i + 1] + [(sh, txt)] + lines[i + 1:]
    if id in SHOTS: head, tail = js.rsplit('};', 1); js = head + SHOTS[id] + '  };' + tail
    js = DIAG + js
    ov_ = SIMPLE.get(id, {}); lines = [(x[0], ov_[x[0]]) if x[0] in ov_ else x for x in lines]; caption = CAPS2.get(id, CAPS.get(id, caption))
    d = os.path.join(ROOT, id); os.makedirs(d, exist_ok=True)
    json.dump({'lines': [{'shot': x[0], 'cap': (x[2] if len(x) > 2 else x[1]), 'say': x[1]} for x in lines]}, open(f'{d}/script.json', 'w'), indent=1, ensure_ascii=False)
    json.dump(VOICE, open(f'{d}/voice.json', 'w'))
    json.dump({'title': title, 'caption': caption + NOTE, 'hashtags': TAGS, 'first_comment': comment, 'cover_t': 1.2, 'format': 'cinestory3d', 'kind': 'truestory',
               'series': 'jensen-downfall', 'part': part, 'of': 7, 'potential': potential, 'sources': sources}, open(f'{d}/meta.json', 'w'), indent=1, ensure_ascii=False)
    open(f'{d}/reel.js', 'w').write(f"// {id} Toy channel: \"Jensen's Downfall\" part {part}/7, darkest humour, reported facts only (owner, 15 Nov 2026). Toy people, Nvidia green lighting and logo (news commentary), the woman is never shown.\nSTORY((k) => {{{PRE}{SETS}{EXTRA}{js}\n  return {{ shots, over: (ctx) => {{ if (ov) ov(ctx); ov = null; nvBug(ctx); }} }};\n}}, {{ assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple'] }});\n")
    print(id, sum(len(x[1].split()) for x in lines), 'words')

# shared props + overlays for the series
EXTRA = r"""
  // ---- Nvidia look: the green eye logo (drawn), green light in every set, a green grade and a small corner badge ----
  const NVG = '#76b900';
  const nvLogo = (c, x, y, s, word = true) => { c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = NVG; c.beginPath(); c.moveTo(0, 0); c.lineTo(120, 0); c.lineTo(120, 100); c.lineTo(0, 100); c.closePath(); c.fill();
    c.strokeStyle = '#ffffff'; c.lineCap = 'round'; c.lineWidth = 11; c.beginPath(); c.ellipse(50, 50, 40, 27, 0, Math.PI * 0.15, Math.PI * 1.7); c.stroke(); c.lineWidth = 9; c.beginPath(); c.ellipse(54, 50, 24, 15, 0, Math.PI * 1.1, Math.PI * 2.3); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(56, 50, 8, 6, 0, 0, 7); c.fill();
    c.fillStyle = '#000'; c.fillRect(0, 0, 18, 100);
    if (word) { c.fillStyle = '#ffffff'; c.font = '900 italic 64px Arial, sans-serif'; c.textBaseline = 'middle'; c.fillText('NVIDIA', 140, 54); } c.restore(); };
  const nvTex = (() => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const c = cv.getContext('2d'); c.fillStyle = '#050605'; c.fillRect(0, 0, 1024, 256); nvLogo(c, 120, 28, 2.0); const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; return tx; })();
  const nvSign = (w = 2.4) => { const m = new T.Mesh(new T.PlaneGeometry(w, w / 4), new T.MeshStandardMaterial({ map: nvTex, emissive: '#ffffff', emissiveMap: nvTex, emissiveIntensity: 1.1 })); return m; };
  const nvSmall = (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const c = cv.getContext('2d'); c.fillStyle = '#0a0a0a'; c.fillRect(0, 0, 256, 256); nvLogo(c, 38, 60, 1.5, false); const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; return tx; })();
  { const sg = nvSign(1.5); sg.position.set(0, 1.75, -2.94); stage.add(sg); 
    [school, diner, office, street, stage, roof].forEach((pl) => { pl.traverse((o) => { if (o.isLight && !o.userData.nv) o.intensity *= 0.85; });
      [[-2.4, 2.4, 1.2, 1.4], [2.4, 1.2, -1.8, 1.2]].forEach(([x, y, z, i]) => { const L = new T.PointLight(NVG, i, 9); L.userData.nv = 1; L.position.set(x, y, z); pl.add(L); });
      const rim = new T.SpotLight(NVG, 3.5, 14, 0.5, 0.7, 1.2); rim.userData.nv = 1; rim.position.set(0, 4.2, -3.5); rim.target.position.set(0, 0.8, 0.5); pl.add(rim); pl.add(rim.target); }); }
  const nvGrade = (ctx) => { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(118,185,0,0.22)'; ctx.fillRect(0, 0, 720, 1280); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,170,140,1)'; ctx.fillRect(0, 0, 720, 1280); ctx.globalCompositeOperation = 'source-over'; const v = ctx.createRadialGradient(360, 600, 260, 360, 640, 820); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,8,0,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, 720, 1280);
    const g = ctx.createLinearGradient(0, 900, 0, 1280); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,30,0,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 900, 720, 380); ctx.restore(); };
  const nvBug = (ctx) => { ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(500, 1180, 196, 58, 14); ctx.fill(); nvLogo(ctx, 512, 1191, 0.36); ctx.restore(); };
  const RED = '#e8202a', DARK = '#0c0d10';
  const jacket = (o = {}) => J(Object.assign({ top: '#111114', bottom: '#1c1c22' }, o));
  // the stock line: real shape (up to the 6 Oct record, then down), drawn to fraction u
  const PTS = [[0, 0.15], [0.12, 0.22], [0.25, 0.3], [0.38, 0.42], [0.5, 0.55], [0.6, 0.7], [0.68, 0.95], [0.74, 0.86], [0.8, 0.78], [0.86, 0.72], [0.9, 0.62], [0.95, 0.55], [1, 0.47]];
  const stock = (ctx, u, o = {}) => { const x0 = 80, y0 = o.y || 820, W = 560, H = o.h || 360; ctx.save(); ctx.fillStyle = 'rgba(6,8,12,0.78)'; ctx.beginPath(); ctx.roundRect(x0 - 30, y0 - H - 40, W + 60, H + 90, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x0, y0 - H * i / 4); ctx.lineTo(x0 + W, y0 - H * i / 4); ctx.stroke(); }
    const n = Math.max(1, u * (PTS.length - 1)); ctx.lineWidth = 9; ctx.lineJoin = ctx.lineCap = 'round';
    for (let i = 0; i < Math.min(PTS.length - 1, Math.ceil(n)); i++) { const f = Math.min(1, n - i), a = PTS[i], b = PTS[i + 1]; ctx.strokeStyle = b[1] < a[1] ? '#ff3a3a' : '#8fd400'; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.moveTo(x0 + a[0] * W, y0 - a[1] * H); ctx.lineTo(x0 + (a[0] + (b[0] - a[0]) * f) * W, y0 - (a[1] + (b[1] - a[1]) * f) * H); ctx.stroke(); }
    ctx.shadowBlur = 0; if (o.peak && u > 0.55) { ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x0 + 0.68 * W, y0 - 0.95 * H, 12, 0, 7); ctx.fill(); ctx.font = '900 26px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(o.peak, x0 + 0.68 * W, y0 - 0.95 * H - 26); }
    if (o.label) { ctx.fillStyle = '#fff'; ctx.font = '900 28px Nunito, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(o.label, x0, y0 - H - 6); } ctx.restore(); };
  // red-string board: places and things only, never a person
  const board = (ctx, t, u, notes) => { ctx.save(); ctx.fillStyle = 'rgba(60,40,24,0.92)'; ctx.fillRect(60, 300, 600, 640); const P2 = notes.map((n, i) => [130 + (i % 2) * 300 + (i % 3) * 30, 380 + Math.floor(i / 2) * 200]);
    ctx.strokeStyle = '#e8202a'; ctx.lineWidth = 4; for (let i = 1; i < P2.length; i++) { if (u < i / P2.length) break; ctx.beginPath(); ctx.moveTo(P2[i - 1][0] + 90, P2[i - 1][1] + 40); ctx.lineTo(P2[i][0] + 90, P2[i][1] + 40); ctx.stroke(); }
    notes.forEach((n, i) => { if (u < i / notes.length) return; const [x, y] = P2[i]; ctx.save(); ctx.translate(x + 90, y + 40); ctx.rotate(Math.sin(i * 3.1) * 0.08); ctx.fillStyle = i % 2 ? '#f4e9a8' : '#e9e1cc'; ctx.fillRect(-100, -50, 200, 100);
      ctx.fillStyle = '#1a1a1a'; ctx.font = '900 26px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, 0, 0); ctx.fillStyle = '#e8202a'; ctx.beginPath(); ctx.arc(0, -42, 8, 0, 7); ctx.fill(); ctx.restore(); });
    ctx.restore(); };
  // an email on a toy laptop screen
  const mail = (ctx, u, from, subj, body) => { if (u <= 0) return; ctx.save(); const e = Math.min(1, u * 3); ctx.globalAlpha = e; ctx.translate(0, (1 - e) * 60); ctx.fillStyle = '#f2f4f7'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(70, 300, 580, 520, 22); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#2a8a2a'; ctx.fillRect(70, 300, 580, 70); ctx.fillStyle = '#fff'; ctx.font = '900 28px Nunito, sans-serif'; ctx.fillText('✉  ' + from, 96, 345); ctx.fillStyle = '#1a1d22'; ctx.font = '900 32px Nunito, sans-serif'; ctx.fillText(subj, 96, 425);
    ctx.font = '700 28px Nunito, sans-serif'; ctx.fillStyle = '#3a3d44'; body.forEach((l, i) => ctx.fillText(l, 96, 490 + i * 50)); ctx.restore(); };
  // a tombstone for whatever died this week
  const grave = (ctx, u, a, b) => { if (u <= 0) return; ctx.save(); const e = Math.min(1, u * 2.5); ctx.translate(360, 760 + (1 - e) * 500); ctx.fillStyle = '#6a6e76'; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(-190, 200); ctx.lineTo(-190, -120); ctx.arc(0, -120, 190, PI, 0); ctx.lineTo(190, 200); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#2a2d33'; ctx.font = '900 44px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('R.I.P.', 0, -150); ctx.font = '900 34px Georgia, serif'; ctx.fillText(a, 0, -70); ctx.font = '700 28px Georgia, serif'; ctx.fillText(b, 0, -20); ctx.restore(); };
  // 3D: a boardroom table, an empty chair with the jacket, a briefcase, chip crates
  const boardroom = new T.Group(); office.add(boardroom); { const tb = new T.Mesh(new T.BoxGeometry(3.2, 0.08, 1.1), k.M('#2a1c14', 0.35, 0.1)); tb.position.set(0, 0.76, -0.6); tb.castShadow = tb.receiveShadow = true; boardroom.add(tb); const lg = new T.Mesh(new T.BoxGeometry(2.6, 0.72, 0.5), k.M('#1a120c', 0.5)); lg.position.set(0, 0.36, -0.6); boardroom.add(lg); }
  const suits = [0, 1, 2, 3, 4, 5].map((i) => k.add(J({ top: '#22242a', bottom: '#22242a', hair: ['#a0a0a8', '#3a2a1a', '#d8c8a0', '#141010', '#7a5a3a', '#c0c0c0'][i], glasses: i % 2 ? '#1a1a1a' : undefined, h: 1.72 + (i % 3) * 0.04 }), i < 3 ? [-1.0 + i * 1.0, 0, -1.45] : [i === 3 ? -2.0 : 2.0, 0, -0.6], i < 3 ? 0 : (i === 3 ? PI / 2 : -PI / 2), boardroom)); suits[5].visible = false;
  const chair = new T.Group(); stage.add(chair); { const s = new T.Mesh(new T.BoxGeometry(0.6, 0.08, 0.6), k.M('#d8dade', 0.4)); s.position.y = 0.5; chair.add(s); const b = new T.Mesh(new T.BoxGeometry(0.6, 0.8, 0.08), k.M('#d8dade', 0.4)); b.position.set(0, 0.92, -0.28); chair.add(b);
    [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]].forEach(([x, z]) => { const l = new T.Mesh(new T.CylinderGeometry(0.025, 0.025, 0.5, 8), k.M('#9aa0a8', 0.3, 0.8)); l.position.set(x, 0.25, z); chair.add(l); });
    const jk = new T.Mesh(new T.BoxGeometry(0.56, 0.62, 0.14), k.M('#0a0a0c', 0.25, 0.2)); jk.position.set(0, 0.98, -0.16); jk.rotation.x = -0.12; chair.add(jk); [-1, 1].forEach((sx) => { const sl = new T.Mesh(new T.CylinderGeometry(0.07, 0.06, 0.6, 10), k.M('#0a0a0c', 0.25, 0.2)); sl.position.set(sx * 0.34, 0.8, -0.12); sl.rotation.z = sx * 0.15; chair.add(sl); }); }
  chair.position.set(0, 0, 0.4); chair.visible = false; { const cs = new T.SpotLight('#ffffff', 4, 8, 0.35, 0.5, 1.2); cs.position.set(0.6, 3.6, 2.4); cs.target = chair; chair.add(cs); }
  const brief = new T.Group(); { const b = new T.Mesh(new T.BoxGeometry(0.55, 0.38, 0.14), k.M('#2a1a10', 0.4, 0.2)); brief.add(b); const h = new T.Mesh(new T.TorusGeometry(0.08, 0.018, 8, 16, PI), k.M('#c8a040', 0.3, 0.9)); h.position.y = 0.19; brief.add(h); } brief.position.set(0, 0.19, 0.6); street.add(brief);
  const crates = []; for (let i = 0; i < 12; i++) { const c = new T.Group(); const bx = new T.Mesh(new T.BoxGeometry(0.5, 0.4, 0.5), k.M('#a07a4a', 0.7)); bx.castShadow = true; c.add(bx); const cp = chip(0.7); cp.position.y = 0.21; c.add(cp); const dec = new T.Mesh(new T.PlaneGeometry(0.34, 0.34), new T.MeshStandardMaterial({ map: nvSmall })); dec.position.set(0, 0, 0.252); c.add(dec); c.position.set(-0.6 + (i % 2) * 1.2, 0.2, 6 - i * 1.1); street.add(c); crates.push(c); }
  const gate = new T.Group(); { const bar = new T.Mesh(new T.BoxGeometry(3.2, 0.12, 0.12), k.M('#e8202a', 0.4)); bar.position.y = 1.0; gate.add(bar); [-1.6, 1.6].forEach((x) => { const p = new T.Mesh(new T.BoxGeometry(0.16, 1.1, 0.16), k.M('#f2f2f2', 0.4)); p.position.set(x, 0.55, 0); gate.add(p); }); } gate.position.set(0, 0, -1.5); street.add(gate);
  const allStage = () => { chair.visible = false; stage.userData.bigc.visible = true; };
"""

PARTS = []
def part(*a, **kw): PARTS.append((a, kw))

# ---------------- PART 1 ----------------
part('216-downfall-1-couldnt-fall', "Nothing could kill this man. Then came one memo 💀 Jensen's Downfall 1/7",
 "Reform school. Denny's dishwasher. A company 30 days from death. He survived all of it and built the biggest chip company on Earth. Then the stock hit its record on 6 October 2026 and never came back.\nPart 1/7 of Jensen's Downfall. Follow for part 2 👇",
 "Part 2: the memo that started everything 🕵️ Follow so you don't miss it",
 ['Wikipedia, "Jensen Huang" (reform school in Kentucky, Denny\'s, Nvidia founded 1993)', 'Reuters / AP: Nvidia first company worth $5 trillion (29 October 2025)', SRC['cm'], SRC['wiki']],
 [('hook', 'Reform school. Denny\'s dishwasher. Thirty days from bankruptcy. Nothing could kill this man. Then came one memo.', "Reform school. Denny's dishwasher. 30 days from bankruptcy. Nothing could kill this man. Then came one memo."),
  ('promise', 'This is Jensen\'s Downfall. Part one. Enjoy the top. It does not last.', "This is Jensen's Downfall. Part 1. Enjoy the top. It does not last."),
  ('rise', 'The kid from the reform school built Nvidia. The chips inside almost every AI on Earth.'),
  ('money', 'By 2025 it was the first company ever worth five trillion dollars. More than whole countries. Some countries had fewer chips than his office.', 'By 2025 it was the first company ever worth 5 trillion dollars. More than whole countries. Some countries had fewer chips than his office.'),
  ('jacket', 'Black leather jacket. Every stage. Crowds screamed like it was a rock concert. It was a spreadsheet.'),
  ('fan', 'Even the President was a fan. Later, he would call him a legend. Which is nice. People usually say that at funerals.'),
  ('peak', 'On October sixth 2026, Nvidia stock hit its highest price ever. Two hundred and thirty nine dollars.', 'On October 6th 2026, Nvidia stock hit its highest price ever. 239 dollars.'),
  ('cliff', 'It never came back. A month later, a memo reached the White House. Part two is next.', 'It never came back. A month later, a memo reached the White House. Part 2 is next.')],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.6], 0, stage); const kid = k.add(J({ top: '#3a78d8', bottom: '#2a2f3a', h: 1.15 }), [0, 0, 0], 0.2, school); const big1 = k.add(J({ top: '#5a6470', bottom: '#2a2a30', h: 1.8 }), [-1.1, 0, -1.1], 0.6, school);
  const fans = [0, 1, 2, 3, 4, 5, 6].map((i) => k.add(J({ top: ['#c8202a', '#3a8a4a', '#6a5aa8', '#e8a03a', '#3ab0c8', '#e8e0c8', '#2a5aaa'][i], bottom: '#2a2f3a', h: 1.6 + (i % 3) * 0.06 }), [-1.8 + i * 0.6, 0, 2.2 + (i % 2) * 0.4], PI, stage));
  const pile = []; for (let i = 0; i < 14; i++) { const c = chip(0.9); c.position.set(-1.2 + (i % 4) * 0.8, 0.9 + Math.floor(i / 4) * 0.25, -0.6 + (i % 3) * 0.2); office.add(c); pile.push(c); }
  const shots = {
    hook: (t, kk) => { k.only(school); kid.pose('idle', t); big1.pose('talk', t); ov = (ctx) => { k.hookText(ctx, 'NOTHING COULD KILL HIM.\nTHEN CAME *ONE MEMO*.'); if (kk > 0.6) k.stamp(ctx, 'CLASSIFIED', (kk - 0.6) * 3, 360, 1000); k.vignette(ctx, 0.55); }; return k.cam([1.6 - kk * 0.6, 1.1, 2.8 - kk * 0.6], [0, 0.7, -0.5], 44); },
    promise: (t, kk) => { k.only(stage); allStage(); hide(...fans); jh.pose('idle', t); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 1/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'ENJOY THE TOP', { y: 560, size: 76 }); if (kk > 0.6) k.card(ctx, 'IT DOES NOT LAST ☠️', { y: 680, bg: DARK, size: 34 }); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    rise: (t, kk) => { k.only(school); kid.pose('walk', t); k.walk(kid, [-1, 0, 1.2], [1, 0, -0.6], kk, 'walk', t); big1.pose('idle', t); ov = (ctx) => { k.card(ctx, 'REFORM SCHOOL KID →', { y: 200, bg: DARK, size: 34 }); if (kk > 0.45) { k.big(ctx, 'NVIDIA', { y: 330, size: 96, col: '#8fd400' }); } }; return k.cam([2.0, 1.3, 2.8], [kid.position.x, 0.7, kid.position.z], 44); },
    money: (t, kk) => { k.only(office); hide(boardroom); pile.forEach((c, i) => { c.visible = kk > i / 18; c.rotation.y = t + i; }); ov = (ctx) => { k.counter(ctx, 'COMPANY VALUE', `$${(1 + Math.min(1, kk * 1.4) * 4).toFixed(1)} TRILLION`, { y: 200 }); if (kk > 0.6) k.card(ctx, 'BIGGER THAN COUNTRIES 🌍', { y: 330, bg: '#2a8a2a', size: 32 }); }; return k.cam([0, 2.2, 3.6 - kk * 0.6], [0, 1.0, -0.4], 46); },
    jacket: (t, kk) => { k.only(stage); allStage(); show(...fans); jh.pose(kk < 0.5 ? 'talk' : 'point', t); fans.forEach((f, i) => f.pose(i % 2 ? 'dance' : 'jump', t + i)); ov = (ctx) => { k.card(ctx, 'ROCK STAR 🎸', { y: 200, bg: '#6a2aa8', size: 38 }); if (kk > 0.5) k.card(ctx, '…WITH A SPREADSHEET 📊', { y: 290, bg: DARK, size: 34 }); }; return k.cam([1.8 - kk, 2.6, 6.2], [0, 1.1, 0.4], 46); },
    fan: (t, kk) => { k.only(stage); allStage(); hide(...fans); jh.pose('idle', t); ov = (ctx) => { k.card(ctx, 'THE PRESIDENT: A FAN 🇺🇸', { y: 200, bg: '#2a5aaa', size: 34 }); if (kk > 0.35) k.card(ctx, 'LATER: "A LEGEND"', { y: 290, bg: DARK, size: 34 }); if (kk > 0.65) grave(ctx, (kk - 0.65) * 3, 'A LEGEND', 'said at funerals'); }; return k.close(jh, { d: 3.4, side: 0.3 }); },
    peak: (t, kk) => { k.only(stage); allStage(); hide(...fans); jh.pose('celebrate', t); ov = (ctx) => { stock(ctx, Math.min(0.55, kk * 0.8), { label: 'NVIDIA STOCK', peak: '$239 · 6 OCT' }); if (kk > 0.6) k.card(ctx, 'ALL-TIME HIGH 🏆', { y: 200, bg: '#2a8a2a', size: 36 }); }; return k.cam([1.2, 1.5, 3.8], [0, 1.2, 0.6], 44); },
    cliff: (t, kk) => { k.only(stage); allStage(); hide(...fans); jh.pose('idle', t); stage.userData.bigc.rotation.y = t * 0.3; ov = (ctx) => { k.tint(ctx, RED, 0.1 + 0.06 * Math.sin(t * 8)); stock(ctx, 0.55 + kk * 0.45, { label: 'NVIDIA STOCK', peak: '$239' }); if (kk > 0.35) k.card(ctx, 'IT NEVER CAME BACK', { y: 200, bg: RED, size: 36 }); if (kk > 0.7) k.card(ctx, 'PART 2 NEXT 👀', { y: 1000, bg: DARK, size: 38 }); k.vignette(ctx, 0.6); }; return k.cam([0.8, 1.6, 3.6 + kk], [0, 1.1, 0.6], 44); },
  };""", part=1)

# ---------------- PART 2 ----------------
part('217-downfall-2-the-memo', "US spies say his close friend worked for China. China says nonsense 🕵️ Jensen's Downfall 2/7",
 "A businesswoman close to Jensen Huang ran a Singapore company that bought huge amounts of Nvidia chips. Reports say US intelligence concluded she was recruited by China's spy agency and warned the White House. China and Singapore deny it. Nothing is proven.\nPart 2/7 of Jensen's Downfall 👇",
 "Part 3: 7.5 billion dollars of chips went missing 📦 Follow for it",
 S('bbg', 'wiki', 'nbc', 'abc'),
 [('hook', 'US spies say his close friend worked for China\'s spy agency. China says nonsense. His board says, we will check.', "US spies say his close friend worked for China's spy agency. China says nonsense. His board says, we will check."),
  ('promise', 'Jensen\'s Downfall. Part two. The memo.', "Jensen's Downfall. Part 2. The memo."),
  ('company', 'She ran a company in Singapore called Megaspeed. It bought Nvidia chips. A lot of Nvidia chips.'),
  ('memo', 'According to reports, US intelligence concluded she had been recruited by China\'s spy agency. And sent the White House a memo about it.', "According to reports, US intelligence concluded she had been recruited by China's spy agency. And sent the White House a memo about it."),
  ('deny', 'China called it unsubstantiated. Singapore said it never investigated her. Nothing has been proven.'),
  ('irony', 'The most guarded chips on Earth. Export bans. Locked factories. And the alleged weak spot was not a hacker. It was a friend.'),
  ('rules', 'We will not name her, and we will not show her. That is not respect. That is our lawyer, sweating.'),
  ('cliff', 'Then someone started counting the chips. And the numbers did not add up. Part three is next.', 'Then someone started counting the chips. And the numbers did not add up. Part 3 is next.')],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.6], 0, stage); const law = k.add(J({ top: '#22242a', bottom: '#22242a', hair: '#a0a0a8', glasses: '#1a1a1a' }), [0, 0, 0.6], 0, stage);
  const mon = k.monitors(3, 2, { glow: '#ff3a3a' }); mon.position.set(0, 0, -2.2); office.add(mon);
  const paintMon = (t, txt) => mon.scr.forEach((s, i) => { const c = s.cv.getContext('2d'); c.fillStyle = (Math.floor(t * 2 + i) % 2) ? '#300808' : '#1a0404'; c.fillRect(0, 0, 160, 96); c.fillStyle = '#ff4a4a'; c.font = '900 20px monospace'; c.textAlign = 'center'; c.fillText(txt[i % txt.length], 80, 56); s.tx.needsUpdate = true; });
  const shots = {
    hook: (t, kk) => { k.only(office); show(mon); hide(boardroom); paintMon(t, ['TOP SECRET', 'MEMO', 'CHINA?', 'CHIPS', 'WHITE HOUSE', '???']); ov = (ctx) => { k.hookText(ctx, 'US SPIES: HIS FRIEND\nWORKED FOR *CHINA*.'); if (kk > 0.45) k.card(ctx, 'CHINA: "NONSENSE"', { y: 860, bg: DARK, size: 34 }); if (kk > 0.7) k.card(ctx, 'HIS BOARD: "WE\'LL CHECK"', { y: 950, bg: RED, size: 34 }); k.vignette(ctx, 0.6); }; return k.cam([0, 1.4, 2.6 - kk * 0.6], [0, 1.0, -2.2], 44); },
    promise: (t, kk) => { k.only(stage); allStage(); show(jh); hide(law); jh.pose('idle', t); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 2/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'THE MEMO', { y: 580, size: 96 }); k.rec(ctx, t, 'CLASSIFIED'); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    company: (t, kk) => { k.only(street); show(brief); hide(gate, ...crates); brief.rotation.y = t * 0.6; brief.position.y = 0.19 + Math.abs(Math.sin(t * 2)) * 0.05; ov = (ctx) => { k.card(ctx, 'SINGAPORE 🇸🇬 · "MEGASPEED"', { y: 200, bg: DARK, size: 32 }); k.counter(ctx, 'NVIDIA CHIPS BOUGHT', kk < 0.5 ? 'A LOT' : 'A LOT. A LOT.', { y: 330 }); }; return k.cam([1.2, 0.9, 2.2 - kk * 0.5], [0, 0.3, 0.6], 40); },
    memo: (t, kk) => { k.only(office); show(mon); hide(boardroom); paintMon(t, ['RECRUITED?', 'MSS', 'MEMO', 'WHITE HOUSE', 'REPORTED', 'ALLEGED']); ov = (ctx) => { k.file(ctx, '0611', 'MEMO: WHITE HOUSE', ['SUBJECT: A CLOSE FRIEND', 'CLAIM: RECRUITED BY', "CHINA'S SPY AGENCY", '', '(REPORTED, NOT PROVEN)'], Math.min(1, kk * 2), { y: 640 }); k.stamp(ctx, 'ALLEGED', (kk - 0.5) * 2, 360, 1060); }; return k.cam([0.3, 1.3, 2.4], [0, 1.0, -2.2], 44); },
    deny: (t, kk) => { k.only(street); show(gate); hide(brief, ...crates); ov = (ctx) => { k.card(ctx, 'CHINA: "NO PROOF" ✗', { y: 200, bg: RED, size: 32 }); if (kk > 0.3) k.card(ctx, 'SINGAPORE: "NEVER CHECKED HER"', { y: 290, bg: DARK, size: 28 }); if (kk > 0.6) k.card(ctx, 'PROOF: NONE (YET)', { y: 380, bg: '#2a5aaa', size: 32 }); }; return k.cam([2.4, 1.6, 2.4 - kk], [0, 0.8, -1.5], 44); },
    irony: (t, kk) => { k.only(stage); allStage(); hide(jh, law); stage.userData.bigc.rotation.y = t; ov = (ctx) => { ['🔒 EXPORT BANS', '🔒 LOCKED FACTORIES', '🔒 GUARDS'].forEach((s, i) => { if (kk > i * 0.15) k.card(ctx, s, { y: 200 + i * 86, bg: '#1a1d22', size: 32 }); }); if (kk > 0.6) k.card(ctx, 'ALLEGED WEAK SPOT: A FRIEND', { y: 1000, bg: RED, size: 32 }); }; return k.cam([0, 1.4, 3.2 - kk * 0.8], [0, 1.0, -1.4], 44); },
    rules: (t, kk) => { k.only(stage); allStage(); show(law); hide(jh); law.pose('talk', t); ov = (ctx) => { k.card(ctx, 'NO NAME. NO FACE.', { y: 200, bg: DARK, size: 38 }); if (kk > 0.4) k.card(ctx, 'OUR LAWYER: 😰💦', { y: 290, bg: '#c8a020', size: 38 }); }; return k.close(law, { d: 3.4, side: 0.4 }); },
    cliff: (t, kk) => { k.only(street); show(...crates); hide(brief, gate); crates.forEach((c, i) => { c.visible = kk > i / 14; c.rotation.y = Math.sin(t + i) * 0.2; }); ov = (ctx) => { k.counter(ctx, 'CHIPS COUNTED', `${Math.round(kk * 240000).toLocaleString('en-US')}`, { y: 200 }); if (kk > 0.5) k.card(ctx, "DOESN'T ADD UP ⚠️", { y: 330, bg: RED, size: 36 }); if (kk > 0.7) k.card(ctx, 'PART 3 NEXT 👀', { y: 1000, bg: DARK, size: 38 }); }; return k.cam([2.2, 2.0, 7 - kk * 3], [0, 0.4, 2 - kk * 3], 46); },
  };""", part=2)

# ---------------- PART 3 ----------------
part('218-downfall-3-chips-walked-out', "America banned these chips from China. $7.5 billion got there anyway 📦 Jensen's Downfall 3/7",
 "A report says about 240,000 banned Nvidia chips, worth about $7.5 billion, went through Megaspeed and a sister company in Malaysia, some reportedly to big Chinese tech firms. Megaspeed denies smuggling. US investigators are reportedly looking into it.\nPart 3/7 of Jensen's Downfall 👇",
 "Part 4: the Sunday email to the whole company ✉️ Follow for it",
 S('fortune_ms', 'dt', 'toms', 'wiki'),
 [('hook', 'America banned these chips from China. A report says seven and a half billion dollars of them got there anyway.', 'America banned these chips from China. A report says 7.5 billion dollars of them got there anyway.'),
  ('promise', 'Jensen\'s Downfall. Part three. The chips that walked out.', "Jensen's Downfall. Part 3. The chips that walked out."),
  ('route', 'The report says the chips went through Megaspeed in Singapore, and a sister company in Malaysia. About two hundred and forty thousand of them.', 'The report says the chips went through Megaspeed in Singapore, and a sister company in Malaysia. About 240,000 of them.'),
  ('where', 'Some reportedly ended up with big Chinese tech companies. The exact companies the ban was written for.'),
  ('joke', 'These chips were built to learn. Apparently, one thing they learned was how to cross borders.'),
  ('scale', 'Two hundred and forty thousand chips is not a leak. That is a moving company.', '240,000 chips is not a leak. That is a moving company.'),
  ('deny', 'Megaspeed denies any smuggling. US investigators are reportedly looking into it. Nothing has been proven.'),
  ('twist', 'And the loudest voice in America against those chip bans? Jensen Huang.'),
  ('cliff', 'Then, on a Sunday, he sent his whole company an email. Part four is next.', 'Then, on a Sunday, he sent his whole company an email. Part 4 is next.')],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.6], 0, stage); const guard = k.add(J({ top: '#2a3a5a', bottom: '#1c2230', h: 1.85 }), [1.9, 0, -1.2], -0.6, street); const sleeper = k.add(J({ top: '#2a3a5a', bottom: '#1c2230', h: 1.85 }), [1.9, 0, -1.2], -0.6, street);
  const crateRun = (t, sp = 1) => crates.forEach((c, i) => { const z = ((6 - i * 1.1 - t * sp * 1.4) % 13 + 13) % 13 - 7; c.position.z = z; c.position.y = 0.2 + Math.abs(Math.sin(t * 6 + i)) * 0.05; c.visible = true; });
  const shots = {
    hook: (t, kk) => { k.only(street); show(gate, guard); hide(brief, sleeper); crateRun(t); guard.pose('idle', t); ov = (ctx) => { k.hookText(ctx, 'BANNED FROM CHINA.\n*$7.5 BILLION* GOT THERE.'); k.vignette(ctx, 0.55); }; return k.cam([2.6 - kk * 0.6, 1.8, 3.2], [0, 0.5, -0.5], 46); },
    promise: (t, kk) => { k.only(stage); allStage(); show(jh); jh.pose('idle', t); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 3/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'THE CHIPS THAT', { y: 540, size: 68 }); k.big(ctx, 'WALKED OUT 🚶', { y: 640, size: 68, col: '#8fd400' }); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    route: (t, kk) => { k.only(street); show(gate); hide(brief, guard, sleeper); crateRun(t, 0.6); ov = (ctx) => { board(ctx, t, kk * 1.1, ['MEGASPEED', 'SINGAPORE', 'SISTER CO.', 'MALAYSIA', '240,000', 'CHIPS']); k.card(ctx, 'THE REPORTED ROUTE', { y: 200, bg: DARK, size: 34 }); }; return k.cam([0, 2.6, 4.4], [0, 0.4, 0], 46); },
    where: (t, kk) => { k.only(street); show(gate); hide(brief, guard, sleeper); crateRun(t, 1.2); ov = (ctx) => { k.card(ctx, '📦 → 🇨🇳 BIG TECH (REPORTED)', { y: 200, bg: RED, size: 32 }); if (kk > 0.45) k.card(ctx, 'THE EXACT ONES THE BAN WAS FOR', { y: 290, bg: DARK, size: 28 }); }; return k.cam([-2.2, 1.0, -3.2], [0, 0.5, 0], 44); },
    joke: (t, kk) => { k.only(street); show(gate); hide(brief, guard, sleeper); crateRun(t, 1.6); crates.forEach((c, i) => { c.rotation.z = Math.sin(t * 8 + i) * 0.15; }); ov = (ctx) => { k.card(ctx, 'BUILT TO LEARN 🧠', { y: 200, bg: '#2a8a2a', size: 36 }); if (kk > 0.45) k.card(ctx, 'LEARNED: BORDER CROSSING 🛂', { y: 290, bg: DARK, size: 32 }); }; return k.cam([2.0, 1.3, 2.8], [0, 0.4, -1.0], 42); },
    scale: (t, kk) => { k.only(street); hide(gate, brief, guard, sleeper); crateRun(t, 2.2); ov = (ctx) => { k.counter(ctx, 'CHIPS', '240,000', { y: 200 }); k.card(ctx, 'NOT A LEAK.', { y: 330, bg: DARK, size: 38 }); if (kk > 0.45) k.card(ctx, 'A MOVING COMPANY 🚚', { y: 420, bg: RED, size: 38 }); }; return k.cam([0, 4.2 - kk, 5], [0, 0.3, 0], 50); },
    deny: (t, kk) => { k.only(street); show(brief); hide(gate, guard, sleeper, ...crates); brief.rotation.y = t * 0.5; ov = (ctx) => { k.card(ctx, 'MEGASPEED: "WE DIDN\'T SMUGGLE" ✗', { y: 200, bg: DARK, size: 32 }); if (kk > 0.35) k.card(ctx, 'US INVESTIGATORS: 👀 (REPORTED)', { y: 290, bg: '#2a5aaa', size: 30 }); if (kk > 0.65) k.stamp(ctx, 'NOT PROVEN', (kk - 0.65) * 3, 360, 960); }; return k.cam([1.0, 0.8, 2.0], [0, 0.3, 0.6], 40); },
    twist: (t, kk) => { k.only(stage); allStage(); show(jh); jh.pose('talk', t); ov = (ctx) => { k.card(ctx, 'LOUDEST VOICE AGAINST', { y: 200, bg: DARK, size: 34 }); k.card(ctx, 'THE CHIP BANS:', { y: 280, bg: DARK, size: 34 }); if (kk > 0.45) k.big(ctx, 'JENSEN', { y: 420, size: 110, col: '#ff3a3a' }); }; return k.close(jh, { d: 3.4, side: 0.3 }); },
    cliff: (t, kk) => { k.only(office); hide(boardroom); ov = (ctx) => { mail(ctx, Math.min(1, kk * 2), 'JENSEN → EVERYONE', 'SUNDAY. 1 NEW EMAIL.', ['(unread)']); if (kk > 0.6) k.card(ctx, 'PART 4 NEXT 👀', { y: 1000, bg: DARK, size: 38 }); k.vignette(ctx, 0.6); }; return k.cam([0.6, 1.4, 2.6], [0, 1.0, -1.0], 44); },
  };""", part=3)

# ---------------- PART 4 ----------------
part('219-downfall-4-the-email', "On a Sunday, his own board opened an investigation. Into him ✉️ Jensen's Downfall 4/7",
 "8 November 2026: Nvidia's independent directors opened an investigation into Jensen Huang and hired the law firm Wachtell Lipton. The same day, his memo to staff admitted he was unfaithful to his wife and said he was deeply sorry. He denied compromising national security or company secrets, and the board said it had no reason to believe they were.\nPart 4/7 of Jensen's Downfall 👇",
 "Part 5: the Monday the money disappeared 📉 Follow for it",
 S('memo', 'nbc', 'abc', 'wiki'),
 [('hook', 'On a Sunday, the most powerful man in AI sent one email to his whole company.'),
  ('promise', 'Jensen\'s Downfall. Part four. The email.', "Jensen's Downfall. Part 4. The email."),
  ('board', 'The same day, his own board opened an independent investigation. Into him. With one of the toughest law firms in America.'),
  ('memo', 'In his memo, he admitted he was unfaithful to his wife, and said he was deeply sorry.'),
  ('denial', 'He also said he never compromised national security, or company secrets. The board said it had no reason to believe he did.'),
  ('joke', 'Thirty three years building a company so rich, it could afford to investigate its own founder. With the best lawyers money can buy. His money.', '33 years building a company so rich, it could afford to investigate its own founder. With the best lawyers money can buy. His money.'),
  ('staff', 'Every employee read the email. Then every employee opened the stock app.'),
  ('cliff', 'The next morning was Monday. The market opened. Part five is next.', 'The next morning was Monday. The market opened. Part 5 is next.')],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.3], 0.2, office); const staff = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => k.add(J({ top: ['#e8a03a', '#3a8a4a', '#c8202a', '#6a5aa8', '#3ab0c8', '#e8e0c8', '#2a5aaa', '#7a3a2a'][i], bottom: '#2a2f3a', h: 1.62 + (i % 3) * 0.06 }), [-1.6 + (i % 4) * 1.05, 0, -0.4 - Math.floor(i / 4) * 0.9], 0, office));
  const lap = new T.Group(); { const b = new T.Mesh(new T.BoxGeometry(0.5, 0.03, 0.34), k.M('#9aa0a8', 0.3, 0.8)); lap.add(b); const s = new T.Mesh(new T.BoxGeometry(0.5, 0.32, 0.02), new T.MeshStandardMaterial({ color: '#c8e8ff', emissive: '#7ab8ff', emissiveIntensity: 1.2 })); s.position.set(0, 0.16, -0.17); s.rotation.x = -0.2; lap.add(s); } lap.position.set(0, 0.8, -0.6); office.add(lap);
  const shots = {
    hook: (t, kk) => { k.only(office); show(jh, lap); hide(boardroom, ...staff); jh.position.set(0, 0, 0.1); jh.rotation.y = PI; jh.pose('interact', t); ov = (ctx) => { k.hookText(ctx, 'ON A SUNDAY, ONE EMAIL\nTO *THE WHOLE COMPANY*.'); k.vignette(ctx, 0.6); }; return k.cam([2.4, 1.9, -2.8 + kk * 0.3], [0, 0.9, -0.3], 44); },
    promise: (t, kk) => { k.only(stage); allStage(); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 4/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'THE EMAIL ✉️', { y: 580, size: 90 }); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    board: (t, kk) => { k.only(office); show(boardroom); hide(jh, lap, ...staff); suits.forEach((s, i) => s.pose(i === 1 ? 'talk' : 'idle', t + i)); ov = (ctx) => { k.card(ctx, 'HIS OWN BOARD 🔍', { y: 200, bg: DARK, size: 36 }); if (kk > 0.3) k.card(ctx, 'INVESTIGATING: HIM', { y: 290, bg: RED, size: 36 }); if (kk > 0.6) k.card(ctx, '⚖️ TOP LAWYERS HIRED', { y: 380, bg: '#c8a020', size: 32 }); }; return k.cam([0, 2.3, 3.4 - kk * 0.5], [0, 1.1, -1.0], 46); },
    memo: (t, kk) => { k.only(office); show(lap); hide(boardroom, jh, ...staff); ov = (ctx) => { mail(ctx, Math.min(1, kk * 2.5), 'A MESSAGE TO OUR COMPANY', 'From Jensen (8 Nov 2026)', ['"I was unfaithful to my wife."', '', '"I am deeply sorry."', '', '(his memo, as reported)']); }; return k.cam([0, 1.3, 0.4], [0, 0.95, -0.6], 40); },
    denial: (t, kk) => { k.only(office); show(jh); hide(boardroom, lap, ...staff); jh.position.set(0, 0, 0.3); jh.rotation.y = 0.2; jh.pose('talk', t); ov = (ctx) => { k.card(ctx, 'AMERICA\'S SAFETY: "NEVER AT RISK"', { y: 200, bg: DARK, size: 32 }); k.card(ctx, 'COMPANY SECRETS: "NEVER AT RISK"', { y: 290, bg: DARK, size: 32 }); if (kk > 0.55) k.card(ctx, 'BOARD: SAW NO REASON TO THINK SO ✓', { y: 380, bg: '#2a5aaa', size: 28 }); }; return k.close(jh, { d: 3.4, side: -0.3 }); },
    joke: (t, kk) => { k.only(office); show(boardroom); hide(jh, lap, ...staff); suits.forEach((s, i) => s.pose('idle', t + i)); ov = (ctx) => { k.counter(ctx, 'LAWYER BILL', `$${Math.round(kk * 999)},000,000…`, { y: 200 }); if (kk > 0.5) k.card(ctx, 'PAID WITH: HIS MONEY 💸', { y: 330, bg: RED, size: 34 }); }; return k.cam([2.4, 1.6, 1.6], [0, 0.9, -0.6], 44); },
    staff: (t, kk) => { k.only(office); show(...staff); hide(boardroom, jh, lap); staff.forEach((s, i) => s.pose(kk < 0.5 ? 'idle' : (i % 3 ? 'hithead' : 'death'), t + i * 0.3)); ov = (ctx) => { k.card(ctx, kk < 0.5 ? '1. READ THE EMAIL 📧' : '2. OPEN THE STOCK APP 📉', { y: 200, bg: kk < 0.5 ? DARK : RED, size: 34 }); }; return k.cam([0, 2.0, 3.4], [0, 0.9, -0.8], 46); },
    cliff: (t, kk) => { k.only(stage); allStage(); stage.userData.bigc.rotation.y = t * 0.3; ov = (ctx) => { k.counter(ctx, 'MONDAY', `9:${String(Math.min(30, Math.round(kk * 40))).padStart(2, '0')} AM`, { y: 200 }); if (kk > 0.5) k.card(ctx, '🔔 MARKET OPEN', { y: 330, bg: RED, size: 38 }); if (kk > 0.7) k.card(ctx, 'PART 5 NEXT 👀', { y: 1000, bg: DARK, size: 38 }); k.vignette(ctx, 0.6); }; return k.cam([0, 1.5, 3.8 - kk], [0, 1.2, -1.2], 44); },
  };""", part=4)

# ---------------- PART 5 ----------------
part('220-downfall-5-190-billion', "One Monday, Nvidia lost about $190 billion. In one day 📉 Jensen's Downfall 5/7",
 "9 November 2026: Nvidia fell 4.27% to $178.67, about $190 billion gone, 25% below its 6 October record. A shareholder sued the same day. The next day the smuggling report hit and the stock fell again, wiping out its 2026 gains.\nPart 5/7 of Jensen's Downfall 👇",
 "Part 6: two words, effective immediately 🪑 Follow for it",
 S('cm', 'cbs', 'abc', 'fortune_d'),
 [('hook', 'One Monday, Nvidia lost about a hundred and ninety billion dollars. In one day.', 'One Monday, Nvidia lost about 190 billion dollars. In one day.'),
  ('promise', 'Jensen\'s Downfall. Part five. The money.', "Jensen's Downfall. Part 5. The money."),
  ('drop', 'On November ninth, the stock fell over four percent, to about one hundred and seventy nine dollars. A quarter below its record.', 'On November 9th, the stock fell over 4 percent, to about 179 dollars. A quarter below its record.'),
  ('compare', 'A hundred and ninety billion dollars. That is bigger than most companies on Earth. Gone, before dinner.', '190 billion dollars. That is bigger than most companies on Earth. Gone, before dinner.'),
  ('lawyers', 'The same day, an investor sued. When the money disappears, the lawyers appear.'),
  ('second', 'Then the smuggling report hit. The stock fell again. Every gain of 2026, erased.'),
  ('bagholder', 'Somewhere, a man who bought at the top is still calling it a long term investment. Very long. Possibly his grandkids\' problem.', "Somewhere, a man who bought at the top is still calling it a long term investment. Very long. Possibly his grandkids' problem."),
  ('cliff', 'Two days later, the board made its decision. Part six is next.', 'Two days later, the board made its decision. Part 6 is next.')],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.6], 0, stage); const inv = k.add(J({ top: '#e8a03a', bottom: '#2a2f3a', h: 1.72, hair: '#3a2a1a' }), [0, 0, 0.3], 0.2, office); const law = [0, 1, 2].map((i) => k.add(J({ top: '#22242a', bottom: '#22242a', hair: ['#a0a0a8', '#141010', '#7a5a3a'][i], glasses: '#1a1a1a' }), [-6 + i * 0.8, 0, 0], PI / 2, street));
  const money = cash(10); money.position.set(0, 0.8, -0.6); office.add(money); const fly = []; for (let i = 0; i < 16; i++) { const m = new T.Mesh(new T.BoxGeometry(0.32, 0.01, 0.16), k.M('#4a9a5a', 0.6)); stage.add(m); fly.push(m); }
  const blow = (t, on) => fly.forEach((m, i) => { m.visible = on; const u = ((t * 0.35 + i / 16) % 1); m.position.set(Math.sin(i * 2.3) * 1.6 + u * 2, 0.4 + u * 3, 0.6 + Math.cos(i * 1.7) * 0.8); m.rotation.set(t * 3 + i, t * 2 + i, 0); });
  const shots = {
    hook: (t, kk) => { k.only(stage); allStage(); show(jh); jh.pose('idle', t); blow(t, true); ov = (ctx) => { k.tint(ctx, RED, 0.08); k.hookText(ctx, 'ONE MONDAY:\n*-$190 BILLION*.'); k.counter(ctx, 'LOST', `$${Math.round(Math.min(1, kk * 1.3) * 190)}B`, { y: 760 }); }; return k.cam([1.4 - kk * 0.8, 1.4, 4.0 - kk * 0.6], [0, 1.2, 0.6], 44); },
    promise: (t, kk) => { k.only(stage); allStage(); hide(jh); blow(t, true); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 5/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'THE MONEY 💸', { y: 580, size: 90 }); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    drop: (t, kk) => { k.only(stage); allStage(); show(jh); jh.pose('headlow', t); blow(t, false); ov = (ctx) => { stock(ctx, 0.55 + kk * 0.35, { label: 'NVIDIA · 9 NOV', peak: '$239' }); k.counter(ctx, 'CLOSE', '$178.67 (-4.27%)', { y: 200 }); if (kk > 0.6) k.card(ctx, '25% BELOW THE RECORD', { y: 330, bg: RED, size: 32 }); }; return k.cam([1.2, 1.5, 3.8], [0, 1.2, 0.6], 44); },
    compare: (t, kk) => { k.only(office); show(money); hide(boardroom, inv); money.rotation.y = t; money.position.y = 0.8 + Math.sin(t * 2) * 0.05; money.scale.setScalar(Math.max(0.05, 1 - kk)); ov = (ctx) => { k.big(ctx, '$190,000,000,000', { y: 230, size: 58, col: '#8fd400' }); if (kk > 0.35) k.card(ctx, '> MOST COMPANIES ON EARTH', { y: 340, bg: DARK, size: 32 }); if (kk > 0.65) k.card(ctx, 'GONE BEFORE DINNER 🍽️', { y: 430, bg: RED, size: 34 }); }; return k.cam([0, 1.4, 1.8], [0, 0.95, -0.6], 40); },
    lawyers: (t, kk) => { k.only(street); hide(gate, brief, ...crates); law.forEach((l, i) => { k.walk(l, [-6 + i * 0.8, 0, 0], [-0.8 + i * 0.8, 0, 0], Math.min(1, kk * 1.6), 'formalwalk', t + i); }); ov = (ctx) => { k.card(ctx, 'MONEY DISAPPEARS 💨', { y: 200, bg: DARK, size: 34 }); if (kk > 0.35) k.card(ctx, 'LAWYERS APPEAR ⚖️', { y: 290, bg: '#c8a020', size: 36 }); if (kk > 0.6) k.card(ctx, 'INVESTOR LAWSUIT · 9 NOV', { y: 1000, bg: RED, size: 30 }); }; return k.cam([1.4, 1.4, 4.2], [-1.2, 1.0, 0], 44); },
    second: (t, kk) => { k.only(stage); allStage(); show(jh); jh.pose('hithead', t); blow(t, true); ov = (ctx) => { stock(ctx, 0.9 + kk * 0.1, { label: 'NVIDIA · 10 NOV' }); k.card(ctx, '📦 SMUGGLING REPORT', { y: 200, bg: DARK, size: 32 }); if (kk > 0.45) k.card(ctx, '2026 GAINS: ERASED ✗', { y: 290, bg: RED, size: 36 }); }; return k.close(jh, { d: 3.4, side: 0.5 }); },
    bagholder: (t, kk) => { k.only(office); show(inv); hide(boardroom, money); inv.pose(kk < 0.5 ? 'talk' : 'headlow', t); ov = (ctx) => { k.card(ctx, 'BOUGHT AT $239 😎', { y: 200, bg: '#2a8a2a', size: 34 }); if (kk > 0.3) k.card(ctx, '"LONG TERM INVESTMENT"', { y: 290, bg: DARK, size: 32 }); if (kk > 0.6) grave(ctx, (kk - 0.6) * 3, 'MY PORTFOLIO', '6 OCT – 10 NOV 2026'); }; return k.close(inv, { d: 3.4, side: 0.4 }); },
    cliff: (t, kk) => { k.only(office); show(boardroom); hide(inv, money); suits.forEach((s, i) => s.pose(kk > 0.5 && i === 1 ? 'talk' : 'idle', t + i)); ov = (ctx) => { k.counter(ctx, 'BOARD DECISION', ['IN 2 DAYS', 'IN 1 DAY', 'TODAY ⚠️'][Math.min(2, Math.floor(kk * 3))], { y: 200 }); if (kk > 0.7) k.card(ctx, 'PART 6 NEXT 👀', { y: 1000, bg: DARK, size: 38 }); k.vignette(ctx, 0.6); }; return k.cam([0, 2.3, 3.4 - kk * 0.5], [0, 1.1, -1.0], 46); },
  };""", part=5)

# ---------------- PART 6 ----------------
part('221-downfall-6-effective-immediately', "33 years. It ended with two words: effective immediately 🪑 Jensen's Downfall 6/7",
 "11 November 2026: Nvidia's board accepted Jensen Huang's resignation as CEO, president and board member, effective immediately. CFO Colette Kress became interim CEO the next day. No official reason was given and the investigation goes on. The President called him \"a legend\".\nPart 6/7 of Jensen's Downfall 👇",
 "Final part: Congress wants a word 🏛️ Follow for it",
 S('cnbc', 'abc', 'fortune_d', 'wiki'),
 [('hook', 'Thirty three years building the company. It ended with two words. Effective immediately.', '33 years building the company. It ended with two words. Effective immediately.'),
  ('promise', 'Jensen\'s Downfall. Part six. The exit.', "Jensen's Downfall. Part 6. The exit."),
  ('board', 'On November eleventh, the board accepted his resignation. Chief executive. President. Board member. All of it. Gone in one press release.', 'On November 11th, the board accepted his resignation. Chief executive. President. Board member. All of it. Gone in one press release.'),
  ('reason', 'No official reason was given. The investigation goes on. Nothing has been proven against him.'),
  ('kress', 'The next day, finance chief Colette Kress became interim CEO. From counting the money, to running it.'),
  ('chair', 'The leather jacket. On an empty chair. The most famous jacket in tech, now looking for a job.'),
  ('legend', 'The President called him a legend. Lovely word. You mostly hear it at funerals.'),
  ('dennys', 'He started on the night shift at Denny\'s. Thirty three years later, he left in the middle of the week. By email.', "He started on the night shift at Denny's. 33 years later, he left in the middle of the week. By email."),
  ('cliff', 'But Washington was not finished with him. Final part is next.')],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.5], 0, office); const cfo = k.add(J({ body: 'f', top: '#2a3a5a', bottom: '#22242a', hair: '#c8a878', hairStyle: 'long' }), [0, 0, 0.6], 0, stage); const walker = k.add(jacket(), [0, 0, 0], 0, street);
  const shots = {
    hook: (t, kk) => { k.only(stage); allStage(); chair.visible = true; hide(cfo); stage.userData.bigc.rotation.y = t * 0.4; ov = (ctx) => { k.hookText(ctx, '33 YEARS. TWO WORDS:\n*EFFECTIVE IMMEDIATELY*.'); k.vignette(ctx, 0.6); }; return k.cam([1.6 - kk * 0.8, 1.7, 4.6 - kk * 0.6], [0, 0.85, 0.4], 42); },
    promise: (t, kk) => { k.only(stage); allStage(); hide(cfo); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 6/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'THE EXIT 🚪', { y: 580, size: 96 }); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    board: (t, kk) => { k.only(office); show(boardroom); hide(jh); suits.forEach((s, i) => s.pose(i === 1 ? 'talk' : 'idle', t + i)); ov = (ctx) => { ['CEO', 'PRESIDENT', 'BOARD MEMBER'].forEach((s, i) => { if (kk > i * 0.2) { k.card(ctx, s, { y: 200 + i * 86, bg: DARK, size: 36 }); } }); if (kk > 0.65) k.stamp(ctx, 'RESIGNED', (kk - 0.65) * 3, 360, 940); }; return k.cam([0, 2.3, 3.4 - kk * 0.5], [0, 1.1, -1.0], 46); },
    reason: (t, kk) => { k.only(office); show(boardroom); hide(jh); suits.forEach((s, i) => s.pose('idle', t + i)); ov = (ctx) => { k.card(ctx, 'OFFICIAL REASON: NONE GIVEN', { y: 200, bg: DARK, size: 36 }); if (kk > 0.3) k.card(ctx, 'INVESTIGATION: ONGOING 🔍', { y: 290, bg: '#2a5aaa', size: 32 }); if (kk > 0.6) k.card(ctx, 'PROVEN: NOTHING', { y: 380, bg: '#2a8a2a', size: 34 }); }; return k.cam([-2.4, 1.6, 1.6], [0, 0.9, -0.6], 44); },
    kress: (t, kk) => { k.only(stage); allStage(); show(cfo); cfo.pose(kk < 0.5 ? 'idle' : 'talk', t); ov = (ctx) => { k.card(ctx, 'NEW TEMP BOSS: COLETTE KRESS', { y: 200, bg: '#2a5aaa', size: 30 }); if (kk > 0.4) k.card(ctx, 'COUNTING MONEY 🧮 → RUNNING IT', { y: 290, bg: DARK, size: 30 }); }; return k.close(cfo, { d: 3.4, side: 0.3 }); },
    chair: (t, kk) => { k.only(stage); allStage(); chair.visible = true; stage.userData.bigc.visible = false; hide(cfo); ov = (ctx) => { k.card(ctx, 'MOST FAMOUS JACKET IN TECH', { y: 200, bg: DARK, size: 30 }); if (kk > 0.45) k.card(ctx, 'NOW LOOKING FOR A JOB 💼', { y: 290, bg: RED, size: 32 }); k.vignette(ctx, 0.65); }; return k.cam([Math.sin(kk * 1.2) * 2.4, 1.5, 4.2], [0, 0.85, 0.4], 40); },
    legend: (t, kk) => { k.only(stage); allStage(); chair.visible = true; stage.userData.bigc.visible = false; hide(cfo); ov = (ctx) => { k.card(ctx, 'THE PRESIDENT: "A LEGEND"', { y: 200, bg: '#2a5aaa', size: 32 }); if (kk > 0.4) grave(ctx, (kk - 0.4) * 2.5, 'A LEGEND', 'usually said here'); }; return k.cam([1.6, 1.6, 4.4], [0, 0.85, 0.4], 42); },
    dennys: (t, kk) => { k.only(diner); show(booth); hide(...plates); ov = (ctx) => { k.card(ctx, 'START: DENNY\'S NIGHT SHIFT 🍳', { y: 200, bg: '#c8202a', size: 30 }); if (kk > 0.45) k.card(ctx, 'END: A WEDNESDAY. BY EMAIL. 📧', { y: 290, bg: DARK, size: 30 }); }; return k.cam([1.4, 1.5, 2.6 - kk * 0.4], [0, 1.0, 0.2], 44); },
    cliff: (t, kk) => { k.only(street); show(walker); hide(gate, brief, ...crates); k.walk(walker, [0, 0, 2], [0, 0, -5], kk, 'walk', t); ov = (ctx) => { k.card(ctx, 'WASHINGTON: NOT FINISHED 🏛️', { y: 200, bg: RED, size: 32 }); if (kk > 0.6) k.card(ctx, 'FINAL PART NEXT 👀', { y: 1000, bg: DARK, size: 38 }); k.vignette(ctx, 0.6); }; return k.cam([1.2, 1.4, walker.position.z + 3.4], [0, 1.0, walker.position.z], 44); },
  };""", part=6)

# ---------------- PART 7 ----------------
part('222-downfall-7-congress', "He's gone. The chips aren't. And Congress wants a word 🏛️ Jensen's Downfall 7/7",
 "Nvidia reports its first results without Jensen Huang on 17 November 2026, and three House committee chairs have asked him to a closed-door briefing on 18 November. Analysts say Nvidia lost its loudest voice against chip bans. Everything here is reported; nothing is proven, and he denies the security claims.\nFinal part of Jensen's Downfall. Set up, or his own fault? 👇",
 "Set up, or his own fault? Comment 👇 Watch from part 1 for the whole story",
 S('cnbc', 'toms', 'fortune_d', 'abc', 'wiki'),
 [('hook', 'He is gone. The chips are not. And now Congress wants a word.'),
  ('promise', 'Jensen\'s Downfall. The final part. What happens next.', "Jensen's Downfall. The final part. What happens next."),
  ('results', 'On November seventeenth, Nvidia reports its first results without him. Wall Street will read every number like a will.', 'On November 17th, Nvidia reports its first results without him. Wall Street will read every number like a will.'),
  ('congress', 'The next day, three House committee chairs want him at a closed door briefing. No cameras. No leather jacket stage.'),
  ('voice', 'Analysts say Nvidia just lost its loudest voice against chip bans. In Washington, silence is very expensive.'),
  ('irony', 'He survived reform school. He survived bankruptcy. He survived Wall Street. In the end, it was a memo.'),
  ('fair', 'And remember. These are reports and allegations. Nothing is proven, and he denies the security claims.'),
  ('comment', 'So. Set up, or his own fault? Comment.'),
  ('loop', 'Because once, it was reform school. Denny\'s dishwasher. Thirty days from bankruptcy. Nothing could kill him.', "Because once, it was reform school. Denny's dishwasher. 30 days from bankruptcy. Nothing could kill him.")],
 r"""
  const jh = k.add(jacket(), [0, 0, 0.6], 0, stage); const kid = k.add(J({ top: '#3a78d8', bottom: '#2a2f3a', h: 1.15 }), [0, 0, 0], 0.2, school);
  const reps = [0, 1, 2].map((i) => k.add(J({ top: '#22242a', bottom: '#22242a', hair: ['#c0c0c0', '#a0a0a8', '#3a2a1a'][i], glasses: i === 1 ? '#1a1a1a' : undefined, h: 1.74 }), [-1.2 + i * 1.2, 0, -1.45], 0, office));
  const shots = {
    hook: (t, kk) => { k.only(street); show(...crates, gate); hide(brief); crates.forEach((c, i) => { c.visible = true; c.position.z = 6 - i * 1.1; c.rotation.y = Math.sin(t + i) * 0.1; }); ov = (ctx) => { k.hookText(ctx, "HE'S GONE. THE CHIPS AREN'T.\nAND *CONGRESS* WANTS A WORD."); k.vignette(ctx, 0.6); }; return k.cam([2.4, 1.8 + kk * 0.4, 6 - kk * 1.5], [0, 0.4, 1], 46); },
    promise: (t, kk) => { k.only(stage); allStage(); hide(jh); stage.userData.bigc.rotation.y = t * 0.8; ov = (ctx) => { k.card(ctx, "JENSEN'S DOWNFALL · 7/7", { y: 210, bg: RED, size: 34 }); k.big(ctx, 'WHAT HAPPENS', { y: 540, size: 76 }); k.big(ctx, 'NEXT?', { y: 640, size: 96, col: '#ff3a3a' }); }; return k.cam([0.6 - kk * 1.2, 1.4, 4.2 - kk * 0.6], [0, 1.2, -0.6], 44); },
    results: (t, kk) => { k.only(stage); allStage(); hide(jh); stage.userData.bigc.rotation.y = t * 0.4; ov = (ctx) => { k.counter(ctx, 'RESULTS DAY', '17 NOV', { y: 200 }); if (kk > 0.4) k.paper(ctx, 'THE LAST WILL', 'and quarterly results', { y: 680, s: 0.75, mast: 'WALL STREET READS' }); }; return k.cam([0, 1.5, 3.8 - kk * 0.6], [0, 1.2, -1.2], 44); },
    congress: (t, kk) => { k.only(office); show(boardroom, ...reps); suits.forEach((s) => { s.visible = false; }); reps.forEach((r) => { r.visible = true; }); reps.forEach((r, i) => r.pose(i === 1 ? 'talk' : 'idle', t + i)); ov = (ctx) => { k.card(ctx, '🏛️ 3 TOP US LAWMAKERS', { y: 200, bg: '#2a5aaa', size: 30 }); if (kk > 0.35) k.card(ctx, 'PRIVATE MEETING · 18 NOV', { y: 290, bg: DARK, size: 34 }); if (kk > 0.65) k.card(ctx, 'NO CAMERAS 🚫🎥', { y: 380, bg: RED, size: 34 }); }; return k.cam([0, 2.2, 3.2 - kk * 0.4], [0, 1.0, -1.2], 46); },
    voice: (t, kk) => { k.only(stage); allStage(); chair.visible = true; stage.userData.bigc.visible = false; ov = (ctx) => { k.card(ctx, 'LOUDEST VOICE VS CHIP BANS:', { y: 200, bg: DARK, size: 30 }); if (kk > 0.35) k.big(ctx, '🔇', { y: 380, size: 140 }); if (kk > 0.6) k.card(ctx, 'SILENCE IS EXPENSIVE 💸', { y: 1000, bg: RED, size: 34 }); }; return k.cam([1.4, 1.6, 4.2], [0, 0.85, 0.4], 42); },
    irony: (t, kk) => { k.only(stage); allStage(); show(jh); jh.pose('headlow', t); ov = (ctx) => { ['✓ REFORM SCHOOL', '✓ BANKRUPTCY', '✓ WALL STREET'].forEach((s, i) => { if (kk > i * 0.15) k.card(ctx, s, { y: 200 + i * 86, bg: '#2a8a2a', size: 34 }); }); if (kk > 0.6) k.card(ctx, '✗ ONE MEMO', { y: 1000, bg: RED, size: 44 }); }; return k.close(jh, { d: 3.4, side: 0.3 + kk * 0.4 }); },
    fair: (t, kk) => { k.only(stage); allStage(); hide(jh); stage.userData.bigc.rotation.y = t * 0.5; ov = (ctx) => { k.card(ctx, 'NEWS REPORTS + CLAIMS', { y: 200, bg: DARK, size: 34 }); k.card(ctx, 'NOTHING PROVEN', { y: 290, bg: '#2a5aaa', size: 34 }); k.card(ctx, 'HE SAYS: NO SECURITY RISK', { y: 380, bg: DARK, size: 28 }); }; return k.cam([0, 1.5, 3.6], [0, 1.2, -1.2], 44); },
    comment: (t, kk) => { k.only(stage); allStage(); chair.visible = true; stage.userData.bigc.visible = false; ov = (ctx) => { k.big(ctx, 'SET UP?', { y: 300, size: 90, col: '#8fd400' }); k.big(ctx, 'OR HIS OWN FAULT?', { y: 420, size: 64, col: '#ff3a3a' }); k.card(ctx, 'COMMENT 👇', { y: 1000, bg: DARK, size: 36 }); }; return k.cam([0, 1.6, 4.4], [0, 0.85, 0.4], 42); },
    loop: (t, kk) => { k.only(school); kid.pose('idle', t); ov = (ctx) => { k.card(ctx, 'NOTHING COULD KILL HIM…', { y: 220, bg: DARK, size: 38 }); }; return k.cam([1.6 - kk * 0.6, 1.1, 2.8 - kk * 0.6], [0, 0.7, -0.5], 44); },
  };""", part=7)

for a, kw in PARTS: build(*a, **kw)
