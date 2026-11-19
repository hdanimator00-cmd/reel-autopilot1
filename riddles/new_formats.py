#!/usr/bin/env python3
"""Socho Zara: 8 riddles in the 4 new formats the owner approved on 15 Nov 2026 (desi detective, galti dhoondo, paisa trap,
tum kya karoge). Same flat 2D animals and voice. Every answer checked in the comments below. python3 riddles/new_formats.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
TAGS = {'det': ['detective', 'riddle', 'paheli', 'hindi', 'mystery', 'puzzle', 'dimaag', 'reels'],
        'galti': ['spotthedifference', 'galtidhoondo', 'paheli', 'hindi', 'puzzle', 'dimaag', 'challenge', 'reels'],
        'paisa': ['paheli', 'maths', 'riddle', 'hindi', 'puzzle', 'dimaag', 'paisa', 'reels'],
        'kya': ['survival', 'paheli', 'safety', 'hindi', 'puzzle', 'dimaag', 'lifehacks', 'reels']}

def make(id, kind, title, caption, comment, lines, js):
    d = os.path.join(HERE, 'reels', id); os.makedirs(d, exist_ok=True)
    open(f'{d}/lines.json', 'w').write('[\n' + ',\n'.join(json.dumps({'id': 'r_' + k, 'text': v}, ensure_ascii=False) for k, v in lines) + '\n]\n')
    open(f'{d}/story.js', 'w').write(js.strip() + '\n')
    json.dump({'title': title, 'caption': caption, 'hashtags': TAGS[kind], 'first_comment': comment, 'format': kind}, open(os.path.join(HERE, 'meta', id + '.json'), 'w'), indent=1, ensure_ascii=False)
    print(id, sum(len(v.split()) for _, v in lines), 'words')

# 1. DESI DETECTIVE: the parrot says he danced in the rain, but his feathers are dry; the goat who just came in is soaked.
# Bear and fox say they were inside (nothing contradicts them). Only the parrot's story clashes with what's on screen.
make('riddle-shaadi-haar', 'det', 'Bandar ki shaadi mein haar chori! Chor kaun? 💍', 'Baahar baarish, andar shaadi. Teen bayaan, ek jhooth. Clue screen par hai 🕵️', 'Chor ka naam likho 👇', [
 ('hook', 'बंदर की शादी में दुल्हन का हार चोरी हो गया! बाहर तेज़ बारिश हो रही है।'),
 ('s1', 'भालू बोला: मैं अंदर खाना खा रहा था। लोमड़ी बोली: मैं अंदर मेहंदी लगवा रही थी।'),
 ('s2', 'तोता बोला: मैं तो बाहर बारिश में नाच रहा था। अभी अभी अंदर आया हूँ।'),
 ('think', 'चोर कौन है?'),
 ('r1', 'तोता! उसके पंख देखो।'),
 ('r2', 'बकरी अभी बाहर से आई, वो पूरी भीगी है। तोता कहता है वो बारिश में नाच रहा था, पर उसके पंख एकदम सूखे हैं। झूठ पकड़ा गया!'),
 ('cta', 'आपने सूखे पंख देखे थे? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, parrot, circ, oval, line } = F, { pop } = F.kit;
  const rain = (c, t, x0, x1, y0, y1) => { c.strokeStyle = 'rgba(160,200,255,.7)'; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = x0 + ((i * 53) % (x1 - x0)), y = y0 + ((t * 700 + i * 97) % (y1 - y0)); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 22); c.stroke(); } };
  const drips = (c, t, x, y) => { for (let i = 0; i < 6; i++) { const yy = y + ((t * 160 + i * 30) % 120); circ(c, x - 50 + i * 20, yy, 5, '#7ab8ff'); } };
  const garland = (c, t) => { for (let i = 0; i < 14; i++) { const x = 30 + i * 50, y = 150 + Math.sin(i * 0.9) * 18; circ(c, x, y, 13, i % 2 ? '#ff8a1a' : '#ffd23f'); } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 7.5, s2: 6.5, r1: 3.5, r2: 10 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Sookhe pankh dekhe the?', 'Comment karo'],
    caps: { hook: ['Shaadi mein *haar chori!* Baahar baarish', 46], s1: ['Bhalu: *andar khana*. Lomdi: *andar mehndi*', 40], s2: ['Tota: *baarish mein naach raha tha*', 44], r1: ['*Tota!* Pankh dekho', 56], r2: ['Baarish mein tha? *Pankh sookhe kaise?*', 44] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); garland(c, t);
      rr(c, 470, 300, 220, 300, 14, '#24305e'); rain(c, t, 480, 680, 310, 590); tag(c, 580, 330, 'BAAHAR BAARISH', P.navy, 1, { size: 20 });
      rr(c, 40, 420, 150, 110, 12, '#d12f52'); tag(c, 115, 445, 'HAAR', '#7a1a30', 1, { size: 22 }); if (id === 'hook') { glow(c, 115, 480, 90, P.yellow, 0.5); tag(c, 115, 500, 'GAYAB!', '#d12f52', pop(u, 0.6), { size: 28 }); }
      critter(c, 'goat', 600, 820, 0.42, t, { mood: 'ok', seed: 9 }); drips(c, t, 600, 700); tag(c, 600, 840, 'Bakri (bheegi)', '#2f6bd8', 1, { size: 22 });
      const hotP = id === 'r1' || id === 'r2';
      critter(c, 'bear', 130, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'ok', seed: 1 }); tag(c, 130, 1085, 'Bhalu', P.navy, 1, { size: 26 });
      critter(c, 'fox', 330, 1060, 0.5, t, { mood: id === 'think' ? 'think' : 'ok', seed: 2 }); tag(c, 330, 1085, 'Lomdi', P.navy, 1, { size: 26 });
      if (hotP) glow(c, 540, 930, 200, P.pink, 0.45); parrot(c, 540, 930, 1.1, t, 3); tag(c, 540, 1085, 'Tota', hotP ? '#d12f52' : P.navy, 1, { size: 26 });
      if (id === 's1') { bubble(c, 150, 820, 'Andar|khana kha raha tha', 130, 900, pop(u, 0.3), { size: 24 }); bubble(c, 340, 760, 'Andar mehndi|lagwa rahi thi', 330, 900, pop(u, 3.4), { size: 24 }); }
      if (id === 's2') bubble(c, 400, 760, 'Baarish mein|naach raha tha!', 520, 880, pop(u, 0.3), { size: 26 });
      if (hotP) { tag(c, 540, 800, 'SOOKHE PANKH!', '#d12f52', pop(u, 0.5), { size: 30 }); if (id === 'r2') tag(c, 600, 760, 'BHEEGI', '#2f6bd8', pop(u, 0.4), { size: 28 }); }
    },
  });
})();
""")

