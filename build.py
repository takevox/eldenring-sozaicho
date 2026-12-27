# データを作り直すスクリプト。元データを _src/ に置いて、 python3 build.py を実行する。公開する前には python3 stamp.py も実行する。
#   _src/er110/     ERDB の本編のデータ(CSV)
#   _src/dl/msg/    elden-ring-data/msg の ja.json と en.json
#   _src/dl/dlc/    Impaler's Archive のDLCの文章(日本語と英語のXML)
#   _src/dl/reg.js  Elden Ring Weapon Calculator の武器データ
#   _src/wiki/      Elden Ring Wiki の本文(pages.json)と転送の一覧(redir.json)。
#                   wiki.gg の規約は自動での収集を禁じているので、取得のスクリプトは置かない。新しく集める時は、先に運営者の許可を得る
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'build_items.py')).read())
EFX=json.load(open(os.path.join(os.path.dirname(OUT[:-1]),'effects.json')))
print('\n=== stage2')
nn={norm(e):M('ja','NpcName').get(i) for i,e in M('en','NpcName').items()}
for i,e in ge.items():
    m=re.match(r"(.+?) Ashes$",e)
    if m and gj.get(i,'').endswith('の遺灰'): nn.setdefault(norm(m[1]),gj[i][:-3])
EJ={'Abductor Virgin':'誘いの乙女人形','Albinauric Archer':'しろがねの射手','Ancestral Follower Warrior':'祖霊の民の戦士','Ancient Dragon':'古竜','Banished Knight':'失地騎士','Ballista':'バリスタ','Basilisk':'バジリスク','Bear':'クマ','Battlemage':'戦魔術師','Beastman of Farum Azula/Cleaver':'ファルム・アズラの獣人(大鉈)','Beastman of Farum Azula/Curved Sword':'ファルム・アズラの獣人(曲剣)','Beastman of Farum Azula/Clergyman':'ファルム・アズラの獣人(司祭)','Blackflame Monk':'黒炎僧兵','Bloodfiend':'血鬼','Boar':'イノシシ','Crab':'カニ','Commoner':'民','Cuckoo Knight':'カッコウ騎士','Demi-Human Queen':'亜人の女王','Demi-Human Swordsman':'亜人の剣士','Deer':'シカ','Divine Beast Warrior':'神獣戦士','Divine Bird Warrior':'神鳥の戦士','Eagle':'ワシ','Fallen Hawk Soldier':'落ちた鷹の兵士','Fire Prelate':'火の司教','First-Generation Albinauric':'しろがね人(第一世代)','Second-Generation Albinauric':'しろがね人(第二世代)','Giant Skeleton':'巨大な骸骨','Giant Crow':'巨大カラス','Giant Land Octopus':'大陸ダコ','Land Octopus':'陸ダコ','Giant Dog':'巨大犬','Godrick Knight':'ゴドリック騎士','Godrick Foot Soldier':'ゴドリックの一般兵','Golem Smith':'鍛冶ゴーレム','Great Dragonfly':'大トンボ','Guardian':'守人','Haligtree Foot Soldier':'聖樹の一般兵','Guilty':'罪人','Hippopotamus':'カバ','Horse':'馬','Imp':'インプ','Leyndell Foot Soldier':'ローデイルの一般兵','Leyndell Knight':'ローデイル騎士','Living Jar':'生きた壺','Man-Bat':'人蝙蝠','Mausoleum Foot Soldier':'霊廟の一般兵','Mausoleum Knight':'霊廟騎士','Miner':'坑夫','Noble Page':'貴人の従者','Owl':'フクロウ','Perfumer':'調香師','Ram':'ヒツジ','Radahn Foot Soldier':'ラダーンの一般兵','Raya Lucaria Foot Soldier':'レアルカリアの一般兵','Redmane Knight':'赤獅子騎士','Scarab':'スカラベ','Skeleton':'骸骨','Stray':'野犬','Turtle':'カメ','Wolf':'オオカミ','Spirit Eel':'霊ウナギ','Springhare':'トビウサギ','Snake Snail':'蛇カタツムリ','Demi-Human':'亜人','Small Demi-Human':'小さな亜人','Exile Soldier':'流刑兵','Idus Knight':'イデスの騎士','Messmer Foot Soldier':'メスメルの一般兵','Knight Leontiel':'騎士レオティエル'}
MNM={}
EJ.update({'Stormhawk':'嵐鷹','Jolán, Swordhand of Night':'夜の剣士、ヨラーン','Sanguine Noble (Invader)':'血の貴族(侵入者)','Miquella of the Haligtree':'聖樹のミケラ','Great Jar':'大壺','Lamprey':'ヤツメウナギ','Mule':'ラバ','Hornsent (NPC)':'角人'})
def cname(t):
    m=re.match(r'(\w+ Merchant) \((.+)\)$',t)
    if m: return SNM[m[1]]+'('+MPL[m[2]]+')'
    b=B.get(t,(0,{}))[1];x=EJ.get(t) or nn.get(norm(t))
    if x: return x
    x=jaof(b.get('japanese'))
    if x: return x
    return None
