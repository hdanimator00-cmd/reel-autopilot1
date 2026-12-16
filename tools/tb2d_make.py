#!/usr/bin/env python3
"""Thought Bubble 2D reels ("Life is a game" POV series, tb2dreels/): voice line by line with Cartesia, then render the MP4.

  python tools/tb2d_make.py <id> --sheet [--look doodle|comic|both]     contact sheet of the frames (voices first; takes are cached)
  python tools/tb2d_make.py <id> [--look doodle|comic|both] [--workers 12]   voice + MP4

Writes out/<id>/<id>.mp4 (one look) or out/<id>/<id>-<look>.mp4 (both looks), and <id>.jpg (cover at meta cover_t).
Takes are kept in tb2dreels/reels/<id>/voice_lines/, so a re-render only pays for lines whose text changed. It never posts.
Needs CARTESIA_API_KEY (.env), ffmpeg, playwright (chromium), numpy, pillow.
"""
import argparse, asyncio, base64, hashlib, json, os, subprocess, sys, tempfile, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOME = os.path.join(ROOT, 'tb2dreels')
KIT = os.path.join(HOME, 'kit')
SK = os.path.join(ROOT, 'skills', 'whatifstyle')  # shared page builder, frame renderer, harness and 8-bit sound kit
sys.path.insert(0, os.path.join(ROOT, 'tools'))
SR, FPS = 44100, 30
LEAD, GAP, KIND_GAP, TAIL = 0.15, 0.1, 0.18, 0.3


def take(text, voice, model, path, emotion=None, speed=1.0, language=None):
    import cartesia_tts, diorama_make as dm
    with tempfile.TemporaryDirectory() as d:
        wav = os.path.join(d, 'take.wav')
        body_model = cartesia_tts.MODEL
        cartesia_tts.MODEL = model or body_model
        try:
            cartesia_tts.tts(text, wav, voice=voice, speed=speed, emotion=emotion, language=language)  # voice.json "language": "hi" for Hindi reels
        finally:
            cartesia_tts.MODEL = body_model
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-b:a', '160k', path], check=True)
    dm.level(path)


def pcm(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.int16)
    nz = np.nonzero(np.abs(a) > 300)[0]  # trim Cartesia's silence at both ends
    return a[max(0, nz[0] - 600): nz[-1] + 1500] if len(nz) else a


def envelope(a):
    hop = SR // FPS
    x = a.astype(np.float32) / 32768
    r = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x), hop)] or [0])
    p = np.percentile(r, 90) or 1
    return [round(float(v), 2) if v > 0.12 else 0 for v in np.clip(r / p, 0, 1)]


