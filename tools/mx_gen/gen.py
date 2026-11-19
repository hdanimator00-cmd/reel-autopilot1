#!/usr/bin/env python3
"""Musclyth reel generator (new kit mbright.js, MX.reel template). python3 tools/mx_gen/gen.py tools/mx_gen/week1.py
Each reel dict: id, series, part, title, caption, tags, comment, sources, lines [(shot, say, cap?)], spec (JS object literal)."""
import json, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dioramareels', 'reels')
NARR = 'e85a2d3b-727a-48c5-95dd-ed89ef5e9f3c'  # the toy reels' Cartesia voice; owner: narrator only, no organ voices
SERIES = {'steroids': 'Steroids: The Truth', 'drugs': 'Your Body on Drugs', 'whatif': 'What Happens If…', 'supps': 'Supplements: Scam or Not'}
def build(r):
    d = os.path.join(ROOT, r['id']); os.makedirs(d, exist_ok=True)
    lines = [{'shot': s, 'cap': (c if len(x) > 2 and (c := x[2]) else say), 'say': say} for x in r['lines'] for s, say in [x[:2]]]
    json.dump({'lines': lines}, open(f'{d}/script.json', 'w'), indent=1, ensure_ascii=False)
    json.dump({'provider': 'cartesia', 'model_id': 'sonic-3.6-2026-08-27', 'voice_id': NARR}, open(f'{d}/voice.json', 'w'), indent=1)
    cap = r['caption'].strip() + '\nGeneral information, not medical advice.\n\n' + SERIES[r['series']]
    json.dump({'title': r['title'], 'caption': cap, 'hashtags': r['tags'], 'first_comment': r['comment'], 'cover_t': 1.0, 'potential': r.get('potential', 8),
               'series': r['series'], 'part': r['part'], 'format': 'musclyth3d', 'kind': 'science', 'sources': r['sources']}, open(f'{d}/meta.json', 'w'), indent=1, ensure_ascii=False)
    open(f'{d}/reel.js', 'w').write(f"// {r['id']} Musclyth ({SERIES[r['series']]} #{r['part']}), kit mbright.js MX.reel template. Narrator only.\nMX.reel({r['spec']});\n")
    print(r['id'], sum(len(x[1].split()) for x in r['lines']), 'words')
for f in sys.argv[1:]:
    exec(open(f).read())
    for r in REELS: build(r)
