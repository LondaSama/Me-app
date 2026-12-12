/* ===== Me — synchronisation entre tes appareils =====
   - Wi-Fi local : l'iPhone parle directement à l'app Mac (port 47470), sans passer par Internet.
   - Cloud Supabase (optionnel) : synchro partout, 4G comprise.
   Tout est chiffré de bout en bout (AES-GCM 256 bits). La clé est donnée à l'iPhone par le QR code du Mac :
   le réseau et Supabase ne voient qu'un bloc illisible.
   Fusion sans perte : chaque élément (client, tâche, idée, livre, réglage…) garde sa date de modification
   et la version la plus récente l'emporte, élément par élément. Les minutes de focus et de lecture sont
   comptées par appareil puis additionnées (rien ne s'écrase). Un appareil tout neuf (listes d'exemple
   sans ajout ni suppression) reprend simplement les listes de l'autre au premier jumelage.
   La couleur du fond reste propre à chaque appareil (clair sur le Mac, sombre sur l'iPhone… au choix). */
const LAN_PORT=47470,SYK='me-sync',SY_TOMB_DAYS=120;
// collections synchronisées : [clé dans S, préfixe, nouveaux éléments en tête de liste ?]
const SY_COLL=[['clients','c',0],['tasks','t',0],['ideas','i',1],['books','b',0],['concepts','n',1],['parking','k',1]];
// listes de profil protégées : une liste vide ne doit jamais écraser une liste pleine (évite qu'un appareil neuf efface tes flux)
const SY_PLIST={'p.feeds':1,'p.shoots':1,'p.kit':1,'p.sessions':1,'p.boards':1};
const SY_SQL=__SY_SQL__;
const SY_LOCAL=new Set(['theme']);   // réglages propres à chaque appareil : jamais envoyés ni reçus
let SY=null,MACINFO={},MACSRV={},MACLOGIN=false,syBusy=false,syAgain=false,syT=null,syUnpairArm=0,syCloudErr='',syQRCache={link:'',img:''};

