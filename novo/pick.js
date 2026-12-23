/* Новостройки → «Подборка для клиента»: скрины планировок → один PDF без названий застройщика и ЖК.
   Перенесено из справочника отдела новостроек. Данных каталога здесь нет: репозиторий открытый.
   Каталог приходит из index.html (window.__novo) после входа по коду. Регламенты и vault.json не затрагиваются. */
(()=>{
'use strict';
let D=[];
const ov=document.createElement('div');ov.id='pkov';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Подборка для клиента');
const app=document.createElement('div');ov.appendChild(app);
const toastEl=document.createElement('div');toastEl.className='pktoast';toastEl.setAttribute('role','status');toastEl.hidden=true;ov.appendChild(toastEl);
const toast=t=>{toastEl.textContent=t;toastEl.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>{toastEl.hidden=true},2600)};
const opened=()=>!ov.hidden;
const css=document.createElement('style');css.textContent=`#pkov{--bg:#fff;--ink:#17181a;--mute:#5f6368;--plane:#f4f4f4;--line:#e0e1e4;--y:#c63a35;position:fixed;inset:0;z-index:2147483000;overflow:auto;background:#f4f4f4;color:var(--ink);font:16px/1.5 Inter,system-ui,sans-serif;color-scheme:light;overscroll-behavior:contain}
#pkov[hidden],#pkov [hidden]{display:none!important}
#pkov *{box-sizing:border-box;min-width:0}
#pkov .wrap{max-width:906px;margin:0 auto;padding:16px 16px 48px}
#pkov h2{font:800 clamp(26px,5vw,36px)/1.1 Manrope,Inter,sans-serif;letter-spacing:-.02em;margin:10px 0 8px;color:var(--ink)}
#pkov .lead{color:var(--mute);margin:0 0 16px;font-size:15px}
#pkov .note{font-size:13px;color:var(--mute);margin:14px 0 0}
#pkov .meta{font-size:14px;color:var(--mute);font-weight:400}
#pkov .meta b{color:inherit}
#pkov button{font:inherit;cursor:pointer}
#pkov .pkback{border:0;background:none;color:var(--mute);min-height:44px;padding:0;font-weight:500}
#pkov .calc{display:grid;gap:10px;align-content:start}
#pkov .wrap>.calc,#pkov .pk{background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px}
#pkov .calc label{display:block;font-size:14px;font-weight:600;color:var(--ink);margin:0}
#pkov .calc input:not([type=checkbox]),#pkov .calc select,#pkov textarea{display:block;width:100%;margin-top:4px;font:400 16px/1.4 Inter,sans-serif;min-height:46px;border:1px solid var(--line);border-radius:12px;padding:0 12px;background:#fff;color:var(--ink)}
#pkov .calc textarea{padding:10px 12px;font-size:15px;resize:vertical}
#pkov input[type=checkbox]{accent-color:var(--y);flex:none;width:18px;height:18px}
#pkov .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
#pkov .links{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
#pkov .links button{min-height:44px;padding:0 16px;border-radius:12px;background:#202124;color:#fff;font-weight:500;border:0}
#pkov .links .y{background:var(--y)!important;color:#fff;border-radius:12px!important}
#pkov .empty{padding:16px;border-radius:18px;background:#fff;border:1px dashed var(--line);color:var(--mute);margin-top:14px}
#pkov #pk_list{margin-top:14px}
#pkov .pk{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;margin:0 0 12px}
@media(min-width:760px){#pkov .pk{grid-template-columns:minmax(0,260px) minmax(0,1fr)}}
#pkov .pkimg{display:grid;gap:8px;align-content:start}
#pkov .pkimg img{width:100%;border-radius:10px;background:#f5f5f3;max-height:420px;object-fit:contain}
#pkov .pkatt{min-height:44px;display:flex;align-items:center;justify-content:center;border:1px dashed #b9bcc2;border-radius:12px;cursor:pointer;font-size:15px}
#pkov .pkx{border:0;background:var(--plane);color:var(--ink);border-radius:10px;min-height:44px;padding:0 12px}
#pkov :focus-visible,#pkov label:focus-within:has(input[type=file]){outline:2px solid var(--y);outline-offset:2px}
#pkov .pktoast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#202124;color:#fff;padding:12px 18px;border-radius:12px;font-size:15px;z-index:2;max-width:90vw}`;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const done=j=>/сдан/i.test(j.due||'');
const byId=id=>D.find(d=>d.id===id);
const fmt=n=>n==null?'':(Math.round(n)).toLocaleString('ru-RU');
const mln=n=>n==null?'':String(n).replace('.',',');
const TR={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'iu',я:'ia',қ:'k',ғ:'g',ң:'n',ү:'u',ұ:'u',ө:'o',і:'i',ә:'a',һ:'h'};
const sk=s=>{s=[...String(s||'').toLowerCase()].map(c=>TR[c]??c).join('');return s.replace(/sch/g,'sh').replace(/kh/g,'h').replace(/ph/g,'f').replace(/x/g,'ks').replace(/w/g,'v').replace(/q/g,'k').replace(/ck/g,'k').replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/j/g,'zh').replace(/y/g,'i').replace(/ee/g,'i').replace(/[^a-z0-9]/g,'').replace(/([a-z])\1+/g,'$1')};
const dueDate=j=>{if(j.dl)return new Date(j.dl);const s=(j.due||'').toLowerCase();if(/сдан/.test(s))return new Date();const y=(s.match(/20\d\d/)||[])[0];if(!y)return null;let q=(s.match(/(\d|i{1,3}|iv)\s*(кв|квартал)/)||[])[1];const R={i:1,ii:2,iii:3,iv:4};q=q?(R[q]||+q):4;const M=['январ','феврал','март','апрел','ма','июн','июл','август','сентябр','октябр','ноябр','декабр'];const mi=M.findIndex(m=>s.includes(m));return mi>=0?new Date(+y,mi+1,0):new Date(+y,q*3,0)};
const actDate=j=>{if(j.doc)return new Date(j.doc);const k=dueDate(j);if(!k)return null;const a=new Date(k);a.setMonth(a.getMonth()+3);return a};
const dstr=d=>d?d.toLocaleDateString('ru-RU'):'';
const ruleRooms=r=>{if(Array.isArray(r.rooms))return new Set(r.rooms.map(Number));const s=new Set(),l=String(r.l||'');
 for(const m of l.matchAll(/(^|[^\d.,\s]|[^\d.,]\s)(\d)(?:\s*[-–]\s*(\d))?\s*-?\s*(?:комн|к(?![а-яё]))/gi)){const x=+m[2],y=+(m[3]||m[2]);if(x<1||y>6)continue;for(let k=Math.min(x,y);k<=Math.max(x,y);k++)s.add(k)}
 for(const m of l.matchAll(/евро-?\s*(\d)/gi))s.add(+m[1]);return s};