# 2. DESI DETECTIVE: in a full blackout the bear says "nothing was visible" and also "the thief wore a BLUE sheet": he can't
# know the colour. Owl and goat say nothing that clashes. Unique answer: the bear.
make('riddle-maggi-andhera', 'det', 'Raat 2 baje bijli gayi... aur Maggi gayab! 🍜', 'Hostel mein andhera, teen bayaan. Ek ne apne hi muh se sach bol diya 🕵️', 'Chor ka naam likho 👇', [
 ('hook', 'रात दो बजे हॉस्टल की बत्ती गई, और रसोई से मैगी गायब हो गई!'),
 ('s1', 'उल्लू बोला: मैं पढ़ रहा था, फिर बत्ती चली गई। बकरी बोली: मैं तो सो रही थी, मुझे कुछ पता नहीं।'),
 ('s2', 'भालू बोला: पूरा अँधेरा था, कुछ नहीं दिखा। बस इतना देखा कि चोर ने नीली चादर ओढ़ी थी।'),
 ('think', 'चोर कौन है?'),
 ('r1', 'भालू!'),
 ('r2', 'पूरा अँधेरा था और कुछ नहीं दिखा, तो चादर का रंग नीला कैसे दिखा? भालू अपनी ही बात में फँस गया।'),
 ('cta', 'आपने पकड़ा? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, bubble, circ } = F, { pop, txt } = F.kit;
  const maggi = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -60, -40, 120, 80, 10, '#ffd23f'); rr(c, -60, -40, 120, 22, 8, '#d12f52'); txt(c, 'MAGGI', 0, 10, 26, '#d12f52'); c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 8, s2: 7.5, r1: 2.5, r2: 8 },
    think: ['*Chor kaun?*', 'Naam comment karo'], cta: ['Aapne pakda?', 'Comment karo'],
    caps: { hook: ['2 baje *bijli gayi*, Maggi gayab!', 48], s1: ['Ullu: *padh raha tha*. Bakri: *so rahi thi*', 40], s2: ['Bhalu: *kuch nahi dikha*... par *neeli chaadar*', 40], r1: ['*Bhalu!*', 70], r2: ['Kuch nahi dikha? *Rang kaise dikha?*', 44] },
    scene(c, t, id, u, d) {
      SET.bedroom(c, t);
      const dark = id === 'hook' ? Math.min(0.62, u * 0.5) : 0.62; c.fillStyle = `rgba(6,4,24,${dark})`; c.fillRect(0, 0, 720, 1280);
      rr(c, 470, 420, 210, 160, 12, '#c98a3a'); tag(c, 575, 440, 'RASOI', '#7a4a2a', 1, { size: 22 }); if (id === 'hook') { maggi(c, 575, 520, 0.8 * (1 - pop(u, 2.2, 0.4))); tag(c, 575, 620, 'GAYAB!', '#d12f52', pop(u, 2.4), { size: 30 }); }
      circ(c, 120, 300, 46, '#f4f0e8'); tag(c, 120, 380, '2:00 AM', P.navy, 1, { size: 26 });
      const hot = id === 'r1' || id === 'r2';
      [['owl', 'Ullu', 140], ['goat', 'Bakri', 360], ['bear', 'Bhalu', 580]].forEach(([k, n, x], i) => { if (hot && i === 2) glow(c, x, 900, 220, P.pink, 0.5);
        critter(c, k, x, 1060, 0.5, t, { mood: hot && i === 2 ? 'scared' : id === 'think' ? 'think' : 'ok', seed: i }); tag(c, x, 1085, n, hot && i === 2 ? '#d12f52' : P.navy, 1, { size: 26 }); });
      if (id === 's1') { bubble(c, 160, 780, 'Padh raha tha,|phir bijli gayi', 140, 900, pop(u, 0.3), { size: 24 }); bubble(c, 380, 760, 'So rahi thi,|kuch nahi pata', 360, 900, pop(u, 3.6), { size: 24 }); }
      if (id === 's2') { bubble(c, 470, 720, 'Kuch nahi dikha...|chor ki chaadar NEELI thi', 570, 880, pop(u, 0.3), { size: 24 }); }
      if (id === 'r2') { tag(c, 360, 640, 'ANDHERE MEIN RANG?', '#d12f52', pop(u, 0.5), { size: 34 }); }
    },
  });
})();
""")

# 3. GALTI DHOONDO: the sun is at the top left, so every shadow falls to the right; one tree's shadow points left, at the sun.
make('riddle-galti-parchhai', 'galti', 'Is jungle mein ek cheez galat hai. 5 second! 🌳', 'Sab kuch theek lagta hai... par ek cheez ulti hai. Dhoondo! 👀', 'Kitne second lage? Likho 👇', [
 ('hook', 'इस जंगल की तस्वीर में एक चीज़ गलत है। पाँच सेकंड में ढूँढो!'),
 ('s1', 'बंदर, हाथी, शेर, पेड़, झोपड़ी... हर चीज़ को ध्यान से देखो।'),
 ('think', 'गलती क्या है?'),
 ('r1', 'पेड़ की परछाई!'),
 ('r2', 'सूरज बाईं तरफ़ है, तो हर परछाई दाईं तरफ़ गिरनी चाहिए। सबकी गिर रही है, पर इस पेड़ की परछाई सूरज की तरफ़ जा रही है!'),
 ('cta', 'आपको कितने सेकंड लगे? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, glow, oval, circ, tree, hut } = F, { pop } = F.kit;
  const sh = (c, x, y, w, dir) => oval(c, x + dir * w * 0.7, y, w, 16, 'rgba(20,30,10,.38)');
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 3, r2: 10 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Kitne second lage?', 'Comment karo'],
    caps: { hook: ['Ek cheez *galat* hai. *5 second!*', 50], s1: ['Har cheez *dhyaan se* dekho', 50], r1: ['*Ped ki parchhai!*', 56], r2: ['Sooraj baayein. Parchhai *daayein* girti hai', 42] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); glow(c, 90, 330, 150, P.yellow, 0.9); circ(c, 90, 330, 60, '#ffd23f');
      const bad = id === 'r1' || id === 'r2';
      const shd = (x, y, w, dir) => { c.save(); c.translate(x, y); c.scale(dir, 1); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.beginPath(); c.moveTo(-20, -6); c.lineTo(w, -16); c.lineTo(w + 30, 22); c.lineTo(-20, 26); c.closePath(); c.fillStyle = 'rgba(15,35,8,.6)'; c.fill(); c.restore(); };
      [[110, 1], [290, 1], [620, -1]].forEach(([x, dir], i) => { if (bad && dir < 0) glow(c, x - 70, 1000, 150, P.pink, 0.55); tree(c, x, 990, 0.6, t, '#179669', i); shd(x, 990, 130, dir); });
      shd(560, 1100, 120, 1); hut(c, 560, 1100, 0.5);
      [['monkey', 120], ['elephant', 330]].forEach(([k, x], i) => { shd(x, 1102, 110, 1); critter(c, k, x, 1100, 0.42, t, { mood: id === 'think' ? 'think' : 'happy', seed: i }); });
      if (bad) tag(c, 500, 880, 'ULTI PARCHHAI!', '#d12f52', pop(u, 0.4), { size: 30 });
      if (id === 'r2') { tag(c, 90, 430, 'SOORAJ', P.navy, pop(u, 0.3), { size: 26 }); tag(c, 300, 1040, 'SAHI →', '#0f6b58', pop(u, 1.5), { size: 24 }); tag(c, 500, 1040, '← GALAT', '#d12f52', pop(u, 2.5), { size: 24 }); }
    },
  });
})();
""")