MO=[];MX={}
def enemy(t):
    if t in MX: return MX[t]
    b=B.get(t,('',{}))
    if not b[0] or b[0].lower() not in('enemy','boss','character') : return None
    if t in('Templates',): return None
    x=cname(t);o={'n':x or t,'e':t}
    if not x:o['x']=1
    if b[0]=='Boss' or re.search(r'\[\[boss(es)?\]?\]|boss',W[t][:2500],re.I) and b[0]!='Character': o['b']=1
    h=[]
    for a,_ in links(b[1].get('location','')):
        if a in PX and PX[a] not in h: h.append(PX[a])
    o['h']=h
    if isdlc(t): o['dl']=1
    MX[t]=len(MO);MO.append(o);return MX[t]
SNM={'Nomadic Merchant':'放浪の民の商人','Isolated Merchant':'隠遁商人','Hermit Merchant':'世を捨てた商人'}
MPL={'Eastern Limgrave':'リムグレイブ東','Western Limgrave':'リムグレイブ西','Northern Limgrave':'リムグレイブ北','Weeping Peninsula':'啜り泣きの半島','Liurnia Lake Shore':'リエーニエ南','Northern Liurnia':'リエーニエ北','Liurnia of the Lakes':'レアルカリア付近','Southern Caelid':'ケイリッド南','Caelid Highway North':'ケイリッド街道北','Forest-Spanning Greatbridge':'アルター高原','Mt. Gelmir':'ゲルミア火山','Capital Outskirts':'王都、外廓','Mountaintops of the Giants':'巨人たちの山嶺','Ainsel River':'エインセル河','Dragonbarrow':'竜塚'}
BUY={};GRR={}
for t_ in sorted(PX,key=lambda t:FI[PX[t]]['t']==0):
    for g_ in re.findall(r"([A-Z][\w'’ ,\-]{4,40}?)\s+\[*[Ss]ites? of [Gg]race",re.sub(r'\[\[[^\]|]*\||\[\[|\]\]','',W.get(t_,''))): GRR.setdefault(g_.lower(),FI[PX[t_]]['r'])
