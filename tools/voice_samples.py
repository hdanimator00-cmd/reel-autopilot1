#!/usr/bin/env python3
"""Voice samples for the owner to choose from (owner rule: never change or add a voice without sending samples).
Reads samples/<name>.json: {"text": ..., "language": "hi", "keep": [voice ids always included], "male": 4, "female": 3,
"words": [words that rank voices by name/description]}. Lists Cartesia voices for that language, voices the text in each,
and writes out/samples/<name>/NN-<voice name>.mp3 + list.json. python3 tools/voice_samples.py samples/<name>.json"""
import json, os, re, subprocess, sys
import requests
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cartesia_tts as ct

spec_path = sys.argv[1]; name = os.path.splitext(os.path.basename(spec_path))[0]
S = json.load(open(spec_path, encoding='utf-8'))
out = os.path.join('out', 'samples', name); os.makedirs(out, exist_ok=True)
hdr = {'X-API-Key': ct.api_key(), 'Cartesia-Version': ct.VERSION}
lib, after = {}, None
for _ in range(20):
    q = {'limit': 100, **({'starting_after': after} if after else {})}
    r = requests.get('https://api.cartesia.ai/voices', headers=hdr, params=q, timeout=60); r.raise_for_status()
    js = r.json(); data = js.get('data', js) if isinstance(js, dict) else js
    for v in data: lib[v['id']] = v
    if not (isinstance(js, dict) and js.get('has_more')) or not data: break
    after = data[-1]['id']
lang = S.get('language', 'hi')
pool = [v for v in lib.values() if (v.get('language') or '') == lang]
print(f'{len(lib)} voices, {len(pool)} in {lang}')
words = [w.lower() for w in S.get('words', [])]
score = lambda v: -sum(((v.get('name') or '') + ' ' + (v.get('description') or '')).lower().count(w) for w in words)
pick = [lib[i] for i in S.get('keep', []) if i in lib]
for g, n in (('masculine', S.get('male', 4)), ('feminine', S.get('female', 3))):
    pick += sorted((v for v in pool if (v.get('gender') or '') == g and v not in pick), key=score)[:n]
rows = []
for i, v in enumerate(pick, 1):
    body = {'model_id': ct.MODEL, 'transcript': S['text'], 'voice': {'mode': 'id', 'id': v['id']}, 'language': lang,
            'output_format': {'container': 'wav', 'encoding': 'pcm_s16le', 'sample_rate': 44100}}
    r = requests.post(ct.URL, headers=dict(hdr, **{'Content-Type': 'application/json'}), json=body, timeout=180)
    if r.status_code != 200: print('skip', v.get('name'), r.status_code, r.text[:120]); continue
    slug = re.sub(r'[^a-z0-9]+', '-', (v.get('name') or 'voice').lower()).strip('-')[:30]
    wav, mp3 = os.path.join(out, 'tmp.wav'), os.path.join(out, f'{i:02d}-{slug}.mp3')
    open(wav, 'wb').write(r.content)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-b:a', '128k', mp3], check=True); os.remove(wav)
    rows.append({'n': i, 'file': os.path.basename(mp3), 'id': v['id'], 'name': v.get('name'), 'gender': v.get('gender'), 'description': (v.get('description') or '')[:160]})
    print(i, v.get('name'), '|', v.get('gender'), '|', (v.get('description') or '')[:90])
json.dump(rows, open(os.path.join(out, 'list.json'), 'w'), indent=1, ensure_ascii=False)
