{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const STN=['筋力','技量','知力','信仰','神秘'],ATN=['物理','魔力','炎','雷','聖'],STAT=['毒','腐敗','出血','冷気','睡眠','発狂','死'];
const AFN=['標準','重厚','鋭利','上質','炎','炎術','雷','神聖','魔力','冷気','毒','血','神秘'];
// 独自に描いた簡易アイコン(24×24)
const IC={"短剣":"M5 19l5-5M8 11l5 5M10 13l9-9 1-1-1 5-8 7","直剣":"M5 19l3-3M6 13l5 5M9 15L20 4M9 15l1 0","大剣":"M5 19l3-3M7 14l3 3M8 15L17 3l4 0 0 4L10 17","特大剣":"M5 19l3-3M7 14l3 3M8 15L17 3l4 0 0 4L10 17","刺剣":"M3 21l5-5M6 13l5 5M8 14L21 3 11 17","重刺剣":"M3 21l5-5M6 13l5 5M8 14L21 3 11 17","曲剣":"M3 21l4-4M6 15l3 3M7 16C13 12 18 8 21 3","大曲剣":"M3 21l4-4M6 15l3 3M7 16C13 12 18 8 21 3","刀":"M3 21l4-4M6 15l3 3M7 16C13 12 18 8 21 3","両刃剣":"M4 21L17 4M20 21L7 4M3 17l4 3M21 17l-4 3","斧":"M4 21L15 7M12 4c4-2 8 0 8 5l-5 1-4-4z","大斧":"M4 21L15 7M12 4c4-2 8 0 8 5l-5 1-4-4z","槌":"M4 21L13 10M10 5l8 7 3-4-8-6z","大槌":"M4 21L13 10M10 5l8 7 3-4-8-6z","フレイル":"M4 21L13 12M13 12c2-3 4-3 5-5M18 3a3.500 3.500 0 100 7 3.500 3.500 0 000-7","槍":"M3 21L17 7M15 5l6-2-2 6-4 0z","大槍":"M3 21l5-5M6 13l5 5M8 14L21 3 11 17","斧槍":"M3 21L18 6M18 6l3-3M16 4l4 4M6 5c2-2 5 0 4 2S6 10 5 8M5 8L3 10","鎌":"M6 21L14 5M14 5C9 2 4 5 3 11c4-4 8-4 11-6","鞭":"M4 21l5-6M9 15c-4-5 3-9 6-5s6 0 4-5c-1-2-4-2-5 0","拳":"M6 11V7h3V5h3v1h3v1h3v7l-3 6H8l-3-6zM9 7v4M12 6v5M15 7v4","格闘":"M6 11V7h3V5h3v1h3v1h3v7l-3 6H8l-3-6zM9 7v4M12 6v5M15 7v4","爪":"M5 20C4 13 5 8 8 3M11 20c-1-7 0-12 3-17M17 20c-1-6 0-10 3-14","獣爪":"M5 20C4 13 5 8 8 3M11 20c-1-7 0-12 3-17M17 20c-1-6 0-10 3-14","特大武器":"M4 21L13 10M10 5l8 7 3-4-8-6z","逆手剣":"M4 21L17 4M20 21L7 4M3 17l4 3M21 17l-4 3","調香瓶":"M9 3h6M10 3v5l-5 9c-1 2 0 4 2 4h10c2 0 3-2 2-4l-5-9V3M7 15h10","投擲剣":"M5 19l5-5M8 11l5 5M10 13l9-9 1-1-1 5-8 7","軽大剣":"M5 19l3-3M6 13l5 5M9 15L20 4M9 15l1 0","大刀":"M3 21l4-4M6 15l3 3M7 16C13 12 18 8 21 3","刺突盾":"M3 21l5-5M6 13l5 5M8 14l9-9 3 3-9 9M17 5l3-2 1 2-1 3","小弓":"M6 3c12 2 14 12 15 15M6 3l15 15M4 20L16 8M4 20v-4M4 20h4","弓":"M6 3c12 2 14 12 15 15M6 3l15 15M4 20L16 8M4 20v-4M4 20h4","大弓":"M6 3c12 2 14 12 15 15M6 3l15 15M4 20L16 8M4 20v-4M4 20h4","クロスボウ":"M3 12h15l3-2M6 12l-2 6h3l2-6M15 7v9","バリスタ":"M2 9h17v5H2zM19 10h3v3h-3M7 14l-2 6h4l1-6","杖":"M5 21L15 9M17 3l4 4-4 4-4-4z","聖印":"M12 3a9 9 0 100 18 9 9 0 000-18M12 6v12M8 9l4 3 4-3M8 15l4-3 4 3","松明":"M10 21l2-10M8 11h8l-1-2H9zM12 9c-4-3 0-4 0-7 3 2 4 5 0 7","小盾":"M12 4a8 8 0 100 16 8 8 0 000-16M12 9a3 3 0 100 6 3 3 0 000-6","中盾":"M5 4h14v8c0 5-4 7-7 9-3-2-7-4-7-9zM12 4v17","大盾":"M5 3h14v18H5zM5 9h14M12 3v18","頭防具":"M5 19v-8a7 7 0 0114 0v8h-4v-6H9v6z","胴防具":"M7 4l5 3 5-3 4 4-3 3v9H6v-9L3 8z","腕防具":"M8 3h8l1 9-2 8H9l-2-8zM7 12h10","脚防具":"M7 3h9v11l5 4v3H7z","タリスマン":"M12 2v4M12 6l6 6-6 9-6-9zM6 12h12","戦灰":"M12 3c5 5 7 8 7 11a7 7 0 01-14 0c0-3 2-6 7-11zM12 12c2 2 3 3 3 5a3 3 0 01-6 0c0-2 1-3 3-5","魔術":"M12 2l2.500 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z","祈祷":"M12 3v18M6 8h12M8 21h8M12 3c-3 3-3 5 0 5s3-2 0-5","遺灰":"M7 10h10l-1 10H8zM6 7h12v3H6zM12 2c-2 2-2 3 0 5 2-2 2-3 0-5","鍛石":"M4 16l4-10 8-2 5 9-6 7zM8 6l4 7 9 0M12 13l3 7","喪色の鍛石":"M4 16l4-10 8-2 5 9-6 7zM8 6l4 7 9 0M12 13l3 7","すずらん":"M12 21V10M12 13C6 13 4 9 4 5c5 0 8 3 8 8M12 11c0-4 3-7 8-7 0 5-3 8-8 8","製作の容器":"M9 3h6l-1 4c4 2 6 5 6 8 0 4-4 6-8 6s-8-2-8-6c0-3 2-6 6-8z","獣・生き物の素材":"M6 9a2.500 2.500 0 113-3l9 9a2.500 2.500 0 11-3 3z","植物・虫の素材":"M12 21V10M12 13C6 13 4 9 4 5c5 0 8 3 8 8M12 11c0-4 3-7 8-7 0 5-3 8-8 8","石・その他の素材":"M4 16l4-10 8-2 5 9-6 7zM8 6l4 7 9 0M12 13l3 7","矢":"M4 20L20 4M14 4h6v6M4 20l1-5M4 20l5-1","大矢":"M4 20L20 4M14 4h6v6M4 20l1-5M4 20l5-1","ボルト":"M4 20L20 4M14 4h6v6M4 20l1-5M4 20l5-1","大ボルト":"M4 20L20 4M14 4h6v6M4 20l1-5M4 20l5-1","薬・食べ物":"M9 3h6M10 3v5l-5 9c-1 2 0 4 2 4h10c2 0 3-2 2-4l-5-9V3M7 15h10","壺":"M9 3h6l-1 4c4 2 6 5 6 8 0 4-4 6-8 6s-8-2-8-6c0-3 2-6 6-8z","香薬":"M9 3h6M10 3v5l-5 9c-1 2 0 4 2 4h10c2 0 3-2 2-4l-5-9V3M7 15h10","投擲道具":"M5 19l5-5M8 11l5 5M10 13l9-9 1-1-1 5-8 7","特殊な攻撃道具":"M12 3a9 9 0 100 18 9 9 0 000-18M8 9c1-2 3-3 5-3","脂":"M9 3h6l-1 4c4 2 6 5 6 8 0 4-4 6-8 6s-8-2-8-6c0-3 2-6 6-8z","補助の道具":"M4 8h16v12H4zM4 8l3-4h10l3 4M12 8v12","マルチプレイの道具":"M6 11V7h3V5h3v1h3v1h3v7l-3 6H8l-3-6zM9 7v4M12 6v5M15 7v4","ルーン":"M12 4a8 8 0 100 16 8 8 0 000-16M8 12h8M12 8v8","大ルーン":"M12 3a9 9 0 100 18 9 9 0 000-18M12 8a4 4 0 100 8 4 4 0 000-8M12 3v5M12 16v5","追憶":"M12 3a9 9 0 100 18 9 9 0 000-18M8 9c1-2 3-3 5-3","重要アイテム":"M12 3l2.700 5.900 6.300.700-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.700z","イベントの品":"M4 8h16v12H4zM4 8l3-4h10l3 4M12 8v12","鍵・割符":"M8 4a4 4 0 100 8 4 4 0 000-8M11 11l9 9M16 16l3-3M18 18l2-2","地図":"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14","鈴玉":"M12 3v3M12 6c-4 0-5 4-5 8l-2 3h14l-2-3c0-4-1-8-5-8M10 20h4","スクロール・祈祷書":"M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12M9 8h6","製法書":"M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12M9 8h6","手紙・文書":"M6 3h9l4 4v14H6zM9 11h7M9 15h7","結晶雫":"M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z","聖杯瓶の強化":"M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z","影の地の加護":"M12 3a9 9 0 100 18 9 9 0 000-18M12 8a4 4 0 100 8 4 4 0 000-8M12 3v5M12 16v5"};
// 種類の選択肢のまとまり。[記号, 名前, 色, 種類…]。ここにない種類は「その他」に出る
const KG=[['w','近接武器','#a8502f','短剣 直剣 大剣 特大剣 刺剣 重刺剣 曲剣 大曲剣 刀 両刃剣 斧 大斧 槌 大槌 フレイル 槍 大槍 斧槍 鎌 鞭 拳 爪 特大武器 逆手剣 調香瓶 獣爪 投擲剣 軽大剣 大刀 刺突盾 格闘'],['b','弓・クロスボウ','#7d6842','小弓 弓 大弓 クロスボウ バリスタ'],['c','杖・聖印・松明','#5267b5','杖 聖印 松明'],['d','盾','#5d6f7d','小盾 中盾 大盾'],['a','防具','#7d57ad','頭防具 胴防具 腕防具 脚防具'],['o','タリスマン','#2f7d7b','タリスマン'],['h','戦灰','#2f7d7b','戦灰'],['s','術と遺灰','#3a72b8','魔術 祈祷 遺灰'],['u','強化の素材','#8a5a2c','鍛石 喪色の鍛石 すずらん 聖杯瓶の強化 影の地の加護'],['m','製作の素材','#3f7d4c','植物・虫の素材 獣・生き物の素材 石・その他の素材 製作の容器'],['i','使う道具','#66752f','薬・食べ物 壺 香薬 投擲道具 特殊な攻撃道具 脂 補助の道具 結晶雫 矢 大矢 ボルト 大ボルト ルーン 追憶 マルチプレイの道具'],['k','貴重品','#8a4a7a','重要アイテム 大ルーン 鍵・割符 イベントの品 製法書 スクロール・祈祷書 鈴玉 地図 手紙・文書']].map(([k,n,c,l])=>[k,n,l.split(' '),c]);
const KC={};KG.forEach(g=>g[2].forEach(k=>KC[k]=g[3]));
const icon=d=>`<span class="ic" style="--c:${KC[d.k]||'#66716f'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[d.k]||'M12 3l9 9-9 9-9-9z'}"/></svg></span>`;
const VER=document.currentScript?.src.match(/\?v=\w+/)?.[0]||''; // stamp.py が付ける版の印
let D,I={},SRC={},SK,MO,QU,FI,REG,PT,ND,USE={},shown=[],cur=null,rec=0,LV={},useK='',useN=40,tab='perf';
let mp={r:0,p:-1,ctx:null}; // r=地域, p=場所, ctx=色分けの元
const F={q:'',qn:true,qm:false,g:'',kind:'',reg:'',mats:[],skill:'',elem:'',sc:'',dl:'',sort:'id',desc:false};
// 収録(本編・DLC・追加装備)は、作品を分けずに絞り込みの条件として扱う
const dlN=d=>['本編','DLC','追加装備'][d.dl||0];
/* 名前の表記。項目・敵・戦技・店・場所の名前だけを切り替え、画面の説明は日本語のまま */
let LANG='ja';try{if(localStorage.getItem('er-lang')=='en')LANG='en'}catch{}
function names(){const en=LANG=='en';[D,MO,SK,QU,FI,REG].forEach(a=>a.forEach(x=>{x.j??=x.n;x.n=en?x.e:x.j}))}
function setLang(l,keep=true){
  LANG=l;if(keep)try{localStorage.setItem('er-lang',l)}catch{}langUI();if(!cur)return;names();selOpts();
  const y=$('#rows').scrollTop,z=$('#recipe').scrollTop,c=mp.ctx;controls();filter();$('#rows').scrollTop=y;rows();
  if(c)mp.ctx=c.kind=='mon'?ctxMon(c.ref):c.kind=='gather'?ctxGather(c.ref):ctxTrack();
  recipe();info();$('#recipe').scrollTop=z;mode(modeNow());
}

const langUI=()=>$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==LANG));
const selOpts=()=>{
  const u=new Set(D.flatMap(d=>(d.sk||[]).map(x=>x[0]))),v=F.skill,r=F.reg;$('#skill').innerHTML='<option value="">すべて</option>'+SK.map((x,i)=>[x.n,i]).filter(x=>u.has(x[1])).sort((a,b)=>a[0].localeCompare(b[0],LANG)).map(x=>`<option value="${x[1]}">${esc(x[0])}</option>`).join('');$('#skill').value=v;
  const g=(a,b,t)=>`<optgroup label="${t}">${REG.map((x,i)=>i>=a&&i<b?`<option value="${i}">${esc(x.n)}</option>`:'').join('')}</optgroup>`;$('#reg').innerHTML='<option value="">すべて</option>'+g(0,ND,'本編')+g(ND,99,'DLC');$('#reg').value=r};