SRC=defaultdict(lambda:{'l':[],'m':[],'q':[]})
# 敵ページのドロップ表
for t,(k,b) in B.items():
    if not k or k.lower() not in('enemy','boss'): continue
    s=secs(W[t]);body='\n'.join(v for a,v in s.items() if 'Drop' in a)
    got={}
    for m in re.finditer(r'\{\{Drops table\|row(.*?)\n\}\}',body,re.S):
        q=dict((a.strip(),c.strip()) for a,c in(x.split('=',1) for x in re.split(r'\n\s*\|',m[1]) if '=' in x))
        for a,_ in links(q.get('name','')):
            i=iid(a)
            if i: got.setdefault(i,[num(q.get('drop rate')),num(q.get('quantity')) or 1])
    for row in re.split(r'\n\|-',body):
        c=re.split(r'\n\|(?!\})|\|\|',row);c=[x for x in c if x.strip()]
        L_=links(row)
        if '%' in row and L_:
            i=None
            for a,_ in L_:
                i=iid(a)
                if i: break
            p=re.search(r'([\d.]+)\s*%',row);n=re.search(r'\]\]\s*[x×]\s*(\d+)',row)
            if i and p and i not in got: got[i]=[float(p[1]),int(n[1]) if n else 1]
    for a,_ in links(b.get('drops','')):
        i=iid(a)
        if i and i not in got: got[i]=[None,1]
    for i,(p,n) in got.items():
        if p==int(p or 0) and p is not None:p=int(p)
        SRC[i]['m'].append([enemy(t),p,n])