def voice(rid, dry=False):
    reel, out = os.path.join(HOME, 'reels', rid), os.path.join(ROOT, 'out', rid)
    takes = os.path.join(reel, 'voice_lines')
    os.makedirs(out, exist_ok=True); os.makedirs(takes, exist_ok=True)
    cfg = json.load(open(os.path.join(reel, 'voice.json'), encoding='utf-8'))
    lines = json.load(open(os.path.join(reel, 'script.json'), encoding='utf-8'))['lines']
    parts, t, timed, keep, last = [np.zeros(int(LEAD * SR), np.int16)], LEAD, [], set(), None
    for ln in lines:
        if last is not None:
            g = ln.get('gap', GAP if ln['kind'] == last else KIND_GAP)
            parts.append(np.zeros(int(g * SR), np.int16)); t += g
        o = {k: v for k, v in ln.items() if k != 'say'}
        if ln.get('say') and dry:  # free check: 2.8 words a second, fake mouth movement, silence
            n = int((len(ln['say'].split()) / 2.8 + 0.25) * SR)
            a = (np.sin(np.arange(n) / SR * 2 * np.pi * 220) * 8000 * (0.5 + 0.5 * np.sin(np.arange(n) / SR * 2 * np.pi * 4.5))).astype(np.int16)
            o['env'] = envelope(a); o['say'] = ln['say']; a = np.zeros(n, np.int16)
            hold = ln.get('hold_after', 0); parts.append(np.zeros(n + int(hold * SR), np.int16)); dur = n / SR + hold
        elif ln.get('say'):
            vid = cfg['cast'][ln['who']]
            spd = ln.get('speed', cfg.get('speeds', {}).get(ln['who'], cfg.get('speed', 1.0)))  # voice.json "speeds": {who: x} (Dadi slower, the child quicker)
            name = hashlib.sha1(f"{vid}|{cfg.get('model_id')}|{ln['say']}|{ln.get('emotion', '')}|{spd}|{cfg.get('language', '')}".encode()).hexdigest()[:16] + '.mp3'
            mp3 = os.path.join(takes, name); keep.add(name)
            if not os.path.exists(mp3):
                print('voicing:', ln['who'], ln['say'], flush=True)
                take(ln['say'], vid, cfg.get('model_id'), mp3, ln.get('emotion'), spd, cfg.get('language'))
            a = pcm(mp3)
            o['env'] = envelope(a); o['say'] = ln['say']
            dur = len(a) / SR
            hold = ln.get('hold_after', 0)
            parts.append(a)
            if hold:
                parts.append(np.zeros(int(hold * SR), np.int16))
            dur += hold
        else:
            dur = ln.get('hold', 1.0)
            parts.append(np.zeros(int(dur * SR), np.int16))
        o['t0'], o['t1'] = round(t, 3), round(t + dur, 3)
        t += dur; timed.append(o); last = ln['kind']
    for f in (set() if dry else set(os.listdir(takes)) - keep):
        os.remove(os.path.join(takes, f))
    total = round(t + TAIL, 2)
    with wave.open(os.path.join(out, 'voice.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.concatenate(parts).tobytes())
    open(os.path.join(out, 'timing.js'), 'w', encoding='utf-8').write('window.TIMING = ' + json.dumps({'lines': timed, 'duration': total}, ensure_ascii=False) + ';\n')
    print(f'{rid}: voice {total} s')
    return timed, total


def page(rid, look, embed_voice=False):
    out = os.path.join(ROOT, 'out', rid)
    lj = os.path.join(out, f'look_{look}.js')
    open(lj, 'w').write(f'window.LOOK = "{look}";\n')
    meta = json.load(open(os.path.join(HOME, 'reels', rid, 'meta.json'), encoding='utf-8'))
    extra = []
    if meta.get('fonts'):  # e.g. ["YatraOne.ttf"]: embedded as FontFace data, so Devanagari cards render the same on every PC
        fj = os.path.join(out, 'fonts.js')
        fams = {'YatraOne.ttf': 'Yatra One', 'NotoSansDevanagari.ttf': 'Noto Sans Devanagari'}
        js = ''.join(f"try {{ const f = new FontFace({json.dumps(fams.get(f, f.split('.')[0]))}, 'url(data:font/ttf;base64,{base64.b64encode(open(os.path.join(ROOT, 'fonts', f), 'rb').read()).decode()})'); document.fonts.add(f); f.load(); }} catch (e) {{}}\n" for f in meta['fonts'])
        open(fj, 'w', encoding='utf-8').write(js)
        extra.append(fj)
    extra += [os.path.join(KIT, f) for f in meta.get('kit_libs', [])]  # another show on the same kit, e.g. dadi.js
    libs = [os.path.join(SK, 'references', 'harness.js'), os.path.join(SK, 'references', 'sound.js'), lj, os.path.join(out, 'timing.js'),
            os.path.join(KIT, 'tb2d.js')] + extra + [os.path.join(HOME, 'reels', rid, 'reel.js')]
    html = os.path.join(out, f'{"play" if embed_voice else "render"}_{look}.html')
    title = json.load(open(os.path.join(HOME, 'reels', rid, 'meta.json'), encoding='utf-8')).get('title', rid)
    cmd = [sys.executable, os.path.join(SK, 'scripts', 'build_page.py'), os.path.join(SK, 'assets', 'player_body.html'), html, *libs, '--title', title]
    if embed_voice:
        cmd += ['--voice', os.path.join(out, 'voice.wav')]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL)
    return html


async def grab(html, times, scale=1.0):
    from playwright.async_api import async_playwright
    doc = '<!doctype html><html><head><meta charset="utf-8"></head><body>' + open(html, encoding='utf-8').read() + '</body></html>'
    shots = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 720, 'height': 1280})
        pg.on('pageerror', lambda e: print('page error:', e))
        await pg.set_content(doc); await pg.wait_for_timeout(1200)
        for t in times:
            url = await pg.evaluate(f'(()=>{{seek({t});return document.getElementById("c").toDataURL("image/png")}})()')
            shots.append(base64.b64decode(url.split(',')[1]))
        await b.close()
    return shots