const nv=s=>parseFloat(String(s||'').replace(/\s/g,'').replace(',','.'))||0;
let PK={client:'',agent:'',phone:'',loc:'street',items:[],busy:''};let PKN=0;
try{const s=JSON.parse(localStorage.getItem('etazhi_pick')||'null');if(s){PK.agent=s.agent||'';PK.phone=s.phone||'';PK.loc=s.loc||'street'}}catch(_){}
const pkSave=()=>{try{localStorage.setItem('etazhi_pick',JSON.stringify({agent:PK.agent,phone:PK.phone||'',loc:PK.loc}))}catch(_){}};
/* очереди/блоки кластера (Arna Urpaq A, B, C…): ключ ЖК «id-i~код» */
const qN=c=>String(c||'').toUpperCase().replace(/[\s-]/g,'');
const qMatch=(pc,qc)=>{const p=qN(pc),q=qN(qc);if(!p||!q)return false;if(p===q)return true;if(/^[A-ZА-Я]$/.test(p))return q[0]===p&&/^\d*$/.test(q.slice(1));if(/^[A-ZА-Я]1$/.test(p))return q===p[0];return false};
const promoCodes=l=>{const m=String(l||'').match(/^акция:\s*(.+)$/i);if(!m)return null;const c=m[1].replace(/\([^)]*\)/g,'').split(/[,;]/).map(x=>x.trim()).filter(x=>/^[A-ZА-Я]?-?\d*(-\d+)?$/i.test(x)&&x);return c.length?c:null};
const jkOf=k=>{if(!k)return null;const[base,qc]=String(k).split('~');const[dv,ii]=base.split('-');const d=byId(dv);if(!d||!d.jk[+ii])return null;const j={...d.jk[+ii],d,i:+ii};
 if(qc&&j.q){const q=j.q.find(x=>x.c===qc);if(q){j.qsel=q.c;j.base=j.name;j.name=j.name+' '+q.c;j.due=q.due;j.dl=q.dl;j.doc=q.doc;if(q.cls)j.cls=q.cls;if(q.fin)j.fin={kind:q.fin+' (по данным застройщика)'};j.t=(j.t||[]).filter(x=>{if(x[0]!=='promo')return true;const pc=promoCodes(x[1]);return !pc||pc.some(c=>qMatch(c,q.c))})}}
 return j};
/* слова, по которым клиент найдёт застройщика или ЖК */
const BRANDS=['QOLDAU pay','Qoldau','Bolip Toleu','Jenil','BIG Tandau','Tandau','Korkem','Nexpo'];
const GEN=/^(\d.*|очередь|оч|блок|пятно|park|city|group|life|plus|home|house|residence|комплекс)$/i;
const nameParts=j=>{const s=new Set([j.name,j.d.name]);const add=p=>{p=String(p||'').trim();if(p.length>=4&&/[A-Za-zА-Яа-яЁё]/.test(p)&&!GEN.test(p))s.add(p)};
 for(const x of [j.name,j.d.name])for(const p of String(x).split(/\s+[-–—]\s+|[,.()]|\s+(?:Group|Groupe|Development|Construction)\b/i))add(p.replace(/\s+\d.*$/,''));
 const short=String(j.d.name).replace(/\s*(Group|Groupe|Development|Construction|Holding|Qurylys|Құрылыс)\s*$/i,'').trim();if(short.length>=2)s.add(short);
 const ini=String(j.name).split(/\s+/).filter(w=>/^[A-Za-z]/.test(w));if(ini.length>=3)s.add(ini.slice(0,3).map(w=>w[0]).join('').toUpperCase());
 const keys=[sk(j.d.name),...j.d.jk.map(x=>sk(x.name)),...j.d.jk.map(x=>sk(String(x.name).split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).map(w=>w[0]).join('')))].filter(Boolean);
 for(const r of j.d.rules||[]){const m=String(r.l).match(/^([^:]{2,40}):/);if(!m)continue;const f=sk(m[1].split(/\s+/)[0]);if(f.length>=2&&keys.some(k=>k.startsWith(f)))s.add(m[1].trim()),s.add(m[1].split(/\s+/)[0])}
 return [...s].sort((a,b)=>b.length-a.length)};
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function scrub(txt,j){let t=String(txt||'');for(const p of nameParts(j))t=t.replace(new RegExp('(^|[^A-Za-zА-Яа-яЁё0-9])'+reEsc(p)+'(?=$|[^A-Za-zА-Яа-яЁё0-9])','gi'),'$1');
 for(const b of BRANDS)t=t.replace(new RegExp(reEsc(b),'gi'),'программа застройщика');
 return t.replace(/«\s*»|\(\s*\)/g,'').replace(/^[\s:—–-]+/gm,'').replace(/[ \t]{2,}/g,' ').replace(/\s+([,.;:])/g,'$1').replace(/:\s*:/g,':').trim()}
/* какие названия всё ещё видны в тексте — предупреждаем риэлтора */
function leaks(txt){const t=' '+String(txt||'').toLowerCase()+' ';const out=new Set();for(const d of D){const ws=[d.name,...d.jk.map(j=>j.name)];for(const w of ws){const s=String(w||'').toLowerCase().trim();if(s.length>=4&&t.includes(s))out.add(w)}}
 for(const b of BRANDS)if(t.includes(b.toLowerCase()))out.add(b);return [...out]}
