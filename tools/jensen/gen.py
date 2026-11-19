#!/usr/bin/env python3
"""Toy channel: Jensen Huang true story, 4 parts (owner, 15 Nov 2026). python3 tools/jensen/gen.py"""
import json, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'toyreels', 'reels')
VOICE = {'provider': 'cartesia', 'voice_id': 'e85a2d3b-727a-48c5-95dd-ed89ef5e9f3c', 'model_id': 'sonic-3.6-2026-08-27'}
PRE = r"""
  const { T, PI } = k; let ov = null;
  const J = (o = {}) => k.LIB.human(Object.assign({ body: 'm', top: '#16161a', bottom: '#1c1c22', shoes: '#0a0a0c', hair: '#141010', hairStyle: 'short', skin: '#e3ad82', sleeves: true }, o));
  const chip = (s = 1) => { const g = new T.Group(); const b = new T.Mesh(new T.BoxGeometry(0.5, 0.06, 0.5), k.M('#1a1d22', 0.4, 0.4)); g.add(b); const c = new T.Mesh(new T.BoxGeometry(0.3, 0.07, 0.3), new T.MeshStandardMaterial({ color: '#7aff3a', emissive: '#4adf1a', emissiveIntensity: 1.4 })); c.position.y = 0.02; g.add(c);
    for (let i = 0; i < 6; i++) [-1, 1].forEach((sx) => { const p = new T.Mesh(new T.BoxGeometry(0.04, 0.02, 0.08), k.M('#d8c070', 0.3, 0.9)); p.position.set(-0.2 + i * 0.08, -0.01, sx * 0.27); g.add(p); }); g.scale.setScalar(s); return g; };
  const cash = (n = 6) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.BoxGeometry(0.32, 0.06, 0.16), k.M(i % 2 ? '#3a8a4a' : '#4a9a5a', 0.6)); m.position.set((i % 3) * 0.05, i * 0.065, (i % 2) * 0.03); m.castShadow = true; g.add(m); } return g; };
  const hide = (...a) => a.forEach((o) => { if (o) o.visible = false; }); const show = (...a) => a.forEach((o) => { if (o) o.visible = true; });
  const tag = (ctx, txt, y = 200, bg = '#1a1d22', size = 36) => k.card(ctx, txt, { y, bg, size });
  const green = (ctx, a = 0.1) => k.tint(ctx, '#4adf1a', a);
"""
def build(id, title, caption, tags, comment, sources, lines, js, potential=9, part=1):
    d = os.path.join(ROOT, id); os.makedirs(d, exist_ok=True)
    json.dump({'lines': [{'shot': s, 'cap': (x[2] if len(x) > 2 else x[1]), 'say': x[1]} for x in lines for s in [x[0]]]}, open(f'{d}/script.json', 'w'), indent=1, ensure_ascii=False)
    json.dump(VOICE, open(f'{d}/voice.json', 'w'))
    json.dump({'title': title, 'caption': caption, 'hashtags': tags, 'first_comment': comment, 'cover_t': 1.2, 'format': 'cinestory3d', 'kind': 'truestory', 'series': 'jensen', 'part': part, 'potential': potential, 'sources': sources}, open(f'{d}/meta.json', 'w'), indent=1, ensure_ascii=False)
    open(f'{d}/reel.js', 'w').write(f"// {id} Toy channel true story: Jensen Huang part {part}/4 (owner, 15 Nov 2026). Toy people (LIB.toyHuman), own green chip, no real logos.\nSTORY((k) => {{{PRE}{js}\n  return {{ shots, over: (ctx) => {{ if (ov) ov(ctx); ov = null; }} }};\n}}, {{ assets: ['mini/male-a', 'mini/male-b', 'mini/male-c', 'mini/female-a', 'mini/female-b', 'humans/Superhero_Male', 'humans/ual1', 'nature/tree_oak', 'nature/tree_maple'] }});\n")
    print(id, sum(len(x[1].split()) for x in lines), 'words')
TAGS = ['jensenhuang', 'nvidia', 'truestory', 'business', 'motivation', '3danimation', 'tech', 'didyouknow']
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'parts.py')).read())
