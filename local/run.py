"""Local replacement for the .github/workflows/post-*.yml posting jobs.

  python local/run.py dry-run [channel ...]   show what each channel would post next; posts nothing
  python local/run.py <channel>               run that channel's job now, like a scheduled workflow run
  python local/run.py tick                    what Windows Task Scheduler runs every 5 minutes: starts every job
                                              whose workflow cron time (UTC, read from the .yml) came up since the
                                              last tick, and renews the Instagram tokens on Mondays
  python local/run.py list                    channels, their workflow and the next run times

Keys come from D:\\ReelAuto\\.env (the same names as the GitHub secrets). Nothing here prints them.
"""
import datetime as dt, json, os, re, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.join(ROOT, 'local')
ENV_FILE = os.path.join(ROOT, '.env')
LOGS = os.path.join(HERE, 'logs')
STATE = os.path.join(HERE, 'state.json')
WF = os.path.join(ROOT, '.github', 'workflows')
PY = sys.executable.replace('pythonw.exe', 'python.exe')
UTC = dt.timezone.utc

YT = lambda p: {'YT_CLIENT_ID': f'YT_{p}CLIENT_ID', 'YT_CLIENT_SECRET': f'YT_{p}CLIENT_SECRET', 'YT_REFRESH_TOKEN': f'YT_{p}REFRESH_TOKEN'}
IG = lambda p, as_=None: {f'IG_{as_ or p}_ACCESS_TOKEN': f'IG_{p}_ACCESS_TOKEN', f'IG_{as_ or p}_USER_ID': f'IG_{p}_USER_ID'}

# One entry per active posting workflow. steps: (script, args, env {name the script reads: name in .env}, extra env)
# Like the workflows, every step runs even if the one before failed ("if: always()").
CHANNELS = {
    'riddles': {'wf': 'post.yml', 'what': 'Socho Zara riddles on Instagram + YouTube, then the couple reel Short', 'steps': [
        ('tools/post.py', ['--at', '02:00,08:00,16:00'], {'IG_ACCESS_TOKEN': 'IG_ACCESS_TOKEN', 'IG_USER_ID': 'IG_USER_ID', **YT('COUCH_')}, {}),
        ('tools/couch_youtube.py', [], YT('COUCH_'), {}),  # post-couch-youtube.yml ran after every "Post reel" run
    ]},
    'elite': {'wf': 'post-elite-youtube.yml', 'what': 'Elites Endgame city + Spotlight Stage reels: YouTube, then Instagram', 'steps': [
        ('tools/elite_youtube.py', [], YT('ELITE_'), {}),
        ('tools/yt_fix_meta.py', ['elite'], YT('ELITE_'), {}),
        ('tools/elite_ig_city.py', [], IG('ELITE'), {}),
    ]},
    'thoughtbubble': {'wf': 'post-instagram-mech.yml', 'what': 'Thought Bubble (Gears & Glitches) Instagram + YouTube', 'steps': [
        ('tools/ig_mech_post.py', [], {**IG('GG'), **YT('')}, {}),
        ('tools/yt_fix_meta.py', ['pov'], YT(''), {}),
    ]},
    'myth': {'wf': 'post-mythreels.yml', 'what': 'Lokvara mythology Instagram + YouTube', 'steps': [
        ('tools/myth_post.py', [], {**IG('MYTH'), **YT('MYTH_')}, {}),
    ]},
    'chalisa': {'wf': 'post-chalisa.yml', 'what': 'Hanuman Chalisa Instagram + YouTube', 'needs': ['IG_CHALISA_ACCESS_TOKEN', 'YT_CHALISA_REFRESH_TOKEN'], 'steps': [
        ('tools/myth_post.py', [], {**IG('CHALISA', 'MYTH'), **YT('CHALISA_')}, {'MYTH_CHANNEL': 'chalisa'}),
    ]},
    'pulse': {'wf': 'post-pulse.yml', 'what': 'Musclyth Instagram + YouTube', 'steps': [
        ('tools/pulse_post.py', [], {**IG('PULSE'), **YT('PULSE_')}, {}),
        ('tools/yt_fix_meta.py', ['pulse'], YT('PULSE_'), {}),
    ]},
    'toy': {'wf': 'post-toyreels.yml', 'what': 'Brick toy reels Instagram + YouTube', 'steps': [
        ('tools/toy_post.py', [], {**IG('TOY'), **YT('TOY_')}, {}),
        ('tools/yt_fix_meta.py', ['toy'], YT('TOY_'), {}),
    ]},
    'dread': {'wf': 'post-dread.yml', 'what': 'Moonlit Dread horror shorts Instagram + YouTube', 'needs': ['IG_DREAD_ACCESS_TOKEN', 'YT_DREAD_REFRESH_TOKEN'], 'steps': [
        ('tools/dread_post.py', [], {**IG('DREAD'), **YT('DREAD_')}, {}),
    ]},
}
# Weekly Instagram token renewal (the refresh-token jobs), Mondays, UTC. The new token is written back into .env.
REFRESH = {'IG_ACCESS_TOKEN': '0 3 * * 1', 'IG_GG_ACCESS_TOKEN': '10 3 * * 1', 'IG_TOY_ACCESS_TOKEN': '40 3 * * 1',
           'IG_MYTH_ACCESS_TOKEN': '45 3 * * 1', 'IG_PULSE_ACCESS_TOKEN': '45 3 * * 1', 'IG_ELITE_ACCESS_TOKEN': '45 3 * * 1',
           'IG_CHALISA_ACCESS_TOKEN': '50 3 * * 1', 'IG_DREAD_ACCESS_TOKEN': '55 3 * * 1'}


