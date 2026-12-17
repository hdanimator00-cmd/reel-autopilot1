"""Run one tools/*.py posting script on this PC, unchanged, with the GitHub parts swapped for local ones.

    python local/step.py tools/toy_post.py --dry-run

What is swapped (only inside this process):
  * https://github.com/<repo>/releases/download/<tag>/<file>  -> media/<tag>/<file> on this PC
  * https://raw.githubusercontent.com/<repo>/<branch>/<path>   -> <path> in D:\\ReelAuto
  * https://api.github.com/repos/<repo>/releases/tags/<tag>   -> the local folder's date
  * `gh release download <tag> ...`                            -> copy from media/<tag>
  * `git ...`                                                  -> skipped (logs are kept on this PC)
  * Instagram "create reel" with a local video                 -> its public link in the GitLab project
    scienome/reel-media (Instagram Login tokens only accept a public video_url; resumable upload is refused)
  * a video not on this machine (GitLab CI)                    -> downloaded from that public project when needed
With LOCAL_DRY=1 every write to Instagram or YouTube is refused at the network layer (sign-in checks still work).
"""
import datetime as dt, fnmatch, io, json, os, re, runpy, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, 'media')
DRY = os.environ.get('LOCAL_DRY') == '1'
LOCAL = 'local-file:///'  # what a "video URL" looks like once it points at this PC

REL = re.compile(r'^https://github\.com/[^/]+/[^/]+/releases/download/([^/]+)/([^/?#]+)')
RAW = re.compile(r'^https://raw\.githubusercontent\.com/[^/]+/[^/]+/[^/]+/([^?#]+)')
TAGAPI = re.compile(r'^https://api\.github\.com/repos/[^/]+/[^/]+/releases/tags/([^/?#]+)')
IG_CREATE = re.compile(r'^(https://graph\.instagram\.com/(v[\d.]+))/[^/]+/media/?$')
WRITE_HOSTS = ('graph.instagram.com', 'graph.facebook.com', 'rupload.facebook.com', 'www.googleapis.com/youtube', 'www.googleapis.com/upload')

import requests  # noqa: E402
from requests.models import Response  # noqa: E402
from requests.structures import CaseInsensitiveDict  # noqa: E402

_orig = requests.Session.request


def _resp(url, code, body=b'', ctype='application/octet-stream', final=None):
    r = Response()
    r.status_code, r.url, r.reason = code, final or url, {200: 'OK', 302: 'Found', 404: 'Not Found'}.get(code, '')
    r.headers = CaseInsensitiveDict({'content-type': ctype, 'content-length': str(len(body))})
    r._content, r.raw, r.encoding = body, io.BytesIO(b''), 'utf-8'
    return r


INDEX = os.path.join(ROOT, 'media_index.json')  # {tag: {file: size}} of what is in the GitLab package registry
MEDIA_API = 'https://gitlab.com/api/v4/projects/89173078'  # scienome/reel-media (public): Instagram downloads the videos from here


def _index():
    try:
        return json.load(open(INDEX, encoding='utf-8'))
    except Exception:
        return {}


def remote_has(path):
    rel = os.path.relpath(path, MEDIA).replace('\\', '/').split('/')
    return len(rel) == 2 and rel[1] in _index().get(rel[0], {})


def public_url(path):
    """The public link of media/<tag>/<file> in the public GitLab project scienome/reel-media (push_media.py puts it there)."""
    tag, name = os.path.relpath(path, MEDIA).replace('\\', '/').split('/')
    return f'{MEDIA_API}/packages/generic/media/{tag}/{name}'


def ensure(path):
    """Download media/<tag>/<file> from the public media project the first time it is needed (GitLab CI has no media folder)."""
    if os.path.isfile(path) or not remote_has(path):
        return os.path.isfile(path)
    tag, name = os.path.relpath(path, MEDIA).replace('\\', '/').split('/')
    url = public_url(path)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with _orig(requests.Session(), 'GET', url, stream=True, timeout=600) as r:
        if r.status_code != 200:
            print(f'::warning::could not fetch {tag}/{name} from GitLab ({r.status_code})')
            return False
        with open(path + '.part', 'wb') as f:
            for b in r.iter_content(1 << 20):
                f.write(b)
    os.replace(path + '.part', path)
    return True