def sheet(rid, look, timed):
    from PIL import Image, ImageDraw
    import io
    times = []
    for l in timed:
        a, b = l['t0'], l['t1']
        times += [round(a + (b - a) * 0.75, 2)] if l['kind'] != 'choose' else [round(a + (b - a) * 0.5, 2), round(a + (b - a) * 0.8, 2)]
    times = [0.0] + times
    imgs = [Image.open(io.BytesIO(s)).convert('RGB') for s in asyncio.run(grab(page(rid, look), times))]
    cols, tw = 6, 240
    th = int(tw * 1280 / 720)
    rows = (len(imgs) + cols - 1) // cols
    S = Image.new('RGB', (cols * tw, rows * (th + 22)), 'white')
    d = ImageDraw.Draw(S)
    for i, (im, t) in enumerate(zip(imgs, times)):
        x, y = (i % cols) * tw, (i // cols) * (th + 22)
        S.paste(im.resize((tw, th)), (x, y + 22)); d.text((x + 4, y + 4), f'{t:.2f}s', fill='black')
    p = os.path.join(ROOT, 'out', rid, f'sheet_{look}.jpg')
    S.save(p, quality=88)
    print('sheet:', p)


def render(rid, look, workers, name):
    out = os.path.join(ROOT, 'out', rid)
    mp4 = os.path.join(out, name)
    subprocess.run([sys.executable, os.path.join(SK, 'scripts', 'render_reel.py'), page(rid, look), mp4, '--voice', os.path.join(out, 'voice.wav'), '--workers', str(workers)], check=True)
    return mp4


def cover(rid, look, mp4, name):
    meta = json.load(open(os.path.join(HOME, 'reels', rid, 'meta.json'), encoding='utf-8'))
    jpg = os.path.join(ROOT, 'out', rid, name)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', str(meta.get('cover_t', 1.0)), '-i', mp4, '-frames:v', '1', '-q:v', '3', jpg], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('id'); ap.add_argument('--look', default=None); ap.add_argument('--sheet', action='store_true'); ap.add_argument('--workers', type=int, default=12)
    ap.add_argument('--dry', action='store_true', help='no voice: estimated timing, silent (frame checks only)')
    a = ap.parse_args()
    meta = json.load(open(os.path.join(HOME, 'reels', a.id, 'meta.json'), encoding='utf-8'))
    looks = ['doodle', 'comic'] if a.look == 'both' else [a.look or meta.get('look', 'doodle')]
    timed, _ = voice(a.id, a.dry)
    for look in looks:
        if a.sheet:
            sheet(a.id, look, timed)
            continue
        suffix = f'-{look}' if len(looks) > 1 else ''
        mp4 = render(a.id, look, a.workers, f'{a.id}{suffix}.mp4')
        cover(a.id, look, mp4, f'{a.id}{suffix}.jpg')
        page(a.id, look, embed_voice=True)
        print('done:', mp4)


if __name__ == '__main__':
    main()