const cn=id=>I[id]?.id||id,rowOf=d=>shown.indexOf(d);
/* 追跡リスト */
let TR=[];try{TR=JSON.parse(localStorage.getItem('er-track')||'[]');if(!Array.isArray(TR))TR=[]}catch{}
const tl=()=>TR,isT=id=>TR.includes(cn(id));
// 追跡中の装備と遺灰に使う素材は自動で追跡する。外せば一緒に外れるよう、保存せずに毎回求める
let AT=new Map;
const gear=d=>d.g=='e'||d.k=='遺灰';
function autoT(){AT=new Map;tl().forEach(t=>{const d=I[t];if(d&&gear(d))(d.R||[]).forEach(r=>r.m.forEach(([m,n])=>AT.set(m,[...(AT.get(m)||[]),[t,n]])))})}

const seen=id=>isT(id)||AT.has(id);
const why=id=>AT.has(id)?AT.get(id).map(([t,n])=>`${I[t].n}に×${n}`).join('、'):'';
function toggleT(id){id=cn(id);TR=isT(id)?tl().filter(x=>x!=id):[...tl(),id];try{localStorage.setItem('er-track',JSON.stringify(TR))}catch{}
  autoT();tcount();if(F.g=='t'){const y=$('#rows').scrollTop;filter();$('#rows').scrollTop=y}rows();if(!$('#track').hidden)track();const b=$('#tbtn');if(b){const f=document.activeElement==b;b.outerHTML=tbtn(cur);if(f)$('#tbtn').focus()}const w=$('#why');if(w)w.outerHTML=whyRow(cur)}
/* お気に入り。追跡とは別の、すぐ開くためのしおり */
let FV=[];try{FV=JSON.parse(localStorage.getItem('er-fav')||'[]');if(!Array.isArray(FV))FV=[]}catch{}
const fl=()=>FV,isF=id=>FV.includes(cn(id));
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.600l6.300-.700z"/></svg>';
const fbtn=d=>`<button id="fbtn" class="star" data-fv="${d.id}" aria-pressed="${isF(d.id)}" aria-label="${isF(d.id)?'お気に入りから外す':'お気に入りに入れる'}" title="${isF(d.id)?'お気に入りから外す':'お気に入りに入れる'}">${STAR}</button>`;
const fcount=()=>{const n=fl().filter(x=>I[x]).length,b=$('#favbtn');b.innerHTML=STAR+(n?`<span>${n}</span>`:'');b.setAttribute('aria-label',`お気に入りだけ表示(${n}件)`)};
function toggleF(id){id=cn(id);const had=document.activeElement?.id=='fbtn';FV=isF(id)?fl().filter(x=>x!=id):[...fl(),id];try{localStorage.setItem('er-fav',JSON.stringify(FV))}catch{}
  fcount();if(F.g=='s'){const y=$('#rows').scrollTop;controls();filter();$('#rows').scrollTop=y}rows();const b=$('#fbtn');if(b&&cur){b.outerHTML=fbtn(cur);if(had)$('#fbtn').focus()}}
// 他の条件を外して、お気に入りを全部出す。もう一度押すと全部の一覧に戻る
function favs(){const open=$('main').dataset.view=='list'||!matchMedia('(max-width:640px)').matches,on=F.g=='s'&&open;noCond();F.g=on?'':'s';refresh();if(!on)view('list')}
const EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3.2"/></svg>';
const tbtn=d=>{const t=isT(d.id)?'追跡リストから外す':AT.has(d.id)?'単独でも追跡する(素材として自動で追跡中)':'追跡リストに入れる';return`<button id="tbtn" data-tr="${d.id}" aria-pressed="${isT(d.id)}"${AT.has(d.id)?' data-auto':''} aria-label="${t}" title="${t}">${EYE}</button>`};
const whyRow=d=>`<p class="unl" id="why"${AT.has(d.id)?'':' hidden'}><span>追跡中の項目に使う素材</span>${AT.has(d.id)?AT.get(d.id).map(([t,n])=>link(t)+' ×'+n).join('、'):''}</p>`;
const tcount=()=>{const n=new Set([...tl().filter(x=>I[x]),...AT.keys()]).size;['#grp [data-g=t]','#mode [data-m=track]'].forEach(s=>$(s).textContent='追跡'+(n?' '+n:''))};
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/\s+/g,'');
const link=(id,c='')=>`<button class="lk${c}" data-go="${id}">${esc(I[id].n)}</button>`;
const gb=d=>d.dl?`<i class="g">${dlN(d)}</i>`:'';
const stat=d=>({at:d.at,sv:d.sv,po:d.po,ng:d.ng?.[0],wt:d.wt,fp:fp0(d),gb:d.gd?.[5],nm:d.R?.[0]?.t=='製作'?d.R[0].m.length:undefined,sell:d.sell})[F.sort];
const SORT=[['id','図鑑の並び'],['name','名前'],['at','攻撃力(最大強化)'],['sv','いちばん高い能力補正'],['gb','ガード強度'],['po','強靭度'],['ng','物理カット率'],['wt','重量'],['fp','消費FP'],['nm','製作の素材の種類数'],['sell','売値']];
/* 消費FP。元データの「20 ( - 10)」は、追加入力の弱と強を表す */
const fp0=d=>{const n=String(d.fp??'').match(/\d+/);return n?+n[0]:undefined};
const fpT=s=>{s=String(s??'').trim();const m=s.match(/^(-|\d+)?\s*\(\s*(-|\d+)\s+(-|\d+)\s*\)$/);if(!m)return s==='0'||s=='-'?'なし':esc(s);const p=[m[2]!='-'&&'弱 '+m[2],m[3]!='-'&&'強 '+m[3]].filter(Boolean).join('・');return m[1]&&m[1]!='-'?`${m[1]}(追加入力 ${p})`:`構えから ${p}`};
const wt=x=>Number.isInteger(x)?x.toFixed(1):x;
const wiki=t=>'https://eldenring.wiki.gg/wiki/'+encodeURIComponent(t.replaceAll(' ','_')).replaceAll('%2F','/');