/* ---------- petits outils ---------- */
function b64u(bytes){let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode.apply(null,bytes.subarray(i,Math.min(bytes.length,i+0x8000)));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64u(str){str=String(str).replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';const bin=atob(str),out=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out}
function rndBytes(n){const a=new Uint8Array(n);crypto.getRandomValues(a);return a}
// empreinte rapide (53 bits) d'un texte : sert à repérer ce qui a changé sans garder de copie complète
function h53(str){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36)}
function jhash(v){return h53(JSON.stringify(v))}
function devId(){let d='';try{d=localStorage.getItem('me-dev')||''}catch(e){}if(!/^[A-Za-z0-9_-]{6,}$/.test(d)){d=b64u(rndBytes(6));try{localStorage.setItem('me-dev',d)}catch(e){}}return d}
function syDevName(){return MAC?(MACINFO.name||'Mac'):(isNative?'iPhone':'Navigateur')}

/* ---------- l'état vu comme une liste d'éléments indépendants ---------- */
function syRecords(st){const r={},p=st.profile||{};
 for(const k in p)if(p[k]!==undefined)r['p.'+k]=p[k];
 if(st.reading&&typeof st.reading.goalMin==='number')r.rg=st.reading.goalMin;
 for(const[coll,pre]of SY_COLL){const arr=Array.isArray(st[coll])?st[coll]:[];r[pre+'#']=arr.filter(x=>x&&x.id).map(x=>x.id);
  for(const x of arr){if(!x||!x.id)continue;
   if(pre==='c'){const o=Object.assign({},x);const k=Array.isArray(o.checks)?o.checks:[];delete o.checks;r['c.'+x.id]=o;r['c.'+x.id+'.k']=k}  // cases cochées à part : cocher n'écrase pas le reste
   else r[pre+'.'+x.id]=x}}
 const rp=st.readPos||{};for(const k in rp)if(typeof rp[k]==='number'&&syRpLive(st,k))r['rp.'+k]=rp[k];
 const ss=st.stats||{};for(const d in ss)if(ss[d])r['st.'+d]=ss[d];
 return r}
// reconstruit les parties synchronisées de st à partir des éléments V (M = dates, pour ordonner les nouveaux)
function syApplyCore(st,V,M){M=M||{};
 const p={};for(const path in V)if(path.startsWith('p.'))p[path.slice(2)]=V[path];
 st.profile=Object.assign({},st.profile||{},p);
 st.reading=st.reading||{};if(typeof V.rg==='number')st.reading.goalMin=V.rg;
 for(const[coll,pre,head]of SY_COLL){const items={},pl=pre.length+1;
  for(const path in V){if(path.charAt(pre.length)!=='.'||!path.startsWith(pre))continue;const rest=path.slice(pl);
   if(pre==='c'){const dot=rest.indexOf('.');const id=dot<0?rest:rest.slice(0,dot);const it=items[id]=items[id]||{};
    if(dot<0)Object.assign(it,V[path]);else if(rest.slice(dot+1)==='k')it.checks=V[path]}
   else if(V[path]&&typeof V[path]==='object')items[rest]=V[path]}
  if(pre==='c')for(const id in items){if(!items[id].id)delete items[id];else if(!Array.isArray(items[id].checks))items[id].checks=[]}
  const ord=Array.isArray(V[pre+'#'])?V[pre+'#']:[],seen=new Set(),order=[];
  for(const id of ord)if(items[id]&&!seen.has(id)){seen.add(id);order.push(id)}
  // éléments absents de l'ordre reçu (ajoutés ailleurs en même temps) : en tête ou en fin, du plus récent au plus ancien
  const miss=Object.keys(items).filter(id=>!seen.has(id)).sort((a,b)=>{const ma=M[pre+'.'+a]||0,mb=M[pre+'.'+b]||0;return ma!==mb?(head?mb-ma:ma-mb):(a<b?-1:1)});
  st[coll]=(head?miss.concat(order):order.concat(miss)).map(id=>items[id])}
 const rp={};for(const path in V)if(path.startsWith('rp.')&&typeof V[path]==='number'&&syRpLive(st,path.slice(3)))rp[path.slice(3)]=V[path];st.readPos=rp;
 const ss={};for(const path in V)if(path.startsWith('st.')&&V[path])ss[path.slice(3)]=V[path];st.stats=ss;
 return st}
// position de lecture d'un livre (b:id) ou d'un article (a:id) qui n'existe plus : on ne la garde pas
function syRpLive(st,k){const m=/^([ab]):(.+)$/.exec(k);if(!m)return true;const arr=m[1]==='b'?st.books:st.ideas;return Array.isArray(arr)&&arr.some(x=>x&&x.id===m[2])}
// compteurs par appareil : on garde, jour par jour, la plus grande valeur connue (ils ne font que monter)
function statMax(a,b){const o={};for(const src of[a||{},b||{}])for(const k in src){const s=src[k]||{},d=o[k]=o[k]||{};for(const day in s){const v=+s[day]||0;if(!(day in d)||v>d[day])d[day]=v}}return o}
function statEq(a,b){const x=a||{},y=b||{};for(const k of new Set([...Object.keys(x),...Object.keys(y)])){const s=x[k]||{},t=y[k]||{};for(const day of new Set([...Object.keys(s),...Object.keys(t)]))if((+s[day]||0)!==(+t[day]||0))return false}return true}

/* ---------- fusion : le plus récent gagne, élément par élément ----------
   loc = {V valeurs, M dates, T suppressions, H empreintes, pristine, dev}
   rem = document reçu {recs:{chemin:[date,valeur,empreinte]}, tomb, pristine, dev}
   renvoie {V,M,T, changed (nos données changent), ahead (l'autre n'a pas tout ce que nous avons), adopt}
   Date 0 = valeur d'exemple jamais modifiée (appareil neuf) : elle perd toujours face à une vraie donnée. */
const syIsColl=path=>/^[ctibnk][#.]/.test(path);                     // listes : clients, tâches, idées, livres, concepts, parking
const syItemKey=path=>{const m=/^([ctibnk])\.([^.]+)/.exec(path);return m?m[1]+'.'+m[2]:''};
const sySame=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// fusion de deux ordres de liste : celui qui gagne, plus les éléments que seul l'autre connaissait, glissés à côté de leurs voisins
function syMergeOrder(win,lose,head,ok){const res=win.filter(ok),inRes=new Set(res);
 if(head){let next=res.length;for(let i=lose.length-1;i>=0;i--){const id=lose[i];if(inRes.has(id)){next=res.indexOf(id);continue}if(!ok(id))continue;res.splice(next,0,id);inRes.add(id)}}
 else{let prev=-1;for(const id of lose){if(inRes.has(id)){prev=res.indexOf(id);continue}if(!ok(id))continue;res.splice(prev+1,0,id);prev++;inRes.add(id)}}
 return res}
function syMergeCore(loc,rem){const out={V:{},M:{},T:{},changed:false,ahead:false,adopt:false};
 const remV={},remM={},remH={},remT=rem.tomb||{},locH=loc.H||{};
 for(const path in rem.recs||{}){const e=rem.recs[path];if(Array.isArray(e)&&e.length>=2&&e[1]!==undefined&&e[1]!==null){remM[path]=+e[0]||0;remV[path]=e[1];if(e[2])remH[path]=String(e[2])}}
 // appareil neuf (listes d'exemple sans ajout ni suppression) : il reprend les listes de l'autre telles quelles
 const lp=!!loc.pristine,rp=!!rem.pristine;
 const coll=lp&&rp?(String(rem.dev)<String(loc.dev)?'adopt':'keep'):(lp?'adopt':(rp?'keep':''));
 if(coll==='adopt')out.adopt=true;
 // éléments de liste réellement créés ou modifiés (date > 0) de chaque côté
 const real=(V,M)=>{const s=new Set();for(const path in V){const k=syItemKey(path);if(k&&(+M[path]||0)>0)s.add(k)}return s};
 const locReal=real(loc.V,loc.M),remReal=real(remV,remM);
 const cut=Date.now()-SY_TOMB_DAYS*864e5,orders=[];
 const paths=new Set([...Object.keys(loc.V),...Object.keys(loc.T),...Object.keys(remV),...Object.keys(remT)]);
 for(const path of paths){
  const lHas=path in loc.V,rHas=path in remV;
  const lt=lHas?(+loc.M[path]||0):(path in loc.T?+loc.T[path]:-1);
  const rt=rHas?remM[path]:(path in remT?+remT[path]:-1);
  if(lt<0&&rt<0)continue;
  if(coll&&syIsColl(path)){
   if(coll==='adopt'){
    if(rHas){out.V[path]=remV[path];out.M[path]=rt;if(!lHas||!sySame(loc.V[path],remV[path]))out.changed=true}
    else if(lHas&&(+loc.M[path]||0)>0){out.V[path]=loc.V[path];out.M[path]=lt;out.ahead=true}  // on n'efface JAMAIS une vraie donnée locale (ex. un livre ajouté sur l'iPhone) en adoptant les listes de l'autre
    else if(lHas){out.changed=true}                                                            // simple exemple local jamais modifié : il cède
    else if(rt>=cut){out.T[path]=rt;out.changed=true}}
   else{if(lHas){out.V[path]=loc.V[path];out.M[path]=lt}else if(lt>=cut)out.T[path]=lt;
    if(rHas?(!lHas||!sySame(loc.V[path],remV[path])):lHas)out.ahead=true}
   continue}
  // exemple jamais modifié que l'autre ne connaît pas : il s'efface devant les vraies données
  const ik=syItemKey(path);
  if(ik&&lHas&&rt<0&&!locReal.has(ik)){out.changed=true;continue}
  if(ik&&rHas&&lt<0&&!remReal.has(ik)){out.ahead=true;continue}
  if(lHas&&rHas&&path.startsWith('st.')){const mv=statMax(loc.V[path],remV[path]);out.V[path]=mv;out.M[path]=Math.max(lt,rt);
   if(!statEq(mv,loc.V[path]))out.changed=true;if(!statEq(mv,remV[path]))out.ahead=true;continue}
  if(lHas&&rHas&&/^[ctibnk]#$/.test(path)&&!sySame(loc.V[path],remV[path])){orders.push([path,lt,rt]);continue}  // ordres : plus bas
  if(SY_PLIST[path]&&lHas&&rHas){const le=Array.isArray(loc.V[path])?loc.V[path].length:0,re=Array.isArray(remV[path])?remV[path].length:0;
   if(le&&!re){out.V[path]=loc.V[path];out.M[path]=Math.max(lt,rt);out.ahead=true;continue}       // la liste pleine locale gagne
   if(re&&!le){out.V[path]=remV[path];out.M[path]=Math.max(lt,rt);out.changed=true;continue}}      // la liste pleine distante gagne
  let useRemote;
  if(lt===rt){
   if(lHas&&rHas){const lh=locH[path]||jhash(loc.V[path]),rh=remH[path]||jhash(remV[path]);
    if(lh===rh){out.V[path]=loc.V[path];out.M[path]=lt;continue}   // même date, même contenu
    useRemote=rh>lh}                                                // même date, contenus différents (très rare) : règle fixe
   else if(!lHas&&!rHas){if(lt>=cut)out.T[path]=lt;continue}
   else useRemote=!rHas}                                            // à égalité, la suppression l'emporte
  else useRemote=rt>lt;
  const wHas=useRemote?rHas:lHas,wT=useRemote?rt:lt,wV=useRemote?remV[path]:loc.V[path];
  // une suppression ancienne est oubliée après 120 jours, sauf si l'autre côté a encore l'élément
  if(wHas){out.V[path]=wV;out.M[path]=wT}else if(wT>=cut||(useRemote?lHas:rHas))out.T[path]=wT;
  if(useRemote){if(rHas?(!lHas||!sySame(loc.V[path],wV)):lHas)out.changed=true}
  else if(lHas?(!rHas||!sySame(remV[path],wV)):(rHas||(rt<0&&wT>=cut)))out.ahead=true}
 // ordre des listes modifié des deux côtés : on garde le plus récent et on y glisse ce que seul l'autre avait
 for(const[path,lt,rt]of orders){const pre=path.charAt(0),head=!!(SY_COLL.find(c=>c[1]===pre)||[])[2];
  const remoteWins=lt!==rt?rt>lt:(remH[path]||jhash(remV[path]))>(locH[path]||jhash(loc.V[path]));
  const win=remoteWins?remV[path]:loc.V[path],lose=remoteWins?loc.V[path]:remV[path];
  const merged=syMergeOrder(Array.isArray(win)?win:[],Array.isArray(lose)?lose:[],head,id=>(pre+'.'+id)in out.V);
  if(sySame(merged,win)){out.V[path]=win;out.M[path]=remoteWins?rt:lt}else{out.V[path]=merged;out.M[path]=Math.max(lt,rt)+1}
  if(!sySame(out.V[path],loc.V[path]))out.changed=true;
  if(!sySame(out.V[path],remV[path]))out.ahead=true}
 return out}

/* ---------- suivi des modifications locales ---------- */
function sySave(){if(!SY)return;try{localStorage.setItem(SYK,JSON.stringify(SY))}catch(e){}}
function syInit(fresh){let s=null;try{s=JSON.parse(localStorage.getItem(SYK)||'null')}catch(e){}
 // appareil neuf : les données d'exemple reçoivent la date 0 (elles perdront face à tes vraies données)
 if(!s||s.v!==1){s={v:1,dev:DEV,pristine:!!fresh,base:{},mt:{},tomb:{},key:null,mac:null,peers:{},cloud:null,crev:0,cdig:'',clast:0,cerr:''};
  const R=syRecords(S),t=fresh?0:Date.now();for(const path in R){s.base[path]=jhash(R[path]);s.mt[path]=t}s.pv=2}
 s.dev=DEV;s.peers=s.peers||{};s.tomb=s.tomb||{};s.base=s.base||{};s.mt=s.mt||{};
 // mise à jour v2 : le thème devient propre à l'appareil ; un appareil jamais synchronisé dont les listes d'exemple
 // n'ont reçu ni ajout ni suppression redevient « neuf » (lire un livre d'exemple ne compte pas comme une vraie donnée)
 if(s.pv!==2){for(const k of SY_LOCAL){delete s.base[k];delete s.mt[k];delete s.tomb[k]}
  const never=!Object.keys(s.peers).some(d=>s.peers[d]&&s.peers[d].last)&&!s.clast&&!(s.mac&&s.mac.last);
  if(!s.pristine&&never&&SY_COLL.every(c=>!s.mt[c[1]+'#']))s.pristine=true;
  s.pv=2}
 SY=s;sySave()}
// compare l'état aux empreintes connues : chaque élément modifié reçoit la date du jour, chaque élément disparu une « tombe »
// (seul un ajout, une suppression ou un nouvel ordre dans une liste fait perdre le statut d'appareil neuf)
const syIsOrder=path=>/^[ctibnk]#$/.test(path);
function syTrack(){if(!SY||!S)return false;const now=Date.now(),R=syRecords(S);let ch=false,chList=false;
 for(const path in R){const h=jhash(R[path]);if(SY.base[path]!==h){SY.base[path]=h;SY.mt[path]=Math.max(now,(SY.mt[path]||0)+1);delete SY.tomb[path];ch=true;if(syIsOrder(path))chList=true}}
 for(const path in SY.base)if(!(path in R)){delete SY.base[path];delete SY.mt[path];SY.tomb[path]=now;ch=true;if(syIsOrder(path))chList=true}
 if(chList)SY.pristine=false;return ch}
function syOnSave(){if(syTrack()){sySave();if(SY.key&&(SY.mac||SY.cloud))sySoon(4000)}}
function syDoc(){syTrack();const R=syRecords(S),recs={};for(const path in R)recs[path]=[SY.mt[path]||0,R[path],SY.base[path]||jhash(R[path])];
 return{v:1,dev:SY.dev,name:syDevName(),pristine:!!SY.pristine,at:Date.now(),recs,tomb:Object.assign({},SY.tomb)}}
function syDigest(){let s='';for(const k of Object.keys(SY.mt).sort())s+=k+':'+SY.mt[k]+';';s+='|';for(const k of Object.keys(SY.tomb).sort())s+=k+':'+SY.tomb[k]+';';return h53(s)}
function syMerge(doc){if(!SY||!doc||doc.v!==1||!doc.recs||typeof doc.recs!=='object')return{changed:false,ahead:true};
 for(const k of SY_LOCAL){delete doc.recs[k];if(doc.tomb)delete doc.tomb[k]}
 syTrack();const r=syMergeCore({V:syRecords(S),M:SY.mt,T:SY.tomb,H:SY.base,pristine:SY.pristine,dev:SY.dev},doc);
 SY.mt=r.M;SY.tomb=r.T;if(r.adopt)SY.pristine=false;
 if(r.changed){syApplyCore(S,r.V,r.M);recomputeStats();try{localStorage.setItem('me-state',JSON.stringify(S))}catch(e){}macPersistSoon()}
 SY.base={};for(const path in r.V)SY.base[path]=jhash(r.V[path]);
 sySave();return r}
// après une fusion qui a changé des données : l'écran suit
function syAfterChange(){S.theme=themeNorm(S.theme);setTheme(S.theme);
 if(RD){if(RD.kind==='b'){const b=S.books.find(x=>x.id===RD.id);if(b)RD.book=b}else{const it=S.ideas.find(x=>x.id===RD.id);if(it)RD.item=it}}
 refreshSheet();if(S.notif)scheduleMorning()}

/* ---------- chiffrement de bout en bout ---------- */
let _syCK=null,_syCKraw='';
async function syCryptoKey(){if(!SY||!SY.key)throw new Error('Pas de clé de jumelage');if(_syCKraw!==SY.key){_syCK=await crypto.subtle.importKey('raw',unb64u(SY.key),{name:'AES-GCM'},false,['encrypt','decrypt']);_syCKraw=SY.key}return _syCK}
const syGzOK=typeof CompressionStream==='function'&&typeof DecompressionStream==='function';
async function syGz(bytes,pack){const t=pack?new CompressionStream('gzip'):new DecompressionStream('gzip');return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(t)).arrayBuffer())}
async function syBox(obj){let body=new TextEncoder().encode(JSON.stringify(obj)),flag=0;
 if(syGzOK&&body.length>600){try{body=await syGz(body,true);flag=1}catch(e){flag=0;body=new TextEncoder().encode(JSON.stringify(obj))}}
 const pt=new Uint8Array(body.length+1);pt[0]=flag;pt.set(body,1);const iv=rndBytes(12);
 const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await syCryptoKey(),pt));const all=new Uint8Array(12+ct.length);all.set(iv,0);all.set(ct,12);return'm1.'+b64u(all)}
