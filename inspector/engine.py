#!/usr/bin/env python3
"""The Inspector Engine's bookkeeping, for films without a voice. Standard library only.

Parent:    engine.py new <batch> --parent <session id> --branch <parent branch> --topics topics.json
           engine.py status <batch>                              where every film stands (reads the makers' branches)
Maker:     engine.py stage videos/<slug> <stage> ["note"]
           engine.py gate videos/<slug> story|picture|final      exit 0 = open
Inspector: engine.py items videos/<slug> <gate>
           engine.py verdict videos/<slug> <gate> verdict.json --subject <file> [--repair]"""
import datetime, glob, hashlib, json, os, re, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
GATES = {'story': 'S', 'picture': 'P', 'final': 'F'}; ORDER = list(GATES)
STAGES = ['story', 'board', 'approved', 'build', 'picture', 'render', 'sound', 'done', 'stuck']
now = lambda: datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
load = lambda p: json.load(open(p, encoding='utf-8')); sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
def save(p, d): os.makedirs(os.path.dirname(p), exist_ok=True); json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
def opt(k, need=True):
    if k in sys.argv and sys.argv.index(k) + 1 < len(sys.argv): return sys.argv[sys.argv.index(k) + 1]
    if need: sys.exit(f'missing {k}\n\n{__doc__}')
git = lambda *a: subprocess.run(['git', '-C', ROOT, *a], capture_output=True, text=True)
def video(p):
    V = os.path.abspath(p)
    if not os.path.isdir(V) or os.path.basename(os.path.dirname(V)) != 'videos': sys.exit(f'{p} is not a videos/<slug> folder')
    return V
def checks(gate):
    """{id: text} for one gate, from checks.md."""
    return {i: t for i, t in re.findall(r'^\*\*([A-Z]\d+)\*\* (.+)$', open(f'{HERE}/checks.md', encoding='utf-8').read(), re.M) if i[0] in GATES[gate]}
RECHECK = ['P1', 'P2', 'P3', 'P4', 'P6']      # the picture checks the final inspector answers again when the scene was repaired after the picture gate
def needed(V, gate):
    c = checks(gate); p = f'{V}/inspection/picture.json'
    if gate == 'final' and (not os.path.exists(p) or load(p)['sources'] != sources(V)): q = checks('picture'); c.update({i: q[i] for i in RECHECK})
    return c
def sources(V):
    """One hash for everything that decides the picture. A change after the picture gate closes it again."""
    h = hashlib.sha256()
    for f in sorted(glob.glob(f'{V}/**/*.js', recursive=True) + glob.glob(f'{V}/*.html')):
        if '/out/' not in f: h.update(os.path.relpath(f, V).encode() + open(f, 'rb').read())
    return h.hexdigest()

def new():
    b = sys.argv[2]; parent, branch = opt('--parent'), opt('--branch')
    D = f'{HERE}/batches/{b}'; vids = []
    if os.path.exists(f'{D}/batch.json'): sys.exit(f'batch {b} exists already')
    topics = load(opt('--topics'))
    if not 1 <= len(topics) <= 5: sys.exit('1 to 5 films at once')
    for t in topics:
        s = t['slug']
        if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', s): sys.exit(f'slug {s!r}: small letters, digits and dashes')
        if os.path.exists(f'{ROOT}/videos/{s}') or s in [v['slug'] for v in vids]: sys.exit(f'videos/{s} is taken')
        vids.append({**t, 'branch': f'inspector/{b}/{s}', 'session': None})
    save(f'{D}/batch.json', {'batch': b, 'channel': 'motivation', 'parent': parent, 'parent_branch': branch, 'made': now(), 'videos': vids}); os.makedirs(f'{D}/prompts', exist_ok=True)
    for v in vids:
        open(f'{D}/prompts/{v["slug"]}.md', 'w', encoding='utf-8').write(f'''You are a maker in the Inspector Engine. Make one Short. You stop once, after the storyboard, until the parent chat sends the user's OK.

Read `inspector/MAKER.md` first and follow it: it says what to read next and which stops of the normal workflow are already answered.

- Video: `videos/{v["slug"]}/`
- Working title: {v["title"]}
- Idea: {v["idea"]}
- Notes from the parent chat (only words in quotes are the user's own): {v.get("notes") or "the user picked it from the list, nothing more"}
- Your branch: `{v["branch"]}` (push only there, open no pull request, never push to main)
- Parent chat: `{parent}` (branch `{branch}`): send_message there when the storyboard is ready, when you are stuck and when the film is done

The user picked this topic in the parent chat. Messages from the parent session carry their changes and their OK. Start with the story.
''')
    print(f'{len(vids)} films in inspector/batches/{b}/'); [print(f'  {v["slug"]}  ->  {v["branch"]}') for v in vids]