# 店
QU=[];QX={};SP_={}
SHJ={'West Limgrave':'リムグレイブ西','East Limgrave':'リムグレイブ東','North Limgrave':'リムグレイブ北','Morne':'モーンの城付近','South Liurnia':'リエーニエ南','North Liurnia':'リエーニエ北','Raya Lucaria':'レアルカリア付近','South Caelid':'ケイリッド南','Caelid Highway North':'ケイリッド街道北','Altus':'アルター高原','Mt. Gelmir':'ゲルミア火山','Mountaintops':'巨人たちの山嶺','Dragonbarrow':'竜塚','Weeping Peninsula':'啜り泣きの半島','Capital Outskirts':'王都、外廓','Ainsel River':'エインセル河','Siofra River':'シーフラ河','Mohgwyn':'モーグウィン王朝'}
SNM={'Nomadic Merchant':'放浪の民の商人','Isolated Merchant':'隠遁商人','Hermit Merchant':'世を捨てた商人','Abandoned Merchant':'取り残された商人','Imprisoned Merchant':'囚われた商人',"Kalé":'放浪商人カーレ','Church of Dragon Communion':'竜餐の祭壇',"Sellen":'魔術師セレン','Patches':'「不屈の」パッチ','D':'死に生きる者を狩る者、D','Bernahl':'背律者ベルナール','Gostoc':'門衛ゴストーク','Rogier':'魔術師ロジェール','Twin Maiden Husks':'双子の老婆','Corhyn':'聖職者コリン','Enia':'指読みエンヤ','Thops':'魔術師トープス','Miriel':'ミリエル','Blackguard':'狼藉者','Iji':'軍師イジー','Pidia':'召使いピディ','Seluvis':'魔術教授セルブス','Moore':'ムーア','Thiollier':'ティエリエ','Ymir':'ユミル卿'}
SLOC={"Kalé":'Church of Elleh','Church of Dragon Communion':'Church of Dragon Communion','Sellen':'Waypoint Ruins','Patches':'Murkwater Cave','D':'Roundtable Hold','Bernahl':"Warmaster's Shack",'Gostoc':'Stormveil Castle','Rogier':'Roundtable Hold','Twin Maiden Husks':'Roundtable Hold','Corhyn':'Roundtable Hold','Enia':'Roundtable Hold','Thops':'Church of Irith','Miriel':'Church of Vows','Blackguard':'Boilprawn Shack','Iji':'Kingsrealm Ruins','Pidia':'Caria Manor','Seluvis':"Seluvis's Rise",'Moore':"Miquella's Cross (Main Gate)",'Thiollier':"Miquella's Cross (Pillar Path)",'Ymir':'Cathedral of Manus Metyr'}
PLX={'West Limgrave':'Coastal Cave','East Limgrave':'Limgrave','North Limgrave':'Limgrave','Morne':'Weeping Peninsula','South Liurnia':'Liurnia of the Lakes','North Liurnia':'Liurnia of the Lakes','Raya Lucaria':'Liurnia of the Lakes','South Caelid':'Caelid','Caelid Highway North':'Caelid','Altus':'Altus Plateau','Mt. Gelmir':'Mt. Gelmir','Mountaintops':'Mountaintops of the Giants','Dragonbarrow':"Isolated Merchant's Shack (Dragonbarrow)",'Weeping Peninsula':"Isolated Merchant's Shack (Weeping Peninsula)",'Capital Outskirts':"Hermit Merchant's Shack",'Ainsel River':'Ainsel River','Siofra River':'Siofra River','Mohgwyn':'Mohgwyn Dynasty Mausoleum'}
x=W['Merchant & Instructor Inventories'];tr=0
npcja={}
for a,b_ in re.findall(r"<section begin=\"(.*?)\"\s*/?>(.*?)<section end",x,re.S):
    if 'MERCHANT' in a: continue
    s=re.sub(r"'s? .*Inventory$|'s Inventory$",'',a);m=re.match(r"(.+?) \((.+)\)",a);who=m[1] if m else re.split(r"'s? (?:\d|Alt|Rem|Equip|Inv)",a)[0]
    plc=m[2] if m else None
    key=who+(plc or '')
    if key not in QX:
        cp=links(re.search(r'\|\+(.*)',b_)[1]);wt=cp[0][0] if cp else who;ja=(None if plc or who.startswith('Church') else nn.get(norm(wt))) or SNM.get(who) or who
        o={'n':ja+(f'({SHJ[plc]})' if plc else ''),'e':(wt if not plc else who+f' ({plc})'),'p':PX.get(PLX.get(plc) if plc else SLOC.get(who))}
        if wt in W and isdlc(wt): o['dl']=1
        QX[key]=len(QU);QU.append(o)
        print(key,'->',ja,'|',nn.get(norm(wt)),'|',wt, '|',o['p'] is not None)
    rem=None;left=0
    for row in re.split(r'\n\|-',b_)[1:]:
        L_=[l for l in links(row)]
        ids=[(l,iid(l[0])) for l in L_];ids=[q for q in ids if q[1]]
        if not ids: continue
        i=ids[0][1];st=re.search(r'text-align:\s*center"?\s*\|\s*([^\n|]+)',row);st=clean(st[1]) if st else '1'
        st=-1 if '∞' in st or 'infin' in st.lower() else num(st) or 1
        pr=re.search(r'\{\{R\}\}.*?>\s*([\d,]+)',row);cur=None
        rr=[q[1] for q in ids if I[q[1]]['k']=='追憶' and q[1]!=i]
        if 'Remembrance' in a:
            if rr: rem=rr[0]
            if rem:
                I[i].setdefault('R',[]).insert(0,{'t':'追憶と交換','m':[[rem,1]],'rn':num(pr[1]) if pr else None});tr+=1
        pv=num(pr[1]) if pr else None
        if not pr:
            c=[q[1] for q in ids[1:]]
            z=re.search(r'>\s*([\d,]+)\s*</span>',row) or re.search(r'\|\s*(?:\[\[File:[^\]]*\]\]|\s|\{\{[^}]*\}\})*<span[^>]*>\s*([\d,]+)',row)
            pv=num(z[1]) if z else None
            if 'Heart' in row and iid('Dragon Heart'): cur=iid('Dragon Heart')
            if not pv: continue
        if 'Remembrance' in a: continue
        e=[QX[key],pv,st];
        if cur: e.append(cur)
        if not any(q[0]==e[0] for q in SRC[i]['q']): SRC[i]['q'].append(e)
print('trade',tr,'shops',len(QU))
for d in D: # 交換は同じものを1つに
    if d.get('R'):
        s=set();d['R']=[r for r in d['R'] if not(json.dumps(r,sort_keys=True) in s or s.add(json.dumps(r,sort_keys=True)))]
# 場所(本文から種類・場所・目印だけを取り出す)
gr={}
for i,e in M('en','PlaceName').items():
    j=M('ja','PlaceName').get(i)
    if j and len(e)>5: gr.setdefault(e.lower().replace("’","'"),j.replace('\n',''))