const inK=d=>!F.kind||(F.kind[0]=='*'?(F.kind=='*z'?!KG.some(g=>g[2].includes(d.k)):KG.find(g=>g[0]==F.kind[1])?.[2].includes(d.k)):d.k==F.kind);
const kindName=v=>v[0]=='*'?KG.find(g=>g[0]==v[1])?.[1]||'その他':v;
let KO=new Set; // 開いているカテゴリ
const GN={m:'素材',i:'アイテム',e:'装備',h:'戦灰',a:'術',t:'追跡中',s:'お気に入り'};
// 種類は、上の分類の中を細かく分けるもの。分類を選んだ時だけ、そのすぐ下に出す。カテゴリを選ぶとその中の種類すべて、下の段を選ぶとその種類だけになる
function kindTree(){
  $('#kindr').hidden=!F.g||F.g=='h';$('#kindl').textContent=(GN[F.g]||'')+'の種類';if($('#kindr').hidden)$('#kindp').hidden=true;
  const c={};D.forEach(d=>{if(!F.g||inG(d))c[d.k]=(c[d.k]||0)+1});
  const known=new Set(KG.flatMap(g=>g[2])),rest=Object.keys(c).filter(k=>!known.has(k)),n=x=>x.toLocaleString();
  const T=[...KG,...(rest.length?[['z','その他',rest]]:[])].map(([k,t,l])=>[k,t,l.filter(x=>c[x])]).filter(g=>g[2].length);
  if(F.kind&&!T.some(([k,,l])=>F.kind=='*'+k||l.includes(F.kind)))F.kind='';
  $('#kindb').innerHTML=`<span>${F.kind?esc(kindName(F.kind)):'すべて'}</span><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  const it=(v,t,q,cl)=>`<button class="${cl}" data-kind="${esc(v)}" aria-pressed="${F.kind==v}"><span>${esc(t)}</span><small>${n(q)}</small></button>`;
  const at=document.activeElement?.closest?.('#kindp')&&document.activeElement.dataset,y=$('#kindp').scrollTop;
  $('#kindp').innerHTML=`<div class="kr">${it('','すべて',Object.values(c).reduce((a,b)=>a+b,0),'ka')}</div>`+(T.length==1&&T[0][2].length>1?T[0][2].map(x=>`<div class="kr">${it(x,x,c[x],'ka')}</div>`).join(''):T.map(([k,t,l])=>{if(l.length==1&&l[0]==t)return`<div class="kr">${it(t,t,c[t],'ka kc')}</div>`;const o=KO.has(k);
    return`<div class="kr"><button class="kx" data-kx="${k}" aria-expanded="${o}" aria-label="${t}の種類を${o?'閉じる':'開く'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>${it('*'+k,t,l.reduce((s,x)=>s+c[x],0),'kc')}</div>${o?`<div class="kl" role="group" aria-label="${t}">${l.map(x=>it(x,x,c[x],'kk')).join('')}</div>`:''}`}).join(''));
  $('#kindp').scrollTop=y;
  if(at)(at.kx!=null?$(`#kindp [data-kx="${at.kx}"]`):[...$$('#kindp [data-kind]')].find(b=>b.dataset.kind==at.kind))?.focus({preventScroll:true});
}
function kindOpen(o,back){
  if(o==!$('#kindp').hidden)return;
  if(o){const g=KG.find(g=>g[2].includes(F.kind));if(g)KO.add(g[0]);if(F.kind[0]=='*')KO.add(F.kind[1]);kindTree()}
  $('#kindp').hidden=!o;$('#kindb').setAttribute('aria-expanded',o);
  if(o){const b=$('#kindp [data-kind][aria-pressed=true]');b?.focus({preventScroll:true});b?.scrollIntoView({block:'nearest'})}else if(back)$('#kindb').focus();
}
/* 一覧 */
// 戦灰は装備から分けて、1つの分類にする
const gOf=d=>d.k=='戦灰'?'h':d.g;
const inG=d=>F.g=='t'?seen(d.id):F.g=='s'?isF(d.id):gOf(d)==F.g;
let MQ=new Map; // 必要素材の名前で見つかった項目 → 当てはまった素材
function filter(){
  const q=norm(F.q);MQ=new Map;if(q&&F.qm)for(const i in USE)if(I[i].z.includes(q))USE[i].forEach(u=>MQ.has(u)||MQ.set(u,i));
  shown=D.filter(d=>(!F.g||inG(d))&&(F.dl===''||(d.dl||0)==F.dl)&&inK(d)&&(F.reg===''||regOf(d).has(+F.reg))&&(!q||F.qn&&d.z.includes(q)||MQ.has(d.id))
    &&F.mats.every(m=>d.R?.some(r=>r.m.some(x=>x[0]==m)||r.b==m||r.v==m))&&(F.skill===''||d.sk?.some(s=>s[0]==F.skill))&&(F.sc===''||d.mc==F.sc)&&(!F.elem||(F.elem=='無'?d.at&&!d.el:d.el?.some(e=>e[0]==F.elem))));
  const s=F.desc?-1:1;
  if(F.sort=='name')shown.sort((a,b)=>s*a.n.localeCompare(b.n,LANG));
  else if(F.sort!='id'){const v=new Map(shown.map(d=>[d,stat(d)]));shown.sort((a,b)=>{const x=v.get(a),y=v.get(b);return(x==null)-(y==null)||(x==null?0:s*(x-y))||a.i-b.i})} // 値のない項目は消さず、いつも末尾に置く
  else if(F.desc)shown.reverse();
  $('#hits').innerHTML='<small>結果</small> '+shown.length.toLocaleString()+'件';chips();
  $('#pad').style.height=shown.length*52+'px';$('#rows').scrollTop=0;rows();
}
// その項目が手に入る地域。落ちている場所、店、落とす敵のいる場所から求める
function regOf(d){if(d.rg)return d.rg;const s=SRC[d.id]||{},o=new Set((s.l||[]).map(x=>FI[x[0]].r));(s.q||[]).forEach(x=>{const p=QU[x[0]].p;if(p!=null)o.add(FI[p].r)});(s.m||[]).forEach(x=>MO[x[0]].h.forEach(p=>o.add(FI[p].r)));return d.rg=o}
const side=d=>{const v=stat(d),s=F.sort;if(!['id','name'].includes(s))return v==null?'—':s=='sell'?v.toLocaleString():s=='nm'?v+' 種':s=='wt'?'重 '+wt(v):s=='fp'?'FP '+v:s=='sv'?STN[d.mc]+' '+top1(d):s=='at'?'攻 '+v:s=='ng'?v+'%':String(v);return d.at?'攻 '+d.at:d.po!=null&&d.ng?'強靭 '+d.po:d.g=='s'&&d.fp?'FP '+fp0(d):''};
const top1=d=>d.s1?.[d.mc]||'';
// 効いている条件を1つずつ外せる札にする。並び替えは条件ではないので含めない
function chips(){
  const t=(i,l)=>F[i]!==''&&F[i]!=null?[[i,l,$('#'+i).selectedOptions[0]?.text||F[i]]]:[];
  const L=[...(F.g=='s'?[['g','','お気に入りだけ']]:F.g?[['g','分類',GN[F.g]]]:[]),...(F.q?[['q',[F.qn&&'名前',F.qm&&'必要素材'].filter(Boolean).join('・'),F.q]]:[]),...(F.kind?[['kind','種類',kindName(F.kind)+(F.kind[0]=='*'?'すべて':'')]]:[]),...t('dl','収録'),...t('reg','地域'),...F.mats.map(m=>['m:'+m,'必要素材',I[m].n]),...t('skill','戦技'),...t('elem','属性'),...t('sc','能力補正')];

  $('#chips').innerHTML='<h2>現在の条件</h2>'+(L.length?'':'<span class="no-c">なし(すべて表示)</span>')+L.map(([k,l,v])=>`<button data-rm="${esc(k)}" aria-label="${esc((l?l+': ':'')+v)}の条件を外す">${l?`<span>${l}:</span>`:''}${esc(v)} <b aria-hidden="true">×</b></button>`).join('')+(L.length>1?'<button id="clear">すべて解除</button>':'');
}
const noCond=()=>{Object.assign(F,{q:'',kind:'',reg:'',mats:[],skill:'',elem:'',sc:'',dl:'',g:''})};
const DIR={id:['図鑑順','逆順'],get name(){return LANG=='en'?['A→Z','Z→A']:['あ→ん','ん→あ']}};
function rows(){
  const b=$('#rows'),a=Math.max(0,(b.scrollTop/52|0)-4),n=(b.clientHeight/52|0)+10;
  $('#pad').innerHTML=shown.slice(a,a+n).map((d,i)=>`<div class="row" style="top:${(a+i)*52}px" aria-current="${d==cur}"><button class="rowb" data-go="${d.id}">${icon(d)}<span><b>${isF(d.id)?'<i class="fm" title="お気に入り">★</i>':''}${esc(d.n)}</b><small>${gb(d)}${esc(d.k)}${MQ.has(d.id)&&!(F.qn&&d.z.includes(norm(F.q)))?'・素材: '+esc(I[MQ.get(d.id)].n):''}${F.g=='t'&&AT.has(d.id)?'・'+esc(why(d.id)):''}</small></span><em>${esc(side(d))}</em></button>${F.g=='s'?`<button class="eye star" data-fv="${d.id}" aria-pressed="true" aria-label="${esc(d.n)}をお気に入りから外す">${STAR}</button>`:`<button class="eye" data-tr="${d.id}" aria-pressed="${isT(d.id)}"${AT.has(d.id)?' data-auto':''} title="${esc(!isT(d.id)&&AT.has(d.id)?'追跡中の項目に使う素材: '+why(d.id):'')}" aria-label="${esc(d.n)}を${isT(d.id)?'追跡リストから外す':AT.has(d.id)?'単独でも追跡する(素材として追跡中)':'追跡リストに入れる'}">${EYE}</button>`}</div>`).join('')||(`<p>${F.g=='s'&&!fl().length?'お気に入りはまだありません。項目を開いて、名前の横の星を押すと、ここに並びます。':F.g=='t'&&!tl().length?'追跡リストは空です。項目を開いて、名前の横の目のアイコンを押すと、ここに並びます。':'条件に合う項目がありません。'}</p>`+(F.g=='t'&&!tl().length||F.g=='s'&&!fl().length||!$('#chips button')?'':'<button id="clear2">条件をすべて解除</button>'));if(!shown.length)$('#pad').innerHTML=`<div class="none">${$('#pad').innerHTML}</div>`;
}
function controls(){
  if(F.kind&&(!F.g||F.g=='e'&&F.kind=='戦灰')){const d=D.find(inK);F.g=d?gOf(d):''}if(F.g=='h')F.kind=''; // 以前に保存した、分類なしの種類だけの条件
  $$('#grp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==F.g));$('#favbtn').setAttribute('aria-pressed',F.g=='s');
  kindTree();
  ['dl','reg','skill','elem','sc','sort','q'].forEach(i=>$('#'+i).value=F[i]);
  ['qn','qm'].forEach(i=>$('#'+i).setAttribute('aria-pressed',F[i]));$('#q').placeholder=[F.qn&&'名前',F.qm&&'必要素材'].filter(Boolean).join('・')+'で検索';
  $$('[data-eq]').forEach(x=>x.hidden=F.g=='m'||F.g=='i'||F.g=='h'&&!x.querySelector('#skill')||F.g=='a'&&x.dataset.eq!='s');{const l=DIR[F.sort]||['小さい順','大きい順'];$('#dir').textContent=l[+F.desc];$('#dir').setAttribute('aria-label',`並び順: ${l[+F.desc]}。押すと${l[+!F.desc]}`)}
}
const refresh=()=>{controls();filter();save()};

/* レシピ */
const node=(id,x='',c='')=>`<button class="node ${c}" data-go="${id}">${icon(I[id])}<span>${esc(I[id].n)}${x}${gb(I[id])}</span></button>`;
const hasSrc=id=>['l','m','q'].some(k=>SRC[id]?.[k]?.length),haveSrc=id=>['l','q','m'].find(k=>SRC[id]?.[k]?.length);
// カードの一番下のアクション行。ph の付いたものはスマートフォンだけに出す(広い画面では、横に詳細パネルが出ているので要らない)。スマートフォンでは、カードが長い間は画面の下に付いて見える
const side3=(d,u)=>{const t=haveSrc(d.id),m=subjects().length,b=(a,on,l,no,p,x,c='ph')=>`<button class="${c}" ${a}${on?'':' disabled'} aria-label="${on?l:no}" title="${on?l:no}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>${x}</button>`;
  return`${b('data-tab="perf"',1,'詳細を見る','','M4 4h16v16H4zM14 4v16','詳細')}${b(`data-tab="${t}"`,t,'入手先を見る','入手先の情報はありません','M12 3v11M7.500 9.500L12 14l4.500-4.500M4 14v6h16v-6','入手先')}${b('data-m="map"',m,'マップで見る','マップに出せる場所はありません','M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14','マップ')}${u?b(`data-mat="${d.id}"`,1,'一覧をこの素材で絞り込む','','M4 5h16l-6 7.500V19l-4-2v-4.500z','<span><i>一覧をこの素材で</i>絞り込む</span>',''):''}`};
const RT={'製作':['製作に必要な素材','製作'],'最大まで強化':['最大までに必要なもの','強化'],'追憶と交換':['交換に必要なもの','交換'],'仕立て直し':['仕立て直す前の防具','仕立て直し']};
const need=(id,n,s)=>`<button data-go="${id}">${icon(I[id])}<span><b>${esc(I[id].n)}</b><small>${gb(I[id])}${esc(s||I[id].k)}</small></span><em>${n?'×'+n:''}</em></button>`;
const useT=(d,u)=>{const r=I[u].R.find(r=>r.m.some(m=>m[0]==d.id));return r?` <b>×${r.m.find(m=>m[0]==d.id)[1]}</b>`:` <small>${I[u].R[0].b==d.id?'作り方が載っている':'容器に使う'}</small>`};
// 強化の段階。LV は項目ごとの今の段階(なし=強化前、't'=最大までの合計)。カードは今の段階、レシピは次の段階に必要なものを出す。steps は [素材,個数] を＋1から順に並べたもの。12個の鍛石は、2個、4個、6個の3段階に分かれる
const steps=r=>r.m.flatMap(([id,n])=>n==12?[[id,2],[id,4],[id,6]]:[[id,n]]);
// 必要なもの(素材とルーン)と、強化の結果(攻撃力)は、枠を分けて混ざらないようにする
const runeRow=n=>`<div class="ru">${icon({k:'ルーン'})}<span><b>ルーン</b>${n?'':'<small>数は元データにありません</small>'}</span><em>${n?n.toLocaleString():'—'}</em></div>`;
const upRes=(d,a,b)=>d.al?`<section class="need upr"><h4>強化の結果</h4><dl><dt>攻撃力</dt><dd>${d.al[a]} → <b>${d.al[b]}</b> <i>＋${d.al[b]-d.al[a]}</i></dd></dl></section>`:'';
const lvName=l=>l?'＋'+l:'強化前';
function lvPick(d,S,v){const all=v=='t';return`<div class="seg" role="group" aria-label="強化の素材の出し方"><button id="lv1" data-lv="0" aria-pressed="${!all}">段階ごと</button><button id="lvt" data-lv="t" aria-pressed="${all}">最大までの合計</button></div>`+(all?'':`<div class="lv"><label for="lvs">今の段階</label><button data-lv="${v-1}" id="lvp" aria-label="1つ前の段階" ${v?'':'disabled'}>−</button><select id="lvs">${[0,...S.map((_,i)=>i+1)].map(i=>`<option value="${i}"${i==v?' selected':''}>${lvName(i)}${i==S.length?'(最大)':''}</option>`).join('')}</select><button data-lv="${v+1}" id="lvn" aria-label="次の段階" ${v<S.length?'':'disabled'}>＋</button></div>`)}
function setLv(l,f){LV[cur.id]=l=='t'?l:+l;recipe();const x=f&&$('#'+f);if(x)(x.disabled?$('#lvs'):x).focus({preventScroll:true})}
function recipe(){
  const d=cur,R=d.R||[],r=R[rec]||null,use=USE[d.id]||[];
  const ks=[...new Set(use.map(u=>I[u].k))],ul=use.filter(u=>!useK||I[u].k==useK),up=r?.t=='最大まで強化',S=up?steps(r):[],lv=up?LV[d.id]??0:0,one=up&&lv!='t',l=one?lv:0,top=one&&l==S.length,ms=top?[]:one?[S[l]]:r?.t=='仕立て直し'?[]:r?.m;
  // 元になる装備はカードの上、その先はカードの下、素材はカードの中だけに出す。強化は、1つ前と1つ先の段階を元と先として扱う
  const lvNode=x=>`<button class="node par" data-lv="${x}">${icon(d)}<span>${esc(d.n)} ${x?'＋'+x:'(強化前)'}</span></button>`;
  const par=l?lvNode(l-1):r?.t=='仕立て直し'?r.m.map(m=>node(m[0],'','par')).join(''):'',nx=one&&!top?lvNode(l+1):'';
  $('#recipe').innerHTML=`<svg id="wire" aria-hidden="true"></svg>
  ${par?`<div class="top"><h3>${l?'1つ前の段階':RT[r.t][0]}</h3><div class="nodes" id="up">${par}</div></div>`:''}
  <article class="card" id="card"><header>${icon(d)}<h2>${esc(d.n)}${l?` ＋${l}`:''}</h2><div class="hb">${tbtn(d)}${fbtn(d)}</div></header>
  <dl class="spec"><div><dt>種類</dt><dd>${esc(d.k)}</dd></div><div class="n">${d.wt!=null?`<dt>重量</dt><dd>${wt(d.wt)}</dd>`:d.fp?`<dt>消費FP</dt><dd>${fp0(d)??'—'}</dd>`:`<dt>所持数</dt><dd>${d.carry||'—'}</dd>`}</div><div><dt>収録</dt><dd${d.dl?' class="gr"':''}>${dlN(d)}</dd></div></dl>
  ${d.ori?`<p class="unl"><span>最初から持つ素性</span><b>${d.ori.map(esc).join('、')}</b></p>`:''}${whyRow(d)}${d.x?'<p class="unl"><span>補足</span>日本語名が元データにないため、英語名で表示しています。</p>':''}
  ${R.length>1?`<div class="seg" role="group" aria-label="レシピの切り替え">${R.map((x,i)=>`<button data-rec="${i}" aria-pressed="${i==rec}">${RT[x.t][1]}${R.filter(y=>y.t==x.t).length>1?' '+(i+1):''}</button>`).join('')}</div>`:''}
  ${up?lvPick(d,S,lv):''}${top?nt('これ以上は強化できません。'):''}${r?`${ms.length?`<section class="need"><h4>${one?`＋${l+1}にするのに必要なもの`:RT[r.t][0]}<span>素材${ms.length}種${r.y>1?`・${r.y}個できる`:''}</span></h4>${ms.map(m=>need(...m)).join('')}${up?runeRow(d.rc&&(one?d.rc[l]:d.rc.reduce((a,b)=>a+b,0))):r.rn?runeRow(r.rn):''}</section>`:''}${r.b||r.v?`<section class="need"><h4>先に必要なもの</h4>${r.b?need(r.b,0,'作り方が載っている製法書'):''}${r.v?need(r.v,0,'中身を使うと戻ってくる容器'):''}</section>`:''}${up?(top?'':upRes(d,l,one?l+1:S.length))+(one?'':`<section class="need stp${d.al?' at':''}"><h4>段階ごとの内訳<span>押すと、その段階を表示</span></h4><div class="sh"><span>段階</span><span>必要なもの</span>${d.al?'<span>攻撃力</span>':''}</div>${S.map(([id,n],i)=>`<button data-lv="${i}" aria-label="＋${i+1}にするのに必要なものを表示"><b>＋${i+1}</b><span>${esc(I[id].n)} ×${n}${d.rc?`<small>${d.rc[i].toLocaleString()}ルーン</small>`:''}</span>${d.al?`<em>${d.al[i+1]}</em>`:''}</button>`).join('')}</section>`):r.t=='仕立て直し'?'<p class="mut">祝福や鍛冶師のもとで仕立て直すと、この見た目と性能に変わります。</p>':''}`
    :nt(esc(noRecipe(d)))}
  <div class="sd${use.length?'':' ph'}" role="group" aria-label="この項目の操作">${side3(d,use.length)}</div></article>
  ${nx?`<div class="below"><h3>次の段階</h3><div class="nodes" id="down">${nx}</div></div>`:''}
  ${use.length?`<div class="below"><h3>これを使うもの ${use.length}件</h3><div class="filt" ${ks.length<2?'hidden':''}><button data-uk="" aria-pressed="${!useK}">すべて</button>${ks.map(k=>`<button data-uk="${esc(k)}" aria-pressed="${k==useK}">${esc(k)} ${use.filter(u=>I[u].k==k).length}</button>`).join('')}</div><div class="nodes"${nx?'':' id="down"'}>${ul.slice(0,useN).map(u=>node(u,useT(d,u))).join('')}</div>${ul.length>useN?`<button class="more" data-more>さらに表示(残り ${ul.length-useN}件)</button>`:''}</div>`:nx?'':'<div class="below"><h3>これを使うレシピはデータにありません</h3></div>'}`;
  wire();
}
const noRecipe=d=>d.mx===0||d.s1?'この武器は強化できません。':d.g=='e'?'製作や強化はできない項目です。':d.g=='s'?'製作や強化はできない項目です。':'製作では作れません。';

function wire(){
  const w=$('#wire'),c=$('#card');if(!w||!c||$('#recipe').hidden)return;const o=$('#recipe'),b=o.getBoundingClientRect(),X=e=>{const r=e.getBoundingClientRect();return{x:r.left-b.left+o.scrollLeft+r.width/2,t:r.top-b.top+o.scrollTop,b:r.bottom-b.top+o.scrollTop,w:r.width}};
  const k=X(c);let p='';const L=(x1,y1,x2,y2)=>p+=`<path d="M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}"/>`;
  const u=[...($('#up')?.children||[])].map(X),mb=Math.max(...u.map(e=>e.b));u.filter(e=>e.b>mb-8).forEach((e,i,a)=>L(e.x,e.b,k.x+(i-(a.length-1)/2)*Math.min(70,k.w/8),k.t));
  const dn=[...($('#down')?.children||[])].map(X);if(dn.length){const h=$('#down').closest('.below').querySelector('h3'),y=X(h).t;L(k.x,k.b+10,k.x,y-3)}
  w.innerHTML=p;
}

/* 情報 */
const kv=a=>(a=a.filter(x=>x[1]!=null&&x[1]!=='')).length?`<table><tbody>${a.map(x=>`<tr><th>${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</tbody></table>`:'';
const grid=(h,R)=>`<table class="gt"><thead><tr><th></th>${h.map(x=>`<th class="num">${x}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr><th>${r[0]}</th>${r[1].map(x=>`<td class="num">${x===0||x==='-'||x==null?'<span class="mut">–</span>':x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
// 詳細のカード。tiles は見出しと大きな数値の組、pc は見出しと中身、sec は見出しの線、fc は名前・中身・下のアクション
const tiles=a=>`<dl class="tiles">${a.filter(x=>x).map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const pc=(t,b)=>b?`<section class="pc"><h3>${t}</h3><div>${b}</div></section>`:'';
// 注釈: データではない説明や「データなし」の知らせ。カードと見分けられるように、枠を付けず黄色系の背景で出す
const nt=(b,act='')=>`<div class="nt"><p>${b}</p>${act}</div>`;
const sec=(t,b)=>`<section class="fsec"><h3 class="ln">${t}</h3>${b}</section>`;
const fc=(t,b,act='')=>`<article class="pc">${t?`<h4>${t}</h4>`:''}<div>${b}</div>${act?`<div class="pa">${act}</div>`:''}</article>`;
function perf(d){
  let h='';const money=x=>x?x.toLocaleString()+' ルーン':null,s5=STN.map(x=>x[0]);
  if(d.s1!=null){
    const t=ATN.map((n,i)=>[n,i]).filter(([,i])=>d.a0[i]||d.a1[i]);
    h=tiles([d.mx&&['攻撃力<br>強化前',d.a0.reduce((a,b)=>a+b,0)],[`攻撃力<br>${d.mx?'＋'+d.mx:'強化なし'}`,d.at],['重量',wt(d.wt??0)]])+nt('能力値による上乗せを含まない、基礎の値です。')
    +(t.length?pc('攻撃力の内訳',grid(t.map(x=>x[0]),d.mx?[['強化前',t.map(x=>d.a0[x[1]])],['＋'+d.mx,t.map(x=>d.a1[x[1]])]]:[['攻撃力',t.map(x=>d.a1[x[1]])]])):'')
    +pc('能力値',grid(s5,[['必要',d.rq],...(d.mx?[['補正(強化前)',[...d.s0]],['補正(＋'+d.mx+')',[...d.s1]]]:[['補正',[...d.s1]]])]))
    +pc('そのほか',kv([['状態異常',d.el?.filter(e=>STAT.includes(e[0])).map(e=>`<span data-t>${e[0]}</span> ${e[1]}`).join('、')],['致命',d.cr],['戦技',d.sk?.map(s=>esc(SK[s[0]].n)).join('、')],['戦技の消費FP',d.sk&&d.fp!=null?fpT(d.fp):null],['売値',money(d.sell)]]));
    if(d.gd)h+=pc('ガード時のカット率(強化前)',grid(ATN,[['カット率',d.gd.slice(0,5).map(x=>Math.round(x))]])+kv([['ガード強度',d.gd[5]]]));
    if(d.af)h+=pc('戦灰で変質した時(＋25)',`<table class="gt" data-af><thead><tr><th>変質</th><th class="num">攻撃</th>${s5.map(x=>`<th class="num">${x}</th>`).join('')}</tr></thead><tbody>${d.af.map(([k,a,s,z])=>`<tr><th>${AFN[k]}${z.length?`<br><span class="mut">${z.map(e=>e.join('')).join(' ')}</span>`:''}</th><td class="num">${a}</td>${[...s].map(x=>`<td class="num">${x=='-'?'<span class="mut">–</span>':x}</td>`).join('')}</tr>`).join('')}</tbody></table>`)}
  else if(d.ng){h=tiles([['強靭度',d.po??0],['物理カット',d.ng[0]+'%'],['重量',wt(d.wt??0)]])+pc('カット率(%)',kv(['標準','打撃','斬撃','刺突','魔力','炎','雷','聖'].map((n,i)=>[n,d.ng[i]])))+(d.rs?pc('耐性',kv([['免疫(毒・腐敗)',d.rs[0]],['頑健(出血・冷気)',d.rs[1]],['正気(睡眠・発狂)',d.rs[2]],['抗死(死)',d.rs[3]]])):'')+pc('そのほか',kv([['売値',money(d.sell)]]));
    const se=D.filter(x=>x!=d&&x.ng&&x.se===d.se);if(se.length)h+=pc('同じ一式の防具','<p>'+se.map(x=>link(x.id)).join('、')+'</p>')}
  else if(d.k=='戦灰')h=pc('戦灰の情報',kv([['戦技',d.sk?.map(s=>esc(SK[s[0]].n)).join('、')],['消費FP',d.fp!=null?fpT(d.fp):null],['付けられる変質',d.aa],['付けられる武器',esc(d.us)]]));
  else if(d.g=='a')h=d.k=='遺灰'?tiles([d.fp!=null&&['消費FP',d.fp],d.hp!=null&&['消費HP',d.hp],['強化の上限','＋10']]):tiles([['消費FP',fp0(d)??'—'],['記憶スロット',d.slo??'—']])+pc('必要な能力値',grid(STN.slice(2),[['必要',d.rq.slice(2)]]))+pc('そのほか',kv([['消費FP',/\(/.test(d.fp)?esc(d.fp)+'(かっこ内は、ためた時や続けた時)':null],['消費スタミナ',d.sta],['売値',money(d.sell)]]));
  else h=pc('基本の情報',kv([['重量',d.wt!=null?wt(d.wt):null],['攻撃力',d.a0?d.a0.map((x,i)=>x?ATN[i]+' '+x:'').filter(Boolean).join('、'):null],['所持できる数',d.carry],['保管できる数',d.store],['買値',money(d.buy)],['売値',money(d.sell)],['種類',esc(d.k)]]));
  return h+`<p class="mut">${LANG=='en'?'日本語名: '+esc(d.j):'英語名: '+esc(d.e)}</p>`;
}
const ELT={'魔力':'魔力属性の攻撃力が増加する。','炎':'炎属性の攻撃力が増加する。','雷':'雷属性の攻撃力が増加する。','聖':'聖属性の攻撃力が増加する。','毒':'たまると、しばらくHPが減り続ける。','腐敗':'たまると、毒より強くHPが減り続ける。','出血':'たまると、最大HPに応じた大きなダメージを与える。','冷気':'たまるとダメージを与え、しばらく受けるダメージを増やす。','睡眠':'たまると眠らせる。','発狂':'たまると、褪せ人や人の姿の敵にHPとFPのダメージを与える。','死':'たまると、褪せ人や人の姿の敵を即死させる。'};
// 言葉の説明。詳細の見出しや表の項目名がこの言葉と同じなら、押すと説明を出す。すべて独自に書いた文
const GL={'攻撃力':'武器そのものの攻撃力。物理と、魔力・炎・雷・聖の属性の値を合計したもの。実際の攻撃力は、能力値に応じて上乗せされる。','重量':'装備の重さ。身に着けた装備の合計が重くなると、回避の動きが遅くなる。','強靭度':'攻撃を受けた時の、体勢の崩れにくさ。高いほど、よろめきにくい。','物理カット':'受ける物理ダメージを減らす割合。','カット率':'受けるダメージを減らす割合。攻撃の種類や属性ごとに決まっている。','ガード時のカット率':'盾や武器でガードした時に、受けるダメージを減らす割合。','ガード強度':'ガードした時の、スタミナの減りにくさ。高いほど、多くの攻撃を受け止められる。','物理':'属性を持たない攻撃。標準・打撃・斬撃・刺突の4つの種類がある。','標準':'物理攻撃の種類の一つ。偏りのない、基本の攻撃。','打撃':'物理攻撃の種類の一つ。槌などで叩く攻撃。','斬撃':'物理攻撃の種類の一つ。刀や曲剣などで斬る攻撃。','刺突':'物理攻撃の種類の一つ。槍や刺剣などで突く攻撃。','魔力':'攻撃の属性の一つ(能力値ではない)。輝石の魔術や、魔力の変質などが持つ。','炎':'攻撃の属性の一つ。炎の祈祷や、炎・炎術の変質などが持つ。','雷':'攻撃の属性の一つ。雷の祈祷や、雷の変質などが持つ。','聖':'攻撃の属性の一つ。黄金樹の祈祷や、神聖の変質などが持つ。','属性と状態異常':'属性は、魔力・炎・雷・聖の4つで、攻撃力に加わる。状態異常は、攻撃を当てるたびに蓄積し、たまりきると効果が出る。','状態異常':'毒や出血など、攻撃を当てるたびに蓄積し、たまりきると出る効果。','蓄積値':'1回の攻撃でたまる、状態異常の量。大きいほど、早く効果が出る。','毒':'状態異常の一つ。たまると、しばらくHPが減り続ける。','腐敗':'状態異常の一つ。たまると、毒より強くHPが減り続ける。','出血':'状態異常の一つ。たまると、最大HPに応じた大きなダメージを与える。','冷気':'状態異常の一つ。たまるとダメージを与え、しばらく受けるダメージを増やす。','睡眠':'状態異常の一つ。たまると眠らせる。','発狂':'状態異常の一つ。たまると、褪せ人や人の姿の敵にHPとFPのダメージを与える。','死':'状態異常の一つ。たまると、褪せ人や人の姿の敵を即死させる。','免疫':'毒と腐敗へのかかりにくさ。','頑健':'出血と冷気へのかかりにくさ。','正気':'睡眠と発狂へのかかりにくさ。','抗死':'即死(死の状態異常)へのかかりにくさ。','必要':'武器や術を正しく使うのに必要な能力値。筋=筋力、技=技量、知=知力、信=信仰、神=神秘。','補正':'能力値を上げた時の、攻撃力の伸びやすさ。Sが最も大きく、A、B、C、D、Eの順に小さくなる。','致命':'背後からの一撃や、体勢を崩した敵への一撃の強さ。100が標準で、大きいほど強い。','戦技':'武器に付いている特別な技。多くはFPを使う。','戦技の消費FP':'戦技を1回使うのに必要なFP。','消費FP':'使うのに必要なFP。','消費HP':'使うのに必要なHP。','消費スタミナ':'使う時に減るスタミナ。','記憶スロット':'魔術や祈祷を覚える枠。この数だけ枠を使う。','付けられる変質':'この戦灰を付けた時に選べる変質。','変質':'武器の性質を変えること。戦灰を付ける時に選び、攻撃力の属性や能力補正が変わる。','最初から持つ素性':'素性は、ゲームを始める時に選ぶ主人公の生い立ち。最初の能力値と装備が決まる。','落とす率':'敵を倒した時に落とす確率。発見力を上げると、落としやすくなる。','変質:重厚':'筋力の補正が高くなる変質。','変質:鋭利':'技量の補正が高くなる変質。','変質:上質':'筋力と技量の補正が高くなる変質。','変質:炎':'炎属性が付き、筋力の補正が高くなる変質。','変質:炎術':'炎属性が付き、信仰の補正が高くなる変質。','変質:雷':'雷属性が付き、技量の補正が高くなる変質。','変質:神聖':'聖属性が付き、信仰の補正が高くなる変質。','変質:魔力':'魔力属性が付き、知力の補正が高くなる変質。','変質:冷気':'魔力属性と冷気が付き、知力の補正も加わる変質。','変質:毒':'毒が付き、神秘の補正も加わる変質。','変質:血':'出血が付き、神秘の補正も加わる変質。','変質:神秘':'神秘の補正が高くなる変質。'};
function terms(){
  const seen=new Set;
  for(const el of $$('#body :is(th,dt,h3,[data-t])')){
    const t=[...el.childNodes].find(n=>n.nodeType==3&&n.data.trim());if(!t)continue;
    const w=t.data.trim().replace(/\(.*$/,''),k=el.closest('[data-af]')&&el.closest('tbody')?'変質:'+w:w;
    if(!GL[k]||seen.has(k))continue;seen.add(k);
    const b=document.createElement('button');b.className='tm';b.dataset.term=k;b.setAttribute('aria-haspopup','dialog');b.textContent=t.data.trim();t.replaceWith(b);
  }
}
function term(b){
  const p=$('#gl'),k=b.dataset.term;$('#glt').textContent=k.replace(':','「')+(k.includes(':')?'」':'');$('#glb').textContent=GL[k];p.showPopover();
  const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  p.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';p.style.top=(r.bottom+8+h>innerHeight&&r.top-h-8>=8?r.top-h-8:Math.max(8,Math.min(r.bottom+8,innerHeight-h-8)))+'px';
}
function effect(d){
  let h='';const wk=d.w===0?'':`<a href="${wiki(d.w||d.e)}" target="_blank" rel="noopener">英語のwikiで見る</a>`;
  if(d.fx)h+=sec(d.g=='e'?'特別な効果':'効果',fc('',`<p>${esc(d.fx).replaceAll('\n','<br>')}</p>`,wk)+nt(`内容を短くまとめた独自の要約です。${wk?'くわしい内容は、リンク先で確認してください。':''}`));
  if(d.sk)h+=sec('戦技',d.sk.map(s=>{const g=d.k!='戦灰'&&D.find(x=>x.k=='戦灰'&&x.sk?.[0][0]==s[0]),n=D.filter(x=>x!=d&&x.k!='戦灰'&&x.sk?.some(y=>y[0]==s[0])).length;return fc(esc(SK[s[0]].n),kv([['消費FP',d.fp!=null?fpT(d.fp):null]])+`<p>${g?`${esc(g.n)}があれば、ほかの武器にも付けられます。`:d.k=='戦灰'?'武器に付けると使えるようになります。':n?'戦灰はありません。この戦技が付いた武器を手に入れると使えます。':'戦灰はありません。この武器だけの戦技です。'}</p>`,(g?`<button data-go="${g.id}">この戦技の戦灰を見る</button><button data-src="${g.id}">戦灰の入手先を見る</button>`:'')+(n?`<button data-sk="${s[0]}">この戦技を使える装備を探す</button>`:''))}).join(''));
  if(d.el)h+=sec('属性と状態異常',d.el.map(e=>fc(STAT.includes(e[0])?e[0]:e[0]+'属性',(STAT.includes(e[0])&&e[1]?kv([['蓄積値',e[1]]]):'')+`<p>${ELT[e[0]]||''}</p>`)).join(''));
  if(d.af)h+=sec('変質',fc('戦灰による変質','<p>戦灰を付けると、属性と能力補正を変えられます。</p>','<button data-tab="perf">変質した時の数値を見る</button>'));
  return h||nt(d.g=='e'?'特別な効果はありません。':`使用効果のデータはありません。${USE[d.id]?`${USE[d.id].length}件のレシピで使います。`:''}`);
}
const pct=p=>p!=null?p+'%':'<span class="mut">率不明</span>',pbar=p=>`<div class="bar"><i style="width:${p||0}%"></i></div>`;
// 自分の入手先に加えて、交換に使う追憶や、仕立て直す前の防具の入手先も見せる
const targets=()=>[cur.id,...new Set((cur.R||[]).filter(r=>r.t!='最大まで強化'&&(r.t!='製作'||!hasSrc(cur.id))).flatMap(r=>r.m.map(m=>m[0])))];
// 場所・店・敵のタブ。ほかの項目(交換に使う追憶など)の入手先は、名前の見出しを付けて分ける
function srcTab(key,fn,none){
  const t=targets();let h='',any=0;
  for(const id of t){const l=SRC[id]?.[key]||[];if(!l.length)continue;any+=l.length;if(id!=cur.id)h+=`<h3 class="ot">${link(id)}の入手先</h3>`;h+=fn(l)}
  const wk=cur.w===0?'':`<a href="${wiki(cur.w||cur.e)}" target="_blank" rel="noopener">英語のwikiで見る</a>`;
  return h+(cur.ori&&key=='l'?sec('最初から持つ素性',fc(cur.ori.map(esc).join('、'),'<p>この素性で始めると、最初から持っています。</p>')):'')
    +nt((any?'wikiの本文から、場所や入手方法だけを抜き出したものです。':none)+(wk?'くわしい内容は、リンク先で確認してください。':''),wk);
}
const plc=(i,c='')=>`<button class="lk${c}" data-place="${i}">${esc(FI[i].n)}</button>`;
const mark=x=>typeof x=='number'?FI[x].n:'祝福「'+x.split('|')[LANG=='en'?1:0]+'」';
// 場所: 地域ごとに線で区切り、同じ場所は1枚のカードにまとめる
function locs(l){
  const g=new Map;l.forEach(x=>{const r=FI[x[0]].r,m=g.get(r)||g.set(r,new Map).get(r);(m.get(x[0])||m.set(x[0],[]).get(x[0])).push(x)});
  return[...g].sort((a,b)=>a[0]-b[0]).map(([r,m])=>sec(esc(REG[r].n),[...m].map(([p,a])=>fc(esc(FI[p].n),
    `<table class="lt"><tbody>${a.map(x=>`<tr><th>${x[1]}${x[4]?.length?': '+[...new Set(x[4])].map(k=>esc(MO[k].n)).join('、'):''}${x[3]?.length?`<br>目印: ${x[3].map(k=>esc(mark(k))).join('、')}`:''}</th><td class="num">${x[2]>1?'×'+x[2]:''}</td></tr>`).join('')}</tbody></table>`,
    `<button data-place="${p}">マップで見る</button>`+[...new Set(a.flatMap(x=>x[4]||[]))].map(k=>`<button data-mon="${k}">敵「${esc(MO[k].n)}」の場所を見る</button>`).join(''))).join(''))).join('');
}
const mons=l=>sec('落とす敵',l.map(x=>{const M=MO[x[0]];return fc(esc(M.n)+(M.b?' <span class="tag">ボス</span>':''),
  kv([['落とす率',pct(x[1])+(x[1]!=null?pbar(x[1]):'')],['落とす数',x[2]>1?'×'+x[2]:null],['出る場所',M.h.length?M.h.slice(0,3).map(p=>esc(FI[p].n)).join('、')+(M.h.length>3?'ほか':''):null]]),M.h.length?`<button data-mon="${x[0]}">出る場所をマップで見る</button>`:'')}).join(''));
const shops=l=>sec('売っている店',[...l].sort((a,b)=>a[1]-b[1]).map(x=>{const q=QU[x[0]];return fc(esc(q.n),
  kv([[x[3]?'交換に使うもの':'値段',x[3]?`${esc(I[x[3]].n)} ×${x[1]}`:x[1].toLocaleString()+' ルーン'],['買える数',x[2]<0?'何個でも':x[2]?x[2]+'個まで':'条件あり'],['店の場所',q.p!=null?esc(FI[q.p].n):null]]),q.p!=null?`<button data-place="${q.p}">マップで見る</button>`:'')}).join(''));
const TABS=[['perf','性能'],['fx','効果'],['l','場所'],['q','店'],['m','敵']];

/* 評価: 攻略サイトの記事へのリンクだけを置く(index.html の #rl)。評価の内容や、評価されている項目の一覧は、要約でも載せない */
function info(){
  const n=k=>targets().reduce((a,t)=>a+(SRC[t]?.[k]?.length||0),0);
  $('#ihead').innerHTML=`${icon(cur)}<div><b>${esc(cur.n)}</b><small>${esc(cur.k)}の詳細</small></div>`;
  $('#tabs').innerHTML=TABS.map(([k,t])=>`<button role="tab" data-tab="${k}" aria-selected="${tab==k}" tabindex="${tab==k?0:-1}" id="t-${k}" aria-controls="body"${k.length==1&&!n(k)?' class="no0"':''}>${t}${k.length==1&&n(k)?`<small>${n(k)}</small>`:''}</button>`).join('');
  $('#body').innerHTML=tab=='perf'?perf(cur):tab=='fx'?effect(cur):tab=='l'?srcTab('l',locs,'落ちている場所はデータにありません。店や敵の欄も見てください。'):tab=='q'?srcTab('q',shops,'売っている店はデータにありません。'):srcTab('m',mons,'落とす敵はデータにありません。');
  terms();$('#gl').hidePopover();$('#body').scrollTop=0;$('#body').setAttribute('aria-labelledby','t-'+tab);
}

/* ツリー: 生産チェーン(材料→今の項目→作れるもの) */
let tz=false; // 名前を並べる大きさで見る

function chainT(){
  const src=(d,R,seen)=>seen.size>6||!R?[]:R.m.filter(m=>!seen.has(m[0])).map(([id,n])=>({id,q:'×'+n,k:src(I[id],!gear(I[id])&&I[id].R?.[0],new Set([...seen,id]))}));
  const out=(id,seen)=>{
    const u=(USE[id]||[]).filter(x=>!seen.has(x)),it=u.filter(x=>!gear(I[x])),eq=u.filter(x=>gear(I[x])),by={};eq.forEach(x=>(by[I[x].k]??=[]).push(x));
    // 数が多い時は、種類ごとにまとめる
    if(it.length>12){it.forEach(x=>(by[I[x].k]??=[]).push(x));eq.push(...it.splice(0))}
    return[...it.map(x=>({id:x,k:seen.size<4?out(x,new Set([...seen,x])):[]})),...(eq.length>6?KG.flatMap(g=>g[2]).filter(k=>by[k]).map(k=>({grp:k,of:id,t:`${k} ${by[k].length}件`,k:[]})):eq.map(x=>({id:x,k:[]})))]};
  const s=new Set([cur.id]),a=src(cur,cur.R?.[rec],s),b=out(cur.id,s);return a.length||b.length?{a,b}:null;
}
const hasTree=()=>!!(cur&&chainT());
// 段(x)と行(y)を決める。派生は先頭の子と同じ行に置いて、本筋をまっすぐに見せる
function lay(t,first){let row=0;const N=[],w=(n,x,p)=>{const o={...n,x,p};N.push(o);const k=n.k.map(c=>w(c,x+1,o));o.y=k.length?first?k[0].y:(k[0].y+k.at(-1).y)/2:row++;return o};w(t,0,null);return N}
function tree(){
  const el=$('#tree'),dv=null,ch=chainT();if(!ch){el.innerHTML=nt('この項目には、レシピのつながりがありません。');return}
  const kind='c';let N;
  {const A=lay({id:cur.id,k:ch.a}),B=lay({id:cur.id,k:ch.b}),d=A[0].y-B[0].y;A.forEach(o=>o.x=-o.x);B.forEach(o=>{o.y+=d;if(o.p==B[0])o.p=A[0]});N=[...A,...B.slice(1)]}
  const x0=Math.min(...N.map(o=>o.x)),y0=Math.min(...N.map(o=>o.y));N.forEach(o=>{o.x-=x0;o.y-=y0});
  const C=Math.max(...N.map(o=>o.x))+1,R=Math.max(...N.map(o=>o.y))+1,me=N.find(o=>o.id==cur.id),route=new Set;for(let o=me;o;o=o.p)route.add(o);
  const w=matchMedia('(max-width:640px),(pointer:coarse)').matches?152:176,h=52;
  el.innerHTML=`<div class="th"><h2>生産チェーン</h2><div class="seg" id="tz" role="group" aria-label="表示の大きさ"><button data-tz="" aria-pressed="${!tz}">全体</button><button data-tz="1" aria-pressed="${tz}">名前を表示</button></div></div><div id="tbox" tabindex="-1"></div><p class="note" id="tn">左が材料、右が作れるものです。丸を押すと、その項目に切り替わります。</p>`;
  const box=$('#tbox'),W=box.clientWidth-2,H=box.clientHeight-2,pd=8,fits=C*Math.min(w,118)<=W&&R*h<=H;$('#tz').hidden=fits;
  const full=fits||tz,cw=full?fits?Math.min(W/C,240):w:(W-pd*2)/C,rh=full?fits?Math.min(H/R,72):h:Math.min((H-pd*2)/R,64),X=o=>(o.x+.5)*cw+(full&&!fits?0:(W-C*cw)/2),Y=o=>(o.y+.5)*rh+(full&&!fits?0:(H-R*rh)/2);
  const r=Math.max(9,Math.min(14,cw/2-2,rh/2-2)),lb=o=>o.grp?o.t:I[o.id].n;
  $('#tn').textContent=full?kind=='d'?'太い線は、今の項目までの道筋です。':'左が材料、右が作れるものです。':'左が材料、右が作れるものです。丸を押すと、その項目に切り替わります。';
  const line=o=>{const p=o.p,a=X(p),b=Y(p),c=X(o),d=Y(o),m=(a+c)/2;return`<path class="${route.has(o)&&kind=='d'?'rt':''}" d="M${a} ${b}H${m}V${d}H${c}"/>`};
  box.innerHTML=`<div class="tc" style="width:${full&&!fits?C*cw:W}px;height:${full&&!fits?R*rh:H}px"><svg aria-hidden="true">${N.filter(o=>o.p).sort((a,b)=>route.has(a)-route.has(b)).map(line).join('')}</svg>${N.map(o=>{const on=o==me,a=o.grp?`data-tg="${esc(o.grp)}" data-of="${o.of}"`:`data-go="${o.id}"`,n=lb(o);
    return full?`<button class="tn${on?' me':route.has(o)&&kind=='d'?' an':''}" ${a} ${on?'aria-current="true"':''} style="left:${X(o)}px;top:${Y(o)}px;width:${cw-20}px" title="${esc(n)}"><span>${esc(n)}</span><small>${o.grp?'一覧で見る':`${o.q?o.q+'・':''}${gb(I[o.id])}${esc(I[o.id].k)}`}</small></button>`
      :`<button class="td${on?' me':route.has(o)&&kind=='d'?' an':''}" ${a} ${on?'aria-current="true"':''} style="left:${X(o)}px;top:${Y(o)}px;--r:${r*2}px;--c:${o.grp?'#66716f':KC[I[o.id].k]||'#66716f'}" aria-label="${esc(n)}" title="${esc(n)}">${o.grp?'…':esc(I[o.id].k[0])}</button>`}).join('')}${full?'':`<b class="tl1" aria-hidden="true">${esc(cur.n)}</b>`}</div>`;
  if(!full){ // 名札は、丸をいちばん隠さず、今の項目に近い場所に置く
    const l=$('.tl1'),lw=l.offsetWidth,lh=l.offsetHeight,mx=X(me),my=Y(me),g=r+10;let best;
    for(const dy of[-g-lh,g,-lh/2,-g-lh-rh,g+rh])for(let k=-6;k<=6;k++){
      const x=dy==-lh/2?(k<0?mx-g-lw+(k+1)*8:mx+g+k*8):mx-lw/2+k*lw/12,y=my+dy;if(x<0||y<0||x+lw>W||y+lh>H)continue;
      const hit=N.filter(o=>o!=me&&X(o)+r>x&&X(o)-r<x+lw&&Y(o)+r>y&&Y(o)-r<y+lh).length,s=hit*60+Math.hypot(Math.max(x-mx,mx-x-lw,0),Math.max(y-my,my-y-lh,0))+Math.abs(k);
      if(!best||s<best[0])best=[s,x,y]}
    l.style.left=(best?best[1]:0)+'px';l.style.top=(best?best[2]:0)+'px'}
  else if(!fits){box.scrollLeft=X(me)-W/2;box.scrollTop=Y(me)-H/2}
}

/* マップ: 値 0〜1 を濃淡にする。f は 場所の番号→[濃さ, 書き添える文字] */
const ctxMon=m=>({t:MO[m].n,kind:'mon',ref:m,f:Object.fromEntries(MO[m].h.map(p=>[p,[MO[m].h.length>1&&FI[p].t==0?.6:1,'出現']]))});
function ctxGather(id){
  const s={},f={};(SRC[id]?.l||[]).forEach(x=>{const o=s[x[0]]??={n:0,k:x[1]};o.n+=x[2]});(SRC[id]?.q||[]).forEach(x=>{const p=QU[x[0]].p;if(p!=null)s[p]??={n:1,k:'店'}});
  const mx=Math.max(...Object.values(s).map(o=>o.n),1);Object.entries(s).forEach(([p,o])=>f[p]=[.4+.6*o.n/mx,o.n>1?o.n+'個':o.k]);
  return{t:I[id].n,kind:'gather',ref:id,f};
}
// 今の項目をマップに出せる対象: 手に入る場所と、落とす敵(確率の高い順)
function subjects(){
  if(!cur)return[];const s=SRC[cur.id]||{};
  return[...(s.l||s.q?.some(x=>QU[x[0]].p!=null)?[{t:'手に入る場所',a:`data-gather="${cur.id}"`,k:'gather'+cur.id,f:()=>ctxGather(cur.id)}]:[]),
    ...(s.m||[]).filter(x=>MO[x[0]].h.length).slice(0,12).map(([m])=>({t:MO[m].n,a:`data-mon="${m}"`,k:'mon'+m,f:()=>ctxMon(m)}))];
}
const heatR=(c,r)=>{const v=Object.entries(c?.f||{}).filter(([p])=>FI[p].r==r);return{n:v.length,h:Math.max(0,...v.map(x=>x[1][0]))}};
function openMap(ctx,place,reg){
  mp.ctx=ctx;mp.p=place??-1;
  if(place!=null)mp.r=FI[place].r;else if(reg!=null)mp.r=reg;
  else if(ctx){const b=REG.map((_,i)=>[i,heatR(ctx,i)]).sort((a,b)=>b[1].n-a[1].n||b[1].h-a[1].h)[0];if(b[1].n)mp.r=b[0]}
  mode('map');view('mid');
}
let PI; // 場所→見つかる項目
const at_=p=>{if(!PI){PI={};Object.entries(SRC).forEach(([id,s])=>s.l?.forEach(x=>(PI[x[0]]??=new Set).add(id)))}return[...(PI[p]||[])]};
let pn=40;
function pick(){
  const f=FI[mp.p],it=at_(mp.p),mm=MO.map((m,i)=>i).filter(i=>MO[i].h.includes(mp.p)),sh=QU.filter(q=>q.p==mp.p);
  return`<div class="pick" id="pick"><b>${esc(f.n)}</b> <span class="mut2">${PT[f.t]}</span>
  <p>手に入るもの: ${it.slice(0,pn).map(i=>link(i)).join('、')||'データなし'}${it.length>pn?` <button class="lk" data-pn>ほか${it.length-pn}件を表示</button>`:''}</p><p>敵・人物: ${mm.map(i=>`<button class="lk" data-mon="${i}">${esc(MO[i].n)}</button>`).join('、')||'データなし'}</p>${sh.length?`<p>店: ${sh.map(q=>esc(q.n)).join('、')}</p>`:''}<p><a href="${wiki(f.e)}" target="_blank" rel="noopener">この場所を英語のwikiで見る</a></p></div>`;
}
function map(){
  const sb=subjects(),c=mp.ctx,R=REG[mp.r],P=FI.map((f,i)=>i).filter(i=>FI[i].r==mp.r);
  const rb=(a,b)=>REG.map((x,i)=>{if(i<a||i>=b)return'';const h=heatR(c,i);return`<button data-reg="${i}" aria-pressed="${i==mp.r}" class="${h.h>=.6?'hot':''}" style="--h:${h.h}">${esc(x.n)}${h.n?`<small>${h.n}か所</small>`:''}</button>`}).join('');
  $('#map').innerHTML=`<h2>${c?esc(c.t)+(c.kind=='mon'?'の出る場所':c.kind=='track'?'':'の入手場所'):'マップ'}</h2>
  <p class="note">${c?c.kind=='mon'?'色が付いた場所に出ます。':c.kind=='track'?'色が濃いほど、追跡中のものが多く見つかる場所です。数字は種類数です。':'色が濃いほど、データに載っている数が多い場所です。':'項目や敵を選ぶと、該当する場所に色が付きます。'}</p>
  ${c?.kind=='track'?'<div class="filt"><button data-m="track">おすすめの一覧に戻る</button></div>':sb.length>1?`<h3>${esc(cur.n)}の入手先</h3><div class="filt" role="group" aria-label="地図に出す入手先">${sb.map(x=>`<button ${x.a} aria-pressed="${!!c&&x.k==c.kind+c.ref}">${esc(x.t)}</button>`).join('')}</div>`:''}
  <h3>地域を選ぶ(本編)</h3><div class="wide">${rb(0,ND)}</div><h3>地域を選ぶ(DLC)</h3><div class="wide">${rb(ND,99)}</div>
  <h2 id="rgn">${esc(R.n)}</h2>
  ${PT.map((t,k)=>[t,P.filter(p=>FI[p].t==k)]).filter(x=>x[1].length).map(([t,a])=>`<div class="plate"><b>${t}<small>${a.length}か所</small></b><div class="hexes">${a.map(p=>{const v=c?.f[p];return`<button class="plc ${v?.[0]>=.6?'hot':''} ${p==mp.p?'sel':''}" style="--h:${v?v[0]:0}" data-pl="${p}">${esc(FI[p].n)}${v?.[1]?`<small>${esc(v[1])}</small>`:''}</button>`}).join('')}</div></div>${a.includes(mp.p)?pick():''}`).join('')}
  ${mp.p<0?'<p class="note">場所を押すと、そこで手に入るもの、敵、店が出ます。</p>':''}
  <p class="note">場所を種類ごとに並べた独自の模式図です。実際の地形や位置関係は表していません。入手場所は英語のwikiの文章から自動で取り出したもので、抜けや取り違えがありえます。</p>`;
}
/* 追跡リストのおすすめ */
let tq=8;
// 追跡中の項目を、集めるものに直す。手に入る場所がない製作品は材料まで分ける
function needs(){
  const o=new Map,add=(id,n,by,g)=>{const d=I[id],r=d.R?.find(r=>r.t=='製作');if(!hasSrc(id)&&r&&g<5)return r.m.forEach(m=>add(m[0],n&&n*m[1],by,g+1));const x=o.get(id)||{n:0,by:new Set};x.n+=n;x.by.add(by);o.set(id,x)};
  tl().filter(x=>I[x]).forEach(t=>{const d=I[t],R=gear(d)?d.R||[]:[];if(!R.length||hasSrc(t))add(t,0,t,0);R.forEach(r=>r.m.forEach(m=>add(m[0],m[1],t,0)))});
  return o;
}
// 地域ごと・場所ごとに、狙えるものを集める
function recPlaces(N){
  const o={},put=(p,id,m)=>{const f=o[FI[p].r]??={s:new Set,a:{},m:new Set};f.s.add(id);if(m!=null)f.m.add(m);(f.a[p]??=new Set).add(id)};
  for(const id of N.keys()){const s=SRC[id]||{};(s.l||[]).forEach(x=>put(x[0],id));if(!s.l)(s.m||[]).forEach(x=>MO[x[0]].h.forEach(p=>put(p,id,x[0])))}
  return Object.entries(o).map(([r,f])=>({r:+r,...f})).sort((a,b)=>b.s.size-a.s.size||a.r-b.r);
}
function ctxTrack(){
  const r=recPlaces(needs()),mx=Math.max(1,...r.flatMap(f=>Object.values(f.a).map(s=>s.size))),f={};
  r.forEach(x=>Object.entries(x.a).forEach(([p,s])=>f[p]=[.3+.7*s.size/mx,s.size+'種']));
  return{t:'追跡中のものの探索マップ',kind:'track',ref:'',f};
}
function track(){
  const T=tl().filter(x=>I[x]),el=$('#track');
  if(!T.length){el.innerHTML='<h2>追跡リスト</h2>'+nt('まだ何も入っていません。素材、アイテム、装備を開いて、名前の横の目のアイコンを押すと、集めるのに向いた地域、敵、店をここに出します。');return}
  const N=needs(),fs=recPlaces(N),none=[...N.keys()].filter(i=>!hasSrc(i)),em={},sm={};
  for(const id of N.keys()){(SRC[id]?.m||[]).forEach(x=>(em[x[0]]??=[]).push([id,x[1],x[2]]));(SRC[id]?.q||[]).forEach(x=>(sm[x[0]]??=[]).push([id,x]))}
  const E=Object.entries(em).map(([m,a])=>({m:+m,a:a.sort((x,y)=>(y[1]||0)-(x[1]||0)),v:a.reduce((s,x)=>s+.3+(x[1]||10)/100,0)})).sort((a,b)=>b.v-a.v),S=Object.entries(sm).sort((a,b)=>b[1].length-a[1].length);
  el.innerHTML=`<h2>追跡リスト</h2><p class="note">このブラウザに保存されます。</p>
  <div class="tl">${T.map(i=>`<div>${node(i)}<button class="eye" data-tr="${i}" aria-pressed="true" aria-label="${esc(I[i].n)}を追跡リストから外す">${EYE}</button></div>`).join('')}</div>
  <h3>集めるもの ${N.size}種</h3><p class="mats">${[...N].map(([i,x])=>link(i)+(x.n?` ×${x.n}`:'')).join('、')}</p>
  ${T.some(i=>gear(I[i]))?'<p class="note">装備と遺灰に使う素材は自動で追跡され、一覧にも目のマークが付きます。数は、最大まで強化する合計です。</p>':''}
  <h2 class="sec">おすすめの地域</h2>
  ${fs.length?fs.slice(0,5).map(f=>{const as=Object.entries(f.a).sort((a,b)=>b[1].size-a[1].size).slice(0,4);
    return`<section class="rec"><header><b>${esc(REG[f.r].n)}</b><span>${f.s.size}/${N.size}種を狙える</span><button data-tmap="${f.r}">マップで見る</button></header><ul>${as.map(([p,m])=>`<li>${plc(p)} ${[...m].slice(0,8).map(i=>link(i)).join('、')}${m.size>8?`ほか${m.size-8}種`:''}</li>`).join('')}</ul></section>`}).join(''):'<p class="note">場所まで分かる入手先はありません。</p>'}
  <h2 class="sec">落とす敵</h2>${E.length?'<p class="note">落とす確率は、発見力を上げていない時の目安です。</p>'+E.slice(0,tq).map(({m,a})=>`<section class="rec"><header><b>${esc(MO[m].n)}</b><span>${MO[m].h.slice(0,3).map(p=>esc(FI[p].n)).join('、')}</span><button data-mon="${m}">出る場所を見る</button></header><ul>${a.slice(0,5).map(([i,p])=>`<li class="pb"><span>${link(i)}</span><span class="bar"><i style="width:${Math.max(p?1:0,p||0)}%"></i></span><span>${p!=null?p+'%':'率不明'}</span></li>`).join('')}</ul></section>`).join('')+(E.length>tq?`<button class="more" data-tq>さらに表示(残り ${E.length-tq}件)</button>`:''):'<p class="note">落とす敵はデータにありません。</p>'}
  <h2 class="sec">売っている店</h2>${S.length?S.slice(0,8).map(([q,a])=>`<section class="rec"><header><b>${esc(QU[q].n)}</b><span>${QU[q].p!=null?plc(QU[q].p):''}</span></header><ul>${a.slice(0,8).map(([i,x])=>`<li>${link(i)} ${x[3]?`${esc(I[x[3]].n)} ×${x[1]}`:x[1].toLocaleString()+'ルーン'}・${x[2]<0?'何個でも':x[2]?x[2]+'個まで':'条件あり'}</li>`).join('')}</ul></section>`).join(''):'<p class="note">売っている店はデータにありません。</p>'}
  ${none.length?`<p class="note">入手先のデータがないもの: ${none.map(i=>link(i)).join('、')}</p>`:''}`;
}

function mode(m){
  $('#track').hidden=m!='track';$('#tree').hidden=m!='tree';$('#mode [data-m=tree]').hidden=m!='tree'&&!hasTree();$('#recipe').hidden=m!='recipe';$('#map').hidden=m!='map';$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));m=='tree'?tree():m=='map'?map():m=='track'?track():wire()}
// スマホ幅では中央を常に前面に置き、一覧と詳細は左右から重ねて開く。広い画面では3つとも見えているので効かない
const phone=matchMedia('(max-width:640px)');
function view(v){
  const m=$('main'),old=m.dataset.view;m.dataset.view=v;$('#mid').inert=phone.matches&&v!='mid';
  $$('.pane').forEach(b=>b.setAttribute('aria-expanded',b.dataset.v==v));
  if(v=='list'){rows();const i=rowOf(cur),b=$('#rows');if(phone.matches&&old!='list'&&i>=0&&(i*52<b.scrollTop||(i+1)*52>b.scrollTop+b.clientHeight))b.scrollTop=i*52-104}
  if(v=='mid'){if(phone.matches&&old!='mid')$(`.pane[data-v=${old}]`).focus({preventScroll:true});if(document.activeElement==document.body)$(old=='list'?'#ml':'#mr').focus({preventScroll:true});wire()}
}
phone.addEventListener('change',()=>view('mid'));

function show(id){const onMap=!$('#map').hidden,onTree=!$('#tree').hidden,r=mp.r;cur=I[id];mp.ctx=null;mp.p=-1;rec=0;useK='';useN=40;$('#recipe').scrollTop=0;recipe();info();
  // マップを見ている間は、選んだ項目のマップに切り替える(同じ地域にあれば地域も保つ)。出せない項目だけレシピに戻す
  const sb=onMap?subjects():[];
  if(sb.length){const c=sb[0].f();openMap(c,null,heatR(c,r).n?r:null)}else mode(onTree&&hasTree()?'tree':'recipe');
  rows();save()}
function go(id){if(!I[id])return;id=I[id].id;show(id);if(unlink(location.hash.slice(1)).id!=id)location.hash=id}
/* 画面を固定したリンク。#項目--目印-目印… の形で、英数字とハイフンだけを使う(ページの外の住所欄に渡せる文字がこれだけのため)
   v中央の表示(r,t,m,k) n製法 u強化の段階 f地域 a場所 c色分けの元 d詳細のタブ l表記 oスマホで詳細を開く
   場所と敵は、データを作り直しても変わらないように、英語名から作った短い記号で表す。リンクから来た設定は、開いた人の保存内容(表記)を書き換えない */
const PAGE=/\.github\.io$/.test(location.hostname)?location.origin+location.pathname:'https://claude.ai/artifact/XBzqyCzLV2ca3tWdHr7aJj', // GitHub Pagesに置いた時は、そこのアドレスを使う
  MV={r:'recipe',t:'tree',m:'map',k:'track'};
const hid=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
const byH=(a,h)=>a.findIndex(x=>hid(x.e)==h);
function unlink(h){const[a,b='']=h.split('--'),o={};b.split('-').forEach(x=>{if(x)o[x[0]]=x.slice(1)});return{id:I[a]?.id||a,o:b?o:null}}
const modeNow=()=>$('#mode [aria-pressed=true]').dataset.m;
const lvNow=()=>cur.R?.[rec]?.t=='最大まで強化'&&LV[cur.id]||0; // 0=強化前(初めの表示なので、リンクには入れない)
function linkNow(){
  const m=modeNow(),c=mp.ctx,t=['v'+Object.keys(MV).find(k=>MV[k]==m)];
  if(rec)t.push('n'+rec);if(m=='recipe'&&lvNow())t.push('u'+lvNow());
  if(m=='map'){t.push('f'+hid(REG[mp.r].e));if(mp.p>=0)t.push('a'+hid(FI[mp.p].e));if(c?.kind=='mon')t.push('cm'+hid(MO[c.ref].e));else if(c?.kind=='gather')t.push('cg'+c.ref)}
  t.push('d'+(tab[0]=='f'?'e':tab[0]));t.push('l'+LANG[0]);if($('#lko').checked)t.push('o');
  return PAGE+'#'+cur.id+'--'+t.join('-');
}
function linkOpen(){
  const m=modeNow(),c=mp.ctx;$('#lko').checked=false;$('#lkm').textContent='';$('#lkcp').textContent='コピー';
  $('#lkl').innerHTML=[['項目',cur.n],['中央',$(`#mode [data-m=${m}]`).textContent+(m=='recipe'&&lvNow()?`(${lvNow()=='t'?'最大までの合計':lvName(lvNow())})`:'')+(m=='map'?`(${REG[mp.r].n}${mp.p>=0?'の'+FI[mp.p].n:''}${c&&c.kind!='track'?'、'+c.t:''})`:'')],['詳細',TABS.find(t=>t[0]==tab)[1]],['名前の表記',LANG=='en'?'English':'日本語']].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');

  $('#lkn').textContent=(m=='track'||m=='map'&&c?.kind=='track'?'追跡リストの中身はリンクに入りません。開いた人のリストが表示されます。':'')+'一覧の検索や絞り込みは、リンクに入りません。';
  $('#lku').value=linkNow();$('#lk').showModal();$('#lkcp').focus();
}
async function linkCopy(){
  const i=$('#lku');try{await navigator.clipboard.writeText(i.value);$('#lkm').textContent='コピーしました。'}catch{i.focus();i.select();i.setSelectionRange(0,i.value.length);$('#lkm').textContent='自動でコピーできませんでした。選択されているリンクをコピーしてください。'}
}
function applyLink(o){
  if(o.l&&{j:'ja',e:'en'}[o.l]&&{j:'ja',e:'en'}[o.l]!=LANG)setLang({j:'ja',e:'en'}[o.l],false);
  if(cur.R?.[+o.n])rec=+o.n;{const r=cur.R?.[rec];LV[cur.id]=r?.t!='最大まで強化'?0:o.u=='t'?'t':steps(r)[o.u-1]?+o.u:0}
  const T={p:'perf',e:'fx',l:'l',q:'q',m:'m'};if(T[o.d])tab=T[o.d];recipe();info();
  const m=MV[o.v]||'recipe';
  if(m=='map'){
    const r=byH(REG,o.f),p=o.a?byH(FI,o.a):-1,k=o.c?.slice(1),e=o.c?.[0]=='m'?byH(MO,k):-1,c=e>=0?ctxMon(e):o.c?.[0]=='g'&&SRC[I[k]?.id]?ctxGather(I[k].id):null;
    openMap(c,p>=0?p:null,r>=0?r:null);
  }else mode(m=='tree'&&!hasTree()?'recipe':m);
  view('o'in o&&phone.matches?'info':'mid');save();
}
const save=()=>{try{localStorage.setItem('er-state',JSON.stringify({F,id:cur?.id,tab}))}catch{}};

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const s=b.dataset;
  if(b.id=='kindb')kindOpen($('#kindp').hidden);
  else if(s.kx!=null){KO.has(s.kx)?KO.delete(s.kx):KO.add(s.kx);kindTree()}
  else if(s.kind!=null){F.kind=s.kind;if(s.kind[0]=='*')KO.add(s.kind[1]);refresh();if(s.kind[0]!='*')kindOpen(false,true)}
  else if(s.lang)setLang(s.lang);
  else if(s.tr)toggleT(s.tr);
  else if(s.fv)toggleF(s.fv);
  else if(s.px){b.closest('[popover]').hidePopover();$(s.px).click()}
  else if(b.id=='favbtn')favs();
  else if('tmap'in s)openMap(ctxTrack(),null,+s.tmap);
  else if('tq'in s){tq+=10;track()}
  else if(s.go){go(s.go);view('mid')}
  else if(s.src){go(s.src);const t=targets();tab=['l','q','m'].find(k=>t.some(i=>SRC[i]?.[k]?.length))||'l';info();save();view('info')}
  else if('g'in s){F.g=s.g;F.kind='';if('miah'.includes(s.g||'-')){if(s.g!='h')F.skill='';F.elem='';if(s.g!='a')F.sc=''}refresh()}
  else if(s.rm){const k=s.rm;if(k.startsWith('m:'))F.mats=F.mats.filter(m=>m!=k.slice(2));else{F[k]='';if(k=='g')F.kind=''}refresh();($('#chips button')||$('#flt summary')).focus()}
  else if(s.mat){if(!F.mats.includes(s.mat))F.mats.push(s.mat);F.g='';F.kind='';F.q='';refresh();view('list')}
  else if(b.id=='qn'||b.id=='qm'){const o=b.id=='qn'?'qm':'qn';F[b.id]=!F[b.id];if(!F[b.id])F[o]=true;refresh()} // 両方OFFだと何も探せないので、もう一方をONにする
  else if(s.sk){Object.assign(F,{q:'',g:'e',kind:'',reg:'',mats:[],skill:s.sk,elem:'',sc:'',dl:''});refresh();view('list')}
  else if(s.lv!=null)setLv(s.lv,b.id||'lvs');
  else if(s.rec){rec=+s.rec;recipe();info()}
  else if('uk'in s){useK=s.uk;useN=40;recipe()}
  else if('more'in s){useN+=80;recipe()}
  else if(s.tab){const o=!b.closest('#tabs'),f=document.activeElement?.closest?.('#tabs');tab=s.tab;info();save();if(o)view('info');else if(f)$('#tabs [aria-selected=true]').focus()}
  else if(s.mon)openMap(ctxMon(+s.mon));
  else if(s.gather)openMap(ctxGather(s.gather));
  else if(s.place)openMap(b.closest('#info')?ctxGather(cur.id):b.closest('#track')?ctxTrack():mp.ctx,+s.place);
  else if(s.reg){mp.r=+s.reg;mp.p=-1;pn=40;const y=$('#map').scrollTop;map();$('#map').scrollTop=y;$(`[data-reg="${s.reg}"]`)?.focus({preventScroll:true})}
  else if(s.pl){mp.p=mp.p==+s.pl?-1:+s.pl;pn=40;const y=$('#map').scrollTop;map();$('#map').scrollTop=y;$(`[data-pl="${s.pl}"]`)?.focus({preventScroll:true});$('#pick')?.scrollIntoView({block:'nearest'})}
  else if('pn'in s){pn+=400;const y=$('#map').scrollTop;map();$('#map').scrollTop=y}
  else if(s.m){const x=s.m=='map'&&(!mp.ctx||mp.ctx.kind=='track')&&subjects()[0];x?openMap(x.f()):mode(s.m)}
  else if('tz'in s){tz=!!s.tz;tree();$(`[data-tz="${s.tz}"]`)?.focus()}
  else if(s.tg){Object.assign(F,{q:'',g:'',kind:s.tg,reg:'',mats:[s.of],skill:'',elem:'',sc:'',dl:''});refresh();view('list')}
  else if(s.v)view($('main').dataset.view==s.v?'mid':s.v);
  else if(b.id=='lkbtn'){if(cur)linkOpen()}else if(b.id=='lkx')$('#lk').close();else if(b.id=='lkcp')linkCopy();
  else if(b.dataset.term)term(b);else if(b.id=='glx')$('#gl').hidePopover();
  else if(b.id=='rlbtn')$('#rl').showModal();else if(b.id=='rlx')$('#rl').close();
  else if(b.id=='srcbtn')$('#src').showModal();else if(b.id=='srcx')$('#src').close();
  else if(b.id=='dir'){F.desc=!F.desc;refresh()}
  else if(b.id=='clear'||b.id=='clear2'){noCond();refresh();$('#flt summary').focus()}
});
document.addEventListener('change',e=>{const i=e.target.id;if(i=='lvs')return setLv(e.target.value,'lvs');
  if(['dl','reg','skill','elem','sc','sort'].includes(i)){F[i]=e.target.value;if(i=='sort')F.desc=!['id','name','nm','wt','fp'].includes(F.sort);refresh()}});
$('#scrim').addEventListener('click',()=>view('mid'));
$('#lk').addEventListener('click',e=>{if(e.target.id=='lk')e.target.close()});$('#lko').addEventListener('change',()=>{$('#lku').value=linkNow();$('#lkm').textContent=''});$('#lku').addEventListener('focus',e=>e.target.select());
$('#body').addEventListener('scroll',()=>$('#gl').hidePopover(),{passive:true});addEventListener('resize',()=>$('#gl').hidePopover());
$('#rl').addEventListener('click',e=>{if(e.target.id=='rl')e.target.close()});
$('#src').addEventListener('click',e=>{if(e.target.id=='src')e.target.close()});
$('#q').addEventListener('input',e=>{F.q=e.target.value;filter();save()});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.kd'))kindOpen(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.kd'))kindOpen(false)});
document.addEventListener('keydown',e=>{
  if(!$('#kindp').hidden&&e.target.closest?.('.kd')){
    if(e.key=='Escape'){e.stopPropagation();return kindOpen(false,true)}
    const L=[...$$('#kindp [data-kind]')],a=document.activeElement,i=L.indexOf(a);
    if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();return L[Math.max(0,Math.min(L.length-1,i+(e.key=='ArrowDown'?1:-1)))].focus()}
    if((e.key=='ArrowRight'||e.key=='ArrowLeft')&&a.matches('.kc:not(.ka)')){e.preventDefault();const k=a.dataset.kind[1];e.key=='ArrowRight'?KO.add(k):KO.delete(k);return kindTree()}
  }
  if(e.target.closest?.('#tabs')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const i=TABS.findIndex(t=>t[0]==tab);tab=TABS[(i+(e.key=='ArrowRight'?1:4))%5][0];info();save();$('#tabs [aria-selected=true]').focus()}
  if(e.key=='Escape'){if(phone.matches&&!$('#gl').matches(':popover-open')&&!$('#src').open&&!$('#rl').open&&!$('#lk').open&&$('main').dataset.view!='mid')view('mid')}if(e.target.closest?.('#rows')&&(e.key=='ArrowDown'||e.key=='ArrowUp')){e.preventDefault();const i=rowOf(cur)+(e.key=='ArrowDown'?1:-1),d=shown[i];if(d){go(d.id);const b=$('#rows');if(i*52<b.scrollTop)b.scrollTop=i*52;if((i+1)*52>b.scrollTop+b.clientHeight)b.scrollTop=(i+1)*52-b.clientHeight;$('#rows').focus()}}});
