# Jensen's Downfall: animated diagrams so a deep story stays easy (owner, 15 Nov 2026: "study on the case must be deep but
# people should understand it easy with diagrams and animations"). Loaded by downfall.py.
# DIAG: 2D canvas helpers (720x1280). ADD: new lines (after-shot, shot, words). SHOTS: new or replaced shot functions.

DIAG = r"""
  // ---- diagram kit: dark panel, boxes, growing arrows, flows, map, ban, timeline, org chart, dot grid ----
  const cl = (x) => Math.max(0, Math.min(1, x)); const stepU = (u, i, n) => cl((u * n - i) * 1.4);
  const panel = (ctx, y0, h) => { ctx.save(); ctx.fillStyle = 'rgba(8,11,8,0.96)'; ctx.strokeStyle = 'rgba(118,185,0,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(36, y0, 648, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); };
  const box = (ctx, x, y, w, h, txt, col, a = 1, size = 28, fg = '#fff') => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const s = 0.7 + 0.3 * a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 16); ctx.fill();
    ctx.fillStyle = fg; ctx.font = `900 ${size}px Nunito, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; String(txt).split('\n').forEach((l, i, L) => ctx.fillText(l, 0, (i - (L.length - 1) / 2) * size * 1.15)); ctx.restore(); };
  const arrow = (ctx, x1, y1, x2, y2, u, col = '#76b900', w = 7, dash = false) => { if (u <= 0) return; ctx.save(); const x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u; ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; if (dash) ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]); const a = Math.atan2(y2 - y1, x2 - x1); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-16, -12); ctx.lineTo(-16, 12); ctx.fill(); ctx.restore(); };
  const title = (ctx, txt, y, col = '#76b900') => { ctx.save(); ctx.font = '900 30px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = col; ctx.fillText(txt, 360, y); ctx.restore(); };
  // vertical flow: nodes [{t, c}], arrows between, optional side tags [{i, t, c}]
  const flow = (ctx, u, nodes, o = {}) => { const y0 = o.y || 400, gap = o.gap || 150, n = nodes.length; panel(ctx, y0 - 80, gap * (n - 1) + 160 + (o.extra || 0)); if (o.title) title(ctx, o.title, y0 - 36);
    nodes.forEach((nd, i) => { const a = stepU(u, i, n + 0.5); if (i > 0) arrow(ctx, 360, y0 + (i - 1) * gap + 40, 360, y0 + i * gap - 42, cl(a * 2), nd.ac || '#76b900', 7, nd.dash); box(ctx, 360, y0 + i * gap + 10, nd.w || 470, 76, nd.t, nd.c || '#1f2a14', a, nd.s || 28); });
    (o.tags || []).forEach((tg) => box(ctx, tg.x || 560, y0 + tg.i * gap + 10 + (tg.dy || 0), tg.w || 210, 56, tg.t, tg.c || '#c8202a', stepU(u, tg.i + 0.6, n + 0.5), 22)); };
  // schematic map: China, Taiwan, Malaysia, Singapore; USA off to the right; chips travel the route
  const MAP = { CHINA: [400, 470], TAIWAN: [575, 600], MALAYSIA: [300, 790], SINGAPORE: [345, 865], USA: [640, 700] };
  const mapD = (ctx, t, u, route, o = {}) => { panel(ctx, 330, 610); if (o.title) title(ctx, o.title, 372); ctx.save(); ctx.fillStyle = '#1f2c16';
    ctx.beginPath(); ctx.ellipse(400, 480, 210, 110, -0.15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(575, 600, 24, 44, 0.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(300, 790, 70, 26, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(345, 866, 16, 10, 0, 0, 7); ctx.fill(); ctx.restore();
    const lab = { CHINA: '🇨🇳 CHINA', TAIWAN: '🇹🇼 TAIWAN', MALAYSIA: '🇲🇾 MALAYSIA', SINGAPORE: '🇸🇬 SINGAPORE', USA: 'USA 🇺🇸 →' };
    Object.keys(MAP).forEach((k) => { if (o.only && !o.only.includes(k)) return; const [x, y] = MAP[k]; ctx.save(); ctx.fillStyle = k === o.hot ? '#ff3a3a' : '#76b900'; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); ctx.font = '900 24px Nunito, sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = k === 'USA' ? 'right' : 'left'; ctx.fillText(lab[k], x + (k === 'USA' ? 20 : 18), y - 16); ctx.restore(); });
    for (let i = 1; i < route.length; i++) { const a = MAP[route[i - 1]], b = MAP[route[i]]; arrow(ctx, a[0], a[1], b[0], b[1], stepU(u, i - 1, route.length - 0.5), i === route.length - 1 ? '#ff3a3a' : '#76b900', 6, true); }
    if (u > 0.85) for (let j = 0; j < 6; j++) { const f = ((t * 0.35 + j / 6) % 1) * (route.length - 1), i = Math.floor(f), r = f - i, a = MAP[route[i]], b = MAP[route[i + 1]]; ctx.save(); ctx.fillStyle = '#b8ff40'; ctx.shadowColor = '#76b900'; ctx.shadowBlur = 14; ctx.fillRect(a[0] + (b[0] - a[0]) * r - 8, a[1] + (b[1] - a[1]) * r - 8, 16, 16); ctx.restore(); } };
  // the export ban: one US rule, chips may go to most countries, not China
  const banD = (ctx, t, u) => { panel(ctx, 330, 600); title(ctx, '🇺🇸 US RULE SINCE 2022', 375); box(ctx, 360, 470, 200, 90, 'TOP AI\nCHIPS', '#76b900', stepU(u, 0, 4), 28, '#0a0a0a');
    [['🇯🇵 JAPAN ✓', 150, '#1f6a2a'], ['🇬🇧 UK ✓', 360, '#1f6a2a'], ['🇨🇳 CHINA ✗', 570, '#c8202a']].forEach(([s, x, c], i) => { arrow(ctx, 360, 520, x, 650, stepU(u, 1 + i * 0.4, 4), i === 2 ? '#ff3a3a' : '#76b900', 6, i === 2); box(ctx, x, 700, 190, 70, s, c, stepU(u, 1.4 + i * 0.4, 4), 26); });
    if (u > 0.55) { box(ctx, 570, 610, 70, 70, '🚫', 'rgba(0,0,0,0)', stepU(u, 2.4, 4), 52); } box(ctx, 360, 850, 560, 80, 'WHY? THEY COULD POWER\nCHINA\'S MILITARY AI', '#2a2d36', stepU(u, 3, 4), 26); };
  // timeline: dates down the side, a marker slides to "now"
  const TL = [['6 OCT', 'STOCK AT ITS TOP'], ['7 NOV', 'SPY REPORT'], ['8 NOV', 'BOARD PROBE + EMAIL'], ['9 NOV', '-$190B + LAWSUIT'], ['10 NOV', 'SMUGGLING REPORT'], ['11 NOV', 'HE RESIGNS'], ['12 NOV', 'NEW TEMP BOSS'], ['17 NOV', 'RESULTS'], ['18 NOV', 'LAWMAKERS']];
  const tlD = (ctx, t, u, hi = -1, o = {}) => { const y0 = 380, g = 62; panel(ctx, y0 - 70, g * TL.length + 70); title(ctx, o.title || 'THE WHOLE STORY IN 6 WEEKS', y0 - 26); ctx.save(); ctx.strokeStyle = '#3a4a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(150, y0 + 10); ctx.lineTo(150, y0 + 10 + g * (TL.length - 1)); ctx.stroke();
    TL.forEach(([d, s], i) => { const a = stepU(u, i, TL.length); if (a <= 0) return; ctx.globalAlpha = a; ctx.fillStyle = i === hi ? '#ff3a3a' : (i === 0 ? '#76b900' : '#c8c8c8'); ctx.beginPath(); ctx.arc(150, y0 + 10 + i * g, i === hi ? 14 : 10, 0, 7); ctx.fill();
      ctx.font = '900 24px Nunito, sans-serif'; ctx.textAlign = 'right'; ctx.fillText(d, 125, y0 + 18 + i * g); ctx.textAlign = 'left'; ctx.fillStyle = i === hi ? '#ff6a6a' : '#fff'; ctx.fillText(s, 178, y0 + 18 + i * g); }); ctx.restore(); };
  // who controls who: owners -> board -> boss
  const orgD = (ctx, u, o = {}) => flow(ctx, u, [{ t: '👥 OWNERS (SHAREHOLDERS)', c: '#2a5aaa' }, { t: '🪑 THE BOARD', c: '#3a3d44' }, { t: o.boss || '👔 THE BOSS (CEO)', c: o.bossCol || '#1f2a14' }], { y: 430, gap: 170, title: o.title || 'WHO CONTROLS WHO', tags: o.tags || [] });
  // a grid of dots: each dot = 1,000 chips
  const gridD = (ctx, t, u, n = 240) => { panel(ctx, 330, 620); title(ctx, 'EACH DOT = 1,000 CHIPS', 375); const cols = 16, s = 24; ctx.save(); for (let i = 0; i < n; i++) { if (i / n > u * 1.3) break; const x = 168 + (i % cols) * s, y = 405 + Math.floor(i / cols) * s; ctx.fillStyle = (i % 17 === 0) ? '#b8ff40' : '#76b900'; ctx.fillRect(x, y, s - 8, s - 8); } ctx.restore(); };
  const mathD = (ctx, u, a, b, c) => { box(ctx, 360, 820, 600, 66, a, '#1f2a14', stepU(u, 0, 3), 30); box(ctx, 360, 900, 600, 66, b + ' = ' + c, '#c8202a', stepU(u, 1.2, 3), 32); };
"""

