#!/usr/bin/env python3
"""Render a cinema film chapter (or some of its scenes) to MP4: 1920x1080, 24 fps, 2.39:1 letterbox, narration + ambience.
Drawing runs on the GPU (Chromium canvas on the NVIDIA card), in parallel browser workers; video is encoded with NVENC.

  python cinema/engine/render.py doom 1                 the whole chapter -> out/<film>-film/ch01.mp4
  python cinema/engine/render.py doom 1 --scenes 1.1    only those scenes (1.1 or 1.1-1.3) -> out/<film>-film/ch01_1.1.mp4
  python cinema/engine/render.py doom 1 --sheet         a contact sheet (3 stills per scene) -> out/<film>-film/ch01_sheet.jpg
  python cinema/engine/render.py doom all               every chapter, then the whole film -> out/<film>-film/<film>.mp4

cinema/<film>/film.json says where the narration is: {"audio": "<folder with chapter_01.wav + chapter_01_timings.json>"}.
Rendering runs locally; it uses no AI credits.
"""
import argparse, base64, json, multiprocessing as mp, os, pathlib, shutil, subprocess, sys, time

ROOT = pathlib.Path(__file__).resolve().parents[2]
ENGINE = ROOT / 'cinema' / 'engine'
FPS = 24
GPU = ['--use-angle=d3d11', '--enable-gpu-rasterization', '--ignore-gpu-blocklist', '--enable-accelerated-2d-canvas', '--disable-gpu-driver-bug-workarounds']
WORKERS = int(os.environ.get('WORKERS', '10'))


def worker(job):
    """Render frames job['idx'] (times job['times']) of one chapter into job['dir'] as JPEGs, on the GPU."""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=GPU); pg = b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        assets = ROOT / 'dioramareels' / 'kit' / 'assets'
        def serve(route):  # the CC0 model library, at the address lib3d.js asks for
            f = assets / route.request.url.split('kit.assets/', 1)[1].split('?')[0]
            route.fulfill(status=200 if f.is_file() else 404, body=f.read_bytes() if f.is_file() else b'missing', headers={'Access-Control-Allow-Origin': '*', 'Content-Type': 'model/gltf-binary'})
        pg.route('https://kit.assets/**', serve)
        pg.goto((ENGINE / 'film.html').as_uri() + f"?film={job['film']}&ch={job['ch']}" + (f"&shot={job['shot']}" if job.get('shot') else ''))
        pg.wait_for_function('!!window.LOADED', timeout=120000)
        le = pg.evaluate('window.LOAD_ERROR || null')
        if le:
            b.close(); return 'load error: ' + le
        pg.evaluate('(tl) => FILM.setTiming(tl)', job['tl'])
        for i, t in zip(job['idx'], job['times']):
            path = pathlib.Path(job['dir']) / f'{i:05d}.jpg'
            if job['reuse'] and path.exists():
                continue
            url = pg.evaluate(f"(() => {{ window.render({t}, {i}); return document.getElementById('c').toDataURL('image/jpeg', 0.94); }})()")
            path.write_bytes(base64.b64decode(url.split(',', 1)[1]))
            if errs:
                b.close(); return f'page error at {t:.2f}s: {errs[0]}'
        b.close()
    return None


