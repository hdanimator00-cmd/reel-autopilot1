#!/usr/bin/env python3
"""Nani ki Chalisa (trial, owner 21 Nov 2026): an Ek Chaupai Roz reel in the Lokvara look (kit/myth.js + kit/katha.js, cinematic),
where Nani tells her grandson (नाती) the katha of one chaupai.

Owner's notes: Lokvara style, not the paper dolls; a picture for every line and lots of movement (every sentence is its own beat
and shot); keep the hook, cards and labels but no spoken-line captions; Nani's voice is Janani; the child is a boy.

python tools/nani_chalisa.py      writes reels/n411-nani-chaupai-9/ (script.json, story.js, meta.json)
then: python -X utf8 tools/produce.py reels/n411-nani-chaupai-9
Voices: config.json "cast" nani / nati (+ "cast_speed", "cast_pitch").
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'reels', '411-chaupai-9')
RID = 'n411-nani-chaupai-9'
OUT = os.path.join(ROOT, 'reels', RID)

L = [('h1', 'nati', 'नानी, हनुमान जी छोटे भी बन जाते थे?'),
     ('b00', 'nani', 'हाँ बेटा। चालीसा में लिखा है, सुन।'),
     ('b01', 'nani', 'सूक्ष्म रूप धरि सियहिं दिखावा।'),
     ('b02', 'nani', 'अशोक वाटिका में सीता माँ बहुत उदास बैठी थीं।'),
     ('b03', 'nani', 'हनुमान जी इतने छोटे बनकर आए, कि माँ डरें नहीं।'),
     ('b04', 'nani', 'और उन्हें राम जी की अँगूठी दिखाई।'),
     ('b05', 'nati', 'फिर क्या हुआ नानी?'),
     ('b06', 'nani', 'बिकट रूप धरि लंक जरावा।'),
     ('b07', 'nani', 'रावण ने उनकी पूँछ में आग लगवा दी।'),
     ('b08', 'nani', 'तो हनुमान जी विशाल बन गए,'),
     ('b09', 'nani', 'और पूरी सोने की लंका जला दी!'),
     ('b10', 'nati', 'वाह! इतने बड़े!'),
     ('b11', 'nani', 'सीख यही है बेटा।'),
     ('b12', 'nani', 'अपनों के सामने विनम्र रहो,'),
     ('b13', 'nani', 'और बुराई के सामने बलवान।'),
     ('end', 'nani', 'कल अगली चौपाई सुनाऊँगी। तब तक, जय श्री राम।')]

STORY = r"""// n411-nani-chaupai-9: Nani ki Chalisa trial (owner 21 Nov 2026), Lokvara look, a shot for every line. Written by tools/nani_chalisa.py.
KATHA((h) => {
  const { V, at, char, CAM, cardOn, first, spanOf } = h;
  const A = MYTH.armsAt, INK = '#1a0c06';
  // Nani (white hair, cream saree, red border) and her grandson, on the kit's own figures
  const NANI = { as: 'nani', style: { skin: '#c98a5e', sh: '#a86e46', hair: '#ecebe6', cloth: '#f4efe2', cloth2: '#c8283c', bun: true, tilak: 'dot' } };
  const NATI = { as: 'nati', style: { skin: '#d9a070', sh: '#bb8256', hair: '#16121e', cloth: '#3a6ad8', cloth2: '#f4c430', feather: false, curls: true, tilak: 'dot' } };
  const F = (o, extra) => Object.assign({}, o, extra);
  const nani = (ctx, x, y, s, t, o = {}) => char(ctx, 'yashoda', x, y, s, t, F(NANI, o));
  const nati = (ctx, x, y, s, t, o = {}) => char(ctx, 'balkrishna', x, y, s, t, F(NATI, o));
  const diya = (ctx, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 46, 16, 0, 0, Math.PI); ctx.fillStyle = '#b8582a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); MYTH.flame(ctx, x, y - 6 * s, 0.5 * s, t); };
  const home = (ctx, t) => { diya(ctx, 120, 1150, 1.1, t); diya(ctx, 610, 1160, 1.0, t + 1); };
  const ring = (ctx, x, y, s, t, a) => { const u = Math.min(1, Math.max(0, (t - a) * 3)); if (u <= 0) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 6); ctx.scale(s * u, s * u); ctx.rotate(Math.sin(t * 2) * 0.25);
    ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40; ctx.lineWidth = 16; ctx.strokeStyle = MYTH.GOLD; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#d8283c'; ctx.beginPath(); ctx.arc(0, -48, 16, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); };
  const fires = (ctx, t, k, n = 9) => { for (let i = 0; i < n; i++) { const f = Math.min(1, Math.max(0, k * n - i)); if (f <= 0) continue; MYTH.flame(ctx, 60 + ((i * 263) % 600), 760 + ((i * 137) % 260), (1.2 + (i % 3) * 0.5) * f, t + i); } };
  const glow = (ctx, x, y, r, a = 0.5) => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(255,214,120,${a})`); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  const u = (b, t) => { const [a, e] = spanOf(b); return Math.min(1, Math.max(0, (t - a) / Math.max(0.1, e - a))); };
  // ---- Ek Chaupai Roz identity (owner 21 Nov 2026): same art as Lokvara but its own look, and it must read as the Hanuman Chalisa:
  // a branded book opener, the chaupai on top all reel (the line being told glows), a 43-part progress bar, a saffron book-page frame,
  // a maroon/saffron temple grade with diya warmth, and page-turn cuts.
  const CH = (() => {
    const PART = 11, TOTAL = 43, CNO = 9, L1 = 'सूक्ष्म रूप धरि सियहिं दिखावा', L2 = 'बिकट रूप धरि लंक जरावा';
    const starts = Object.keys(h.RAW).slice(1).map((id) => first(id));
    const HE = spanOf('h1')[1] + 0.7;  // the strip and the progress bar come in after the hook card has gone
    const lineOn = (t) => (t >= first('b11') - 0.1 ? 3 : t >= first('b06') - 0.1 ? 2 : t >= first('b01') - 0.1 ? 1 : 0);
    const DEVF = '"Noto Sans Devanagari", sans-serif', YAT = '"Yatra One", "Noto Sans Devanagari", serif';
    const grade = (ctx, W, H_, t) => { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 0, H_); g.addColorStop(0, 'rgba(140,20,30,0.6)'); g.addColorStop(0.5, 'rgba(255,140,40,0.35)'); g.addColorStop(1, 'rgba(90,10,20,0.65)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H_); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'screen'; const d = ctx.createRadialGradient(360, 1150, 20, 360, 1150, 560); d.addColorStop(0, `rgba(255,170,60,${0.22 + 0.05 * Math.sin(t * 7)})`); d.addColorStop(1, 'rgba(255,170,60,0)'); ctx.fillStyle = d; ctx.fillRect(0, 0, W, H_); ctx.restore(); };
    const page = (ctx, W, H_) => { ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = '#7a1414'; ctx.strokeRect(13, 13, W - 26, H_ - 26); ctx.lineWidth = 6; ctx.strokeStyle = '#f4a020'; ctx.strokeRect(32, 32, W - 64, H_ - 64);
      ctx.fillStyle = '#f4c03e'; [[32, 32], [W - 32, 32], [32, H_ - 32], [W - 32, H_ - 32]].forEach(([x, y]) => { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-12, -12, 24, 24); ctx.restore(); }); ctx.restore(); };
    const strip = (ctx, W, t) => { const a = Math.min(1, Math.max(0, (t - HE) * 3)); if (a <= 0) return; const on = lineOn(t);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(250,236,205,0.96)'; ctx.strokeStyle = '#7a1414'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(56, 58, W - 112, 206, 18); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 24px ' + DEVF; ctx.fillStyle = '#7a1414'; ctx.fillText('🚩 श्री हनुमान चालीसा · चौपाई ' + CNO, W / 2, 88);
      [[L1 + '।', 1, 146], [L2 + '॥', 2, 214]].forEach(([s, n, y]) => { const hl = on === n || on === 3; ctx.font = (hl ? 46 : 40) + 'px ' + YAT; if (hl && on !== 3) { ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 18 + 8 * Math.sin(t * 5); } ctx.fillStyle = hl ? '#b8240f' : 'rgba(90,40,20,0.5)'; ctx.fillText(s, W / 2, y); ctx.shadowBlur = 0; });
      ctx.restore(); };
    const progress = (ctx, W, H_, t) => { const a = Math.min(1, Math.max(0, (t - HE) * 3)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x0 = 70, w = W - 140, y = H_ - 96, sw = w / TOTAL;
      ctx.font = '700 26px ' + DEVF; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(40,6,6,0.9)'; ctx.fillStyle = '#ffe7b0'; const lab = 'पूरी हनुमान चालीसा · भाग ' + PART + '/' + TOTAL; ctx.strokeText(lab, W / 2, y - 30); ctx.fillText(lab, W / 2, y - 30);
      for (let i = 0; i < TOTAL; i++) { const cur = i === PART - 1, done = i < PART - 1; ctx.fillStyle = cur ? `rgba(255,${Math.round(210 + 40 * Math.sin(t * 6))},70,1)` : done ? '#f4a020' : 'rgba(255,240,210,0.35)'; ctx.fillRect(x0 + i * sw + 1, y - (cur ? 6 : 0), sw - 2, cur ? 22 : 14); }
      ctx.restore(); };
    const turn = (ctx, W, H_, t) => { for (const s0 of starts) { const k = (t - s0) / 0.4; if (k < 0 || k > 1) continue; const x = W * (1 - k * k * (3 - 2 * k)); ctx.save(); ctx.fillStyle = 'rgba(248,232,200,0.97)'; ctx.fillRect(0, 0, x, H_); const g = ctx.createLinearGradient(x, 0, x + 70, 0); g.addColorStop(0, 'rgba(60,20,5,0.45)'); g.addColorStop(1, 'rgba(60,20,5,0)'); ctx.fillStyle = g; ctx.fillRect(x, 0, 70, H_); ctx.restore(); } };
    const opener = (ctx, W, H_, t) => { if (t > 1.9) return; const a = t < 1.5 ? 1 : Math.max(0, 1 - (t - 1.5) / 0.4), o = Math.min(1, (t + 0.3) / 0.5), e = 1 - Math.pow(1 - o, 3);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#5a0e12'; ctx.fillRect(0, 0, W, H_);
      [-1, 1].forEach((sd) => { ctx.save(); ctx.translate(W / 2, 0); ctx.scale(sd * e, 1); ctx.fillStyle = '#f6e6c4'; ctx.fillRect(0, 150, 310, 980); ctx.strokeStyle = '#c8642e'; ctx.lineWidth = 6; ctx.strokeRect(16, 172, 278, 936); ctx.restore(); });
      ctx.fillStyle = 'rgba(90,40,10,0.35)'; ctx.fillRect(W / 2 - 3, 150, 6, 980);
      if (e > 0.6) { ctx.globalAlpha = a * Math.min(1, (e - 0.6) / 0.4); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = '40px ' + YAT; ctx.fillStyle = '#c8642e'; ctx.fillText('🚩 जय श्री राम 🚩', W / 2, 260);
        ctx.font = '96px ' + YAT; ctx.fillStyle = '#7a1414'; ctx.fillText('श्री हनुमान', W / 2, 400); ctx.fillText('चालीसा', W / 2, 510);
        ctx.font = '700 34px ' + DEVF; ctx.fillStyle = '#c8642e'; ctx.fillText('चौपाई ' + CNO + ' · भाग ' + PART + '/' + TOTAL, W / 2, 610);
        ctx.font = '62px ' + YAT; ctx.fillStyle = '#b8240f'; ctx.fillText('छोटे भी, विशाल भी.', W / 2, 780); ctx.fillText('पर क्यों?', W / 2, 870);
        MYTH.flame(ctx, W / 2, 1030, 1.0, t); }
      ctx.restore(); };
    const wrap = (S) => { Object.keys(S).forEach((k) => { const o = S[k].over; S[k].over = (ctx, W, H_, t) => { grade(ctx, W, H_, t); if (o) o(ctx, W, H_, t); strip(ctx, W, t); progress(ctx, W, H_, t); }; }); return S; };
    return { wrap };
  })();
  const S = {
    // Nani's courtyard at dusk: the boy asks
    h1: { set: 'village', setOpt: { time: 'night' }, cam: CAM.wide, draw: (ctx, t) => { home(ctx, t); nani(ctx, 500, 1170, 0.78, t, { flip: true, arms: 'rest', face: { eyes: 'happy', mouth: 'smile' } }); nati(ctx, 210, 1170, 0.78, t, { arms: A(t, [[0, 'down'], [first('h1') + 0.3, 'up']]), face: { eyes: 'wide' } }); } },
    b00: { set: 'village', setOpt: { time: 'night' }, cam: CAM.close(470), draw: (ctx, t) => { home(ctx, t); nati(ctx, 210, 1170, 0.78, t, { arms: 'namaste', face: { eyes: 'open' } }); nani(ctx, 500, 1170, 0.78, t, { flip: true, arms: A(t, [[0, 'rest'], [first('b00') + 0.6, 'bless']]), face: { eyes: 'happy' } }); } },
    // the chaupai, line 1: Hanuman ji in light
    b01: { set: 'heaven', cam: CAM.push, draw: (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 360, 520); char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'namaste', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); } },
    // Ashok Vatika at night: Sita mata, sad
    b02: { set: 'forest', setOpt: { time: 'night' }, cam: CAM.push, draw: (ctx, t) => { MYTH.tree(ctx, 540, 1060, 1.3, '#2f6a3a', '#22502a'); char(ctx, 'sita', 300, 1170, 0.8, t, { pose: 'sit', arms: 'chin', face: { eyes: 'sad', mouth: 'frown', tears: true } }); }, over: (ctx, W, H_, t) => { cardOn('b02', 0, 'अशोक वाटिका', { y: 340, size: 56 })(ctx, W, H_, t); } },
    // tiny Hanuman ji climbs down the tree
    b03: { set: 'forest', setOpt: { time: 'night' }, cam: CAM.mid, draw: (ctx, t) => { MYTH.tree(ctx, 540, 1060, 1.3, '#2f6a3a', '#22502a'); const k = u('b03', t); glow(ctx, 520 - 120 * k, 700 + 330 * k, 120, 0.45); char(ctx, 'hanuman', 520 - 120 * k, 760 + 330 * k + Math.abs(Math.sin(t * 7)) * -18, 0.2, t, { arms: 'wave', flip: true, face: { eyes: 'happy', mouth: 'smile' } }); char(ctx, 'sita', 240, 1170, 0.8, t, { pose: 'sit', arms: 'chin', face: { eyes: 'sad', look: [0.6, 0] } }); } },
    // he shows Ram ji's ring
    b04: { set: 'forest', setOpt: { time: 'night' }, cam: CAM.mid, draw: (ctx, t) => { const a = V('b04', 'अँगूठी'), seen = t > a; char(ctx, 'sita', 240, 1170, 0.8, t, { pose: 'sit', arms: seen ? 'namaste' : 'chin', face: { eyes: seen ? 'happy' : 'sad', tears: true, mouth: seen ? 'smile' : 'frown', look: [0.6, 0] } }); char(ctx, 'hanuman', 450, 1110, 0.22, t, { arms: 'point', flip: true, face: { eyes: 'happy' } }); ring(ctx, 400, 960, 0.9, t, a); if (seen) MYTH.petals(ctx, 720, t, a, 18); } },
    // back home: the boy wants more
    b05: { set: 'village', setOpt: { time: 'night' }, cam: CAM.close(250), draw: (ctx, t) => { home(ctx, t); nani(ctx, 500, 1170, 0.78, t, { flip: true, arms: 'rest', face: { eyes: 'happy' } }); nati(ctx, 210, 1170, 0.78, t, { arms: 'open', face: { eyes: 'wide', mouth: 'o' } }); } },
    // the chaupai, line 2, over golden Lanka
    b06: { set: 'palace', cam: CAM.push, draw: (ctx, t) => { char(ctx, 'hanuman', 360, 1170, 0.82, t, { arms: 'hips', hold: 'gada', face: { eyes: 'calm', mouth: 'calm' } }); } },
    // Ravan orders his tail set on fire
    b07: { set: 'palace', cam: CAM.wide, draw: (ctx, t) => { char(ctx, 'ravana', 200, 1170, 0.78, t, { arms: 'point', face: { eyes: 'angry', mouth: 'shout' } }); char(ctx, 'hanuman', 520, 1170, 0.72, t, { flip: true, arms: 'fist', face: { eyes: 'calm', mouth: 'smile' } }); const a = V('b07', 'आग'); if (t > a) MYTH.flame(ctx, 650 + Math.sin(t * 5) * 10, 820, 1.2 + Math.min(1, (t - a) * 2), t); }, over: (ctx, W, H_, t) => { cardOn('b07', 'आग', 'पूँछ में आग 🔥', { y: 340, size: 56 })(ctx, W, H_, t); } },
    // he grows huge
    b08: { set: 'palace', cam: [[360, 900, 1.0], [360, 700, 0.95]], draw: (ctx, t) => { const k = u('b08', t), s = 0.45 + 0.75 * (k * k * (3 - 2 * k)); MYTH.aura(ctx, 360, 1170 - 560 * s, 200 * s, t); char(ctx, 'hanuman', 360, 1170, s, t, { arms: 'up', hold: 'gada', face: { eyes: 'wide', mouth: 'open' } }); MYTH.flame(ctx, 360 - 330 * s, 1170 - 420 * s, 1.6, t); }, shake: 0 },
    // and burns golden Lanka
    b09: { set: 'palace', cam: CAM.wide, shake: 0, draw: (ctx, t) => { const k = u('b09', t); fires(ctx, t, k, 10); char(ctx, 'hanuman', 160 + 400 * k, 880 - Math.sin(k * Math.PI) * 260, 0.6, t, { pose: 'fly', lean: 0.4, arms: 'fly', face: { eyes: 'happy', mouth: 'grin' } }); MYTH.flame(ctx, 80 + 400 * k, 960 - Math.sin(k * Math.PI) * 260, 1.4, t); }, over: (ctx, W, H_, t) => { MYTH.speed(ctx, W, H_, t, 1, 0.35); cardOn('b09', 'लंका', 'सोने की लंका 🔥', { y: 340, size: 56 })(ctx, W, H_, t); } },
    // the boy, amazed
    b10: { set: 'village', setOpt: { time: 'night' }, cam: CAM.close(250), draw: (ctx, t) => { home(ctx, t); nati(ctx, 220, 1170 - Math.abs(Math.sin(t * 6)) * 30, 0.8, t, { arms: 'up', face: { eyes: 'wide', mouth: 'o' } }); nani(ctx, 510, 1170, 0.78, t, { flip: true, arms: 'rest', face: { eyes: 'happy', mouth: 'smile' } }); } },
    b11: { set: 'village', setOpt: { time: 'night' }, cam: CAM.mid, draw: (ctx, t) => { home(ctx, t); nati(ctx, 210, 1170, 0.78, t, { arms: 'namaste', face: { eyes: 'open' } }); nani(ctx, 500, 1170, 0.78, t, { flip: true, arms: 'bless', face: { eyes: 'happy', mouth: 'smile' } }); }, over: (ctx, W, H_, t) => { cardOn('b11', 0, 'नानी की सीख', { y: 340, size: 56 })(ctx, W, H_, t); } },
    // humble before Ram ji
    b12: { set: 'heaven', cam: CAM.mid, draw: (ctx, t) => { MYTH.rays(ctx, 720, 1280, t, 230, 560); char(ctx, 'rama', 230, 1170, 0.8, t, { arms: 'bless', halo: true, face: { eyes: 'calm', mouth: 'smile' } }); char(ctx, 'hanuman', 520, 1170, 0.55, t, { flip: true, pose: 'sit', arms: 'namaste', face: { eyes: 'closed', mouth: 'smile' } }); }, over: (ctx, W, H_, t) => { cardOn('b12', 'विनम्र', 'अपनों के सामने विनम्र 🙏', { y: 340, size: 52 })(ctx, W, H_, t); } },
    // mighty before evil
    b13: { set: 'battle', cam: CAM.push, shake: 0, draw: (ctx, t) => { const a = V('b13', 'बलवान'); char(ctx, 'asura', 540, 1170, 0.7, t, { flip: true, arms: 'cover', face: { eyes: 'wide', mouth: 'o' } }); char(ctx, 'hanuman', 230, 1170, 0.86, t, { arms: A(t, [[0, 'hips'], [a, 'up']]), hold: 'gada', face: { eyes: 'angry', mouth: 'shout' } }); if (t > a) MYTH.shock(ctx, 400, 760, t, a); }, over: (ctx, W, H_, t) => { cardOn('b13', 'बलवान', 'बुराई के सामने बलवान 💪', { y: 340, size: 52 })(ctx, W, H_, t); } },
    // goodnight
    end: { set: 'village', setOpt: { time: 'night' }, cam: CAM.wide, draw: (ctx, t) => { home(ctx, t); nati(ctx, 210, 1170, 0.78, t, { arms: 'namaste', face: { eyes: 'happy', mouth: 'smile' } }); nani(ctx, 500, 1170, 0.78, t, { flip: true, arms: 'bless', face: { eyes: 'happy', mouth: 'smile' } }); }, over: (ctx, W, H_, t) => { cardOn('end', 'कल', 'अगले भाग में: भीम रूप धरि असुर सँहारे', { y: 350, size: 40 })(ctx, W, H_, t); cardOn('end', 'जय', 'जय श्री राम 🚩', { y: 520, size: 70 })(ctx, W, H_, t); } },
  };
  return CH.wrap(S);
}, { series: 'पूरी हनुमान चालीसा · नानी की कहानी', part: '11/43', hook: 'छोटे भी, विशाल भी.\nपर क्यों?',
     gold: ['हनुमान', 'सीता', 'लंका', 'राम'], noSub: ['h1', 'b00', 'b01', 'b02', 'b03', 'b04', 'b05', 'b06', 'b07', 'b08', 'b09', 'b10', 'b11', 'b12', 'b13', 'end'],
     spk: { nani: ['नानी', '#ffb070'], nati: ['नाती', '#9ad0ff'] },
     sound: (k, h) => { k.play('bell', 0.05, { minor: true }); ['b01', 'b06'].forEach((b) => k.play('bell', h.first(b) - 0.1, { minor: true })); k.play('sparkle', h.V('b04', 'अँगूठी')); k.play('riser', h.first('b08')); k.play('impact', h.V('b13', 'बलवान')); k.play('bell', h.first('end'), { minor: true }); } });
"""


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):  # the paper-doll trial's files and takes are replaced
        if f in ('story.js', 'script.json', 'meta.json'):
            os.remove(os.path.join(OUT, f))
    open(os.path.join(OUT, 'story.js'), 'w', encoding='utf-8', newline='\n').write(STORY)
    json.dump([{'id': i, 'who': w, 'phrases': [p]} for i, w, p in L], open(os.path.join(OUT, 'script.json'), 'w', encoding='utf-8', newline='\n'), indent=1, ensure_ascii=False)
    meta = json.load(open(os.path.join(SRC, 'meta.json'), encoding='utf-8'))
    meta.update(title='हनुमान जी कभी इतने छोटे, कभी इतने विशाल क्यों बने?',
                caption='सूक्ष्म रूप धरि सियहिं दिखावा।\nबिकट रूप धरि लंक जरावा॥\n\nनानी से सुनिए इस चौपाई की कथा। भाग 11/43',
                first_comment='जय श्री राम 🚩 आपकी नानी कौन सी कहानी सुनाती थीं?', series='पूरी हनुमान चालीसा · नानी की कहानी', format='nani-chalisa')
    meta['hashtags'] = ['hanumanchalisa', 'hanuman', 'jaishreeram', 'bajrangbali', 'nani', 'chalisa', 'bhakti', 'ramayan', 'hindi']
    json.dump(meta, open(os.path.join(OUT, 'meta.json'), 'w', encoding='utf-8', newline='\n'), indent=1, ensure_ascii=False)
    print('wrote', OUT)


if __name__ == '__main__':
    main()
