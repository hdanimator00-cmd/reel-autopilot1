#!/usr/bin/env python3
"""Assemble one self-contained Spotlight Stage HTML: kits + style + player.
  python3 render/build.py styles/<name>.js out/<name>.html [--local]
--local: three.js and fonts from render/node_modules (for headless rendering here); default: CDN + Google Fonts."""
import sys, pathlib
H = pathlib.Path(__file__).resolve().parent; R = H.parent
style, out, local = sys.argv[1], sys.argv[2], '--local' in sys.argv
cue = next((pathlib.Path(a.split('=', 1)[1]).read_text() for a in sys.argv if a.startswith('--cue=')), None)   # --cue=build/cue.json: real voice timings
import json
cuep = next((pathlib.Path(a.split('=', 1)[1]) for a in sys.argv if a.startswith('--cue=')), None)
scr = (cuep.parent.parent / 'script.json') if cuep else None   # the spoken lines, for the motion layer's props
lines = [l['spoken'] for tk in json.loads(scr.read_text())['takes'] for l in tk['lines']] if scr and scr.exists() else []
three = '/node_modules/three/build/three.module.js' if local else 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js'
fonts = ('<style>' + ''.join(f"@font-face{{font-family:'{f}';font-weight:{w};src:url(/node_modules/@fontsource/{d}/files/{d}-latin-{w}-normal.woff2)}}"
         for f, d, w in [('Oswald', 'oswald', 500), ('Oswald', 'oswald', 700), ('Playfair Display', 'playfair-display', 800)]) + '</style>') if local else \
        '<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Playfair+Display:wght@800&display=swap" rel="stylesheet">'
html = f"""<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spotlight Stage</title>{fonts}
<style>html,body{{margin:0;height:100%;background:#000;color:#ddd;font:14px system-ui}}#wrap{{position:fixed;inset:0 0 44px 0;display:flex;align-items:center;justify-content:center}}
canvas{{max-width:100%;max-height:100%;aspect-ratio:var(--ar);background:#000}}#bar{{position:fixed;left:0;right:0;bottom:0;height:44px;display:flex;gap:10px;align-items:center;padding:0 12px;background:#111}}#bar input[type=range]{{flex:1}}button{{background:#222;color:#ddd;border:1px solid #444;border-radius:6px;padding:4px 10px}}</style>
<script type="importmap">{{"imports":{{"three":"{three}"}}}}</script></head><body><div id="wrap"><canvas id="c"></canvas></div>
<div id="bar"><button id="pp">Play</button><input id="sc" type="range" min="0" max="1000" value="0"><span id="tm">0.0</span><label><input id="snd" type="checkbox" checked> sound</label><label><input id="lp" type="checkbox" checked> loop</label></div>
<script type="module">
import * as THREE from 'three'; window.THREE = THREE;
{('globalThis.FILM_CUE = ' + cue + ';') if cue else ''}
globalThis.FILM_LINES = {json.dumps(lines)};
{(R / 'lib/stage.js').read_text()}
{(R / 'lib/sound.js').read_text()}
{(R / 'lib/props.js').read_text()}
{(R / 'lib/motion.js').read_text()}
{pathlib.Path(style).read_text()}
const P = new URLSearchParams(location.search), W = +(P.get('w') || 1080), Hh = +(P.get('h') || 1920);
const style = STYLES[STYLES.length - 1], canvas = document.getElementById('c');
document.documentElement.style.setProperty('--ar', W + '/' + Hh);
const S = await K.run(canvas, style, {{ samples: +(P.get('samples') || 3), width: W, height: Hh }});
const D = style.duration; window.DURATION = D; window.STYLE = style; window.seek = (t, n) => S.seek(t, n);
let t = 0, playing = false, last = 0, stop = null;
const sc = document.getElementById('sc'), tm = document.getElementById('tm'), pp = document.getElementById('pp'), snd = document.getElementById('snd');
const show = () => {{ S.seek(t); sc.value = Math.round(t / D * 1000); tm.textContent = t.toFixed(1) + ' / ' + D.toFixed(1); }};
const stopS = () => {{ if (stop) {{ stop(); stop = null; }} }}, startS = () => {{ stopS(); if (snd.checked && playing) stop = SOUND.live((k) => style.sound(k), t, {{ voiceover: !!style.voiceover }}); }};
const loop = (now) => {{ if (!playing) return; t += (now - last) / 1000; last = now; if (t >= D) {{ if (document.getElementById('lp').checked) {{ t = 0; startS(); }} else {{ t = D; playing = false; pp.textContent = 'Play'; stopS(); }} }} show(); requestAnimationFrame(loop); }};
pp.onclick = () => {{ playing = !playing; pp.textContent = playing ? 'Pause' : 'Play'; if (playing) {{ last = performance.now(); startS(); requestAnimationFrame(loop); }} else stopS(); }};
sc.oninput = () => {{ t = sc.value / 1000 * D; show(); if (playing) startS(); }}; snd.onchange = () => (snd.checked ? startS() : stopS());
show(); window.READY = true;
</script></body></html>"""
pathlib.Path(out).parent.mkdir(parents=True, exist_ok=True); pathlib.Path(out).write_text(html); print(out)