const al=x=>String(x||'').toLowerCase().replace(/[^0-9a-zа-яё]/g,'');
function condFor(j){const own=al(j.base||j.name),oth=((j.d&&j.d.jk)||[]).map(x=>x.name).filter(n=>al(n)!==own&&al(n).length>=4);
 const t=(j.t||[]).filter(x=>!oth.some(n=>al(String(x[1]||'')).startsWith(al(n)))).map(x=>[x[0],String(x[1]||'').replace(/\s*\(кроме[^)]*\)/gi,'').replace(/,\s*кроме[^),]*/gi,'').replace(/^(Акция):\s*[A-ZА-Я0-9, -]+(?=\s*(\(|$))/i,(m,a)=>j.qsel?a+' ':m).trim(),x[2]]),L=[];const g=(k,n)=>t.filter(x=>x[0]===k).slice(0,n);
 for(const x of g('promo',2))L.push((/^акци/i.test(x[1])?'':'Акция: ')+x[1]+(x[2]?' — '+String(x[2]).replace(/\n/g,'; '):''));
 if(j.promo&&!g('promo',1).length)L.push('Акция: '+j.promo);
 if(!g('promo',1).length&&!j.promo)L.push('100% оплата: по цене шахматки, акции на эту очередь нет');
 {const f=g('full',1);if(f.length)L.push((/^100%/.test(f[0][1])?'':'100% оплата: ')+f[0][1]+(f[0][2]&&String(f[0][2]).length<140?' — '+f[0][2]:''))}
 for(const x of g('inst',3))L.push((/^рассрочк/i.test(x[1])?'':'Рассрочка: ')+x[1]+(x[2]&&String(x[2]).length<140?' — '+String(x[2]).replace(/\n/g,'; '):''));
 const m=g('mort',4).map(x=>x[1]);if(m.length)L.push('Ипотека: '+m.join('; '));
 
 if(!L.length)L.push('Условия оплаты уточняйте у риэлтора.');
 return scrub(L.join('\n'),j).replace(/\bClub\b/g,'клубная скидка застройщика')}
function locFor(j,mode){const dist=j.dist?'район '+j.dist:'';if(mode==='dist'||!j.loc)return dist||'Астана';
 let a=scrub(j.loc,j);if(mode==='street')a=a.replace(/[,\s]+\d+[\d\/а-яa-z-]*\s*$/i,'').replace(/\b(д\.|дом)\s*\d+\S*/gi,'');
 a=a.replace(/^,\s*/,'').trim();if(j.dist&&new RegExp(reEsc(j.dist),'i').test(a))return a;return [dist,a].filter(Boolean).join(', ')}
