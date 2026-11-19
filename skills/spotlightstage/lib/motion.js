// MOTION layer for Spotlight Stage films (owner 19 Nov 2026: "these have very little movement and assets... most of the time the
// narrator is speaking over a still picture"). Every style calls MOTION_BUILD at the end of build() and MOT.update(t) right after
// its own camera, so all films get, without touching their scenery:
//   1. a camera that never rests: each spoken line starts a new move (push in, drift left, pull wide, drift right), plus a slow sway;
//   2. a new picture on every line: props from the PROPS library, picked from the words being spoken (money, bank, newspaper,
//      handcuffs, train...), flown in on rods with a swing as the line starts and flown out as the next one comes in.
// Inputs: globalThis.FILM_CUE.lines (line start times), globalThis.FILM_LINES (the spoken text of each line). Deterministic.
globalThis.MOTION_BUILD = (c) => {
  const { THREE, K, camera, cutout, hung, Z, cam, PROPS } = c, seg = K.seg, E = K.ease;
  const FC = globalThis.FILM_CUE, TXT = globalThis.FILM_LINES || [];
  if (!FC || !FC.lines || !FC.lines.length) return null;
  const L = FC.lines, D = FC.duration, P = PROPS({ rect: c.rect, ell: c.ell, round: c.round, strip: c.strip, label: c.label, INK: c.INK, SKINC: '#e0ad86', TAU: Math.PI * 2 });
  const RULES = [
    [/million|billion|dollar|cash|money|fortune|paid|pay|rich|inherit|wealth|price|cost|bought|sold|\$/i, ['cashStack', 'moneyBag', 'coinStack', 'banknote']],
    [/gold/i, ['goldPile', 'goldBar']], [/diamond|jewel|gem|necklace/i, ['diamond', 'ring']], [/ring\b|married|wife|husband|wedding/i, ['ring']],
    [/king|queen|royal|crown|prince|empire/i, ['crown']], [/bank|wall street|loan|lent|lend|debt|interest/i, ['bank', 'cheque']],
    [/stock|market|shares|invest|fund|returns|profit|crash|panic/i, ['chart', 'ticker', 'arrow']],
    [/newspaper|press|headline|called (him|her)|news|famous/i, ['newspaper']], [/contract|deal|signed|will\b|letter|paper/i, ['contract', 'scroll']],
    [/tax/i, ['taxLetter']], [/police|arrest|jail|prison|fbi|caught|cops|handcuff|guilty/i, ['handcuffs', 'gavel']],
    [/court|judge|trial|sued|law|sentence/i, ['gavel', 'scales']], [/car\b|cars|drove|drive/i, ['carVintage', 'limo']], [/train|rail/i, ['train']],
    [/ship|boat|sea|ocean|sail/i, ['steamship', 'yacht']], [/plane|flew|fly|jet|flight/i, ['jet']], [/yacht/i, ['yacht']], [/helicopter/i, ['helicopter']],
    [/house|home|rooms?|mansion|castle|estate|palace/i, ['mansion', 'house']], [/city|new york|london|town|street/i, ['skyline', 'skyscraper']],
    [/oil/i, ['oilDerrick']], [/factory|company|business|empire|firm/i, ['factory', 'briefcase']], [/island|beach/i, ['island', 'palm']],
    [/died|dead|death|grave|buried|kill|murder/i, ['tombstone']], [/safe|vault|steal|stole|heist|robb|thie|lock/i, ['safe', 'padlock', 'key']],
    [/clock|hours?|minutes?|night|midnight|day|years?|time/i, ['clock', 'hourglass', 'calendar']], [/phone|send|share|friend|call/i, ['smartphone']],
    [/world|country|countries|map|alaska|russia|america|europe|bought|land/i, ['globe', 'pin']], [/dog/i, ['dog']], [/cat\b/i, ['cat']], [/horse/i, ['horse']],
    [/party|champagne|celebrat/i, ['champagne']], [/watch\b/i, ['watch']], [/cigar|smok/i, ['cigar']], [/idea|genius|plan|trick/i, ['lightbulb']],
    [/painting|art\b|museum|leonardo|picture/i, ['sign', 'priceTag']], [/box|crate|shipment|cargo|drugs|cocaine/i, ['crate', 'barrel']],
  ];
  const FALLBACK = ['coinStack', 'clock', 'newspaper', 'chart', 'key', 'priceTag', 'briefcase', 'hourglass'];
  const names = new Set(P.list());
  // pick 2 props per line from its words (first match first), never the same as the line before
  let prev = [];
  const picks = L.map((_, i) => { const s = TXT[i] || '', got = [];
    for (const [re, list] of RULES) if (re.test(s)) for (const n of list) if (names.has(n) && !got.includes(n) && !prev.includes(n)) { got.push(n); break; }
    let k = i; while (got.length < 2) { const n = FALLBACK[k++ % FALLBACK.length]; if (!got.includes(n) && !prev.includes(n)) got.push(n); }
    prev = got.slice(0, 2); return prev; });
  // build each prop once as a card cut-out, scaled to a common height, hung from two rods
  const bb = (items) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const it of items) if (it.pts) for (const p of it.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } return [x0, y0, x1, y1]; };
  const flyers = [];
  if (c.props === false) picks.length = 0;   // a film with its own hero props keeps only the camera moves
  picks.forEach((pk, i) => pk.forEach((n, j) => { let items; try { items = P[n](); } catch (e) { return; }
    const [x0, y0, x1, y1] = bb(items); if (!isFinite(x0)) return; const w = x1 - x0, h = y1 - y0, s = Math.min(1.45 / Math.max(h, 0.3), 2.1 / Math.max(w, 0.3));
    const mesh = cutout(items, { seed: 300 + i * 7 + j, res: 200 }); mesh.scale.set(s, s, 1); mesh.position.set(-(x0 + x1) / 2 * s, -y1 * s, 0);
    const g = hung(mesh, (Z.front || -0.75) + 0.12 + j * 0.05, [[-w * s * 0.3, 0], [w * s * 0.3, 0]]); g.visible = false;
    const side = (i % 2 ? 1 : -1) * (j ? -1 : 1), x = side * (j ? 1.2 : 1.05), y = j ? 4.45 : 5.2;   // the two props of a line hang on opposite sides, below the border
    flyers.push({ g, i, j, x, y, tin: L[i] + 0.12 + j * 0.35, tout: (i + 1 < L.length ? L[i + 1] : D - 0.4) - 0.15 }); }));
  // camera: one new framing per line, eased in over 0.9 s, on top of the style's own path
  const SHOTS = [[0, -0.05, -0.8, 0, -0.08], [-0.25, 0, -0.5, -0.15, -0.04], [0, 0.05, 0.4, 0, -0.04], [0.25, -0.05, -0.6, 0.15, -0.06], [0, 0.05, -1.0, 0, -0.08]];   // never tilt up: the easel card at the bottom stays whole   // gentle enough to keep the easel card in frame
  const off = (t) => { let o = [0, 0, 0, 0, 0]; for (let i = 0; i < L.length; i++) { const k = E.inOut(seg(t, L[i], L[i] + 0.9)); if (k <= 0) break; const s = SHOTS[i % SHOTS.length]; o = o.map((v, n) => v + (s[n] - v) * k); } return o; };
  const v3 = new THREE.Vector3();
  return {
    update(t) {
      const o = off(t), p = cam.pos(t), a = cam.aim(t), sw = Math.sin(t * 0.55) * 0.18, bob = Math.sin(t * 0.8 + 1) * 0.06;
      // a small hit of push on each new line, so the cut to the next idea is felt
      let punch = 0; for (const s of L) punch += Math.max(0, 1 - Math.abs(t - s - 0.15) / 0.35) * 0.15;
      K.look(camera, [p[0] + o[0] + sw, p[1] + o[1] + bob, p[2] + o[2] - punch], [a[0] + o[3] + sw * 0.5, a[1] + o[4], a[2]]);
      camera.rotateZ(Math.sin(t * 0.4) * 0.012);
      for (const f of flyers) { const ain = seg(t, f.tin, f.tin + 0.7, E.outBack || E.out), aout = seg(t, f.tout, f.tout + 0.45, E.in);
        f.g.visible = ain > 0.001 && aout < 0.999; if (!f.g.visible) continue;
        const age = Math.max(0, t - f.tin), swing = 0.16 * Math.exp(-age * 1.4) * Math.sin(age * 7) + 0.025 * Math.sin(t * 1.3 + f.x);
        f.g.position.x = f.x + (f.j ? 0.4 : -0.4) * (1 - ain); f.g.position.y = f.y + 7 * (1 - ain) + 8 * aout; f.g.rotation.z = swing; f.g.rotation.y = 0.08 * Math.sin(t * 0.9 + f.i); }
      v3.set(0, 0, 0);
    },
  };
};
