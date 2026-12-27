# 使い方: python3 fetch_wiki.py _src/wiki/pages.json
import json,time,urllib.request,urllib.parse,sys
A='https://eldenring.wiki.gg/api.php';out={};c={}
t0=time.time();n=0
while True:
    q=dict(action='query',generator='allpages',gapnamespace=0,gaplimit=50,gapfilterredir='nonredirects',prop='revisions',rvprop='content',rvslots='main',format='json',formatversion=2,maxlag=5);q.update(c)
    for k in range(5):
        try:
            r=urllib.request.Request(A+'?'+urllib.parse.urlencode(q),headers={'User-Agent':'er-item-reader/1.0'});d=json.load(urllib.request.urlopen(r,timeout=40))
            if 'error' in d: raise Exception(d['error'])
            break
        except Exception as e: print(e,flush=True);time.sleep(5*(k+1))
    for p in d['query']['pages']:
        if p.get('revisions'): out[p['title']]=p['revisions'][0]['slots']['main']['content']
    n+=1
    if n%20==0: json.dump(out,open(sys.argv[1],'w'));print(n,len(out),int(time.time()-t0),flush=True)
    if 'continue' not in d: break
    c=d['continue'];time.sleep(.3)
json.dump(out,open(sys.argv[1],'w'));print('done',len(out),time.time()-t0)
