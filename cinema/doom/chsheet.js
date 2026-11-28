// Character sheets for the 2D cast (render: python cinema/engine/stills.py doom sheet sheetA sheetB ...). Front, three-quarter and side
// turnarounds on a paper ground, name labels, and an expression page for Victor.
(() => {
  const { shot } = FILM;
  const ground = (S, title) => { const g = S.g, gr = g.createLinearGradient(0, 0, 0, S.H); gr.addColorStop(0, '#2a2a30'); gr.addColorStop(1, '#16161a'); g.fillStyle = gr; g.fillRect(0, 0, S.W, S.H);
    g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 1; for (let x = 0; x < S.W; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, S.H); g.stroke(); } for (let y = 0; y < S.H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(S.W, y); g.stroke(); }
    FILM.overlay = (c) => { c.save(); c.font = '600 46px "Cormorant Garamond", Georgia, serif'; c.fillStyle = '#efe6d6'; c.fillText(title, 50, 70); c.font = '400 22px "Cormorant Garamond", Georgia, serif'; c.fillStyle = 'rgba(239,230,214,0.6)';
      c.fillText('Doctor Doom: The Man Behind the Mask  ·  2D cast sheet  ·  front / three-quarter / side', 52, 102); (FILM._labels || []).forEach(([x, y, s]) => { c.textAlign = 'center'; c.font = '600 24px "Cormorant Garamond", Georgia, serif'; c.fillStyle = '#efe6d6'; c.fillText(s, x, y); }); c.restore(); FILM._labels = []; }; };
  const floor = (S, y) => { const g = S.g; g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, y, S.W, 3); };
  const shadow = (S, x, y, w) => { const g = S.g; g.save(); g.fillStyle = 'rgba(0,0,0,0.4)'; g.filter = 'blur(6px)'; g.beginPath(); g.ellipse(x, y, w, w * 0.18, 0, 0, Math.PI * 2); g.fill(); g.restore(); };
  // a row of characters, each in three views; cols: [[name, label?]], y floor, scale
  function row(S, names, y, sc, views = [0, 0.5, 1], gap = 120, width) { const g = S.g; FILM._labels = FILM._labels || [];
    const per = views.length, slotW = ((width || S.W) - 80) / names.length; names.forEach((n, i) => { const cx = 40 + slotW * (i + 0.5);
      views.forEach((v, j) => { const x = cx + (j - (per - 1) / 2) * Math.min(gap, slotW / per); shadow(S, x, y, 34 * sc); C2.draw(g, n, x, y, sc, { view: v, t: 1.2, light: [-0.6, -0.8], rim: 'rgba(255,236,210,0.55)', eyes: n === 'ruler' || n === 'guard' || n === 'godking' ? 0.9 : 0, eyeCol: n === 'guard' ? '#ff6a4a' : n === 'godking' ? '#ffe9a0' : undefined }); });
      FILM._labels.push([cx, y + 44, C2.CAST[n].label]); }); }
  const done = { bloom: 0.15, shadow: '#ffffff', vignette: 0.35, grain: 0.04 };

  shot('sheetA', (S) => { ground(S, 'Victor through the years  ·  I'); floor(S, 560); floor(S, 1000); row(S, ['victorBoy', 'victorTeen'], 560, 2.1, [0, 0.5, 1], 150); row(S, ['victorStudent', 'victorScarred'], 1000, 2.0, [0, 0.5, 1], 150); return done; });
  shot('sheetB', (S) => { ground(S, 'Victor through the years  ·  II'); floor(S, 1000); row(S, ['traveler', 'ruler', 'godking'], 1000, 2.85, [0, 0.5, 1], 150); return done; });
  shot('sheetC', (S) => { ground(S, 'The family'); floor(S, 1000); row(S, ['werner', 'cynthia', 'boris', 'valeria'], 1000, 2.9, [0, 0.5], 150); return done; });
  shot('sheetD', (S) => { ground(S, 'Latveria'); floor(S, 560); floor(S, 1000); row(S, ['officer', 'soldier', 'villager'], 560, 2.15, [0, 0.5], 130); row(S, ['villagerF', 'oldwoman', 'child'], 1000, 2.15, [0, 0.5], 130); return done; });
  shot('sheetE', (S) => { ground(S, 'The rival and the world'); floor(S, 560); floor(S, 1000); row(S, ['reed', 'stoneman', 'flameman'], 560, 1.95, [0, 0.5], 140); row(S, ['shimmer', 'sorcerer', 'monk'], 1000, 2.0, [0, 0.5], 140); return done; });
  shot('sheetF', (S) => { ground(S, 'Machines, envoys and the demon'); floor(S, 1000); const g = S.g; S.W2 = S.W; row(S, ['guard', 'suitman', 'delegate'], 1000, 2.5, [0, 0.5], 150, S.W - 360);
    C2.draw(g, 'demon', S.W - 170, 1000, 1.35, { t: 1 }); FILM._labels.push([S.W - 170, 1044, 'The red demon']); return done; });
  shot('sheetH', (S) => { ground(S, 'Later chapters: the cosmic being, the lighter armour, the family of the rival'); floor(S, 1000); row(S, ['heroArmor', 'beyonder', 'sue', 'rivalKid'], 1000, 2.6, [0, 0.5], 150); return done; });
  shot('sheetI', (S) => { ground(S, 'The greatest heroes on Earth (original team) and the silver cosmic herald'); floor(S, 1000); row(S, ['heroKnight', 'heroStorm', 'heroSpeed', 'heroGiant', 'herald'], 1000, 2.25, [0, 0.5], 135); return done; });
  shot('sheetJ', (S) => { ground(S, 'The heroes he fought: archetypes (role and power only, original designs)'); floor(S, 1000); row(S, ['avSoldier', 'avInventor', 'avThunder', 'avGiant', 'avSpy', 'avArcher'], 1000, 2.05, [0, 0.5], 120); return done; });
  // the whole cast on one page, front view, grouped in rows
  shot('master', (S) => { ground(S, 'Doctor Doom: the full cast (37 characters, all original designs)'); FILM._labels = []; const g = S.g;
    const rows = [['victorBoy', 'victorTeen', 'victorStudent', 'victorScarred', 'traveler', 'ruler', 'godking', 'heroArmor', 'werner', 'cynthia', 'boris', 'valeria'],
      ['reed', 'sue', 'rivalKid', 'stoneman', 'flameman', 'shimmer', 'sorcerer', 'beyonder', 'herald', 'heroKnight', 'heroStorm', 'heroSpeed', 'heroGiant'],
      ['officer', 'soldier', 'guard', 'monk', 'suitman', 'delegate', 'villager', 'villagerF', 'oldwoman', 'child', 'demon']];
    const ys = [400, 690, 990], scs = [1.05, 1.0, 1.0];
    rows.forEach((r, ri) => { const w = (S.W - 60) / r.length; g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, ys[ri], S.W, 2);
      r.forEach((n, i) => { const x = 30 + w * (i + 0.5); if (n === 'demon') C2.draw(g, n, x, ys[ri], 0.62, { t: 1 }); else { shadow(S, x, ys[ri], 22); C2.draw(g, n, x, ys[ri], scs[ri], { view: 0.15, t: 1.2, light: [-0.6, -0.8], rim: 'rgba(255,236,210,0.55)', eyes: ['ruler', 'guard', 'godking', 'heroArmor'].includes(n) ? 0.9 : 0, eyeCol: n === 'guard' ? '#ff6a4a' : n === 'godking' ? '#ffe9a0' : undefined }); }
        FILM._labels.push([x, ys[ri] + 26, (C2.CAST[n].label || '').replace(/^Hero: |^Ally: /, '').replace(/ \(.*\)$/, '')]); }); });
    const lbl = FILM.overlay; FILM.overlay = (c) => { const L = FILM._labels; FILM._labels = []; lbl(c); c.save(); c.textAlign = 'center'; c.font = '600 15px "Cormorant Garamond", Georgia, serif'; c.fillStyle = '#efe6d6'; L.forEach(([x, y, s2]) => { const words = s2.split(' '), half = Math.ceil(words.length / 2); c.fillText(words.slice(0, half).join(' '), x, y); if (half < words.length) c.fillText(words.slice(half).join(' '), x, y + 16); }); c.restore(); };
    return done; });
  // Victor's expressions, head and shoulders, large
  shot('sheetG', (S) => { ground(S, 'Victor: expressions'); const g = S.g, ex = ['neutral', 'stern', 'angry', 'sad', 'worried', 'surprised']; FILM._labels = [];
    ex.forEach((e, i) => { const x = 200 + (i % 3) * 600, y = i < 3 ? 1250 : 1720; g.save(); g.beginPath(); g.rect(x - 260, (i < 3 ? 140 : 600), 520, 420); g.clip(); C2.draw(g, 'victorStudent', x, y, 6.2, { view: 0.35, expr: e, t: 0, light: [-0.6, -0.8], rim: 'rgba(255,236,210,0.5)' }); g.restore();
      g.strokeStyle = 'rgba(255,255,255,0.15)'; g.strokeRect(x - 260, (i < 3 ? 140 : 600), 520, 420); FILM._labels.push([x, (i < 3 ? 590 : 1050), e]); }); return done; });
})();