# ---------------------------------------------------------------- .env

def read_env():
    # in GitLab CI the keys are CI/CD variables (same names); on this PC they are in .env
    out = {k: v for k, v in os.environ.items() if k.startswith(('IG_', 'YT_', 'CARTESIA_')) and v}
    if os.path.exists(ENV_FILE):
        for line in open(ENV_FILE, encoding='utf-8-sig'):
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                out[k.strip()] = v.strip().strip('"').strip("'")
    return out


def write_env_value(key, value):
    lines = open(ENV_FILE, encoding='utf-8-sig').read().splitlines() if os.path.exists(ENV_FILE) else []
    for i, line in enumerate(lines):
        if line.split('=', 1)[0].strip() == key:
            lines[i] = f'{key}={value}'
            break
    else:
        lines.append(f'{key}={value}')
    tmp = ENV_FILE + '.tmp'
    open(tmp, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    os.replace(tmp, ENV_FILE)


# ---------------------------------------------------------------- cron (the workflow times, UTC)

def crons(wf):
    """The cron lines of a workflow, minus its Monday token-renewal one (that job is handled by REFRESH)."""
    text = open(os.path.join(WF, wf), encoding='utf-8').read()
    skip = set(re.findall(r"github\.event\.schedule\s*[!=]=\s*'([^']+)'", text))
    return [c for c in re.findall(r"^\s*-\s*cron:\s*'([^']+)'", text, re.M) if c not in skip]


def _field(spec, v):
    for part in spec.split(','):
        if part == '*' or (part.startswith('*/') and v % int(part[2:]) == 0) or (part.isdigit() and int(part) == v):
            return True
        if '-' in part and all(x.isdigit() for x in part.split('-')):
            lo, hi = map(int, part.split('-'))
            if lo <= v <= hi:
                return True
    return False


def cron_hits(expr, t):
    mi, h, dom, mon, dow = expr.split()
    return (_field(mi, t.minute) and _field(h, t.hour) and _field(dom, t.day) and _field(mon, t.month)
            and _field(dow, (t.weekday() + 1) % 7))


def fired(expr, since, until):
    t = since.replace(second=0, microsecond=0) + dt.timedelta(minutes=1)
    while t <= until:
        if cron_hits(expr, t):
            return True
        t += dt.timedelta(minutes=1)
    return False


def next_fire(expr, after, days=8):
    t = after.replace(second=0, microsecond=0) + dt.timedelta(minutes=1)
    for _ in range(days * 1440):
        if cron_hits(expr, t):
            return t
        t += dt.timedelta(minutes=1)


# ---------------------------------------------------------------- jobs

def child_env(env, mapping, extra, dry):
    e = {k: v for k, v in os.environ.items() if not k.startswith(('IG_', 'YT_', 'GH_', 'GITHUB_', 'GITLAB_'))}
    for name, key in mapping.items():
        if env.get(key):
            e[name] = env[key]
    e.update(extra)
    e.update(PYTHONUTF8='1', PYTHONIOENCODING='utf-8', GITHUB_REPOSITORY=os.environ.get('GITHUB_REPOSITORY', 'scienome/reel-autopilot'))
    if dry:
        e['LOCAL_DRY'] = '1'
    return e


def lock(name):
    """One run per channel at a time; a second one waits for the first (the workflows' concurrency groups).
    In GitLab CI the pipeline's resource_group does this instead."""
    if os.name != 'nt':
        return None
    import msvcrt
    os.makedirs(LOGS, exist_ok=True)
    f = open(os.path.join(HERE, f'.lock-{name}'), 'a+')
    while True:
        try:
            f.seek(0)
            msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
            return f
        except OSError:
            time.sleep(15)


def run_channel(name, dry=False, out=None):
    ch, env = CHANNELS[name], read_env()
    out = out or sys.stdout
    if ch.get('needs') and not all(env.get(k) for k in ch['needs']):
        print(f'[{name}] accounts not connected yet ({", ".join(ch["needs"])} missing in .env); nothing to do', file=out, flush=True)
        if not dry:
            return 0
    held = None if dry else lock(name)
    rc = 0
    try:
        for script, args, mapping, extra in ch['steps']:
            if dry and script.endswith('yt_fix_meta.py'):
                continue  # it edits old Shorts; never in a dry run
            missing = [k for k in mapping.values() if not env.get(k)]
            if missing and script.endswith(('elite_youtube.py', 'elite_ig_city.py', 'yt_fix_meta.py')):  # these crash without keys
                print(f'[{name}] {script}: not connected yet (missing in .env: {", ".join(missing)}); skipped', file=out, flush=True)
                continue
            argv = [PY, '-X', 'utf8', os.path.join(HERE, 'step.py'), script] + list(args)
            if dry:
                argv.append('--dry-run')
            print(f'[{name}] {dt.datetime.now():%Y-%m-%d %H:%M} {script} {" ".join(argv[5:])}', file=out, flush=True)
            p = subprocess.run(argv, cwd=ROOT, env=child_env(env, mapping, extra, dry), stdout=out, stderr=subprocess.STDOUT)
            rc = rc or p.returncode
    finally:
        if held:
            held.close()
    return rc


def refresh_token(key):
    import requests
    env = read_env()
    tok = env.get(key)
    if not tok:
        return f'{key}: not in .env, nothing to renew'
    r = requests.get('https://graph.instagram.com/refresh_access_token', params={'grant_type': 'ig_refresh_token', 'access_token': tok}, timeout=60)
    new = r.json().get('access_token') if r.ok else None
    if not new:
        return f'{key}: renewal FAILED ({r.status_code})'
    write_env_value(key, new)
    return f'{key}: renewed and saved to .env'


def spawn(args, logname):
    os.makedirs(LOGS, exist_ok=True)
    log = open(os.path.join(LOGS, f'{dt.datetime.now():%Y%m%d-%H%M}-{logname}.log'), 'a', encoding='utf-8')
    flags = 0x08000000 | 0x00000200  # CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP
    subprocess.Popen([PY, '-X', 'utf8', os.path.abspath(__file__)] + args, cwd=ROOT, stdout=log, stderr=subprocess.STDOUT,
                     creationflags=flags, close_fds=True)


def tick():
    now = dt.datetime.now(UTC).replace(tzinfo=None)
    st = json.load(open(STATE)) if os.path.exists(STATE) else {}
    last = dt.datetime.fromisoformat(st['last_tick']) if st.get('last_tick') else now - dt.timedelta(minutes=5)
    last = max(last, now - dt.timedelta(hours=3))  # after sleep or a shutdown, catch up at most 3 hours (the scripts handle late slots)
    if st.get('enabled') is not True:
        print('posting is not enabled (local/state.json "enabled": true turns it on); nothing started')
    else:
        for name, ch in CHANNELS.items():
            if any(fired(c, last, now) for c in crons(ch['wf'])):
                spawn([name], name)
        for key, c in REFRESH.items():
            if fired(c, last, now):
                spawn(['refresh', key], 'refresh-' + key)
    st['last_tick'] = now.isoformat(timespec='seconds')
    json.dump(st, open(STATE, 'w'), indent=1)
    # keep 30 days of logs
    for f in os.listdir(LOGS) if os.path.isdir(LOGS) else []:
        p = os.path.join(LOGS, f)
        if time.time() - os.path.getmtime(p) > 30 * 86400:
            os.remove(p)


def show_list():
    now = dt.datetime.now(UTC).replace(tzinfo=None)
    ist = lambda t: (t + dt.timedelta(hours=5, minutes=30)).strftime('%a %H:%M IST')
    for name, ch in CHANNELS.items():
        nxt = sorted(filter(None, (next_fire(c, now) for c in crons(ch['wf']))))[:3]
        print(f'{name:14} {ch["wf"]:26} {ch["what"]}\n{"":14} next runs: {", ".join(ist(t) for t in nxt)}')


def main():
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help'):
        print(__doc__); return
    if a[0] == 'tick':
        tick()
    elif a[0] == 'list':
        show_list()
    elif a[0] == 'refresh':
        print(refresh_token(a[1]))
    elif a[0] == 'dry-run':
        for name in a[1:] or CHANNELS:
            print(f'\n==================== {name}: {CHANNELS[name]["what"]}', flush=True)
            run_channel(name, dry=True)
    elif a[0] in CHANNELS:
        sys.exit(run_channel(a[0]))
    else:
        sys.exit(f'unknown command {a[0]}; channels: {", ".join(CHANNELS)}')


if __name__ == '__main__':
    main()
