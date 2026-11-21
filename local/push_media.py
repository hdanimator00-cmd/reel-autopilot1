"""Send rendered reels from this PC to GitLab, where the daily posting pipeline picks them up.

  python local/push_media.py            pull the latest posted logs, upload new media/<tag>/ folders, delete reels
                                        that are fully posted from GitLab, then commit + push media_index.json
  python local/push_media.py --check    only show what it would upload / delete

Needs GITLAB_TOKEN (a personal access token with the "api" scope) in .env. The token is never printed.
"""
import json, os, subprocess, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import run  # noqa: E402

MEDIA = os.path.join(ROOT, 'media')
INDEX = os.path.join(ROOT, 'media_index.json')
PROJECT = 'scienome/reel-autopilot'  # private: code and posted logs
API = 'https://gitlab.com/api/v4/projects/89173078'  # scienome/reel-media (public): only the queued videos, deleted once posted
PREFIXES = ('mythreel-', 'toyreel-', 'diorama-', 'stage-', 'povreel-', 'pulse-', 'couchnew-', 'scary-')


def J(p, default):
    try:
        return json.load(open(os.path.join(ROOT, p), encoding='utf-8'))
    except Exception:
        return default


def fully_posted():
    """Reel ids that are done on every platform their channel posts to."""
    done = set()
    both = lambda e: isinstance(e, dict) and 'instagram' in e and 'youtube' in e
    for p in ('toyreels/posted.json', 'mythreels/posted.json', 'mythreels/chalisa_posted.json', 'pulsereels/posted.json', 'skills/scarystories/posted.json'):
        done |= {k for k, e in J(p, {}).items() if both(e)}
    y, i = J('dioramareels/youtube_posted.json', {}), J('dioramareels/instagram_posted.json', {})
    done |= set(y) & set(i)
    done |= {k.replace('povreel-', '', 1) for k, e in J('ig_posted.json', {}).items() if isinstance(e, dict) and e.get('media_id') and 'youtube' in e}
    cy = J('couch_youtube_posted.json', {})
    done |= {p['id'] for p in J('posted.json', []) if p.get('media_id') and p['id'] in cy}
    return done


def rid_of(tag):
    for p in PREFIXES:
        if tag.startswith(p):
            return tag[len(p):]
    return tag


def main():
    check = '--check' in sys.argv
    env = run.read_env()
    tok = env.get('GITLAB_TOKEN')
    if not tok and not check:
        sys.exit('Add GITLAB_TOKEN (GitLab personal access token, "api" scope) to .env first.')
    if not check:
        subprocess.run(['git', 'pull', '-q', '--rebase', '--autostash'], cwd=ROOT)
    import requests
    h = {'PRIVATE-TOKEN': tok or ''}
    index = J('media_index.json', {})
    done = fully_posted()
    local = {t: {f: os.path.getsize(os.path.join(MEDIA, t, f)) for f in os.listdir(os.path.join(MEDIA, t)) if not f.endswith('.part')}
             for t in os.listdir(MEDIA) if os.path.isdir(os.path.join(MEDIA, t))} if os.path.isdir(MEDIA) else {}
    up = {t: fs for t, fs in local.items() if rid_of(t) not in done and index.get(t) != fs}
    gone = [t for t in index if rid_of(t) in done and t != 'riddle-week1']
    print(f'upload: {len(up)} reel(s), {sum(sum(f.values()) for f in up.values()) / 1048576:.0f} MB; delete from GitLab (fully posted): {len(gone)}')
    for t in sorted(up):
        print('  +', t)
    for t in gone:
        print('  -', t)
    if check:
        return
    for t, fs in sorted(up.items()):
        for f in fs:
            with open(os.path.join(MEDIA, t, f), 'rb') as fh:
                r = requests.put(f'{API}/packages/generic/media/{urllib.parse.quote(t)}/{urllib.parse.quote(f)}', headers=h, data=fh, timeout=1800)
            if r.status_code not in (200, 201):
                sys.exit(f'upload of {t}/{f} failed: {r.status_code} {r.text[:200]}')
        index[t] = fs
        json.dump(index, open(INDEX, 'w', encoding='utf-8'), indent=1, sort_keys=True)
        print('uploaded', t)
    for t in gone:
        r = requests.get(f'{API}/packages', headers=h, params={'package_name': 'media', 'package_version': t, 'package_type': 'generic'}, timeout=60)
        for p in (r.json() if r.ok else []):
            if p.get('version') == t:
                requests.delete(f'{API}/packages/{p["id"]}', headers=h, timeout=60)
        index.pop(t, None)
    json.dump(index, open(INDEX, 'w', encoding='utf-8'), indent=1, sort_keys=True)
    subprocess.run(['git', 'add', '-A'], cwd=ROOT)
    if subprocess.run(['git', 'diff', '--cached', '--quiet'], cwd=ROOT).returncode:
        subprocess.run(['git', 'commit', '-q', '-m', 'New reels ready to post'], cwd=ROOT, check=True)
        subprocess.run(['git', 'push', '-q'], cwd=ROOT, check=True)
    print('done: GitLab has', len(index), 'reel(s) waiting')


if __name__ == '__main__':
    main()