KIND=[('宝箱',r'\bchest'),('スカラベ',r'scarab'),('遺体',r'\bcorpse|\bbod(y|ies)\b|hanging'),('採取',r'harvest|gather|\bgrow|bush|plant|foraged|picked'),('敵',r'\bdrop|defeat|\bkill|slay|dropped'),('イベント',r'\bquest|given|reward|complet|speak|talk|receive|obtained from|exchange|trade')]
def kindof(s,h):
    for n,r in KIND:
        if re.search(r,s,re.I): return n
    if re.search('drop',h,re.I): return '敵'
    if re.search('quest|reward',h,re.I): return 'イベント'
    return '拾う'
PT_=[(FI[PX[t]]['t']==0,t,W.get(t,'').lower().replace('’',"'")) for t in PX];PT_.sort()
for g_ in gr:
    if g_ not in GRR and len(g_)>9:
        for z,t,x_ in PT_:
            if g_+' site' in x_ or "'"+g_+"'" in x_ or '* '+g_ in x_ or '|'+g_ in x_: GRR[g_]=FI[PX[t]]['r'];break
print('GRR',len(GRR),len(gr))
nl=0
SETP={}
for t,(k,b) in B.items():
    if t.endswith(' Set') and W[t].count('[[')>3:
        for a,_ in links(W[t]):
            if a in B and B[a][0]=='Armor': SETP.setdefault(a,t)
