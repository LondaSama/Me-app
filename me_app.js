/* ===== Me — app logic (IC icon dict is prepended at build time) ===== */
Object.assign(IC,{
 lock:{b:'<path fill="currentColor" d="M6 10V8a6 6 0 0 1 12 0v2h.5A2.5 2.5 0 0 1 21 12.5v6A2.5 2.5 0 0 1 18.5 21h-13A2.5 2.5 0 0 1 3 18.5v-6A2.5 2.5 0 0 1 5.5 10H6Zm2 0h8V8a4 4 0 0 0-8 0v2Z"/>',w:24,h:24},
 pause:{b:'<path fill="currentColor" d="M8 4.5A1.5 1.5 0 0 1 9.5 6v12a1.5 1.5 0 0 1-3 0V6A1.5 1.5 0 0 1 8 4.5Zm8 0A1.5 1.5 0 0 1 17.5 6v12a1.5 1.5 0 0 1-3 0V6A1.5 1.5 0 0 1 16 4.5Z"/>',w:24,h:24},
 close:{b:'<path fill="currentColor" d="M6.4 5A1 1 0 0 0 5 6.4L10.6 12 5 17.6A1 1 0 0 0 6.4 19L12 13.4 17.6 19A1 1 0 0 0 19 17.6L13.4 12 19 6.4A1 1 0 0 0 17.6 5L12 10.6 6.4 5Z"/>',w:24,h:24},
 share:{b:'<path fill="currentColor" d="M12 2.5a1 1 0 0 1 .7.3l3.5 3.5a1 1 0 1 1-1.4 1.4L13 5.9V15a1 1 0 1 1-2 0V5.9L9.2 7.7a1 1 0 1 1-1.4-1.4l3.5-3.5a1 1 0 0 1 .7-.3Z"/><path fill="currentColor" d="M5 10a2 2 0 0 1 2-2h2a1 1 0 1 1 0 2H7v9h10v-9h-2a1 1 0 1 1 0-2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9Z"/>',w:24,h:24},
 trash:{b:'<path fill="currentColor" fill-rule="evenodd" d="M10 2a1 1 0 0 0-1 1v1H5a1 1 0 0 0 0 2h14a1 1 0 1 0 0-2h-4V3a1 1 0 0 0-1-1h-4ZM6 8a1 1 0 0 1 1 1v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9a1 1 0 1 1 2 0v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a1 1 0 0 1 1-1Z" clip-rule="evenodd"/>',w:24,h:24},
 edit:{b:'<path fill="currentColor" d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8.9 17.1l-4 1.1 1.1-4L16.5 3.5Z"/>',w:24,h:24},
 link:{b:'<path fill="currentColor" d="M10.5 7.5a1 1 0 0 1 0 2 2.5 2.5 0 0 0 0 5h2a1 1 0 1 1 0 2h-2a4.5 4.5 0 0 1 0-9Zm3 0h2a4.5 4.5 0 0 1 0 9 1 1 0 1 1 0-2 2.5 2.5 0 0 0 0-5h-2a1 1 0 1 1 0-2Z"/><path fill="currentColor" d="M8.5 11h7a1 1 0 1 1 0 2h-7a1 1 0 1 1 0-2Z"/>',w:24,h:24},
 sync:{b:'<path fill="currentColor" d="M12 4a8 8 0 0 1 7.2 4.5H17a1 1 0 1 0 0 2h4.5a1 1 0 0 0 1-1V5a1 1 0 1 0-2 0v1.8A10 10 0 0 0 2.1 10.9a1 1 0 0 0 2 .3A8 8 0 0 1 12 4Zm9 8.1a1 1 0 0 0-1.1.9A8 8 0 0 1 4.8 15.5H7a1 1 0 1 0 0-2H2.5a1 1 0 0 0-1 1V19a1 1 0 1 0 2 0v-1.8a10 10 0 0 0 18.4-4 1 1 0 0 0-.9-1.1Z"/>',w:24,h:24},
 laptop:{b:'<path fill="currentColor" d="M5 5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5V15H5V5.5Zm-3 11h20v1A2.5 2.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-1Z"/>',w:24,h:24}
});
function svg(n,s,c){const g=IC[n]||IC.caret;return '<svg viewBox="0 0 '+g.w+' '+g.h+'" width="'+s+'" height="'+s+'" style="display:block'+(c?';color:'+c:'')+'" aria-hidden="true">'+g.b+'</svg>'}

/* ---------- pont natif (Capacitor, app iPhone) ---------- */
const CAP=window.Capacitor||null;
const isNative=!!(CAP&&((typeof CAP.isNativePlatform==='function'&&CAP.isNativePlatform())||(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.bridge)));
const P=(CAP&&CAP.Plugins)||{};
function nat(plugin,method,opts){try{const p=P[plugin];if(!isNative||!p||typeof p[method]!=='function')return Promise.resolve(null);return Promise.resolve(p[method](opts||{})).catch(()=>null);}catch(e){return Promise.resolve(null)}}
function hap(k){if(!isNative)return;if(k==='success'||k==='warning'||k==='error')nat('Haptics','notification',{type:k.toUpperCase()});else nat('Haptics','impact',{style:(k||'light').toUpperCase()});}
/* ---------- pont natif (app Mac : WebKit + Swift, voir mac/) ---------- */
const MAC=!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.meMac);
function mac(cmd,args){if(!MAC)return Promise.resolve(null);try{return Promise.resolve(window.webkit.messageHandlers.meMac.postMessage(Object.assign({cmd},args||{}))).catch(()=>null)}catch(e){return Promise.resolve(null)}}
const hasNotif=isNative||MAC; // vraies notifications du système (programmées, app fermée comprise)

