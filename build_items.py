from common import *
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'data','');os.makedirs(OUT,exist_ok=True)
B={t:ibox(x) for t,x in W.items()}
W1={}
for t in W: W1.setdefault(norm(t),t)
for a,b in RD.items():
    if b in W: W1.setdefault(norm(a),b)
def num(v,f=float):
    m=re.search(r'-?[\d,]+(?:\.\d+)?',str(v or ''));return None if not m else (lambda x:int(x) if x==int(x) else x)(float(m[0].replace(',','')))
def clean(s): return re.sub(r'\s+',' ',re.sub(r'<[^>]*>','',s or '')).strip()
JA,EN={},{}
D=[];byT={}   # wiki title -> id
PRM={x:{int(r['Row ID']) for r in rows(f)} for x,f in(('w','EquipParamWeapon'),('p','EquipParamProtector'),('a','EquipParamAccessory'),('h','EquipParamGem'))}
def isdlc(t): return bool(t and re.search(r'\{\{S[oO]TE\}\}|Shadow of the Erdtree\]\]',W[t][:6000]))
def add(id,n,e,g,k,t=None,**o):
    d={'id':id,'n':n,'e':e,'g':g,'k':k};
    if t:
        d['w_']=t;byT.setdefault(t,id)
        b=B[t][1]
        for a,f in(('sell','sell_price'),('buy','buy_price')):
            v=num(b.get(f))
            if v and v>0: o.setdefault(a,v)
    for a,v in o.items():
        if v not in(None,'',[],{}): d[a]=v
    D.append(d);return d
def newid(id): return int(id[1:]) not in PRM.get(id[0],set())
def page(e,*kinds):
    for c in [e]+[e+s for s in(' (Weapon)',' (Item)',' (Spell)',' (Talisman)',' (Shield)')]:
        t=W1.get(norm(c))
        if t and (not kinds or B[t][0] in kinds): return t
# ---- 戦技
SK=[];SI={};aj=M('ja','ArtsName');ae=M('en','ArtsName')
EN2J={}
for i,e in ae.items():
    if i in aj: EN2J.setdefault(norm(e),aj[i])
EN2J[norm('Familial Rancor')]=EN2J[norm('Familal Rancor')]
def skill(e):
    e=re.sub(r'^Ash of War: *','',e)
    e=re.sub(r'^(Unique )?Skill:\s*','',e).strip();k=norm(e)
    if not k or k in('noskill','none','-','n/a','na'): return None
    if k not in SI:
        SI[k]=len(SK);SK.append({'n':EN2J.get(k) or e,'e':e})
    return SI[k]
# ---- 武器
WT={35:'拳',1:'短剣',3:'直剣',9:'曲剣',5:'大剣',13:'刀',15:'刺剣',16:'重刺剣',7:'特大剣',11:'大曲剣',19:'大斧',14:'両刃剣',21:'槌',23:'大槌',41:'特大武器',24:'フレイル',17:'斧',25:'槍',28:'大槍',29:'斧槍',31:'鎌',39:'鞭',65:'小盾',37:'爪',87:'松明',67:'中盾',69:'大盾',57:'杖',61:'聖印',50:'小弓',51:'弓',53:'大弓',55:'クロスボウ',56:'バリスタ',88:'格闘',89:'調香瓶',90:'刺突盾',91:'投擲剣',92:'逆手剣',93:'軽大剣',94:'大刀',95:'獣爪'}
AT=['物理','魔力','炎','雷','聖'];ST={5:'毒',6:'腐敗',7:'出血',8:'冷気',9:'睡眠',10:'発狂',11:'死'}
AF=['標準','重厚','鋭利','上質','炎','炎術','雷','神聖','魔力','冷気','毒','血','神秘']
AE=['Standard','Heavy','Keen','Quality','Fire','Flame Art','Lightning','Sacred','Magic','Cold','Poison','Blood','Occult']
reg=json.load(open(S+'dl/reg.js'));RT=reg['reinforceTypes'];SP=reg['statusSpEffectParams']
wj,we=M('ja','WeaponName'),M('en','WeaponName');wid={}
for i in sorted(we):
    if i%10000==0 and i in wj: wid.setdefault(norm(we[i]),i)