# 4. GALTI DHOONDO: the station clock has two 3s and no 9 (the 9 o'clock place also says 3).
make('riddle-galti-ghadi', 'galti', 'Railway station mein ek galti dhoondo! 🚉', 'Train, chai, bench, ghadi... ek cheez galat hai. 5 second mein dhoondo 👀', 'Kitne second lage? Likho 👇', [
 ('hook', 'इस रेलवे स्टेशन पर एक चीज़ गलत है। पाँच सेकंड में ढूँढो!'),
 ('s1', 'ट्रेन, बेंच, चायवाला हाथी, घड़ी, बोर्ड... हर चीज़ ध्यान से देखो।'),
 ('think', 'गलती क्या है?'),
 ('r1', 'घड़ी!'),
 ('r2', 'घड़ी में तीन, दो बार लिखा है, और नौ गायब है। जहाँ नौ होना चाहिए, वहाँ भी तीन लिखा है!'),
 ('cta', 'आपने घड़ी देखी थी? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, circ, line } = F, { pop, txt } = F.kit;
  const clock = (c, x, y, r, hot) => { if (hot) glow(c, x, y, r + 90, P.pink, 0.5); circ(c, x, y, r + 8, P.navy); circ(c, x, y, r, '#fff6ea');
    for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2, n = i === 9 ? 3 : i; txt(c, String(n), x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, r * 0.2, hot && (i === 9 || i === 3) ? '#d12f52' : P.ink); }
    line(c, [[x, y], [x + r * 0.45, y - r * 0.2]], 6, P.ink); line(c, [[x, y], [x - r * 0.1, y - r * 0.62]], 4, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 6, r1: 2.5, r2: 9 },
    think: ['*Galti kya hai?*', 'Comment karo'], cta: ['Ghadi dekhi thi?', 'Comment karo'],
    caps: { hook: ['Station par ek *galti*. *5 second!*', 50], s1: ['Train, bench, chai, *ghadi*, board...', 46], r1: ['*Ghadi!*', 70], r2: ['*3 do baar*, aur *9 gayab!*', 52] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 0, 760, 720, 40, 0, '#8a8ba7'); rr(c, 0, 800, 720, 480, 0, '#c9b48c');
      rr(c, 220, 230, 280, 70, 12, '#ffd23f'); txt(c, 'JUNGLE JN.', 360, 266, 38, P.ink);
      for (let k = 0; k < 3; k++) { const x = -40 + k * 260 + (id === 'hook' ? -u * 10 : 0); rr(c, x, 540, 240, 210, 18, k ? '#2f6bd8' : '#d12f52'); for (let w = 0; w < 3; w++) rr(c, x + 20 + w * 72, 570, 56, 56, 8, '#cfe8ff'); circ(c, x + 50, 755, 22, P.ink); circ(c, x + 190, 755, 22, P.ink); }
      clock(c, 590, 420, 92, id === 'r1' || id === 'r2');
      rr(c, 60, 940, 240, 24, 8, '#7a4a2a'); rr(c, 70, 964, 16, 60, 4, '#5a3a20'); rr(c, 274, 964, 16, 60, 4, '#5a3a20');
      critter(c, 'monkey', 180, 940, 0.42, t, { mood: id === 'think' ? 'think' : 'happy', seed: 1 });
      critter(c, 'elephant', 520, 1080, 0.5, t, { mood: 'happy', seed: 2 }); rr(c, 420, 1000, 120, 60, 10, '#c98a3a'); tag(c, 480, 1000, 'CHAI', '#7a4a2a', 1, { size: 22 });
      if (id === 'r2') { tag(c, 470, 300, '9 KI JAGAH 3!', '#d12f52', pop(u, 0.4), { size: 30 }); }
    },
  });
})();
""")

# 5. PAISA TRAP: stolen ₹100 comes back as payment, then ₹70 goods + ₹30 change go out: loss = ₹100.
make('riddle-galla-100', 'paisa', 'Chor ne ₹100 churaye, phir saamaan khareeda. Nuksaan kitna? 💸', 'Galle se ₹100 gaye, ₹70 ka saamaan, ₹30 chhutta... dukaandar ka kul nuksaan? 🤔', 'Apna jawab likho 👇', [
 ('hook', 'चोर बंदर ने हाथी की दुकान के गल्ले से सौ रुपये चुरा लिए।'),
 ('s1', 'फिर उसी सौ के नोट से, उसी दुकान से सत्तर रुपये का सामान खरीदा। हाथी ने तीस रुपये वापस दिए।'),
 ('think', 'हाथी का कुल नुकसान कितना?'),
 ('r1', 'सौ रुपये!'),
 ('r2', 'हाथी को अपना सौ का नोट वापस मिल गया। उसने खोया बस सत्तर का सामान, और तीस रुपये छुट्टे। सत्तर और तीस, कुल सौ।'),
 ('cta', 'आपने एक सौ सत्तर बोला था? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, stat } = F, { pop, txt } = F.kit; const parcel = (c, x, y, s, col) => { if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s); rr(c, -50, -40, 100, 80, 10, col); rr(c, -50, -8, 100, 16, 4, '#d12f52'); c.restore(); };
  const note = (c, x, y, v, s = 1, col = '#7ac46a') => { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -70, -34, 140, 68, 8, col); rr(c, -60, -24, 120, 48, 6, 'rgba(255,255,255,.35)'); txt(c, '₹' + v, 0, 2, 32, '#0f3a1a'); c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 8, r1: 2.5, r2: 10 },
    think: ['*Kul nuksaan?*', '₹ comment karo'], cta: ['₹170 bola tha?', 'Comment karo'],
    caps: { hook: ['Galle se *₹100 chori!*', 54], s1: ['Usi note se *₹70 ka saamaan*, *₹30 wapas*', 42], r1: ['*Sirf ₹100!*', 66], r2: ['₹100 wapas aaya. Gaya: *₹70 + ₹30*', 46] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 60, 640, 600, 120, 16, '#c98a3a'); tag(c, 360, 610, 'HAATHI KI DUKAAN', '#7a4a2a', 1, { size: 26 });
      rr(c, 80, 660, 130, 80, 10, '#5a3a20'); txt(c, 'GALLA', 145, 700, 22, '#ffd23f');
      critter(c, 'elephant', 470, 1060, 0.55, t, { mood: id === 'r1' || id === 'r2' ? 'shock' : 'ok', seed: 1 }); critter(c, 'monkey', 170, 1060, 0.5, t, { mood: 'happy', seed: 2 });
      if (id === 'hook') note(c, 145 + Math.min(1, u / 2) * 0, 700 + Math.min(1, u / 2.5) * 280, 100, 0.9);
      if (id === 's1') { note(c, 300, 820, 100, 0.9 * (1 - pop(u, 2.4))); parcel(c, 300, 860, pop(u, 3), '#ffd23f'); tag(c, 300, 790, '₹70 SAAMAAN', '#0f6b58', pop(u, 3), { size: 24 }); note(c, 240, 930, 30, 0.8 * pop(u, 5), '#b8d870'); }
      if (id === 'r1' || id === 'r2') { stat(c, 360, 380, '₹100', '', 1, { size: 96, bg: '#d12f52' }); }
      if (id === 'r2') { tag(c, 200, 520, '₹70 saamaan', '#0f6b58', pop(u, 2), { size: 28 }); tag(c, 520, 520, '+ ₹30 chhutta', '#0f6b58', pop(u, 3), { size: 28 }); }
    },
  });
})();
""")