async function syUnbox(s){if(typeof s!=='string'||s.slice(0,3)!=='m1.')throw new Error('format');const all=unb64u(s.slice(3));
 const pt=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:all.slice(0,12)},await syCryptoKey(),all.slice(12)));
 let body=pt.slice(1);if(pt[0]===1)body=await syGz(body,false);return JSON.parse(new TextDecoder().decode(body))}
async function sySpace(){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('me-space:'+SY.key));return Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,'0')).join('')}

/* ---------- réseau : natif quand c'est possible (ni CORS ni « contenu mixte »), sinon fetch ---------- */
async function netReq(o){const method=o.method||'GET',headers=Object.assign({},o.headers||{}),timeout=o.timeout||12000;
 let body=null;if(o.json!==undefined){body=JSON.stringify(o.json);headers['Content-Type']='application/json'}
 if(MAC){const r=await mac('http',{url:o.url,method,headers,body,timeout});if(!r||r.error)throw new Error((r&&r.error)||'réseau');return{status:r.status,data:r.body||''}}
 const H=P.CapacitorHttp;
 if(isNative&&H&&typeof H.request==='function'){const r=await H.request({url:o.url,method,headers,data:o.json,responseType:'text',connectTimeout:timeout,readTimeout:timeout});
  return{status:r.status,data:typeof r.data==='string'?r.data:JSON.stringify(r.data)}}
 const ctl=typeof AbortController==='function'?new AbortController():null;const t=ctl?setTimeout(()=>ctl.abort(),timeout):0;
 try{const r=await fetch(o.url,{method,headers,body,signal:ctl?ctl.signal:undefined});return{status:r.status,data:await r.text()}}finally{clearTimeout(t)}}

