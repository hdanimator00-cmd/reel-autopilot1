#!/usr/bin/env python3
"""Render named still shots (thumbnails) full-frame on the GPU: no letterbox, no subtitles.

  python cinema/engine/stills.py doom thumbs thumb1 thumb2 ...   -> out/<film>-film/thumbnails/<shot>.jpg (1280x720) + _1920.png
"""
import json, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
GPU = ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--enable-accelerated-2d-canvas']
film, ch, shots = sys.argv[1], sys.argv[2], sys.argv[3:]
conf = json.load(open(ROOT / 'cinema' / film / 'film.json', encoding='utf-8'))
tl = json.load(open(ROOT / conf['audio'] / 'chapter_01_timings.json', encoding='utf-8'))
out = ROOT / 'out' / f'{film}-film' / 'thumbnails'; out.mkdir(parents=True, exist_ok=True)
assets = ROOT / 'dioramareels' / 'kit' / 'assets'
with sync_playwright() as p:
    b = p.chromium.launch(args=GPU)
    for name in shots:
        pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.route('https://kit.assets/**', lambda r: r.fulfill(status=200, body=(assets / r.request.url.split('kit.assets/')[1].split('?')[0]).read_bytes(), headers={'Access-Control-Allow-Origin': '*'}))
        pg.goto((ROOT / 'cinema' / 'engine' / 'film.html').as_uri() + f'?film={film}&ch={ch}&shot={name}&still=1'); pg.wait_for_function('!!window.LOADED', timeout=120000)
        pg.evaluate('(tl) => FILM.setTiming(tl)', tl); pg.evaluate('window.render(5, 3)')
        big = out / f'{name}_1920.png'; pg.locator('canvas').screenshot(path=str(big))
        if errs: print(name, 'page error:', errs[0])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(big), '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', str(out / f'{name}.jpg')], check=True); print(out / f'{name}.jpg'); pg.close()
    b.close()