# 6. PAISA TRAP: fake ₹500. Goat's ₹500 in, ₹500 back to goat: net 0. Out to the bear: ₹200 goods + ₹300 change: loss = ₹500.
make('riddle-nakli-500', 'paisa', 'Nakli ₹500 ka note... dukaandar ka nuksaan kitna? 💸', '₹200 ka saamaan, ₹300 chhutta, padosi ko ₹500 wapas... asli nuksaan kitna? 🤔', 'Apna jawab likho 👇', [
 ('hook', 'भालू ने लोमड़ी की दुकान से दो सौ का सामान लिया, और पाँच सौ का नोट दिया।'),
 ('s1', 'लोमड़ी के पास छुट्टे नहीं थे। उसने पड़ोसी बकरी से नोट तुड़वाया, और भालू को तीन सौ लौटा दिए।'),
 ('s2', 'बाद में पता चला, नोट नकली था। लोमड़ी ने बकरी को पाँच सौ असली लौटाए।'),
 ('think', 'लोमड़ी का कुल नुकसान कितना?'),
 ('r1', 'पाँच सौ रुपये!'),
 ('r2', 'बकरी से लिए पाँच सौ, और लौटाए पाँच सौ, वो बराबर। बचा क्या? भालू को दिया दो सौ का सामान, और तीन सौ रुपये। कुल पाँच सौ।'),
 ('cta', 'आपने एक हज़ार बोला था? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, stat } = F, { pop, txt } = F.kit; const parcel = (c, x, y, s, col) => { if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s); rr(c, -50, -40, 100, 80, 10, col); rr(c, -50, -8, 100, 16, 4, '#d12f52'); c.restore(); };
  const note = (c, x, y, v, s = 1, col = '#c7a0e8', fake) => { if (s <= 0.01) return; c.save(); c.translate(x, y); c.scale(s, s); rr(c, -70, -34, 140, 68, 8, col); txt(c, '₹' + v, 0, 2, 32, '#2a0a3a'); if (fake) { c.rotate(-0.3); txt(c, 'NAKLI', 0, 0, 34, '#d12f52'); } c.restore(); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 's2', 'think', 'r1', 'r2', 'cta'], min: { hook: 6, s1: 8, s2: 6.5, r1: 2.5, r2: 11 },
    think: ['*Kul nuksaan?*', '₹ comment karo'], cta: ['₹1000 bola tha?', 'Comment karo'],
    caps: { hook: ['₹200 ka saamaan, *₹500 ka note*', 48], s1: ['Padosi se chhutta, *₹300 wapas*', 46], s2: ['Note *NAKLI!* Padosi ko *₹500 wapas*', 44], r1: ['*Sirf ₹500!*', 66], r2: ['Padosi: barabar. Gaya: *₹200 + ₹300*', 44] },
    scene(c, t, id, u, d) {
      SET.warm(c, t); rr(c, 40, 640, 380, 120, 16, '#c98a3a'); tag(c, 230, 610, 'LOMDI KI DUKAAN', '#7a4a2a', 1, { size: 24 }); rr(c, 450, 640, 230, 120, 16, '#8aa0c8'); tag(c, 565, 610, 'BAKRI', '#24305e', 1, { size: 24 });
      critter(c, 'bear', 120, 1060, 0.5, t, { mood: 'happy', seed: 1 }); critter(c, 'fox', 330, 1060, 0.5, t, { mood: id === 'r1' || id === 'r2' || id === 's2' ? 'shock' : 'ok', seed: 2 }); critter(c, 'goat', 580, 1060, 0.5, t, { mood: id === 's2' ? 'shock' : 'ok', seed: 3 });
      if (id === 'hook') { parcel(c, 140, 880, pop(u, 0.5), '#ffd23f'); tag(c, 140, 820, '₹200', '#0f6b58', pop(u, 0.5), { size: 26 }); note(c, 250, 860, 500, pop(u, 2.5)); }
      if (id === 's1') { note(c, 470, 860, 500, 1 - pop(u, 2)); [0, 1, 2].forEach((i) => note(c, 210 - i * 14, 900 + i * 12, 100, 0.7 * pop(u, 3.5 + i * 0.4), '#7ac46a')); }
      if (id === 's2') { note(c, 480, 860, 500, 1, '#c7a0e8', true); note(c, 400, 940, 500, pop(u, 3), '#7ac46a'); }
      if (id === 'r1' || id === 'r2') stat(c, 360, 380, '₹500', '', 1, { size: 96, bg: '#d12f52' });
      if (id === 'r2') { tag(c, 565, 520, 'Bakri: barabar ✓', '#0f6b58', pop(u, 1), { size: 26 }); tag(c, 160, 520, '₹200 + ₹300', '#d12f52', pop(u, 4.5), { size: 28 }); }
    },
  });
})();
""")

# 7. TUM KYA KAROGE: car in water. Outside water pushes hard on the door, so it won't open: seatbelt off, window open, get out.
# (Real drowning-prevention advice: "Seatbelt, Window, Out".)
make('riddle-gaadi-paani', 'kya', 'Gaadi paani mein gir gayi! Darwaza ya khidki? 🚗💦', 'Ek galat faisla, aur gaadi se nikal hi nahi paoge. Aap kya karoge? 🤔', 'Darwaza ya khidki? Likho 👇', [
 ('hook', 'बंदर की गाड़ी पुल से नदी में गिर गई! पानी अंदर भर रहा है।'),
 ('s1', 'दो रास्ते हैं। दरवाज़ा खोलो, या खिड़की खोलो।'),
 ('think', 'तुम क्या करोगे?'),
 ('r1', 'खिड़की!'),
 ('r2', 'बाहर का पानी दरवाज़े पर बहुत ज़ोर से दबाता है, दरवाज़ा खुलता ही नहीं। इसलिए जल्दी से सीट बेल्ट खोलो, खिड़की खोलो, और बाहर निकलो।'),
 ('cta', 'आप क्या करते? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, circ, line } = F, { pop, txt } = F.kit;
  const car = (c, x, y, tilt, win) => { c.save(); c.translate(x, y); c.rotate(tilt); rr(c, -170, -60, 340, 110, 26, '#d12f52'); rr(c, -110, -130, 220, 80, 22, '#d12f52'); rr(c, -96, -118, 90, 60, 10, win ? 'rgba(160,220,255,.35)' : '#cfe8ff'); rr(c, 6, -118, 90, 60, 10, '#cfe8ff'); rr(c, -10, -55, 6, 90, 3, '#8a1a30'); circ(c, -110, 52, 34, P.ink); circ(c, 110, 52, 34, P.ink); c.restore(); };
  const water = (c, t, lvl) => { c.fillStyle = 'rgba(40,110,200,.55)'; c.fillRect(0, lvl, 720, 1280 - lvl); for (let i = 0; i < 8; i++) { c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; c.beginPath(); const y = lvl + 10 + i * 60; c.moveTo(0, y + Math.sin(t * 2 + i) * 6); for (let x = 0; x <= 720; x += 60) c.lineTo(x, y + Math.sin(t * 2 + i + x * 0.02) * 6); c.stroke(); } };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5, s1: 5, r1: 2.5, r2: 11 },
    think: ['*Darwaza ya khidki?*', 'Comment karo'], cta: ['Aap kya karte?', 'Comment karo'],
    caps: { hook: ['Gaadi *nadi mein!* Paani bhar raha hai', 46], s1: ['*Darwaza* kholo... ya *khidki?*', 52], r1: ['*Khidki!*', 70], r2: ['*Belt kholo → Khidki → Bahar*', 50] },
    scene(c, t, id, u, d) {
      SET.river(c, t);
      const lvl = id === 'hook' ? 900 - Math.min(1, u / 4) * 200 : 700; const out = id === 'r2' ? pop(u, 6, 1.2) : 0;
      car(c, 360, 760 + (id === 'hook' ? Math.min(1, u / 2) * 60 : 60), id === 'hook' ? -0.12 : -0.06, id === 'r1' || id === 'r2');
      critter(c, 'monkey', 330, 700 - out * 380, 0.32, t, { mood: out > 0.5 ? 'happy' : 'scared', seed: 1 });
      water(c, t, lvl);
      if (id === 's1' || id === 'think') { tag(c, 250, 560, 'DARWAZA?', P.navy, pop(u, 0.3), { size: 32 }); tag(c, 480, 560, 'KHIDKI?', P.navy, pop(u, 1.4), { size: 32 }); }
      if (id === 'r1' || id === 'r2') { glow(c, 310, 690, 120, P.yellow, 0.6); tag(c, 300, 560, 'KHIDKI ✓', '#0f6b58', 1, { size: 34 }); }
      if (id === 'r2') { for (let i = 0; i < 4; i++) line(c, [[520 + i * 30, 780], [440 + i * 30, 780]], 8, '#ffffff'); tag(c, 560, 880, 'PAANI KA ZOR', '#24305e', pop(u, 1), { size: 26 }); tag(c, 520, 980, 'DARWAZA BAND ✗', '#d12f52', pop(u, 2.5), { size: 28 }); }
    },
  });
})();
""")