/* ---------- Wi-Fi local : l'iPhone (client) → l'app Mac (serveur) ---------- */
async function syLan(){const m=SY.mac;if(!m||!SY.key)return false;
 const box=await syBox({doc:syDoc(),expiry:S.expiry||null});
 const tries=[m.addr,m.host].concat(m.ips||[]).filter((a,i,arr)=>a&&arr.indexOf(a)===i);let err='Mac introuvable sur ce réseau';
 for(const a of tries){let r;
  try{r=await netReq({url:'http://'+a+':'+(m.port||LAN_PORT)+'/me/sync',method:'POST',json:{v:1,dev:SY.dev,name:syDevName(),box},timeout:a===m.addr?7000:4500})}catch(e){continue}
  if(r.status!==200){err='Le Mac a répondu '+r.status;continue}
  let res;try{res=JSON.parse(r.data)}catch(e){err='Réponse illisible du Mac';continue}
  if(res.error){err=res.error==='key'?'Ce Mac a une autre clé : re-scanne son QR code':(res.error==='nokey'?'Le Mac n\'est pas prêt : ouvre Me › Synchro sur le Mac':'Erreur côté Mac');if(res.error==='key')break;continue}
  let pl;try{pl=await syUnbox(res.box)}catch(e){err='Clé de jumelage différente : re-scanne le QR code du Mac';break}
  const out=syMerge(pl.doc);if(pl.name)m.name=pl.name;if('cloud'in pl)syCloudFromPeer(pl.cloud);
  if(pl.host)m.host=pl.host;if(Array.isArray(pl.ips)&&pl.ips.length)m.ips=pl.ips;   // le Mac a peut-être changé d'adresse
  m.addr=a;m.last=Date.now();m.err='';sySave();if(out.changed)syAfterChange();return true}
 m.err=err;sySave();return false}
// côté Mac : appelé par le serveur natif pour chaque synchro reçue d'un iPhone
async function meLanHandle(text){try{if(!SY)return JSON.stringify({error:'starting'});if(!SY.key)return JSON.stringify({error:'nokey'});
 const q=JSON.parse(text);let pl;try{pl=await syUnbox(q.box)}catch(e){return JSON.stringify({error:'key'})}
 const out=syMerge(pl.doc);const p=SY.peers[q.dev]=Object.assign(SY.peers[q.dev]||{},{name:String(q.name||'iPhone').slice(0,40),last:Date.now()});
 if(pl.expiry!==undefined){p.expiry=pl.expiry||null;macExpiryRemind()}
 sySave();if(out.changed)syAfterChange();else{renderSync();renderTabs()}
 if(SY.cloud&&out.changed)sySoon(1500);
 const box=await syBox({doc:syDoc(),name:syDevName(),cloud:SY.cloud?[SY.cloud.url,SY.cloud.anon]:null,host:MACINFO.host||'',ips:MACINFO.ips||[]});
 return JSON.stringify({v:1,box})}catch(e){return JSON.stringify({error:'server'})}}
window.meLanHandle=meLanHandle;
// réglage cloud transmis par le Mac (l'iPhone suit : activé, changé ou coupé)
function syCloudFromPeer(c){if(!c){if(SY.cloud&&SY.cloud.peer){SY.cloud=null;SY.crev=0;SY.cdig=''}return}
 const url=Array.isArray(c)?c[0]:c.url,anon=Array.isArray(c)?c[1]:c.anon;if(!url||!anon)return;
 if(!SY.cloud||SY.cloud.url!==url||SY.cloud.anon!==anon){SY.cloud={url,anon,peer:1};SY.crev=0;SY.cdig='';SY.cerr=''}}