def render_chapter(film, n, scenes=None, sheet=False, reuse=False, shot=None):
    conf = json.load(open(ROOT / 'cinema' / film / 'film.json', encoding='utf-8'))
    audio = ROOT / conf['audio']; ch = f'chapter_{n:02d}'
    tl = json.load(open(audio / f'{ch}_timings.json', encoding='utf-8'))
    ids = [s['id'] for s in tl['scenes']]
    if scenes:
        lo, _, hi = scenes.partition('-'); hi = hi or lo
        pick = ids[ids.index(lo):ids.index(hi) + 1]
    else:
        pick = ids
    sc = [s for s in tl['scenes'] if s['id'] in pick]
    nxt = {s['id']: (tl['scenes'][i + 1]['start'] if i + 1 < len(tl['scenes']) else tl['duration']) for i, s in enumerate(tl['scenes'])}
    t0, t1 = sc[0]['start'], nxt[sc[-1]['id']]
    out = ROOT / 'out' / f'{film}-film'; out.mkdir(parents=True, exist_ok=True)
    tag = f'ch{n:02d}' + (f'_{scenes}' if scenes else '') + (f'_{shot}' if shot else '') + ('_sheet' if sheet else '')
    fr = out / f'{tag}_frames'
    if fr.exists() and not reuse:
        shutil.rmtree(fr)
    fr.mkdir(exist_ok=True)
    if sheet:
        times = [s['start'] + (nxt[s['id']] - s['start']) * k for s in sc for k in (0.08, 0.5, 0.94)]
    else:
        times = [t0 + i / FPS for i in range(int(round((t1 - t0) * FPS)))]
    k = min(WORKERS, max(1, len(times) // 24))
    jobs = [{'film': film, 'ch': n, 'tl': tl, 'dir': str(fr), 'reuse': reuse, 'shot': shot, 'idx': list(range(len(times)))[w::k], 'times': times[w::k]} for w in range(k)]
    st = time.time()
    with mp.Pool(k) as pool:
        for err in pool.imap_unordered(worker, jobs):
            if err:
                sys.exit(err)
    print(f'  chapter {n}: {len(times)} frames in {time.time() - st:.0f}s with {k} GPU workers', flush=True)
    if sheet:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '1', '-i', str(fr / '%05d.jpg'), '-vf', f'scale=640:-1,tile=3x{len(sc)}', '-frames:v', '1', str(out / f'{tag}.jpg')], check=True)
        return out / f'{tag}.jpg'
    # sound: the narration for this stretch, a low wind + drone bed ducked under it, loudness for YouTube
    dur = len(times) / FPS
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t0:.3f}', '-t', f'{dur:.3f}', '-i', str(audio / f'{ch}.wav'),
                    '-f', 'lavfi', '-t', f'{dur:.3f}', '-i', 'anoisesrc=color=brown:amplitude=0.5:sample_rate=48000',
                    '-f', 'lavfi', '-t', f'{dur:.3f}', '-i', 'sine=frequency=55:sample_rate=48000',
                    '-f', 'lavfi', '-t', f'{dur:.3f}', '-i', 'sine=frequency=82.4:sample_rate=48000',
                    '-filter_complex', '[0]aresample=48000,pan=stereo|c0=c0|c1=c0,apad,asplit=2[v][vs];[1]lowpass=f=380,volume=0.10,pan=stereo|c0=c0|c1=c0,tremolo=f=0.1:d=0.5[w];'
                    '[2][3]amix=inputs=2,volume=0.05,pan=stereo|c0=c0|c1=c0[d];[w][d]amix=inputs=2:normalize=0[bed];[bed][vs]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=600[bd];'
                    f'[bd]afade=t=in:d=1.5,afade=t=out:st={max(0, dur - 1.5):.2f}:d=1.5[b2];[v][b2]amix=inputs=2:normalize=0:duration=shortest,loudnorm=I=-16:TP=-1.5[m]',
                    '-map', '[m]', '-t', f'{dur:.3f}', '-c:a', 'aac', '-b:a', '192k', str(out / f'{tag}.m4a')], check=True)
    mp4 = out / f'{tag}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', str(fr / '%05d.jpg'), '-i', str(out / f'{tag}.m4a'),
                    '-c:v', 'h264_nvenc', '-preset', 'p7', '-tune', 'hq', '-rc', 'vbr', '-cq', '18', '-b:v', '0', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
                    '-c:a', 'copy', '-shortest', '-movflags', '+faststart', str(mp4)], check=True)
    return mp4


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('film'); ap.add_argument('chapter', help='a chapter number, or "all"')
    ap.add_argument('--scenes', help='a scene id (1.1) or a range (1.1-1.3)')
    ap.add_argument('--sheet', action='store_true', help='only stills: 3 per scene, tiled')
    ap.add_argument('--reuse', action='store_true', help='keep frames already rendered')
    ap.add_argument('--shot', help='draw this named shot for every frame (tests, e.g. cast)')
    a = ap.parse_args()
    if a.chapter != 'all':
        print(render_chapter(a.film, int(a.chapter), a.scenes, a.sheet, a.reuse, a.shot)); return
    conf = json.load(open(ROOT / 'cinema' / a.film / 'film.json', encoding='utf-8'))
    chs = sorted(int(p.stem.split('_')[1]) for p in (ROOT / conf['audio']).glob('chapter_*_timings.json'))
    parts = [render_chapter(a.film, n, None, a.sheet, a.reuse) for n in chs]
    if a.sheet:
        print('\n'.join(map(str, parts))); return
    lst = parts[0].parent / f'{a.film}_list.txt'; lst.write_text(''.join(f"file '{p.as_posix()}'\n" for p in parts))
    film = parts[0].parent / f'{a.film}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-c', 'copy', '-movflags', '+faststart', str(film)], check=True)
    print(film)


if __name__ == '__main__':
    main()