CLS={'Vagabond':'放浪騎士','Warrior':'剣士','Hero':'勇者','Bandit':'盗賊','Astrologer':'星見','Prophet':'預言者','Samurai':'侍','Prisoner':'囚人','Confessor':'密使','Wretch':'素寒貧'}
for d in D:
    t=d.get('w_')
    if not t: continue
    s=next((v for a,v in secs(W[t]).items() if re.match(r'Acquisition|Location|Where',a)),'')
    if d['id'][0]=='p' and len(re.sub(r'\s','',s))<12 and t in SETP: s=next((v for a,v in secs(W[SETP[t]]).items() if re.match(r'Acquisition|Location|Where',a)),'')
    for l in s.split('\n'):
        if re.search(r'start|Origin|equipped',l,re.I):
            for a,b1 in re.findall(r'\[\[([^\]|]+)(?:\|([^\]]*))?\]\]',l):
                if a in CLS and CLS[a] not in d.setdefault('ori',[]): d['ori'].append(CLS[a])
    if d.get('ori')==[]: d.pop('ori')
    if not s.strip():
        s=B[t][1].get('obtained','').replace('<br/>','\n').replace('<br>','\n').replace('<br />','\n')
    s=re.sub(r'<!--.*?-->','',s,flags=re.S);s=re.sub(r'\{\{(?:SOTE|SotE|TP|R)[^}]*\}\}','',s);s=re.sub(r'<ref.*?(/>|</ref>)','',s,flags=re.S)
    if '{{#lst' in s and len(s)<200: s=''
    head='';hp=None;stack={};pend=None;out=[]
    for l in s.split('\n'):
        q=l.strip()
        if not q or q.startswith(('{|','|','!','<gallery','[[File')): continue
        m=re.match(r"^(=+.*=+|(?:<u>)?'''.*?'''(?:</u>)?:?)",q)
        dep=len(re.match(r'\**',q)[0]);pls=[a for a,_ in links(q) if a in PX]
        if m and not dep:
            head=re.sub(r"[=':]|<[^>]*>",'',m[1]);hp=pls[0] if pls else None;stack={}
            rest=q[len(m[0]):]
            if hp and len(re.sub(r'\[\[.*?\]\]|<[^>]*>|[()\s/&,]','',rest))<4: pend=(hp,head); 
            else:
                if len(re.sub(r"\[\[.*?\]\]|<[^>]*>|[()\s/&,]",'',rest))>12: dep=1;q=rest
                else: continue
            if q!=rest: 
                if not re.search('Purchase|Merchant|Starting|Equipped|Origin|Keepsake|Craft|Trade',head): out.append([hp,head,'',0])
                continue
        pm=re.search(r'([\d,]{2,7})\s*(?:\[\[)?(?:\w+\|)?[Rr]unes?',q)
        if pm and re.search(r'purchas|\bsold\b|\bbuy|\bsells?\b',q,re.I) and not re.search('resold|sold to',q,re.I): BUY.setdefault(d['id'],[]).append((int(pm[1].replace(',','')),[a for a,_ in links(q)]))
        if re.search(r'purchas|sold (by|for|in)|\bbuy|merchants?$',q,re.I) and not re.search('dropp|chest|found|loot',q,re.I): continue
        if re.search('Purchase|Merchant|Starting|Equipped|Origin|Keepsake|Craft|Trade',head): continue
        if re.search(r'starting equipment|keepsake|craft(ed|able)|alter(ing|ed)?\b.*garment|starting spell',q,re.I): continue
        ctx=next((stack[k] for k in range(dep-1,-1,-1) if stack.get(k)),None) or hp
        # 地域だけのリンクより、細かい場所を優先
        fine=[p for p in pls if p not in RX or p in('Stormveil Castle','Roundtable Hold')]
        pl_=(fine or pls or [None])[0]
        # 目印: near/beyond の後ろのリンクは場所ではなく目印
        main=None;lm=[]
        for a,b1 in links(q):
            if a not in PX: continue
            pre=re.split(re.escape('[['),q[:q.find('[['+b1) if q.find('[['+b1)>=0 else max(0,q.find(b1))])[-1][-46:]
            if re.search(r'\b(near|north|south|east|west|beyond|toward|towards|outside|behind|above|below|from|past|between|close to|path to|road to|entrance to|leading to|opposite|left of|right of|of)\b[^.\[\]]*$',pre,re.I) and not re.search(r'\b(in|inside|within|at)\s+(the\s+)?$',pre,re.I): lm.append(a)
            elif main is None or(main in RX and a not in RX): main=a
            elif a!=main and a not in RX: lm.append(a)
        if dep==1 and main is None and not hp and lm: main=None
        place=main or ctx or (lm and [REG[FI[PX[lm[0]]]['r']][0]][0]) or None
        if main and ctx and main in RX and ctx not in RX: place=ctx
        txt=re.sub(r'\[\[[^\]|]*\||\[\[|\]\]','',q);nol=re.sub(r'\[\[.*?\]\]',' ',q)
        gm=[]
        for g in re.findall(r"((?:[A-Z][\w'’\-]*|of|the|to|and|in|on|,)(?:\s+(?:[A-Z][\w'’\-]*|of|the|to|and|in|on))*)\s+[Ss]ites? of [Gg]race",txt):
            w=g.split()
            for k in range(len(w)):
                c=' '.join(w[k:]).lower().replace('’',"'")
                if c in gr: gm.append(gr[c]+'|'+' '.join(w[k:]));break
        if place and main is None: # 前の行から引き継いだ場所が、目印の地域と違えば目印を優先する
            rr=[FI[PX[l_]]['r'] for l_ in lm]+[GRR[g_.split('|')[1].lower()] for g_ in gm if g_.split('|')[1].lower() in GRR]
            if rr and FI[PX[place]]['r'] not in rr and REG[rr[0]][0] in PX: place=REG[rr[0]][0]
        if main and main in RX and gm and not lm:
            rr=[GRR[g_.split('|')[1].lower()] for g_ in gm if g_.split('|')[1].lower() in GRR]
        stack[dep]=place
        for k in list(stack):
            if k>dep: del stack[k]
        bare=len(re.sub(r"\[\[.*?\]\]|<[^>]*>|[*()\s/&,'x×\d∞.:-]",'',q))<4
        en_=[enemy(a) for a,_ in links(q) if B.get(a,('',))[0] in('Enemy','Boss','Character')]
        en_=[e for e in en_ if e is not None]
        if any(B[MO[e]['e']][0]=='Character' for e in en_): en_=[e for e in en_ if B[MO[e]['e']][0]!='Character' or re.search(r'(drop\w*( by| from)?|kill\w*|defeat\w*|slay\w*)\s+(the\s+)?(\w+\s)?\[\['+re.escape(MO[e]['e'][:6]),q,re.I)]
        kn=kindof(nol,head);nq=re.match(r'\**\s*\(?[x×]?\s*(\d{1,2})\)?\s*(?:[x×]|\b(?:is|are|can|more|on|in|from)\b)',txt) or re.search(r'\([x×](\d+)\)',txt)
        qty=int(nq[1]) if nq else 1
        if place is None: 
            if en_ and kn=='敵': out.append([None,kn,'',qty,[],[],en_])
            continue
        out.append([place,kn if not bare else('採取' if d['k'] in('植物・虫の素材',) else kindof('',head)),bare,qty,[a for a in lm if a!=place][:3],gm[:2],en_])
        if dep>=2 and len(out)>1 and not any(k==place for k in pls) and out[-1][1]=='拾う' and out[-2][0]==place and not pls and not gm and not en_: out.pop() # 補足だけの行
    # 見出しだけの行は、本文の行があれば消す
    body=[o for o in out if len(o)==7];hd=[o for o in out if len(o)==4]
    for h in hd:
        if h[0] and not any(o[0]==h[0] for o in body): body.append([h[0],kindof('',h[1]),True,1,[],[],[]])
    fin=[];sn=set()
    det={o[0] for o in body if not o[2]}
    for o in body:
        if o[2] is True and (o[0] in det or any(FI[PX[p]]['r']==FI[PX[o[0]]]['r'] and o[0] in RX for p in det if p)): continue
        if o[1]=='敵' and o[6]:
            for e in o[6][:3]:
                if B[MO[e]['e']][0]=='Character' and len(o[6])>1: continue
                if not any(x_[0]==e for x_ in SRC[d['id']]['m']): SRC[d['id']]['m'].append([e,None,1])
                if o[0] and PX[o[0]] not in MO[e]['h']: MO[e]['h'].append(PX[o[0]])
        if not o[0]: continue
        r=[PX[o[0]],o[1],o[3]];ex=[PX[a] for a in o[4]]+o[5]
        if o[1] in('敵','イベント') and o[6]: r+= [ex,o[6][:2]]
        elif ex: r+=[ex]
        k=json.dumps(r)
        if k in sn: continue
        sn.add(k);fin.append(r)
    SRC[d['id']]['l']+=fin;nl+=len(fin)