/* ---------- cloud Supabase : un seul bloc chiffré, mis à jour « si personne n'a écrit entre-temps » ---------- */
function syCloudHeaders(){const k=SY.cloud.anon,h={apikey:k};if(/^eyJ/.test(k))h.Authorization='Bearer '+k;return h}
async function syRpc(fn,args){const r=await netReq({url:SY.cloud.url.replace(/\/+$/,'')+'/rest/v1/rpc/'+fn,method:'POST',headers:syCloudHeaders(),json:args,timeout:20000});
 if(r.status<200||r.status>=300){let m='HTTP '+r.status;try{const j=JSON.parse(r.data);if(j&&(j.message||j.hint||j.code))m+=' · '+[j.code,j.message,j.hint].filter(Boolean).join(' · ')}catch(e){}throw new Error(m)}
 return r.data?JSON.parse(r.data):null}
async function syCloud(){if(!SY.cloud||!SY.key)return false;const space=await sySpace();
 for(let i=0;i<4;i++){
  const rev=+(await syRpc('me_rev',{space}))||0;let ahead;
  if(rev&&rev!==SY.crev){const rows=await syRpc('me_pull',{space});const row=Array.isArray(rows)?rows[0]:rows;
   if(row&&row.data){let pl;try{pl=await syUnbox(row.data)}catch(e){throw new Error('Données cloud illisibles (autre clé de jumelage ?)')}
    const out=syMerge(pl.doc);if(out.changed)syAfterChange();ahead=out.ahead}else ahead=true;
   SY.crev=rev;SY.cdig=''}
  else{syTrack();ahead=!rev||syDigest()!==SY.cdig}
  if(!ahead){SY.cdig=syDigest();SY.crev=rev;SY.clast=Date.now();SY.cerr='';sySave();return true}
  const nr=+(await syRpc('me_push',{space,base_rev:rev,payload:await syBox({doc:syDoc()})}));
  if(nr>0){SY.crev=nr;SY.cdig=syDigest();SY.clast=Date.now();SY.cerr='';sySave();return true}
  SY.crev=-1}   // quelqu'un a écrit entre-temps : on relit, on fusionne, on renvoie
 throw new Error('Conflits répétés, nouvel essai bientôt')}
function syCloudMsg(e){const m=(e&&e.message)||'';
 if(/PGRST202|me_rev|me_pull|me_push|Could not find the function|HTTP 404/i.test(m))return'Le script SQL n\'a pas encore été lancé dans Supabase (SQL Editor › Run).';
 if(/HTTP 401|HTTP 403|apikey|API key|JWT/i.test(m))return'Clé refusée : copie la clé « publishable » (ou anon) du projet.';
 if(/réseau|network|timed out|Failed to fetch|Could not connect|offline|hors ligne|introuvable/i.test(m))return'Supabase injoignable : vérifie l\'URL et ta connexion.';
 return m||'Erreur inconnue'}
function jwtRole(k){try{const p=k.split('.');if(p.length!==3)return'';return JSON.parse(new TextDecoder().decode(unb64u(p[1]))).role||''}catch(e){return''}}

/* ---------- quand synchroniser ---------- */
function syReady(){return !!(SY&&SY.key&&window.crypto&&crypto.subtle)}
async function syncNow(why){if(!syReady()||(!SY.cloud&&(MAC||!SY.mac)))return;if(syBusy){syAgain=true;return}
 syBusy=true;clearTimeout(syT);
 try{if(!MAC&&SY.mac){try{await syLan()}catch(e){SY.mac.err='Erreur réseau';sySave()}}
  if(SY.cloud){try{await syCloud()}catch(e){SY.cerr=syCloudMsg(e);sySave()}}}
 finally{syBusy=false;syStatusChanged();if(syAgain){syAgain=false;sySoon(1500)}}}
function sySoon(ms){clearTimeout(syT);syT=setTimeout(()=>syncNow('change'),ms||4000)}
function syStatusChanged(){renderSync();if(MAC){renderTabs();mac('syncLine',{text:'Synchro : '+syShort()})}const cur=document.querySelector('.screen.on');if(cur&&cur.dataset.s==='moi')renderMoi()}

/* ---------- jumelage ---------- */
async function syPairLink(){if(!SY.key){SY.key=b64u(rndBytes(32));sySave()}
 const d={v:1,k:SY.key,n:MAC?(MACINFO.name||'Mac'):syDevName(),h:MACINFO.host||'',ip:MACINFO.ips||[],p:MACINFO.port||LAN_PORT};if(SY.cloud)d.c=[SY.cloud.url,SY.cloud.anon];
 return'meapp://pair?d='+b64u(new TextEncoder().encode(JSON.stringify(d)))}
function syAcceptLink(link){const m=/[?&]d=([A-Za-z0-9_-]+)/.exec(String(link||''));if(!m)return false;let d;try{d=JSON.parse(new TextDecoder().decode(unb64u(m[1])))}catch(e){return false}
 if(!d||d.v!==1||typeof d.k!=='string'||d.k.length<40)return false;
 SY.key=d.k;_syCKraw='';SY.mac=(d.h||(d.ip&&d.ip.length))?{name:d.n||'Mac',host:d.h||'',ips:Array.isArray(d.ip)?d.ip:[],port:+d.p||LAN_PORT,addr:'',last:0,err:''}:null;
 if(Array.isArray(d.c)&&d.c[0]&&d.c[1])SY.cloud={url:d.c[0],anon:d.c[1],peer:1};SY.crev=0;SY.cdig='';SY.cerr='';sySave();return true}
function syHandleUrl(url){if(!url||!/^meapp:\/\/pair/i.test(String(url)))return false;
 if(!syAcceptLink(url)){toast('Lien de jumelage invalide');return true}
 go('sync');render();toast('Jumelé avec '+((SY.mac&&SY.mac.name)||'ton Mac')+' 👌');hap('success');
 syncNow('pair').then(()=>{if(SY.mac&&!SY.mac.last)setTimeout(()=>syncNow('retry'),4000)});return true}

