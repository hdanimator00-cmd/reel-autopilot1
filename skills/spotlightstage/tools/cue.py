#!/usr/bin/env python3
"""After animshorts/tools/film.py has joined the voice takes: films/<name>/build/timing.json -> build/cue.json
(line starts + duration for the style, globalThis.FILM_CUE) and a caption timing shifted by the lead-in.
  python3 tools/cue.py films/<name> [lead=0.4] [hold=1.8]"""
import json, sys, pathlib
d = pathlib.Path(sys.argv[1]) / 'build'; lead = float(sys.argv[2]) if len(sys.argv) > 2 else 0.4; hold = float(sys.argv[3]) if len(sys.argv) > 3 else 1.8
tm = json.loads((d / 'timing.json').read_text()); segs = tm['segments']
dur = round(lead + segs[-1]['end'] + hold, 2)
(d / 'cue.json').write_text(json.dumps({'lines': [round(lead + s['start'], 3) for s in segs], 'duration': dur, 'lead': lead}))
for s in segs:
    s['start'] = round(s['start'] + lead, 3); s['end'] = round(s['end'] + lead, 3); s['words'] = [[w, round(a + lead, 3), round(b + lead, 3)] for w, a, b in s['words']]
tm['total_duration'] = dur; tm['lead_in'] = lead
(d / 'timing_cap.json').write_text(json.dumps(tm))
print((d / 'cue.json').read_text())
print('chunks=' + json.dumps([{'k': f'{i:03d}', 'a': i, 'b': min(i + 1, dur)} for i in range(int(-(-dur // 1)))]), file=open(sys.argv[4], 'a') if len(sys.argv) > 4 else sys.stdout)
