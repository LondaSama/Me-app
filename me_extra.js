/* ===== Me — vidéos, traduction, tendances, sessions, Eisenhower, fiche client, matos, tableau d'idées ===== */

/* ---------- vidéos et pages web dans l'app ---------- */
function videoInfo(u){u=u||'';let m;
 if((m=u.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i)))return{src:'https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=1&playsinline=1',thumb:'https://i.ytimg.com/vi/'+m[1]+'/hqdefault.jpg'};
 if((m=u.match(/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d+)/i)))return{src:'https://player.vimeo.com/video/'+m[1]+'?autoplay=1&playsinline=1',thumb:''};
 if((m=u.match(/^https?:\/\/(?:www\.)?(?:dailymotion\.com\/(?:embed\/)?video\/|dai\.ly\/)(\w+)/i)))return{src:'https://www.dailymotion.com/embed/video/'+m[1]+'?autoplay=1',thumb:'https://www.dailymotion.com/thumbnail/video/'+m[1]};
 if(/^https:\/\/[^?#]+\.(mp4|m4v|mov)([?#]|$)/i.test(u))return{src:u,file:true,thumb:''};
 return null}
/* ---- couverture d'un lien (og:image, oEmbed TikTok) : Insta, TikTok, X, etc. ---- */
// UA « crawler » : Insta/Facebook/Threads/TikTok ne donnent leurs balises d'aperçu
// (og:title/description/image) qu'à un robot d'aperçu de lien connu. A une UA normale,
// TikTok renvoie une coquille JavaScript sans aucune balise. Ailleurs on garde l'UA normale.
function fetchUA(host){return /instagram\.com|facebook\.com|fb\.watch|fb\.me|threads\.net|tiktok\.com/i.test(host||'')
  ? 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)' : navigator.userAgent}
async function fetchHtml(url,ua){try{const H=P.CapacitorHttp,hd={'Accept':'text/html,application/xhtml+xml,application/json','Accept-Language':'fr-FR,fr;q=0.9,en;q=0.7','User-Agent':ua||navigator.userAgent};
  if(MAC){const r=await mac('http',{url,method:'GET',headers:hd,timeout:15000});return r&&typeof r.body==='string'?r.body:''}
  if(isNative&&H&&typeof H.get==='function'){const r=await H.get({url,headers:hd,responseType:'text',connectTimeout:15000,readTimeout:15000});return typeof r.data==='string'?r.data:(r.data!=null?JSON.stringify(r.data):'')}
  const r=await fetch(url);return await r.text()}catch(e){return''}}
function htDec(s){if(!s)return '';
 const named={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ',Agrave:'À',agrave:'à',eacute:'é',egrave:'è',ecirc:'ê',euml:'ë',agr:'à',ccedil:'ç',ocirc:'ô',ucirc:'û',ugrave:'ù',icirc:'î',iuml:'ï',acirc:'â',rsquo:'’',lsquo:'‘',ldquo:'“',rdquo:'”',hellip:'…',mdash:'—',ndash:'–',laquo:'«',raquo:'»',deg:'°',euro:'€',copy:'©',reg:'®',trade:'™'};
 return s.replace(/&#x([0-9a-f]+);/gi,(_,h)=>{try{return String.fromCodePoint(parseInt(h,16))}catch(e){return ''}})
  .replace(/&#(\d+);/g,(_,d)=>{try{return String.fromCodePoint(parseInt(d,10))}catch(e){return ''}})
  .replace(/&([a-z]+);/gi,(m,n)=>named[n]!=null?named[n]:(named[n.toLowerCase()]!=null?named[n.toLowerCase()]:m))
  .replace(/\s+/g,' ').trim()}
function ogMeta(html,base){const r={title:'',desc:'',img:''};if(!html)return r;
 const pick=re=>{const m=html.match(re);return m?m[1]:''};
 const meta=p=>pick(new RegExp('<meta[^>]+(?:property|name)=["\']'+p+'["\'][^>]+content=["\']([^"\']*)["\']','i'))
              ||pick(new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]+(?:property|name)=["\']'+p+'["\']','i'));
 r.title=htDec(meta('og:title')||meta('twitter:title')||pick(/<title[^>]*>([\s\S]{1,300}?)<\/title>/i));
 r.desc=htDec(meta('og:description')||meta('twitter:description')||meta('description'));
 const im=meta('og:image:secure_url')||meta('og:image:url')||meta('og:image')||meta('twitter:image:src')||meta('twitter:image');
 r.img=im?absUrl(htDec(im),base):'';
 return r}
function ogImage(html,base){return ogMeta(html,base).img}
function igMediaUrl(url){const m=(url||'').match(/instagram\.com\/(?:[^\/?#]+\/)?(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i);
 return m?'https://www.instagram.com/p/'+m[1]+'/media/?size=l':''}
function ideaHost(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}}
let coverBusy={},coverTried={};
// Récupère ce qui manque pour une idée-lien : couverture, et si pas de vrai titre, le titre + le contenu du lien.
async function enrichIdea(i,force){
 if(!i||!i.url||!/^https?:/i.test(i.url))return;
 const host=ideaHost(i.url);
 const needImg=!i.img, needTitle=force||!i.title||i.title===host, needText=force||!i.text;
 if(!needImg&&!needTitle&&!needText)return;
 if(coverBusy[i.id]||(coverTried[i.id]&&!force))return;
 coverBusy[i.id]=1;
 try{const v=videoInfo(i.url);let meta={title:'',desc:'',img:(v&&v.thumb)||''};
  if(!meta.img||!meta.title||needText){const o=ogMeta(await fetchHtml(i.url,fetchUA(host)),i.url);
   meta.title=meta.title||o.title;meta.desc=meta.desc||o.desc;meta.img=meta.img||o.img}
  // L'oEmbed TikTok ne renvoie plus ni thumbnail_url ni title : on ne le tente qu'en dernier recours.
  if(!meta.img&&/tiktok\.com/i.test(host)){const t=await fetchHtml('https://www.tiktok.com/oembed?url='+encodeURIComponent(i.url));
   if(t){try{const j=JSON.parse(t);meta.img=meta.img||j.thumbnail_url||'';meta.title=meta.title||j.title||'';meta.desc=meta.desc||(j.author_name?'@'+j.author_name:'')}catch(e){}}}
  // TikTok ne sert aucune description : a defaut, le compte, lisible dans l'URL.
  if(!meta.desc&&/tiktok\.com/i.test(host)){const h=(i.url||'').match(/tiktok\.com\/@([A-Za-z0-9._]{1,30})/i);if(h)meta.desc='@'+h[1]}
  if(!meta.img&&/instagram\.com/i.test(host))meta.img=igMediaUrl(i.url);
  coverTried[i.id]=1;
  if(S.ideas.indexOf(i)<0)return;
  let changed=false;
  if(needImg&&meta.img&&!i.img){i.img=meta.img;changed=true}
  if(needTitle&&meta.title&&(!i.title||i.title===host)){i.title=meta.title.slice(0,120);changed=true}
  if(needText&&meta.desc&&!i.text){i.text=meta.desc.slice(0,500);changed=true}
  if(changed){save();renderIdees();if(curScreen==='ideaview'&&curIdea===i.id)renderIdeaView()}
 }catch(e){coverTried[i.id]=1}finally{coverBusy[i.id]=0}}
function fetchIdeaCover(i){return enrichIdea(i,false)}
function coversBackfill(){const need=S.ideas.filter(i=>i.url&&/^https?:/i.test(i.url)&&!coverTried[i.id]&&!coverBusy[i.id]
   &&(!i.img&&!(videoInfo(i.url)||{}).thumb || i.title===ideaHost(i.url) || !i.text)).slice(0,5);
 need.forEach((i,n)=>{coverBusy[i.id]=1;setTimeout(()=>{coverBusy[i.id]=0;enrichIdea(i,false)},250*n)})}
// o = {url} (page) ou {url, embed:true} (lecteur vidéo)
function openWeb(o){if(!o||!/^https:|^http:/.test(o.url||''))return;
 if(MAC){mac('web',o);return}
 const h=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.meWeb;
 if(isNative&&h){h.postMessage(o);return}
 window.open(o.url,'_blank')}
/* lecteur intégré : le lecteur natif est posé pile sur l'emplacement de la vidéo et le suit (défilement compris) */
let VP=null,LASTACT=null;
document.addEventListener('click',e=>{LASTACT=e.target.closest?e.target.closest('[data-act]'):null},true);
function natCmd(cmd,o){o=o||{};if(MAC)return mac(cmd,o);const h=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.meWeb;if(isNative&&h){h.postMessage(Object.assign({cmd},o));return Promise.resolve(true)}return Promise.resolve(null)}
function vplayStop(){if(!VP)return;cancelAnimationFrame(VP.raf);const f=VP.float,bx=VP.box;VP=null;natCmd('vstop');if(bx&&bx.classList)bx.classList.remove('live');if(f)f.remove()}
function vplayStart(u,box,float){const v=videoInfo(u);if(!v){openExt(u);return}vplayStop();VP={box,float,url:u,raf:0,last:''};box.classList.add('live');
 if(v.file){box.innerHTML='<video src="'+esc(v.src)+'" controls autoplay playsinline style="width:100%;height:100%;background:#000;border-radius:inherit"></video>';return}
 if(!MAC&&!(isNative&&window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.meWeb)){box.innerHTML='<iframe src="'+esc(v.src)+'" style="border:0;width:100%;height:100%" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>';return}
 const tick=()=>{if(!VP||VP.box!==box)return;if(!box.isConnected){vplayStop();return}
  const r=box.getBoundingClientRect(),bar=box.closest&&box.closest('.mag')&&box.closest('.mag').querySelector('.mgbar'),top=Math.max(r.top,bar?bar.getBoundingClientRect().bottom:0),hh=Math.min(r.bottom,innerHeight)-top,show=r.width>0&&hh>48;
  const k=[r.left,top,r.width,hh].map(n=>Math.round(n*2)).join()+show;
  if(k!==VP.last){VP.last=k;natCmd('vplay',{url:v.src,x:r.left,y:top,w:r.width,h:Math.max(hh,0),show})}
  VP.raf=requestAnimationFrame(tick)};tick()}
function vplayFloat(u){const f=document.createElement('div');f.className='vfloat';f.innerHTML='<button class="circ vx" aria-label="Fermer">'+svg('close',19)+'</button><div class="vbox"></div>';document.body.appendChild(f);
 f.querySelector('.vx').onclick=()=>vplayStop();f.addEventListener('click',e=>{if(e.target===f)vplayStop()});vplayStart(u,f.querySelector('.vbox'),f)}
// quitter l'article pendant une vidéo → elle devient une mini-fenêtre flottante (PiP) qui reste jusqu'à ce qu'on la ferme
function vplayPipOnClose(){if(VP&&!VP.pip&&VP.box&&VP.box.closest&&VP.box.closest('.mag'))vplayToPip();else if(VP&&!VP.pip&&VP.float)vplayStop()}
function vplayToPip(){if(!VP||VP.pip)return;const u=VP.url;if(!u){vplayStop();return}cancelAnimationFrame(VP.raf);
 const prevBox=VP.box,prevFloat=VP.float;
 const f=document.createElement('div');f.className='vpip';f.innerHTML='<div class="vpbar"><span class="vpt">Vidéo</span><button class="vpx" aria-label="Fermer la vidéo">'+svg('close',15)+'</button></div><div class="vpbox"></div>';
 document.body.appendChild(f);const box=f.querySelector('.vpbox');
 f.querySelector('.vpx').addEventListener('click',e=>{e.stopPropagation();vplayStop()});
 VP.pip=true;VP.box=box;VP.float=f;VP.last='';
 const media=prevBox&&prevBox.querySelector&&prevBox.querySelector('iframe,video');
 if(media){box.appendChild(media);if(prevFloat&&prevFloat!==f)prevFloat.remove();return}
 const v=videoInfo(u);if(!v){vplayStop();return}
 const tick=()=>{if(!VP||VP.box!==box)return;if(!box.isConnected){vplayStop();return}
  const r=box.getBoundingClientRect(),k=[r.left,r.top,r.width,r.height].map(n=>Math.round(n*2)).join();
  if(k!==VP.last){VP.last=k;natCmd('vplay',{url:v.src,x:r.left,y:r.top,w:r.width,h:r.height,show:true})}
  VP.raf=requestAnimationFrame(tick)};tick();
 if(prevFloat&&prevFloat!==f)prevFloat.remove()}
function playVideo(u){const v=videoInfo(u);if(!v){openExt(u);return}hap('light');const a=LASTACT;
 if(a&&a.classList.contains('mgvid')){vplayStart(u,a);return}
 const hd=MG&&MG.el.querySelector('.mgh');if(hd&&a&&a.closest&&a.closest('.mag')){vplayStart(u,hd);return}
 vplayFloat(u)}
function vidBlock(u){const v=videoInfo(u);if(!v)return '';return '<button class="mgvid" data-act="vidplay:'+esc(u)+'" aria-label="Lire la vidéo">'+(v.thumb?'<img src="'+esc(v.thumb)+'" alt="" referrerpolicy="no-referrer">':'')+'<span>'+svg('playf',24)+'</span></button>'}
function looksFrench(t){const w=(t||'').toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean);if(w.length<8)return false;const fr=new Set(['le','la','les','des','une','est','que','qui','dans','pour','sur','avec','pas','au','aux','du','ce','cette','son','ses','plus','mais']);return w.filter(x=>fr.has(x)).length/w.length>.1}
/* ---------- traduction dans l'app (moteur Apple, sur l'appareil) ---------- */
function trNative(texts){const T=t=>Promise.race([t,new Promise(r=>setTimeout(()=>r({error:'Délai dépassé'}),180000))]);
 if(MAC)return T(mac('translate',{texts}));const h=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.meTr;
 if(isNative&&h)return T(h.postMessage({texts}));return Promise.resolve({error:'La traduction marche dans l\'app iPhone ou Mac'})}
function magLang(){const m=MG;if(!m)return;const x=m.x,fr=m.showFr&&m.fr,el=m.el,t=el.querySelector('.mgt'),d=el.querySelector('.mgd'),b=el.querySelector('.mgb'),btn=el.querySelector('.mgtr');
 if(t)t.textContent=fr?m.fr.title:x.title;if(d)d.textContent=fr?m.fr.ex:(x.ex||'');
 if(m.a&&b)b.innerHTML=blocksHTML(fr?m.fr.blocks:m.a.blocks);
 if(btn){btn.disabled=false;btn.innerHTML=svg('globe',15)+(fr?'Voir l\'original':'Traduire en français')}}
async function magTranslate(){const m=MG;if(!m||m.trBusy)return;
 if(m.fr){m.showFr=!m.showFr;magLang();hap('light');return}
 if(!m.ready){toast('L\'article se charge…');return}
 const btn=m.el.querySelector('.mgtr'),x=m.x,a=m.a,idx=[],txt=[];
 const add=(ref,t)=>{if(t&&t.trim()){idx.push(ref);txt.push(t)}};
 add('t',x.title);add('d',x.ex);if(a)a.blocks.forEach((z,i)=>{if(z[0]==='vid')return;add(z[0]==='img'?'c'+i:'b'+i,z[0]==='img'?z[2]:z[1])});
 m.trBusy=true;if(btn){btn.disabled=true;btn.innerHTML=svg('globe',15)+'Traduction en cours…'}
 let r;try{r=await trNative(txt)}catch(e){r={error:String(e&&e.message||e)}}
 m.trBusy=false;if(MG!==m)return;
 if(!r||!r.texts||r.texts.length!==txt.length){if(btn){btn.disabled=false;btn.innerHTML=svg('globe',15)+'Traduire en français'}toast((r&&r.error)||'Traduction impossible');return}
 const fr={title:x.title,ex:x.ex||'',blocks:a?a.blocks.map(z=>z.slice()):[]};
 idx.forEach((k,j)=>{const t=r.texts[j];if(k==='t')fr.title=t;else if(k==='d')fr.ex=t;else{const i=+k.slice(1);if(k[0]==='c')fr.blocks[i][2]=t;else fr.blocks[i][1]=t}});
 m.fr=fr;m.showFr=true;magLang();hap('success')}
function translateBtn(x){return x.link&&!videoInfo(x.link)&&!looksFrench(x.title+' '+(x.ex||''))?'<button class="btn light sm mgtr" data-act="magtr">'+svg('globe',15)+'Traduire en français</button>':''}

/* ---------- 3 sujets qui font le buzz (tendances Google, France) ---------- */
let TRENDS=null,trBusy=false;
function trLoad(){if(TRENDS)return TRENDS;try{TRENDS=JSON.parse(localStorage.getItem('me-trends')||'null')}catch(e){}if(!TRENDS||!Array.isArray(TRENDS.items))TRENDS={at:0,items:[]};return TRENDS}
/* ---------- les 3 sujets qui reviennent le plus dans TES flux ---------- */
const BUZZ_STOP=new Set(('le la les un une des du de au aux et ou ni mais donc or car que qui quoi dont ou a dans par pour sur sous avec sans vers chez entre contre selon depuis pendant avant apres est sont ete etre avoir fait font cette ces cet son sa ses leur leurs mon ton notre votre plus moins tres trop bien plutot comme aussi alors ainsi cela ceci celui celle ceux nos vos on nous vous ils elles elle lui se ne pas rien tout tous toute toutes quel quelle quels quelles ddvd apres selon face video videos news info infos jour jours ans quand encore deja non oui ici entre peut peuvent dit dire deux trois '+
 'janvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre lundi mardi mercredi jeudi vendredi samedi dimanche matin soir semaine mois annee annees heure heures minute minutes monde pays ville january february march april may june july august september october november december monday tuesday wednesday thursday friday saturday sunday week month year years day days first second third show solo live standard premier premiere grand grande selon tout week-end annonce annoncent lance lancent devoile devoilee revele revelee prepare arrive prochaine nouveau nouvelle nouvel nouveaux pourquoi comment entier entiere the and for are was were has have had this that with from your you our their his her its not but all one two new now how why what who when which will can video news about into over after before more most best top than then out off per via amid says said get got new').split(' ').filter(Boolean));
function buzzNorm(w){return w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,'')}
function buzzItems(){nsLoad();const ids=new Set(feeds().map(f=>f&&f.id));return NS.items.filter(x=>x&&ids.has(x.src))}
function computeBuzz(){const items=buzzItems();if(items.length<4)return [];
 const df={},rep={},disp={};
 for(const it of items){const toks=((it.title||'')+' . '+(it.ex||'')).split(/[^A-Za-zÀ-ſ0-9’']+/).filter(Boolean);
  const seen=new Set();
  const add=(k,show)=>{if(seen.has(k))return;seen.add(k);df[k]=(df[k]||0)+1;if(!disp[k])disp[k]=show;if(!rep[k]||it.date>rep[k].date)rep[k]=it};
  for(let i=0;i<toks.length;i++){const w=toks[i],nw=buzzNorm(w);const ok=nw.length>=4&&!BUZZ_STOP.has(nw)&&!/^\d+$/.test(nw);
   if(ok)add('u:'+nw,w);
   if(i+1<toks.length){const w2=toks[i+1],nw2=buzzNorm(w2);
    if(nw.length>=3&&nw2.length>=3&&!BUZZ_STOP.has(nw)&&!BUZZ_STOP.has(nw2)&&!/^\d+$/.test(nw)&&!/^\d+$/.test(nw2))add('b:'+nw+' '+nw2,w+' '+w2)}}}
 const isCap=w=>/^[A-ZÀ-Þ]/.test(w||'');
 const score=k=>df[k]*(k[0]==='b'?1.7:1)*(isCap(disp[k])?1.35:1);
 const cands=Object.keys(df).filter(k=>df[k]>=2).sort((a,b)=>score(b)-score(a));
 const out=[],usedW=new Set(),usedRep=new Set();
 for(const k of cands){const norm=k.slice(2),ws=norm.split(' ');
  if(ws.some(w=>usedW.has(w)))continue;const r=rep[k];if(r&&usedRep.has(r.id))continue;
  ws.forEach(w=>usedW.add(w));if(r)usedRep.add(r.id);
  out.push({id:r?r.id:'',topic:cap1(disp[k]),title:r?r.title:cap1(disp[k]),img:(r&&r.img)||'',src:'tr:'+df[k],count:df[k]});
  if(out.length===3)break}
 return out}
function refreshTrends(force){trLoad();const items=computeBuzz();const sig=items.map(x=>x.topic+x.id).join('|');
 if(!force&&sig===(TRENDS.sig||''))return;TRENDS={at:Date.now(),items,sig};try{localStorage.setItem('me-trends',JSON.stringify(TRENDS))}catch(e){}
 if(document.getElementById('sc-home'))renderHome()}
function trendsSlide(){const el=document.querySelector('#sc-home .htitle');if(!el)return;const L=(trLoad().items||[]).filter(x=>x.id);if(L.length<2)return;
 const at=el.nextElementSibling&&el.nextElementSibling.classList.contains('search')?el.nextElementSibling:el;
 at.insertAdjacentHTML('afterend',sec('Ca fait le buzz','News','go:news')+'<div class="trs">'+L.map(x=>'<button class="trc" data-act="newsopen:'+x.id+'">'+(x.img?'<img src="'+esc(x.img)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()">':'')+'<span class="trb"><span class="trk">'+esc(x.topic)+'</span><b>'+esc(x.title)+'</b><small>'+esc(plural(x.count,'article'))+'</small></span></button>').join('')+'</div>')}

/* ---------- sessions spontanées + minuteur en haut ---------- */
let sesT=null;
function sessions(){const p=S.profile;if(!Array.isArray(p.sessions))p.sessions=[];return p.sessions}
function curSession(){return S.profile&&Array.isArray(S.profile.sessions)?S.profile.sessions.find(s=>s.status==='run'):null}
function sesLeft(s){return Math.round((s.endAt-Date.now())/1000)}
function sesClock(n){const a=Math.abs(n),m=Math.floor(a/60),s=a%60;return(n<0?'+':'')+m+':'+String(s).padStart(2,'0')}
function openSessionNew(){const c=curSession();if(c){openSession();return}
 showSheet(xb()+shHead('clock','Session','Nouvelle session','Des tâches précises et un temps limite.')+
  '<input class="field" id="seT" placeholder="Nom (ex. Rush montage)" autocomplete="off">'+
  '<label class="fl" for="seL">Tâches, une par ligne</label><textarea class="field" id="seL" placeholder="Dérusher&#10;Monter le teaser&#10;Exporter"></textarea>'+
  '<label class="fl" for="seM">Temps limite (minutes)</label><input class="field" id="seM" type="number" inputmode="numeric" min="1" max="600" value="30">'+
  '<button class="btn pri full" data-act="sesstart">'+svg('playf',14)+'Démarrer</button>','sesnew')}
function startSession(){const tasks=(document.getElementById('seL').value||'').split('\n').map(x=>x.trim()).filter(Boolean).map(x=>[x,false]);const mins=Math.min(600,Math.max(1,parseInt(document.getElementById('seM').value,10)||30));
 if(!tasks.length){toast('Écris au moins une tâche');return}
 const now=Date.now(),s={id:uid(),title:fval('seT')||'Session',mins,tasks,start:now,endAt:now+mins*60000,status:'run'};
 sessions().unshift(s);S.profile.sessions=sessions().slice(0,30);save();openSession();renderFocus();sesWatch();hap('success');
 if(hasNotif&&S.notif)nCancel([6]).then(()=>nSchedule([{id:6,title:'Temps écoulé ⏰',body:s.title+' : les '+mins+' minutes sont passées.',schedule:{at:new Date(s.endAt)}}]))}
function openSession(){const s=curSession();if(!s){openSessionNew();return}const y=open&&curSheetKey==='session'?sheet.scrollTop:0,done=s.tasks.filter(t=>t[1]).length,left=sesLeft(s);
 showSheet(xb()+shHead('clock','Session · '+s.mins+' min',s.title)+'<div class="sesbig'+(left<=0?' over':'')+'" id="sesst">'+sesClock(left)+'</div>'+
  '<div class="h">Tâches<span class="n">'+done+'/'+s.tasks.length+'</span></div><div class="list">'+s.tasks.map((t,i)=>todoRow(t[0],t[1],'sescheck:'+i)).join('')+'</div>'+
  '<div class="iadd"><input class="field" id="seA" data-cadd="s:'+s.id+'" placeholder="Ajouter une tâche" autocomplete="off"><button class="btn pri" data-act="cadd:s:'+s.id+'" aria-label="Ajouter">'+svg('add',17)+'</button></div>'+
  '<button class="btn pri full" data-act="sesend">'+svg('check',15)+'Terminer et archiver</button><button class="btn light full tight" data-act="sesmore">+10 minutes</button>','session');sheet.scrollTop=y}
function endSession(){const s=curSession();if(!s)return;s.status='done';s.doneAt=Date.now();const spent=Math.min(s.mins,Math.round((s.doneAt-s.start)/60000));if(spent>=1){rollDay();addStat('f',spent);addStat('s',1)}
 if(hasNotif)nCancel([6]);save();closeSheet();render();sesWatch();hap('success');toast('Session archivée · '+s.tasks.filter(t=>t[1]).length+'/'+s.tasks.length+' faites')}
function sesPaint(){const s=curSession();let el=document.getElementById('spill');
 if(!s){if(el)el.remove();clearInterval(sesT);sesT=null;return}
 if(!el){el=document.createElement('button');el.id='spill';el.dataset.act='sesopen';(document.querySelector('.phone')||document.body).appendChild(el)}
 const left=sesLeft(s),txt=sesClock(left);el.className='spill'+(left<=0?' over':left<=60?' soon':'');
 el.innerHTML=svg('clock',15)+'<b>'+txt+'</b><span>'+esc(left<=0?'Temps écoulé':s.title)+'</span>';
 const b=document.getElementById('sesst');if(b){b.textContent=txt;b.classList.toggle('over',left<=0)}
 if(left===0){hap('warning');toast('Temps écoulé : termine ou ajoute du temps')}}
function sesWatch(){sesPaint();if(curSession()&&!sesT)sesT=setInterval(sesPaint,1000)}
function sessionsBlock(){const el=document.querySelector('#sc-focus .fhero');if(!el)return;const c=curSession(),old=sessions().filter(s=>s.status==='done').slice(0,6);
 el.insertAdjacentHTML('afterend','<button class="card tool sesnewc" data-act="sesopen"><span class="kic k-orange">'+svg('clock',19)+'</span><span class="tb"><b>'+(c?'Session en cours':'Nouvelle session')+'</b><span>'+(c?esc(c.title):'Tâches précises, temps limite, archivée à la fin')+'</span></span></button>'+
  (old.length?sec('Sessions archivées')+'<div class="list">'+old.map(s=>'<div class="row"><span class="ri">'+svg('check',17)+'</span><span class="rb"><span class="rt">'+esc(s.title)+'</span><span class="rs">'+esc(new Date(s.doneAt).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))+' · '+s.tasks.filter(t=>t[1]).length+'/'+s.tasks.length+' faites · '+s.mins+' min</span></span><button class="ix" data-act="sesdel:'+s.id+'" aria-label="Supprimer">'+svg('close',14)+'</button></div>').join('')+'</div>':''))}

/* ---------- matrice d'Eisenhower ---------- */
let planView='day';
const EIS=[[1,'Urgent','À faire tout de suite','red'],[2,'Important','Essentiel, à planifier','orange'],[3,'Anticiper','Préparer en avance','green'],[4,'Peaufiner','Fignoler à la fin','blue']];
const EIS_OPTS=['—','Urgent','Important','Anticiper','Peaufiner'];
function eisOf(label){const i=EIS_OPTS.indexOf(label);return i>0?i:0}
function planSwitch(){return chips([['day','Jour'],['kanban','Kanban'],['matrix','Matrice']],planView,'planview')}
/* ---------- types de tâche + chrono réel ---------- */
const TASK_TYPES=['Montage','Infographie','Organisation','Site web'];
let kanbanBy='client';
function fmtDur(sec){sec=Math.max(0,Math.round(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;if(h)return h+' h '+(m<10?'0':'')+m;if(m)return m+' min';return s+' s'}
function taskSpent(t){return (t.spent||0)+(t.runAt?(Date.now()-t.runAt)/1000:0)}
/* ---------- Kanban des tâches : par client ou par type ---------- */
function renderKanban(){const by=kanbanBy,open_=S.tasks.filter(t=>!t.done),groups=[];
 if(by==='client'){S.clients.forEach(c=>groups.push({name:c.name,drop:'kc:'+c.name,list:open_.filter(t=>t.client===c.name)}));
  groups.push({name:'Perso',drop:'kc:',list:open_.filter(t=>!t.client)});}
 else{TASK_TYPES.forEach(ty=>groups.push({name:ty,drop:'kt:'+ty,list:open_.filter(t=>t.type===ty)}));
  groups.push({name:'Sans type',drop:'kt:',list:open_.filter(t=>!t.type)});}
 const sub=t=>{const a=by==='client'?(t.type||''):(t.client||'Perso');const e=t.est?t.est+' min':'';const s=taskSpent(t)>=1?'⏱ '+fmtDur(taskSpent(t)):'';return [a,e,s].filter(Boolean).join(' · ')};
 const card=t=>'<div class="eit'+(t.runAt?' run':'')+'" draggable="true" data-drag="t:'+t.id+'"><button class="eib" data-act="sheet:task:'+t.id+'"><b>'+esc(t.title)+'</b><span>'+esc(sub(t))+'</span></button><button class="chk" data-act="toggletask:'+t.id+'" aria-label="Marquer comme fait">'+svg('check',13)+'</button></div>';
 const col=g=>'<section class="padcol" data-drop="'+g.drop+'"><header><b>'+esc(g.name)+'</b><span class="padn">'+g.list.length+'</span></header>'+(g.list.length?g.list.map(card).join(''):'<div class="kempty">Aucune tâche</div>')+'</section>';
 const h=pageHead('jour','Tes tâches en colonnes — glisse une carte pour la déplacer.')+planSwitch()+
  chips([['client','Par client'],['type','Par type']],by,'kanbanby')+
  '<div class="pad kpad">'+groups.map(col).join('')+'</div>';
 document.getElementById('sc-jour').innerHTML=wrap(h)}
function renderMatrix(){const open_=S.tasks.filter(t=>!t.done),un=open_.filter(t=>!t.q);
 let h=pageHead('jour','Urgent ou important ? Chaque tâche à sa place.')+planSwitch()+'<div class="eis">'+EIS.map(q=>{const L=open_.filter(t=>t.q===q[0]);return '<div class="eq k-'+q[3]+'" data-drop="q:'+q[0]+'"><div class="eqh"><span class="eqd"></span><div class="eqt"><b>'+q[1]+'</b><span>'+q[2]+'</span></div><i class="eqn">'+L.length+'</i></div>'+(L.length?L.map(eisCard).join(''):'<div class="eqe">Rien ici</div>')+'</div>'}).join('')+'</div>';
 if(un.length)h+=sec('À classer',null,null,un.length)+'<div class="tlist">'+un.map(eisCard).join('')+'</div>';
 h+=addLine('addtask','Nouvelle tâche');document.getElementById('sc-jour').innerHTML=wrap(h)}
function eisCard(t){return '<div class="eit" draggable="true" data-drag="t:'+t.id+'"><button class="eib" data-act="sheet:task:'+t.id+'"><b>'+esc(t.title)+'</b><span>'+esc((t.client||'Perso')+' · '+shortDay(tDate(t)))+'</span></button><button class="chk" data-act="toggletask:'+t.id+'" aria-label="Marquer comme fait">'+svg('check',13)+'</button></div>'}
function eisPicker(t){return '<div class="h">Priorité (Eisenhower)</div><div class="eisp">'+EIS.map(q=>'<button class="'+(t.q===q[0]?'on':'')+'" data-act="eis:'+t.id+':'+q[0]+'"><b>'+q[1]+'</b><span>'+q[2]+'</span></button>').join('')+'</div>'}

/* ---------- fiche client : description, projets, tâches, archive 7 jours ---------- */
function archiveClients(){const tk=todayKey(),lim=dnum(addDays(tk,-7));(S.clients||[]).forEach(c=>{const done=(c.checks||[]).filter(x=>x[1]);
 if(done.length){c.archive=(c.archive||[]).concat(done.map(x=>[x[0],tk]));c.checks=c.checks.filter(x=>!x[1])}
 if(c.archive)c.archive=c.archive.filter(a=>dnum(a[1])>lim)})}
function cList(c,items,kind,ta,xa,ph){return (items.length?'<div class="todos">'+items.map((k,i)=>itemRow(k[0],k[1],ta+':'+c.id+':'+i,xa+':'+c.id+':'+i,justToggled==='c'+c.id+':'+i&&kind==='t')).join('')+'</div>':'')+
 '<div class="iadd"><input class="field" id="ca-'+kind+'" data-cadd="'+kind+':'+c.id+'" placeholder="'+ph+'" autocomplete="off"><button class="btn pri" data-act="cadd:'+kind+':'+c.id+'" aria-label="Ajouter">'+svg('add',17)+'</button></div>'}
function clientSheet(c){const dn=c.checks.filter(x=>x[1]).length,tt=c.checks.length,pr=c.projects||[],ar=(c.archive||[]).slice().reverse();
 return '<div class="shh">'+cIcon(c,'xl')+'<h2 class="sh-t">'+esc(c.name)+'</h2><div class="tags">'+tag(c.kind||'Client',ncol(c.color))+(c.priority?'<span class="prio">Priorité</span>':'')+'</div></div>'+
  '<div class="props">'+prop('chart','Aujourd\'hui',pbar(tt?dn/tt*100:0)+'<span class="mut">'+dn+'/'+tt+'</span>')+prop('flag','Priorité','<span class="swi'+(c.priority?' on':'')+'"></span>','togglepri:'+c.id)+'</div>'+
  '<div class="h">Description</div><textarea class="field cdesc" data-cdesc="'+c.id+'" placeholder="Qui est ce client, ses attentes, son ton…">'+esc(c.desc||'')+'</textarea>'+
  '<div class="h">Projets à faire<span class="n">'+pr.filter(x=>!x[1]).length+'</span></div>'+cList(c,pr,'p','cp','cpx','Nouveau projet')+
  '<div class="h">Tâches<span class="n">'+dn+'/'+tt+'</span></div>'+cList(c,c.checks,'t','togglecheck','cx','Nouvelle tâche')+
  ((c.rules||[]).length?'<div class="h">Règles</div><ul class="ul">'+c.rules.map(r=>'<li>'+frnb(esc(r))+'</li>').join('')+'</ul>':'')+
  (ar.length?'<div class="h">Archive · 7 jours<span class="n">'+ar.length+'</span></div><div class="carch">'+ar.map(a=>'<div><span>'+esc(a[0])+'</span><small>'+esc(shortDay(a[1]))+'</small></div>').join('')+'</div>':'')+
  '<button class="btn pri full" data-act="startfocus">'+svg('playf',15)+'Focus sur ce client</button>'+
  '<button class="btn light full tight" data-act="clientdel:'+c.id+'" style="color:var(--red)">'+svg('trash',16)+(delArmId===c.id&&Date.now()-delArm<4000?'Confirmer la suppression':'Supprimer ce client')+'</button>'}
function cAdd(kind,id){const inp=document.getElementById(kind==='s'?'seA':'ca-'+kind),v=inp?inp.value.trim():'';if(!v){if(inp)inp.focus();return}
 if(kind==='step'){const t=S.tasks.find(x=>x.id===id);if(t){(t.steps=t.steps||[]).push([v,false]);save();refreshSheet();render()}hap('light');const n=document.getElementById('ca-step');if(n){n.value='';n.focus()}return}
 if(kind==='s'){const s=curSession();if(!s)return;s.tasks.push([v,false]);save();openSession()}
 else{const c=S.clients.find(x=>x.id===id);if(!c)return;if(kind==='p')(c.projects=c.projects||[]).push([v,false]);else c.checks.push([v,false]);save();render();refreshSheet()}
 hap('light');const n=document.getElementById(kind==='s'?'seA':'ca-'+kind);if(n)n.focus()}
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||!t||!t.dataset||!t.dataset.cadd)return;e.preventDefault();e.stopPropagation();const p=t.dataset.cadd.split(':');cAdd(p[0],p[1])},true);
let cdT=null;
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.cdesc)return;const c=S.clients.find(x=>x.id===t.dataset.cdesc);if(!c)return;c.desc=t.value;clearTimeout(cdT);cdT=setTimeout(save,600)});
document.addEventListener('focusout',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.cdesc){clearTimeout(cdT);save()}});

/* ---------- tournage : choisir le matos embarqué, puis le ranger ---------- */
let gearMode=null,gearFor=null;
function gearBox(s){if(gearFor!==s.id){gearFor=s.id;gearMode=null}
 const L=s.gear||[],taken=L.filter(g=>g[1]),back=taken.filter(g=>g[2]),mode=gearMode||(s.status==='shot'||dnum(s.date)<dnum(todayKey())?'back':'pick');
 const n=mode==='back'?back.length:taken.length,d=mode==='back'?taken.length:L.length;
 const sub=mode==='back'?(taken.length?(back.length===taken.length?'Tout est rangé':back.length+' sur '+taken.length+' rangés'):'Aucun matos embarqué'):(taken.length?plural(taken.length,'élément')+' à embarquer':'Coche ce que tu emportes');
 let list='';
 if(mode==='back')list=taken.length?'<div class="todos">'+L.map((g,i)=>g[1]?'<div class="irow'+(g[2]?' on':'')+'"><button class="ibt" data-act="sgr:'+s.id+':'+i+'"><span class="chk'+(g[2]?' on':'')+'">'+svg('check',13)+'</span><span class="tt">'+esc(g[0])+'</span></button></div>':'').join('')+'</div>':'';
 else list=L.length?'<div class="todos">'+L.map((g,i)=>itemRow(g[0],g[1],'sg:'+s.id+':'+i,'sgx:'+s.id+':'+i,popKey==='g'+i)).join('')+'</div>':'';
 return '<div class="sbox" id="s-matos"><div class="ssh"><div><b>Matos</b><span>'+sub+'</span></div>'+ring(d?n/d:0,46,2,'<b>'+n+'<small>/'+d+'</small></b>','hot')+'</div>'+
  chips([['pick','Embarquer'],['back','Ranger']],mode,'gmode')+list+(mode==='pick'?addInline('g',s.id,'Ajouter du matos (ex. drone)')+'<div class="slinks">'+(taken.length?'<button class="sl" data-act="shootreset:'+s.id+'">'+svg('undo',14)+'Tout décocher</button>':'')+'<button class="sl" data-act="kitload:'+s.id+'">'+svg('box',14)+'Ajouter mon kit de base</button></div>':'')+'</div>'}

/* ---------- idées : tableau en colonnes ---------- */
function boards(){const p=S.profile;if(!Array.isArray(p.boards))p.boards=[];return p.boards}
function colOf(i){return boards().some(b=>b.id===i.col)?i.col:''}
function padCard(i){const k=IDEA_KIND[i.kind]||IDEA_KIND.note;let host='';try{host=i.url?new URL(i.url).hostname.replace(/^www\./,''):''}catch(e){}
 const v=videoInfo(i.url),img=i.img||(v&&v.thumb)||'';
 return '<button class="padc" draggable="true" data-drag="i:'+i.id+'" data-act="iopen:'+i.id+'">'+(img?'<img src="'+esc(img)+'" alt="" referrerpolicy="no-referrer" draggable="false">':'')+'<span class="padtag k-'+k[2]+'">'+esc(i.kind==='read'&&i.done?'Lu':k[1])+'</span><span class="padt">'+esc(htDec(i.title))+'</span>'+(i.text?'<span class="padx">'+esc(htDec(i.text))+'</span>':'')+
  (host?'<span class="padl">'+svg('link',13)+'<span>'+esc(host)+'</span></span>':i.kind==='read'?'<span class="padl">'+svg(k[0],13)+'<span>'+esc(i.sub||k[1])+'</span></span>':'')+'</button>'}
function renderIdees(){const el=document.getElementById('sc-idees'),old=el.querySelector('.pad'),x=old?old.scrollLeft:0,B=boards();
 const loose=S.ideas.filter(i=>!colOf(i));
 const total=S.ideas.length,media=S.ideas.filter(i=>i.img||videoInfo(i.url)).length,classed=S.ideas.filter(i=>colOf(i)).length,pct=total?Math.round(classed/total*100):0;
 const istat=(ic,label,val,sub,c)=>'<div class="ist ist-'+c+'"><div class="ist-h">'+svg(ic,17)+'<span>'+label+'</span></div><div class="ist-v">'+val+'</div><div class="ist-s">'+sub+'</div></div>';
 const tiles='<div class="istats">'+istat('idees','Cartes',total,plural(B.length,'colonne'),'purple')+istat('gallery','Médias',media,media?'image / vidéo':'aucun pour l\'instant','coral')+istat('check','Classées',pct+' %',classed+' / '+total,'blue')+'</div>';
 const col=(id,name,list)=>'<section class="padcol" data-drop="c:'+id+'"><header><b>'+esc(name)+'</b><span class="padn">'+list.length+'</span>'+(id?'<button class="padm" data-act="bmenu:'+id+'" aria-label="Options de la colonne">'+svg('dots',16)+'</button>':'')+'</header><button class="padadd" data-act="inew:'+id+'" aria-label="Ajouter une carte">'+svg('add',18)+'</button>'+list.map(padCard).join('')+'</section>';
 let h=studioSeg('idees')+pageHead('idees',plural(total,'carte')+' · '+plural(B.length,'colonne'),MAC?'<button class="btn pri" data-act="idea-add">'+svg('add',15)+'Nouvelle carte</button>':'')+tiles+
  '<div class="pad">'+(loose.length||!B.length?col('','À classer',loose):'')+B.map(b=>col(b.id,b.name,S.ideas.filter(i=>i.col===b.id))).join('')+
  '<button class="padnew" data-act="bnew">'+svg('add',17)+'Ajouter une colonne</button></div>';
 el.innerHTML=wrap(h);const p=el.querySelector('.pad');if(p)p.scrollLeft=x;coversBackfill()}
let curIdea=null;
function openIdeaView(id){const i=S.ideas.find(x=>x.id===id);if(!i)return;curIdea=id;renderIdeaView();go('ideaview','push');fetchIdeaCover(i)}
function renderIdeaView(){const el=document.getElementById('sc-ideaview');if(!el)return;const i=S.ideas.find(x=>x.id===curIdea);
 const top='<div class="idv-top"><button class="circ" data-act="back:idees" aria-label="Retour">'+svg('back',20)+'</button>'+(i?'<button class="circ" data-act="iedit:'+i.id+'" aria-label="Modifier">'+svg('edit',18)+'</button>':'')+'</div>';
 if(!i){el.innerHTML=wrap(top+'<div class="idv-empty">Carte introuvable.</div>');return}
 const k=IDEA_KIND[i.kind]||IDEA_KIND.note,colName=(boards().find(b=>b.id===i.col)||{}).name;
 const v=videoInfo(i.url),img=i.img||(v&&v.thumb)||'';let host='';try{host=i.url?new URL(i.url).hostname.replace(/^www\./,''):''}catch(e){}
 let h=top+'<div class="idview">';
 if(img)h+='<div class="idv-hero"'+(v?' data-act="vidplay:'+esc(i.url)+'"':'')+'><img src="'+esc(img)+'" alt="" referrerpolicy="no-referrer">'+(v?'<span class="idv-play">'+svg('playf',24)+'</span>':'')+'</div>';
 h+='<div class="idv-tags"><span class="padtag k-'+k[2]+'">'+esc(i.kind==='read'&&i.done?'Lu':k[1])+'</span>'+(colName?'<span class="padtag k-blue">'+esc(colName)+'</span>':'<span class="padtag k-yellow">À classer</span>')+'</div>';
 h+='<h1 class="idv-title">'+esc(htDec(i.title))+'</h1>';
 if(i.text)h+='<div class="idv-text">'+esc(htDec(i.text)).replace(/\n/g,'<br>')+'</div>';
 if(i.url)h+='<a class="idv-link" href="'+esc(i.url)+'" target="_blank" rel="noopener noreferrer">'+svg('link',15)+'<span>'+esc(host||i.url)+'</span>'+svg('ext',14)+'</a>';
 h+='<div class="idv-acts">';
 if(i.kind==='read'&&i.body&&i.body.length)h+='<button class="btn pri full" data-act="readidea:'+i.id+'">'+svg('book',16)+'Lire l\'article</button>';
 else if(v)h+='<button class="btn pri full" data-act="vidplay:'+esc(i.url)+'">'+svg('playf',15)+'Regarder la vidéo</button>';
 else if(i.url)h+='<button class="btn pri full" data-act="openurl:'+i.id+'">'+svg('ext',15)+'Ouvrir le lien</button>';
 h+='<button class="btn light" data-act="iedit:'+i.id+'">'+svg('edit',15)+'Modifier la carte</button>';
 h+='</div></div>';
 el.innerHTML=wrap(h)}
function boardNew(id){const b=id&&boards().find(x=>x.id===id);promptSheet({icon:'idees',eye:'Colonne',title:b?'Renommer la colonne':'Nouvelle colonne',fields:[{id:'bN',ph:'Ex. Plans, Reels, Matos à acheter',val:b?b.name:''}],ok:b?'Enregistrer':'Créer',onok:()=>{const n=fval('bN');if(!n){toast('Donne un nom');return}if(b)b.name=n;else boards().push({id:uid(),name:n});S.profile.boards=boards().slice();save();closeSheet();render();hap('light')}})}
function boardMenu(id){const b=boards().find(x=>x.id===id);if(!b)return;const armed=delArmId==='b'+id&&Date.now()-delArm<4000;
 showSheet(xb()+shHead('idees','Colonne',b.name)+'<div class="list">'+sRow('edit','Renommer','','bren:'+id)+sRow('back','Déplacer à gauche','','bmove:'+id+':-1')+sRow('caret','Déplacer à droite','','bmove:'+id+':1')+'</div><button class="btn light red full" data-act="bdel:'+id+'">'+svg('trash',16)+(armed?'Toucher encore pour supprimer':'Supprimer la colonne (les cartes restent)')+'</button>','boardmenu')}
let ideaImg='';
function ideaSheet(id,col){const i=id?S.ideas.find(x=>x.id===id):null;if(id&&!i)return;ideaImg=i?i.img||'':'';const cur=i?colOf(i):(col||''),armed=i&&delArmId===i.id&&Date.now()-delArm<4000;
 showSheet(xb()+shHead('idees',i?'Carte':'Nouvelle carte',i?i.title:'Ajouter une carte')+
  '<input class="field" id="iT" placeholder="Sujet" value="'+esc(i?i.title:'')+'" autocomplete="off">'+
  '<textarea class="field" id="iX" placeholder="Écris quelque chose de génial…">'+esc(i?i.text||'':'')+'</textarea>'+
  '<input class="field" id="iU" type="url" inputmode="url" placeholder="Lien (optionnel)" value="'+esc(i?i.url||'':'')+'" autocomplete="off">'+
  '<div id="iPrev">'+(ideaImg?'<img class="padprev" src="'+esc(ideaImg)+'" alt="">':'')+'</div><label class="btn light full tight">'+svg('gallery',16)+'Ajouter une image<input type="file" accept="image/*" id="iF" hidden></label>'+
  '<label class="fl" for="iC">Colonne</label><select class="field" id="iC"><option value="">À classer</option>'+boards().map(b=>'<option value="'+b.id+'"'+(b.id===cur?' selected':'')+'>'+esc(b.name)+'</option>').join('')+'</select>'+
  '<button class="btn pri full" data-act="isave:'+(i?i.id:'')+'">'+(i?'Enregistrer':'Publier')+'</button>'+
  (i?'<div class="btns grow">'+(i.kind==='read'?'<button class="btn light" data-act="readidea:'+i.id+'">'+svg('book',15)+'Lire</button>':'')+(i.url?(videoInfo(i.url)?'<button class="btn light" data-act="vidplay:'+esc(i.url)+'">'+svg('playf',14)+'Regarder</button>':'<button class="btn light" data-act="openurl:'+i.id+'">'+svg('ext',15)+'Ouvrir</button>'):'')+'<button class="btn light red" data-act="idel:'+i.id+'">'+svg('trash',16)+(armed?'Confirmer':'Supprimer')+'</button></div>':''),'idea')}
function ideaSave(id){const t=fval('iT'),x=fval('iX'),u=fval('iU'),col=document.getElementById('iC').value;
 if(!t&&!x&&!u&&!ideaImg){toast('La carte est vide');return}
 let i=id&&S.ideas.find(y=>y.id===id);if(!i){i={id:uid(),kind:'note',sub:'',url:''};S.ideas.unshift(i)}
 i.title=t||(x?x.slice(0,40):u?u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0]:'Image');i.text=x;i.url=/^https?:\/\//i.test(u)?u:(u?'https://'+u:'');i.img=ideaImg;i.col=col;
 save();closeSheet();render();hap('success');if(i.url){coverTried[i.id]=0;enrichIdea(i,false)}}
document.addEventListener('change',e=>{if(!e.target||e.target.id!=='iF')return;const f=e.target.files&&e.target.files[0];if(!f)return;const url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{const k=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ideaImg=c.toDataURL('image/jpeg',.72);URL.revokeObjectURL(url);const p=document.getElementById('iPrev');if(p)p.innerHTML='<img class="padprev" src="'+ideaImg+'" alt="">'};
 im.onerror=()=>toast('Image illisible');im.src=url});

/* ---------- glisser-déposer (cartes d'idées et matrice) ---------- */
let dragRef='';
document.addEventListener('dragstart',e=>{const t=e.target.closest&&e.target.closest('[data-drag]');if(!t)return;dragRef=t.dataset.drag;e.dataTransfer.setData('text/plain',dragRef);e.dataTransfer.effectAllowed='move'});
document.addEventListener('dragover',e=>{if(dragRef&&e.target.closest&&e.target.closest('[data-drop]'))e.preventDefault()});
document.addEventListener('dragend',()=>{dragRef=''});
document.addEventListener('drop',e=>{const z=e.target.closest&&e.target.closest('[data-drop]');if(!z||!dragRef)return;e.preventDefault();
 const[k,id]=dragRef.split(':'),[zk,zid]=z.dataset.drop.split(':');dragRef='';
 if(k==='i'&&zk==='c'){const i=S.ideas.find(x=>x.id===id);if(i){i.col=zid;save();renderIdees()}}
 else if(k==='t'&&zk==='q'){const t=S.tasks.find(x=>x.id===id);if(t){t.q=+zid;save();renderJour()}}
 else if(k==='t'&&zk==='kc'){const t=S.tasks.find(x=>x.id===id);if(t){t.client=zid||null;save();renderKanban();hap('light')}}
 else if(k==='t'&&zk==='kt'){const t=S.tasks.find(x=>x.id===id);if(t){if(zid)t.type=zid;else delete t.type;save();renderKanban();hap('light')}}});

/* ---------- actions ---------- */
function extraAct(cmd,arg){const p=arg.split(':'),id=p[0],i=+p[1];
 const arm=(key,again)=>{if(delArmId!==key||Date.now()-delArm>4000){delArm=Date.now();delArmId=key;again();hap('warning');return false}delArmId=null;return true};
 const client=()=>S.clients.find(x=>x.id===id);
 switch(cmd){
  case 'vidplay':playVideo(arg);return true;
  case 'magplay':if(MG)playVideo(MG.x.link);return true;
  case 'magtr':magTranslate();return true;
  case 'sesopen':if(open)closeSheet();openSession();return true;
  case 'sesstart':startSession();return true;
  case 'sescheck':{const s=curSession();if(s&&s.tasks[+arg]){s.tasks[+arg][1]=!s.tasks[+arg][1];save();if(s.tasks.every(t=>t[1]))endSession();else{openSession();hap('light')}}return true}
  case 'sesend':endSession();return true;
  case 'sesmore':{const s=curSession();if(s){s.endAt=Math.max(Date.now(),s.endAt)+600000;s.mins+=10;save();openSession();sesWatch()}return true}
  case 'sesdel':S.profile.sessions=sessions().filter(s=>s.id!==id);save();render();return true;
  case 'planview':planView=arg;renderJour();hap('light');return true;
  case 'kanbanby':kanbanBy=arg;renderKanban();hap('light');return true;
  case 'eis':{const t=S.tasks.find(x=>x.id===id);if(t){t.q=t.q===i?0:i;save();render();refreshSheet();hap('light')}return true}
  case 'cadd':cAdd(p[0],p[1]);return true;
  case 'cx':{const c=client();if(c&&c.checks[i]){c.checks.splice(i,1);save();render();refreshSheet()}return true}
  case 'cp':{const c=client();if(c&&c.projects&&c.projects[i]){c.projects[i][1]=!c.projects[i][1];save();render();refreshSheet();hap('light')}return true}
  case 'cpx':{const c=client();if(c&&c.projects){c.projects.splice(i,1);save();render();refreshSheet()}return true}
  case 'gmode':gearMode=arg;renderShoot();hap('light');return true;
  case 'sgr':{const s=shootOf(id);if(s&&s.gear&&s.gear[i]){s.gear[i][2]=!s.gear[i][2];save();renderShoot();hap('light');if(s.gear.filter(g=>g[1]).every(g=>g[2]))toast('Tout est rangé ✓')}return true}
  case 'bnew':boardNew();return true;
  case 'bren':boardNew(id);return true;
  case 'bmenu':boardMenu(id);return true;
  case 'bmove':{const B=boards().slice(),a=B.findIndex(b=>b.id===id),z=a+i;if(a>=0&&z>=0&&z<B.length){B.splice(z,0,B.splice(a,1)[0]);S.profile.boards=B;save();render()}closeSheet();return true}
  case 'bdel':if(arm('b'+id,()=>boardMenu(id))){S.profile.boards=boards().filter(b=>b.id!==id);S.ideas.forEach(x=>{if(x.col===id)x.col=''});save();closeSheet();render()}return true;
  case 'inew':ideaSheet(null,arg);return true;
  case 'iopen':openIdeaView(id);return true;
  case 'iedit':if(open)closeSheet();ideaSheet(id);return true;
  case 'isave':ideaSave(id);return true;
  case 'idel':if(arm(id,()=>ideaSheet(id))){S.ideas=S.ideas.filter(x=>x.id!==id);save();closeSheet();if(curScreen==='ideaview')goBack('idees');render();toast('Carte supprimée')}return true;
 }
 return false}