/* ---------- écran Synchro ---------- */
function syAgo(t){if(!t)return'jamais';const s=Math.max(0,Math.round((Date.now()-t)/1000));if(s<50)return'à l\'instant';const m=Math.round(s/60);if(m<60)return'il y a '+m+' min';const h=Math.round(m/60);if(h<24)return'il y a '+h+' h';return'il y a '+Math.round(h/24)+' j'}
function syLastOk(){if(!SY)return 0;let t=SY.cloud?(SY.clast||0):0;if(SY.mac&&SY.mac.last>t)t=SY.mac.last;for(const d in SY.peers||{})if((SY.peers[d].last||0)>t)t=SY.peers[d].last;return t}
function syShort(){if(!SY||!SY.key)return MAC?'iPhone à connecter':'Non jumelé';const t=syLastOk();if(!t)return MAC?'en attente de l\'iPhone':'à vérifier';const a=syAgo(t);return a.replace(/^il y a /,'')}
function syStep(n,t){return oli(n,t)}
function syDot(ok,err){return'<span class="dot'+(err?' err':(ok?' ok':''))+'"></span>'}
function renderSync(){const el=document.getElementById('sc-sync');if(!el||!SY)return;
 let h=backTo('moi')+pageHead('sync','Chiffrée de bout en bout : seuls tes appareils peuvent lire tes données.','',MAC?'Synchro avec l\'iPhone':'Synchro avec le Mac');
 if(!(window.crypto&&crypto.subtle))h+='<div class="callout k k-red"><span class="ce">⚠️</span><div class="cb"><div class="cp">Le chiffrement n\'est pas disponible dans ce navigateur : synchro désactivée ici.</div></div></div>';
 if(MAC){const peers=Object.keys(SY.peers||{}).map(d=>SY.peers[d]).sort((a,b)=>(b.last||0)-(a.last||0));
  h+='<div class="h">Connecter ton iPhone</div><div class="sy-qrw"><div class="sy-qr" id="syQR"><span class="p">QR code…</span></div><div class="sy-steps"><div class="ol" style="margin-top:0">'+
   syStep(1,'Sur l\'iPhone, ouvre l\'<b>appareil photo</b> et vise ce code.')+syStep(2,'Touche <b>« Ouvrir dans Me »</b>.')+
   syStep(3,'C\'est tout : Me se synchronise dès que l\'iPhone est sur le <b>même Wi-Fi</b> que ce Mac'+(SY.cloud?', et partout grâce au cloud.':'.'))+'</div>'+
   '<div class="btns"><button class="btn" data-act="sy-copylink">'+svg('link',15)+'Copier le lien</button></div></div></div>'+
   '<div class="list lines" style="margin-top:14px">'+(peers.length?peers.map(p=>'<div class="row"><span class="ri">📱</span><span class="rb"><span class="rt">'+esc(p.name||'iPhone')+'</span><span class="rs">Synchronisé '+syAgo(p.last)+'</span></span>'+syDot(Date.now()-(p.last||0)<864e5)+'</div>').join(''):
    '<div class="row"><span class="ri">📱</span><span class="rb"><span class="rt">Aucun iPhone connecté</span><span class="rs">Scanne le QR code avec l\'iPhone</span></span>'+syDot(false)+'</div>')+'</div>';
  const ok=MACSRV.state==='ok';
  h+='<div class="h">Wi-Fi local</div><div class="list"><div class="row"><span class="ri">'+svg('laptop',18)+'</span><span class="rb"><span class="rt">'+(ok?'Actif · '+esc(MACINFO.host||'ce Mac'):'Indisponible')+'</span><span class="rs">'+(ok?'L\'iPhone se synchronise à chaque ouverture de Me sur le même réseau.':esc(MACSRV.state||'Serveur arrêté'))+'</span></span>'+syDot(ok,!ok&&MACSRV.state)+'</div></div>'+
   '<p class="p mut">Me reste actif dans la barre des menus, même fenêtre fermée.</p>';
  h+=syCloudCardMac();
  h+='<div class="h">Ce Mac</div><div class="list"><button class="row" data-act="sy-login"><span class="ri">'+svg('laptop',18)+'</span><span class="rb"><span class="rt">Ouvrir Me à la connexion</span></span><span class="swi'+(MACLOGIN?' on':'')+'"></span></button></div>'}
 else if(!SY.key){h+='<div class="h">Jumeler avec ton Mac</div><div class="ol">'+
   syStep(1,'Sur ton Mac, ouvre <b>Me › Synchro</b>.')+syStep(2,'Vise le QR code avec l\'<b>appareil photo</b> de l\'iPhone.')+syStep(3,'Touche <b>« Ouvrir dans Me »</b> : c\'est jumelé.')+'</div>'+
   '<div class="btns"><button class="btn" data-act="sy-paste">'+svg('link',15)+'Coller un lien de jumelage</button></div>'}
 else{const m=SY.mac;
  if(m)h+='<div class="h">Ton Mac · Wi-Fi</div><div class="list"><div class="row"><span class="ri">'+svg('laptop',18)+'</span><span class="rb"><span class="rt">'+esc(m.name||'Mac')+'</span><span class="rs">'+(m.last?'Synchronisé '+syAgo(m.last):'Pas encore synchronisé')+'</span></span>'+syDot(m.last&&!m.err,m.err)+'</div></div>'+
   (m.err?'<div class="sy-err">'+esc(m.err)+(/introuvable/.test(m.err)?'. Même Wi-Fi que le Mac, Me ouvert sur le Mac, et accès au réseau local autorisé (Réglages › Confidentialité et sécurité › Réseau local) ?':'')+'</div>':'')+
   '<div class="btns"><button class="btn pri" data-act="sy-now">'+svg('sync',15)+'Synchroniser</button></div>';
  h+='<div class="h">Cloud · partout</div>'+(SY.cloud?'<div class="list"><div class="row"><span class="ri">☁️</span><span class="rb"><span class="rt">'+(SY.clast?'Synchronisé '+syAgo(SY.clast):'Activé')+'</span></span>'+syDot(SY.clast&&!SY.cerr,SY.cerr)+'</div></div>'+(SY.cerr?'<div class="sy-err">'+esc(SY.cerr)+'</div>':'')+
    (m?'':'<div class="btns"><button class="btn pri" data-act="sy-now">'+svg('sync',15)+'Synchroniser</button></div>'):
   '<p class="p mut">Pas activé. Active le cloud dans Me sur ton Mac (Synchro › Cloud) : ton iPhone le recevra à la prochaine synchro sur le Wi-Fi.</p>');
  h+='<div class="hr0"></div><div class="list"><button class="row red" data-act="sy-unpair"><span class="ri">'+svg('close',18)+'</span><span class="rb"><span class="rt">'+(Date.now()-syUnpairArm<4000?'Touche encore pour dissocier':'Dissocier cet appareil')+'</span></span></button></div>'}
 el.innerHTML=wrap(h);if(MAC)macQR()}