ADD = {
 '216-downfall-1-couldnt-fall': [('peak', 'timeline', 'Here is the whole story on one line. October 6th was the top. Then, in about five weeks, everything fell apart.')],
 '217-downfall-2-the-memo': [('company', 'ban', 'Why does that matter? Since 2022, America has banned its best AI chips from going to China. It fears they could power China\'s military AI.')],
 '218-downfall-3-chips-walked-out': [('scale', 'math', '7.5 billion dollars, for 240,000 chips. That is about 31,000 dollars per chip. The price of a car. Each.')],
 '219-downfall-4-the-email': [('board', 'who', 'Here is how a big company works. The owners pick the board. The board picks the boss. And now, the board was checking the boss.')],
 '220-downfall-5-190-billion': [('lawyers', 'suit', 'The lawsuit claims Nvidia and Jensen hid a big risk from investors. It covers people who bought shares in the year before the news.')],
 '221-downfall-6-effective-immediately': [],
 '222-downfall-7-congress': [('congress', 'watch', 'So here is what to watch. Results on the 17th. Lawmakers on the 18th. The investigation, still running. And the chips, reportedly still in China.')],
}
# simpler words for a replaced line
SAY = {
 '220-downfall-5-190-billion': {'compare': '190 billion dollars. Split it between every person on Earth, and each one gets about 23 dollars. Gone before dinner.'},
}

