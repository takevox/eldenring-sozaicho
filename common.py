import json,re,sys,html,csv
from collections import Counter,defaultdict
import os
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'_src','') # 元データの置き場所
from wiki_text import W,secs
RD=json.load(open(S+'wiki/redir.json'))
def nt(t):
    t=html.unescape(t).replace('_',' ').split('#')[0].strip();t=re.sub(r'\s+',' ',t)
    if not t: return ''
    t=t[0].upper()+t[1:]
    return RD.get(t,t).split('#')[0]
def norm(s): return re.sub(r'[^a-z0-9+]+','',html.unescape(s).lower().replace('é','e').replace('’',"'"))
MSG={}
def load():
    ja=json.load(open(S+'dl/msg/ja.json'));en=json.load(open(S+'dl/msg/en.json'))
    for L,m in(('ja',ja),('en',en)):
        for k,v in m.items():
            n=k.split('\\')[-1][:-4];MSG[(L,n)]={int(i):t for i,t in v.items() if t and t!='%null%'}
    import glob
    for f in sorted(glob.glob(S+'dl/dlc/*.xml')):
        x=open(f,encoding='utf-8-sig').read();b=f.split('/')[-1][:-4];L,n,_=b.split('_');L='ja' if L=='jpnJP' else 'en'
        for i,t in re.findall(r'<text id="(-?\d+)">(.*?)</text>',x,re.S):
            t=html.unescape(t)
            if t and t!='%null%': MSG.setdefault((L,n),{}).setdefault(int(i),t)
load()
def M(L,n): return MSG.get((L,n),{})
def rows(f): return list(csv.DictReader(open(S+'er110/'+f+'.csv',encoding='utf-8-sig'),delimiter=';'))
def ibox(x):
    m=re.search(r'\{\{\s*Infobox[ _]([A-Za-z ]+)',x)
    if not m: return None,{}
    i=m.start();d=0;j=i
    while j<len(x):
        if x.startswith('{{',j): d+=1;j+=2;continue
        if x.startswith('}}',j):
            d-=1;j+=2
            if d==0: break
            continue
        j+=1
    b=x[i+2:j-2];p=[];d=0;c=''
    k=0
    while k<len(b):
        if b[k:k+2] in('{{','[['): d+=1;c+=b[k:k+2];k+=2;continue
        if b[k:k+2] in('}}',']]'): d-=1;c+=b[k:k+2];k+=2;continue
        if b[k]=='|' and d==0: p.append(c);c='';k+=1;continue
        c+=b[k];k+=1
    p.append(c);o={}
    for q in p[1:]:
        if '=' in q: a,v=q.split('=',1);o[a.strip().lower()]=v.strip()
    return m[1].strip(),o
def links(x): return [(nt(a),(b or a)) for a,b in re.findall(r'\[\[([^\]|]+)(?:\|([^\]]*))?\]\]',x) if not re.match(r':?(File|Category|ru|de|fr|es|pl|pt-br|it|ko|ja|zh)\s*:',a,re.I)]
def jaof(v):
    v=re.split(r'<br|\n',v or '')[0];v=re.sub(r"<[^>]*>|'''?",'',v);v=re.sub(r'\s*[(（][A-Za-zĀ-ſ].*$','',v);return html.unescape(v).strip()