function syCloudCardMac(){let h='<div class="h">Cloud · Supabase</div>';
 if(SY.cloud){let host='';try{host=new URL(SY.cloud.url).host}catch(e){}
  h+='<div class="list"><div class="row"><span class="ri">☁️</span><span class="rb"><span class="rt">Actif · '+esc(host)+'</span><span class="rs">'+(SY.clast?'Synchronisé '+syAgo(SY.clast):'Pas encore synchronisé')+'</span></span>'+syDot(SY.clast&&!SY.cerr,SY.cerr)+'</div></div>'+(SY.cerr?'<div class="sy-err">'+esc(SY.cerr)+'</div>':'')+
   '<div class="btns"><button class="btn pri" data-act="sy-now">'+svg('sync',15)+'Synchroniser</button><button class="btn" data-act="sy-cloudoff">Désactiver</button></div>'+
   '<p class="p mut">Si ton iPhone n\'a pas encore croisé ce Mac sur le Wi-Fi depuis l\'activation, re-scanne le QR code : il contient le réglage du cloud.</p>'}
 else h+='<p class="p mut">Pour synchroniser partout, même en 4G. Gratuit, en 3 étapes :</p><div class="ol">'+
  syStep(1,'Crée un compte et un projet gratuits sur <b>supabase.com</b>.<div class="btns"><button class="btn sm" data-act="sy-open:https://supabase.com/dashboard/projects">Ouvrir Supabase</button></div>')+
  syStep(2,'Dans ton projet : <b>SQL Editor</b>, colle le script, puis <b>Run</b>.<div class="btns"><button class="btn sm" data-act="sy-copysql">Copier le script</button></div>')+
  syStep(3,'Bouton <b>Connect</b> (ou <b>Project Settings › API Keys</b>) : copie l\'URL du projet et la clé <b>publishable</b> (ou <i>anon</i>). Jamais la clé secrète.')+'</div>'+
  '<input class="field" id="syUrl" placeholder="https://xxxx.supabase.co" autocomplete="off" spellcheck="false" autocapitalize="off"><input class="field" id="syAnon" placeholder="Clé publishable (sb_publishable_…)" autocomplete="off" spellcheck="false" autocapitalize="off">'+
  '<div class="btns"><button class="btn pri" data-act="sy-cloudon">Activer le cloud</button></div>'+(syCloudErr?'<div class="sy-err">'+esc(syCloudErr)+'</div>':'')+
  '<p class="p mut">Me chiffre tout sur ce Mac avant l\'envoi : Supabase ne stocke qu\'un bloc illisible.</p>';
 return h}
async function macQR(){if(!document.getElementById('syQR'))return;const link=await syPairLink();
 if(syQRCache.link!==link){const r=await mac('qr',{text:link});syQRCache={link,img:typeof r==='string'?r:''}}
 const box=document.getElementById('syQR');if(box&&syQRCache.img)box.innerHTML='<img alt="QR code de jumelage" src="'+syQRCache.img+'">'}
async function syCloudOn(){const u=((document.getElementById('syUrl')||{}).value||'').trim().replace(/\/+$/,''),k=((document.getElementById('syAnon')||{}).value||'').trim();
 if(!/^https:\/\/[^\s/]+\.[^\s/]+$/.test(u)){toast('Colle l\'URL du projet (https://…supabase.co)');return}
 if(k.length<20){toast('Colle la clé publishable du projet');return}
 if(/^sb_secret_/.test(k)||jwtRole(k)==='service_role'){toast('C\'est la clé secrète : prends la clé publishable');return}
 if(!SY.key){SY.key=b64u(rndBytes(32));_syCKraw=''}
 const prev=SY.cloud;SY.cloud={url:u,anon:k};SY.crev=0;SY.cdig='';SY.cerr='';syCloudErr='';toast('Test de la connexion…');
 try{await syRpc('me_rev',{space:await sySpace()})}catch(e){SY.cloud=prev;syCloudErr=syCloudMsg(e);sySave();renderSync();toast('Connexion refusée');return}
 sySave();renderSync();hap('success');toast('Cloud activé ✓');syncNow('cloud-on')}
function syCopy(text,msg){if(MAC)mac('copy',{text});else if(navigator.clipboard)navigator.clipboard.writeText(text).catch(()=>{});toast(msg)}
function syAct(cmd,arg){switch(cmd){
 case 'sy-now':toast('Synchronisation…');syncNow('manual').then(()=>{const e=(SY.mac&&SY.mac.err)||(SY.cloud&&SY.cerr);toast(e?e:'Synchronisé ✓')});break;
 case 'sy-copylink':syPairLink().then(l=>syCopy(l,'Lien copié : colle-le dans Me sur l\'iPhone (Synchro)'));break;
 case 'sy-paste':promptSheet({icon:'link',eye:'Jumelage',title:'Colle le lien du Mac',fields:[{id:'syL',type:'textarea',ph:'meapp://pair?d=…'}],ok:'Jumeler',onok:()=>{const v=document.getElementById('syL').value.trim();closeSheet();if(!syHandleUrl(v))toast('Ce n\'est pas un lien de jumelage')}});break;
 case 'sy-unpair':if(Date.now()-syUnpairArm>4000){syUnpairArm=Date.now();renderSync();setTimeout(renderSync,4100);break}
  syUnpairArm=0;SY.key=null;_syCKraw='';SY.mac=null;if(SY.cloud&&SY.cloud.peer)SY.cloud=null;SY.crev=0;SY.cdig='';sySave();render();toast('Appareil dissocié (tes données restent ici)');break;
 case 'sy-cloudon':syCloudOn();break;
 case 'sy-cloudoff':SY.cloud=null;SY.crev=0;SY.cdig='';SY.cerr='';sySave();syStatusChanged();toast('Cloud désactivé');break;
 case 'sy-copysql':syCopy(SY_SQL,'Script copié : colle-le dans SQL Editor puis Run');break;
 case 'sy-open':if(MAC)mac('open',{url:arg});else window.open(arg,'_blank');break;
 case 'sy-login':mac('loginItem',{on:!MACLOGIN}).then(r=>{if(r){MACLOGIN=!!r.on;if(r.error)toast('macOS a refusé : '+r.error);else toast(MACLOGIN?'Me s\'ouvrira à la connexion':'Me ne s\'ouvrira plus tout seul')}renderSync()});break;
 case 'sy-ipa':if(MAC)mac('open',{url:'https://github.com/LondaSama/Me-app/releases/latest'});break;
 case 'sy-sideloadly':mac('openApp',{name:'Sideloadly'}).then(ok=>{if(!ok){toast('Sideloadly introuvable : installe-le depuis sideloadly.io');mac('open',{url:'https://sideloadly.io'})}});break;
}}