wp={int(r['Row ID']):r for r in rows('EquipParamWeapon')};wfx=M('ja','WeaponEffect')
RF={int(r['Row ID']):r for r in rows('ReinforceParamWeapon')};MT={int(r['Row ID']):r for r in rows('EquipMtrlSetParam')}
def up_check(p,l,want): # 画面は「1段階目2個、2段階目4個、3段階目6個」のように段階を分ける。元データがそのとおりか確かめる
    f=RF[int(p['reinforceTypeId'])+l];x=MT[int(p['materialSetId'])+int(f['materialSetId'])];assert int(x['itemNum01'])==want,(p['Row ID'],l,x['itemNum01'],want)
    return round(int(p['reinforcePrice'])*float(f['reinforcePriceRate']))
wfe={norm(v):wfx.get(k) for k,v in M('en','WeaponEffect').items()}
TIER=reg.get('scalingTiers') or [[1.75,'S'],[1.4,'A'],[.9,'B'],[.6,'C'],[.25,'D'],[.01,'E']]
let=lambda v:next((l for a,l in TIER if v>=a),'-')
AL=['str','dex','int','fai','arc']
def at_lv(w,l):
    r=RT[w['reinforceTypeId'] if isinstance(RT,list) else str(w['reinforceTypeId'])] if True else 0
    r=r[l] if isinstance(r,list) else r[str(l)]
    A=r['attack'];C=r['attributeScaling']
    A=dict(A) if isinstance(A,list) and A and isinstance(A[0],list) else {int(k):v for k,v in A.items()} if isinstance(A,dict) else dict(enumerate(A))
    C=dict(C) if isinstance(C,list) else C
    at=dict(w['attack']);sc=dict(w['attributeScaling'])
    return [int(at.get(i,0)*A.get(i,1)+1e-6) for i in range(5)],[round(sc.get(a,0)*C.get(a,1),3) for a in AL],r
def stat(w,l,r):
    o={}
    off=[r.get('statusSpEffectId%d'%(i+1),0) or 0 for i in range(3)]
    for j,x in enumerate(w.get('statusSpEffectParamIds') or []):
        if not x: continue
        for q in(x+off[j],x):
            if str(q) in SP:
                for k,v in SP[str(q)].items(): o[int(k)]=max(o.get(int(k),0),v if not isinstance(v,list) else v[0])
                break
    return o
byN=defaultdict(dict)
for w in reg['weapons']: byN[w['weaponName']][w['affinityId']]=w
mlv={}
def nlv(w):
    r=RT[w['reinforceTypeId'] if isinstance(RT,list) else str(w['reinforceTypeId'])];return len(r)-1
TPW=['Leontiel\'s Greatsword','Hefty Scimitar','Golden Order Flail','Silver Grooved Shield','Ritual Thrusting Shield','Reverse-Bladed Sword','Reed Great Katana','Idus Sword']
miss=[]
for name,v in byN.items():
    if name=='Unarmed': continue
    w=v.get(0) or v.get(-1) or next(iter(v.values()));i=wid.get(norm(name));t=page(name,'Weapon')
    if name in TPW:
        i=90000000+TPW.index(name)*10000;we[i]=name;wj[i]=jaof(B[t][1].get('japanese')) or name
    if not i or w['weaponType'] not in WT: miss.append(name);continue
    b=B[t][1] if t else {};mx=nlv(w);a0,s0,r0=at_lv(w,0);a1,s1,r1=at_lv(w,mx);p=wp.get(i,{})
    o={'at':sum(a1),'a0':a0,'a1':a1,'s0':''.join(let(x) for x in s0),'s1':''.join(let(x) for x in s1),'mx':mx,'rq':[w['requirements'].get(a,0) for a in AL]}
    top=max(range(5),key=lambda j:s1[j]);o['mc']=top if s1[top]>0 else None
    if o['mc'] is not None:o['sv']=round(s1[top]*100)
    st=stat(w,0,r0);el=[[AT[j],a1[j]] for j in range(1,5) if a1[j]]+[[ST[k],x] for k,x in st.items() if k in ST]
    o['el']=el;o['wt']=num(b.get('weight')) if b.get('weight') else num(p.get('weight'))
    cr=num(b.get('critical'));o['cr']=cr if cr and cr!=100 else None
    if w['weaponType'] in(65,67,69,90,87): 
        gd=[num(b.get(x+'_guarded')) for x in('physical','magic','fire','lightning','holy')]
        if any(gd): o['gd']=[x or 0 for x in gd]+[num(b.get('guard_boost')) or 0]
    sk=[s for s in(skill(a) for a,_ in links(b.get('skills',''))) if s is not None];o['sk']=[[s] for s in dict.fromkeys(sk)]
    if sk: o['fp']=clean(b.get('fp_cost'))or None
    if len(v)>5:
        af=[]
        for k in range(1,13):
            if k in v:
                x,y,rr=at_lv(v[k],nlv(v[k]));z=stat(v[k],nlv(v[k]),rr)
                af.append([k,sum(x),''.join(let(q) for q in y),[[ST[c],int(u)] for c,u in z.items() if c in ST]])
        o['af']=af
    fx=[wfx[int(p['spEffectMsgId%d'%j])] for j in range(3) if p.get('spEffectMsgId%d'%j) and int(p['spEffectMsgId%d'%j]) in wfx] if p else []
    fx=[x for x in fx if '蓄積' not in x]
    if fx:o['fx']='\n'.join(dict.fromkeys(fx))
    if mx==25:o['R']=[{'t':'最大まで強化','m':[['g%d'%(10100+j),12] for j in range(8)]+[['g10140',1]]}]
    elif mx==10:o['R']=[{'t':'最大まで強化','som':1,'m':[]}]
    if mx: o['al']=[sum(at_lv(w,l)[0]) for l in range(mx+1)] # 段階ごとの攻撃力
    if mx and p: o['rc']=[up_check(p,l,1 if mx==10 or l==25 else [6,2,4][l%3]) for l in range(1,mx+1)] # 段階ごとのルーン(DLCの分は元データにない)
    d=add('w%d'%i,wj[i],we[i],'e',WT[w['weaponType']],t,**o)
    if name in TPW: d['dl']=2
    elif w.get('dlc'): d['dl']=1