$('#rows').addEventListener('scroll',rows,{passive:true});
addEventListener('hashchange',()=>{const{id,o}=unlink(location.hash.slice(1));if(I[id]){if(id!=cur?.id)go(id);if(o)applyLink(o)}});
const sizeWatch=new ResizeObserver(()=>{if(cur){wire();rows();if(!$('#tree').hidden)tree()}});sizeWatch.observe($('#mid'));sizeWatch.observe($('#rows'));

const LSEG='<div class="seg" role="group" aria-label="名前の表記"><button data-lang="ja">日本語</button><button data-lang="en">English</button></div>';
/* 幅360px未満では、左右のボタンをそれぞれ1つのメニューにまとめる。中身は、隠れている元のボタンをそのまま押す */
const MENU={mlp:()=>[['.pane[data-v=list]',$('main').dataset.view=='list'?'一覧を閉じる':'一覧を開く'],['#favbtn',F.g=='s'?'お気に入りだけの表示をやめる':`お気に入りだけ表示(${fl().filter(x=>I[x]).length}件)`]],
  mrp:()=>[['.pane[data-v=info]',$('main').dataset.view=='info'?'詳細を閉じる':'詳細を開く'],['#rlbtn','評価の記事'],['#srcbtn','出典と謝辞'],['#ghbtn','GitHubのリポジトリ']]};