/* ---------- app Mac ---------- */
let macPT=null;
function macPersistSoon(){if(!MAC)return;clearTimeout(macPT);macPT=setTimeout(macPersist,4000)}
function macPersist(){clearTimeout(macPT);if(!MAC)return Promise.resolve(null);let st='',sy='';try{st=localStorage.getItem('me-state')||'';sy=localStorage.getItem(SYK)||''}catch(e){}return mac('persist',{state:st,sync:sy,dev:DEV})}
// couleur de la barre de titre : celle de l'écran affiché (thème de l'app ou du lecteur)
function macChrome(){if(!MAC||!S)return;let bg,light,auto=false;if(RD){const th=rdTheme();bg=th==='sepia'?'#F4ECDD':th==='papier'?'#FFFFFF':'#191919';light=th!=='nuit'}else{const t=themeNow();bg=THEMES[t].bg;light=t==='clair';auto=S.theme==='auto'}mac('theme',{bg,light,auto})}
function macFocus(){if(!MAC)return;mac('focus',{active:!!focusState.total,running:!!focusState.running,endAt:focusState.endAt||0,remain:focusState.total?remainNow():0,label:focusState.label||''})}
// rappel sur le Mac la veille de l'expiration de l'app iPhone (c'est le Mac qui la renouvelle)
function macExpiryRemind(){if(!MAC||!S.notif)return;let exp=0;for(const d in SY.peers){const e=SY.peers[d].expiry;const t=e?new Date(e).getTime():0;if(t&&(!exp||t<exp))exp=t}
 nCancel([NID.iexp]).then(()=>{const t1=exp-24*3600e3;if(exp&&t1>Date.now())nSchedule([{id:NID.iexp,title:'L\'app Me de ton iPhone expire demain',body:'Branche ton iPhone et relance Sideloadly (2 min) : 7 jours de plus, tes données restent.',schedule:{at:new Date(t1)}}])})}
function macPeerExpiry(){let exp=0;for(const d in (SY&&SY.peers)||{}){const e=SY.peers[d].expiry;const t=e?new Date(e).getTime():0;if(t&&(!exp||t<exp))exp=t}return exp?Math.ceil((exp-Date.now())/864e5):null}
async function macBoot(){
 try{if(!localStorage.getItem('me-state')){const r=await mac('restore');if(r&&r.state){localStorage.setItem('me-state',r.state);if(r.sync)localStorage.setItem(SYK,r.sync);if(r.dev)localStorage.setItem('me-dev',r.dev)}}}catch(e){}
 MACINFO=(await mac('info'))||{};if('tb' in MACINFO)window.meNative.chrome(MACINFO);MACSRV=(await mac('server'))||{};const li=await mac('loginItem',{});MACLOGIN=!!(li&&li.on);
 boot();
 // récupération ponctuelle de données (ne remplit que ce qui est vide ; la synchro les renvoie ensuite à l'iPhone)
 try{const rc=await mac('recover');if(rc){const o=JSON.parse(rc),p=S.profile;let n=0;
  if(Array.isArray(o.feeds)){if(!Array.isArray(p.feeds))p.feeds=[];const have=new Set(p.feeds.map(f=>f&&f.url)),ids=new Set(p.feeds.map(f=>f&&f.id));for(const f of o.feeds){if(f&&!have.has(f.url)&&!ids.has(f.id)){p.feeds.push(f);n++}}}
  if(Array.isArray(o.shoots)&&o.shoots.length&&!(p.shoots||[]).length){p.shoots=o.shoots;n++}
  if(Array.isArray(o.kit)&&o.kit.length>(p.kit||[]).length){p.kit=o.kit;n++}
  if(n){save();if(typeof renderNews==='function')renderNews();if(typeof refreshNews==='function')setTimeout(()=>refreshNews(true),800);toast('Sources et tournage récupérés ✓')}
  mac('log',{msg:'récupération : '+n+' élément(s) restauré(s)'})}}catch(e){mac('log',{msg:'récupération échouée : '+e})}
 mac('log',{msg:'page chargée · chiffrement '+(window.crypto&&crypto.subtle?'disponible':'INDISPONIBLE')+' · contexte sûr '+window.isSecureContext+' · jumelé '+!!(SY&&SY.key)+' · cloud '+!!(SY&&SY.cloud)+' · appareil neuf '+!!(SY&&SY.pristine)+' · iPhones '+Object.keys((SY&&SY.peers)||{}).length+' · barre de titre '+(MACINFO.tb||0)+'/'+(MACINFO.tlx||0)+' · page '+innerWidth+'×'+innerHeight});
 macPersistSoon();   // la copie sur le disque suit l'état du démarrage (mises à jour comprises)
 setTimeout(async()=>{MACSRV=(await mac('server'))||{};renderSync()},2500);
 setTimeout(()=>{try{pdfSyncToMac()}catch(e){}},4000)}  // PDF des livres déjà importés : recopiés pour l'iPhone
// appelé par l'app Mac (menus, barre des menus, réveil, minuterie)
window.meNative={
 go(s){if(document.body.classList.contains('lockon'))return;if(RD)closeReader();closeSheet();go(s)},
 act(a){if(document.body.classList.contains('lockon'))return;if(RD)closeReader();if(MG)closeMag(true);const b=document.createElement('button');b.dataset.act=a;b.style.display='none';document.body.appendChild(b);b.click();b.remove()},
 sync(){toast('Synchronisation…');syncNow('menu').then(()=>toast(syShort()==='à l\'instant'?'Synchronisé ✓':'Synchro : '+syShort()))},
 resume(){onResume()},
 async tick(){MACSRV=(await mac('server'))||MACSRV;MACINFO=(await mac('info'))||MACINFO;if((rollDay()||isEve()!==eveState)&&!RD&&!open)render();syncNow('tick');syStatusChanged()},
 flush(){return macPersist()},
 // barre de titre du Mac : hauteur (feux tricolores inclus) et plein écran
 chrome(o){try{o=typeof o==='string'?JSON.parse(o):(o||{})}catch(e){o={}}const r=document.documentElement.style;if(typeof o.tb==='number')r.setProperty('--tb',o.tb+'px');if(typeof o.tlx==='number')r.setProperty('--tlx',o.tlx+'px');document.body.classList.toggle('fs',!!o.fs)}
};
