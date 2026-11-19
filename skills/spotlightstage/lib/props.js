// PROPS: a shared library of card cut-out drawings for Spotlight Stage (owner 18 Nov 2026: "elite look perfect, just add more to the kit").
// Every function returns an item list for the style's cutout(items, o): { pts, fill, cut, ink, holes } shapes, { line, w, color } strokes and
// { draw(c) } free painting (y up, units ~ metres). Items stand on y = 0 and are centred on x = 0 unless the comment says otherwise.
// Use in a style, after its own helpers:  const P = PROPS({ rect, ell, round, strip, label, INK, SKINC, TAU });
//   then e.g.  hung(cutout(P.jet(), { seed: 50, res: 220 }), Z.mid, [[0, 0.9]])   or   onSlot(cutout(P.person(1.75, { hat: 'top', cane: true })), Z.crowd, -1, 0.45)
// P.list() names everything. Nothing here touches THREE: it is pure drawing data, so a style can recolour any item before cutting it.
globalThis.PROPS = (H) => {
  const { rect, ell, round, strip, label, INK, SKINC, TAU } = H;
  const GOLD = '#c99a3a', GOLDL = '#e8c060', GREEN = '#2f5a2a', CASH = '#9ab890', CRIMSON = '#9a1424', NAVY = '#1e2a4a', PAPER = '#ece6d6', STEEL = '#8a8f96';
  const OS = (w = 700) => `${w} 100px "Oswald"`, PF = '800 100px "Playfair Display"';
  const at = (items, dx, dy = 0, s = 1) => items.map((it) => { const o = Object.assign({}, it); const f = ([x, y]) => [x * s + dx, y * s + dy];
    if (o.pts) o.pts = o.pts.map(f); if (o.holes) o.holes = o.holes.map((h) => h.map(f)); if (o.line) o.line = o.line.map(f);
    if (o.draw) { const d = o.draw; o.draw = (c) => { c.translate(dx, dy); c.scale(s, s); d(c); }; } return o; });
  const text = (t, x, y, size, color = INK, font = OS()) => ({ draw(c) { label(c, t, x, y, size, font, color); } });
  const P = {};

  // ---------------------------------------------------------------- people
  // person(h, o): front view, height h. o: coat, legs, skin, hair, hairBack (long hair), beard, moustache, glasses, mood ('sad' | 'smile' | 'shock'),
  //   hat ('top' | 'bowler' | 'cap' | 'crown' | 'bonnet' | 'hard' | 'chef' | 'cowboy'), hatCol, tie, collar, dress (a long skirt), kid (child proportions),
  //   hold ('case' | 'bag' | 'cane' | 'phone' | 'sign' | 'cash' | 'glass' | 'pan' | 'gavel'), holdText (for 'sign'), point (right arm raised), badge (a star).
  P.person = (h, o = {}) => {
    const it = [], k = o.kid ? 1.12 : 1, Q = (x, y) => [x * h * k, y * h], coat = o.coat || NAVY, skin = o.skin || SKINC, hy = o.kid ? 0.88 : 0.92, hr = o.kid ? 0.1 : 0.075;
    if (o.dress) it.push({ pts: [Q(-0.19, 0), Q(0.19, 0), Q(0.13, 0.5), Q(-0.13, 0.5)], fill: o.dress === true ? coat : o.dress });
    else it.push({ pts: [Q(-0.11, 0), Q(-0.06, 0), Q(-0.05, 0.45), Q(0.05, 0.45), Q(0.06, 0), Q(0.11, 0), Q(0.12, 0.62), Q(-0.12, 0.62)], fill: o.legs || '#2a2a30' });
    it.push({ pts: [Q(-0.12, 0), Q(-0.04, 0), Q(-0.05, 0.03), Q(-0.12, 0.03)], fill: '#14110e', ink: 0.006 }, { pts: [Q(0.04, 0), Q(0.12, 0), Q(0.12, 0.03), Q(0.05, 0.03)], fill: '#14110e', ink: 0.006 });
    if (o.hairBack) it.push({ pts: ell(0, (hy - 0.06) * h, hr * 1.3 * h, 0.16 * h, 18), fill: o.hairBack });
    it.push({ pts: round([Q(-0.16, 0.42), Q(0.16, 0.42), Q(0.15, 0.78), Q(0.08, 0.84), Q(-0.08, 0.84), Q(-0.15, 0.78)], 2), fill: coat });
    if (o.collar || o.tie) it.push({ pts: [Q(-0.05, 0.84), Q(0.05, 0.84), Q(0, 0.74)], fill: o.collar || '#f4f0e6', cut: false, ink: 0.006 });
    if (o.tie) it.push({ pts: [Q(-0.015, 0.8), Q(0.015, 0.8), Q(0.025, 0.6), Q(0, 0.57), Q(-0.025, 0.6)], fill: o.tie, cut: false, ink: 0.005 });
    if (o.badge) it.push({ pts: Array.from({ length: 10 }, (_, i) => { const r = (i % 2 ? 0.018 : 0.04) * h, a = Math.PI / 2 + i * Math.PI / 5; return [-0.08 * h + Math.cos(a) * r, 0.72 * h + Math.sin(a) * r]; }), fill: GOLDL, cut: false, ink: 0.004 });
    const hand = (x, y) => ({ pts: ell(x * h * k, y * h, 0.03 * h, 0.03 * h, 10), fill: skin });
    if (o.point) it.push({ pts: strip([Q(0.13, 0.76), Q(0.2, 0.92), Q(0.24, 1.05)], 0.06 * h), fill: coat }, hand(0.245, 1.07));
    else it.push(hand(0.165, 0.43));
    it.push(hand(-0.165, 0.43));
    it.push({ pts: ell(0, hy * h, hr * h, (hr + 0.01) * h, 18), fill: skin });
    if (o.hair) it.push({ pts: ell(0, (hy + 0.035) * h, (hr + 0.006) * h, 0.06 * h, 16, 0, Math.PI), fill: o.hair });
    if (o.beard) it.push({ pts: ell(0, (hy - 0.05) * h, (hr - 0.004) * h, 0.05 * h, 14, Math.PI, TAU), fill: o.beard });
    if (o.moustache) it.push({ pts: strip([[-0.035 * h, (hy - 0.035) * h], [0, (hy - 0.028) * h], [0.035 * h, (hy - 0.035) * h]], 0.012 * h), fill: o.moustache, ink: 0 });
    const ey = (hy + 0.005) * h; it.push({ pts: ell(-0.026 * h, ey, 0.007 * h, 0.009 * h, 8), fill: INK, cut: false, ink: 0 }, { pts: ell(0.026 * h, ey, 0.007 * h, 0.009 * h, 8), fill: INK, cut: false, ink: 0 });
    if (o.glasses) it.push({ line: [Q(-0.05, hy + 0.005), Q(0.05, hy + 0.005)], w: 0.012 * h * 3, color: INK });
    const my = (hy - 0.045) * h;
    if (o.mood === 'sad') it.push({ line: [[-0.022 * h, my - 0.006 * h], [0, my], [0.022 * h, my - 0.006 * h]], w: 0.016 * h, color: INK });
    else if (o.mood === 'smile') it.push({ line: [[-0.024 * h, my + 0.006 * h], [0, my - 0.006 * h], [0.024 * h, my + 0.006 * h]], w: 0.016 * h, color: INK });
    else if (o.mood === 'shock') it.push({ pts: ell(0, my, 0.014 * h, 0.018 * h, 10), fill: INK, cut: false, ink: 0 });
    const hc = o.hatCol, top = (hy + hr + 0.005) * h;
    if (o.hat === 'top') it.push({ pts: [[-0.12 * h, top - 0.03 * h], [0.12 * h, top - 0.03 * h], [0.08 * h, top], [0.08 * h, top + 0.17 * h], [-0.08 * h, top + 0.17 * h], [-0.08 * h, top]], fill: hc || '#1a1a1e' }, { pts: rect(-0.08 * h, top + 0.01 * h, 0.08 * h, top + 0.035 * h), fill: o.band || CRIMSON, cut: false, ink: 0.004 });
    if (o.hat === 'bowler') it.push({ pts: ell(0, top - 0.03 * h, 0.075 * h, 0.08 * h, 16, 0, Math.PI), fill: hc || '#1a1a1e' }, { pts: rect(-0.11 * h, top - 0.04 * h, 0.11 * h, top - 0.022 * h), fill: hc || '#1a1a1e' });
    if (o.hat === 'cap') it.push({ pts: ell(0, top - 0.03 * h, 0.09 * h, 0.06 * h, 14, 0, Math.PI), fill: hc || '#3a2a1a' }, { pts: rect(0, top - 0.035 * h, 0.13 * h, top - 0.02 * h), fill: hc || '#3a2a1a' });
    if (o.hat === 'hard') it.push({ pts: ell(0, top - 0.035 * h, 0.095 * h, 0.075 * h, 16, 0, Math.PI), fill: hc || '#f0c020' }, { pts: rect(-0.12 * h, top - 0.045 * h, 0.12 * h, top - 0.025 * h), fill: hc || '#f0c020' });
    if (o.hat === 'chef') it.push({ pts: round([[-0.07 * h, top - 0.03 * h], [0.07 * h, top - 0.03 * h], [0.1 * h, top + 0.12 * h], [-0.1 * h, top + 0.12 * h]], 2), fill: hc || '#f8f6f0' });
    if (o.hat === 'cowboy') it.push({ pts: [[-0.16 * h, top - 0.03 * h], [0.16 * h, top - 0.03 * h], [0.13 * h, top - 0.005 * h], [0.07 * h, top], [0.06 * h, top + 0.09 * h], [0, top + 0.07 * h], [-0.06 * h, top + 0.09 * h], [-0.07 * h, top], [-0.13 * h, top - 0.005 * h]], fill: hc || '#8a5a2a' });
    if (o.hat === 'crown') it.push({ pts: [[-0.08 * h, top - 0.02 * h], [0.08 * h, top - 0.02 * h], [0.09 * h, top + 0.09 * h], [0.045 * h, top + 0.04 * h], [0, top + 0.1 * h], [-0.045 * h, top + 0.04 * h], [-0.09 * h, top + 0.09 * h]], fill: hc || GOLDL }, { pts: ell(0, top + 0.02 * h, 0.012 * h, 0.012 * h, 8), fill: CRIMSON, cut: false, ink: 0.003 });
    if (o.hat === 'bonnet') it.push({ pts: ell(0, (hy + 0.03) * h, (hr + 0.025) * h, 0.08 * h, 16, 0, Math.PI), fill: hc || '#16161a' }, { pts: strip([[-0.07 * h, (hy - 0.02) * h], [-0.05 * h, (hy - 0.08) * h]], 0.012 * h), fill: hc || '#16161a', ink: 0 });
    const R = 0.165 * h * k, Ry = 0.43 * h;
    if (o.hold === 'case') it.push({ pts: round(rect(R - 0.1 * h, Ry - 0.2 * h, R + 0.1 * h, Ry - 0.03 * h), 1), fill: '#4a2a18' }, { pts: rect(R - 0.03 * h, Ry - 0.03 * h, R + 0.03 * h, Ry), fill: '#2a1a10', ink: 0.004 }, { pts: rect(R - 0.012 * h, Ry - 0.1 * h, R + 0.012 * h, Ry - 0.075 * h), fill: GOLDL, cut: false, ink: 0.003 });
    if (o.hold === 'bag') it.push(...at(P.moneyBag(), R, Ry - 0.3 * h, 0.35 * h));
    if (o.hold === 'cash') it.push(...at(P.cashStack(), R, Ry - 0.02 * h, 0.12 * h));
    if (o.hold === 'cane') it.push({ pts: strip([[R + 0.01 * h, 0], [R + 0.01 * h, Ry + 0.04 * h], [R + 0.05 * h, Ry + 0.07 * h], [R + 0.08 * h, Ry + 0.04 * h]], 0.016 * h), fill: '#3a2414' });
    if (o.hold === 'phone') it.push({ pts: round(rect(R - 0.025 * h, Ry, R + 0.025 * h, Ry + 0.1 * h), 1), fill: '#1a1a1e' }, { pts: rect(R - 0.018 * h, Ry + 0.012 * h, R + 0.018 * h, Ry + 0.088 * h), fill: '#6ab0e8', cut: false, ink: 0 });
    if (o.hold === 'glass') it.push({ pts: [[R - 0.03 * h, Ry + 0.1 * h], [R + 0.03 * h, Ry + 0.1 * h], [R + 0.005 * h, Ry + 0.04 * h], [R + 0.005 * h, Ry], [R + 0.025 * h, Ry - 0.01 * h], [R - 0.025 * h, Ry - 0.01 * h], [R - 0.005 * h, Ry], [R - 0.005 * h, Ry + 0.04 * h]], fill: '#f0e0a0' });
    if (o.hold === 'pan') it.push({ pts: ell(R + 0.04 * h, Ry + 0.06 * h, 0.13 * h, 0.04 * h, 18), fill: STEEL });
    if (o.hold === 'gavel') it.push(...at(P.gavel(), R + 0.02 * h, Ry - 0.02 * h, 0.35 * h));
    if (o.hold === 'sign') it.push({ pts: rect(R - 0.012 * h, Ry - 0.05 * h, R + 0.012 * h, Ry + 0.45 * h), fill: '#6a4a2a' }, { pts: rect(R - 0.22 * h, Ry + 0.3 * h, R + 0.22 * h, Ry + 0.55 * h), fill: '#f4ead0' }, text(o.holdText || 'HELP', R, Ry + 0.425 * h, 0.09 * h * Math.min(1, 5 / (o.holdText || 'HELP').length), CRIMSON));
    return it;
  };
  P.crowd = (n = 7, h = 1.5, o = {}) => { const COATS = ['#3a4a6a', '#5a3a3a', '#4a4a3a', '#2a2a30', '#6a5a4a', '#3a5a4a', '#5a4a6a'], HATS = ['bowler', '', 'cap', '', 'top', '', 'bonnet'];
    return Array.from({ length: n }, (_, i) => at(P.person(h * (0.92 + (i % 3) * 0.05), Object.assign({ coat: COATS[i % COATS.length], hair: ['#2a1a12', '#5a3a1a', '#1a1410', '#8a6a3a'][i % 4], hat: o.hats === false ? '' : HATS[i % HATS.length],
      dress: HATS[i % HATS.length] === 'bonnet' ? '#4a3a4a' : false, mood: o.mood, hold: o.signs && i % 3 === 1 ? 'sign' : undefined, holdText: o.signs && o.signs[i % o.signs.length] }, o.each || {})), (i - (n - 1) / 2) * (o.gap || 0.42) * h / 1.5)).flat(); };

  // ---------------------------------------------------------------- money and wealth
  P.moneyBag = (sym = '$') => [{ pts: round([[-0.34, 0], [0.34, 0], [0.42, 0.33], [0.26, 0.6], [0.11, 0.68], [-0.11, 0.68], [-0.26, 0.6], [-0.42, 0.33]], 2), fill: '#c9a46a' },
    { pts: round([[-0.14, 0.64], [0.14, 0.64], [0.2, 0.86], [0.08, 0.78], [0, 0.9], [-0.08, 0.78], [-0.2, 0.86]], 1), fill: '#b8925a' }, { pts: rect(-0.15, 0.62, 0.15, 0.68), fill: '#6a3a1a' }, text(sym, 0, 0.3, 0.42, GREEN, PF)];
  P.coinStack = (n = 6) => { const it = []; for (let i = 0; i < n; i++) it.push({ pts: round(rect(-0.2 + (i % 2) * 0.015, i * 0.07, 0.2 + (i % 2) * 0.015, i * 0.07 + 0.07), 1), fill: i % 2 ? GOLD : GOLDL, ink: 0.008 });
    it.push({ pts: ell(0.015 * (n % 2), n * 0.07 + 0.02, 0.2, 0.04, 20), fill: GOLDL, ink: 0.008 }); return it; };
  P.goldBar = () => [{ pts: [[-0.36, 0], [0.36, 0], [0.28, 0.2], [-0.28, 0.2]], fill: GOLD }, { pts: [[-0.26, 0.17], [0.26, 0.17], [0.22, 0.2], [-0.22, 0.2]], fill: GOLDL, cut: false, ink: 0.005 }, text('999.9', 0, 0.09, 0.07, '#6a4a10')];
  P.goldPile = () => [...at(P.goldBar(), -0.38), ...at(P.goldBar(), 0.38), ...at(P.goldBar(), 0, 0.2), ...at(P.goldBar(), 0.76), ...at(P.goldBar(), 0.38, 0.2), ...at(P.goldBar(), 0.2, 0.4)];
  P.banknote = (v = '100') => [{ pts: rect(-0.42, 0, 0.42, 0.4), fill: CASH }, { pts: rect(-0.38, 0.03, 0.38, 0.37), fill: '#b8d0aa', cut: false, ink: 0.006 }, { pts: ell(0, 0.2, 0.09, 0.12, 16), fill: '#7a9a6a', cut: false, ink: 0.006 },
    text(v, -0.27, 0.29, 0.08, GREEN), text(v, 0.27, 0.1, 0.08, GREEN)];
  P.cashStack = () => [...[0, 1, 2, 3, 4].map((i) => ({ pts: rect(-0.42 + (i % 2) * 0.02, i * 0.06, 0.42 + (i % 2) * 0.02, i * 0.06 + 0.06), fill: i % 2 ? CASH : '#a8c49a', ink: 0.006 })),
    ...at(P.banknote(), 0, 0.3), { pts: rect(-0.06, 0.28, 0.06, 0.72), fill: '#f2e8c8', cut: false, ink: 0.005 }];
  P.cheque = (to = 'PAY TO THE ORDER OF', amount = '$1,000,000') => [{ pts: rect(-0.9, 0, 0.9, 0.75), fill: '#e8f0e2' }, text('FIRST NATIONAL BANK', -0.35, 0.64, 0.07, NAVY), text(to, -0.4, 0.44, 0.065, INK),
    { pts: round(rect(0.25, 0.36, 0.82, 0.54), 1), fill: '#ffffff', cut: false, ink: 0.006 }, text(amount, 0.535, 0.45, 0.1, CRIMSON), { line: [[-0.8, 0.18], [0.1, 0.18]], w: 0.008 }, { line: [[0.3, 0.18], [0.82, 0.18]], w: 0.008 }];
  P.piggyBank = () => [{ pts: ell(0, 0.42, 0.5, 0.34, 30), fill: '#f0a0b0' }, { pts: ell(0.5, 0.45, 0.1, 0.13, 14), fill: '#e88a9e' }, ...[[0.47, 0.47], [0.53, 0.47]].map(([x, y]) => ({ pts: ell(x, y, 0.015, 0.025, 6), fill: INK, cut: false, ink: 0 })),
    { pts: [[0.22, 0.7], [0.32, 0.88], [0.38, 0.66]], fill: '#e88a9e' }, ...[-0.3, -0.12, 0.14, 0.3].map((x) => ({ pts: rect(x - 0.06, 0, x + 0.06, 0.16), fill: '#e88a9e' })), { pts: rect(-0.12, 0.72, 0.12, 0.75), fill: INK, cut: false, ink: 0 },
    { pts: ell(0.32, 0.55, 0.02, 0.025, 8), fill: INK, cut: false, ink: 0 }];
  P.safe = (open = false) => [{ pts: round(rect(-0.55, 0, 0.55, 1.15), 1), fill: '#3a3e44' }, { pts: rect(-0.45, 0.1, 0.45, 1.05), fill: open ? '#1a1a1e' : '#4a5058', cut: false, ink: 0.01 },
    ...(open ? [...at(P.goldBar(), 0, 0.12, 0.9), ...at(P.cashStack(), 0, 0.6, 0.8)] : [{ pts: ell(0.05, 0.6, 0.17, 0.17, 24), fill: '#8a8f96', cut: false }, { pts: ell(0.05, 0.6, 0.05, 0.05, 12), fill: '#2a2a30', cut: false }, { pts: rect(0.3, 0.45, 0.36, 0.75), fill: '#8a8f96', cut: false, ink: 0.006 }]),
    { pts: rect(-0.5, -0.06, -0.35, 0), fill: '#2a2a30' }, { pts: rect(0.35, -0.06, 0.5, 0), fill: '#2a2a30' }];
  P.diamond = (col = '#bfe6ff') => [{ pts: [[0, 0], [0.42, 0.42], [0.28, 0.6], [-0.28, 0.6], [-0.42, 0.42]], fill: col }, { line: [[-0.42, 0.42], [0.42, 0.42]], w: 0.01 }, { line: [[-0.14, 0.6], [-0.2, 0.42], [0, 0], [0.2, 0.42], [0.14, 0.6]], w: 0.008 },
    { pts: [[-0.12, 0.56], [-0.04, 0.5], [-0.12, 0.45]], fill: '#ffffff', cut: false, ink: 0 }];
  P.ring = () => [{ pts: ell(0, 0.3, 0.3, 0.3, 30), holes: [ell(0, 0.3, 0.22, 0.22, 30)], fill: GOLDL }, ...at(P.diamond(), 0, 0.5, 0.45)];
  P.crown = () => [{ pts: [[-0.5, 0], [0.5, 0], [0.56, 0.5], [0.28, 0.28], [0, 0.6], [-0.28, 0.28], [-0.56, 0.5]], fill: GOLDL }, { pts: rect(-0.5, 0, 0.5, 0.12), fill: GOLD, cut: false, ink: 0.008 },
    ...[[-0.3, 0.06, CRIMSON], [0, 0.06, '#2a6ab8'], [0.3, 0.06, '#2a8a4a']].map(([x, y, c]) => ({ pts: ell(x, y, 0.05, 0.04, 10), fill: c, cut: false, ink: 0.005 })), ...[[-0.56, 0.5], [0, 0.6], [0.56, 0.5]].map(([x, y]) => ({ pts: ell(x, y, 0.05, 0.05, 10), fill: '#f4f0e6' }))];
  P.trophy = (t = '#1') => [{ pts: rect(-0.3, 0, 0.3, 0.12), fill: '#3a2a1a' }, { pts: rect(-0.08, 0.12, 0.08, 0.4), fill: GOLD }, { pts: [...ell(0, 0.72, 0.32, 0.36, 20, Math.PI, TAU), [0.32, 0.95], [-0.32, 0.95]], fill: GOLDL },
    { pts: strip(ell(-0.34, 0.75, 0.12, 0.1, 12, Math.PI / 2, Math.PI * 1.5), 0.04), fill: GOLD }, { pts: strip(ell(0.34, 0.75, 0.12, 0.1, 12, -Math.PI / 2, Math.PI / 2), 0.04), fill: GOLD }, text(t, 0, 0.7, 0.2, '#6a4a10')];
  P.champagne = () => [{ pts: [[-0.08, 0], [0.08, 0], [0.08, 0.5], [0.035, 0.65], [0.035, 0.85], [-0.035, 0.85], [-0.035, 0.65], [-0.08, 0.5]], fill: '#1e4a2a' }, { pts: rect(-0.04, 0.72, 0.04, 0.88), fill: GOLDL, ink: 0.005 },
    { pts: rect(-0.07, 0.15, 0.07, 0.35), fill: '#f2e8c8', cut: false, ink: 0.005 }];
  P.cigar = () => [{ pts: round(rect(-0.45, 0, 0.4, 0.09), 1), fill: '#7a4a2a' }, { pts: rect(-0.2, -0.005, -0.08, 0.095), fill: CRIMSON, cut: false, ink: 0.004 }, { pts: rect(0.4, 0.005, 0.46, 0.085), fill: '#d8d0c0' },
    { draw(c) { c.strokeStyle = 'rgba(220,220,220,0.6)'; c.lineWidth = 0.025; c.beginPath(); c.moveTo(0.47, 0.06); c.bezierCurveTo(0.6, 0.2, 0.45, 0.35, 0.58, 0.5); c.stroke(); } }];
  P.watch = () => [{ pts: rect(-0.08, -0.3, 0.08, 0.7), fill: '#3a2a1a' }, { pts: ell(0, 0.2, 0.2, 0.2, 26), fill: GOLDL }, { pts: ell(0, 0.2, 0.16, 0.16, 26), fill: '#f8f4ea', cut: false },
    { line: [[0, 0.2], [0, 0.33]], w: 0.015 }, { line: [[0, 0.2], [0.08, 0.2]], w: 0.015 }];

  // ---------------------------------------------------------------- vehicles (side view, nose to +x)
  P.carVintage = (col = '#1a1a1e') => [{ pts: [[-0.95, 0.18], [0.95, 0.18], [0.98, 0.42], [0.55, 0.48], [0.35, 0.8], [-0.45, 0.8], [-0.6, 0.48], [-0.95, 0.42]], fill: col },
    { pts: [[-0.38, 0.5], [-0.05, 0.5], [-0.05, 0.74], [-0.32, 0.74]], fill: '#a8c8e0', cut: false }, { pts: [[0.02, 0.5], [0.4, 0.5], [0.3, 0.74], [0.02, 0.74]], fill: '#a8c8e0', cut: false },
    { pts: ell(0.92, 0.38, 0.05, 0.06, 10), fill: '#f8e8a0', cut: false }, ...[-0.58, 0.6].flatMap((x) => [{ pts: ell(x, 0.2, 0.2, 0.2, 22), fill: '#14110e' }, { pts: ell(x, 0.2, 0.09, 0.09, 14), fill: '#d8d0c0', cut: false }])];
  P.carSport = (col = '#c8101e') => [{ pts: round([[-1.0, 0.15], [1.05, 0.15], [1.08, 0.3], [0.6, 0.42], [0.2, 0.62], [-0.45, 0.6], [-0.85, 0.42], [-1.02, 0.4]], 1), fill: col },
    { pts: [[-0.38, 0.44], [0.15, 0.44], [0.12, 0.58], [-0.35, 0.56]], fill: '#2a3a4a', cut: false }, ...[-0.62, 0.68].flatMap((x) => [{ pts: ell(x, 0.17, 0.17, 0.17, 22), fill: '#14110e' }, { pts: ell(x, 0.17, 0.09, 0.09, 14), fill: '#c0c4c8', cut: false }])];
  P.limo = (col = '#14110e') => [...at(P.carVintage(col), 0, 0).slice(0, 1).map((o) => Object.assign({}, o, { pts: o.pts.map(([x, y]) => [x * 1.7, y]) })),
    ...[-0.9, -0.3, 0.3].map((x) => ({ pts: rect(x, 0.5, x + 0.5, 0.72), fill: '#2a3a4a', cut: false })), ...[-1.1, 1.05].flatMap((x) => [{ pts: ell(x, 0.2, 0.2, 0.2, 22), fill: '#14110e' }, { pts: ell(x, 0.2, 0.09, 0.09, 14), fill: '#c0c4c8', cut: false }])];
  P.jet = (col = '#f4f2ee', stripe = NAVY) => [{ pts: round([[-1.6, 0.2], [1.3, 0.2], [1.7, 0.32], [1.3, 0.5], [-1.3, 0.5], [-1.75, 0.9], [-1.95, 0.9], [-1.75, 0.4]], 1), fill: col },
    { pts: [[-0.3, 0.3], [0.5, 0.3], [-0.45, -0.25], [-0.75, -0.25]], fill: col }, { pts: rect(-1.5, 0.3, 1.3, 0.36), fill: stripe, cut: false, ink: 0 },
    ...[-0.9, -0.6, -0.3, 0, 0.3, 0.6].map((x) => ({ pts: ell(x, 0.42, 0.06, 0.045, 10), fill: '#2a3a4a', cut: false, ink: 0.004 })), { pts: [[1.32, 0.38], [1.55, 0.36], [1.4, 0.46]], fill: '#2a3a4a', cut: false },
    { pts: round(rect(-1.45, 0.5, -1.05, 0.66), 1), fill: '#c0c4c8' }];
  P.yacht = (col = '#f8f6f0') => [{ pts: [[-1.9, 0.25], [1.6, 0.25], [2.2, 0.75], [-2.0, 0.75]], fill: col }, { pts: rect(-1.9, 0.25, 1.65, 0.36), fill: NAVY, cut: false, ink: 0.006 },
    { pts: [[-1.4, 0.75], [1.0, 0.75], [0.7, 1.15], [-1.3, 1.15]], fill: col }, { pts: [[-0.9, 1.15], [0.5, 1.15], [0.3, 1.45], [-0.8, 1.45]], fill: col },
    { pts: rect(-1.2, 0.85, 0.6, 1.02), fill: '#2a3a4a', cut: false, ink: 0.005 }, { pts: rect(-0.7, 1.24, 0.25, 1.36), fill: '#2a3a4a', cut: false, ink: 0.005 }, { pts: rect(-0.25, 1.45, -0.2, 1.9), fill: '#c0c4c8' },
    { draw(c) { c.fillStyle = '#4a7ab0'; c.beginPath(); c.moveTo(-2.4, 0.25); for (let x = -2.4; x <= 2.5; x += 0.1) c.lineTo(x, 0.3 + 0.05 * Math.sin(x * 9)); c.lineTo(2.5, 0); c.lineTo(-2.4, 0); c.fill(); } }, { pts: rect(-2.4, 0, 2.5, 0.28) }];
  P.helicopter = (col = '#2a2a30') => [{ pts: round([[-0.6, 0.2], [0.4, 0.15], [0.75, 0.4], [0.55, 0.7], [-0.4, 0.7], [-0.7, 0.45]], 2), fill: col }, { pts: [[-0.65, 0.5], [-1.7, 0.6], [-1.75, 0.85], [-1.6, 0.85], [-1.55, 0.66], [-0.6, 0.62]], fill: col },
    { pts: [[0.2, 0.42], [0.62, 0.42], [0.5, 0.65], [0.2, 0.65]], fill: '#a8c8e0', cut: false }, { pts: rect(-1.4, 0.82, 1.4, 0.86), fill: '#3a3a40' }, { pts: rect(-0.04, 0.7, 0.04, 0.84), fill: '#3a3a40' },
    { pts: rect(-0.6, 0, 0.5, 0.04), fill: '#3a3a40' }, { pts: rect(-0.4, 0.04, -0.36, 0.2), fill: '#3a3a40' }, { pts: rect(0.3, 0.04, 0.34, 0.18), fill: '#3a3a40' }];
  P.steamship = () => [{ pts: [[-2.0, 0.2], [1.8, 0.2], [2.3, 0.9], [-2.1, 0.9]], fill: '#1a1a1e' }, { pts: rect(-2.05, 0.2, 2.0, 0.42), fill: CRIMSON, cut: false, ink: 0.006 }, { pts: rect(-1.6, 0.9, 1.4, 1.3), fill: '#f4f0e6' },
    ...[-0.9, -0.1, 0.7].flatMap((x) => [{ pts: rect(x - 0.17, 1.3, x + 0.17, 2.1), fill: '#e8a040' }, { pts: rect(x - 0.17, 1.95, x + 0.17, 2.1), fill: '#1a1a1e', cut: false, ink: 0.005 }]),
    ...Array.from({ length: 12 }, (_, i) => ({ pts: ell(-1.6 + i * 0.3, 0.68, 0.045, 0.045, 8), fill: '#f8e8a0', cut: false, ink: 0.004 }))];
  P.train = () => [{ pts: rect(-1.3, 0.25, 0.9, 0.95), fill: '#1a1a1e' }, { pts: rect(0.3, 0.95, 0.9, 1.3), fill: '#1a1a1e' }, { pts: rect(-1.1, 0.95, -0.85, 1.4), fill: '#1a1a1e' }, { pts: [[-1.2, 1.4], [-0.75, 1.4], [-0.85, 1.55], [-1.1, 1.55]], fill: '#1a1a1e' },
    { pts: [[0.9, 0.25], [1.25, 0.25], [1.05, 0.5], [0.9, 0.5]], fill: CRIMSON }, { pts: rect(0.4, 0.98, 0.8, 1.2), fill: '#f8e8a0', cut: false }, ...[-0.9, -0.3, 0.4].map((x) => ({ pts: ell(x, 0.25, 0.24, 0.24, 22), fill: CRIMSON })),
    { pts: rect(-1.3, 0.45, 0.9, 0.52), fill: GOLD, cut: false, ink: 0 }];
  P.rocket = () => [{ pts: [[-0.22, 0.3], [0.22, 0.3], [0.22, 1.6], [0, 2.1], [-0.22, 1.6]], fill: '#f4f2ee' }, { pts: [[-0.22, 0.3], [-0.5, 0], [-0.5, 0.45], [-0.22, 0.75]], fill: CRIMSON }, { pts: [[0.22, 0.3], [0.5, 0], [0.5, 0.45], [0.22, 0.75]], fill: CRIMSON },
    { pts: ell(0, 1.3, 0.12, 0.12, 16), fill: '#6ab0e8', cut: false }, { pts: [[-0.16, 0.3], [0.16, 0.3], [0, -0.35]], fill: '#ffb030' }];

  // ---------------------------------------------------------------- buildings and places (flats; widths noted)
  P.mansion = (w = 3.2) => { const it = [{ pts: rect(-w / 2, 0, w / 2, 1.9), fill: '#efe6d2' }, { pts: [[-w / 2 - 0.1, 1.9], [w / 2 + 0.1, 1.9], [0, 2.6]], fill: '#7a2a24' }, { pts: [[-0.7, 1.9], [0.7, 1.9], [0, 2.35]], fill: '#efe6d2', cut: false }];
    for (let x = -0.55; x <= 0.56; x += 0.37) it.push({ pts: rect(x - 0.06, 0.15, x + 0.06, 1.85), fill: '#f8f4ea', cut: false, ink: 0.006 });
    for (const x of [-w / 2 + 0.35, -w / 2 + 0.8, w / 2 - 0.8, w / 2 - 0.35]) for (const y of [0.35, 1.15]) it.push({ pts: rect(x - 0.14, y, x + 0.14, y + 0.5), fill: '#f8d888', cut: false, ink: 0.006 });
    it.push({ pts: rect(-0.2, 0, 0.2, 0.7), fill: '#3a2414', cut: false }, { pts: rect(-w / 2 - 0.1, 0, w / 2 + 0.1, 0.12), fill: '#c8bca4', cut: false, ink: 0.006 }); return it; };
  P.bank = (name = 'BANK') => { const it = [{ pts: [[-1.6, 0], [1.6, 0], [1.6, 2.2], [0, 2.8], [-1.6, 2.2]], fill: '#c8c0b0' }, { pts: rect(-1.7, 2.1, 1.7, 2.3), fill: '#a8a090' }];
    for (let x = -1.25; x <= 1.3; x += 0.62) it.push({ pts: rect(x - 0.11, 0.25, x + 0.11, 2.05), fill: '#e0d8c8', cut: false, ink: 0.008 });
    it.push({ pts: rect(-1.6, 0, 1.6, 0.25), fill: '#a8a090', cut: false }, text(name, 0, 2.45, 0.2, INK)); return it; };
  P.skyscraper = (w = 0.9, h = 4, col = '#3a4258') => { const it = [{ pts: [[-w / 2, 0], [w / 2, 0], [w / 2, h], [w * 0.3, h], [w * 0.3, h + 0.25], [-w * 0.3, h + 0.25], [-w * 0.3, h], [-w / 2, h]], fill: col }];
    for (let y = 0.3; y < h - 0.2; y += 0.32) for (let x = -w / 2 + 0.12; x < w / 2 - 0.1; x += 0.2) it.push({ pts: rect(x, y, x + 0.1, y + 0.16), fill: (Math.round(x * 13 + y * 7) % 3) ? '#f8d888' : '#2a3040', cut: false, ink: 0 }); return it; };
  P.skyline = (w = 6) => { const it = []; let x = -w / 2, i = 0; while (x < w / 2 - 0.3) { const bw = 0.5 + (i * 37 % 5) * 0.12, bh = 1.6 + (i * 53 % 7) * 0.45; it.push(...at(P.skyscraper(bw, bh, ['#2a3248', '#343c54', '#262c40'][i % 3]), x + bw / 2)); x += bw + 0.04; i++; } return it; };
  P.factory = () => [{ pts: [[-1.8, 0], [1.8, 0], [1.8, 1.2], [1.2, 1.6], [1.2, 1.2], [0.6, 1.6], [0.6, 1.2], [0, 1.6], [0, 1.2], [-1.8, 1.2]], fill: '#8a4a3a' }, { pts: rect(-1.5, 1.2, -1.2, 2.8), fill: '#6a3a2a' }, { pts: rect(-0.9, 1.2, -0.65, 2.4), fill: '#6a3a2a' },
    ...[-1.3, -0.6, 0.1, 0.8, 1.4].map((x) => ({ pts: rect(x - 0.15, 0.4, x + 0.15, 0.9), fill: '#f8d888', cut: false, ink: 0.006 })),
    { draw(c) { c.fillStyle = 'rgba(90,90,96,0.55)'; [[-1.35, 3.0, 0.25], [-1.2, 3.35, 0.32], [-0.78, 2.6, 0.2], [-0.6, 2.9, 0.26]].forEach(([x, y, r]) => { c.beginPath(); c.ellipse(x, y, r, r * 0.8, 0, 0, TAU); c.fill(); }); } }];
  P.oilDerrick = () => [{ pts: [[-0.6, 0], [-0.45, 0], [-0.06, 2.6], [0.06, 2.6], [0.45, 0], [0.6, 0], [0.12, 2.9], [-0.12, 2.9]], fill: '#3a3a40' },
    { draw(c) { c.strokeStyle = '#3a3a40'; c.lineWidth = 0.04; for (let y = 0.4; y < 2.5; y += 0.45) { const a = 0.52 - y * 0.18; c.beginPath(); c.moveTo(-a, y); c.lineTo(a, y + 0.45); c.moveTo(a, y); c.lineTo(-a, y + 0.45); c.stroke(); } } }, { pts: rect(-0.8, 0, 0.8, 0.12), fill: '#2a2a30' }];
  P.house = (col = '#d8c8a8') => [{ pts: rect(-0.8, 0, 0.8, 1.0), fill: col }, { pts: [[-0.95, 1.0], [0.95, 1.0], [0, 1.7]], fill: '#7a3a2a' }, { pts: rect(0.4, 1.2, 0.58, 1.6), fill: '#7a3a2a' },
    { pts: rect(-0.15, 0, 0.15, 0.6), fill: '#5a3a1a', cut: false }, { pts: rect(-0.6, 0.45, -0.3, 0.75), fill: '#f8d888', cut: false }, { pts: rect(0.3, 0.45, 0.6, 0.75), fill: '#f8d888', cut: false }];
  P.island = () => [{ draw(c) { c.fillStyle = '#4a8ac0'; c.fillRect(-2.2, 0, 4.4, 0.3); } }, { pts: rect(-2.2, 0, 2.2, 0.3) }, { pts: [...ell(0, 0.25, 1.4, 0.4, 24, 0, Math.PI)], fill: '#ecd8a0' },
    { pts: strip([[0.2, 0.5], [0.3, 1.2], [0.5, 1.9]], 0.1), fill: '#8a5a2a' }, ...[0, 1, 2, 3, 4].map((i) => { const a = -0.5 + i * 0.6; return { pts: strip([[0.5, 1.9], [0.5 + Math.cos(a) * 0.4, 1.9 + Math.sin(a) * 0.3 + 0.1], [0.5 + Math.cos(a) * 0.7, 1.9 + Math.sin(a) * 0.1 - 0.15]], (u) => 0.16 * (1 - u) + 0.03), fill: '#3a8a3a' }; })];
  P.palm = () => at(P.island(), 0).slice(3);
  P.tombstone = (t = 'R.I.P.') => [{ pts: ell(0, 0.7, 0.4, 0.35, 18, 0, Math.PI), fill: '#9a9a9a' }, { pts: rect(-0.4, 0, 0.4, 0.72), fill: '#9a9a9a' }, text(t, 0, 0.6, 0.14, '#3a3a3a')];
  P.globe = () => [{ pts: rect(-0.3, 0, 0.3, 0.08), fill: '#3a2a1a' }, { pts: rect(-0.03, 0.08, 0.03, 0.25), fill: GOLD }, { pts: ell(0, 0.65, 0.42, 0.42, 30), fill: '#4a8ac0' },
    { pts: round([[-0.25, 0.75], [-0.05, 0.9], [0.05, 0.7], [-0.1, 0.5], [-0.25, 0.55]], 2), fill: '#6aa04a', cut: false, ink: 0.006 }, { pts: round([[0.12, 0.45], [0.3, 0.55], [0.25, 0.35], [0.12, 0.3]], 2), fill: '#6aa04a', cut: false, ink: 0.006 },
    { pts: strip(ell(0, 0.65, 0.5, 0.5, 20, -Math.PI / 2, Math.PI / 2), 0.04), fill: GOLD }];
  P.pin = (col = CRIMSON) => [{ pts: [...ell(0, 0.5, 0.2, 0.2, 20, -0.5, Math.PI + 0.5), [0, 0]], fill: col }, { pts: ell(0, 0.5, 0.08, 0.08, 12), fill: '#f8f4ea', cut: false }];

  // ---------------------------------------------------------------- documents, signs and charts
  P.newspaper = (title = 'THE DAILY HERALD', head1 = 'EXTRA!', head2 = '', sub = '') => [{ pts: rect(-1.15, 0, 1.15, 1.8), fill: PAPER }, text(title, 0, 1.63, 0.12, '#1a1a1a', PF), { draw(c) { c.fillStyle = '#1a1a1a'; c.fillRect(-1.05, 1.5, 2.1, 0.02); } },
    text(head1, 0, 1.25, 0.28, '#1a1a1a'), text(head2, 0, 0.95, 0.24, '#a8141c'), text(sub, 0, 0.72, 0.09, '#1a1a1a'), { draw(c) { c.fillStyle = 'rgba(26,26,26,0.35)'; for (let y = 0.55; y > 0.1; y -= 0.07) c.fillRect(-1.0, y, 2.0, 0.025); } }];
  P.contract = (title = 'CONTRACT', sign = true) => [{ pts: rect(-0.6, 0, 0.6, 1.6), fill: '#f4ecd8' }, text(title, 0, 1.42, 0.13, INK, PF),
    { draw(c) { c.fillStyle = 'rgba(42,28,18,0.35)'; for (let y = 1.2; y > 0.45; y -= 0.08) c.fillRect(-0.48, y, 0.96 - (y * 37 % 3) * 0.08, 0.02); if (sign) { c.strokeStyle = '#1a2a6a'; c.lineWidth = 0.02; c.beginPath(); c.moveTo(-0.4, 0.22); c.bezierCurveTo(-0.25, 0.4, -0.15, 0.05, 0.0, 0.25); c.bezierCurveTo(0.1, 0.38, 0.2, 0.1, 0.4, 0.22); c.stroke(); } } },
    { line: [[-0.48, 0.15], [0.48, 0.15]], w: 0.008 }, { pts: ell(0.4, 0.42, 0.1, 0.1, 16), fill: CRIMSON, cut: false, ink: 0.006 }];
  P.scroll = (title = 'LAST WILL', lines = 6) => [{ pts: rect(-0.7, 0.12, 0.7, 1.9), fill: '#efe3c2' }, { pts: round(rect(-0.8, 1.84, 0.8, 2.02), 1), fill: '#d8c8a0' }, { pts: round(rect(-0.8, 0, 0.8, 0.18), 1), fill: '#d8c8a0' },
    text(title, 0, 1.65, 0.16, INK, PF), { draw(c) { c.fillStyle = 'rgba(42,28,18,0.35)'; for (let i = 0; i < lines; i++) c.fillRect(-0.55, 1.4 - i * 0.16, 1.1 - (i % 3) * 0.15, 0.025); } }];
  P.taxLetter = (head = 'TAX DEMAND', amount = '$ OWED') => [{ pts: rect(-0.6, 0, 0.6, 0.85), fill: '#f4f4ee' }, { pts: rect(-0.6, 0.7, 0.6, 0.85), fill: '#a8141c', cut: false, ink: 0 }, text(head, 0, 0.775, 0.09, '#ffffff'),
    text(amount, 0, 0.45, 0.12, '#a8141c'), { draw(c) { c.fillStyle = 'rgba(26,26,26,0.3)'; for (let y = 0.3; y > 0.08; y -= 0.06) c.fillRect(-0.48, y, 0.96, 0.018); } }];
  P.stamp = (word = 'DENIED', col = '#a8141c') => [{ pts: round(rect(-0.6, 0, 0.6, 0.32), 1), fill: '#f4ead0' }, { pts: round(rect(-0.55, 0.04, 0.55, 0.28), 1), holes: [round(rect(-0.5, 0.07, 0.5, 0.25), 1)], fill: col, cut: false, ink: 0 }, text(word, 0, 0.16, 0.16, col)];
  P.sign = (t = 'SOLD', bg = '#f4ead0', fg = CRIMSON, w = 1.2) => [{ pts: rect(-0.04, 0, 0.04, 1.3), fill: '#6a4a2a' }, { pts: rect(-w / 2, 0.9, w / 2, 1.45), fill: bg }, text(t, 0, 1.175, Math.min(0.3, w * 0.88 / (String(t).length * 0.48)), fg)];   // text shrinks to fit the board
  P.priceTag = (t = '$1') => [{ pts: [[-0.5, -0.25], [0.4, -0.25], [0.6, 0], [0.4, 0.25], [-0.5, 0.25]], fill: '#f0e2b8' }, { pts: ell(0.42, 0, 0.045, 0.045, 10), fill: INK, cut: false }, text(t, -0.05, 0, 0.2, CRIMSON)];
  P.chart = (up = true, w = 2.2, h = 1.5) => { const pts = Array.from({ length: 9 }, (_, i) => [-w / 2 + 0.15 + i * (w - 0.3) / 8, (up ? 0.25 + i * 0.13 : 1.25 - i * 0.12) * h / 1.5 + 0.12 * Math.sin(i * 2.3)]);
    return [{ pts: rect(-w / 2, 0, w / 2, h), fill: '#f4f0e6' }, { draw(c) { c.strokeStyle = 'rgba(42,28,18,0.15)'; c.lineWidth = 0.01; for (let y = 0.2; y < h; y += 0.25) { c.beginPath(); c.moveTo(-w / 2 + 0.1, y); c.lineTo(w / 2 - 0.1, y); c.stroke(); } } },
      { line: pts, w: 0.05, color: up ? '#2a8a3a' : '#c8101e' }, { pts: (() => { const [a, b] = pts.slice(-2), d = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 0.16; return [[b[0] + Math.cos(d) * L, b[1] + Math.sin(d) * L], [b[0] + Math.cos(d + 2.3) * L, b[1] + Math.sin(d + 2.3) * L], [b[0] + Math.cos(d - 2.3) * L, b[1] + Math.sin(d - 2.3) * L]]; })(), fill: up ? '#2a8a3a' : '#c8101e', cut: false, ink: 0 }]; };
  P.arrow = (col = '#2a8a3a', len = 1.2) => [{ pts: [[-len / 2, -0.08], [len / 2 - 0.25, -0.08], [len / 2 - 0.25, -0.22], [len / 2, 0], [len / 2 - 0.25, 0.22], [len / 2 - 0.25, 0.08], [-len / 2, 0.08]], fill: col }];
  P.ticker = (items = ['DOW +2%', 'GOLD 1,900', 'OIL 80', 'TSLA 250']) => [{ pts: rect(-2.4, 0, 2.4, 0.32), fill: '#14110e' }, ...items.map((t, i) => text(t, -1.8 + i * 1.2, 0.16, 0.13, i % 2 ? '#ff5a4a' : '#5aff8a'))];
  P.calendar = (month = 'JAN', day = '1') => [{ pts: rect(-0.4, 0, 0.4, 0.9), fill: '#f8f4ea' }, { pts: rect(-0.4, 0.62, 0.4, 0.9), fill: CRIMSON, cut: false, ink: 0.006 }, text(month, 0, 0.76, 0.14, '#ffffff'), text(day, 0, 0.32, 0.36, INK, PF),
    ...[-0.22, 0.22].map((x) => ({ pts: rect(x - 0.03, 0.85, x + 0.03, 0.98), fill: STEEL }))];
  P.clock = (hr = 3) => [{ pts: ell(0, 0.5, 0.48, 0.48, 32), fill: '#3a2a1a' }, { pts: ell(0, 0.5, 0.4, 0.4, 32), fill: '#f8f4ea', cut: false }, ...Array.from({ length: 12 }, (_, i) => { const a = i * TAU / 12; return { line: [[Math.sin(a) * 0.33, 0.5 + Math.cos(a) * 0.33], [Math.sin(a) * 0.37, 0.5 + Math.cos(a) * 0.37]], w: 0.02 }; }),
    { line: [[0, 0.5], [Math.sin(hr * TAU / 12) * 0.2, 0.5 + Math.cos(hr * TAU / 12) * 0.2]], w: 0.035 }, { line: [[0, 0.5], [0, 0.82]], w: 0.025 }];
  P.hourglass = () => [{ pts: rect(-0.32, 0, 0.32, 0.08), fill: '#6a4a2a' }, { pts: rect(-0.32, 1.02, 0.32, 1.1), fill: '#6a4a2a' }, { pts: [[-0.25, 0.08], [0.25, 0.08], [0.04, 0.55], [0.25, 1.02], [-0.25, 1.02], [-0.04, 0.55]], fill: '#d8eef8' },
    { pts: [[-0.2, 0.08], [0.2, 0.08], [0, 0.3]], fill: '#e8c070', cut: false, ink: 0 }, { pts: [[-0.12, 0.9], [0.12, 0.9], [0.03, 0.62], [-0.03, 0.62]], fill: '#e8c070', cut: false, ink: 0 }];
  P.gavel = () => [{ pts: strip([[-0.05, 0], [0.45, 0.5]], 0.07), fill: '#6a3a1a' }, { pts: (() => { const c = [0.5, 0.55], a = Math.PI / 4, p = (u, v) => [c[0] + Math.cos(a) * u - Math.sin(a) * v, c[1] + Math.sin(a) * u + Math.cos(a) * v]; return [p(-0.1, -0.25), p(0.1, -0.25), p(0.1, 0.25), p(-0.1, 0.25)]; })(), fill: '#5a3018' }];
  P.scales = () => [{ pts: rect(-0.35, 0, 0.35, 0.08), fill: GOLD }, { pts: rect(-0.03, 0.08, 0.03, 1.2), fill: GOLD }, { pts: rect(-0.75, 1.15, 0.75, 1.2), fill: GOLD },
    ...[-0.7, 0.7].flatMap((x) => [{ line: [[x, 1.15], [x - 0.2, 0.75]], w: 0.008 }, { line: [[x, 1.15], [x + 0.2, 0.75]], w: 0.008 }, { pts: ell(x, 0.73, 0.25, 0.06, 16, Math.PI, TAU), fill: GOLDL }])];
  P.lightbulb = (on = true) => [{ pts: [[-0.14, 0.25], [0.14, 0.25], [0.2, 0.42], [-0.2, 0.42]], fill: on ? '#fff0a0' : '#e8e8e0' }, { pts: ell(0, 0.62, 0.3, 0.3, 26), fill: on ? '#fff0a0' : '#e8e8e0' },
    { pts: rect(-0.12, 0, 0.12, 0.27), fill: STEEL }, { draw(c) { c.strokeStyle = 'rgba(40,40,40,0.3)'; c.lineWidth = 0.015; for (let y = 0.05; y < 0.25; y += 0.06) { c.beginPath(); c.moveTo(-0.12, y); c.lineTo(0.12, y + 0.02); c.stroke(); } } }];
  P.padlock = (open = false) => [{ pts: strip(ell(0, open ? 0.65 : 0.55, 0.2, 0.25, 16, 0, Math.PI), 0.07), fill: STEEL }, { pts: round(rect(-0.3, 0, 0.3, 0.55), 1), fill: GOLD }, { pts: ell(0, 0.3, 0.05, 0.06, 10), fill: INK, cut: false }, { pts: rect(-0.02, 0.14, 0.02, 0.28), fill: INK, cut: false, ink: 0 }];
  P.key = () => [{ pts: ell(-0.35, 0.15, 0.15, 0.15, 18), holes: [ell(-0.35, 0.15, 0.06, 0.06, 12)], fill: GOLDL }, { pts: rect(-0.22, 0.12, 0.4, 0.18), fill: GOLDL }, { pts: rect(0.25, 0.02, 0.3, 0.12), fill: GOLDL }, { pts: rect(0.34, 0.04, 0.4, 0.12), fill: GOLDL }];
  P.handcuffs = () => [-0.25, 0.25].map((x) => ({ pts: ell(x, 0.2, 0.18, 0.18, 22), holes: [ell(x, 0.2, 0.12, 0.12, 22)], fill: STEEL })).concat([{ pts: rect(-0.08, 0.17, 0.08, 0.23), fill: STEEL }]);
  P.briefcase = (open = false) => [{ pts: round(rect(-0.55, 0, 0.55, 0.65), 1), fill: '#4a2a18' }, { pts: strip(ell(0, 0.65, 0.15, 0.12, 10, 0, Math.PI), 0.05), fill: '#2a1a10' }, ...(open ? at(P.cashStack(), 0, 0.15, 0.7) : [{ pts: rect(-0.05, 0.5, 0.05, 0.58), fill: GOLDL, cut: false, ink: 0.004 }])];
  P.smartphone = (screen = '#6ab0e8', t = '') => [{ pts: round(rect(-0.25, 0, 0.25, 0.95), 2), fill: '#1a1a1e' }, { pts: rect(-0.21, 0.07, 0.21, 0.88), fill: screen, cut: false, ink: 0 }, text(t, 0, 0.5, 0.1, '#ffffff')];
  P.laptop = (screen = '#2a4a7a') => [{ pts: rect(-0.6, 0.06, 0.6, 0.8), fill: '#3a3e44' }, { pts: rect(-0.53, 0.12, 0.53, 0.74), fill: screen, cut: false, ink: 0 }, { pts: [[-0.75, 0], [0.75, 0], [0.62, 0.07], [-0.62, 0.07]], fill: '#5a5e64' }];
  P.crate = (t = 'CARGO') => [{ pts: rect(-0.45, 0, 0.45, 0.8), fill: '#b08a5a' }, { line: [[-0.45, 0], [0.45, 0.8]], w: 0.04, color: '#8a6a3a' }, { line: [[-0.45, 0.8], [0.45, 0]], w: 0.04, color: '#8a6a3a' }, text(t, 0, 0.4, 0.13, '#3a2414')];
  P.barrel = () => [{ pts: round([[-0.3, 0], [0.3, 0], [0.36, 0.45], [0.3, 0.9], [-0.3, 0.9], [-0.36, 0.45]], 1), fill: '#9a6a3a' }, ...[0.12, 0.45, 0.78].map((y) => ({ pts: rect(-0.36, y - 0.03, 0.36, y + 0.03), fill: '#3a3a40', cut: false, ink: 0 }))];

  // ---------------------------------------------------------------- animals (side view, facing +x)
  P.dog = (col = '#c8904a') => [{ pts: ell(0, 0.42, 0.42, 0.2, 24), fill: col }, ...[-0.3, -0.15, 0.18, 0.32].map((x) => ({ pts: rect(x - 0.05, 0, x + 0.05, 0.35), fill: col })), { pts: ell(0.45, 0.65, 0.16, 0.15, 18), fill: col },
    { pts: ell(0.6, 0.6, 0.09, 0.06, 12), fill: col }, { pts: ell(0.68, 0.62, 0.025, 0.02, 8), fill: INK, cut: false, ink: 0 }, { pts: ell(0.48, 0.69, 0.02, 0.02, 8), fill: INK, cut: false, ink: 0 }, { pts: [[0.35, 0.75], [0.42, 0.75], [0.33, 0.55]], fill: '#8a5a2a' },
    { pts: strip([[-0.4, 0.5], [-0.55, 0.65], [-0.58, 0.75]], 0.05), fill: col }];
  P.cat = (col = '#3a3a40') => [{ pts: ell(0, 0.3, 0.32, 0.17, 22), fill: col }, ...[-0.22, -0.1, 0.12, 0.24].map((x) => ({ pts: rect(x - 0.04, 0, x + 0.04, 0.25), fill: col })), { pts: ell(0.33, 0.5, 0.13, 0.12, 16), fill: col },
    { pts: [[0.25, 0.58], [0.28, 0.72], [0.34, 0.6]], fill: col }, { pts: [[0.36, 0.6], [0.42, 0.72], [0.44, 0.57]], fill: col }, { pts: ell(0.39, 0.52, 0.025, 0.03, 8), fill: '#e8d040', cut: false, ink: 0.004 },
    { pts: strip([[-0.3, 0.35], [-0.5, 0.5], [-0.45, 0.75]], 0.05), fill: col }];
  P.horse = (col = '#7a4a2a') => [{ pts: ell(0, 0.95, 0.6, 0.27, 26), fill: col }, ...[-0.42, -0.28, 0.32, 0.46].map((x) => ({ pts: rect(x - 0.06, 0, x + 0.06, 0.8), fill: col })),
    { pts: strip([[0.45, 1.05], [0.65, 1.4], [0.72, 1.55]], 0.25), fill: col }, { pts: round([[0.62, 1.42], [1.0, 1.32], [1.02, 1.42], [0.78, 1.66]], 1), fill: col }, { pts: ell(0.8, 1.5, 0.025, 0.025, 8), fill: INK, cut: false, ink: 0 },
    { pts: strip([[0.52, 1.25], [0.6, 1.5], [0.7, 1.68]], 0.08), fill: '#2a1a10' }, { pts: strip([[-0.58, 1.0], [-0.72, 0.8], [-0.7, 0.5]], 0.1), fill: '#2a1a10' }];
  P.bird = (col = '#2a2a30') => [{ pts: ell(0, 0.15, 0.2, 0.11, 18), fill: col }, { pts: ell(0.18, 0.25, 0.08, 0.08, 12), fill: col }, { pts: [[0.25, 0.27], [0.36, 0.24], [0.25, 0.21]], fill: '#e8a020' }, { pts: [[-0.08, 0.18], [0.1, 0.18], [-0.12, 0.45]], fill: col }, { pts: [[-0.18, 0.15], [-0.36, 0.22], [-0.34, 0.08]], fill: col }];

  P.list = () => Object.keys(P).filter((n) => n !== 'list' && n !== 'at');
  P.at = at;   // P.at(items, dx, dy, scale): move/scale an item list (to compose several props into one cut-out)
  return P;
};