Object.keys(MENU).forEach(k=>$('#'+k).addEventListener('beforetoggle',e=>{if(e.newState=='open'){$('#'+k).innerHTML=MENU[k]().map(([q,t])=>`<button data-px="${esc(q)}">${t}</button>`).join('')+(k=='mrp'?`<div class="lg"><span>名前の表記</span>${LSEG}</div>`:'');langUI()}}));
// 作品は1つだけなので、題名は表示のみ。上に表記の切り替えが入らない幅では、押すと切り替えが出る
const gmq=matchMedia('(min-width:360px) and (max-width:760px)');
function gameUI(){
  $('#game').innerHTML='<b><span>エルデン</span><span>リング</span></b><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';$('#game').disabled=!gmq.matches;$('#game').setAttribute('aria-label',gmq.matches?'エルデンリング。名前の表記を選ぶ':'エルデンリング');
  $('#games').innerHTML='<div class="lg"><span>名前の表記</span>'+LSEG+'</div>';langUI();
}
gmq.addEventListener('change',()=>{$('#games').hidePopover();gameUI()});
async function load(){
  $('#game').setAttribute('aria-busy','true');
  try{
    const x=await Promise.all(['items','sources','skills','monsters','shops','fields'].map(async f=>{const r=await fetch('data/'+f+'.json'+VER);if(!r.ok)throw Error(f+' '+r.status);return r.json()}));
    let s,f;[D,s,SK,MO,QU,f]=x;REG=f.r;PT=f.t;ND=f.nd;FI=f.p;s.forEach(x=>SRC[x.id]=x);
    D.forEach((d,i)=>{I[d.id]=d;d.i=i;if(d.g=='s')d.g='a';d.z=norm(d.n+'|'+d.e);if(d.g=='a'&&d.rq){const m=Math.max(...d.rq);if(m)d.mc=d.rq.indexOf(m)}
      new Set((d.R||[]).flatMap(r=>[...r.m.map(m=>m[0]),r.b,r.v].filter(Boolean))).forEach(m=>(USE[m]??=[]).push(d.id))});
    TR=TR.filter(x=>I[x]);FV=FV.filter(x=>I[x]);names();
    const uE=new Set(D.flatMap(d=>d.el?d.el.map(e=>e[0]):[]));
    $('#elem').innerHTML='<option value="">すべて</option>'+[...ATN.slice(1),...STAT].filter(x=>uE.has(x)).map(x=>`<option>${x}</option>`).join('')+'<option value="無">物理だけ</option>';
    $('#sc').innerHTML='<option value="">すべて</option>'+STN.map((x,i)=>`<option value="${i}">${x}が最も高い</option>`).join('');
    selOpts();$('#sort').innerHTML=SORT.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('');
    let o={};try{o=JSON.parse(localStorage.getItem('er-state')||'{}')}catch{}
    if(o.F){Object.keys(F).forEach(k=>{if(typeof o.F[k]==typeof F[k])F[k]=o.F[k]});if(!F.qn&&!F.qm)F.qn=true;F.mats=(Array.isArray(F.mats)?F.mats:[]).filter(m=>I[m]);['dl','reg','skill','elem','sc','sort'].forEach(i=>{if(![...$('#'+i).options].some(x=>x.value==F[i]))F[i]=i=='sort'?'id':''})}if(TABS.some(t=>t[0]==o.tab))tab=o.tab;
    autoT();tcount();fcount();$('#count').textContent=`非公式データ ${D.length.toLocaleString()}件`;controls();filter();
    const{id,o:lo}=unlink(location.hash.slice(1));go(I[id]?id:I[o.id]?o.id:(D.find(d=>d.e=='Moonveil')||D[0]).id);view('mid');if(lo&&I[id])applyLink(lo);
  }catch(e){$('#count').textContent='データを読み込めませんでした。ページを再読み込みしてください。('+e.message+')'}
  finally{$('#game').removeAttribute('aria-busy')}
}
try{$('#flt').open=localStorage.getItem('er-flt')=='1'}catch{}
$('#flt').addEventListener('toggle',()=>{try{localStorage.setItem('er-flt',$('#flt').open?'1':'')}catch{}rows()});
$('#lang').innerHTML=LSEG;gameUI();load();
}