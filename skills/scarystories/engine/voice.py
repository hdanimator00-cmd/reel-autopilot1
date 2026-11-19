#!/usr/bin/env python3
"""Voice a scary story with Cartesia: one wav per line (out/<n>/l<i>.wav) and out/<n>/timing.json (t0/t1 per line; each line's
"gap" is the silence after it, default 0.35 s; 2.8 s tail for the last sound). python3 engine/voice.py 001
The key comes from $CARTESIA_API_KEY or the repo's .env; it is never printed."""
import glob, json, os, subprocess, sys, urllib.request, wave
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; sd = glob.glob(f'{R}/stories/{n}*')[0]; O = f'{R}/out/{n}'; os.makedirs(O, exist_ok=True)
key = os.environ.get('CARTESIA_API_KEY')
for envf in ([] if key else ['/home/user/reel-autopilot/.env', f'{R}/../../.env']):
    if os.path.exists(envf):
        for ln in open(envf):
            if ln.startswith('CARTESIA_API_KEY='): key = ln.split('=', 1)[1].strip().strip('"\'')
if not key: sys.exit('no CARTESIA_API_KEY')
sc = json.load(open(f'{sd}/script.json')); vc = json.load(open(f'{sd}/voice.json')); t = 0.35; out = []
def tts(text, path):  # one Cartesia call -> a clean mono 44.1k wav (the channel's voice treatment applied)
    body = json.dumps({'model_id': vc['model_id'], 'transcript': text, 'voice': {'mode': 'id', 'id': vc['voice_id']}, 'language': 'en',
                       'output_format': {'container': 'wav', 'encoding': 'pcm_s16le', 'sample_rate': 44100}}).encode()
    rq = urllib.request.Request('https://api.cartesia.ai/tts/bytes', body, {'Authorization': f'Bearer {key}', 'Cartesia-Version': '2025-04-16', 'Content-Type': 'application/json'})
    raw = urllib.request.urlopen(rq, timeout=300).read(); k = raw.find(b'data') + 8
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(raw[k:])
    if vc.get('fx'): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-af', vc['fx'], '-ar', '44100', '-ac', '1', path + '.fx.wav'], check=True); os.replace(path + '.fx.wav', path)
def tts_words(text, path):  # one Cartesia SSE call -> wav + per-word [word, start, end] times (exact, from the TTS itself)
    import base64
    body = json.dumps({'model_id': vc['model_id'], 'transcript': text, 'voice': {'mode': 'id', 'id': vc['voice_id']}, 'language': 'en',
                       'output_format': {'container': 'raw', 'encoding': 'pcm_s16le', 'sample_rate': 44100}, 'add_timestamps': True}).encode()
    rq = urllib.request.Request('https://api.cartesia.ai/tts/sse', body, {'Authorization': f'Bearer {key}', 'Cartesia-Version': '2025-04-16', 'Content-Type': 'application/json'})
    pcm, words = b'', []
    import time, urllib.error as uerr
    for attempt in range(6):  # Cartesia sometimes answers 401/429/5xx at random; the same request works a moment later
        try: raw = urllib.request.urlopen(urllib.request.Request(rq.full_url, body, dict(rq.header_items())), timeout=600).read().decode(); break
        except uerr.HTTPError as e:
            if attempt == 5 or e.code not in (401, 408, 429, 500, 502, 503, 504): raise
            print(f'Cartesia {e.code}, retrying', flush=True); time.sleep(8 * (attempt + 1))
    for ln in raw.split('\n'):
        if not ln.startswith('data:'): continue
        ev = json.loads(ln[5:])
        if ev.get('type') == 'chunk' and ev.get('data'): pcm += base64.b64decode(ev['data'])
        if ev.get('type') == 'timestamps': wt = ev['word_timestamps']; words += list(zip(wt['words'], wt['start'], wt['end']))
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(pcm)
    k = 1.0
    if vc.get('fx'):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-af', vc['fx'], '-ar', '44100', '-ac', '1', path + '.fx.wav'], check=True); os.replace(path + '.fx.wav', path)
        import re; m = re.search(r'asetrate=44100\*([\d.]+)', vc['fx']); k = 1 / float(m.group(1)) if m else 1.0  # pitch-down also slows the audio a touch
    return [(w_, s_ * k, e_ * k) for w_, s_, e_ in words]