/* ---------- state ---------- */
const THEMES={encre:{bg:'#0A0A0B',card:'#151518',card2:'#1C1C20',hair:'rgba(255,255,255,.07)',ink:'#F5F4F2',mut:'#86868C',mut2:'#605F66',track:'rgba(255,255,255,.1)',bar:'#3A3A40'},ardoise:{bg:'#0E1016',card:'#171A22',card2:'#1E222C',hair:'rgba(255,255,255,.07)',ink:'#EEF1F6',mut:'#828A99',mut2:'#5A6170',track:'rgba(255,255,255,.1)',bar:'#363B47'},chaude:{bg:'#120E0B',card:'#1C1713',card2:'#241D17',hair:'rgba(255,255,255,.07)',ink:'#F4EFEA',mut:'#94887C',mut2:'#6A6054',track:'rgba(255,255,255,.1)',bar:'#3E372F'},foret:{bg:'#0A100D',card:'#141B17',card2:'#1B241E',hair:'rgba(255,255,255,.07)',ink:'#EDF3EF',mut:'#7E9089',mut2:'#586860',track:'rgba(255,255,255,.1)',bar:'#2F3A34'},clair:{bg:'#FFFFFF',card:'#FFFFFF',card2:'#F1F4F8',hair:'rgba(16,22,38,.10)',ink:'#0E1116',mut:'#6A7280',mut2:'#AAB0BA',track:'rgba(16,22,38,.10)',bar:'#CBD2DB'}};
const THEME_LABEL={encre:'Encre',ardoise:'Ardoise',chaude:'Chaude',foret:'Forêt',clair:'Clair'};
function uid(){return Math.random().toString(36).slice(2,9)}
function seed(){return{
 v:1,
 profile:{name:'Theo',city:'Dakar',role:'freelance motion',focusMin:25,morning:'08:00',goal:'Être régulier, finir ce que je commence.'},
 theme:'encre', notif:false, streak:4, lastDay:todayKey(),
 clients:[
  {id:uid(),name:'Hoballahome',kind:'Mobilier · luxe',color:'#C9A24B',priority:true,tag:'MOBILIER · LUXE',rules:['Ton haut de gamme, rien de « bas de gamme »','Nom écrit collé, en un seul mot','Captions du jour + 3 stories/jour'],checks:[['Caption produit du jour',true],['Story 1 — ambiance',true],['Story 2 — détail',false],['Story 3 — prix',false]]},
  {id:uid(),name:'Halima Beauty',kind:'Salon · coiffure',color:'#D86A8E',priority:false,tag:'SALON · COIFFURE',rules:['Story du jour','Calendrier de la semaine'],checks:[['Story coiffure',false],['Caler le calendrier semaine',false]]},
  {id:uid(),name:'SOCAS',kind:'Conserves',color:'#4E8DCB',priority:false,tag:'CONSERVES',rules:['Contenu vidéo promo'],checks:[['Dérusher',false],['Montage image',false],['Export',false]]},
  {id:uid(),name:'Perfect Lady',kind:'Salon beauté',color:'#9B6DD8',priority:false,tag:'BEAUTÉ',rules:['Contenu TikTok','Booster la vidéo de présentation'],checks:[['Monter 1 TikTok',false],['Programmer le boost',false]]},
  {id:uid(),name:'Fabrimetal',kind:'Recyclage ferraille',color:'#5BB97E',priority:false,tag:'RECYCLAGE FERRAILLE',rules:['Vidéo interviews livreurs','Angle impact écologique'],checks:[['Dérusher interviews',false],['Structure',false],['Montage + sous-titres',false]]},
  {id:uid(),name:'Le Toit des Anges',kind:'École · Mamelles',color:'#E0975C',priority:false,tag:'ÉCOLE · MAMELLES',rules:['Caler les tournages avec Mme Coulibaly'],checks:[['Fixer la date avec Mme Coulibaly',false],['Préparer le plan de tournage',false]]}
 ],
 tasks:[
  {id:uid(),client:'Hoballahome',title:'Captions + 3 stories',block:'08:30',done:true},
  {id:uid(),client:'Hoballahome',title:'Story détail produit',block:'10:00',done:true},
  {id:uid(),client:'Halima Beauty',title:'Calendrier de la semaine',block:'11:00',done:true},
  {id:uid(),client:'SOCAS',title:'Montage vidéo promo',block:'15:00',done:false},
  {id:uid(),client:null,title:'Lecture 20 min',block:'13:00',done:false}
 ],
 focus:{todayMin:0,sessions:0,log:{}},stats:{},
 reading:{todayMin:0,goalMin:20},
 read:{size:19,font:'serif',theme:'auto'},readPos:{},
 ideas:[
  {id:uid(),kind:'reel',title:'Transition produit au poignet',sub:'Perfect Lady · à reproduire',url:''},
  {id:uid(),kind:'note',title:'Hook interviews ferraille',sub:'Fabrimetal',url:''},
  {id:uid(),kind:'plan',title:'Plan tournage rentrée',sub:'Le Toit des Anges',url:''},
  {id:uid(),kind:'reel',title:'3 formats de story luxe',sub:'Hoballahome',url:''},
  {id:uid(),kind:'read',title:'Tendance montage 2026',sub:'6 min',url:''}
 ],
 books:[
  {id:uid(),title:'Atomic Habits',author:'James Clear',color:'#C94B3A',pages:320,page:112,status:'reading'},
  {id:uid(),title:'Deep Work',author:'Cal Newport',color:'#3E6B8C',pages:300,page:36,status:'reading'},
  {id:uid(),title:"L'Art de la guerre",author:'Sun Tzu',color:'#5B7A52',pages:180,page:180,status:'done'}
 ],
 concepts:[
  {id:uid(),title:'Commencer petit',explanation:'Réduire la première étape jusqu’à deux minutes.',ref:'Atomic Habits · p. 108'}
 ],
 parking:[],
 textSize:17
}}
function dayKey(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function todayKey(){return dayKey(new Date())}
let S,DEV='',FRESH=false;
function load(){FRESH=false;try{const r=localStorage.getItem('me-state');if(r){S=JSON.parse(r);if(!S||S.v!==1){S=seed();FRESH=true}}else{S=seed();FRESH=true}}catch(e){S=seed();FRESH=true}
 DEV=devId();
 // migrations douces (anciennes données conservées)
 S.focus=S.focus||{todayMin:0,sessions:0};S.focus.log=S.focus.log||{};S.reading=S.reading||{todayMin:0,goalMin:20};
 S.read=Object.assign({size:19,font:'serif',theme:'auto'},S.read||{});S.readPos=S.readPos||{};S.parking=S.parking||[];S.concepts=S.concepts||[];
 S.concepts.forEach(c=>{if(!c.id)c.id=uid()});
 // compteurs par appareil (synchro) : l'historique existant devient celui de cet appareil
 if(!S.stats){const me={f:Object.assign({},S.focus.log),s:{},r:{}};if(S.lastDay===todayKey()){me.s[todayKey()]=S.focus.sessions||0;me.r[todayKey()]=S.reading.todayMin||0}S.stats={};S.stats[DEV]=me}
 recomputeStats();rollDay();}
// minutes de focus / sessions / lecture : chaque appareil tient ses compteurs, l'app affiche la somme
function statSum(kind,day){let t=0;for(const d in S.stats){const x=S.stats[d]&&S.stats[d][kind];if(x&&x[day])t+=x[day]}return t}
function recomputeStats(){const log={};for(const d in S.stats){const f=(S.stats[d]&&S.stats[d].f)||{};for(const k in f)log[k]=(log[k]||0)+f[k]}
 const k=todayKey();S.focus.log=log;S.focus.todayMin=log[k]||0;S.focus.sessions=statSum('s',k);S.reading.todayMin=statSum('r',k)}
function addStat(kind,n){const k=todayKey();const me=S.stats[DEV]=S.stats[DEV]||{f:{},s:{},r:{}};me[kind]=me[kind]||{};me[kind][k]=(me[kind][k]||0)+n;recomputeStats()}
// changement de jour (au lancement ET au retour dans l'app) : les compteurs « aujourd'hui » repartent de zéro
function rollDay(){if(S.lastDay!==todayKey()){S.lastDay=todayKey();recomputeStats();save();return true}return false}
function save(){try{localStorage.setItem('me-state',JSON.stringify(S))}catch(e){}syOnSave();macPersistSoon()}

/* ---------- helpers ---------- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function esc(s){return(''+(s==null?'':s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function initial(n){return(n||'?').trim().charAt(0).toUpperCase()}
function fmtMin(m){const h=Math.floor(m/60),mm=m%60;return h>0?(h+' h'+(mm?' '+mm:'')):(mm+' min')}
function clock(){const d=new Date();const el=document.getElementById('clock');if(el)el.textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('show'),2200)}
const DAYS=['DIM','LUN','MAR','MER','JEU','VEN','SAM'];
function dateLine(){const d=new Date();const D=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'][d.getDay()];const M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][d.getMonth()];return (D+' '+d.getDate()+' '+M).toUpperCase()}

/* ---------- derived ---------- */
function dayProgress(){const t=S.tasks,done=t.filter(x=>x.done).length;const pct=t.length?Math.round(done/t.length*100):0;return{done,total:t.length,pct}}
function focusHM(){const m=S.focus.todayMin;if(m<60)return{v:m,u:' min'};const h=Math.floor(m/60),mm=m%60;return{v:h+(mm?':'+String(mm).padStart(2,'0'):' h'),u:''}}
// vrai suivi : minutes de focus par jour (S.focus.log), semaine du lundi au dimanche
function weekMins(){const log=S.focus.log||{},t=new Date(),off=(t.getDay()+6)%7;return Array.from({length:7},(_,i)=>log[dayKey(new Date(t.getFullYear(),t.getMonth(),t.getDate()-off+i))]||0)}
function todayIdx(){return(new Date().getDay()+6)%7}
function barH(v,arr){const mx=Math.max(60,...arr);return v>0?Math.max(8,Math.round(v/mx*100)):0}
function streakDays(){const log=S.focus.log||{};const d=new Date();if(!(log[dayKey(d)]>0))d.setDate(d.getDate()-1);let n=0;while(log[dayKey(d)]>0&&n<3650){n++;d.setDate(d.getDate()-1)}return n}
function spark(){const w=weekMins(),ti=todayIdx();return w.map((v,i)=>'<i class="'+(i===ti?'a':'')+'" style="height:'+Math.max(12,barH(v,w))+'%"></i>').join('')}
function fmtDate(d){return d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}

/* ---------- gauge ---------- */
function gauge(pct,size,label){const r=52,c=2*Math.PI*r,dash=Math.max(0,Math.min(100,pct))/100*c;return '<div class="gauge" style="width:'+size+'px;height:'+size+'px"><svg width="'+size+'" height="'+size+'" viewBox="0 0 118 118" fill="none"><circle cx="59" cy="59" r="52" stroke="var(--track)" stroke-width="9"/><circle cx="59" cy="59" r="52" stroke="var(--acc)" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 59 59)"/></svg><div class="pct"><b>'+pct+'%</b><span>'+label+'</span></div></div>'}

/* ========== RENDER SCREENS ========== */
function render(){renderJour();renderClients();renderFocus();renderIdees();renderMoi();renderBiblio();renderInstall();renderSync();renderTabs();}

function renderTabs(){
 if(MAC){// app Mac : barre latérale
  const tabs=[['jour','home','Jour'],['clients','clients','Clients'],['focus','focus','Focus'],['idees','idees','Idées'],['biblio','book','Lecture'],['moi','moi','Moi']];
  document.getElementById('tabs').innerHTML='<div class="sbrand">Me</div>'+tabs.map(t=>'<button class="tab" data-act="go:'+t[0]+'" data-tab="'+t[0]+'"><span class="ib">'+svg(t[1],20)+'</span><span class="tl">'+t[2]+'</span></button>').join('')+
   '<div class="sgap"></div><button class="tab sytab" data-act="go:sync" data-tab="sync"><span class="ib">'+svg('sync',18)+'</span><span class="tl">Synchro<small>'+esc(syShort())+'</small></span></button>';
  syncTabs();return}
 const tabs=[['jour','home','Jour'],['clients','clients','Clients'],['focus','focus','Focus'],['idees','idees','Idées'],['moi','moi','Moi']];
 document.getElementById('tabs').innerHTML=tabs.map(t=>'<button class="tab" data-act="go:'+t[0]+'" data-tab="'+t[0]+'"><span class="ib">'+svg(t[1],27)+'</span>'+t[2]+'</button>').join('');
 syncTabs();}
function syncTabs(){const cur=document.querySelector('.screen.on').dataset.s;const map=MAC?{install:'moi'}:{biblio:'jour',install:'moi',sync:'moi'};const active=map[cur]||cur;document.querySelectorAll('.tab').forEach(e=>e.classList.toggle('on',e.dataset.tab===active));}

function renderJour(){const p=S.profile,dp=dayProgress(),fh=focusHM();const rest=dp.total-dp.done;
 const prio=S.clients.find(c=>c.priority)||S.clients[0];
 const prioTask=S.tasks.find(t=>!t.done)||S.tasks[0];
 const wk=spark();
 const rbook=S.books.find(b=>b.status==='reading');
 const ed=expiryDays();
 document.getElementById('sc-jour').innerHTML=
 '<div class="hd rise" style="animation-delay:.02s"><div><div class="ov">'+dateLine()+'</div><div class="hi">Bonjour, '+esc(p.name)+'</div></div>'+
 '<div class="streak">'+svg('fire',18)+streakDays()+'</div><div class="ava">'+initial(p.name)+'</div></div>'+
 (isNative&&ed!==null&&ed<=2?'<button class="expb rise" data-act="go:install" style="animation-delay:.05s">'+svg('bell',18)+'<span>Me expire '+(ed<=0?'aujourd\'hui':ed===1?'demain':'dans '+ed+' jours')+' — re-signe-la avec Sideloadly</span>'+svg('caret',16)+'</button>':'')+
 '<button class="hero rise" data-act="sheet:jour" style="animation-delay:.08s"><div class="hglow"></div><div class="l"><div class="t">TA JOURNÉE</div><div class="big">'+dp.done+'<em>/'+dp.total+'</em></div><div class="s">'+(rest>0?('blocs faits — il te reste '+rest+' bloc'+(rest>1?'s':'')+'.'):'tout est fait, bravo.')+'</div></div>'+gauge(dp.pct,118,'FAIT')+'</button>'+
 '<div class="ov2 rise" style="animation-delay:.12s">MAINTENANT</div>'+
 '<div class="bento rise" style="animation-delay:.16s">'+
  '<button class="prio" data-act="startfocus"><div class="pk"></div><div class="eye">À FAIRE D\'ABORD</div><h3>'+esc(prioTask?prioTask.title:'Rien pour l’instant')+'</h3><div class="cl">'+esc(prioTask&&prioTask.client?prioTask.client:'Perso')+(prioTask&&prioTask.block?' · '+prioTask.block:'')+'</div><div class="go">'+svg('playf',22)+'</div></button>'+
  '<button class="sm" data-act="sheet:focus"><span class="cnr">'+svg('caret',16)+'</span><span class="ic" style="color:var(--acc)">'+svg('focus',30)+'</span><div class="v">'+fh.v+fh.u+'</div><div class="l">focus aujourd\'hui</div><div class="spark">'+wk+'</div></button>'+
  '<button class="sm" data-act="go:biblio"><span class="cnr">'+svg('caret',16)+'</span><span class="ic" style="color:var(--acc2)">'+svg('book',30)+'</span><div class="v">'+S.reading.todayMin+' min</div><div class="l">lecture'+(rbook?' · '+rbook.title.split(' ')[0]:'')+'</div><div style="height:22px"></div></button>'+
 '</div>'+
 '<div class="ov2 rise" style="animation-delay:.18s">TES BLOCS</div>'+
 '<div class="setcard rise" style="animation-delay:.2s;padding:4px 16px">'+S.tasks.map(t=>'<div class="setrow" data-act="toggletask:'+t.id+'" style="cursor:pointer"><span class="b" style="width:24px;height:24px;border-radius:8px;flex:none;display:flex;align-items:center;justify-content:center;'+(t.done?'background:var(--ink);color:var(--bg)':'box-shadow:inset 0 0 0 1.5px rgba(128,128,128,.4)')+'">'+(t.done?svg('check',14):'')+'</span><span class="sl" style="'+(t.done?'color:var(--mut);text-decoration:line-through':'')+'">'+esc(t.title)+'</span><span class="sv">'+(t.block||'')+'</span></div>').join('')+'</div>'+
 '<div class="ov2 rise" style="animation-delay:.22s">TES CLIENTS AUJOURD\'HUI</div>'+
 '<div class="cli rise" style="animation-delay:.24s">'+S.clients.map(c=>{const open=c.checks.filter(x=>!x[1]).length;return '<button class="ccard" data-act="sheet:client:'+c.id+'"><div class="ci" style="background:'+c.color+'">'+initial(c.name)+'</div><div class="cn">'+esc(c.name)+'</div><div class="ct">'+(open?'<span class="dot"></span>'+open+' tâche'+(open>1?'s':''):'à jour')+'</div></button>'}).join('')+'</div>';
}

function renderClients(){const feat=S.clients.find(c=>c.priority)||S.clients[0];const others=S.clients.filter(c=>c!==feat);
 const fdone=feat.checks.filter(x=>x[1]).length,ftot=feat.checks.length;
 document.getElementById('sc-clients').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">TON STUDIO</div><h1>Tes clients</h1></div><span class="tpill">'+S.clients.length+' actifs</span></div>'+
 '<button class="feat rise" data-act="sheet:client:'+feat.id+'" style="animation-delay:.08s"><div class="row"><div class="ci" style="background:'+feat.color+';width:46px;height:46px;border-radius:14px;font-size:19px">'+initial(feat.name)+'</div><div style="flex:1"><div class="cn">'+esc(feat.name)+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:3px">'+esc(feat.kind)+'</div></div>'+(feat.priority?'<span class="tag">PRIORITÉ</span>':'')+'</div>'+
 '<div class="task">'+esc(feat.rules[0]||'')+'</div>'+
 '<div class="prog"><div class="pbar"><i style="width:'+(ftot?fdone/ftot*100:0)+'%"></i></div><span style="font-size:12.5px;color:var(--mut);font-weight:600">'+fdone+'/'+ftot+'</span></div></button>'+
 '<div class="ov2 rise" style="animation-delay:.12s">AUTRES CLIENTS</div>'+
 '<div class="clist rise" style="animation-delay:.16s">'+others.map(c=>{const open=c.checks.filter(x=>!x[1]).length;return '<button class="clientC" data-act="sheet:client:'+c.id+'"><span class="cnr">'+svg('caret',16)+'</span><div class="ci" style="background:'+c.color+'">'+initial(c.name)+'</div><div class="cn">'+esc(c.name)+'</div><div class="ct">'+(open?'<span class="dot"></span>'+open+' à faire':'à jour')+'</div></button>'}).join('')+
 '<button class="clientC" data-act="addclient"><div class="ci" style="background:#2A2A30">+</div><div class="cn">Ajouter</div><div class="ct">Nouveau client</div></button></div>';
}

function renderFocus(){const fh=focusHM();const wk=spark();
 const open=S.parking.filter(p=>!p.done).length;
 document.getElementById('sc-focus').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">CONCENTRATION</div><h1>Focus</h1></div><span class="tpill">'+S.focus.sessions+' session'+(S.focus.sessions!==1?'s':'')+'</span></div>'+
 '<button class="hero rise" data-act="startfocus" style="animation-delay:.08s"><div class="hglow"></div><div class="l"><div class="t">SESSION DU JOUR</div><div class="big">'+S.profile.focusMin+':00</div><div class="s">Lance une session sans distraction.</div></div><span class="gauge" style="width:72px;height:72px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--acc);color:#160A05">'+svg('playf',30)+'</span></button>'+
 '<button class="decomp rise" data-act="decompose" style="animation-delay:.12s"><span class="di">'+svg('magic',24)+'</span><span class="dt"><b>Pas clair ? Décompose-la</b><span>Des étapes intelligentes et un suivi</span></span><span style="color:var(--acc)">'+svg('caret',18)+'</span></button>'+
 '<div class="bento rise" style="animation-delay:.16s;grid-template-columns:1fr 1fr">'+
  '<button class="sm" data-act="sheet:focus"><span class="cnr">'+svg('caret',16)+'</span><span class="ic" style="color:var(--acc)">'+svg('clock',30)+'</span><div class="v">'+fh.v+fh.u+'</div><div class="l">focus aujourd\'hui</div><div class="spark">'+wk+'</div></button>'+
  '<button class="sm" data-act="sheet:bilan"><span class="ic" style="color:var(--gold)">'+svg('fire',30)+'</span><div class="v">'+streakDays()+' j</div><div class="l">série de focus</div><div style="height:22px"></div></button>'+
 '</div>'+
 '<button class="park rise" data-act="park" style="animation-delay:.2s;width:100%"><span class="pi">'+svg('bolt',22,'var(--acc)')+'</span><div style="flex:1"><div style="font-size:13.5px;font-weight:600">Parking à distractions'+(open?' · '+open:'')+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:3px;line-height:1.35">Une idée t\'interrompt ? Note-la, tu y reviens après.</div></div><span style="width:40px;height:40px;border-radius:11px;background:var(--card2);display:flex;align-items:center;justify-content:center;flex:none">'+svg('add',20)+'</span></button>';
}

const IDEA_KIND={reel:['gallery','var(--acc2)','Reel'],note:['note','var(--gold)','Note'],plan:['flag','var(--acc)','Plan'],read:['book','var(--ink)','À lire']};
let ideaFilter='tout';
function renderIdees(){const filters=[['tout','Tout'],['reel','Reels'],['note','Notes'],['plan','Plans'],['read','À lire']];
 let items=S.ideas.slice();if(ideaFilter!=='tout')items=items.filter(i=>i.kind===ideaFilter);
 const cards=items.map((i,idx)=>{const k=IDEA_KIND[i.kind]||IDEA_KIND.note;
  if(idx===0&&i.kind==='reel')return '<div class="ideaBig"><div class="et">REEL · RÉFÉRENCE</div><h4>'+esc(i.title)+'</h4><div class="cl">'+esc(i.sub)+'</div>'+(i.url?'<a class="pl" href="'+esc(i.url)+'" target="_blank" rel="noopener">'+svg('playf',24)+'</a>':'<span class="pl">'+svg('playf',24)+'</span>')+'</div>';
  const act=i.kind==='read'?'readidea:'+i.id:(i.url?'openurl:'+i.id:'');const tag=act?'button':'div';
  return '<'+tag+' class="sm"'+(act?' data-act="'+act+'"':'')+'>'+(i.kind==='read'?'<span class="cnr">'+svg(i.done?'check':'caret',16)+'</span>':'')+'<span class="ic" style="color:'+k[1]+'">'+svg(k[0],28)+'</span><div class="v" style="font-size:16px;letter-spacing:-.01em;line-height:1.15">'+esc(i.title)+'</div><div class="l">'+(i.kind==='read'&&i.done?'Lu':k[2])+(i.sub?' · '+esc(i.sub):'')+'</div></'+tag+'>'}).join('');
 document.getElementById('sc-idees').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">INSPIRATION & CONTENUS</div><h1>Idées</h1></div><span class="tpill">'+S.ideas.length+'</span></div>'+
 '<button class="decomp rise" data-act="idea-add" style="animation-delay:.06s;background:var(--card);box-shadow:inset 0 0 0 1px var(--hair)"><span class="di" style="background:var(--card2);color:var(--ink)">'+svg('add',24)+'</span><span class="dt"><b>Colle un lien ou écris une idée</b><span>Un Reel, une note, un plan de tournage…</span></span></button>'+
 '<div class="rise chips" style="animation-delay:.1s;display:flex;gap:8px;overflow-x:auto;margin:0 -18px 16px;padding:0 18px">'+filters.map(f=>'<span class="fchip'+(ideaFilter===f[0]?' on':'')+'" data-act="ideafilter:'+f[0]+'">'+f[1]+'</span>').join('')+'</div>'+
 (items.length?'<div class="bento rise" style="animation-delay:.14s">'+cards+'</div>':'<div class="empty">Rien ici pour l’instant. Colle un lien ou écris une idée.</div>');
}

function renderMoi(){const p=S.profile;const ed=expiryDays();
 const sw=Object.keys(THEMES).map(k=>'<div class="swo"><button class="sw'+(S.theme===k?' on':'')+'" data-act="theme:'+k+'" style="background:'+THEMES[k].bg+'"></button><span>'+THEME_LABEL[k]+'</span></div>').join('');
 document.getElementById('sc-moi').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">TON PROFIL</div><h1>Moi</h1></div></div>'+
 '<button class="pcard rise" data-act="editprofile" style="animation-delay:.06s;width:100%"><span class="pa">'+initial(p.name)+'</span><div style="flex:1"><div style="font-size:17px;font-weight:600">'+esc(p.name)+'</div><div style="font-size:13px;color:var(--mut);margin-top:2px">'+esc(p.city)+' · '+esc(p.role)+'</div></div><span style="color:var(--mut2)">'+svg('edit',18)+'</span></button>'+
 '<button class="hero rise" data-act="sheet:bilan" style="animation-delay:.1s;padding:18px"><div class="hglow"></div><div class="l"><div class="t" style="color:var(--acc)">CE QUE JE VEUX CHANGER</div><div style="font-size:22px;font-weight:600;letter-spacing:-.02em;line-height:1.16;margin-top:10px">'+esc(p.goal)+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:10px;display:flex;align-items:center;gap:3px">Voir mon bilan '+svg('caret',14)+'</div></div></button>'+
 '<div class="bento rise" style="animation-delay:.14s">'+
  '<div class="sm"><span class="ic" style="color:var(--acc)">'+svg('clock',30)+'</span><div class="v">'+S.focus.sessions+'</div><div class="l">focus aujourd\'hui</div></div>'+
  '<div class="sm"><span class="ic" style="color:var(--gold)">'+svg('fire',30)+'</span><div class="v">'+streakDays()+' j</div><div class="l">série de focus</div></div>'+
 '</div>'+
 '<div class="ov2 rise" style="animation-delay:.18s">RÉGLAGES</div>'+
 '<div class="setcard rise" style="animation-delay:.2s"><div class="setlabel">COULEUR DU FOND</div><div class="swrow">'+sw+'</div></div>'+
 '<div class="setcard rise" style="animation-delay:.24s;padding:2px 16px">'+
  '<button class="setrow" data-act="editmorning"><span class="si">'+svg('bell',20)+'</span><span class="sl">Rappel du matin</span><span class="sv">'+esc(p.morning)+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  '<button class="setrow" data-act="editfocus"><span class="si">'+svg('clock',20)+'</span><span class="sl">Durée du focus</span><span class="sv">'+p.focusMin+' min</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  '<button class="setrow" data-act="notif"><span class="si">'+svg('bell',20)+'</span><span class="sl">Notifications</span><span class="sv">'+(S.notif?'Activées':'Activer')+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  '<button class="setrow" data-act="go:sync"><span class="si">'+svg('sync',20)+'</span><span class="sl">Synchronisation</span><span class="sv">'+esc(syShort())+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  (MAC?'<button class="setrow" data-act="go:install"><span class="si">'+svg('playf',20)+'</span><span class="sl">Renouveler l\'app iPhone</span><span class="sv">'+(macPeerExpiry()!==null?(macPeerExpiry()>0?'J-'+macPeerExpiry():'expirée'):'')+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>':
  '<button class="setrow" data-act="go:install"><span class="si">'+svg(isNative?'check':'share',20)+'</span><span class="sl">'+(isNative?'Ton app iPhone':'Installer sur l\'iPhone')+'</span><span class="sv">'+(isNative&&ed!==null?(ed>0?'J-'+ed:'expire'):'')+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>')+
 '</div>'+
 '<div class="empty" style="padding:12px 6px 30px">'+(SY&&SY.key?'Me · tes données restent sur tes appareils, chiffrées.':'Me · tes données restent sur cet appareil.')+'</div>';
}

function renderBiblio(){const reading=S.books.filter(b=>b.status==='reading');const resume=reading[0];
 const bks=S.books.map(b=>{const pct=Math.round(b.page/b.pages*100);const st=b.status==='done'?'Terminé':(b.status==='to_read'?'À lire':'En cours · '+pct+'%');return '<button class="bk" data-act="reader:'+b.id+'"><span class="bkc" style="background:'+b.color+'">'+esc(b.title)+'</span><span class="bkn">'+esc(b.author)+'</span><span class="bkp"><i style="width:'+pct+'%"></i></span><span class="bks">'+st+'</span></button>'}).join('');
 document.getElementById('sc-biblio').innerHTML=
 (MAC?'':'<button class="backb" data-act="go:jour"><span style="transform:scaleX(-1);display:flex">'+svg('caret',18)+'</span>Retour</button>')+
 '<div class="tt" style="margin-top:2px"><div><div class="ov">MA BIBLIOTHÈQUE</div><h1>Lecture</h1></div><span class="tpill">'+S.books.length+' livres</span></div>'+
 (resume?'<button class="resume" data-act="reader:'+resume.id+'"><span class="rc" style="background:'+resume.color+'">'+initial(resume.title)+'</span><div style="flex:1"><div style="font-size:12px;font-weight:600;letter-spacing:.06em;color:var(--mut)">REPRENDRE</div><div style="font-size:16px;font-weight:600;margin-top:4px">'+esc(resume.title)+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:4px">Page '+resume.page+' / '+resume.pages+' · '+Math.max(0,S.reading.goalMin-S.reading.todayMin)+' min pour ton objectif</div></div><span style="width:44px;height:44px;border-radius:50%;background:var(--acc);color:#160A05;display:flex;align-items:center;justify-content:center;flex:none">'+svg('playf',20)+'</span></button>':'')+
 '<div class="bgrid">'+bks+'<button class="bk" data-act="importbook"><span class="import">'+svg('add',26)+'<span style="font-size:12.5px;font-weight:600">Importer un livre</span></span></button></div>'+
 (S.concepts.length?'<div class="ov2">MON CARNET · '+S.concepts.length+'</div>'+S.concepts.slice(0,30).map(c=>'<div class="listrow" style="display:block"><div style="font-family:ui-serif,Georgia,serif;font-size:15px;line-height:1.5">'+esc(c.explanation)+'</div><div style="font-size:12px;color:var(--mut);margin-top:6px">'+esc(c.ref)+'</div></div>').join(''):'');
}

/* ========== LECTEUR IMMERSIF (livres + articles) ========== */
// Texte d'exemple rédigé pour Me, affiché tant que l'import de livres n'est pas branché
const BOOK_SAMPLE={kicker:'CHAPITRE 4',title:'Commencer petit',blocks:[
 ['p',"Le plus dur n'est presque jamais de faire l'action. C'est de la commencer. Tant qu'elle reste une idée, elle paraît immense : on imagine chaque étape, chaque obstacle, et le cerveau trouve toujours une bonne raison de remettre à plus tard. Une fois lancé, pourtant, l'élan prend le relais, et l'effort que l'on redoutait se dissout en quelques minutes."],
 ['p',"La solution tient en une règle : réduire la première étape jusqu'à ce qu'elle paraisse ridicule. Pas « monter la vidéo », mais ouvrir le projet. Pas « écrire l'article », mais poser une seule phrase. Pas « faire du sport », mais enfiler ses chaussures. Un geste si petit qu'il serait absurde de le refuser."],
 ['h2',"Deux minutes, pas plus"],
 ['p',"Donne à chaque nouvelle habitude une version qui tient en deux minutes. Ce n'est pas une façon de tricher, c'est une porte d'entrée. Personne ne devient régulier en courant un marathon le premier jour ; on le devient en se montrant, encore et encore, jusqu'à ce que se montrer ne coûte plus rien."],
 ['p',"Ces deux minutes changent qui tu es avant de changer tes résultats. Chaque fois que tu ouvres le fichier, tu votes pour la personne qui termine ce qu'elle commence. Les votes s'accumulent, et un jour la question n'est plus « est-ce que j'en ai envie ? » mais « c'est ce que je fais »."],
 ['q',"Fais en sorte que commencer soit plus facile que ne pas commencer."],
 ['h2',"Préparer le terrain"],
 ['p',"Un environnement bien réglé fait la moitié du travail. Laisse le projet ouvert la veille, pose le livre sur l'oreiller, range le téléphone dans une autre pièce pendant le premier bloc. Chaque friction retirée est une décision de moins à prendre au moment où ta volonté est la plus fragile."],
 ['p',"À l'inverse, ajoute de la friction à ce qui te disperse. Déconnecte les réseaux sur l'ordinateur, coupe les notifications, garde une feuille près de toi pour noter les idées qui surgissent au lieu de les suivre. Tu n'as pas besoin de plus de discipline : tu as besoin de moins de tentations à portée de main."],
 ['p',"Cette semaine, choisis une seule tâche que tu repousses. Écris son premier geste de deux minutes sur un post-it, colle-le là où tu commences ta journée, et fais-le avant d'ouvrir quoi que ce soit d'autre. Rien de plus. Demain, recommence."]
]};
let RD=null,rdTimer=null,rdChromeT=null,rdScrollT=null,rdSaveT=null,rdLastY=0,rdSel='',rdSelClearedAt=0,rdPanelSel='';
function rdTheme(){const t=S.read.theme;return t==='auto'?(S.theme==='clair'?'papier':'nuit'):t}
function rdIsLight(){return rdTheme()!=='nuit'}
function rdData(kind,id){
 if(kind==='b'){const b=S.books.find(x=>x.id===id);if(!b)return null;const own=!!(b.body&&b.body.length);
  return{kind,id,key:'b:'+id,book:b,sample:!own,title:own?(b.chapter||b.title):BOOK_SAMPLE.title,kicker:(own?'':BOOK_SAMPLE.kicker+' · ')+b.title.toUpperCase(),meta:b.author,blocks:own?b.body:BOOK_SAMPLE.blocks}}
 const it=S.ideas.find(x=>x.id===id);if(!it||!it.body||!it.body.length)return null;
 return{kind,id,key:'a:'+id,item:it,title:it.title,kicker:(it.site||'ARTICLE').toUpperCase(),meta:'',blocks:it.body}}
// typographie française : espaces insécables autour des guillemets et avant : ; ! ?
function typoFR(t){return t.replace(/« /g,'«\u00A0').replace(/ »/g,'\u00A0»').replace(/ :/g,'\u00A0:').replace(/ ([;!?])/g,'\u202F$1')}
function rdBlocksHTML(blocks){return blocks.map(b=>{const t=typoFR(esc(b[1]));return b[0]==='h2'?'<h2>'+t+'</h2>':b[0]==='q'?'<blockquote>'+t+'</blockquote>':b[0]==='li'?'<p class="li">'+t+'</p>':'<p>'+t+'</p>'}).join('')}
function rdEndHTML(){if(RD.kind==='b'){const b=RD.book;
  return '<div class="rd-end"><div class="rde-k">'+(RD.sample?'FIN DE L\'EXTRAIT':'FIN DU CHAPITRE')+'</div><div class="rde-t">Où en es-tu dans « '+esc(b.title)+' » ?</div>'+
  '<div class="rde-pg"><button class="rp-b" data-act="rd-page:-10">−10</button><button class="rp-b" data-act="rd-page:-1">−1</button><div class="rde-n" id="rdPage">p. '+b.page+' / '+b.pages+'</div><button class="rp-b" data-act="rd-page:1">+1</button><button class="rp-b" data-act="rd-page:10">+10</button></div>'+
  (RD.sample?'<div class="rde-note">Texte d\'exemple. L\'import de tes propres livres arrive à la prochaine étape.</div>':'')+'</div>'}
 const it=RD.item;return '<div class="rd-end"><div class="rde-k">FIN DE L\'ARTICLE</div><div class="rde-row"><button class="rp-b acc" data-act="rd-done">'+svg('check',18)+(it.done?'Lu':'Marquer comme lu')+'</button>'+(it.url?'<button class="rp-b" data-act="rd-source">Source</button>':'')+'</div></div>'}
function rdProgress(){const sc=document.getElementById('rdScroll');if(!sc)return 0;const max=sc.scrollHeight-sc.clientHeight;return max>0?Math.min(1,Math.max(0,sc.scrollTop/max)):1}
function rdLeftText(p){const left=Math.max(0,Math.ceil(RD.mins*(1-p)));return Math.round(p*100)+' % · '+(left?left+' min restante'+(left>1?'s':''):'terminé')}
function rdUpdate(){if(!RD)return;const p=rdProgress();const bar=document.getElementById('rdBar');if(bar)bar.style.width=(p*100).toFixed(1)+'%';const l=document.getElementById('rdLeft');if(l)l.textContent=rdLeftText(p)}
function rdPopHTML(){const st=S.read,th=rdTheme();
 return '<div class="rp-row"><button class="rp-b" data-act="rd-size:-1" aria-label="Texte plus petit" style="font-size:14px">A</button><div class="rp-v">'+st.size+'</div><button class="rp-b" data-act="rd-size:1" aria-label="Texte plus grand" style="font-size:22px">A</button></div>'+
 '<div class="rp-row"><button class="rp-b'+(st.font==='serif'?' on':'')+'" data-act="rd-font:serif" style="font-family:ui-serif,Georgia,serif">Serif</button><button class="rp-b'+(st.font==='sans'?' on':'')+'" data-act="rd-font:sans" style="font-family:-apple-system,system-ui,sans-serif">Sans</button></div>'+
 '<div class="rp-row">'+[['nuit','Nuit','#0C0C0E','#E7E5E1'],['sepia','Sépia','#F3EAD8','#4A3A2A'],['papier','Papier','#FAF9F6','#1D1D1F']].map(t=>'<button class="rp-sw'+(th===t[0]?' on':'')+'" data-act="rd-theme:'+t[0]+'" style="background:'+t[2]+';color:'+t[3]+'">'+t[1]+'</button>').join('')+'</div>'}
function rdApply(keep){const el=document.getElementById('reader');const p=keep?rdProgress():0;
 el.classList.remove('t-nuit','t-sepia','t-papier','f-serif','f-sans');el.classList.add('t-'+rdTheme(),'f-'+S.read.font);el.style.setProperty('--rfs',S.read.size+'px');
 const pop=document.getElementById('rdPop');if(pop)pop.innerHTML=rdPopHTML();
 if(keep){const sc=document.getElementById('rdScroll');sc.scrollTop=p*(sc.scrollHeight-sc.clientHeight);rdUpdate()}
 if(isNative&&el.classList.contains('chrome'))statusBarFor(true);
 macChrome()}
function openReader(kind,id){const d=rdData(kind,id);if(!d){if(kind==='a')openArticleEdit(id);return}
 RD=d;const words=d.blocks.reduce((a,b)=>a+(b[1]||'').split(/\s+/).length,0);RD.mins=Math.max(1,Math.round(words/230));
 const el=document.getElementById('reader');el.className='reader';
 el.innerHTML='<div class="rd-scroll" id="rdScroll" tabindex="-1"><article class="rd" lang="fr">'+
  '<div class="rd-kicker">'+esc(d.kicker)+'</div><h1 class="rd-title">'+esc(d.title)+'</h1>'+
  '<div class="rd-meta">'+(d.meta?esc(d.meta)+' · ':'')+RD.mins+' min de lecture</div>'+
  '<div class="rd-body" id="rdBody">'+rdBlocksHTML(d.blocks)+'</div>'+rdEndHTML()+'</article></div>'+
  '<div class="rd-fade-t"><i id="rdBar"></i></div><div class="rd-fade-b"></div>'+
  '<div class="rd-top"><div class="rd-tt"><b>'+esc(kind==='b'?d.book.title:(d.item.site||d.title))+'</b><span id="rdLeft"></span></div><button class="rd-aa" data-act="rd-aa" aria-label="Affichage">Aa</button></div>'+
  '<div class="rd-pop" id="rdPop"></div>'+
  '<button class="glass rd-exit" data-act="rd-exit" aria-label="Quitter la lecture">'+svg('close',22)+'</button>'+
  '<button class="glass rd-ask" data-act="rd-ask" aria-label="Assistant de lecture">'+svg('magic',22)+'</button>'+
  '<div class="rd-panel" id="rdPanel"></div>';
 rdApply(false);
 const sc=document.getElementById('rdScroll');sc.addEventListener('scroll',rdOnScroll,{passive:true});sc.addEventListener('click',rdOnTap);
 document.body.classList.add('reading');
 requestAnimationFrame(()=>{const pos=S.readPos[d.key]||0;sc.scrollTop=pos*(sc.scrollHeight-sc.clientHeight);rdLastY=sc.scrollTop;rdUpdate()});
 clearInterval(rdTimer);rdTimer=setInterval(()=>{if(document.visibilityState==='visible'){rollDay();addStat('r',1);save()}},60000);
 if(kind==='b'&&d.book.status==='to_read'){d.book.status='reading';save()}
 if(isNative)nat('StatusBar','hide',{animation:'FADE'});
 if(MAC)setTimeout(()=>{try{sc.focus({preventScroll:true})}catch(e){}},50); // flèches / espace pour défiler
 hap('light')}
function closeReader(){if(!RD)return;S.readPos[RD.key]=rdProgress();save();clearInterval(rdTimer);rdTimer=null;clearTimeout(rdChromeT);
 const el=document.getElementById('reader');el.classList.remove('chrome','pop','ask','scrolling');document.body.classList.remove('reading');
 if(isNative){statusBarFor(false);nat('StatusBar','show',{animation:'FADE'})}
 RD=null;macChrome();hap('light');render()}
function setChrome(on){const el=document.getElementById('reader');if(!el)return;el.classList.toggle('chrome',on);if(!on)el.classList.remove('pop');clearTimeout(rdChromeT);
 if(isNative){if(on){statusBarFor(true);nat('StatusBar','show',{animation:'FADE'})}else nat('StatusBar','hide',{animation:'FADE'})}
 if(on)rdChromeT=setTimeout(()=>{if(!el.classList.contains('pop'))setChrome(false)},4000)}
function rdOnTap(e){if(e.target.closest('[data-act],a,button'))return;const s=window.getSelection();if(s&&s.toString().trim())return;
 const el=document.getElementById('reader');if(el.classList.contains('ask')){el.classList.remove('ask');return}
 if(el.classList.contains('pop')){el.classList.remove('pop');setChrome(true);return}
 setChrome(!el.classList.contains('chrome'))}
function rdOnScroll(){const sc=document.getElementById('rdScroll');if(!sc||!RD)return;const el=document.getElementById('reader');const y=sc.scrollTop;
 if(Math.abs(y-rdLastY)>3){el.classList.add('scrolling');if(el.classList.contains('chrome')&&!el.classList.contains('pop'))setChrome(false)}
 rdLastY=y;clearTimeout(rdScrollT);rdScrollT=setTimeout(()=>el.classList.remove('scrolling'),650);
 rdUpdate();clearTimeout(rdSaveT);rdSaveT=setTimeout(()=>{if(RD){S.readPos[RD.key]=rdProgress();save()}},400)}
// sélection de texte : mémorisée pour l'assistant (toucher le bouton peut l'effacer juste avant)
document.addEventListener('selectionchange',()=>{if(!RD)return;const s=window.getSelection();const t=s?s.toString().replace(/\s+/g,' ').trim():'';const body=document.getElementById('rdBody');
 if(t&&body&&s.anchorNode&&body.contains(s.anchorNode))rdSel=t;else if(!t)rdSelClearedAt=Date.now()});
function rdCurrentSel(){const s=window.getSelection();const t=s?s.toString().replace(/\s+/g,' ').trim():'';if(t)return t;return(rdSel&&Date.now()-rdSelClearedAt<1200)?rdSel:''}
// résumé express : les phrases les plus porteuses du texte (extraction, pas d'IA)
function summarize(blocks,n){const text=blocks.filter(b=>b[0]==='p'||b[0]==='q').map(b=>b[1]).join(' ');
 const sents=(text.match(/[^.!?…]+[.!?…]+[»"”)]*/g)||[text]).map(s=>s.trim());
 const stop=new Set('les des une est pas que qui dans pour par sur plus ses son leur leurs elle elles ils nous vous mais donc car comme avec sans tout tous toute cette ces cet aux sont ont été être avoir fait faire peut même aussi très bien encore alors quand dont entre chaque autre autres the and for that with this from are was were have has not you your their they will would can could about into than then them there what which when who how its our out'.split(' '));
 const words=s=>(s.toLowerCase().match(/[a-zà-öø-ÿœ]{3,}/g)||[]).filter(w=>!stop.has(w));
 const freq={};sents.forEach(s=>words(s).forEach(w=>freq[w]=(freq[w]||0)+1));
 return sents.map((s,i)=>{const ws=words(s);return{s,i,sc:ws.reduce((a,w)=>a+freq[w],0)/Math.max(5,ws.length)*(i<2?1.15:1)}})
  .filter(x=>x.s.length>40&&x.s.length<420).sort((a,b)=>b.sc-a.sc).slice(0,n).sort((a,b)=>a.i-b.i).map(x=>x.s)}
function rdPanelHTML(sel){const p=rdProgress();const left=Math.max(0,Math.ceil(RD.mins*(1-p)));
 return '<div class="grip" data-act="rd-close"></div><div class="rpe">ASSISTANT DE LECTURE</div>'+
 (sel?'<div class="rq">'+esc(sel.length>420?sel.slice(0,420)+'…':sel)+'</div><button class="rpa acc" data-act="rd-keep">'+svg('check',18)+'Garder dans mon carnet</button>'
     :'<div class="rph">Astuce : sélectionne un passage (appui long sur le texte) pour le garder dans ton carnet.</div>')+
 '<button class="rpa" data-act="rd-sum">'+svg('magic',18)+'Résumé express</button><div id="rdSum"></div>'+
 '<div class="rps"><div><b>'+Math.round(p*100)+' %</b><span>lu</span></div><div><b>'+left+' min</b><span>restantes</span></div><div><b>'+S.reading.todayMin+' min</b><span>lues aujourd\'hui</span></div></div>'+
 '<div class="rph" style="margin:14px 2px 0">Poser tes questions sur le texte : l\'assistant IA arrive à la prochaine étape.</div>'}
function rdOpenAsk(){const el=document.getElementById('reader');rdPanelSel=rdCurrentSel();el.classList.remove('pop');setChrome(false);
 const pnl=document.getElementById('rdPanel');pnl.innerHTML=rdPanelHTML(rdPanelSel);pnl.scrollTop=0;el.classList.add('ask');hap('light')}
function rdAct(cmd,arg){const el=document.getElementById('reader');if(!RD||!el)return;
 switch(cmd){
  case 'rd-exit':closeReader();break;
  case 'rd-ask':rdOpenAsk();break;
  case 'rd-close':el.classList.remove('ask');break;
  case 'rd-aa':{const on=!el.classList.contains('pop');el.classList.toggle('pop',on);clearTimeout(rdChromeT);if(on)document.getElementById('rdPop').innerHTML=rdPopHTML();else setChrome(true);break}
  case 'rd-size':S.read.size=Math.max(15,Math.min(26,S.read.size+(+arg)));save();rdApply(true);hap('light');break;
  case 'rd-font':S.read.font=arg;save();rdApply(true);hap('light');break;
  case 'rd-theme':S.read.theme=arg;save();rdApply(true);hap('light');break;
  case 'rd-keep':{const t=rdPanelSel;if(!t)break;const ref=(RD.kind==='b'?RD.book.title+' · p. '+RD.book.page:(RD.item.site||RD.item.title))+' · '+Math.round(rdProgress()*100)+' %';
   S.concepts.unshift({title:t.split(' ').slice(0,6).join(' ')+'…',explanation:t.length>600?t.slice(0,600)+'…':t,ref});save();el.classList.remove('ask');try{window.getSelection().removeAllRanges()}catch(e){}rdSel='';hap('success');toast('Gardé dans ton carnet');break}
  case 'rd-sum':{const box=document.getElementById('rdSum');const s=summarize(RD.blocks,3);box.innerHTML=s.length?'<div class="rph" style="margin:12px 2px 0">Les phrases clés du texte :</div><ol>'+s.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<div class="rph" style="margin-top:12px">Texte trop court pour un résumé.</div>';hap('light');break}
  case 'rd-page':{const b=RD.book;b.page=Math.max(0,Math.min(b.pages,b.page+(+arg)));b.status=b.page>=b.pages?'done':(b.page>0?'reading':b.status);save();const n=document.getElementById('rdPage');if(n)n.textContent='p. '+b.page+' / '+b.pages;hap('light');if(b.status==='done')toast('Livre terminé 🎉');break}
  case 'rd-done':{RD.item.done=true;save();hap('success');toast('Article marqué comme lu');closeReader();break}
  case 'rd-source':if(RD.item&&RD.item.url)window.open(RD.item.url,'_blank');break;
 }}
// glisser depuis le bord gauche = sortir (comme le retour iOS) · glisser le panneau vers le bas = le fermer
(function(){const el=document.getElementById('reader');let sx=null,sy=0,py=null;
 el.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX<24?t.clientX:null;sy=t.clientY;const p=document.getElementById('rdPanel');py=(p&&p.contains(e.target)&&p.scrollTop<=0)?t.clientY:null},{passive:true});
 el.addEventListener('touchmove',e=>{const t=e.touches[0];if(sx!=null&&t.clientX-sx>80&&Math.abs(t.clientY-sy)<60){sx=null;closeReader();return}if(py!=null&&t.clientY-py>70){el.classList.remove('ask');py=null}},{passive:true});
 // Mac : la souris en haut de la page fait apparaître la barre (titre, progression, Aa)
 if(MAC)el.addEventListener('mousemove',e=>{if(RD&&e.clientY<64&&!el.classList.contains('chrome')&&!el.classList.contains('ask'))setChrome(true)})})();

/* ---------- articles : lien → texte propre, lisible hors-ligne ---------- */
function textToBlocks(t){return t.replace(/\r/g,'').split(/\n+/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean).map(s=>[(s.length<80&&!/[.!?…:;,»"”)]$/.test(s))?'h2':'p',s])}
function extractArticle(html,url){let doc;try{doc=new DOMParser().parseFromString(html,'text/html')}catch(e){return null}
 const meta=n=>{const m=doc.querySelector('meta[property="'+n+'"],meta[name="'+n+'"]');return m?(m.getAttribute('content')||'').trim():''};
 let host='';try{host=new URL(url).hostname.replace(/^www\./,'')}catch(e){}
 const h1=doc.querySelector('h1');const title=(meta('og:title')||(h1?h1.textContent:'')||doc.title||'').replace(/\s+/g,' ').trim();
 const site=meta('og:site_name')||host;
 doc.querySelectorAll('script,style,noscript,template,iframe,svg,form,nav,header,footer,aside,button,input,select,textarea,figure,picture,video,audio,[role=navigation],[role=banner],[role=contentinfo],[role=complementary],[aria-hidden=true],[hidden]').forEach(e=>e.remove());
 const score=new Map();
 doc.querySelectorAll('p').forEach(p=>{const t=p.textContent.replace(/\s+/g,' ').trim();if(t.length<60)return;let ln=0;p.querySelectorAll('a').forEach(a=>ln+=a.textContent.length);if(ln/t.length>.5)return;
  const s=Math.min(t.length,600)+t.split(',').length*10;const par=p.parentElement;if(par)score.set(par,(score.get(par)||0)+s);const gp=par&&par.parentElement;if(gp)score.set(gp,(score.get(gp)||0)+s/2)});
 let best=null,bs=0;score.forEach((s,el)=>{if(s>bs){bs=s;best=el}});if(!best)return null;
 const blocks=[],seen=new Set();
 best.querySelectorAll('h2,h3,h4,p,li,blockquote,pre').forEach(el=>{const tag=el.tagName;
  if(tag!=='BLOCKQUOTE'&&el.parentElement&&el.parentElement.closest('blockquote'))return;
  if(tag==='LI'&&el.querySelector('p'))return;if(tag==='P'&&el.closest('li'))return;
  const t=el.textContent.replace(/\s+/g,' ').trim();if(!t||seen.has(t))return;seen.add(t);
  if(tag==='P'||tag==='PRE'){if(t.length<25&&!/[.!?…:»"”]$/.test(t))return;blocks.push(['p',t])}
  else if(tag==='LI'){if(t.length>2)blocks.push(['li',t])}
  else if(tag==='BLOCKQUOTE')blocks.push(['q',t]);else blocks.push(['h2',t])});
 while(blocks.length&&blocks[blocks.length-1][0]==='h2')blocks.pop();
 const words=blocks.reduce((a,b)=>a+b[1].split(/\s+/).length,0);
 return{title,site,blocks,mins:Math.max(1,Math.round(words/230))}}
async function prepArticle(it){if(!it||!it.url)return false;let html='';
 try{const H=P.CapacitorHttp;
  if(MAC){const r=await mac('http',{url:it.url,method:'GET',headers:{'Accept':'text/html,application/xhtml+xml','Accept-Language':'fr-FR,fr;q=0.9,en;q=0.7','User-Agent':navigator.userAgent},timeout:15000});html=r&&typeof r.body==='string'?r.body:''}
  else if(isNative&&H&&typeof H.get==='function'){const r=await H.get({url:it.url,headers:{'Accept':'text/html,application/xhtml+xml','Accept-Language':'fr-FR,fr;q=0.9,en;q=0.7','User-Agent':navigator.userAgent},responseType:'text',connectTimeout:12000,readTimeout:15000});html=r&&typeof r.data==='string'?r.data:''}
  else{const r=await fetch(it.url);html=await r.text()}}catch(e){return false}
 if(!html)return false;const ex=extractArticle(html,it.url);if(!ex||ex.blocks.length<3)return false;
 it.body=ex.blocks;if(!it.title||it.title===it.url)it.title=ex.title||it.title;it.site=ex.site;it.mins=ex.mins;it.sub=(ex.site?ex.site+' · ':'')+ex.mins+' min';save();render();return true}
async function openArticle(id){const it=S.ideas.find(x=>x.id===id);if(!it)return;
 if(it.body&&it.body.length){openReader('a',id);return}
 if(!it.url){openArticleEdit(id);return}
 toast('Préparation de l\'article…');
 if(await prepArticle(it)){openReader('a',id);return}
 toast(isNative||MAC?'Article non lisible ici — ouverture du lien':'Lecture intégrée dans les apps iPhone et Mac — ouverture du lien');
 setTimeout(()=>window.open(it.url,'_blank'),500)}
function openArticleEdit(id){const it=S.ideas.find(x=>x.id===id);if(!it)return;
 promptSheet({eye:'À LIRE',title:it.title,fields:[{id:'aU',ph:'Lien de l\'article',val:it.url||''},{id:'aX',type:'textarea',ph:'Ou colle ici le texte de l\'article'}],ok:'Lire',onok:()=>{
  const u=document.getElementById('aU').value.trim(),x=document.getElementById('aX').value.trim();it.url=u;
  if(x){it.body=textToBlocks(x);it.mins=Math.max(1,Math.round(x.split(/\s+/).length/230));it.sub=it.mins+' min'}
  save();closeSheet();if(it.body&&it.body.length)openReader('a',id);else if(u)openArticle(id);else toast('Ajoute un lien ou colle un texte')}})}

function renderInstallNative(){const ed=expiryDays(),exp=S.expiry?new Date(S.expiry):null;
 document.getElementById('sc-install').innerHTML=
 '<button class="backb" data-act="go:moi"><span style="transform:scaleX(-1);display:flex">'+svg('caret',18)+'</span>Retour</button>'+
 '<div class="tt" style="margin-top:2px"><div><div class="ov">APP NATIVE · IPHONE</div><h1>Ton app</h1></div></div>'+
 '<div class="setcard"><div style="display:flex;align-items:center;gap:12px"><span class="iconbtn" style="color:var(--ok)">'+svg('check',22)+'</span><div><div style="font-weight:600">Me est installée</div><div style="font-size:13px;color:var(--mut);margin-top:3px">Vraie app iPhone : notifications, vibrations, hors-ligne.</div></div></div></div>'+
 '<div class="setcard"><div class="setlabel">SIGNATURE · APPLE ID GRATUIT</div><div style="font-size:14.5px;line-height:1.5">'+(exp?'Valable jusqu\'au <b>'+fmtDate(exp)+'</b>'+(ed!==null?' · '+(ed>0?ed+' jour'+(ed>1?'s':'')+' restant'+(ed>1?'s':''):'expire aujourd\'hui'):''):'Valable 7 jours après chaque installation.')+'</div>'+
 '<div style="font-size:13px;line-height:1.55;color:var(--mut);margin-top:8px">Pour prolonger de 7 jours : branche l\'iPhone au Mac, ouvre <b style="color:var(--ink)">Sideloadly</b>, glisse <b style="color:var(--ink)">Me.ipa</b> et clique <b style="color:var(--ink)">Start</b>. Tes données restent sur le téléphone, et Me te prévient la veille.</div></div>'+
 '<div class="setcard"><div class="setlabel">CE QUE ME PEUT FAIRE</div><div style="font-size:13.5px;line-height:1.55;color:var(--mut)"><b style="color:var(--ink)">Dans l\'app :</b> focus anti-distraction avec alerte de fin même écran verrouillé, suivi de ton temps de focus et de lecture, rappel du matin, clients, idées, lecture immersive. Tout reste sur ton téléphone.<br><br><b style="color:var(--ink)">Bloquer tes autres apps :</b> seul « Temps d\'écran » d\'Apple le fait (Réglages › Temps d\'écran › Limites d\'apps). Pour qu\'une app perso y accède, Apple exige un compte développeur payant et une autorisation spéciale.</div></div>';}

// app Mac : l'écran sert à renouveler l'app iPhone (c'est depuis le Mac qu'on la re-signe chaque semaine)
function renderInstallMac(){const ed=macPeerExpiry();
 document.getElementById('sc-install').innerHTML=
 '<button class="backb" data-act="go:moi"><span style="transform:scaleX(-1);display:flex">'+svg('caret',18)+'</span>Retour</button>'+
 '<div class="tt" style="margin-top:2px"><div><div class="ov">APP IPHONE · SIDELOADLY</div><h1>Ton iPhone</h1></div></div>'+
 '<div class="setcard"><div class="setlabel">SIGNATURE · 7 JOURS</div><div style="font-size:14.5px;line-height:1.5">'+(ed!==null?(ed>0?'L\'app Me de ton iPhone expire dans <b>'+ed+' jour'+(ed>1?'s':'')+'</b>.':'L\'app Me de ton iPhone a <b>expiré</b> : renouvelle-la.'):'Avec un Apple ID gratuit, l\'app iPhone reste valable 7 jours après chaque installation.')+'</div>'+
 '<div class="sy-note">'+(S.notif?'Ce Mac te le rappelle la veille.':'Active les notifications (Moi) pour un rappel la veille.')+'</div></div>'+
 '<div class="setcard"><div class="setlabel">RENOUVELER EN 2 MINUTES</div>'+
  syStep(1,'Branche l\'iPhone à ce Mac avec un câble et déverrouille-le.')+
  syStep(2,'Ouvre <b>Sideloadly</b>, glisse <b>Me.ipa</b> dans la fenêtre, choisis ton iPhone et clique <b>Start</b>.')+
  syStep(3,'Tes données restent sur l\'iPhone, et sur ce Mac.')+
  '<div class="sy-btns"><button class="sbtn acc" data-act="sy-sideloadly">Ouvrir Sideloadly</button><button class="sbtn" data-act="sy-ipa">Télécharger la dernière Me.ipa</button></div></div>';}
function renderInstall(){if(MAC){renderInstallMac();return}if(isNative){renderInstallNative();return}const standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
 document.getElementById('sc-install').innerHTML=
 '<button class="backb" data-act="go:moi"><span style="transform:scaleX(-1);display:flex">'+svg('caret',18)+'</span>Retour</button>'+
 '<div class="tt" style="margin-top:2px"><div><div class="ov">PWA · SANS APP STORE</div><h1>Installer</h1></div></div>'+
 (standalone?'<div class="setcard"><div style="display:flex;align-items:center;gap:12px"><span class="iconbtn" style="color:var(--ok)">'+svg('check',22)+'</span><div><div style="font-weight:600">C\'est déjà installé</div><div style="font-size:13px;color:var(--mut);margin-top:3px">Tu utilises Me en plein écran. 👌</div></div></div></div>':
 '<div class="setcard"><div style="font-size:14px;line-height:1.5;color:var(--mut)">Sur ton iPhone, ouvre cette page dans <b style="color:var(--ink)">Safari</b>, puis :</div>'+
 ['Touche le bouton <b>Partager</b> '+svg('share',16)+' en bas de Safari.','Fais défiler et choisis <b>« Sur l\'écran d\'accueil »</b>.','Touche <b>Ajouter</b> en haut à droite.','Lance <b>Me</b> depuis ton écran d\'accueil : plein écran, comme une vraie app.'].map((t,i)=>'<div class="listrow"><span class="iconbtn" style="color:var(--acc);font-weight:600">'+(i+1)+'</span><div style="font-size:14px;line-height:1.4;display:flex;align-items:center;gap:4px;flex-wrap:wrap">'+t+'</div></div>').join('')+'</div>')+
 '<div class="setcard"><div class="setlabel">CE QUE ME PEUT FAIRE</div>'+
 '<div style="font-size:13.5px;line-height:1.55;color:var(--mut)"><b style="color:var(--ink)">Dans l\'app :</b> focus avec mode anti-distraction, suivi de ton temps de focus et de lecture, rappels, tes clients, idées et livres — tout reste sur ton téléphone.<br><br><b style="color:var(--ink)">Limite d\'iOS :</b> une app web ne peut pas bloquer tes <i>autres</i> applications ni lire le Temps d\'écran du système — seul « Temps d\'écran » d\'Apple (Réglages) le fait. Me t\'aide à te concentrer, pas à verrouiller iOS.</div></div>';
}

/* ========== SHEETS (blur) ========== */
function barsHTML(d){return '<div class="bars rev d2"><div class="cap">'+d.cap+'</div><div class="brow">'+d.bars.map(b=>'<div class="bcol'+(b[2]?' hi':'')+'"><div class="bw"><span class="bar" style="--h:'+b[0]+'%"></span></div><span class="dl">'+b[1]+'</span></div>').join('')+'</div></div>'}
function sheetData(key){
 if(key==='jour'){const dp=dayProgress();const nh=new Date().getHours();const next=S.tasks.find(t=>!t.done);
  const bars=[8,10,12,14,16,18].map(h=>{const ts=S.tasks.filter(t=>{const th=parseInt(t.block,10);return th>=h&&th<h+2});const d=ts.filter(t=>t.done).length;return[ts.length?Math.max(14,Math.round(d/ts.length*100)):0,(h<10?'0':'')+h+'h',nh>=h&&nh<h+2?1:0]});
  return{type:'stat',eye:'AVANCEMENT DE TA JOURNÉE',big:''+dp.pct,u:'%',delta:dp.done+'/'+dp.total,sub:dp.done+' bloc'+(dp.done>1?'s':'')+' fait'+(dp.done>1?'s':'')+' sur '+dp.total+'.'+(next?' Le prochain : '+esc(next.title)+'.':' Journée bouclée.'),bars,cap:'TES BLOCS · AUJOURD\'HUI',foot:next?'Lance-le en focus : un geste de 2 minutes suffit pour démarrer.':'Tout est fait — prends du recul ou lis 20 min.',fic:'flag'}}
 if(key==='focus'){const w=weekMins(),ti=todayIdx();const tot=w.reduce((a,b)=>a+b,0);return{type:'stat',eye:'TEMPS DE FOCUS · AUJOURD\'HUI',big:''+(S.focus.todayMin||0),u:'min',delta:'+'+S.focus.sessions+' sess',sub:S.focus.sessions+' session'+(S.focus.sessions!==1?'s':'')+' aujourd\'hui. Lance le mode focus pour avancer sans distraction.',bars:w.map((v,i)=>[barH(v,w),'LMMJVSD'[i],i===ti?1:0]),cap:'CETTE SEMAINE · MINUTES',foot:tot?'Cette semaine : '+fmtMin(tot)+' de focus.':'Ta première session de la semaine t\'attend.',fic:'clock'}}
 if(key==='bilan'){const w=weekMins(),ti=todayIdx(),st=streakDays(),act=w.filter(v=>v>0).length;return{type:'stat',eye:'BILAN · CETTE SEMAINE',big:''+dayProgress().pct,u:'%',delta:'+'+st+' j',sub:'Série de '+st+' jour'+(st>1?'s':'')+' de focus. '+act+' jour'+(act>1?'s':'')+' actif'+(act>1?'s':'')+' sur 7 cette semaine.',bars:w.map((v,i)=>[barH(v,w),'LMMJVSD'[i],i===ti?1:0]),cap:'RÉGULARITÉ · CETTE SEMAINE',foot:'Ton cap : '+esc(S.profile.goal),fic:'flag'}}
 if(key.startsWith('client:')){const c=S.clients.find(x=>x.id===key.slice(7));if(!c)return null;return{type:'client',id:c.id,name:c.name,tag:c.tag||'CLIENT',sub:c.rules[0]||'',chips:c.rules.slice(0,3).map(r=>r.length>22?r.slice(0,20)+'…':r),checks:c.checks,foot:(c.rules[1]||''),fic:'flag'}}
 if(key==='plan'&&curPlan)return curPlan;
 return null;
}
function build(d){
 let h='<div class="grip" data-act="closesheet"></div>';
 if(d.type==='stat'){h+='<div class="sh-eye rev">'+d.eye+'</div><div class="sh-row rev"><div class="sh-big"><span id="bn">'+d.big+'</span>'+(d.u?'<span class="u">'+d.u+'</span>':'')+'</div><span class="delta">'+d.delta+'</span></div><div class="sh-sub rev d1">'+d.sub+'</div>'+barsHTML(d)+'<div class="foot rev d3"><span class="k">'+svg(d.fic,26)+'</span><span>'+d.foot+'</span></div>'}
 else if(d.type==='client'){h+='<div class="sh-eye rev">'+(d.tag||'CLIENT')+'</div><div class="sh-name rev">'+esc(d.name)+'</div><div class="sh-sub rev d1">'+esc(d.sub)+'</div>';
  if(d.chips.length)h+='<div class="schips rev d1">'+d.chips.map((c,i)=>'<span class="schip'+(i===0?' a':'')+'">'+esc(c)+'</span>').join('')+'</div>';
  if(d.checks.length)h+='<div class="rev d2" style="margin-top:18px">'+d.checks.map((c,i)=>'<div class="chk'+(c[1]?' on':'')+'" data-act="togglecheck:'+d.id+':'+i+'"><span class="b">'+(c[1]?svg('check',15):'')+'</span><span class="t">'+esc(c[0])+'</span></div>').join('')+'</div>';
  if(d.foot)h+='<div class="foot rev d3"><span class="k">'+svg(d.fic,26)+'</span><span>'+esc(d.foot)+'</span></div>';
  h+='<button class="pbtn ghost rev d3" data-act="startfocus">'+svg('focus',18)+'Focus sur ce client</button>'}
 else if(d.type==='ask'){h+='<div class="sh-eye rev">DEMANDER · SUR CE PASSAGE</div><div class="rev" style="box-shadow:inset 3px 0 0 var(--acc);padding:3px 0 3px 14px;font-size:14px;line-height:1.5;color:var(--mut);margin-top:14px">'+d.quote+'</div><div class="rev d1" style="max-width:80%;background:var(--ink);color:var(--bg);border-radius:16px 16px 4px 16px;padding:11px 14px;font-size:14.5px;margin:16px 0 0 auto">'+d.q+'</div><div class="rev d2" style="font-size:15px;line-height:1.55;margin-top:14px;color:var(--ink)">'+d.a.map(x=>'<p style="margin:0 0 10px">'+x+'</p>').join('')+'</div><button class="pbtn rev d3" data-act="keepconcept">'+svg('check',18)+'Garder dans le carnet</button>'}
 else if(d.type==='plan'){h+='<div class="sh-eye rev">'+d.eye+'</div><div class="sh-name rev">'+esc(d.name)+'</div><div class="schips rev d1">'+d.meta.map(m=>'<span class="schip">'+esc(m)+'</span>').join('')+'</div>';
  h+='<div class="rev d1" style="margin-top:14px;background:var(--card2);border-radius:16px;padding:13px 15px;font-size:13.5px;line-height:1.4;color:var(--mut);box-shadow:inset 0 0 0 1px var(--hair)">'+esc(d.first)+'</div>';
  h+='<div class="rev d2" style="margin-top:14px">'+d.steps.map((s,i)=>'<div class="step'+(s.done?' done':(i===d.cur?' cur':''))+'" data-act="planstep:'+i+'"><div class="bd">'+(s.done?svg('check',15):(i+1))+'</div><div class="c"><div class="st"><span class="sn">'+esc(s.t)+'</span><span class="sd">'+esc(s.d)+'</span></div><div class="stx">'+esc(s.why)+'</div>'+(s.tag?'<span class="tg">'+esc(s.tag)+'</span>':'')+'</div></div>').join('')+'</div>';
  h+='<div style="display:flex;gap:10px"><button class="pbtn ghost rev d3" data-act="planblocked" style="flex:1">Je suis bloqué</button><button class="pbtn acc rev d3" data-act="planfocus" style="flex:1">'+svg('playf',18)+'Démarrer</button></div>'}
 return h;
}
let curSheetKey=null,curPlan=null,open=false;
const sheet=document.getElementById('sheet');
function cup(el,t,suf){if(reduce){el.textContent=t+suf;return}const dur=720,s=performance.now();function f(x){const p=Math.min(1,(x-s)/dur),e=1-Math.pow(1-p,3);el.textContent=Math.round(t*e)+suf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function openSheet(key){const d=sheetData(key);if(!d)return;curSheetKey=key;sheet.scrollTop=0;sheet.innerHTML=build(d);document.body.classList.add('open');open=true;const bn=document.getElementById('bn');if(bn&&/^[0-9]+$/.test(d.big)){const tv=parseInt(d.big,10);bn.textContent='0';setTimeout(()=>cup(bn,tv,''),120)}}
function refreshSheet(){if(open&&curSheetKey){const d=sheetData(curSheetKey);if(d){sheet.innerHTML=build(d);}}}
function closeSheet(){document.body.classList.remove('open');open=false;curSheetKey=null;}

/* ========== DECOMPOSE ========== */
const TEMPLATES=[
 {match:/montage|monter|vidéo|video|rush|derush|dérush/i,title:'Montage vidéo',steps:[
  ['Rassembler rushes et son','Mets tout dans un dossier, repère les meilleures prises.',10,'Ouvre le projet et crée le dossier rushes'],
  ['Poser la structure','Intro, corps, fin — pose les repères.',15,''],
  ['Dérusher','Garde les moments forts, note les time-codes.',30,''],
  ['Montage image','Assemble selon la structure, coupe les temps morts.',40,''],
  ['Habillage + sous-titres','Intro/outro, titres, sous-titres.',25,''],
  ['Relecture et export','Vérifie son et format, exporte en 1080.',15,'']]},
 {match:/caption|story|stories|post|insta|calendrier|semaine/i,title:'Contenu réseaux',steps:[
  ['Rassembler les visuels','Choisis photos/clips du jour dans un dossier.',8,'Ouvre le dossier et garde 3 visuels'],
  ['Écrire les captions','Ton de la marque, 1 accroche + 1 CTA.',15,''],
  ['Préparer 3 stories','Ambiance, détail, prix/CTA.',20,''],
  ['Programmer / publier','Cale les heures, publie ou planifie.',10,'']]},
 {match:/tournage|shoot|interview|filmer/i,title:'Préparer un tournage',steps:[
  ['Fixer la date et le lieu','Confirme avec le contact, note l’heure.',10,'Envoie le message pour caler la date'],
  ['Lister les plans','Shot-list : ce qu’il faut filmer, dans l’ordre.',20,''],
  ['Préparer le matériel','Batteries, cartes, micro, trépied.',15,''],
  ['Repérage / questions','Si interview : prépare 5 questions.',15,'']]}
];
function makePlan(txt,client,time,energy){const low=(txt||'').toLowerCase();let tpl=TEMPLATES.find(t=>t.match.test(low));if(!tpl)tpl={title:'Plan',steps:[
  ['Clarifier le résultat','Écris en une phrase à quoi ça ressemble une fois fini.',5,'Écris la phrase « c’est fini quand… »'],
  ['Découper en 3 morceaux','Quels sont les 3 gros blocs ?',10,''],
  ['Faire le premier bloc','Attaque le plus simple pour te lancer.',25,''],
  ['Faire le reste','Enchaîne les blocs suivants.',30,''],
  ['Vérifier et finir','Relis, corrige, termine.',15,'']]};
 let steps=tpl.steps.map((s,i)=>({t:s[0],why:s[1],d:s[2]+' min',min:s[2],tag:i===0?(s[3]||'Commence ici'):'',first:s[3]||'',done:false}));
 if(energy==='bas')steps=steps.slice(0,Math.max(3,Math.ceil(steps.length/2)));
 const total=steps.reduce((a,s)=>a+s.min,0);const h=Math.floor(total/60),m=total%60;
 return{type:'plan',eye:'PLAN PROPOSÉ · AJUSTABLE',name:txt||tpl.title,cur:0,
  meta:[client||tpl.title,'≈ '+(h?h+' h ':'')+(m?m+' min':''),steps.length+' étapes'],
  first:'Commence tout petit : '+(steps[0].first||'fais le plus petit geste possible')+'. 2 minutes, et tu es lancé.',
  steps}}
function openDecompose(){curSheetKey='decomp-form';sheet.scrollTop=0;
 sheet.innerHTML='<div class="grip" data-act="closesheet"></div>'+
 '<div class="sh-eye rev">DÉCOMPOSE UNE TÂCHE</div>'+
 '<div class="sh-name rev" style="font-size:26px">Par où commencer ?</div>'+
 '<input class="field rev d1" id="dcTask" placeholder="Ex. Monter la vidéo Fabrimetal" autocomplete="off">'+
 '<div class="rev d1" style="font-size:12px;color:var(--mut);margin:16px 2px 0;letter-spacing:.08em;font-weight:600">CLIENT (optionnel)</div>'+
 '<div class="seg rev d2" id="dcClient">'+['Aucun'].concat(S.clients.map(c=>c.name)).map((n,i)=>'<span class="segb'+(i===0?' on':'')+'" data-seg="'+esc(n)+'">'+esc(n)+'</span>').join('')+'</div>'+
 '<div class="rev d2" style="font-size:12px;color:var(--mut);margin:16px 2px 0;letter-spacing:.08em;font-weight:600">TON ÉNERGIE</div>'+
 '<div class="seg rev d2" id="dcEnergy">'+['Haut','Moyen','Bas'].map((n,i)=>'<span class="segb'+(i===1?' on':'')+'" data-seg="'+n.toLowerCase()+'">'+n+'</span>').join('')+'</div>'+
 '<button class="pbtn acc rev d3" data-act="dogenerate">'+svg('magic',18)+'Proposer un plan</button>';
 document.body.classList.add('open');open=true;
 setupSeg('dcClient');setupSeg('dcEnergy');setTimeout(()=>{const f=document.getElementById('dcTask');if(f)f.focus()},400);
}
function setupSeg(id){const box=document.getElementById(id);if(!box)return;box.addEventListener('click',e=>{const b=e.target.closest('.segb');if(!b)return;box.querySelectorAll('.segb').forEach(x=>x.classList.remove('on'));b.classList.add('on')})}
function segVal(id){const b=document.querySelector('#'+id+' .segb.on');return b?b.dataset.seg:''}

/* ========== FOCUS LOCKDOWN ========== */
// Minuteur basé sur l'heure de fin (endAt) : reste juste même si iOS met l'app en pause ou la ferme.
let focusState={running:false,remain:0,total:0,label:'',timer:null,endAt:0};
function persistFocus(){S.activeFocus=focusState.total?{label:focusState.label,total:focusState.total,remain:focusState.remain,running:focusState.running,endAt:focusState.endAt}:null;save();macFocus();}
function openFocus(label){const mins=S.profile.focusMin;focusState={running:false,remain:mins*60,total:mins*60,label:label||'Session de focus',timer:null,endAt:0};renderLock();document.body.classList.add('lockon');startFocus();}
function remainNow(){return focusState.running?Math.max(0,Math.ceil((focusState.endAt-Date.now())/1000)):focusState.remain}
function renderLock(){const r=52,c=2*Math.PI*r;const pct=focusState.total?focusState.remain/focusState.total:0;const dash=pct*c;
 const mm=Math.floor(focusState.remain/60),ss=focusState.remain%60;const time=mm+':'+String(ss).padStart(2,'0');
 document.getElementById('lock').innerHTML=
 '<div class="le">MODE FOCUS</div><div class="lname">'+esc(focusState.label)+'</div>'+
 '<div class="ring"><svg width="260" height="260" viewBox="0 0 118 118" fill="none"><circle cx="59" cy="59" r="52" stroke="var(--track)" stroke-width="7"/><circle cx="59" cy="59" r="52" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 59 59)"/></svg><div class="time">'+time+'</div></div>'+
 '<div class="lockbtns">'+
  (focusState.running?'<button class="lb-ghost" data-act="focus-pause">'+svg('pause',20)+'Pause</button>':'<button class="lb-main" data-act="focus-start">'+svg('playf',20)+'Reprendre</button>')+
  '<button class="lb-ghost" data-act="focus-end">'+svg('check',20)+'Terminer</button></div>'+
 '<button class="parkbtn" data-act="park">'+svg('bolt',18)+'Une distraction ? Note-la</button>'+
 '<div class="hint">'+(MAC?'Le compte à rebours reste dans la barre des menus, et Me te prévient à la fin même si tu changes d\'app.':isNative?'Pose le téléphone : Me te prévient à la fin, même écran verrouillé. Pour bloquer d\'autres apps : Réglages › Temps d\'écran.':'Reste ici jusqu\'à la fin. iOS ne laisse pas une app web bloquer tes autres apps — mais toi, tu peux rester sur l\'essentiel.')+'</div>';
}
function tick(){if(!focusState.running)return;focusState.remain=remainNow();if(focusState.remain<=0){focusState.remain=0;completeFocus();return}renderLock();}
function startFocus(){if(focusState.running||!focusState.total)return;focusState.running=true;focusState.endAt=Date.now()+focusState.remain*1000;clearInterval(focusState.timer);focusState.timer=setInterval(tick,1000);persistFocus();scheduleFocusEnd();renderLock();hap('medium');}
function pauseFocus(){if(!focusState.running)return;focusState.remain=remainNow();focusState.running=false;focusState.endAt=0;clearInterval(focusState.timer);persistFocus();cancelFocusEnd();renderLock();hap('light');}
function endFocus(completed){if(focusState.running)focusState.remain=remainNow();focusState.running=false;clearInterval(focusState.timer);if(!completed)cancelFocusEnd();document.body.classList.remove('lockon');
 const done=Math.round((focusState.total-focusState.remain)/60);
 if(done>=1){rollDay();addStat('f',done);addStat('s',1);}
 focusState.total=0;S.activeFocus=null;save();render();macFocus();
 if(completed){hap('success');notify('Session terminée 🎯',done+' min de focus. Beau boulot.');toast('Bravo — '+done+' min de focus ajoutées');}
 else if(done>=1)toast(done+' min de focus comptées');
}
function completeFocus(){endFocus(true);}
// au relancement : reprendre la session en cours (ou la valider si elle s'est terminée app fermée)
function restoreFocus(){const a=S.activeFocus;if(!a||!a.total)return;focusState={running:!!a.running,remain:a.remain,total:a.total,label:a.label||'Session de focus',timer:null,endAt:a.endAt||0};
 if(focusState.running&&remainNow()<=0){focusState.remain=0;completeFocus();return}
 document.body.classList.add('lockon');renderLock();if(focusState.running){focusState.timer=setInterval(tick,1000);tick();}macFocus();}

/* ========== NOTIFICATIONS ========== */
// App iPhone : vraies notifications locales iOS (programmées, arrivent même app fermée).
// Web : API Notification (seulement app ouverte).
const NID={morning:1,focus:2,exp1:3,exp2:4,iexp:5};
function notify(title,body){if(hasNotif||!S.notif)return;if(!('Notification'in window)||Notification.permission!=='granted')return;try{new Notification(title,{body:body,icon:'icon-192.png'})}catch(e){}}
async function nativePerm(ask){if(MAC){const r=await mac('notifPerm',{ask:!!ask});return !!(r&&r.granted)}
 if(!isNative)return false;let r=await nat('LocalNotifications','checkPermissions');if(r&&r.display==='granted')return true;if(!ask)return false;r=await nat('LocalNotifications','requestPermissions');return !!(r&&r.display==='granted');}
function nSchedule(list){if(!list.length)return Promise.resolve(null);
 if(MAC)return mac('notify',{list:list.map(n=>({id:n.id,title:n.title,body:n.body,at:n.schedule.at?+n.schedule.at:0,hour:n.schedule.on?n.schedule.on.hour:-1,minute:n.schedule.on?n.schedule.on.minute:0}))});
 return nat('LocalNotifications','schedule',{notifications:list})}
function nCancel(ids){if(MAC)return mac('notifCancel',{ids});return nat('LocalNotifications','cancel',{notifications:ids.map(id=>({id}))})}
async function toggleNotif(){
 if(S.notif){S.notif=false;save();render();if(hasNotif)nCancel([NID.morning,NID.focus,NID.iexp]);else clearTimeout(scheduleMorning._t);toast('Rappels désactivés');return}
 if(hasNotif){const ok=await nativePerm(true);S.notif=ok;save();render();if(ok){hap('success');toast('Notifications activées');scheduleMorning();scheduleExpiry();if(MAC)macExpiryRemind();}else toast(MAC?'Autorise Me dans Réglages Système › Notifications':'Autorise Me dans Réglages › Notifications');return}
 if(!('Notification'in window)){toast('Notifications non supportées ici');return}
 Notification.requestPermission().then(p=>{S.notif=(p==='granted');save();render();if(p==='granted'){toast('Notifications activées');scheduleMorning();try{new Notification('Me',{body:'Les rappels sont activés 👍',icon:'icon-192.png'})}catch(e){}}else toast('Autorisation refusée');});}
function scheduleMorning(){const[h,m]=(S.profile.morning||'08:00').split(':').map(Number);const title='Bonjour '+S.profile.name+' ☀️',body='Prépare ta journée : ouvre Me et cale ton premier bloc.';
 if(hasNotif){nCancel([NID.morning]).then(()=>{if(S.notif)nSchedule([{id:NID.morning,title,body,schedule:{on:{hour:h,minute:m}}}])});return}
 if(!S.notif)return;const now=new Date();const t=new Date();t.setHours(h,m,0,0);if(t<=now)t.setDate(t.getDate()+1);const ms=t-now;clearTimeout(scheduleMorning._t);if(ms<86400000)scheduleMorning._t=setTimeout(()=>{notify(title,body);scheduleMorning();},ms);}
function scheduleFocusEnd(){if(!hasNotif||!S.notif||!focusState.endAt)return;const end=focusState.endAt,mins=Math.round(focusState.total/60);const what=focusState.label.replace(/^Focus · /,'');
 // on fige l'heure de fin maintenant : si la session est mise en pause entre-temps, on ne programme rien
 nCancel([NID.focus]).then(()=>{if(focusState.running&&focusState.endAt===end&&end>Date.now())nSchedule([{id:NID.focus,title:'Session terminée 🎯',body:mins+' min de focus'+(what&&what!=='Session de focus'?' sur « '+what+' »':'')+'. Beau boulot.',schedule:{at:new Date(end)}}])});}
function cancelFocusEnd(){if(hasNotif)nCancel([NID.focus]);}
// Signature gratuite = 7 jours : la date d'expiration est lue par l'app native (AppDelegate) et rappelée la veille.
async function loadExpiry(){if(!isNative)return;const r=await nat('Preferences','get',{key:'me_expiry'});const v=r&&r.value;const d=v?new Date(v):null;
 S.expiry=d&&!isNaN(d)?d.toISOString():null;save();scheduleExpiry();render();}
function expiryDays(){if(!S.expiry)return null;return Math.ceil((new Date(S.expiry)-Date.now())/86400000)}
function scheduleExpiry(){if(!isNative||!S.expiry)return;const exp=new Date(S.expiry).getTime(),now=Date.now(),list=[];const t1=exp-24*3600e3,t2=exp-3*3600e3;
 if(t1>now)list.push({id:NID.exp1,title:'Me expire demain',body:'Branche ton iPhone au Mac et relance Sideloadly (2 min) : 7 jours de plus, tes données restent.',schedule:{at:new Date(t1)}});
 if(t2>now)list.push({id:NID.exp2,title:'Me expire dans 3 h',body:'Pense à la re-signer avec Sideloadly avant qu\'elle ne s\'ouvre plus.',schedule:{at:new Date(t2)}});
 nCancel([NID.exp1,NID.exp2]).then(()=>nativePerm(false)).then(ok=>{if(ok)nSchedule(list)});}

/* ========== NAV ========== */
function go(s){
 document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('on',e.dataset.s===s));
 const sc=document.querySelector('.screen[data-s="'+s+'"] .scroll');if(sc)sc.scrollTop=0;syncTabs();}

/* ========== PROMPT SHEET (generic input) ========== */
function promptSheet(opts){curSheetKey='prompt';sheet.scrollTop=0;
 const fields=opts.fields.map(f=>f.type==='textarea'?'<textarea class="field rev d1" id="'+f.id+'" placeholder="'+esc(f.ph)+'">'+esc(f.val||'')+'</textarea>':'<input class="field rev d1" id="'+f.id+'" placeholder="'+esc(f.ph)+'" value="'+esc(f.val||'')+'" '+(f.input||'')+' autocomplete="off">').join('');
 let segs='';if(opts.seg){segs='<div class="rev d2" style="font-size:12px;color:var(--mut);margin:16px 2px 0;letter-spacing:.08em;font-weight:600">'+opts.seg.label+'</div><div class="seg rev d2" id="pseg">'+opts.seg.options.map((o,i)=>'<span class="segb'+(i===0?' on':'')+'" data-seg="'+esc(o)+'">'+esc(o)+'</span>').join('')+'</div>'}
 sheet.innerHTML='<div class="grip" data-act="closesheet"></div><div class="sh-eye rev">'+opts.eye+'</div><div class="sh-name rev" style="font-size:26px">'+esc(opts.title)+'</div>'+fields+segs+'<button class="pbtn acc rev d3" data-act="promptok">'+(opts.ok||'Enregistrer')+'</button>';
 document.body.classList.add('open');open=true;promptSheet._cb=opts.onok;if(opts.seg)setupSeg('pseg');setTimeout(()=>{const f=document.getElementById(opts.fields[0].id);if(f)f.focus()},400);
}

/* ========== CLICK DELEGATION ========== */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const act=el.dataset.act;const[cmd,...rest]=act.split(':');const arg=rest.join(':');
 switch(cmd){
  case 'go':go(arg);break;
  case 'sheet':openSheet(arg);break;
  case 'closesheet':closeSheet();break;
  case 'theme':setTheme(arg);break;
  case 'ideafilter':ideaFilter=arg;renderIdees();break;
  case 'togglecheck':{const[cid,idx]=arg.split(':');const c=S.clients.find(x=>x.id===cid);if(c){c.checks[+idx][1]=!c.checks[+idx][1];hap(c.checks[+idx][1]?'success':'light');save();refreshSheet();render();}break;}
  case 'toggletask':{const t=S.tasks.find(x=>x.id===arg);if(t){t.done=!t.done;hap(t.done?'success':'light');save();render();refreshSheet();}break;}
  case 'startfocus':{const key=curSheetKey;let label='Session de focus';if(key&&key.startsWith('client:')){const c=S.clients.find(x=>x.id===key.slice(7));if(c)label='Focus · '+c.name;}closeSheet();openFocus(label);break;}
  case 'focus-start':startFocus();break;
  case 'focus-pause':pauseFocus();break;
  case 'focus-end':endFocus(false);break;
  case 'park':openPark();break;
  case 'decompose':openDecompose();break;
  case 'dogenerate':{const t=document.getElementById('dcTask').value.trim();const cl=segVal('dcClient');const en=segVal('dcEnergy');curPlan=makePlan(t,cl==='Aucun'?'':cl,'',en);curSheetKey='plan';sheet.innerHTML=build(curPlan);break;}
  case 'planstep':{if(!curPlan)break;const i=+arg;if(curPlan.steps[i]){curPlan.steps[i].done=!curPlan.steps[i].done;const nd=curPlan.steps.findIndex(s=>!s.done);curPlan.cur=nd<0?curPlan.steps.length:nd;sheet.innerHTML=build(curPlan);}break;}
  case 'planblocked':{if(!curPlan)break;const i=curPlan.cur;const s=curPlan.steps[i];if(s){const micro=[{t:s.t+' — geste 1',why:'Le plus petit début possible.',d:'2 min',min:2,tag:'Commence ici',done:false},{t:s.t+' — geste 2',why:'Continue sur ta lancée.',d:'5 min',min:5,tag:'',done:false},{t:s.t+' — finir',why:'Termine l’étape.',d:(Math.max(3,s.min-7))+' min',min:Math.max(3,s.min-7),tag:'',done:false}];curPlan.steps.splice(i,1,...micro);sheet.innerHTML=build(curPlan);toast('Étape re-découpée en micro-gestes');}break;}
  case 'planfocus':{const label=curPlan?('Focus · '+(curPlan.steps[curPlan.cur]||curPlan.steps[0]).t):'Focus';closeSheet();openFocus(label);break;}
  case 'ideafilterx':break;
  case 'idea-add':openIdeaAdd();break;
  case 'addclient':openAddClient();break;
  case 'reader':openReader('b',arg);break;
  case 'readidea':openArticle(arg);break;
  case 'openurl':{const it=S.ideas.find(x=>x.id===arg);if(it&&it.url)window.open(it.url,'_blank');break;}
  case 'importbook':toast('Import de tes livres (EPUB) : prochaine étape.');break;
  case 'notif':toggleNotif();break;
  case 'editprofile':openEditProfile();break;
  case 'editmorning':promptSheet({eye:'RÉGLAGE',title:'Rappel du matin',fields:[{id:'pm',ph:'08:00',val:S.profile.morning,input:'type="time"'}],ok:'Enregistrer',onok:()=>{const v=document.getElementById('pm').value;if(v){S.profile.morning=v;save();scheduleMorning();}closeSheet();render();toast('Rappel réglé');}});break;
  case 'editfocus':promptSheet({eye:'RÉGLAGE',title:'Durée du focus',fields:[{id:'pf',ph:'25',val:S.profile.focusMin,input:'type="number" min="5" max="90"'}],ok:'Enregistrer',onok:()=>{const v=parseInt(document.getElementById('pf').value,10);if(v>=5&&v<=90){S.profile.focusMin=v;save();}closeSheet();render();toast('Durée réglée');}});break;
  case 'promptok':{if(promptSheet._cb)promptSheet._cb();break;}
  default:if(cmd.startsWith('rd-'))rdAct(cmd,arg);else if(cmd.startsWith('sy-'))syAct(cmd,arg);
 }
});
// Entrée dans un champ d'une feuille = valider (clavier du Mac, touche « OK » de l'iPhone)
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.isComposing||!open||!e.target||e.target.tagName!=='INPUT')return;
 const b=sheet.querySelector('[data-act="promptok"],[data-act="dogenerate"],[data-act="parkadd"]');if(b){e.preventDefault();b.click()}});
/* sheet close gestures */
document.getElementById('scrim').addEventListener('click',closeSheet);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.body.classList.contains('lockon'))return;if(RD){const el=document.getElementById('reader');if(el.classList.contains('ask')||el.classList.contains('pop')){el.classList.remove('ask','pop');return}closeReader();return}if(open)closeSheet();}});
let sy=null;sheet.addEventListener('touchstart',e=>sy=e.touches[0].clientY,{passive:true});sheet.addEventListener('touchmove',e=>{if(sy!=null&&e.touches[0].clientY-sy>70){closeSheet();sy=null}},{passive:true});

function openPark(){curSheetKey='park';sheet.scrollTop=0;
 const list=S.parking.length?S.parking.map(p=>'<div class="chk'+(p.done?' on':'')+'" data-act="parktoggle:'+p.id+'"><span class="b">'+(p.done?svg('check',15):'')+'</span><span class="t">'+esc(p.text)+'</span></div>').join(''):'<div class="empty" style="padding:14px 0">Rien de parké. Note ici ce qui t\'interrompt.</div>';
 sheet.innerHTML='<div class="grip" data-act="closesheet"></div><div class="sh-eye rev">PARKING À DISTRACTIONS</div><div class="sh-name rev" style="font-size:26px">Note, puis reviens-y</div><input class="field rev d1" id="parkIn" placeholder="Ex. répondre à Mme Coulibaly" autocomplete="off"><button class="pbtn ghost rev d1" data-act="parkadd">'+svg('add',18)+'Ajouter au parking</button><div class="rev d2" style="margin-top:16px">'+list+'</div>';
 document.body.classList.add('open');open=true;setTimeout(()=>{const f=document.getElementById('parkIn');if(f)f.focus()},400);
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act;
 if(a==='parkadd'){const v=document.getElementById('parkIn').value.trim();if(v){S.parking.unshift({id:uid(),text:v,done:false});save();openPark();render();toast('Parké — reviens-y après');}}
 else if(a.startsWith('parktoggle:')){const id=a.slice(11);const p=S.parking.find(x=>x.id===id);if(p){p.done=!p.done;save();openPark();render();}}
});

function openIdeaAdd(){promptSheet({eye:'NOUVELLE IDÉE',title:'Colle un lien ou écris',fields:[{id:'iT',ph:'Titre ou idée'},{id:'iU',ph:'Lien (optionnel)',input:'type="url" inputmode="url"'},{id:'iX',type:'textarea',ph:'Texte d\'un article à lire (optionnel)'}],seg:{label:'TYPE',options:['Reel','Note','Plan','À lire']},ok:'Ajouter',onok:()=>{
 const u=document.getElementById('iU').value.trim(),x=document.getElementById('iX').value.trim();let t=document.getElementById('iT').value.trim();
 if(!t&&!u&&!x){toast('Écris au moins un titre');return}
 const map={'Reel':'reel','Note':'note','Plan':'plan','À lire':'read'};const kind=x?'read':(map[segVal('pseg')]||'note');
 if(!t)t=u?u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0]:x.split(/\s+/).slice(0,6).join(' ')+'…';
 const it={id:uid(),kind:kind,title:t,sub:u?'Lien enregistré':'',url:u};
 if(x){it.body=textToBlocks(x);it.mins=Math.max(1,Math.round(x.split(/\s+/).length/230));it.sub=it.mins+' min';}
 S.ideas.unshift(it);save();closeSheet();ideaFilter='tout';renderIdees();go('idees');toast('Idée ajoutée');hap('light');
 if(kind==='read'&&u&&!x&&(isNative||MAC))prepArticle(it).then(ok=>{if(ok)toast('Article prêt à lire, même hors-ligne')});}});
}
function openAddClient(){promptSheet({eye:'NOUVEAU CLIENT',title:'Ajouter un client',fields:[{id:'cN',ph:'Nom'},{id:'cK',ph:'Type (ex. Salon · coiffure)'},{id:'cR',ph:'Première règle / tâche'}],ok:'Ajouter',onok:()=>{const n=document.getElementById('cN').value.trim();if(!n){toast('Donne un nom');return}const k=document.getElementById('cK').value.trim()||'Client';const r=document.getElementById('cR').value.trim();const colors=['#C9A24B','#D86A8E','#4E8DCB','#9B6DD8','#5BB97E','#E0975C','#6D9BFF','#4ECB86'];S.clients.push({id:uid(),name:n,kind:k,color:colors[S.clients.length%colors.length],priority:false,tag:k.toUpperCase(),rules:r?[r]:[],checks:r?[[r,false]]:[]});save();closeSheet();render();go('clients');toast('Client ajouté');}});
}
function openEditProfile(){promptSheet({eye:'PROFIL',title:'Modifier',fields:[{id:'pN',ph:'Nom',val:S.profile.name},{id:'pC',ph:'Ville',val:S.profile.city},{id:'pR',ph:'Métier',val:S.profile.role},{id:'pG',type:'textarea',ph:'Ce que je veux changer',val:S.profile.goal}],ok:'Enregistrer',onok:()=>{S.profile.name=document.getElementById('pN').value.trim()||S.profile.name;S.profile.city=document.getElementById('pC').value.trim();S.profile.role=document.getElementById('pR').value.trim();S.profile.goal=document.getElementById('pG').value.trim()||S.profile.goal;save();closeSheet();render();toast('Profil mis à jour');}});
}

/* ========== THEME ========== */
function setTheme(n){const t=THEMES[n];if(!t)return;S.theme=n;const r=document.documentElement.style;for(const k in t)r.setProperty('--'+k,t[k]);r.colorScheme=n==='clair'?'light':'dark';const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.setAttribute('content',t.bg);save();render();if(!RD)statusBarFor(false);macChrome();}
// barre d'état iOS : texte clair sur fond sombre, foncé sur fond clair
function statusBarFor(reading){if(!isNative)return;const light=reading?rdIsLight():S.theme==='clair';nat('StatusBar','setStyle',{style:light?'LIGHT':'DARK'});}

/* ========== BOOT ========== */
function boot(){load();syInit(FRESH);
 if(MAC)document.body.classList.add('mac','standalone');
 setTheme(S.theme);render();clock();setInterval(clock,20000);
 if(isNative||matchMedia('(display-mode:standalone)').matches||navigator.standalone)document.body.classList.add('standalone');
 if(isNative)document.body.classList.add('native');
 setTimeout(()=>document.body.classList.add('settled'),1400); // après l'entrée : plus d'animation à chaque mise à jour
 restoreFocus();
 if(isNative)nativeBoot();
 else if(MAC)macAppBoot();
 else{if(S.notif&&'Notification'in window&&Notification.permission==='granted')scheduleMorning();
  if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')onResume();});
 document.addEventListener('touchstart',()=>{},{passive:true}); // active les effets :active (appui) sur iOS
 // synchro : au démarrage, au retour dans l'app, après chaque modification, et toutes les 45 s app ouverte
 // (sur Mac, la minuterie vient de l'app native : elle continue fenêtre fermée)
 setTimeout(()=>syncNow('boot'),1200);
 if(!MAC)setInterval(()=>{if(document.visibilityState==='visible')syncNow('tick')},45000);
}
async function nativeBoot(){statusBarFor(false);
 // lien de jumelage : QR code du Mac scanné avec l'appareil photo, puis « Ouvrir dans Me »
 if(P.App&&typeof P.App.addListener==='function'){try{P.App.addListener('appUrlOpen',e=>syHandleUrl(e&&e.url))}catch(e){}}
 nat('App','getLaunchUrl').then(r=>{if(r&&r.url)syHandleUrl(r.url)});
 if(!S.askedNotif){S.askedNotif=true;save();S.notif=await nativePerm(true);save();render();}   // 1er lancement : demande l'autorisation
 else if(S.notif&&!(await nativePerm(false))){S.notif=false;save();render();}               // autorisation retirée dans Réglages
 if(S.notif)scheduleMorning();
 await loadExpiry();
}
async function macAppBoot(){
 // 1er lancement (données de démo intactes, aucun iPhone encore vu) : on commence par connecter l'iPhone, qui a déjà tes données.
 // (pas de test sur SY.key : l'écran Synchro crée la clé du QR code dès le premier affichage)
 if(SY.pristine&&!Object.keys(SY.peers||{}).length)go('sync');
 if(!S.askedNotif){S.askedNotif=true;save();S.notif=await nativePerm(true);save();render();}
 else if(S.notif&&!(await nativePerm(false))){S.notif=false;save();render();}
 if(S.notif){scheduleMorning();macExpiryRemind()}
}
function onResume(){clock();const changed=rollDay();if(focusState.running)tick();if(changed)render();syncNow('resume');}