const dueTxt=j=>done(j)?'Дом сдан':String(j.due||'уточняйте').split('\n').map(s=>s.trim()).filter(Boolean).join('; ');
const priceTxt=it=>{const p=nv(it.price);if(p)return fmt(p<1000?p*1e6:p)+' ₸';const j=jkOf(it.jk);if(j&&j.pdet&&it.rooms&&j.pdet[it.rooms]){const v=j.pdet[it.rooms];return (v[2]!=null&&v[2]!==v[1]?mln(v[1])+'–'+mln(v[2]):'от '+mln(v[1]))+' млн ₸ (по шахматке, '+it.rooms+'-комн)'}return 'уточняйте'};
const headTxt=it=>[it.rooms?it.rooms+'-комн квартира':'Квартира',it.area?mln(it.area)+' м²':'',it.floor?it.floor+' этаж':''].filter(Boolean).join(' · ');
const jkOpts=sel=>`<option value="">— выберите ЖК —</option>`+D.map(d=>{const L=d.jk.map((j,i)=>({...j,i})).filter(j=>!j.sold);return L.length?`<optgroup label="${e(d.name)}">${L.map(j=>{const k=d.id+'-'+j.i;return `<option value="${k}"${sel===k?' selected':''}>${e(j.name)}${j.q?' — весь ЖК (очередь не выбрана)':''}</option>`+(j.q||[]).map(q=>`<option value="${k}~${e(q.c)}"${sel===k+'~'+q.c?' selected':''}>   ${e(j.name)} ${e(q.c)} · ${e(q.due)}</option>`).join('')}).join('')}</optgroup>`:''}).join('');
/* ===== расчёт вариантов оплаты для подборки (по цене квартиры) ===== */
const pkPrice=it=>{const p=nv(it.price);return p?(p<1000?p*1e6:p):0};
const qOk=(r,j)=>{const nm=j?j.name:'';if(r.only&&!r.only.includes(nm)&&!(j&&!j.qsel&&r.only.some(o=>o.startsWith((j.base||j.name)+' '))))return false;if(r.skip&&r.skip.includes(nm))return false;return true};
function pkRules(j){if(!j)return [];return ((j.d&&j.d.rules)||[]).map((r,i)=>({...r,i})).filter(r=>(!r.jk||r.jk.includes(j.base||j.name))&&!(r.jkNot&&r.jkNot.includes(j.base||j.name))&&(!r.clsRx||(new RegExp(r.clsRx,'i').test(j.cls||'')&&!/^(бизнес|премиум)/i.test(j.cls||'')))&&qOk(r,j))}
function payPlan(j,r,base,area,rooms){
 let price=base;const fx=r.fixM2?(typeof r.fixM2==='object'?(rooms?r.fixM2[rooms]:null):r.fixM2):null;
 if(r.fixM2){if(!fx)return {err:'фикс-цена зависит от комнатности — укажите комнатность'};if(!area)return {err:'укажите площадь — цена по фикс-цене '+fmt(fx)+' тг/м²'};price=Math.round(fx*area)}
 if(!price)return {err:'укажите цену квартиры'};
 const okR=ruleRooms(r);if(okR.size&&rooms&&!okR.has(+rooms))return {na:'не для '+rooms+'-комн'};
 const minA=r.minA&&rooms?r.minA[rooms]:null;if(minA&&area&&area<minA)return {na:rooms+'-комн только от '+minA+' м²'};
 const add=+r.add||0,unit=r.unit==='pct'?'pct':'m2';let addT=0;if(add){if(unit==='pct')addT=price*add/100;else if(area)addT=add*area;else return {err:'надбавка в тг/м² — укажите площадь'}}
 const total=price+addT,pv=total*(r.pv||0)/100;const now=new Date();
 const addM=(dt,n)=>{const x=new Date(dt);x.setMonth(x.getMonth()+n);return x};
 const resD=x=>{if(!x)return null;if(/^\d{4}-\d\d-\d\d$/.test(x))return new Date(x+'T00:00:00');if(x==='keys')return dueDate(j);if(x==='act')return actDate(j);let m=x.match(/^act\+(\d+)m$/);if(m){const a=actDate(j);return a?addM(a,+m[1]):null}m=x.match(/^(\d+)m$/);if(m)return addM(now,+m[1]);return null};
 const monTo=end=>end?Math.max(0,(end.getFullYear()-now.getFullYear())*12+end.getMonth()-now.getMonth()):0;
 const mon=dt=>dt.toLocaleDateString('ru-RU',{month:'short',year:'numeric'});
 let sch=r.sch;if(!sch){const end=r.until&&r.until!=='act'&&r.until!=='keys'?r.until:(r.until||'act');sch=[['now'],['eq','rest',end,1]]}
 const parts=[];let restLeft=total-pv-sch.reduce((s,st)=>s+((st[0]==='eq'||st[0]==='lump')&&typeof st[1]==='number'?total*st[1]/100:0),0);
 for(const st of sch){const k=st[0];
  if(k==='eq'){const amt=st[1]==='rest'?restLeft:total*st[1]/100;if(st[1]==='rest')restLeft=0;const end=resD(st[2]);if(!end){parts.push('остаток '+fmt(amt)+' ₸ — срок уточняйте');continue}const step=st[3]||1;const n=Math.ceil(monTo(end)/step);
   if(n<1){parts.push(fmt(amt)+' ₸ единым платежом'+(end>now?' до '+dstr(end):' — срок уточняйте'));continue}
   parts.push(n+' '+(step===3?'ежеквартальных':'ежемесячных')+' платежей по '+fmt(amt/n)+' ₸ ('+mon(addM(now,step))+' — '+mon(addM(now,step*n)>end?end:addM(now,step*n))+')')}
  if(k==='fix'){const end=resD(st[2]);const per=typeof st[1]==='object'?(rooms?st[1][rooms]:null):st[1];if(per==null){parts.push('ежемесячный платёж зависит от комнатности — укажите комнатность');continue}
   const cnt=Math.min(monTo(end),Math.floor(Math.max(0,restLeft)/per));if(cnt>0){restLeft-=per*cnt;parts.push(cnt+' ежемесячных платежей по '+fmt(per)+' ₸')}}
  if(k==='nexpo'){const end=resD(st[3]);const n=monTo(end);let amt=0,c1=0,c6=0;for(let m=1;m<=n;m++){const x=total*st[1]/100+(m%6===0?total*st[2]/100:0);if(amt+x>restLeft)break;amt+=x;c1++;if(m%6===0)c6++}restLeft-=amt;parts.push(c1+' ежемесячных платежей по '+fmt(total*st[1]/100)+' ₸ + '+c6+' раз по '+fmt(total*st[2]/100)+' ₸ раз в полгода')}
  if(k==='lump'){const amt=st[1]==='rest'?restLeft:total*st[1]/100;if(st[1]==='rest')restLeft=0;const at=resD(st[2]);parts.push((/ипотек/i.test(r.snote||'')?'остаток '+fmt(amt)+' ₸ — в ипотеку':fmt(amt)+' ₸ единым платежом')+(at&&at<now?' — срок уточняйте':at?(/^act/.test(st[2])?' после акта ввода (≈ '+dstr(at)+')':' до '+dstr(at)):''))}}
 return {price,total,pv,addT,add,unit,parts}}
const ruleLbl=(r,j)=>scrub(String(r.l||'').replace(/^[^:]{1,30}:\s*/,''),j).replace(/\bClub\b/g,'клубная скидка застройщика').replace(/^[\s,;—–-]+/,'');
function fullPlan(j,base,area){if(!j||!base)return null;const t=(j.t||[]).filter(x=>x[0]==='promo'||x[0]==='full');let disc=null,src='';
 for(const x of t){const s=String(x[1])+' '+String(x[2]||'');let m=s.match(/100\s*%[^·;]*?[−-]\s*(\d+(?:[.,]\d+)?)\s*%/);if(m){disc={pct:+m[1].replace(',','.')};break}
  m=s.match(/100\s*%[^·;]*?[−-]\s*(\d[\d\s]{2,})\s*тг\s*\/\s*м/);if(m){disc={m2:nv(m[1])};break}}
 let total=base,txt='';if(disc&&disc.pct){total=base*(1-disc.pct/100);txt='скидка '+mln(disc.pct)+'% по акции = −'+fmt(base-total)+' ₸'}
 else if(disc&&disc.m2){if(area){total=base-disc.m2*area;txt='скидка '+fmt(disc.m2)+' тг/м² × '+mln(area)+' м² = −'+fmt(base-total)+' ₸'}else txt='скидка '+fmt(disc.m2)+' тг/м² — укажите площадь для расчёта'}
 else txt='по цене шахматки'+(/BI Club/i.test(t.map(x=>x[1]).join(' '))?'; дополнительно скидка клуба застройщика по номеру покупки':'');
 return {total,txt}}
