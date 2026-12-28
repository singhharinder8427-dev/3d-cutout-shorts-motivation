#!/usr/bin/env python3
"""The save lock (user, 27 Dec 2026, Standing Order 32): only code goes to GitHub, and only this channel. Standard library only.
    python3 tools/channels.py commit   what is about to be committed (runs by itself: tools/hooks/)
    python3 tools/channels.py all      the whole repository
    python3 tools/channels.py list     the films"""
import os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); FILM = ('.mp4', '.mov', '.webm', '.mkv', '.avi', '.m4v'); BIG = 20e6
def git(*a):
    r = subprocess.run(['git', '-C', ROOT, '-c', 'core.quotepath=off', *a], capture_output=True, text=True); return r.stdout if r.returncode == 0 else ''
def judge(files):
    bad = [f'a finished film may not go to GitHub, only its code: {p}' for p in files if p.lower().endswith(FILM)]
    bad += [f'too big for GitHub: {p}' for p in files if int(git('cat-file', '-s', f':{p}') or 0) > BIG]
    bad += [f'{v} belongs to no channel: put "motivation" into its channel.txt' for v in sorted({'/'.join(p.split('/')[:2]) for p in files if re.match(r'videos/[^/]+/', p)}) if git('show', f':{v}/channel.txt').strip() != 'motivation']
    return bad + [f'another channel has no place here: {p}' for p in files if re.match(r'(channels|brand)/(?!motivation/)', p)]
a = sys.argv[1] if len(sys.argv) > 1 else ''
if a == 'list': print('\n'.join(sorted({p.split('/')[1] for p in git('ls-files', 'videos').split('\n') if p.count('/') > 1}))); sys.exit()
if a not in ('commit', 'all'): sys.exit(__doc__)
bad = judge([p for p in (git('diff', '--cached', '--name-only', '--diff-filter=ACMR') if a == 'commit' else git('ls-files')).split('\n') if p])
print('CHANNELS: ' + ('STOPPED (Standing Order 32)\n  ' + '\n  '.join(bad) if bad else 'clean')); sys.exit(1 if bad else 0)