SHOTS = {
 '216-downfall-1-couldnt-fall': r"""
    timeline: (t, kk) => { k.only(stage); allStage(); hide(...fans); jh.pose('idle', t); ov = (ctx) => { tlD(ctx, t, Math.min(1, kk * 1.3), kk > 0.8 ? 0 : -1); }; return k.cam([0.6, 1.5, 4.4], [0, 1.2, 0.4], 44); },
""",
 '217-downfall-2-the-memo': r"""
    company: (t, kk) => { k.only(street); show(brief); hide(gate, ...crates); brief.rotation.y = t * 0.6; ov = (ctx) => { mapD(ctx, t, Math.min(1, kk * 1.5), ['USA', 'SINGAPORE'], { title: 'MEGASPEED · SINGAPORE', hot: 'SINGAPORE', only: ['CHINA', 'TAIWAN', 'MALAYSIA', 'SINGAPORE', 'USA'] }); if (kk > 0.5) box(ctx, 360, 270, 560, 70, 'BOUGHT: A LOT OF NVIDIA CHIPS', '#1f2a14', cl((kk - 0.5) * 4), 28); }; return k.cam([1.2, 0.9, 2.4], [0, 0.3, 0.6], 40); },
    ban: (t, kk) => { k.only(stage); allStage(); hide(jh, law); stage.userData.bigc.rotation.y = t; ov = (ctx) => { banD(ctx, t, Math.min(1, kk * 1.3)); }; return k.cam([0, 1.5, 3.8], [0, 1.2, -1.2], 44); },
    memo: (t, kk) => { k.only(office); show(mon); hide(boardroom); paintMon(t, ['CLAIM', 'MEMO', 'WHITE HOUSE', 'REPORTED', 'NOT PROVEN', '???']); ov = (ctx) => { flow(ctx, Math.min(1, kk * 1.3), [{ t: '🕵️ US SPIES', c: '#2a5aaa' }, { t: 'CLAIM: SHE WAS RECRUITED\nBY CHINA\'S SPY AGENCY', c: '#3a3d44', s: 24 }, { t: '📄 SECRET MEMO → WHITE HOUSE', c: '#1f2a14' }], { y: 440, gap: 170, title: 'THE CLAIM (REPORTED)', tags: [{ i: 1, t: 'NOT PROVEN', dy: 70, x: 360, w: 220 }] }); }; return k.cam([0.3, 1.3, 2.4], [0, 1.0, -2.2], 44); },
    deny: (t, kk) => { k.only(street); show(gate); hide(brief, ...crates); ov = (ctx) => { flow(ctx, Math.min(1, kk * 1.4), [{ t: 'THE CLAIM', c: '#3a3d44' }, { t: '🇨🇳 CHINA: "NO PROOF"', c: '#c8202a' }, { t: '🇸🇬 SINGAPORE: "NEVER CHECKED HER"', c: '#c8202a', s: 24 }, { t: 'PROVEN SO FAR: NOTHING', c: '#2a5aaa' }], { y: 410, gap: 140, title: 'WHAT EACH SIDE SAYS' }); }; return k.cam([2.4, 1.6, 2.4 - kk], [0, 0.8, -1.5], 44); },
""",
 '218-downfall-3-chips-walked-out': r"""
    route: (t, kk) => { k.only(street); show(gate); hide(brief, guard, sleeper); crateRun(t, 0.6); ov = (ctx) => { mapD(ctx, t, Math.min(1, kk * 1.4), ['USA', 'SINGAPORE', 'MALAYSIA', 'CHINA'], { title: 'THE REPORTED ROUTE', hot: 'CHINA' }); if (kk > 0.6) box(ctx, 360, 270, 420, 66, '≈ 240,000 CHIPS', '#c8202a', cl((kk - 0.6) * 4), 32); }; return k.cam([0, 2.6, 4.4], [0, 0.4, 0], 46); },
    where: (t, kk) => { k.only(street); show(gate); hide(brief, guard, sleeper); crateRun(t, 1.2); ov = (ctx) => { flow(ctx, Math.min(1, kk * 1.4), [{ t: '🇺🇸 NVIDIA SELLS CHIPS', c: '#1f2a14' }, { t: '🇸🇬 BOUGHT IN SINGAPORE (LEGAL)', c: '#2a5aaa', s: 24 }, { t: '🇲🇾 MOVED TO MALAYSIA', c: '#3a3d44' }, { t: '🇨🇳 ENDS UP IN CHINA (BANNED)', c: '#c8202a', s: 24, ac: '#ff3a3a', dash: true }], { y: 410, gap: 140, title: 'HOW IT REPORTEDLY WORKED' }); }; return k.cam([-2.2, 1.0, -3.2], [0, 0.5, 0], 44); },
    math: (t, kk) => { k.only(street); hide(gate, brief, guard, sleeper); crateRun(t, 0.8); ov = (ctx) => { gridD(ctx, t, Math.min(1, kk * 1.6)); if (kk > 0.4) mathD(ctx, cl((kk - 0.4) * 1.8), '$7,500,000,000 ÷ 240,000 CHIPS', '≈ $31,000', 'A CAR 🚗 EACH'); }; return k.cam([0, 4.2, 5], [0, 0.3, 0], 50); },
""",
 '219-downfall-4-the-email': r"""
    who: (t, kk) => { k.only(office); show(boardroom); hide(jh, lap, ...staff); suits.forEach((s, i) => s.pose('idle', t + i)); ov = (ctx) => { orgD(ctx, Math.min(1, kk * 1.4), { tags: [{ i: 1, t: '🔍 CHECKS', x: 560, dy: 85, c: '#c8202a' }], boss: '👔 JENSEN (THE BOSS)', bossCol: kk > 0.75 ? '#c8202a' : '#1f2a14' }); }; return k.cam([0, 2.3, 3.4], [0, 1.1, -1.0], 46); },
""",
 '220-downfall-5-190-billion': r"""
    compare: (t, kk) => { k.only(office); show(money); hide(boardroom, inv); money.rotation.y = t; money.scale.setScalar(Math.max(0.05, 1 - kk)); ov = (ctx) => { panel(ctx, 330, 470); title(ctx, 'HOW BIG IS $190 BILLION?', 375); box(ctx, 360, 470, 560, 80, '$190,000,000,000', '#1f2a14', stepU(kk, 0, 3), 40, '#b8ff40'); box(ctx, 360, 580, 560, 70, '÷ 8.2 BILLION PEOPLE ON EARTH', '#2a5aaa', stepU(kk, 1, 3), 28); box(ctx, 360, 690, 560, 80, '≈ $23 FOR EVERY HUMAN', '#c8202a', stepU(kk, 2, 3), 36); }; return k.cam([0, 1.4, 1.8], [0, 0.95, -0.6], 40); },
    suit: (t, kk) => { k.only(street); hide(gate, brief, ...crates); law.forEach((l, i) => { l.position.set(-0.8 + i * 0.8, 0, 0); l.pose('idle', t + i); }); ov = (ctx) => { flow(ctx, Math.min(1, kk * 1.3), [{ t: '😡 AN INVESTOR', c: '#e8a03a' }, { t: '⚖️ COURT · SAN JOSE', c: '#3a3d44' }, { t: 'CLAIM: THEY HID A BIG RISK', c: '#c8202a' }, { t: 'BUYERS: OCT 2025 → NOV 2026', c: '#2a5aaa' }], { y: 410, gap: 140, title: 'THE LAWSUIT (A CLAIM, NOT A RULING)', tags: [] }); }; return k.cam([1.4, 1.4, 4.2], [-0.4, 1.0, 0], 44); },
""",
 '221-downfall-6-effective-immediately': r"""
    board: (t, kk) => { k.only(office); show(boardroom); hide(jh); suits.forEach((s, i) => s.pose(i === 1 ? 'talk' : 'idle', t + i)); ov = (ctx) => { orgD(ctx, Math.min(1, kk * 1.5), { title: '11 NOV · THE BOARD DECIDES', boss: kk < 0.6 ? '👔 JENSEN: CEO, PRESIDENT, BOARD' : '❌ JENSEN: RESIGNED', bossCol: kk < 0.6 ? '#1f2a14' : '#c8202a' }); }; return k.cam([0, 2.3, 3.4 - kk * 0.5], [0, 1.1, -1.0], 46); },
    kress: (t, kk) => { k.only(stage); allStage(); show(cfo); cfo.pose(kk < 0.5 ? 'idle' : 'talk', t); ov = (ctx) => { orgD(ctx, Math.min(1, kk * 1.5), { title: '12 NOV · NEW TEMP BOSS', boss: '👩‍💼 COLETTE KRESS (WAS MONEY CHIEF)', bossCol: '#2a5aaa' }); }; return k.close(cfo, { d: 3.4, side: 0.3 }); },
""",
 '222-downfall-7-congress': r"""
    watch: (t, kk) => { k.only(stage); allStage(); hide(jh); stage.userData.bigc.rotation.y = t * 0.4; ov = (ctx) => { flow(ctx, Math.min(1, kk * 1.3), [{ t: '📊 17 NOV · RESULTS', c: '#1f2a14' }, { t: '🏛️ 18 NOV · LAWMAKERS', c: '#2a5aaa' }, { t: '🔍 INVESTIGATION · STILL RUNNING', c: '#3a3d44', s: 26 }, { t: '📦 THE CHIPS · REPORTEDLY IN CHINA', c: '#c8202a', s: 26 }], { y: 410, gap: 140, title: 'WHAT TO WATCH NEXT' }); }; return k.cam([0, 1.5, 3.8], [0, 1.2, -1.2], 44); },
    voice: (t, kk) => { k.only(stage); allStage(); chair.visible = true; stage.userData.bigc.visible = false; ov = (ctx) => { panel(ctx, 330, 520); title(ctx, 'NVIDIA ↔ WASHINGTON', 375); box(ctx, 200, 480, 240, 80, '👔 JENSEN', '#1f2a14', stepU(kk, 0, 3), 30); box(ctx, 520, 480, 240, 80, '🏛️ US GOVT', '#2a5aaa', stepU(kk, 0, 3), 30); arrow(ctx, 330, 480, 390, 480, kk < 0.55 ? stepU(kk, 0.6, 3) : 0, '#76b900', 8);
      box(ctx, 360, 620, 520, 70, kk < 0.55 ? '"PLEASE DON\'T BAN OUR CHIPS"' : '🔇 NOBODY TALKING NOW', kk < 0.55 ? '#3a3d44' : '#c8202a', stepU(kk, 1, 3), 28); if (kk > 0.7) box(ctx, 360, 760, 520, 70, 'SILENCE IS EXPENSIVE 💸', '#1f2a14', cl((kk - 0.7) * 4), 30); }; return k.cam([1.4, 1.6, 4.2], [0, 0.85, 0.4], 42); },
""",
}

