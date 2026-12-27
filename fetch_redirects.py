import json,time,re,urllib.request,urllib.parse,sys
from wiki_text import W
T=set()
for x in W.values():
    for m in re.findall(r'\[\[([^\]|#]+)',x):
        m=m.strip().replace('_',' ')
        if m and ':' not in m[:9] and '{' not in m:
            m=m[0].upper()+m[1:]
            if m not in W: T.add(m)
T=sorted(T);print(len(T));o={}
for i in range(0,len(T),50):
    q=dict(action='query',titles='|'.join(T[i:i+50]),redirects=1,format='json',formatversion=2)
    d=json.load(urllib.request.urlopen(urllib.request.Request('https://eldenring.wiki.gg/api.php',data=urllib.parse.urlencode(q).encode(),headers={'User-Agent':'er-item-reader/1.0'}),timeout=40))
    for r in d.get('query',{}).get('redirects',[]): o[r['from']]=r['to']
    time.sleep(.25)
json.dump(o,open('_src/wiki/redir.json','w'));print(len(o),list(o.items())[:8])
