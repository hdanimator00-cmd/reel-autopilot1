#!/usr/bin/env python3
"""Render a scary reel: frames from engine/reel.html (window.render(t)), the voice lines placed on their timing, the sfx bed,
mixed and muxed into out/<n>/<n>.mp4 (1080x1920, 30 fps). python3 engine/make.py 001"""
import glob, json, os, subprocess, sys
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; O = f'{R}/out/{n}'; tl = json.load(open(f'{O}/timing.json'))
FPS = 30; frames = int(tl['duration'] * FPS); WIDE = bool(os.environ.get('WIDE')); fr = f'{O}/frames' + ('16' if WIDE else '');  # WIDE=1: real 16:9 (1920x1080), owner 19 Nov 2026
os.makedirs(fr, exist_ok=True)
# RANGE=a:b renders only those frames (to split a long film over several processes); NOMUX=1 stops after the frames
lo, hi = (int(x) for x in os.environ['RANGE'].split(':')) if os.environ.get('RANGE') else (0, frames)
with sync_playwright() as p:
    b = p.chromium.launch(**({'executable_path': '/opt/pw-browsers/chromium'} if os.path.exists('/opt/pw-browsers/chromium') else {})); pg = b.new_page(viewport={'width': 1920, 'height': 1080} if WIDE else {'width': 1080, 'height': 1920}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    sid = os.path.basename(glob.glob(f'{R}/stories/{n}*')[0]); pg.goto(__import__('pathlib').Path(f'{R}/engine/reel.html').as_uri() + f'?s={sid}' + ('&wide=1' if WIDE else '')); pg.wait_for_function('!!window.LOADED'); pg.evaluate('(tl)=>window.setTiming(tl)', tl)
    for i in range(lo, min(hi, frames)):
        if os.path.exists(f'{fr}/{i:05d}.jpg') and os.environ.get('RESUME', '1') == '1': continue  # already rendered (shards, or a resumed run)
        pg.evaluate(f'window.render({i / FPS}, {i})'); pg.locator('canvas').screenshot(path=f'{fr}/{i:05d}.jpg', type='jpeg', quality=92)
    if errs: sys.exit('page errors: ' + '; '.join(errs[:3]))
if os.environ.get('NOMUX'): sys.exit(0)
# voice: each line at its start time
if tl.get('chapters'):  # one take per chapter: lay each chapter's continuous recording at its start (no seams inside a chapter)
    chs = tl['chapters']; ins = sum([['-i', f'{O}/' + ch['wav']] for ch in chs], []); dl = ''.join(f'[{i}]adelay={int(ch["at"] * 1000)}|{int(ch["at"] * 1000)}[v{i}];' for i, ch in enumerate(chs))
    mix = ''.join(f'[v{i}]' for i in range(len(chs))) + f'amix=inputs={len(chs)}:normalize=0[voice]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', dl + mix, '-map', '[voice]', '-t', str(tl['duration']), f'{O}/voice.wav'], check=True); ins = None
ins = ins if tl.get('chapters') else sum([['-i', f'{O}/l{i}.wav'] for i in range(len(tl['lines']))], []); dl = ''.join(f'[{i}]adelay={int(l["t0"] * 1000)}|{int(l["t0"] * 1000)}[v{i}];' for i, l in enumerate(tl['lines']))
mix = ''.join(f'[v{i}]' for i in range(len(tl['lines']))) + f'amix=inputs={len(tl["lines"])}:normalize=0[voice]'
if not tl.get('chapters'): subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', dl + mix, '-map', '[voice]', '-t', str(tl['duration']), f'{O}/voice.wav'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{O}/voice.wav', '-i', f'{O}/sfx.wav', '-i', f'{O}/bed.wav', '-filter_complex',
  '[0]apad,asplit=3[v][sc][sc2];[2]volume=0[b0];[b0][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=500[b];'
  '[1]volume=0.3[f0];[f0][sc2]sidechaincompress=threshold=0.015:ratio=10:attack=15:release=350[f];[v][f][b]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-15:TP=-1.5[m]',
  '-map', '[m]', '-t', str(tl['duration']), '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', f'{O}/mix.m4a'], check=True)
if '--wide' in sys.argv:  # 16:9 long-form: the 9:16 film centred, a blurred darker copy of the same frame filling the sides
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{fr}/%05d.jpg', '-i', f'{O}/mix.m4a', '-filter_complex', '[0]split[a][b];[a]scale=1920:-2,crop=1920:1080,boxblur=40:2,eq=brightness=-0.22:saturation=1.1[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0[v]', '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-c:a', 'copy', '-shortest', f'{O}/{n}-wide.mp4'], check=True); print('wrote', f'{O}/{n}-wide.mp4'); sys.exit(0)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{fr}/%05d.jpg', '-i', f'{O}/mix.m4a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'medium', '-c:a', 'copy', '-shortest', f'{O}/{n}' + ('-16x9' if WIDE else '') + '.mp4'], check=True)
print('wrote', f'{O}/{n}.mp4')