# 8. TUM KYA KAROGE: car stuck on the track, train coming. When the train hits, debris flies forward along the track. Run towards
# the train at an angle, away from the track, so it falls behind you. (Real rail-safety advice: run towards the train at a 45° angle.)
make('riddle-train-patri', 'kya', 'Gaadi patri par atak gayi, train aa rahi hai! Kis taraf bhaagoge? 🚂', 'Zyadatar log ulta bhaagte hain. Sahi taraf kaunsi hai? 🤔', 'Kis taraf? Likho 👇', [
 ('hook', 'हाथी की गाड़ी रेल की पटरी पर अटक गई, और सामने से ट्रेन आ रही है!'),
 ('s1', 'हाथी गाड़ी से बाहर कूदा। अब किस तरफ़ भागे? ट्रेन से दूर, या ट्रेन की तरफ़?'),
 ('think', 'किस तरफ़ भागोगे?'),
 ('r1', 'ट्रेन की तरफ़, पर तिरछा, पटरी से दूर!'),
 ('r2', 'ट्रेन गाड़ी से टकराएगी, तो टुकड़े आगे की तरफ़ उड़ेंगे। ट्रेन से दूर भागोगे, तो टुकड़े तुम्हारे पीछे पीछे आएँगे। ट्रेन की तरफ़ तिरछा भागो, ताकि टुकड़े तुम्हारे पीछे गिरें।'),
 ('cta', 'आप उल्टा भागते? कमेंट करो, और फॉलो करो।')], r"""
(function () {
  const F = window.FLAT, { P, SET, tag, critter, rr, glow, circ, line } = F, { pop, txt } = F.kit;
  const track = (c) => { rr(c, 0, 900, 720, 110, 0, '#9a8a70'); for (let x = 6; x < 720; x += 40) rr(c, x, 905, 18, 100, 3, '#6a4428'); rr(c, 0, 925, 720, 12, 0, '#4a4a5a'); rr(c, 0, 975, 720, 12, 0, '#4a4a5a'); };
  const train = (c, x) => { glow(c, x + 10, 880, 120, P.yellow, 0.5); rr(c, x, 780, 320, 190, 22, '#2f6bd8'); rr(c, x + 24, 805, 84, 62, 8, '#cfe8ff'); circ(c, x + 18, 880, 24, '#ffd23f'); circ(c, x + 70, 975, 26, P.ink); circ(c, x + 250, 975, 26, P.ink); };
  const car = (c, x, y) => { rr(c, x - 110, y - 50, 220, 80, 20, '#e8a03a'); rr(c, x - 70, y - 100, 140, 60, 16, '#e8a03a'); rr(c, x - 60, y - 90, 55, 42, 8, '#cfe8ff'); circ(c, x - 70, y + 34, 24, P.ink); circ(c, x + 70, y + 34, 24, P.ink); };
  F.runRiddle('r', {
    ids: ['hook', 's1', 'think', 'r1', 'r2', 'cta'], min: { hook: 5.5, s1: 7, r1: 4, r2: 13 },
    think: ['*Kis taraf bhaagoge?*', 'Comment karo'], cta: ['Ulta bhaagte?', 'Comment karo'],
    caps: { hook: ['Gaadi *patri par*, train aa rahi hai!', 46], s1: ['Train se *door*... ya train ki *taraf?*', 46], r1: ['Train ki taraf, *tircha!*', 54], r2: ['Tukde *aage* udte hain. *Peeche* raho.', 46] },
    scene(c, t, id, u, d) {
      SET.jungle(c, t); track(c);
      const tx = id === 'hook' ? 760 - Math.min(1, u / 5) * 120 : 640; train(c, tx);
      car(c, 300, 945);
      const run = id === 'r1' || id === 'r2';
      const ex = run ? 250 + pop(u, 0.5, 2.5) * 240 : id === 's1' ? 250 : 360, ey = run ? 1080 - pop(u, 0.5, 2.5) * 0 : 1080;
      critter(c, 'elephant', ex, ey, 0.42, t, { mood: run ? 'happy' : 'scared', seed: 1 });
      if (id === 's1' || id === 'think') { tag(c, 130, 720, '← DOOR?', P.navy, pop(u, 0.3), { size: 30 }); tag(c, 520, 720, 'TRAIN KI TARAF? →', P.navy, pop(u, 1.6), { size: 28 }); }
      if (run) { line(c, [[250, 1060], [520, 1075]], 8, '#0f6b58'); tag(c, 420, 720, 'TRAIN KI TARAF, TIRCHA ✓', '#0f6b58', pop(u, 1), { size: 28 }); }
      if (id === 'r2') { const k = pop(u, 3, 3); for (let i = 0; i < 8; i++) { const x = 300 - k * (160 + i * 30), y = 900 - Math.sin(k * 3 + i) * 60 + i * 8; rr(c, x, y, 26, 18, 4, '#e8a03a'); } tag(c, 180, 640, '← TUKDE AAGE UDTE', '#d12f52', pop(u, 3), { size: 28 }); }
    },
  });
})();
""")