def _file_resp(method, url, path, allow_redirects, stream):
    if not os.path.isfile(path) and (method == 'HEAD' or stream) and remote_has(path):
        if method == 'HEAD' and allow_redirects is False:
            return _resp(url, 302)
        r = _resp(url, 200, b'', 'video/mp4', LOCAL + path.replace('\\', '/'))
        r.headers['content-length'] = str(_index()[os.path.basename(os.path.dirname(path))][os.path.basename(path)])
        return r
    if not ensure(path):
        return _resp(url, 404)
    if method == 'HEAD' and allow_redirects is False:
        return _resp(url, 302)
    body = b'' if (method == 'HEAD' or stream) else open(path, 'rb').read()
    r = _resp(url, 200, body, 'video/mp4' if path.endswith('.mp4') else 'application/octet-stream', LOCAL + path.replace('\\', '/'))
    r.headers['content-length'] = str(os.path.getsize(path))
    return r


def _ig_public(self, url, kw):
    """Instagram (Instagram Login tokens) only takes a public video_url: give it the video's link in the public
    GitLab media project, resolved past GitLab's redirect to the direct file link (as the old code did for GitHub)."""
    data = dict(kw.get('json') or {})
    path = data['video_url'][len(LOCAL):]
    if not remote_has(path):
        raise RuntimeError(f'{os.path.relpath(path, MEDIA)} is not on GitLab yet: run python local/push_media.py on the PC')
    r = _orig(self, 'GET', public_url(path), stream=True, timeout=60, allow_redirects=True)
    r.close()
    if r.status_code != 200:
        raise RuntimeError(f'public video link failed ({r.status_code}) for {os.path.relpath(path, MEDIA)}')
    data['video_url'] = r.url
    return _orig(self, 'POST', url, headers=kw.get('headers'), json=data, timeout=kw.get('timeout', 120))


def request(self, method, url, *a, **kw):
    method = method.upper()
    if url.startswith(LOCAL):
        return _file_resp(method, url, url[len(LOCAL):], kw.get('allow_redirects', True), kw.get('stream'))
    m = REL.match(url)
    if m:
        path = os.path.join(MEDIA, m.group(1), m.group(2))
        if os.path.isfile(path) or remote_has(path):
            return _file_resp(method, url, path, kw.get('allow_redirects', True), kw.get('stream'))
        # New renders live in the public GitHub repository, not the old GitLab index.
        return _orig(self, method, url, *a, **kw)
    m = RAW.match(url)
    if m:
        return _file_resp(method, url, os.path.join(ROOT, *m.group(1).split('/')), kw.get('allow_redirects', True), kw.get('stream'))
    m = TAGAPI.match(url)
    if m:
        d = os.path.join(MEDIA, m.group(1))
        if not os.path.isdir(d):
            if m.group(1) not in _index():
                return _orig(self, method, url, *a, **kw)
            return _resp(url, 404, b'{"message":"Not Found"}', 'application/json')
        t = dt.datetime.fromtimestamp(max([os.path.getmtime(d)] + [os.path.getmtime(os.path.join(d, f)) for f in os.listdir(d)]), dt.timezone.utc)
        return _resp(url, 200, json.dumps({'tag_name': m.group(1), 'published_at': t.strftime('%Y-%m-%dT%H:%M:%SZ')}).encode(), 'application/json')
    if DRY and method in ('POST', 'PUT', 'DELETE', 'PATCH') and any(h in url for h in WRITE_HOSTS):
        raise RuntimeError(f'dry run: refused {method} {url.split("?")[0]}')
    m = IG_CREATE.match(url)
    if m and method == 'POST' and str((kw.get('json') or {}).get('video_url', '')).startswith(LOCAL):
        return _ig_public(self, url, kw)
    return _orig(self, method, url, *a, **kw)