function pkPlans(it){const j=jkOf(it.jk);const base=pkPrice(it),area=nv(it.area),rooms=it.rooms;if(!j)return [];const out=[];
 const f=fullPlan(j,base,area);out.push({k:'full',lbl:'100% оплата',res:base?{line:fmt(f.total)+' ₸ — '+f.txt}:{err:'укажите цену квартиры'}});
 for(const r of pkRules(j)){const p=payPlan(j,r,base,area,rooms);let res;
  if(p.na)res={na:p.na};else if(p.err)res={err:p.err};else res={line:`ПВ ${r.pv}% — ${fmt(p.pv)} ₸; далее ${p.parts.join('; ')}. Итого ${fmt(p.total)} ₸${p.add?' ('+(p.add>0?'надбавка ':'скидка ')+(p.unit==='pct'?mln(Math.abs(p.add))+'%':fmt(Math.abs(p.add))+' тг/м²')+(p.addT?' = '+(p.addT>0?'+':'−')+fmt(Math.abs(p.addT))+' ₸':'')+')':''}${r.fixM2?' (цена по фикс-цене застройщика '+fmt(p.price)+' ₸)':''}`};
  out.push({k:'r'+r.i,lbl:ruleLbl(r,j),res})}
 if(!it.sel){const ok=out.filter(o=>o.res.line||o.res.err).map(o=>o.k);it.sel=ok.slice(0,3)}
 return out}