print('weapons',len(D),'miss',miss)

# 矢・ボルト
for i in sorted(we):
    if 50000000<=i<54000000 and i in wj:
        t=page(we[i],'Weapon','Item')
        if not t: continue
        b=B[t][1];ty=clean(re.sub(r'[\[\]]','',b.get('type','')));k={'arrow':'矢','greatarrow':'大矢','bolt':'ボルト','greatbolt':'大ボルト'}.get(norm(ty).rstrip('s')) or {50:'矢',51:'大矢',52:'ボルト',53:'大ボルト'}[i//1000000]
        a=[num(b.get(x+'_power')) or 0 for x in('physical','magic','fire','lightning','holy')]
        o={'at':sum(a),'a0':a} if sum(a) else {}
        d=add('w%d'%i,wj[i],we[i],'i',k,t,carry=num(b.get('max_held')),**o)
        if newid(d['id']):d['dl']=1
# ---- 防具
pj,pe=M('ja','ProtectorName'),M('en','ProtectorName');pi=M('ja','ProtectorInfo');seen=set();nop=[]
KP={'helm':'頭防具','head':'頭防具','chest':'胴防具','arms':'腕防具','gauntlets':'腕防具','gauntlet':'腕防具','legs':'脚防具','leg':'脚防具','greaves':'脚防具','leg armor':'脚防具','chest armor':'胴防具','body':'胴防具'}
PK=['頭防具','胴防具','腕防具','脚防具']
for i in sorted(pe):
    if i not in pj or pe[i] in('Head','Body','Arms','Legs'): continue
    t=page(pe[i],'Armor')
    if not t or norm(pe[i]) in seen:
        if not t: nop.append(pe[i])
        continue
    seen.add(norm(pe[i]));b=B[t][1];f=lambda k:num(b.get(k)) or 0
    ng=[f(x) for x in('physical','vs_strike','vs_slash','vs_pierce','magic','fire','lightning','holy')];rs=[f(x) for x in('immunity','robustness','focus','vitality')]
    k=PK[(i//100)%10] if (i//100)%10<4 else KP.get(b.get('type','').lower())
    d=add('p%d'%i,pj[i],pe[i],'e',k or '胴防具',t,ng=ng if any(ng) else None,rs=rs if any(rs) else None,po=f('poise'),wt=f('weight'),se=i//10000)
    x=pi.get(i,'')
    if x and re.search(r'高め|強化|上げ|増|減|回復|消|軽減|強く|変',x): d['fx']=x.replace('\n','')
    if newid(d['id']): d['dl']=1
j=0
for t in sorted(W):
    if B[t][0]=='Armor' and '{{TP}}' in W[t] and t not in byT and B[t][1].get('type','').lower() in KP:
        pe[9900000+j]=t;b=B[t][1];n=jaof(b.get('japanese')) or t;f=lambda k:num(b.get(k)) or 0
        ng=[f(x) for x in('physical','vs_strike','vs_slash','vs_pierce','magic','fire','lightning','holy')];rs=[f(x) for x in('immunity','robustness','focus','vitality')]
        d=add('p%d'%(9900000+j),n,t,'e',KP[b['type'].lower()],t,ng=ng if any(ng) else None,rs=rs if any(rs) else None,po=f('poise'),wt=f('weight'),se=norm(re.sub(r' (\(.*|Hat.*|Boots|Leather.*|Armor.*|Gauntlets|Greaves|Helm|Mask)$','',t)));d['dl']=2;j+=1
        if n==t:d['x']=1
print('tp armor',j)
print('armor',len(seen),'nopage',len(nop),nop[:30])
# ---- タリスマン
aj_,ae_,ai=M('ja','AccessoryName'),M('en','AccessoryName'),M('ja','AccessoryInfo')
for i in sorted(ae_):
    t=page(ae_[i],'Item')
    if i in aj_ and t and t not in byT:
        d=add('a%d'%i,aj_[i],ae_[i],'e','タリスマン',t,fx=(ai.get(i) or '').replace('\n',''),wt=num(B[t][1].get('weight')))
        if newid(d['id']):d['dl']=1
# ---- 戦灰
gj,gc=M('ja','GemName'),M('ja','GemCaption');ge=M('en','GemName')
print('gem en sample',list(ge.items())[:3],list(gj.items())[:3])
J2T={}
for t,b in B.items():
    if t.startswith('Ash of War: '):
        J2T[norm(re.sub(r'[「」\s]','',''))]=t
AJ={}  # 戦技名EN→
gem={}
for i,n in gj.items():
    m=re.search(r'「(.+?)」',n)
    if m: gem.setdefault(m[1],i)
nog=[]
for t in sorted(t for t in W if t.startswith('Ash of War: ')):
    b=B[t][1];e=t[12:];ja=EN2J.get(norm(e)) 
    if ja not in gem:
        jj=re.search(r'「(.+?)」',b.get('japanese',''));ja=jj[1] if jj and jj[1] in gem else ja
    if ja not in gem: nog.append((t,ja,b.get('japanese')));continue
    i=gem[ja];c=gc.get(i,'');m=re.search(r'付与属性は「(.+?)」',c);lines=[l for l in c.split('\n') if l.strip()]
    u=''
    for q,l in enumerate(lines):
        if '使用できる' in l: u=l.strip()+(lines[q+1].strip() if q+1<len(lines) and re.match(r'[（(]',lines[q+1].strip()) else '')
    s=skill(e);d=add('h%d'%i,gj[i],t,'e','戦灰',t,sk=[[s]],fp=clean(b.get('fp_cost')),aa=m[1] if m else None,us=re.sub('に?使用できる','',u).strip())
    if newid(d['id']):d['dl']=1
print('no gem',nog)
# ---- 道具など
gj,ge,gi=M('ja','GoodsName'),M('en','GoodsName'),M('ja','GoodsInfo')
G_={int(r['Row ID']):r for r in rows('EquipParamGoods')};MG={int(r['Row ID']):r for r in rows('Magic')};MS={int(r['Row ID']):r for r in rows('EquipMtrlSetParam')}
KT={('0','20'):'薬・食べ物',('0','30'):'壺',('0','40'):'香薬',('0','50'):'投擲道具',('0','60'):'特殊な攻撃道具',('0','70'):'脂',('0','80'):'補助の道具',('0','90'):'重要アイテム',('0','100'):'ルーン',('0','10'):'補助の道具',('0','120'):'マルチプレイの道具',
('1','10'):'大ルーン',('15','10'):'大ルーン',('1','30'):'重要アイテム',('1','40'):'鍵・割符',('1','50'):'イベントの品',('1','60'):'重要アイテム',('1','70'):'地図',('1','80'):'鈴玉',('1','90'):'鈴玉',('1','100'):'スクロール・祈祷書',('10','20'):'結晶雫',('11','30'):'製作の容器',('12','10'):'手紙・文書',('14','10'):'聖杯瓶の強化',('14','20'):'鍛石',('14','30'):'喪色の鍛石',('14','40'):'すずらん',('2','10'):'獣・生き物の素材',('2','20'):'植物・虫の素材',('2','30'):'石・その他の素材',('3','110'):'追憶'}
def kd(i,r,t,e):
    n=gj[i]
    if '製法書' in n: return 'i','製法書'
    if r:
        T,s=r['goodsType'],r['sortGroupId']
        if T in('5','17'): return 's','魔術'
        if T in('16','18'): return 's','祈祷'
        if T in('7','8'): return 's','遺灰'
        k=KT.get((T,s))
        return (None,None) if not k else (('m' if T in('2','11') or k in('鍛石','喪色の鍛石','すずらん') else 'i'),k)
    b=B[t][1];ty=clean(re.sub(r'[\[\]]','',b.get('type','')));su=clean(re.sub(r'[\[\]]','',b.get('sub_type','')))
    if ty=='Sorcery': return 's','魔術'
    if ty=='Incantation': return 's','祈祷'
    if 'Ashes' in ty: return 's','遺灰'
    if ty=='Crafting Material': return 'm',('植物・虫の素材' if re.search('Category:Flora|Category:Insect|petal|flower|Lily|Moss|leaf',W[t]) else '獣・生き物の素材' if re.search('Category:Fauna|beast|Bone|horn|meat|skull|feather',W[t],re.I) else '石・その他の素材')
    if ty=='Bolstering Material': return 'i','影の地の加護'
    if ty=='Gesture': return None,None
    m={'Pot':'壺','Consumable':'薬・食べ物','Throwable':'投擲道具','Rune':'ルーン','Remembrance':'追憶','Bell Bearing':'鈴玉','Crystal Tear':'結晶雫','Grease':'脂','Drawstring':'脂','Quest Item':'イベントの品','Key':'鍵・割符','Map':'地図','Simple Map':'手紙・文書','Note':'手紙・文書','Raisin':'補助の道具','Pate':'補助の道具','Great Rune':'大ルーン','Container':'製作の容器','Painting':'手紙・文書'}
    if su=='Tutorial': return None,None
    if su in m: return('m' if su=='Container' else 'i'),m[su]
    return ('i','補助の道具') if ty=='Tool' else ('i','イベントの品') if ty=='Key Item' else ('i','手紙・文書') if ty.startswith('Info') else (None,None)
seen=set();skip=[]
for i in sorted(gj):
    n=gj[i];r=G_.get(i);e=ge.get(i)
    if not e or re.search(r'＋[０-９\d]+$|テスト|^説明「',n) or i>=9000000 or(r and (r['sortId']=='999999' or r['sortGroupId'] in('250','255'))): continue
    if not r and i<2000000: continue
    if r and r['goodsType']=='9': continue
    t=page(e,'Item')
    if norm(e) in seen: continue
    if not r and not t: skip.append((n,e));continue
    g,k=kd(i,r,t,e)
    if not g: continue
    seen.add(norm(e));b=B[t][1] if t else {}
    if t in byT: t=None
    fx=(gi.get(i) or '').replace('\n','') 
    o=dict(fx=fx or None)
    if g=='s' and k!='遺灰':
        rq=[num(b.get(x+'_req')) or 0 for x in('int','fai','arc')];o.update(fp=clean(b.get('fp_cost')),sta=num(b.get('stamina_cost')),slo=num(b.get('slots_used')),rq=[0,0]+rq,el=None)
        su=clean(re.sub(r'\[\[[^\]|]*\||[\[\]]','',b.get('sub_type','')));o['sc_']=su
        q=MG.get(i)
        if q and not any(rq): o['rq']=[0,0]+[int(q[x]) for x in('requirementIntellect','requirementFaith','requirementLuck')]
        if q and not o['fp']: o['fp']=q['mp']
    if k=='遺灰':
        o['fp']=clean(b.get('fp_cost')) or (r and r['consumeMP'] not in('0','-1') and r['consumeMP']) or None;o['hp']=num(b.get('hp_cost')) or (r and int(r['consumeHP'])>0 and int(r['consumeHP'])) or None
        gh=None
        if r and r['reinforceMaterialId']!='-1':
            tot=Counter();j=i;rc=[]
            while j in G_ and G_[j]['reinforceGoodsId'] not in('-1','0') and len(tot)<30:
                x=MS.get(int(G_[j]['reinforceMaterialId']))
                if x: tot['g'+x['materialId01']]+=int(x['itemNum01']);assert x['itemNum01']=='1';rc.append(int(G_[j]['reinforcePrice']))
                j=int(G_[j]['reinforceGoodsId'])
                if j-i>10: break
            if tot:o['R']=[{'t':'最大まで強化','m':[list(x) for x in tot.items()]}];o['rc']=rc
        elif t: o['gl_']='Ghost' if re.search(r'Ghost Glovewort',W[t]) else 'Grave' if 'Grave Glovewort' in W[t] else None
    else:
        if r and g!='s': o['carry']=int(r['maxNum']);o['store']=int(r['maxRepositoryNum'])
        elif g!='s': o['carry']=num(b.get('max_held'));o['store']=num(b.get('max_stored'))
        if r and int(r['sellValue'])>0:o['sell']=int(r['sellValue'])
        if o.get('store') and o['store']<1 : o['store']=None
    d=add('g%d'%i,n,e,g,k,t,**o)
    if i>=2000000:d['dl']=1
print('skip',skip[:60]);C=Counter((d['g'],d['k']) for d in D);print(C,len(D))
I={d['id']:d for d in D};ENI={}
for d in D: ENI.setdefault(norm(d['e']),d['id'])
def iid(t):
    t=nt(t);return byT.get(t) or ENI.get(norm(t))
# 喪色の強化
som=[iid('Somber Smithing Stone %d'%j) for j in range(1,10)]+[iid('Somber Ancient Dragon Smithing Stone')];std=[iid('Smithing Stone %d'%j) for j in range(1,9)]+[iid('Ancient Dragon Smithing Stone')]
print(som,std)
R_=None
for d in D:
    for r in d.get('R',[]):
        if r['t']!='最大まで強化' or d['g']!='e': continue
        r['m']=[[x,1] for x in som] if r.pop('som',0) else [[x,12] for x in std[:8]]+[[std[8],1]]
t0={}
for d in D:
    if d['k']=='遺灰' and d.get('R'): t0.setdefault('Ghost' if 'g1091' in d['R'][0]['m'][0][0] or 'Ghost' in I[d['R'][0]['m'][0][0]]['e'] else 'Grave',d['R'][0]['m'])
print(t0)
for d in D:
    x=d.pop('gl_',None)
    if x and not d.get('R'): d['R']=[{'t':'最大まで強化','m':t0[x]}]
# ---- 製作
rc=rows('ShopLineupParam_Recipe');nr=0
cat={'4':'g','0':'w','3':'g'}
for r in rc:
    et=r['equipType'];id={'0':'w','3':'g'}.get(et,'g')+r['equipId'];d=I.get(id)
    m=re.match(r'(.*) - (.*)$',r['Row Name'] or '')
    x=MS.get(int(r['mtrlId']))
    if not d:
        if m: d=I.get(iid(m[1]))
        if not d: continue
    if not x: continue
    mm=[['g'+x['materialId0%d'%j],int(x['itemNum0%d'%j])] for j in range(1,7) if x['materialId0%d'%j]!='-1' and int(x['itemNum0%d'%j])>0];mm=[q for q in mm if q[0] in I]
    if not mm: continue
    o={'t':'製作','m':mm}
    if int(r['setNum'] or 1)>1:o['y']=int(r['setNum'])
    if m and iid(m[2]): o['b']=iid(m[2])
    d.setdefault('R',[]).insert(0,o);nr+=1
for d in D:
    t=d.get('w_')
    if not t or any(r['t']=='製作' for r in d.get('R',[])): continue
    b=B[t][1];q=b.get('required_items','');mm=[]
    for a,n in re.findall(r'\[\[([^\]|]+)(?:\|[^\]]*\]?)?\]\]\s*[x×]?\s*(\d*)',q):
        if iid(a) and iid(a)!=d['id']: mm.append([iid(a),int(n or 1)])
    ck=[iid(a) for a,_ in links(b.get('cookbook','')) if iid(a)]
    ct=[iid(a) for a,_ in links(b.get('container','')) if iid(a)]
    if mm:
        o={'t':'製作','m':mm}
        if ck:o['b']=ck[0]
        d.setdefault('R',[]).insert(0,o);nr+=1
print('recipes',nr)
# ---- 場所
P=('location','dungeon','region','subregion','legacy dungeon','evergaol')
PL=[t for t,b in B.items() if b[0] and b[0].lower() in P and t not in('Lands Between','Realm of Shadow','Hidden Path to the Haligtree')]+['Church of the Cuckoo','Cleansing Chamber','Agheel Lake','Theatre of the Divine Beast']
pn={}
for i,e in M('en','PlaceName').items(): pn.setdefault(norm(e),M('ja','PlaceName').get(i))
REG=[('Limgrave','リムグレイブ'),('Weeping Peninsula','啜り泣きの半島'),('Stormveil Castle','ストームヴィル城'),('Liurnia of the Lakes','湖のリエーニエ'),('Academy of Raya Lucaria','魔術学院レアルカリア'),('Caelid','ケイリッド'),("Greyoll's Dragonbarrow",'グレイオールの竜塚'),('Altus Plateau','アルター高原'),('Mt. Gelmir','ゲルミア火山'),('Leyndell, Royal Capital','王都ローデイル'),('Siofra River','シーフラ河・ノクローン'),('Ainsel River','エインセル河・腐れ湖'),('Deeproot Depths','深き根の底'),('Mohgwyn Palace','モーグウィン王朝'),('Mountaintops of the Giants','巨人たちの山嶺'),('Consecrated Snowfield','聖別雪原'),("Miquella's Haligtree",'ミケラの聖樹'),('Crumbling Farum Azula','崩れゆくファルム・アズラ'),('Roundtable Hold','円卓'),
('Gravesite Plain','墓地平原'),('Belurat, Tower Settlement','塔の街、ベルラート'),('Cerulean Coast','青海岸'),('Jagged Peak','ギザ山'),('Scadu Altus','影のアルター'),('Shadow Keep','影の城'),('Rauh Base','ラウフの麓'),('Ancient Ruins of Rauh','ラウフの古遺跡'),('Abyssal Woods','奈落の森'),('Enir-Ilim','エニル・イリム')]
RX={a:i for i,(a,_) in enumerate(REG)};ND=19
FIXR={"Castle Morne":'Weeping Peninsula','Minor Erdtree (Weeping Peninsula)':'Weeping Peninsula','Weeping Evergaol':'Weeping Peninsula',"Oridys's Rise":'Weeping Peninsula','Callu Baptismal Church':'Weeping Peninsula','Third Church of Marika':'Limgrave',"Midra's Manse":'Abyssal Woods','Foot of the Jagged Peak':'Jagged Peak',"Dragon's Pit":'Jagged Peak','Grand Altar of Dragon Communion':'Jagged Peak',"Charo's Hidden Grave":'Cerulean Coast',"Lamenter's Gaol":'Cerulean Coast','Stone Coffin Fissure':'Cerulean Coast',"Miquella's Cross (Cerulean Coast)":'Cerulean Coast',"Miquella's Cross (Stone Coffin Fissure)":'Cerulean Coast','Finger Ruins of Rhia':'Cerulean Coast',"Miquella's Cross (Belurat, Tower Settlement)":'Belurat, Tower Settlement',"Miquella's Cross (Ancient Ruins of Rauh)":'Ancient Ruins of Rauh',"Miquella's Cross (Enir-Ilim)":'Enir-Ilim','Leyndell, Ashen Capital':'Leyndell, Royal Capital',"Miquella's Cross (Scaduview)":'Shadow Keep','Forbidden Lands':'Mountaintops of the Giants','Cleansing Chamber':'Weeping Peninsula','Church of the Cuckoo':'Academy of Raya Lucaria','Raya Lucaria Grand Library':'Academy of Raya Lucaria','Agheel Lake':'Limgrave','Theatre of the Divine Beast':'Belurat, Tower Settlement','Cathedral of Manus Metyr':'Scadu Altus','The Pit':'Limgrave','Siofra River Well':'Limgrave','Castle Sol':'Mountaintops of the Giants'}
FIXR.pop('Cleansing Chamber');PL.remove('Cleansing Chamber')
def reg_(t,n=0):
    if t in RX: return RX[t]
    if t in FIXR: return RX[FIXR[t]]
    b=B.get(t,(0,{}))[1]
    for a,_ in links(b.get('region','')+' '+b.get('location','')):
        if n<6 and a!=t:
            r=reg_(a,n+1)
            if r is not None: return r
TY=[('野外の地域',r'Region|Sub-region|Subregion|River|Landmark'),('城・大きな砦',r'Castle|legacy|Manor|Fort\b|Forts|Eternal City'),('地下墓・英雄墓・霊廟',r"Catacomb|Hero's Grave|Mausoleum"),('洞窟・坑道・獄',r'Cave|Tunnel|Gaol|Well|Forge|Pit'),('教会・聖堂',r'Church|Cathedral'),('廃墟・村',r'Ruin|Village|Township|Settlement|Town'),('塔・小屋・その他',r'')]
def pty(t):
    k,b=B.get(t,('',{}));s=(k or '')+' '+re.sub(r'\[\[|\]\]','',b.get('type',''))
    if t in RX and t not in('Stormveil Castle','Academy of Raya Lucaria','Leyndell, Royal Capital',"Miquella's Haligtree",'Crumbling Farum Azula','Belurat, Tower Settlement','Enir-Ilim','Shadow Keep','Roundtable Hold'): return 0
    if (k or '').lower()=='evergaol' or 'Evergaol' in t: return 6
    if re.search(r'Tunnel|Cave\b|Grotto|Gaol|Hideaway|Forge\b|Forge of|Precipice|Well$',t) and 'Forge of the Giants'!=t: return 3
    if re.search(r"Catacombs|Hero's Grave|Mausoleum|Side Tomb",t): return 2
    if 'legacy' in s or t in RX: return 1
    if s.split()[0:1]==['Location'] or 1:
        x=re.sub(r'^(Location|Dungeon|Subregion|Region)\s*','',s)
        for j,(n,q) in enumerate(TY):
            if q and re.search(q,x): return j
        for j,(n,q) in enumerate(TY):
            if q and j not in(0,1) and re.search(q,t): return j
    if k in('Subregion','Region'): return 0
    return 6
MJ={'The Pit':'落とし穴','Hallowhorn Grounds (South)':'祖霊の祭場(南)','Hallowhorn Grounds (North)':'祖霊の祭場(北)','Fortified Manor':'館','Limgrave Colosseum':'リムグレイブの円形闘技場','Caelid Colosseum':'ケイリッドの円形闘技場','Royal Colosseum':'王都の円形闘技場'}
def suf(t):
    m=re.search(r'\((.+)\)$',t)
    if not m: return ''
    x=m[1];y={'East Liurnia':'東リエーニエ','West Liurnia':'西リエーニエ','Liurnia':'リエーニエ','Dragonbarrow':'竜塚','Three-Path':'三叉路','Main Gate':'正門前','Pillar Path':'石柱路','Highroad':'高台','Moorth Ruins':'ムース廃墟','Specimen Storehouse':'種の保管庫','Castle Ensis':'エンシスの城砦'}.get(x) or pn.get(norm(x)) or x
    return f'({y})'
FI=[];PX={}
for t in PL:
    r=reg_(t)
    if r is None: print('no region',t);continue
    base=re.sub(r' \(.+\)$','',t);s=suf(t)
    n=MJ.get(t) or pn.get(norm(t)) or ((pn.get(norm(base)) or {'Minor Erdtree':'小黄金樹',"Artist's Shack":'画家のボロ家',"Isolated Merchant's Shack":'はぐれ商人のボロ家','Highway Lookout Tower':'街道の見張り塔',"Miquella's Cross":'ミケラの十字','Church of the Cuckoo':'カッコウの教会','Agheel Lake':'アギール湖','Theatre of the Divine Beast':'神獣の舞台'}.get(base) or '')+s) 
    if not n or n==s: n=jaof(B.get(t,(0,{}))[1].get('japanese')) or t
    PX[t]=len(FI);FI.append({'n':n.replace('\n',''),'e':t,'r':r,'t':pty(t)})
print('places',len(FI),[f['e'] for f in FI if f['n']==f['e']])
o=sorted(range(len(FI)),key=lambda i:(FI[i]['r'],FI[i]['t'],FI[i]['e'] not in RX,FI[i]['n']));mp_={a:b for b,a in enumerate(o)};FI=[FI[i] for i in o];PX={t:mp_[i] for t,i in PX.items()}
for x in FI: print(x['r'],x['t'],x['n'],end=' / ')
