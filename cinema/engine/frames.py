#!/usr/bin/env python3
"""Render chosen moments of a chapter into one contact grid, for checking animation beats.

  python cinema/engine/frames.py doom 1 0.5 2 3.8 ...   -> out/<film>-film/frames_ch01.jpg
"""
import json, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
GPU = ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--enable-accelerated-2d-canvas']
film, ch, times = sys.argv[1], int(sys.argv[2]), [float(x) for x in sys.argv[3:]]
conf = json.load(open(ROOT / 'cinema' / film / 'film.json', encoding='utf-8'))
tl = json.load(open(ROOT / conf['audio'] / f'chapter_{ch:02d}_timings.json', encoding='utf-8'))
out = ROOT / 'out' / f'{film}-film'; tmp = out / 'frames_tmp'; tmp.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=GPU); pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'cinema' / 'engine' / 'film.html').as_uri() + f'?film={film}&ch={ch}'); pg.wait_for_function('!!window.LOADED', timeout=120000)
    pg.evaluate('(tl) => FILM.setTiming(tl)', tl)
    for i, t in enumerate(times):
        pg.evaluate(f'window.render({t}, {int(t * 24)})'); pg.locator('canvas').screenshot(path=str(tmp / f'{i:03d}.png'))
    if errs: print('page error:', errs[0])
    b.close()
n = len(times); cols = 4 if n > 6 else 3; rows = -(-n // cols)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '1', '-i', str(tmp / '%03d.png'), '-vf', f'scale=640:360,tile={cols}x{rows}', '-frames:v', '1', '-q:v', '3', str(out / f'frames_ch{ch:02d}.jpg')], check=True)
for f in tmp.glob('*.png'): f.unlink()
print(out / f'frames_ch{ch:02d}.jpg')