function pkCalcHtml(it){const j=jkOf(it.jk);if(!j)return '';const P=pkPlans(it);const sel=new Set(it.sel||[]);
 return `<div><b>Расчёт для клиента</b> <span class="meta">— отметьте, какие варианты показать в PDF</span>${!pkPrice(it)?'<p class="meta" style="margin:4px 0 0;color:var(--y)"><b>Введите цену квартиры (по шахматке) — без неё суммы не посчитать.</b></p>':''}
 ${P.map(o=>`<label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;margin:6px 0;${o.res.na?'opacity:.5':''}"><input type="checkbox" data-psel="${o.k}"${sel.has(o.k)&&!o.res.na?' checked':''}${o.res.na?' disabled':''} style="margin-top:4px;width:auto"><span><b>${e(o.lbl)}</b><br><span class="meta">${e(o.res.line||o.res.err||o.res.na)}</span></span></label>`).join('')}</div>`}
const pkCalcRefresh=it=>{const el=document.querySelector(`[data-calc="${it.id}"]`);if(el)el.innerHTML=pkCalcHtml(it)};
function pkItemHtml(it,n){const j=jkOf(it.jk);const lk=leaks(it.cond+' '+(j?locFor(j,PK.loc):''));
 return `<div class="pk" data-pid="${it.id}"><div class="pkimg">${it.img?`<img src="${it.img}" alt="Скрин ${n}">`:''}<label class="pkatt">${it.img?'Заменить скрин':'＋ Прикрепить скрин'}<input type="file" accept="image/*" data-pimg="${it.id}" hidden></label></div><div class="calc">
 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:18px">Вариант ${n}</b><button type="button" class="pkx" data-pdel="${it.id}" aria-label="Убрать вариант">✕ Убрать</button></div>
 ${it.ai?`<p class="meta" style="margin:0">${e(it.ai)}</p>`:''}${it.brand?`<p class="meta" style="margin:0;color:var(--y)"><b>На скрине видно название или логотип — обрежьте скрин и загрузите заново, иначе клиент увидит застройщика.</b></p>`:''}
 <label>ЖК (клиент его не увидит)<select data-pk="jk">${jkOpts(it.jk)}</select></label>
 <div class="two"><label>Комнат<select data-pk="rooms"><option value="">—</option>${[1,2,3,4,5].map(r=>`<option${String(it.rooms)===String(r)?' selected':''}>${r}</option>`).join('')}</select></label><label>Площадь, м²<input data-pk="area" inputmode="decimal" value="${e(it.area)}" placeholder="напр. 58,7"></label></div>
 <div class="two"><label>Этаж<input data-pk="floor" value="${e(it.floor)}" placeholder="напр. 5"></label><label>Цена по шахматке, тг<input data-pk="price" inputmode="numeric" value="${e(it.price)}" placeholder="напр. 32 500 000"></label></div>
 <div data-calc="${it.id}">${pkCalcHtml(it)}</div>
 ${j?`<p class="meta" style="margin:0">Для клиента: ${e(locFor(j,PK.loc))} · ${e(j.cls||'класс уточняйте')} · сдача: ${e(dueTxt(j))}</p>`:''}
 <label>Условия для клиента (можно править)<textarea data-pk="cond" rows="5">${e(it.cond)}</textarea></label>
 ${lk.length?`<p class="meta" style="margin:0;color:var(--y)"><b>В тексте осталось название: ${e(lk.join(', '))} — уберите вручную.</b></p>`:''}
 </div></div>`}
function pickPg(){return `<div class="wrap"><button type="button" class="pkback" id="pk_back">← Новостройки</button><h2>Подборка для клиента</h2>
 <p class="lead">Добавьте скрины планировок и у каждого выберите ЖК. Условия оплаты, локация, класс жилья и срок сдачи подставятся из каталога — без названия застройщика и ЖК. На выходе один PDF: он открывается на любом телефоне, его можно сразу переслать в WhatsApp.</p>
 <div class="calc"><label>Для кого — клиент<input id="pk_client" value="${e(PK.client)}" placeholder="Айгерим"></label>
 <div class="two"><label>От кого — риэлтор<input id="pk_agent" value="${e(PK.agent)}" placeholder="Имя и фамилия"></label><label>Телефон риэлтора<input id="pk_phone" type="tel" inputmode="tel" value="${e(PK.phone||'')}" placeholder="+7 7xx xxx xx xx"></label></div>
 <p class="note" style="margin:0">Риэлтор и телефон запоминаются в этом браузере — вводить один раз.</p>
 <label>Как показать локацию<select id="pk_loc"><option value="street"${PK.loc==='street'?' selected':''}>Район и улица, без номера дома</option><option value="dist"${PK.loc==='dist'?' selected':''}>Только район</option><option value="full"${PK.loc==='full'?' selected':''}>Полный адрес</option></select></label></div>
 <div class="links"><label class="y pkadd" style="min-height:44px;display:inline-flex;align-items:center;padding:0 14px;border-radius:10px;background:var(--y);color:#fff;font-weight:500;cursor:pointer">＋ Добавить скрины<input id="pk_file" type="file" accept="image/*" multiple hidden></label><button type="button" id="pk_blank">＋ Вариант без скрина</button></div>
 <p class="note" style="margin-top:0">Можно выбрать сразу несколько скринов или вставить скрин из буфера (Ctrl+V). Если на скрине видно название ЖК или логотип — обрежьте его до загрузки.</p>
 <div id="pk_list">${PK.items.length?PK.items.map((it,k)=>pkItemHtml(it,k+1)).join(''):'<div class="empty">Вариантов пока нет. Добавьте скрин или вариант без скрина.</div>'}</div>
 ${PK.items.length?`<div class="links"><button type="button" class="y" id="pk_pdf">Сделать PDF для клиента</button><button type="button" id="pk_share" hidden>Отправить PDF</button><button type="button" id="pk_txt">Скопировать текстом</button><button type="button" id="pk_clear">Очистить подборку</button></div>`:''}
 <p id="pk_msg" class="note" role="status">${e(PK.busy)}</p>
 <p class="note">Перед отправкой проверьте PDF: цены и наличие меняются, ответственность за текст — на риэлторе. Скрины хранятся только в этой вкладке и пропадут после её закрытия.</p></div>`}
const pkMsg=t=>{PK.busy=t;const m=document.getElementById('pk_msg');if(m)m.textContent=t};
const pkPaint=()=>{if(opened()){const y=ov.scrollTop;app.innerHTML=pickPg();ov.scrollTop=y;pkShareInit()}};
const pkPaintItem=it=>{const el=document.querySelector(`[data-pid="${it.id}"]`);if(!el){pkPaint();return}const n=PK.items.indexOf(it)+1;const w=document.createElement('div');w.innerHTML=pkItemHtml(it,n);el.replaceWith(w.firstElementChild)};
/* скрин → уменьшенная JPEG-картинка */
function shrink(file,max=1600){return new Promise((ok,no)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>ok({url:c.toDataURL('image/jpeg',.88),blob:b,w:c.width,h:c.height}),'image/jpeg',.88)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'))};im.src=u})}
async function pkAdd(files,jkKey){const L=[...files].filter(f=>/^image\//.test(f.type));if(!L.length){toast('Нужны картинки (скрины)');return}
 const added=[];for(const f of L){try{const s=await shrink(f);const it={id:'p'+(++PKN),img:s.url,blob:s.blob,w:s.w,h:s.h,jk:jkKey||'',rooms:'',area:'',floor:'',price:'',cond:'',condEdited:false,ai:'',brand:false};if(it.jk)it.cond=condFor(jkOf(it.jk));PK.items.push(it);added.push(it)}catch(_){toast('Не удалось открыть '+f.name)}}
 pkPaint();for(const it of added)await pkRecognize(it)}
async function pkAttach(it,f){try{const s=await shrink(f);Object.assign(it,{img:s.url,blob:s.blob,w:s.w,h:s.h});PKPDF=null;pkPaintItem(it);await pkRecognize(it)}catch(_){toast('Не удалось открыть картинку')}}
/* на сайте скрин не распознаётся автоматически: поля риэлтор заполняет сам */
async function pkRecognize(it){it.ai=it.jk?'':'Выберите ЖК и заполните поля по скрину.';pkPaintItem(it)}
function pkText(){const dt=new Date().toLocaleDateString('ru-RU');const out=[`Подборка квартир${PK.client?' для клиента: '+PK.client:''} — ${dt}`,''];
 PK.items.forEach((it,k)=>{const j=jkOf(it.jk);out.push(`Вариант ${k+1}: ${headTxt(it)}`,`Цена: ${priceTxt(it)}`);if(j)out.push(`Локация: ${locFor(j,PK.loc)}`,`Класс жилья: ${j.cls||'уточняйте'}`,`Срок сдачи: ${dueTxt(j)}`);{const P=pkPlans(it).filter(o=>(it.sel||[]).includes(o.k)&&o.res.line);if(P.length){out.push('Расчёт стоимости:');P.forEach(o=>out.push('• '+o.lbl+': '+o.res.line))}}if(it.cond)out.push('Условия оплаты:',it.cond);out.push('')});
 out.push('Цены и условия актуальны на '+dt+', наличие уточняйте.');if(PK.agent||PK.phone)out.push('Риэлтор: '+[PK.agent,PK.phone].filter(Boolean).join(', '));return out.join('\n')}
/* страница PDF: чёрно-белая с красным акцентом, одна квартира — одна страница */
function pkPageHtml(it,k,n){const j=jkOf(it.jk);const dt=new Date().toLocaleDateString('ru-RU');const row=(a,b)=>`<tr><td style="color:#666;padding:6px 14px 6px 0;vertical-align:top;white-space:nowrap">${a}</td><td style="padding:6px 0;vertical-align:top">${e(b)}</td></tr>`;
 const maxH=it.img?Math.min(600,Math.round(714*it.h/it.w)):0;
 return `<div style="width:794px;min-height:1123px;box-sizing:border-box;padding:40px 40px 34px;background:#fff;color:#111;font:16px/1.45 Arial,sans-serif;display:flex;flex-direction:column;gap:16px">
 <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px solid #F15044;padding-bottom:10px"><b style="font-size:26px;color:#F15044">Этажи</b><span style="color:#666;font-size:14px">Подборка квартир${PK.client?' для клиента: '+e(PK.client):''} · ${dt}${n>1?' · '+(k+1)+' из '+n:''}</span></div>
 <div><div style="color:#F15044;font-weight:700;font-size:14px;letter-spacing:.04em">ВАРИАНТ ${k+1}</div><div style="font-size:28px;font-weight:700;line-height:1.15">${e(headTxt(it))}</div><div style="font-size:22px;font-weight:600;margin-top:4px">${e(priceTxt(it))}</div></div>
 ${it.img?`<div style="text-align:center;background:#f5f5f3;border-radius:12px;padding:8px"><img src="${it.img}" style="max-width:100%;max-height:${maxH}px;width:auto;height:auto;display:inline-block"></div>`:''}
 <table style="border-collapse:collapse;font-size:16px">${j?row('Локация',locFor(j,PK.loc))+row('Класс жилья',j.cls||'уточняйте')+row('Срок сдачи',dueTxt(j))+(j.fin&&j.fin.kind?row('Отделка',scrub(j.fin.kind,j)):''):''}</table>
 ${(()=>{const P=pkPlans(it).filter(o=>(it.sel||[]).includes(o.k)&&o.res.line);return P.length?`<div><div style="font-weight:700;margin-bottom:6px">Расчёт стоимости</div><table style="border-collapse:collapse;font-size:14px;width:100%">${P.map(o=>`<tr><td style="padding:5px 12px 5px 0;vertical-align:top;font-weight:600;width:34%">${e(o.lbl)}</td><td style="padding:5px 0;vertical-align:top">${e(o.res.line)}</td></tr>`).join('')}</table><div style="font-size:12px;color:#666;margin-top:4px">Расчёт от цены ${fmt(pkPrice(it))} ₸ на ${dt}. Платежи — ориентировочно, точный график даёт застройщик.</div></div>`:''})()}
 ${it.cond?`<div><div style="font-weight:700;margin-bottom:4px">Условия оплаты</div><div style="white-space:pre-line;font-size:15px">${e(it.cond)}</div></div>`:''}
 <div style="margin-top:auto;border-top:1px solid #ddd;padding-top:10px;font-size:13px;color:#666;display:flex;justify-content:space-between;gap:12px"><span>Цены и условия на ${dt}. Наличие уточняйте перед бронью.</span><span style="color:#111;text-align:right">${PK.agent||PK.phone?'Риэлтор: <b>'+e(PK.agent||'')+'</b>'+(PK.phone?'<br>'+e(PK.phone):''):''}</span></div></div>`}
const loadJs=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('lib'));document.head.appendChild(s)});
let PKPDF=null;
async function pkBuild(){if(!PK.items.length)return null;const noJk=PK.items.findIndex(it=>!it.jk);if(noJk>=0){toast('Выберите ЖК у варианта '+(noJk+1));return null}
 const lk=PK.items.map((it,k)=>[k+1,leaks(it.cond)]).filter(x=>x[1].length);if(lk.length&&!confirm('В условиях осталось название ('+lk.map(x=>'вариант '+x[0]+': '+x[1].join(', ')).join('; ')+'). Всё равно сделать PDF?'))return null;
 pkMsg('Готовлю PDF…');
 try{if(!window.html2canvas)await loadJs('novo/lib/html2canvas-1.4.1.min.js');if(!window.jspdf)await loadJs('novo/lib/jspdf-2.5.1.umd.min.js')}catch(_){pkMsg('Не удалось загрузить модуль PDF — проверьте интернет. Можно скопировать подборку текстом.');return null}
 const fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');fr.style.cssText='position:fixed;left:-12000px;top:0;width:794px;height:1123px;border:0;color-scheme:light';document.body.appendChild(fr);
 fr.contentDocument.open();fr.contentDocument.write('<!DOCTYPE html><html lang="ru"><body style="margin:0;background:#fff"><div id="h"></div></body></html>');fr.contentDocument.close();const host=fr.contentDocument.getElementById('h');
 const pdf=new window.jspdf.jsPDF({unit:'pt',format:'a4',compress:true});const W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight();
 try{for(let k=0;k<PK.items.length;k++){pkMsg(`Готовлю PDF: страница ${k+1} из ${PK.items.length}…`);host.innerHTML=pkPageHtml(PK.items[k],k,PK.items.length);
   await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>{}):null));
   const c=await window.html2canvas(host.firstElementChild,{scale:2,backgroundColor:'#ffffff',logging:false});
   const h=c.height*W/c.width;if(k)pdf.addPage();if(h<=H)pdf.addImage(c.toDataURL('image/jpeg',.9),'JPEG',0,0,W,h);else{const w2=W*H/h;pdf.addImage(c.toDataURL('image/jpeg',.9),'JPEG',(W-w2)/2,0,w2,H)}}}
 catch(err){console.error(err);fr.remove();pkMsg('Не получилось собрать PDF. Скопируйте подборку текстом.');return null}
 fr.remove();const blob=pdf.output('blob');const nm=('Подборка '+(PK.client||'')+' '+new Date().toLocaleDateString('ru-RU')).replace(/[^0-9A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүІі .-]/g,'').replace(/\s+/g,' ').trim()+'.pdf';
 PKPDF={blob,name:nm};return PKPDF}