# Short, simple, dark-humour captions (owner, 15 Nov 2026: captions were long and dry)
CAPS2 = {
 "216-downfall-1-couldnt-fall": "He survived reform school, washing dishes and almost going broke. Then one memo ended it all 💀\nPart 1/7. Part 2 is next 👇",
 "217-downfall-2-the-memo": "US spies say his close friend worked for China. China says no. Nothing is proven. Yet 🕵️\nPart 2/7 👇",
 "218-downfall-3-chips-walked-out": "America banned these chips from China. A report says 240,000 got there anyway. That's not a leak. That's a moving company 📦\nPart 3/7 👇",
 "219-downfall-4-the-email": "On a Sunday he emailed his whole company: \"I'm sorry.\" The same day, his own board started investigating him ✉️\nPart 4/7 👇",
 "220-downfall-5-190-billion": "One Monday, Nvidia lost $190 billion. About $23 for every person on Earth. Gone before dinner 📉\nPart 5/7 👇",
 "221-downfall-6-effective-immediately": "33 years building the company. It ended with two words: effective immediately. The President called him a legend. People usually say that at funerals 🪑\nPart 6/7 👇",
 "222-downfall-7-congress": "He's gone. The chips aren't. And now Congress wants a word 🏛️\nSet up, or his own fault? Comment 👇"
}
