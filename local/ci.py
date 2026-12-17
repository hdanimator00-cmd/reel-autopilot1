"""What the GitLab pipeline runs (see .gitlab-ci.yml).

  python local/ci.py post      every active channel posts its reel due at 19:00 IST (all in parallel, one job),
                               then the posted logs are committed back to the repo
  python local/ci.py dry-run   show what would post; posts nothing
  python local/ci.py refresh   renew the Instagram tokens and save them as CI/CD variables (needs GITLAB_API_TOKEN)
"""
import os, subprocess, sys, threading, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import run  # noqa: E402


def sh(*a, check=True):
    return subprocess.run(list(a), cwd=ROOT, check=check, capture_output=True, text=True)


LOGS = {'riddles': ['posted.json'], 'elite': ['dioramareels/instagram_posted.json', 'dioramareels/youtube_posted.json'],
        'thoughtbubble': ['ig_posted.json'], 'myth': ['mythreels/posted.json'], 'chalisa': ['mythreels/chalisa_posted.json'],
        'pulse': ['pulsereels/posted.json'], 'toy': ['toyreels/posted.json'],
        'dread': ['skills/scarystories/posted.json']}


# where each channel keeps its IST post times (owner, 20 Nov 2026: one reel per day per channel)
TIMES = {'riddles': ('config.json', ['instagram', 'post_times_ist']), 'elite': ('dioramareels/schedule.json', ['times_ist']),
         'thoughtbubble': ('povreels/schedule.json', ['times']), 'myth': ('mythreels/schedule.json', ['times_ist']),
         'chalisa': ('mythreels/chalisa_schedule.json', ['times_ist']), 'pulse': ('pulsereels/schedule.json', ['times_ist']),
         'toy': ('toyreels/posting.json', ['times_ist']),
         'dread': ('skills/scarystories/posting.json', ['times_ist'])}
MAX_PER_DAY = 1


def _ist():
    import datetime as dt
    return dt.timezone(dt.timedelta(hours=5, minutes=30))


def channel_times(name):
    import json
    f, path = TIMES[name]
    v = json.load(open(os.path.join(ROOT, f), encoding='utf-8'))
    for k in path:
        v = v[k]
    return list(v)


def day_times(name, weekday, date=None):
    """The channel's slots on this IST weekday ('Mon'..'Sun'): local/post_days.json, else every slot (owner, 21 Nov 2026)."""
    import json
    try:
        config = json.load(open(os.path.join(HERE, 'post_days.json'), encoding='utf-8'))
        plan = config.get(name, {})
        if date:
            override = config.get('date_overrides', {}).get(date.isoformat(), {}).get(name)
            if override is not None:
                return [t for t in override if t in channel_times(name)]
    except (OSError, ValueError):
        plan = {}
    times = channel_times(name)
    if name == 'dread':
        with open(os.path.join(ROOT, TIMES[name][0]), encoding='utf-8') as f:
            plan = json.load(f).get('days', plan)
    return [t for t in plan.get(weekday, times) if t in times]


def due_now(name, before=30, after=85, now=None):
    """A slot of this channel is between `after` minutes ago and `before` minutes from now (IST), on a day it posts at that slot."""
    import datetime as dt
    now = now or dt.datetime.now(_ist())
    for day in (-1, 0, 1):
        d = now + dt.timedelta(days=day)
        for hhmm in day_times(name, d.strftime('%a'), d.date()):
            h, m = map(int, hhmm.split(':'))
            s = d.replace(hour=h, minute=m, second=0, microsecond=0)
            if now - dt.timedelta(minutes=after) <= s <= now + dt.timedelta(minutes=before):
                return hhmm
    # Delayed runners may miss the narrow window. For the sequential Chalisa
    # and Brick Toys queues, recover today's overdue slot, never yesterday's.
    if name in ('chalisa', 'toy'):
        for hhmm in reversed(sorted(day_times(name, now.strftime('%a'), now.date()))):
            h, m = map(int, hhmm.split(':'))
            if now >= now.replace(hour=h, minute=m, second=0, microsecond=0):
                return hhmm
    return None


def post_times(name):
    """Every past post time (aware datetimes) found in the channel's posted logs."""
    import datetime as dt, json
    found = []
    def walk(x):
        if isinstance(x, dict):
            for k, v in x.items():
                if k == 'posted_at' and isinstance(v, str) and v[:4].isdigit():
                    t = dt.datetime.fromisoformat(v.replace('Z', '+00:00'))
                    found.append(t if t.tzinfo else t.replace(tzinfo=dt.timezone.utc))
                else:
                    walk(v)
        elif isinstance(x, list):
            for v in x:
                walk(v)
    for f in LOGS.get(name, []):
        try:
            walk(json.load(open(os.path.join(ROOT, f), encoding='utf-8')))
        except (OSError, ValueError):
            pass
    return found


def skip_reason(name):
    """Why this channel must not post in this run (None = go): posted in the last 3 h, or already 1 today (IST)."""
    import datetime as dt
    now = dt.datetime.now(dt.timezone.utc)
    ts = [t for t in post_times(name) if t <= now]
    if any(now - t < dt.timedelta(hours=3) for t in ts):
        return 'posted in the last 3 hours'
    today = now.astimezone(_ist()).date()
    posts = []  # one post = its Instagram and YouTube times together: times within 30 minutes count once
    for t in sorted(t for t in ts if t.astimezone(_ist()).date() == today):
        if not posts or t - posts[-1] > dt.timedelta(minutes=30):
            posts.append(t)
    if len(posts) >= MAX_PER_DAY:
        return f'already {MAX_PER_DAY} posts today'
    return None