async function pkDownload(){const r=await pkBuild();if(!r)return;
 const a=document.createElement('a');a.href=URL.createObjectURL(r.blob);a.download=r.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);pkMsg('PDF готов: '+r.name);pkShareInit()}
function pkShareInit(){const b=document.getElementById('pk_share');if(!b)return;let ok=false;try{ok=!!(navigator.canShare&&navigator.canShare({files:[new File(['x'],'t.pdf',{type:'application/pdf'})]}))}catch(_){}b.hidden=!ok}
async function pkShare(){const r=PKPDF||await pkBuild();if(!r)return;try{await navigator.share({files:[new File([r.blob],r.name,{type:'application/pdf'})],title:r.name});pkMsg('Отправлено.')}catch(err){if(!(err&&err.name==='AbortError'))pkMsg('Отправить напрямую не получилось — нажмите «Сделать PDF» и пришлите файл.')}}
app.addEventListener('click',ev=>{const t=ev.target;
 if(t.closest('#pk_back')){history.state&&history.state.pk?history.back():close();return}
 if(t.closest('#pk_blank')){PK.items.push({id:'p'+(++PKN),img:'',blob:null,w:0,h:0,jk:'',rooms:'',area:'',floor:'',price:'',cond:'',condEdited:false,ai:'',brand:false});PKPDF=null;pkPaint();return}
 const dl=t.closest('[data-pdel]');if(dl){PK.items=PK.items.filter(x=>x.id!==dl.dataset.pdel);PKPDF=null;pkPaint();return}
 if(t.closest('#pk_pdf')){pkDownload();return}if(t.closest('#pk_share')){pkShare();return}
 if(t.closest('#pk_txt')){const txt=pkText();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Подборка скопирована текстом'),()=>toast('Не удалось скопировать'));return}
 if(t.closest('#pk_clear')){if(confirm('Убрать все варианты из подборки?')){PK.items=[];PKPDF=null;pkMsg('');pkPaint()}return}});
app.addEventListener('change',ev=>{const t=ev.target;
 if(t.id==='pk_file'){pkAdd(t.files,'');t.value='';return}
 if(t.dataset.pimg){const it=PK.items.find(x=>x.id===t.dataset.pimg);const f=t.files&&t.files[0];t.value='';if(it&&f)pkAttach(it,f);return}
 if(t.id==='pk_loc'){PK.loc=t.value;pkSave();PKPDF=null;pkPaint();return}
 const ps=t.dataset.psel;if(ps){const pw=t.closest('[data-pid]');const it=pw&&PK.items.find(x=>x.id===pw.dataset.pid);if(it){const S=new Set(it.sel||[]);t.checked?S.add(ps):S.delete(ps);it.sel=[...S];PKPDF=null}return}
 const pi=t.closest('[data-pid]');if(pi&&t.dataset.pk){const it=PK.items.find(x=>x.id===pi.dataset.pid);if(!it)return;it[t.dataset.pk]=t.value;PKPDF=null;
  if(t.dataset.pk==='jk'){if(!it.condEdited||!it.cond)it.cond=it.jk?condFor(jkOf(it.jk)):'';it.condEdited=false;it.sel=null;pkPaintItem(it)}
  if(t.dataset.pk==='rooms')pkCalcRefresh(it);
  if(t.dataset.pk==='cond')pkPaintItem(it)}});
app.addEventListener('input',ev=>{const t=ev.target;if(t.id==='pk_client'){PK.client=t.value;PKPDF=null}if(t.id==='pk_agent'){PK.agent=t.value;pkSave();PKPDF=null}if(t.id==='pk_phone'){PK.phone=t.value;pkSave();PKPDF=null}
 const pi=t.closest('[data-pid]');if(pi&&t.dataset.pk&&t.tagName!=='SELECT'){const it=PK.items.find(x=>x.id===pi.dataset.pid);if(it){it[t.dataset.pk]=t.value;if(t.dataset.pk==='cond')it.condEdited=true;PKPDF=null;if(t.dataset.pk==='price'||t.dataset.pk==='area')pkCalcRefresh(it)}}});
document.addEventListener('paste',ev=>{if(!opened())return;const fs=[...(ev.clipboardData&&ev.clipboardData.files||[])].filter(f=>/^image\//.test(f.type));if(fs.length){ev.preventDefault();pkAdd(fs,'')}});
/* --- открытие поверх сайта; «Назад» в браузере закрывает --- */
let prevOv='';
function open(){const c=window.__novo;if(!c||!Array.isArray(c.devs)){alert('Каталог ещё загружается. Попробуйте через несколько секунд.');return}
 D=c.devs;if(!ov.isConnected){document.head.appendChild(css);document.body.appendChild(ov)}
 if(opened())return;prevOv=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';ov.hidden=false;ov.scrollTop=0;history.pushState({pk:1},'');pkPaint();const b=ov.querySelector('#pk_back');if(b)b.focus()}
function close(){ov.hidden=true;document.documentElement.style.overflow=prevOv}
addEventListener('popstate',()=>{if(opened())close()});
addEventListener('hashchange',()=>{if(opened())close()});
/* --- плитка рядом с «Панорамы 360»: копия соседней плитки, поэтому стиль всегда как у сайта --- */
const ICO='<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>';
function addTile(){const root=document.getElementById('app');if(!root||root.querySelector('[data-pktile]'))return;
 const lab=[...root.querySelectorAll('*')].find(x=>!x.children.length&&/^Панорамы 360/.test(x.textContent.trim())&&(()=>{let p=x;for(let i=0;i<4&&p;i++,p=p.parentElement)if(p.querySelector('svg'))return true;return false})()&&tileOf(x));
 if(!lab)return;const tile=tileOf(lab),c=tile.cloneNode(true);
 for(const n of [c,...c.querySelectorAll('*')])for(const a of [...n.attributes])if(a.name==='id'||a.name==='onclick'||a.name==='target'||a.name.startsWith('data-'))n.removeAttribute(a.name);
 const leaf=[...c.querySelectorAll('*')].filter(x=>!x.children.length&&!x.closest('svg')&&x.textContent.trim());
 if(leaf[0])leaf[0].textContent='Подборка для клиента';if(leaf[1])leaf[1].textContent='Скрины → один PDF';leaf.slice(2).forEach(x=>x.remove());
 const s=c.querySelector('svg');if(s){s.setAttribute('viewBox','0 0 24 24');s.innerHTML=ICO}
 c.setAttribute('data-pktile','');if(c.tagName==='A')c.setAttribute('href','#');else if(c.tagName!=='BUTTON'){c.tabIndex=0;c.setAttribute('role','button')}
 const go=ev=>{ev.preventDefault();ev.stopPropagation();open()};c.addEventListener('click',go);c.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')go(ev)});
 tile.after(c)}
function tileOf(x){let t=x;while(t.parentElement&&t.parentElement.id!=='app'){const p=t.parentElement.textContent;if(/Шахматки/.test(p)&&/Калькулятор/.test(p)&&/Условия оплаты/.test(p))return t;t=t.parentElement}return null}
let q=0;const root=document.getElementById('app');
new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;try{addTile()}catch(err){console.error(err)}})}).observe(root,{childList:true,subtree:true});
addTile();
})();