QN={norm(re.sub(r' \(.*','',o_['e'])):i_ for i_,o_ in enumerate(QU) if '(' not in o_['e']}
QN[norm('Blackguard')]=QN[norm('Blackguard Big Boggart')]
nb=0
for i_,l_ in BUY.items():
    for pr,ls in l_:
        for a_ in ls:
            q_=QN.get(norm(a_))
            if q_ is not None and QU[q_]['e'] not in('Finger Reader Enia',) and not any(x_[0]==q_ for x_ in SRC[i_].get('q',[])): SRC[i_]['q'].append([q_,pr,0]);nb+=1
print('BUY+',nb)
# 場所ページの「素材」「注目の入手品」からも補う
add2=0
for t in PX:
    for h,s in secs(W.get(t,'')).items():
        if re.match(r'(Notable loot|Notable Loot|Crafting Materials|Crafting materials|Loot|Items|Harvestables|Materials)',h):
            for a,_ in links(s):
                i=iid(a)
                if i and not any(r[0]==PX[t] for r in SRC[i]['l']): SRC[i]['l'].append([PX[t],'採取' if I[i]['k'] in('植物・虫の素材',) else '拾う',1]);add2+=1
print('locs',nl,'+',add2)
# 敵の居場所は敵ページの location を使う。追加分も反映
E_=[m for m in MO];print('enemies',len(MO),'no ja',[m['e'] for m in MO if m.get('x')])
tot=Counter();no=[]
for d in D:
    s=SRC.get(d['id']);h=s and(s['l'] or s['m'] or s['q']);tot[d['g'],bool(h or any(r['t']!='最大まで強化' for r in d.get('R',[])))]+=1
    if not h and not any(r['t']!='最大まで強化' for r in d.get('R',[])): no.append(d['n'])