requests.Session.request = request

_run = subprocess.run


def run(args, *a, **kw):
    if isinstance(args, (list, tuple)) and args and args[0] == 'gh' and list(args[1:3]) == ['release', 'download']:
        tag, rest = args[3], list(args[4:])
        pat, dest = '*', kw.get('cwd') or os.getcwd()
        for i, x in enumerate(rest):
            if x in ('-p', '--pattern'):
                pat = rest[i + 1]
            if x in ('-D', '--dir'):
                dest = rest[i + 1]
        src = os.path.join(MEDIA, tag)
        names = set(os.listdir(src)) if os.path.isdir(src) else set()
        names |= set(_index().get(tag, {}))
        files = [f for f in sorted(names) if fnmatch.fnmatch(f, pat) and not f.endswith('.part') and ensure(os.path.join(src, f))]
        os.makedirs(dest, exist_ok=True)
        if not files:
            # Public GitHub release assets can be downloaded without a personal token.
            repo = os.environ['GITHUB_REPOSITORY']
            api = f'https://api.github.com/repos/{repo}/releases/tags/{tag}'
            response = _orig(requests.Session(), 'GET', api, timeout=60)
            if response.ok:
                for asset in response.json().get('assets', []):
                    name = asset['name']
                    if os.path.basename(name) != name or not fnmatch.fnmatch(name, pat):
                        continue
                    target = os.path.join(dest, name)
                    with _orig(requests.Session(), 'GET', asset['browser_download_url'], stream=True, timeout=600) as r:
                        r.raise_for_status()
                        with open(target + '.part', 'wb') as output:
                            for chunk in r.iter_content(1 << 20):
                                output.write(chunk)
                    os.replace(target + '.part', target)
                    files.append(name)
                if files:
                    return subprocess.CompletedProcess(args, 0, '', '')
        for f in files:
            shutil.copy2(os.path.join(src, f), os.path.join(dest, f))
        cp = subprocess.CompletedProcess(args, 0 if files else 1, '', '' if files else f'no local media for {tag}')
        if kw.get('check') and cp.returncode:
            raise subprocess.CalledProcessError(cp.returncode, args)
        return cp
    if isinstance(args, (list, tuple)) and args and args[0] == 'gh' and len(args) > 3 and args[1] == 'release' and args[2] in ('create', 'upload'):
        # a render publishing its result: keep the files in media/<tag>/ (push_media.py sends them to GitLab)
        tag = args[3]
        files = [x.split('#')[0] for x in args[4:] if not str(x).startswith('-') and os.path.isfile(x.split('#')[0])]
        d = os.path.join(MEDIA, tag)
        os.makedirs(d, exist_ok=True)
        for f in files:
            shutil.copy2(f, os.path.join(d, os.path.basename(f)))
        print(f'saved {len(files)} file(s) to media/{tag}')
        return subprocess.CompletedProcess(args, 0, '', '')
    if isinstance(args, (list, tuple)) and args and args[0] == 'gh' and len(args) > 2 and args[1] == 'release' and args[2] == 'view':
        tag = args[3] if len(args) > 3 else ''
        ok = os.path.isdir(os.path.join(MEDIA, tag)) or tag in _index()
        return subprocess.CompletedProcess(args, 0 if ok else 1, tag if ok else '', '' if ok else 'release not found')
    if isinstance(args, (list, tuple)) and args and args[0] == 'git':
        return subprocess.CompletedProcess(args, 0, '', '')
    return _run(args, *a, **kw)


subprocess.run = run

if __name__ == '__main__':
    script = os.path.abspath(sys.argv[1])
    sys.argv = [script] + sys.argv[2:]
    sys.path.insert(0, os.path.dirname(script))
    os.chdir(ROOT)
    runpy.run_path(script, run_name='__main__')
