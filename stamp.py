# 公開する前に実行する。index.html から読むファイルのURLに、中身から作った版の印(?v=)を付ける。
# ブラウザーに残った古い app.css や app.js が、新しい index.html と組み合わさって表示が崩れるのを防ぐ。
import hashlib,os,re
R=os.path.dirname(os.path.abspath(__file__))
h=hashlib.sha256()
for f in ['app.css','app.js']+sorted('data/'+x for x in os.listdir(R+'/data') if x.endswith('.json')): h.update(open(R+'/'+f,'rb').read())
v=h.hexdigest()[:8];p=R+'/index.html';t=open(p,encoding='utf-8').read()
t,n=re.subn(r'(href="app\.css|src="app\.js)(\?v=\w+)?"',lambda m:f'{m[1]}?v={v}"',t);assert n==2
open(p,'w',encoding='utf-8').write(t);print(v)