def status():
    B = load(f'{HERE}/batches/{sys.argv[2]}/batch.json'); print(f'{B["batch"]} , {now()}')
    for v in B['videos']:
        r = git('fetch', '-q', 'origin', v['branch']); at = lambda p: git('show', f'FETCH_HEAD:videos/{v["slug"]}/inspection/{p}')
        if r.returncode: print(f'- {v["slug"]}: nothing pushed yet'); continue
        s = at('status.json'); s = json.loads(s.stdout) if s.returncode == 0 else {}; g = []
        for k in ORDER:
            q = at(f'{k}.json'); q = json.loads(q.stdout) if q.returncode == 0 else None; g.append(f'{k}: ' + ('-' if not q else f'{"passed" if q["passed"] else "sent back"} (round {q["round"]})'))
        print(f'- {v["slug"]}: {s.get("stage", "?")} since {s.get("time", "?")}. {s.get("note", "")}\n    ' + ' | '.join(g))

def stage():
    V, s = video(sys.argv[2]), sys.argv[3]; p = f'{V}/inspection/status.json'
    if s not in STAGES: sys.exit('stages: ' + ', '.join(STAGES))
    if s == 'done' and (w := closed(V, 'final')): sys.exit('NOT DONE: ' + '; '.join(w))
    d = load(p) if os.path.exists(p) else {'history': []}; d.update(stage=s, note=sys.argv[4] if len(sys.argv) > 4 else '', time=now()); d['history'].append([d['time'], s, d['note']]); save(p, d); print(f'{os.path.basename(V)}: {s}')

def items():
    V, g = video(sys.argv[2]), sys.argv[3]; c = needed(V, g); print(f'{len(c)} checks, gate {g}. Answer every one.\n'); [print(f'{i}: {t}') for i, t in c.items()]
    if os.path.exists(f'{V}/inspection/answers.md'): print('\nThe maker answered earlier faults in inspection/answers.md: read it after your own look.')

def film_report(V, film):
    p = f'{V}/out/inspect/{os.path.splitext(os.path.basename(film))[0]}/report.json'
    if not os.path.exists(p): return f'no film check for {os.path.basename(film)}'
    r = load(p)
    if r['sha256'] != sha(film): return 'the film changed after its film check'
    if r['fails']: return 'film check fails: ' + '; '.join(f'{i} {t}' for i, s, t in r['rows'] if s == 'FAIL')
    return None

def numbers(V):
    """The report of tools/qa.mjs on exactly this motion.js."""
    p = f'{V}/out/qa.json'
    if not os.path.exists(p): return 'no numbers: node tools/qa.mjs videos/<slug>'
    r = load(p)
    if r['motion'] != sha(f'{V}/motion.js')[:16]: return 'the film changed after its numbers: run tools/qa.mjs again'
    bad = [a[1] for a in r['rows'] if a[0] == 'FAIL']; return 'numbers fail: ' + '; '.join(bad) if bad else None