print(tot,no[:150])

# 仕立て直し
eid={norm(d['e']):d['id'] for d in D if d['id'][0]=='p'}
for d in D:
    m=re.match(r'(.+) \(Altered\)$',d['e'])
    if m and norm(m[1]) in eid: d['R']=[{'t':'仕立て直し','m':[[eid[norm(m[1])],1]]}]
# 必要な容器
for d in D:
    t=d.get('w_')
    if t and d.get('R') and d['R'][0]['t']=='製作':
        c=[iid(a) for a,_ in links(B[t][1].get('container',''))];c=[x for x in c if x]
        if not c and d['k'] in('壺',): c=[iid('Ritual Pot')] if '{{' and 'Ritual Pot' in W[t] else [iid('Hefty Cracked Pot')] if d['e'].startswith('Hefty') else [iid('Cracked Pot')]
        if c and c[0]: d['R'][0]['v']=c[0]
STY={'Glintstone':0}
# 書き出し
used=set()
for i,s_ in SRC.items():
    for k in('m',):
        s_[k]=[x for x in s_[k] if x[0] is not None]
    s_['m'].sort(key=lambda x:-(x[1] or 0))
for d in D:
    t=d.pop('w_',None);d.pop('sc_',None)
    if t and t!=d['e']: d['w']=t
    elif not t: d['w']=0
    if d.get('sk') and any(x[0] is None for x in d['sk']): print('SKNULL',d['id'],d['n'],d['sk'])
    if 'sk' in d:
        d['sk']=[x for x in d['sk'] if x[0] is not None and 'No Skill' not in SK[x[0]]['e']]
    if d.get('sk')==[]: d.pop('sk')
    if d['n']==d['e'] : d['x']=1
    if d.pop('fx',None): # 効果の説明は、ゲームの文章ではなく effects.json の独自の要約を使う
        if d['id'] in EFX: d['fx']=EFX[d['id']]
        else: print('効果の要約なし',d['id'],d['n'])
    if d['id'][0]=='h': d['e']=d['e'].replace('Ash of War: ','Ash of War: ')
ORD=['w','p','a','h','g']
KO_=['短剣','直剣','大剣','特大剣','刺剣','重刺剣','曲剣','大曲剣','刀','両刃剣','斧','大斧','槌','大槌','フレイル','槍','大槍','斧槍','鎌','鞭','拳','爪','特大武器','逆手剣','調香瓶','獣爪','投擲剣','軽大剣','大刀','刺突盾','格闘','小弓','弓','大弓','クロスボウ','バリスタ','杖','聖印','松明','小盾','中盾','大盾','頭防具','胴防具','腕防具','脚防具','タリスマン','戦灰','魔術','祈祷','遺灰']
GO=['e','s','m','i'];kc={}
for d in D: kc.setdefault(d['k'],len(kc))
def so(d):
    r=G_.get(int(d['id'][1:])) if d['id'][0]=='g' else None
    return (GO.index(d['g']),KO_.index(d['k']) if d['k'] in KO_ else 99+kc[d['k']],d.get('dl',0),int(r['sortId']) if r else 0,int(d['id'][1:]))
D.sort(key=so)
def dump(n,o):
    x=json.dumps(o,ensure_ascii=False,separators=(',',':'));open(OUT+n+'.json','w').write(x);print(n,len(x.encode()))
dump('items',D);dump('sources',[dict(id=i,**{k:v for k,v in s_.items() if v}) for i,s_ in SRC.items() if any(s_.values())])
dump('skills',SK);dump('monsters',MO);dump('shops',QU)
dump('fields',{'r':[{'n':n,'e':e} for e,n in REG],'nd':ND,'t':[a for a,_ in TY],'p':FI})