def post(dry=False):
    out, threads, results = {}, [], {}
    env = run.read_env()
    for name in run.CHANNELS:
        if not dry:
            slot = due_now(name)
            if not slot:
                print(f'{name}: no slot now (times {", ".join(channel_times(name))} IST)')
                continue
            why = skip_reason(name)
            if why:
                print(f'{name}: {slot} slot skipped, {why}')
                continue
            print(f'{name}: posting the {slot} IST slot')
        if os.environ.get('GITHUB_ACTIONS') == 'true':
            needed = set(run.CHANNELS[name].get('needs', []))
            for _, _, mapping, _ in run.CHANNELS[name]['steps']:
                needed.update(mapping.values())
            missing = sorted(k for k in needed if not env.get(k))
            if missing:
                print(f'::error::{name}: missing repository secrets: {", ".join(missing)}')
                results[name] = 1
                continue
        path = os.path.join(ROOT, f'.ci-{name}.log')
        out[name] = path

        def job(name=name, path=path):
            with open(path, 'w', encoding='utf-8') as f:
                try:
                    results[name] = run.run_channel(name, dry=dry, out=f)
                except Exception as exc:
                    print(f'{name}: {type(exc).__name__}', file=f)
                    results[name] = 1
        t = threading.Thread(target=job)
        t.start()
        threads.append(t)
    for t in threads:
        t.join()
    for name, path in out.items():
        print(f'\n==================== {name}: {run.CHANNELS[name]["what"]}')
        print(open(path, encoding='utf-8').read())
        os.remove(path)
    if not dry:
        save_logs()
    if any(results.values()):
        sys.exit(1)


def save_logs():
    """Commit the posted logs (only files already in the repo) and push them with the job token."""
    sh('git', 'config', 'user.name', 'reel-bot')
    sh('git', 'config', 'user.email', 'reel-bot@users.noreply.gitlab.com')
    records = sorted({f for files in LOGS.values() for f in files} | {'couch_youtube_posted.json'})
    sh('git', 'add', '--', *records)
    if sh('git', 'diff', '--cached', '--quiet', check=False).returncode == 0:
        print('nothing new to record')
        return
    # Keep the locally observed IDs before trying to rebase. Upload recovery files
    # if a conflict happens, so successful external uploads are never forgotten.
    import shutil
    recovery = os.path.join(ROOT, '.posting-recovery')
    for f in records:
        source, dest = os.path.join(ROOT, f), os.path.join(recovery, f)
        if os.path.isfile(source):
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            shutil.copy2(source, dest)
    sh('git', 'commit', '-q', '-m', 'Posted reels [skip ci]')
    if os.environ.get('GITHUB_ACTIONS') == 'true':
        url = 'origin'
        branch = os.environ.get('GITHUB_REF_NAME', 'main')
    else:
        url = f"https://gitlab-ci-token:{os.environ['CI_JOB_TOKEN']}@{os.environ['CI_SERVER_HOST']}/{os.environ['CI_PROJECT_PATH']}.git"
        branch = os.environ.get('CI_COMMIT_BRANCH') or os.environ.get('CI_DEFAULT_BRANCH', 'main')
    for i in range(5):
        result = sh('git', 'pull', '-q', '--rebase', url, branch, check=False)
        if result.returncode != 0:
            conflicts = sh('git', 'diff', '--name-only', '--diff-filter=U', check=False).stdout.strip()
            if conflicts:
                print('Conflicting posting records:', conflicts)
            sh('git', 'rebase', '--abort', check=False)
            sys.exit('could not rebase posted logs safely; preserved local posting records for reconciliation')
        if sh('git', 'push', '-q', url, f'HEAD:{branch}', check=False).returncode == 0:
            print('posted logs saved')
            return
    sys.exit('could not save the posted logs; reconcile external posts before retrying')


def refresh():
    import requests
    api = os.environ.get('GITLAB_API_TOKEN')
    base = f"{os.environ['CI_API_V4_URL']}/projects/{os.environ['CI_PROJECT_ID']}/variables/"
    for key in run.REFRESH:
        tok = os.environ.get(key)
        if not tok:
            print(f'{key}: not set, skipped')
            continue
        r = requests.get('https://graph.instagram.com/refresh_access_token', params={'grant_type': 'ig_refresh_token', 'access_token': tok}, timeout=60)
        new = r.json().get('access_token') if r.ok else None
        if not new:
            print(f'{key}: renewal FAILED ({r.status_code})')
            continue
        if not api:
            print(f'{key}: renewed with Instagram but NOT saved (add a GITLAB_API_TOKEN variable)')
            continue
        s = requests.put(base + urllib.parse.quote(key), headers={'PRIVATE-TOKEN': api}, data={'value': new, 'masked': 'true', 'protected': 'true'}, timeout=60)
        print(f'{key}: renewed and saved' if s.ok else f'{key}: renewed but saving failed ({s.status_code})')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'post':
        post()
    elif cmd == 'dry-run':
        post(dry=True)
    elif cmd == 'refresh':
        refresh()
    else:
        sys.exit(__doc__)