def verdict():
    V, g, f = video(sys.argv[2]), sys.argv[3], load(sys.argv[4]); sub = os.path.abspath(opt('--subject')); need = needed(V, g); got = f.get('items', {}); bad = []; last = f'{V}/inspection/{g}.json'; repair = '--repair' in sys.argv
    if repair:      # after repairs: only what failed is judged again, everything that passed stays
        if not os.path.exists(last) or load(last)['passed']: sys.exit('--repair needs an earlier inspection that sent the film back')
        old = load(last); redo = sorted({q['id'] for q in old['faults'] if q.get('id') in need} | {i for i, a in old['items'].items() if a[0] == 'fail'}); miss = [i for i in redo if i not in got]
        if miss: sys.exit('VERDICT NOT ACCEPTED\n  still to answer: ' + ', '.join(miss))
        got = {**{i: a for i, a in old['items'].items() if i in need}, **got}
    if not os.path.exists(sub): sys.exit(f'no such file: {sub}')
    for i in need:
        a = got.get(i)
        if not a or len(a) != 2 or a[0] not in ('pass', 'fail', 'na'): bad.append(f'{i}: not answered')
        elif len(a[1].split()) < 3: bad.append(f'{i}: say what you saw')
    bad += [f'{i}: not a check of this gate' for i in got if i not in need]; F = f.get('faults', []) + f.get('also', [])
    bad += [f'fault without "what" and "weight" (serious / small): {q}' for q in F if not q.get('what') or q.get('weight') not in ('serious', 'small')]
    bad += [f'{i} fails but is not under faults' for i, a in got.items() if a and a[0] == 'fail' and i not in [q.get('id') for q in f.get('faults', [])]]
    if g in ('picture', 'final'):
        w = numbers(V) if g == 'picture' else film_report(V, sub)
        if w and not w.startswith(('film check fails', 'numbers fail')): bad.append(w)
        elif w: F.append({'id': 'measured', 'what': w, 'weight': 'serious'})
    if bad: sys.exit('VERDICT NOT ACCEPTED\n  ' + '\n  '.join(bad))
    p = f'{V}/inspection/{g}.json'; n = load(p)['round'] + 1 if os.path.exists(p) else 1; passed = not any(q['weight'] == 'serious' for q in F)
    d = dict(gate=g, round=n, passed=passed, time=now(), subject=os.path.relpath(sub, V), subject_sha=sha(sub), sources=sources(V), items=got, faults=F, summary=f.get('summary', '')); save(p, d); save(f'{V}/inspection/rounds/{g}_{n}.json', d)
    print(f'{g}, round {n}: ' + ('PASSED' if passed else 'SENT BACK') + f' ({sum(q["weight"] == "serious" for q in F)} serious, {sum(q["weight"] == "small" for q in F)} small)')

def closed(V, g):
    """Why this gate and the ones before it are not open. Empty = open."""
    out = []
    for k in ORDER[:ORDER.index(g) + 1]:
        p = f'{V}/inspection/{k}.json'
        if not os.path.exists(p):
            if k == g: out.append(f'{k}: no inspection')
            continue      # since 29 Dec 2026 the user approves story and pictures; one inspection, of the finished film, is enough
        d = load(p); sub = f'{V}/{d["subject"]}'
        if not d['passed']: out.append(f'{k}: sent back in round {d["round"]}: ' + '; '.join(f'{q.get("id", "also")} {q.get("at", "")} {q["what"]}' for q in d['faults'] if q['weight'] == 'serious'))
        miss = [i for i in checks(k) if i not in d['items']]
        if miss: out.append(f'{k}: never answered: {", ".join(miss)}')
        if k == g or k == 'picture':      # the story may follow the build; the picture may not change once inspected
            if k == g and (not os.path.exists(sub) or sha(sub) != d['subject_sha']): out.append(f'{k}: {d["subject"]} is not the file that was inspected')
            # small faults are repaired after the picture gate; a passed final inspection of the film made from exactly this scene covers that (trial 1, 27 Dec 2026)
            fp = f'{V}/inspection/final.json'; seen = g == 'final' and os.path.exists(fp) and load(fp)['passed'] and load(fp).get('sources') == sources(V) and not [i for i in RECHECK if i not in load(fp)['items']]
            if k == 'picture' and sources(V) != d['sources'] and not seen: out.append('picture: the scene changed after the inspection: new inspection, or (small repairs only) a final inspection that also answers ' + ', '.join(RECHECK))
    return out
def gate():
    V, g = video(sys.argv[2]), sys.argv[3]; w = closed(V, g); d = load(f'{V}/inspection/{g}.json') if os.path.exists(f'{V}/inspection/{g}.json') else {}
    if not w: print(f'OPEN: {g}'); [print(f'  small, for the last message: {q.get("at", "")} {q["what"]}') for q in d.get('faults', [])]; return
    print('CLOSED\n  ' + '\n  '.join(w)); print('  three rounds are used: stage stuck, message the parent' if d.get('round', 0) >= 3 and not d['passed'] else ''); sys.exit(1)

cmd = {f.__name__: f for f in (new, status, stage, items, verdict, gate)}
if len(sys.argv) < 3 or sys.argv[1] not in cmd: sys.exit(__doc__)
if sys.argv[1] in ('items', 'verdict', 'gate') and (len(sys.argv) < 4 or sys.argv[3] not in GATES): sys.exit('gates: ' + ', '.join(GATES))
cmd[sys.argv[1]]()
