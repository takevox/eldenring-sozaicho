import os
import json,re
W=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'_src','wiki/pages.json')))
def secs(x):
    o={};k='';b=[]
    for l in x.split('\n'):
        m=re.match(r'^(={2,4})(.*?)\1\s*$',l.strip())
        if m and len(m[1])==2: o[k]='\n'.join(b);k=re.sub(r'\[\[File:[^\]]*\]\]','',m[2]).strip();b=[]
        else: b.append(l)
    o[k]='\n'.join(b);return o
