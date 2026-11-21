// "Dadi ki Chalisa": Ek Chaupai Roz reels in the doodle kit (tb2d.js must load first; it exports TB2DK).
// Dadi sits on her takht in the puja corner with the Chalisa book; her granddaughter sits on the floor and asks. Each chaupai line
// Dadi recites appears as a big card; when she tells the katha, the reel cuts to a storybook scene with her words as subtitles.
// Script kinds: ask (poti), talk (dadi), recite (dadi, card = the line), story (dadi, scene = vatika | lanka), lesson (dadi, card), end (dadi, card).
(function () {
  window.DADI = function (spec) {
    const K = window.TB2DK; K.setLook('doodle');
    const TH = K.th(), PI = Math.PI, TAU = PI * 2, W = 720, HH = 1280, { ell, rr, shape, line, limb, text, fit, flame, person } = K;
    const T = window.TIMING || { lines: [], duration: 12 }, L = T.lines, D = T.duration;
    const DEV = 'dev', saffron = '#f08a2c';
    const cur = (t) => { let c = null; L.forEach((l) => { if (l.t0 <= t) c = l; }); return c || L[0]; };
    const mouthAt = (who, t) => { const l = L.find((q) => q.who === who && q.env && t >= q.t0 && t < q.t1); if (!l) return 0; const f = (t - l.t0) * 30, i = Math.floor(f), e = l.env; return H.clamp(H.lerp(e[i] || 0, e[i + 1] || 0, f - i) * 1.15); };
    const blinkAt = (seed, t) => { const r = H.rng('b' + seed); for (let x = 1 + r() * 2; x < D; x += 2.5 + r() * 2) { const d = t - x; if (d >= 0 && d < 0.16) return 1 - Math.abs(d - 0.08) / 0.08; if (d < 0) break; } return 0; };
    const DADI = spec.dadi, POTI = spec.poti;
    const dadiState = (t) => { const l = cur(t), k = l && l.kind; return { mood: k === 'lesson' || k === 'end' ? 'happy' : k === 'recite' ? 'neutral' : 'happy', arms: k === 'recite' ? ['down', 'give'] : k === 'talk' ? ['down', 'point'] : ['down', 'give'], prop: k === 'talk' ? null : 'book' }; };
    const potiState = (t) => { const l = cur(t), k = l && l.kind; const m = (l && l.who === 'poti' && l.mood) || (k === 'lesson' || k === 'end' ? 'joy' : 'neutral'); return { mood: m, arms: k === 'lesson' || k === 'end' ? ['clasp', 'clasp'] : (l && l.who === 'poti' ? ['down', 'up'] : ['down', 'down']) }; };

    function home(ctx, t) {
      const fa = 0.5;
      ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = '#f6c98a'; ctx.fillRect(-200, 0, W + 400, 1000); ctx.restore();
      K.win(ctx, 40, 300, 170, 230, 1000, '#e87fa8');
      // marigold garland across the top
      line(ctx, K.ell(360, 140, 420, 130, 0.1 * PI, 0.9 * PI), { w: 0.6, k: 1006 });
      for (let i = 0; i < 15; i++) { const a = PI * (0.12 + i * 0.054), x = 360 + Math.cos(a) * 420, y = 140 + Math.sin(a) * 130; shape(ctx, ell(x, y, 12, 12), { fill: i % 3 ? '#f08a2c' : '#f2b632', k: 1007 + i, w: 0.5, off: 0 }); }
      // little mandir shelf: a framed "राम" and a gada, a bell
      shape(ctx, rr(450, 300, 230, 250, 12), { fill: '#b88653', fa, k: 1030, shade: true });
      shape(ctx, [[440, 300], [565, 230], [690, 300]], { fill: '#e2453c', fa: 0.8, k: 1031 });
      shape(ctx, rr(480, 330, 170, 150, 6), { fill: '#fff3d6', k: 1032 });
      text(ctx, 'श्री राम', 565, 380, 40, { font: DEV, color: TH.red });
      text(ctx, 'जय हनुमान', 565, 440, 26, { font: DEV, color: saffron });
      shape(ctx, rr(450, 540, 230, 22, 6), { fill: '#8a5a3c', k: 1033 });
      // diya on a small stool by the takht
      shape(ctx, rr(290, 820, 80, 60, 8), { fill: '#8a5a3c', fa, k: 1040 }); shape(ctx, ell(330, 816, 30, 11), { fill: '#c0692e', k: 1041 });
      flame(ctx, 330, 808, 0.9, t, 1042);
      ctx.save(); ctx.globalAlpha = 0.12 + 0.05 * Math.sin(t * 9); ctx.fillStyle = '#ffd56b'; ctx.beginPath(); ctx.ellipse(330, 780, 110, 120, 0, 0, TAU); ctx.fill(); ctx.restore();
      K.floor(ctx, '#e2cfae', 1050);
      shape(ctx, ell(300, 1150, 300, 70), { fill: '#e2453c', fa: 0.3, k: 1070, w: 0.5 });
    }
    function takht(ctx) { // drawn over Dadi's legs: a wooden takht with a white sheet hanging down
      shape(ctx, rr(380, 860, 360, 40, 8), { fill: '#a0663d', k: 1080, shade: true });
      shape(ctx, rr(372, 880, 376, 280, 14), { fill: '#fffdf7', k: 1081, w: 1 });
      for (let i = 0; i < 6; i++) line(ctx, [[400 + i * 60, 900], [392 + i * 62, 1150]], { w: 0.4, k: 1082 + i, alpha: 0.4 });
      line(ctx, [[372, 1120], [748, 1120]], { stroke: TH.red, w: 1.4, k: 1090 });
    }
    function cushion(ctx) { shape(ctx, ell(190, 1110, 150, 70), { fill: '#7fbf8e', k: 1095, shade: true }); line(ctx, ell(190, 1110, 110, 44, PI * 1.1, PI * 1.9), { w: 0.5, k: 1096, alpha: 0.5 }); }

    function vatika(ctx, t, l) { // Ashok Vatika: Sita mata under the tree, tiny Hanuman ji on a branch with the ring
      const u = H.clamp((t - l.t0) / Math.max(0.1, l.t1 - l.t0));
      ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#9fd3a8'; ctx.fillRect(0, 0, W, HH); ctx.restore();
      shape(ctx, ell(560, 1300, 520, 260), { fill: '#7fbf8e', fa: 0.6, k: 1100 });
      limb(ctx, [[520, 1080], [500, 760], [470, 520]], 70, '#8a5a3c', 1101); limb(ctx, [[490, 640], [330, 520], [200, 500]], 26, '#8a5a3c', 1102);
      [[470, 400, 210, 150], [300, 440, 150, 110], [640, 470, 140, 120], [420, 300, 160, 110]].forEach(([x, y, rx, ry], i) => shape(ctx, K.cloudPts(x, y, rx, ry, 9, 14), { fill: '#3fae5a', fa: 0.8, k: 1103 + i, shade: true }));
      const r = H.rng('flowers'); for (let i = 0; i < 26; i++) shape(ctx, ell(300 + r() * 360, 300 + r() * 220, 8, 8), { fill: TH.red, k: 1110 + i, w: 0.4, off: 0 });
      shape(ctx, ell(470, 1000, 120, 40), { fill: '#c3ccd5', k: 1140, shade: true });
      person(ctx, spec.sita, { x: 480, y: 1000 - 434 * 0.58, s: 0.58, turn: -1, mood: u > 0.55 ? 'joy' : 'sad', arms: u > 0.55 ? ['clasp', 'clasp'] : ['down', 'down'], blink: blinkAt('sita', t), mouth: 0 }, t);
      shape(ctx, ell(470, 1030, 150, 50), { fill: '#c3ccd5', k: 1141 });
      const hx = 230, hy = 470, s = 0.16;
      ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 6); shape(ctx, ell(hx, hy + 30, 64, 80), { fill: 'rgba(255,230,120,0.5)', stroke: TH.gold, w: 1, k: 1150, off: 0 }); ctx.restore();
      person(ctx, spec.hanuman, { x: hx, y: hy - 30, s, turn: 1, mood: 'happy', arms: ['down', 'offer'], prop: 'ring', blink: 0, mouth: 0 }, t);
      if (u > 0.5) { const p = H.ease.back(H.clamp((u - 0.5) / 0.15)); ctx.save(); ctx.translate(330, 560); ctx.scale(p, p); shape(ctx, ell(0, 0, 34, 34), { stroke: TH.gold, w: 2.4, k: 1151 }); shape(ctx, ell(0, -34, 12, 12), { fill: '#7cc4ff', k: 1152, w: 0.6, off: 0 }); ctx.restore(); line(ctx, [[hx + 30, hy + 10], [300, 540]], { w: 0.5, k: 1153, alpha: 0.4 }); }
    }
    function lanka(ctx, t, l) { // golden Lanka burning, Hanuman ji grown huge with his tail on fire
      const u = H.clamp((t - l.t0) / Math.max(0.1, l.t1 - l.t0));
      const g = ctx.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, 'rgba(226,69,60,0.35)'); g.addColorStop(1, 'rgba(242,182,50,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HH);
      const B = [[-20, 520, 160], [120, 440, 140], [240, 560, 120], [480, 470, 150], [600, 400, 160]];
      B.forEach(([x, y, w], i) => { shape(ctx, rr(x, y, w, 1000 - y, 6), { fill: '#f2b632', fa: 0.85, k: 1200 + i, shade: true }); shape(ctx, ell(x + w / 2, y, w / 2, 50, PI, TAU), { fill: '#f6d27a', k: 1210 + i }); for (let r = 0; r < 3; r++) shape(ctx, rr(x + w / 2 - 16, y + 60 + r * 110, 32, 54, 14), { fill: '#8a5a3c', k: 1220 + i * 3 + r, w: 0.5, off: 0 }); });
      const nf = Math.floor(2 + u * 10);
      for (let i = 0; i < nf; i++) { const [x, y, w] = B[i % B.length]; flame(ctx, x + 20 + ((i * 53) % w), y - 10 + (i > 4 ? 80 : 0), 1.6 + (i % 3) * 0.5, t, 1240 + i * 3); }
      const r = H.rng('embers'); for (let i = 0; i < 20; i++) { const f = (t * 0.5 + r()) % 1; shape(ctx, ell(r() * W, 1000 - f * 900, 4, 4), { fill: '#ffe36b', stroke: false, alpha: 1 - f, k: 1280 + i, off: 0 }); }
      K.floor(ctx, '#e8b0a0', 1290);
      const grow = 0.45 + 0.55 * H.ease.out(H.clamp(u / 0.35)), s = 0.84 * grow;
      person(ctx, spec.hanuman, { x: 400, y: 1230 - K.FEET * s, s, turn: 0, mood: 'confident', arms: ['hip', 'hold'], prop: 'gada', fire: true, blink: blinkAt('h', t), mouth: 0 }, t);
    }
    const SCENES = { vatika, lanka };

    function explainer(ctx, Wd, Hd, t) {
      K.boil(t);
      ctx.drawImage(K.paper(), 0, 0);
      const l = cur(t), story = l && l.kind === 'story' && t >= l.t0;
      const st = L.filter((q) => q.kind === 'story'), inStory = st.find((q) => t >= q.t0 && t < q.t1 + 0.15);
      if (inStory) {
        const d = t - inStory.t0, wipe = H.ease.out(H.clamp(d / 0.35));
        ctx.save(); ctx.beginPath(); ctx.rect(W * (1 - wipe), 0, W, HH); ctx.clip();
        ctx.drawImage(K.paper(), 0, 0);
        SCENES[inStory.scene](ctx, t, inStory);
        // storybook frame + label + subtitle
        ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = '#8a5a3c'; ctx.strokeRect(8, 8, W - 16, HH - 16); ctx.restore();
        shape(ctx, rr(200, 40, 320, 64, 18), { fill: '#fff6c8', k: 1300, w: 0.9 }); text(ctx, 'दादी की कहानी 📖', 360, 72, 32, { font: DEV, color: '#8a5a3c' });
        ctx.restore();
        if (d > 0.3) K.speech(ctx, inStory.sub || inStory.say, { cx: 360, bottom: 1244 }, [600, 1300], (d - 0.3) / 0.2, { size: 34, maxW: 620, font: DEV, label: 'दादी', fill: '#fffdf7', k: 1310 });
        if (wipe < 1) { /* the home scene still shows on the left during the page turn */ ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * (1 - wipe), HH); ctx.clip(); drawHome(ctx, t); ctx.restore(); }
        return;
      }
      drawHome(ctx, t);
    }
    function drawHome(ctx, t) {
      const l = cur(t), k = l && l.kind;
      const zoom = k === 'recite' ? 1.08 : 1, cx = k === 'ask' ? 300 : k === 'recite' ? 480 : 360;
      ctx.save(); ctx.translate(360, 640); ctx.scale(zoom, zoom); ctx.translate(-H.lerp(360, cx, zoom > 1 ? 1 : 0.4), -640);
      ctx.drawImage(K.paper(), -100, 0, W + 200, HH);
      home(ctx, t);
      const ds = dadiState(t), ps = potiState(t), bob = Math.sin(t * 1.8) * 3;
      person(ctx, DADI, Object.assign({ x: 560, y: 880 - 434 * 0.72 + bob, s: 0.72, turn: -1, mouth: mouthAt('dadi', t), blink: blinkAt('dadi', t) }, ds), t);
      takht(ctx);
      person(ctx, POTI, Object.assign({ x: 190, y: 1080 - 434 * 0.5 + Math.sin(t * 2.3) * 2, s: 0.5, turn: 1, mouth: mouthAt('poti', t), blink: blinkAt('poti', t) }, ps), t);
      cushion(ctx);
      ctx.restore();
      // header chip
      shape(ctx, rr(22, 26, 676, 66, 18), { fill: '#fff6c8', k: 1400, w: 0.9 });
      text(ctx, '🪔 ' + spec.header, 360, 60, fit(ctx, '🪔 ' + spec.header, 34, 630, false, DEV), { font: DEV, color: '#8a5a3c' });
      // bubbles and cards
      L.forEach((q, i) => {
        if (t < q.t0 && i > 0) return;
        const nxt = L[i + 1] ? L[i + 1].t0 : D;
        if ((q.kind === 'ask' || q.kind === 'talk') && t < Math.min(nxt, q.t1 + 0.6)) {
          const isKid = q.who === 'poti';
          K.speech(ctx, q.bubble || q.say, { cx: isKid ? 250 : 470, bottom: isKid ? 640 : 380 }, isKid ? [200, 760] : [520, 420], i === 0 ? 1 : (t - q.t0) / 0.2,
            { size: isKid ? 42 : 38, maxW: 480, font: DEV, label: isKid ? 'गुड़िया' : 'दादी', labelFill: isKid ? TH.blue : saffron, k: 1410 + i });
        }
        if (q.kind === 'recite' && t < nxt) {
          const p = H.ease.back(H.clamp((t - q.t0) / 0.3)), glow = 0.5 + 0.5 * Math.sin(t * 4);
          ctx.save(); ctx.translate(360, 330); ctx.rotate(-0.015); ctx.scale(p, p);
          shape(ctx, rr(-320, -120, 640, 240, 24), { fill: '#fff3d6', k: 1450, w: 1.2 });
          shape(ctx, rr(-300, -100, 600, 200, 18), { stroke: saffron, w: 1, k: 1451, alpha: 0.6 + 0.4 * glow });
          text(ctx, q.label || 'चौपाई', 0, -66, 26, { font: DEV, color: saffron });
          text(ctx, q.card || q.say, 0, 16, fit(ctx, q.card || q.say, 62, 560, false, DEV), { font: DEV, color: TH.red });
          ctx.restore();
        }
        if ((q.kind === 'lesson' || q.kind === 'end') && t < (q.kind === 'end' ? D : nxt)) {
          const p = H.ease.back(H.clamp((t - q.t0) / 0.3));
          ctx.save(); ctx.translate(360, q.kind === 'end' ? 340 : 330); ctx.scale(p, p);
          shape(ctx, rr(-310, -130, 620, 260, 24), { fill: q.kind === 'end' ? '#fff6c8' : '#fff3d6', k: 1460 + i, w: 1.2 });
          text(ctx, q.title || (q.kind === 'lesson' ? 'दादी की सीख' : 'कल की चौपाई'), 0, -84, 30, { font: DEV, color: saffron });
          text(ctx, q.card || '', 0, 14, 44, { font: DEV, color: TH.ink, maxW: 560 });
          ctx.restore();
        }
      });
    }
    window.LESSON = { DURATION: D, explainer };
    window.scoreSound = function (k) {
      k.play('bell', 0.05);
      L.forEach((l) => {
        if (l.kind === 'recite') k.play('bell', l.t0 - 0.05);
        if (l.kind === 'ask' || l.kind === 'talk') k.play('pop', l.t0, { minor: true });
        if (l.kind === 'story') { k.play('paper', l.t0); if (l.scene === 'lanka') { k.play('riser', l.t0 + 0.2); k.play('whoosh', l.t0 + 0.5, { dur: 0.6 }); } else k.play('sparkle', l.t0 + (l.t1 - l.t0) * 0.5); }
        if (l.kind === 'lesson') k.play('ding', l.t0);
        if (l.kind === 'end') k.play('bell', l.t0);
      });
    };
  };
})();
