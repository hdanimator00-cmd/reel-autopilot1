"""Contact sheet of two frames per shot (plus t=0) for a toy reel already voiced: python tools/toy_batch/sheet5.py <id>"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
rid = sys.argv[1]; out = os.path.join(ROOT, 'out', rid)
T = json.loads(open(os.path.join(out, 'timing.js'), encoding='utf-8').read().split('=', 1)[1].strip().rstrip(';'))
cuts = sorted(T['shots'].values()) + [T['duration']]
times = [str(round(a + (b - a) * f, 2)) for a, b in zip(cuts, cuts[1:]) for f in (0.12, 0.8)]
subprocess.run([sys.executable, os.path.join(ROOT, 'dioramareels', 'kit', 'scripts', 'render.py'), 'sheet', os.path.join(ROOT, 'toyreels', 'reels', rid, 'reel.js'), os.path.join(out, 'sheet.png'), *times, '--timing', os.path.join(out, 'timing.js')], check=True)