if sc.get('onetake'):  # owner 19 Nov 2026: each chapter in ONE take (natural flow); every line's start/end comes from the TTS word timestamps
    chapters = []; chaps = []
    for i, l in enumerate(sc['lines']):
        grp = 'all' if sc['onetake'] == 'all' else l.get('chapter')  # owner 19 Nov 2026: the whole story in ONE take — the narrator never restarts
        if not chapters or chapters[-1][0] != grp: chapters.append((grp, []))
        chapters[-1][1].append(i)
    for ci, (ch, idx) in enumerate(chapters):
        cp = f'{O}/ch{ci}.wav'; words = tts_words(' '.join(sc['lines'][i]['say'] for i in idx), cp)  # owner 19 Nov 2026: no inserted pauses at all; the narrator reads straight through, word timestamps find the lines
        json.dump(words, open(f'{O}/ch{ci}.words.json', 'w'))
        with wave.open(cp) as w: pcm = w.readframes(w.getnframes())
        d = len(pcm) / 2 / 44100; wi = 0; segs = []
        for i in idx:
            n = len(sc['lines'][i]['say'].split()); ws = words[wi:wi + n]; wi += n
            if not ws: sys.exit(f'chapter {ch}: ran out of word timestamps at line {i}')
            segs.append((i, ws))
        lead = segs[0][1][0][1]
        for j, (i, ws) in enumerate(segs):
            a0 = max(0, ws[0][1] - 0.04); a1 = min(d, ws[-1][2] + 0.18)
            if j + 1 < len(segs): a1 = min(a1, segs[j + 1][1][0][1] - 0.05)
            with wave.open(f'{O}/l{i}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(pcm[int(a0 * 44100) * 2:int(a1 * 44100) * 2])
            out.append({'shot': sc['lines'][i]['shot'], 'say': sc['lines'][i]['say'], 't0': round(t + a0 - lead, 3), 't1': round(t + ws[-1][2] - lead, 3),
                        'words': [[w_, round(t + s_ - lead, 3), round(t + e_ - lead, 3)] for w_, s_, e_ in ws]})
        chaps.append({'wav': f'ch{ci}.wav', 'at': round(t - lead, 3)}); t += segs[-1][1][-1][2] - lead + 0.9
    tail = sc.get('tail', 2.8); json.dump({'lines': out, 'chapters': chaps, **({'hook': sc['hook']} if sc.get('hook') else {}), 'duration': round(out[-1]['t1'] + tail, 2)}, open(f'{O}/timing.json', 'w'), indent=1)
    print('voiced (one take per chapter)', len(out), 'lines,', round(out[-1]['t1'] + tail, 2), 's'); sys.exit(0)

for i, l in enumerate(sc['lines']):
    body = json.dumps({'model_id': vc['model_id'], 'transcript': l['say'], 'voice': {'mode': 'id', 'id': vc['voice_id']}, 'language': 'en',
                       'output_format': {'container': 'wav', 'encoding': 'pcm_s16le', 'sample_rate': 44100}}).encode()
    rq = urllib.request.Request('https://api.cartesia.ai/tts/bytes', body, {'Authorization': f'Bearer {key}', 'Cartesia-Version': '2025-04-16', 'Content-Type': 'application/json'})
    open(f'{O}/l{i}.wav', 'wb').write(urllib.request.urlopen(rq, timeout=120).read())
    raw = open(f'{O}/l{i}.wav', 'rb').read(); k = raw.find(b'data') + 8; pcm = raw[k:]  # streamed wav: header sizes are bogus, rewrite it
    with wave.open(f'{O}/l{i}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(pcm)
    if vc.get('fx'):  # the channel's voice treatment (pitch, bass, echo), applied before timing
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{O}/l{i}.wav', '-af', vc['fx'], '-ar', '44100', '-ac', '1', f'{O}/l{i}.fx.wav'], check=True); os.replace(f'{O}/l{i}.fx.wav', f'{O}/l{i}.wav')
        with wave.open(f'{O}/l{i}.wav') as w: pcm = w.readframes(w.getnframes())
    d = len(pcm) / 2 / 44100
    out.append({'shot': l['shot'], 'say': l['say'], 't0': round(t, 2), 't1': round(t + d, 2)}); t += d + l.get('gap', 0.35)
tail = sc.get('tail', 2.8); json.dump({'lines': out, **({'hook': sc['hook']} if sc.get('hook') else {}), 'duration': round(out[-1]['t1'] + tail, 2)}, open(f'{O}/timing.json', 'w'), indent=1)
print('voiced', len(out), 'lines,', round(out[-1]['t1'] + tail, 2), 's')
