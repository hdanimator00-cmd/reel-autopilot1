"""Make new keys without ever printing them. Everything is read from / written to D:\\ReelAuto\\.env.

  python local/get_keys.py youtube TOY      sign in to Google in the browser (pick the Toy channel) and save
                                            YT_TOY_REFRESH_TOKEN. Needs YT_TOY_CLIENT_ID / YT_TOY_CLIENT_SECRET in .env.
                                            Prefixes: COUCH ELITE MYTH CHALISA PULSE TOY DREAD, and "" (Thought Bubble: YT_CLIENT_ID...)
  python local/get_keys.py instagram TOY    check IG_TOY_ACCESS_TOKEN and fill in IG_TOY_USER_ID
                                            (prefixes: "" for IG_ACCESS_TOKEN, ELITE GG MYTH CHALISA PULSE TOY DREAD)
  python local/get_keys.py status           which keys are filled in (names only, never values)
  python local/get_keys.py gitlab           copy every key in .env to the GitLab project's CI/CD variables
                                            (masked + protected). Needs GITLAB_TOKEN in .env.
"""
import http.server, os, secrets, sys, threading, urllib.parse, webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import run  # noqa: E402

PROJECT = 'scienome/reel-autopilot'
SCOPES = 'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube https://www.googleapis.com/auth/youtube.readonly'


def env_file_only():
    saved = {k: os.environ.pop(k) for k in list(os.environ) if k.startswith(('IG_', 'YT_', 'CARTESIA_'))}
    try:
        return run.read_env()
    finally:
        os.environ.update(saved)


def youtube(prefix):
    import requests
    p = f'YT_{prefix}_' if prefix else 'YT_'
    env = env_file_only()
    cid, sec = env.get(p + 'CLIENT_ID'), env.get(p + 'CLIENT_SECRET')
    if not cid or not sec:
        sys.exit(f'Put {p}CLIENT_ID and {p}CLIENT_SECRET in .env first (Google Cloud Console > APIs & Services > Credentials).')
    got, state = {}, secrets.token_urlsafe(16)

    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            if q.get('state', [''])[0] == state:
                got.update({k: v[0] for k, v in q.items()})
            self.send_response(200); self.send_header('Content-Type', 'text/html'); self.end_headers()
            self.wfile.write(b'<h2>Done. You can close this tab and go back to Claude.</h2>')

        def log_message(self, *a):
            pass

    srv = http.server.HTTPServer(('127.0.0.1', 8765), H)  # fixed port: "Web application" clients need this exact redirect URI listed
    redirect = f'http://127.0.0.1:{srv.server_port}/'
    url = 'https://accounts.google.com/o/oauth2/v2/auth?' + urllib.parse.urlencode({
        'client_id': cid, 'redirect_uri': redirect, 'response_type': 'code', 'scope': SCOPES,
        'access_type': 'offline', 'prompt': 'consent select_account', 'state': state})
    print(f'Google sign-in for {p[:-1]}: choose the right YouTube channel, then Allow.', flush=True)
    if os.environ.get('SIGNIN_URL_FILE'):  # open it elsewhere (e.g. Claude's browser pane): the link holds no secret
        open(os.environ['SIGNIN_URL_FILE'], 'w').write(url)
    else:
        webbrowser.open(url)
    import time
    srv.timeout = 5
    end = time.time() + 600
    while 'code' not in got and 'error' not in got and time.time() < end:  # stray requests (favicon, retries) are ignored
        srv.handle_request()
    srv.server_close()
    if 'code' not in got:
        sys.exit(f'No sign-in received ({got.get("error", "timed out")}).')
    r = requests.post('https://oauth2.googleapis.com/token', data={'code': got['code'], 'client_id': cid, 'client_secret': sec,
                                                                    'redirect_uri': redirect, 'grant_type': 'authorization_code'}, timeout=60)
    rt = r.json().get('refresh_token') if r.ok else None
    if not rt:
        sys.exit(f'Google did not return a refresh token ({r.status_code}: {r.json().get("error_description", r.json().get("error")) if r.content else ""}).')
    run.write_env_value(p + 'REFRESH_TOKEN', rt)
    at = r.json()['access_token']
    ch = requests.get('https://www.googleapis.com/youtube/v3/channels', params={'part': 'snippet', 'mine': 'true'},
                      headers={'Authorization': 'Bearer ' + at}, timeout=60).json()
    name = (ch.get('items') or [{}])[0].get('snippet', {}).get('title', '?')
    print(f'Saved {p}REFRESH_TOKEN to .env (channel: "{name}").')


def instagram(prefix):
    import requests
    p = f'IG_{prefix}_' if prefix else 'IG_'
    tok = env_file_only().get(p + 'ACCESS_TOKEN')
    if not tok:
        sys.exit(f'Put {p}ACCESS_TOKEN in .env first (Meta developer dashboard > your app > Instagram > Generate token).')
    r = requests.get('https://graph.instagram.com/v26.0/me', params={'fields': 'user_id,username', 'access_token': tok}, timeout=60)
    if not r.ok:
        sys.exit(f'The token did not work ({r.status_code}). Generate it again.')
    me = r.json()
    run.write_env_value(p + 'USER_ID', str(me['user_id']))
    print(f'{p}ACCESS_TOKEN works for @{me.get("username")}; saved {p}USER_ID.')


def status():
    env = env_file_only()
    names = [l.split('=', 1)[0].strip() for l in open(run.ENV_FILE, encoding='utf-8-sig') if '=' in l and not l.lstrip().startswith('#')]
    for n in names:
        print(f'  {"OK     " if env.get(n) else "missing"}  {n}')


def gitlab():
    import requests
    env = env_file_only()
    tok = env.get('GITLAB_TOKEN')
    if not tok:
        sys.exit('Put GITLAB_TOKEN in .env first.')
    base = f'https://gitlab.com/api/v4/projects/{urllib.parse.quote(PROJECT, safe="")}/variables'
    h = {'PRIVATE-TOKEN': tok}
    vals = {k: v for k, v in env.items() if v and k.startswith(('IG_', 'YT_', 'CARTESIA_'))}
    vals['GITLAB_API_TOKEN'] = tok  # lets the Monday job save renewed Instagram tokens
    for k, v in sorted(vals.items()):
        data = {'key': k, 'value': v, 'masked': 'true', 'protected': 'true'}
        r = requests.put(f'{base}/{k}', headers=h, data=data, timeout=60)
        if r.status_code == 404:
            r = requests.post(base, headers=h, data=data, timeout=60)
        if r.status_code == 400 and 'mask' in r.text.lower():  # a value GitLab cannot mask: keep it protected only
            data['masked'] = 'false'
            r = requests.put(f'{base}/{k}', headers=h, data=data, timeout=60)
            if r.status_code == 404:
                r = requests.post(base, headers=h, data=data, timeout=60)
        print(f'  {"saved " if r.ok else "FAILED"} {k}{"" if data["masked"] == "true" else " (protected, not maskable)"}{"" if r.ok else f" ({r.status_code})"}')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    cmd, arg = a[0], (a[1].upper() if len(a) > 1 else '')
    {'youtube': lambda: youtube(arg), 'instagram': lambda: instagram(arg), 'status': status, 'gitlab': gitlab}.get(cmd, lambda: sys.exit(__doc__))()
