"""Look at public YouTube pages: python3 tools/yt_look.py channel @Name ... | search "words" ...   (Shorts of this month, most viewed first). Slowly: one page a second, or YouTube answers with empty pages."""
import re,json,sys,time,subprocess,urllib.parse
def get(u):
    return subprocess.run(['curl','-s','-m','20','-L','-H','Accept-Language: en-US','-H','Cookie: SOCS=CAI; PREF=hl=en&gl=US',u],capture_output=True,text=True).stdout
def data(h):
    m=re.search(r'var ytInitialData = (\{.*?\});</script>',h,re.S);return json.loads(m.group(1)) if m else None
def walk(o,k):
    if isinstance(o,dict):
        for a,b in o.items():
            if a==k: yield b
            else: yield from walk(b,k)
    elif isinstance(o,list):
        for x in o: yield from walk(x,k)
def num(s):
    m=re.search(r'([\d.,]+)\s*(K|M|B|thousand|million|billion)?',s or '');
    if not m: return 0
    return int(float(m.group(1).replace(',',''))*{'K':1e3,'thousand':1e3,'M':1e6,'million':1e6,'B':1e9,'billion':1e9}.get(m.group(2),1))
def sh(d):
    r={}
    for s in walk(d,'shortsLockupViewModel'):
        m=re.match(r'(.*), ([\d.,]+ ?(?:thousand|million|billion)?) views',s.get('accessibilityText',''),re.S);i=s['entityId'][-11:]
        if m: r[i]=(num(m.group(2)),m.group(1),i,'','')
    for s in walk(d,'videoRenderer'):
        t=''.join(x['text'] for x in s['title'].get('runs',[]));v=num((s.get('viewCountText')or{}).get('simpleText',''));o=''.join(x['text'] for x in (s.get('ownerText')or{}).get('runs',[]));r[s['videoId']]=(v,t,s['videoId'],o,(s.get('publishedTimeText')or{}).get('simpleText','')+' '+(s.get('lengthText')or{}).get('simpleText',''))
    return list(r.values())
for a in sys.argv[2:]:
    u=f'https://www.youtube.com/{a}/shorts' if sys.argv[1]=='channel' else 'https://www.youtube.com/results?search_query='+urllib.parse.quote_plus(a)+'&sp=EgQIBBAJ'
    d=data(get(u));r=sorted(sh(d),reverse=True) if d else [];print('##',a,len(r),'films, middle one',f'{r[len(r)//2][0]:,}' if r else '-')
    for x in r[:15]:print(f'  {x[0]:>11,} {x[1][:95]} {x[2]}')
    time.sleep(1)
