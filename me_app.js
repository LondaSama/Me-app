/* ===== Me — logique de l'app ===== */
/* Icônes au trait, dessinées pour Me (grille 20 px, trait ~1,5 px, bouts arrondis) — f:1 = icône pleine */
const IC={
 home:{b:'<path d="M3.75 8.6 10 3.5l6.25 5.1v7.15a1 1 0 0 1-1 1H12.4V12.6H7.6v4.15H4.75a1 1 0 0 1-1-1Z"/>'},
 clients:{b:'<circle cx="7.6" cy="7.1" r="2.75"/><path d="M2.75 16.4c.55-2.7 2.45-4.15 4.85-4.15s4.3 1.45 4.85 4.15"/><path d="M12.9 4.55a2.75 2.75 0 0 1 0 5.1"/><path d="M14.6 12.5c1.45.55 2.35 1.8 2.65 3.9"/>'},
 focus:{b:'<circle cx="10" cy="10" r="6.75"/><circle cx="10" cy="10" r="3.4"/><circle cx="10" cy="10" r="1.05" fill="currentColor" stroke="none"/>'},
 idees:{b:'<path d="M7.6 14.35h4.8"/><path d="M8.3 16.9h3.4"/><path d="M10 2.9a4.95 4.95 0 0 0-2.85 9c.45.35.7.85.7 1.4v1.05h4.3V13.3c0-.55.25-1.05.7-1.4A4.95 4.95 0 0 0 10 2.9Z"/>'},
 moi:{b:'<circle cx="10" cy="10" r="7.1"/><circle cx="10" cy="8.4" r="2.5"/><path d="M5.45 15.15c1-1.55 2.6-2.45 4.55-2.45s3.55.9 4.55 2.45"/>'},
 book:{b:'<path d="M10 5.6C8.55 4.45 6.6 3.95 3.5 4.05V15c3.1-.1 5.05.4 6.5 1.55C11.45 15.4 13.4 14.9 16.5 15V4.05c-3.1-.1-5.05.4-6.5 1.55Z"/><path d="M10 5.6v10.95"/>'},
 add:{b:'<path d="M10 4.25v11.5M4.25 10h11.5"/>'},
 star:{b:'<path d="M10 3.1l2.1 4.55 4.95.55-3.7 3.35 1 4.9L10 14.4l-4.35 2.45 1-4.9-3.7-3.35 4.95-.55Z"/>'},
 starf:{f:1,b:'<path d="M10 2.9l2.19 4.74 5.16.57-3.85 3.49 1.04 5.1L10 14.3l-4.53 2.49 1.04-5.1-3.85-3.49 5.16-.57Z"/>'},
 grid:{b:'<rect x="3.6" y="3.6" width="5.2" height="5.2" rx="1.1"/><rect x="11.2" y="3.6" width="5.2" height="5.2" rx="1.1"/><rect x="3.6" y="11.2" width="5.2" height="5.2" rx="1.1"/><rect x="11.2" y="11.2" width="5.2" height="5.2" rx="1.1"/>'},
 person:{b:'<circle cx="10" cy="7" r="3.1"/><path d="M4.6 16.3a5.4 5.4 0 0 1 10.8 0"/>'},
 caret:{b:'<path d="M8 5.25 12.75 10 8 14.75"/>'},
 back:{b:'<path d="M12.25 4.75 7 10l5.25 5.25"/>'},
 down:{b:'<path d="M5.25 8 10 12.75 14.75 8"/>'},
 check:{b:'<path d="M4.6 10.4 8.2 14l7.2-8.1"/>'},
 close:{b:'<path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/>'},
 play:{b:'<path d="M6.5 4.7v10.6a.8.8 0 0 0 1.22.68l8.45-5.3a.8.8 0 0 0 0-1.36L7.72 4.02A.8.8 0 0 0 6.5 4.7Z"/>'},
 playf:{f:1,b:'<path d="M6.25 4.55v10.9a1 1 0 0 0 1.53.85l8.7-5.45a1 1 0 0 0 0-1.7l-8.7-5.45a1 1 0 0 0-1.53.85Z"/>'},
 pause:{f:1,b:'<rect x="5.25" y="4.25" width="3.4" height="11.5" rx="1.1"/><rect x="11.35" y="4.25" width="3.4" height="11.5" rx="1.1"/>'},
 sync:{b:'<path d="M15.6 8.4A5.9 5.9 0 0 0 4.75 6.9"/><path d="M4.4 3.9v3.3h3.3"/><path d="M4.4 11.6a5.9 5.9 0 0 0 10.85 1.5"/><path d="M15.6 16.1v-3.3h-3.3"/>'},
 magic:{b:'<path d="M9.4 3.4 10.7 7l3.6 1.3-3.6 1.3-1.3 3.6-1.3-3.6L4.5 8.3 8.1 7Z"/><path d="M14.6 12.3l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6Z"/>'},
 fire:{b:'<path d="M10 17.2c2.95 0 4.95-1.95 4.95-4.8 0-2.95-2.2-4.55-3.1-7.45-1.9 1.3-2.45 3.2-2.4 4.45-.95-.45-1.55-1.35-1.75-2.35-1.4 1.35-2.65 3.15-2.65 5.35 0 2.85 2 4.8 4.95 4.8Z"/>'},
 clock:{b:'<circle cx="10" cy="10" r="6.9"/><path d="M10 6.2V10l2.6 1.7"/>'},
 bell:{b:'<path d="M4.1 14.6h11.8l-1.2-1.55V9a4.7 4.7 0 0 0-9.4 0v4.05Z"/><path d="M8.2 16.9a1.95 1.95 0 0 0 3.6 0"/>'},
 bolt:{b:'<path d="M11.1 2.9 4.9 11.2h5.1l-1.1 5.9 6.2-8.3H10Z"/>'},
 link:{b:'<path d="M8.6 11.4a3 3 0 0 0 4.25 0l2.45-2.45a3 3 0 0 0-4.25-4.25l-.95.95"/><path d="M11.4 8.6a3 3 0 0 0-4.25 0L4.7 11.05a3 3 0 0 0 4.25 4.25l.95-.95"/>'},
 share:{b:'<path d="M10 12.25V3.4"/><path d="M6.9 6.3 10 3.2l3.1 3.1"/><path d="M7.1 8.9H5.9a1.1 1.1 0 0 0-1.1 1.1v5.9a1.1 1.1 0 0 0 1.1 1.1h8.2a1.1 1.1 0 0 0 1.1-1.1V10a1.1 1.1 0 0 0-1.1-1.1h-1.2"/>'},
 edit:{b:'<path d="M9.1 4.3H5.4a1.15 1.15 0 0 0-1.15 1.15v9.15a1.15 1.15 0 0 0 1.15 1.15h9.15a1.15 1.15 0 0 0 1.15-1.15v-3.7"/><path d="M14.35 3.65a1.45 1.45 0 0 1 2.05 2.05l-6.25 6.25-2.75.7.7-2.75Z"/>'},
 laptop:{b:'<rect x="4" y="4.6" width="12" height="8.6" rx="1.2"/><path d="M2.5 15.8h15"/>'},
 trash:{b:'<path d="M4 5.8h12"/><path d="M8 5.8V4.5a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.3"/><path d="M5.6 5.8l.65 9.95a1.1 1.1 0 0 0 1.1 1.05h5.3a1.1 1.1 0 0 0 1.1-1.05l.65-9.95"/>'},
 flag:{b:'<path d="M5 17.1V3.6"/><path d="M5 4.1h9.3l-2.05 3.25 2.05 3.25H5"/>'},
 note:{b:'<path d="M5.25 3.25h6.4l3.1 3.1v10.4h-9.5Z"/><path d="M11.6 3.3v3.1h3.1"/><path d="M7.7 10.1h4.6M7.7 13h4.6"/>'},
 gallery:{b:'<rect x="3.1" y="4.6" width="13.8" height="10.8" rx="1.6"/><path d="M8.6 7.8v4.4l3.7-2.2Z"/>'},
 lock:{b:'<rect x="4.5" y="8.7" width="11" height="8.1" rx="1.5"/><path d="M7 8.7V6.5a3 3 0 0 1 6 0v2.2"/>'},
 chart:{b:'<path d="M3.6 16.4h12.8"/><path d="M6.2 13.2v-2.9M10 13.2V5.9M13.8 13.2V8.8"/>'},
 tag:{b:'<path d="M3.6 10.4V4.6a1 1 0 0 1 1-1h5.8l6 6-6.8 6.8Z"/><circle cx="7.1" cy="7.1" r="1.05" fill="currentColor" stroke="none"/>'},
 sun:{b:'<circle cx="10" cy="10" r="3.1"/><path d="M10 2.9v1.6M10 15.5v1.6M2.9 10h1.6M15.5 10h1.6M4.95 4.95l1.15 1.15M13.9 13.9l1.15 1.15M4.95 15.05l1.15-1.15M13.9 6.1l1.15-1.15"/>'},
 moon:{b:'<path d="M15.6 12.1a6.3 6.3 0 0 1-7.7-7.7 6.3 6.3 0 1 0 7.7 7.7Z"/>'},
 display:{b:'<rect x="3" y="4" width="14" height="9.6" rx="1.3"/><path d="M7.4 16.6h5.2M10 13.6v3"/>'},
 cal:{b:'<rect x="3.5" y="4.5" width="13" height="12" rx="1.6"/><path d="M3.5 8.2h13M7 3v3M13 3v3"/>'},
 download:{b:'<path d="M10 3.4v9"/><path d="M6.6 9.1 10 12.5l3.4-3.4"/><path d="M4 15.9h12"/>'},
 text:{b:'<path d="M4.5 5.5h11M4.5 10h11M4.5 14.5h7"/>'},
 dots:{f:1,b:'<circle cx="4.6" cy="10" r="1.35"/><circle cx="10" cy="10" r="1.35"/><circle cx="15.4" cy="10" r="1.35"/>'},
 search:{b:'<circle cx="9" cy="9" r="5.6"/><path d="m13.2 13.2 3.55 3.55"/>'},
 sliders:{b:'<path d="M3.5 6.5h7.1M14.9 6.5h1.6M3.5 13.5h1.6M9.4 13.5h7.1"/><circle cx="12.75" cy="6.5" r="2.05"/><circle cx="7.25" cy="13.5" r="2.05"/>'},
 undo:{b:'<path d="M7.6 5.3 4.4 8.5l3.2 3.2"/><path d="M4.6 8.5h7.2a3.95 3.95 0 0 1 0 7.9H8.9"/>'},
 clap:{b:'<path d="M3.2 8.7h13.6v6.4a1.9 1.9 0 0 1-1.9 1.9H5.1a1.9 1.9 0 0 1-1.9-1.9z"/><path d="m3.2 8.7-.5-2.2a1.2 1.2 0 0 1 .9-1.45l10.75-2.4a1.2 1.2 0 0 1 1.45.9l.5 2.2z"/><path d="m6.6 7.95.5-2.7M10.4 7.1l.5-2.7"/>'},
 box:{b:'<path d="M3.6 6.5 10 3.3l6.4 3.2v7L10 16.7l-6.4-3.2z"/><path d="M3.6 6.5 10 9.7l6.4-3.2M10 9.7v7"/>'},
 list:{b:'<path d="M7.6 5.6h8.8M7.6 10h8.8M7.6 14.4h8.8"/><path d="M3.75 5.6h.05M3.75 10h.05M3.75 14.4h.05" stroke-width="1.6"/>'},
 doc:{b:'<path d="M5.6 2.9h6l3.9 3.9v9a1.4 1.4 0 0 1-1.4 1.4H5.6a1.4 1.4 0 0 1-1.4-1.4V4.3a1.4 1.4 0 0 1 1.4-1.4z"/><path d="M11.4 3v3.9h3.9M7.3 10.6h5.4M7.3 13.5h3.6"/>'},
 pin:{b:'<path d="M10 17.3s-5.3-4.7-5.3-9a5.3 5.3 0 0 1 10.6 0c0 4.3-5.3 9-5.3 9z"/><circle cx="10" cy="8.3" r="1.9"/>'},
 minus:{b:'<path d="M4.6 10h10.8"/>'},
 mirror:{b:'<path d="M10 2.8v14.4" stroke-dasharray="1.6 2.2"/><path d="M7.3 6.1 3.6 14.1h3.7zM12.7 6.1l3.7 8h-3.7z"/>'},
 news:{b:'<path d="M13.4 16.6H5.3a1.6 1.6 0 0 1-1.6-1.6V4.3a.9.9 0 0 1 .9-.9h7.9a.9.9 0 0 1 .9.9v10.7a1.6 1.6 0 0 0 3.2 0V8.2a.9.9 0 0 0-.9-.9h-2.3"/><path d="M6.5 7h4.3M6.5 10h4.3M6.5 13h2.6"/>'},
 rss:{b:'<path d="M4.6 9.3a6.1 6.1 0 0 1 6.1 6.1M4.6 4.6a10.8 10.8 0 0 1 10.8 10.8"/><circle cx="5.4" cy="14.6" r="1"/>'},
 globe:{b:'<circle cx="10" cy="10" r="6.7"/><path d="M3.5 10h13M10 3.3c-2.3 2.3-2.3 11.1 0 13.4M10 3.3c2.3 2.3 2.3 11.1 0 13.4"/>'},
 bookmark:{b:'<path d="M6 3.3h8a.9.9 0 0 1 .9.9v12.5L10 13.5l-4.9 3.2V4.2a.9.9 0 0 1 .9-.9z"/>'},
 ext:{b:'<path d="M11.6 3.7h4.7v4.7M16.1 3.9 9.7 10.3"/><path d="M14.3 11.7v3.2a1.4 1.4 0 0 1-1.4 1.4H5.1a1.4 1.4 0 0 1-1.4-1.4V7.1a1.4 1.4 0 0 1 1.4-1.4h3.2"/>'}
};
// trait constant (~1,5 px affiché) quelle que soit la taille de l'icône
function svg(n,s,c){const g=IC[n]||IC.caret;s=s||20;const sw=Math.max(.7,Math.min(1.3,19/s)).toFixed(2);
 return '<svg viewBox="0 0 20 20" width="'+s+'" height="'+s+'" '+(g.f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"')+' style="display:block;flex:none'+(c?';color:'+c:'')+'" aria-hidden="true">'+g.b+'</svg>'}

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
const THEMES={clair:{bg:'#F6F4EE',side:'#E6E1D7'},sombre:{bg:'#121212',side:'#171716'}};
// thème : « auto » suit l'apparence du système. Les anciens fonds sombres (encre, ardoise…) passent en « auto ».
function themeNorm(t){return t==='clair'||t==='sombre'?t:'auto'}
function themeNow(){const t=typeof S!=='undefined'&&S?S.theme:'auto';if(t==='clair'||t==='sombre')return t;try{return matchMedia('(prefers-color-scheme: dark)').matches?'sombre':'clair'}catch(e){return 'clair'}}
const THEME_LABEL={auto:'Système',clair:'Clair',sombre:'Sombre'};
function uid(){return Math.random().toString(36).slice(2,9)}
function seed(){return{
 v:1,
 profile:{name:'Theo',city:'Dakar',role:'freelance motion',focusMin:25,morning:'08:00',goal:'Être régulier, finir ce que je commence.'},
 theme:'auto', notif:false, streak:0, lastDay:todayKey(),
 clients:[],
 tasks:[],
 focus:{todayMin:0,sessions:0,log:{}},stats:{},
 reading:{todayMin:0,goalMin:20},
 read:{size:19,font:'serif',theme:'auto'},readPos:{},
 ideas:[],
 books:[],
 concepts:[],
 parking:[],
 textSize:17
}}
function dayKey(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function todayKey(){return dayKey(new Date())}
// dates des blocs : clé « a-m-j » (comme l'historique de focus)
function kd(k){const p=String(k||'').split('-');return p.length===3?new Date(+p[0],+p[1]-1,+p[2]):new Date()}
function dnum(k){const p=String(k||'').split('-');return p.length===3?(+p[0])*10000+(+p[1])*100+(+p[2]):0}
function addDays(k,n){const d=kd(k);d.setDate(d.getDate()+n);return dayKey(d)}
function isoOf(k){const d=kd(k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function keyOfIso(v){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');return m?(+m[1])+'-'+(+m[2])+'-'+(+m[3]):todayKey()}
function tDate(t){return t&&t.date||todayKey()}
function tasksOn(k){return S.tasks.filter(t=>tDate(t)===k)}
function todayTasks(){return tasksOn(todayKey())}
function relDay(k){const tk=todayKey();if(k===tk)return'Aujourd\'hui';if(k===addDays(tk,1))return'Demain';if(k===addDays(tk,-1))return'Hier';return cap1(kd(k).toLocaleDateString('fr-FR',{weekday:'long'}))}
function shortDay(k){const tk=todayKey();if(k===tk)return'aujourd\'hui';if(k===addDays(tk,1))return'demain';if(k===addDays(tk,-1))return'hier';return kd(k).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})}
let S,DEV='',FRESH=false;
function load(){FRESH=false;try{const r=localStorage.getItem('me-state');if(r){S=JSON.parse(r);if(!S||S.v!==1){S=seed();FRESH=true}}else{S=seed();FRESH=true}}catch(e){S=seed();FRESH=true}
 DEV=devId();
 // migrations douces (anciennes données conservées)
 S.focus=S.focus||{todayMin:0,sessions:0};S.focus.log=S.focus.log||{};S.reading=S.reading||{todayMin:0,goalMin:20};
 S.read=Object.assign({size:19,font:'serif',theme:'auto',lh:1.6,illus:true},S.read||{});S.readPos=S.readPos||{};S.parking=S.parking||[];S.concepts=S.concepts||[];
 S.concepts.forEach(c=>{if(!c.id)c.id=uid()});S.theme=themeNorm(S.theme);
 // compteurs par appareil (synchro) : l'historique existant devient celui de cet appareil
 if(!S.stats){const me={f:Object.assign({},S.focus.log),s:{},r:{}};if(S.lastDay===todayKey()){me.s[todayKey()]=S.focus.sessions||0;me.r[todayKey()]=S.reading.todayMin||0}S.stats={};S.stats[DEV]=me}
 S.tasks=Array.isArray(S.tasks)?S.tasks:[];S.tasks.forEach(t=>{if(t&&!t.date)t.date=S.lastDay||todayKey()});
 recomputeStats();rollDay();}
// minutes de focus / sessions / lecture : chaque appareil tient ses compteurs, l'app affiche la somme
function statSum(kind,day){let t=0;for(const d in S.stats){const x=S.stats[d]&&S.stats[d][kind];if(x&&x[day])t+=x[day]}return t}
function recomputeStats(){const log={};for(const d in S.stats){const f=(S.stats[d]&&S.stats[d].f)||{};for(const k in f)log[k]=(log[k]||0)+f[k]}
 const k=todayKey();S.focus.log=log;S.focus.todayMin=log[k]||0;S.focus.sessions=statSum('s',k);S.reading.todayMin=statSum('r',k)}
function addStat(kind,n){const k=todayKey();const me=S.stats[DEV]=S.stats[DEV]||{f:{},s:{},r:{}};me[kind]=me[kind]||{};me[kind][k]=(me[kind][k]||0)+n;recomputeStats()}
// changement de jour (au lancement ET au retour dans l'app) : les compteurs « aujourd'hui » repartent de zéro
function rollDay(){if(S.lastDay!==todayKey()){S.lastDay=todayKey();carryTasks();archiveClients();recomputeStats();save();return true}return false}
function carryTasks(){const tk=todayKey(),tn=dnum(tk),lim=dnum(addDays(tk,-60));
 S.tasks=S.tasks.filter(t=>!(t.done&&dnum(tDate(t))<lim));
 S.tasks.forEach(t=>{if(!t.done&&dnum(tDate(t))<tn){t.date=tk;t.late=1}})}
function save(){try{localStorage.setItem('me-state',JSON.stringify(S))}catch(e){}syOnSave();macPersistSoon();meWatchPushSoon()}
/* ---------- passerelle Apple Watch (tâches du jour + mode focus) ---------- */
function meWatchPayload(){
 const tasks=todayTasks().map(t=>({id:t.id,title:t.title||'',block:t.block||'',done:!!t.done}));
 const a=S.activeFocus;
 const focus=(a&&a.total)?{active:true,label:a.label||'Focus',running:!!a.running,endAt:a.endAt||0}:{active:false};
 return {tasks:tasks,focus:focus,at:Date.now()};
}
let meWatchT=null;
function meWatchPushSoon(){if(!isNative)return;clearTimeout(meWatchT);meWatchT=setTimeout(meWatchPush,400)}
function meWatchPush(){try{const h=isNative&&window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.meWatch;if(h)h.postMessage({cmd:'sync',payload:meWatchPayload()})}catch(e){}}
window.meWatchApply=function(m){try{if(m&&m.action==='toggle'&&m.id&&typeof toggleTask==='function')toggleTask(m.id)}catch(e){}};

/* ---------- helpers ---------- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function esc(s){return(''+(s==null?'':s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function initial(n){return(n||'?').trim().charAt(0).toUpperCase()}
function fmtMin(m){const h=Math.floor(m/60),mm=m%60;return h>0?(h+' h'+(mm?' '+mm:'')):(mm+' min')}
function clock(){const d=new Date();const el=document.getElementById('clock');if(el)el.textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('show'),2200)}
function dateLine(){const d=new Date();const D=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'][d.getDay()];const M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][d.getMonth()];const s=D+' '+d.getDate()+' '+M;return s.charAt(0).toUpperCase()+s.slice(1)}

/* ---------- derived ---------- */
function dayProgress(){const t=todayTasks(),done=t.filter(x=>x.done).length;const pct=t.length?Math.round(done/t.length*100):0;return{done,total:t.length,pct}}
function focusHM(){const m=S.focus.todayMin;if(m<60)return{v:m,u:' min'};const h=Math.floor(m/60),mm=m%60;return{v:h+(mm?':'+String(mm).padStart(2,'0'):' h'),u:''}}
// vrai suivi : minutes de focus par jour (S.focus.log), semaine du lundi au dimanche
function weekMins(){const log=S.focus.log||{},t=new Date(),off=(t.getDay()+6)%7;return Array.from({length:7},(_,i)=>log[dayKey(new Date(t.getFullYear(),t.getMonth(),t.getDate()-off+i))]||0)}
function todayIdx(){return(new Date().getDay()+6)%7}
function barH(v,arr){const mx=Math.max(60,...arr);return v>0?Math.max(8,Math.round(v/mx*100)):0}
function streakDays(){const log=S.focus.log||{};const d=new Date();if(!(log[dayKey(d)]>0))d.setDate(d.getDate()-1);let n=0;while(log[dayKey(d)]>0&&n<3650){n++;d.setDate(d.getDate()-1)}return n}
function spark(){const w=weekMins(),ti=todayIdx();return w.map((v,i)=>'<i class="'+(i===ti?'a':'')+'" style="height:'+Math.max(12,barH(v,w))+'%"></i>').join('')}
function fmtDate(d){return d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' à '+d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}

/* ---------- composants v2 : étiquettes, anneaux, vagues, cartes ---------- */
// couleur libre (hex) → la famille de couleur la plus proche (étiquettes, icônes de clients)
function ncol(hex){const m=/^#?([0-9a-f]{6})$/i.exec(hex||'');if(!m)return 'gray';const n=parseInt(m[1],16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<.12)return 'gray';
 let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;
 if(h<15||h>=345)return 'red';if(h<40)return mx<.6?'brown':'orange';if(h<66)return 'yellow';if(h<170)return 'green';if(h<250)return 'blue';if(h<300)return 'purple';return 'pink'}
function tag(t,col){return '<span class="tag k-'+(col||'gray')+'">'+esc(t)+'</span>'}
function cIcon(c,cls){return '<span class="ci k-'+ncol(c&&c.color)+(cls?' '+cls:'')+'">'+esc(initial(c&&c.name))+'</span>'}
function clientOf(name){return S.clients.find(x=>x.name===name)}
function clientTag(name){const c=clientOf(name);return tag(name,c?ncol(c.color):'gray')}
function clientDot(name){const c=clientOf(name);return '<i class="cdot k-'+(c?ncol(c.color):'gray')+'"></i>'}
let eveState=null;function isEve(){const h=new Date().getHours();return h>=18||h<5}
function hello(){const h=new Date().getHours();return h>=18||h<5?'Bonsoir':h>=12?'Bon après-midi':'Bonjour'}
const PAGE={home:['home','Accueil'],jour:['cal','Planning'],clients:['clients','Clients'],focus:['focus','Focus'],idees:['idees','Idées'],shoots:['clap','Tournages'],shoot:['clap','Tournage'],news:['news','News'],biblio:['book','Lecture'],carnet:['bookmark','Carnet'],moi:['moi','Moi'],install:['download','App iPhone'],sync:['sync','Synchro']};
function pageHead(key,desc,right,title){return '<div class="phead"><div class="phb"><h1 class="ptitle">'+esc(title||PAGE[key][1])+'</h1>'+(desc?'<p class="pdesc">'+desc+'</p>':'')+'</div>'+(right||'')+'</div>'}
// iPhone : bouton retour rond (sur Mac, la barre latérale suffit)
function backTo(to,right){return MAC?'':'<div class="navrow"><button class="circ" data-act="back:'+to+'" aria-label="Retour">'+svg('back',20)+'</button>'+(right||'')+'</div>'}
function prop(ic,label,val,act){const t=act?'button':'div';return '<'+t+' class="prop"'+(act?' data-act="'+act+'"':'')+'><span class="pk">'+svg(ic,17)+label+'</span><span class="pv">'+val+'</span></'+t+'>'}
function pbar(pct){return '<span class="pbar"><i style="width:'+Math.max(0,Math.min(100,pct)).toFixed(1)+'%"></i></span>'}
// couverture d'un livre : l'image d'origine du PDF si on l'a, sinon une pastille colorée au titre
function bcov(b,cls){return b.cover?'<span class="'+cls+' hascov"><img src="'+esc(b.cover)+'" alt="" loading="lazy" decoding="async"></span>':'<span class="'+cls+'" style="--bc:'+esc(b.color)+'">'+esc(b.title)+'</span>'}
function lc1(t){return t?t.charAt(0).toLowerCase()+t.slice(1):t}
function cap1(t){return t?t.charAt(0).toUpperCase()+t.slice(1):t}
function frnb(s){return s.replace(/« /g,'«\u00a0').replace(/ ([»:;?!])/g,'\u00a0$1')}
function plural(n,w){return n+' '+w+(n>1?'s':'')}
function oli(n,t){return '<div class="oli"><span class="oln">'+n+'</span><span class="ob">'+t+'</span></div>'}
function chev(){return '<span class="chev">'+svg('caret',16)+'</span>'}
function wrap(h){return '<div class="pg">'+h+'</div>'}
function xb(){return '<div class="grip" data-act="closesheet"></div><button class="sh-x" data-act="closesheet" aria-label="Fermer">'+svg('close',16)+'</button>'}
function byBlock(a,b){return (a.block||'99:99').localeCompare(b.block||'99:99')}
function barsHTML(d){return '<div class="chart"><div class="cap">'+esc(d.cap)+'</div><div class="brow">'+d.bars.map(b=>'<div class="bcol'+(b[2]?' hi':'')+'"><div class="bw">'+(b[0]>0?'<span class="bar" style="height:'+b[0]+'%"></span>':'')+'</div><span class="dl">'+b[1]+'</span></div>').join('')+'</div></div>'}
// anneau de progression (p de 0 à 1) ; « always » garde l'arc même à 0 (minuteur)
function ring(p,size,sw,inner,cls,always){p=Math.max(0,Math.min(1,p||0));const r=(size-sw)/2,c=2*Math.PI*r,o=c*(1-p),m=size/2;
 return '<span class="ring'+(cls?' '+cls:'')+'" style="width:'+size+'px;height:'+size+'px"><svg viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true"><circle class="rt" cx="'+m+'" cy="'+m+'" r="'+r+'" stroke-width="'+sw+'"/>'+
 (p>0||always?'<circle class="rp" cx="'+m+'" cy="'+m+'" r="'+r+'" stroke-width="'+sw+'" stroke-dasharray="'+c.toFixed(2)+'" stroke-dashoffset="'+o.toFixed(2)+'" style="--c:'+c.toFixed(2)+'"/>':'')+'</svg>'+(inner?'<span class="ri2">'+inner+'</span>':'')+'</span>'}
// lignes de niveau dessinées pour Me : un ruban de courbes qui se resserrent et s'ouvrent (motif des cartes sombres)
const WAVES_DEF=(()=>{const W=360,H=230,N=17,ps=[];for(let i=0;i<N;i++){const t=i/(N-1);let d='';
 for(let s=0;s<=60;s++){const u=s/60,x=u*W;const spread=.32+.68*(.5+.5*Math.sin(u*Math.PI*2.05+1.15));
  const y=H*.5+(t-.5)*H*.66*spread+H*.17*Math.sin(u*Math.PI*1.65+.55+t*1.05)+H*.045*Math.sin(u*Math.PI*4.6+t*2.8);d+=(s?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
 ps.push('<path d="'+d+'"/>')}
 return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="wv" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-width=".75" stroke-linecap="round">'+ps.join('')+'</g></symbol></svg>'})();
function waves(){return '<svg class="waves" aria-hidden="true"><use href="#wv" width="100%" height="100%"/></svg>'}
function minsOf(b){const m=/^(\d{1,2}):(\d{2})$/.exec(b||'');return m?(+m[1])*60+(+m[2]):null}
function nowMins(){const d=new Date();return d.getHours()*60+d.getMinutes()}
function relTime(b){const m=minsOf(b);if(m==null)return'';const d=m-nowMins();if(Math.abs(d)<5)return'maintenant';return d>0?'dans '+fmtMin(d):''}
function sec(t,link,act,n){return '<div class="sec"><h2>'+esc(t)+(n!=null?'<span class="n">'+n+'</span>':'')+'</h2>'+(link?'<button class="sl" data-act="'+act+'">'+esc(link)+svg('caret',15)+'</button>':'')+'</div>'}
function chips(list,cur,act){return '<div class="chips">'+list.map(c=>'<button class="chip'+(cur===c[0]?' on':'')+'" data-act="'+act+':'+c[0]+'">'+esc(c[1])+(c[2]!=null?'<span class="n">'+c[2]+'</span>':'')+'</button>').join('')+'</div>'}
function addLine(act,label){return '<button class="addl" data-act="'+act+'">'+svg('add',18)+esc(label)+'</button>'}
function tile(ic,v,l,act){const t=act?'button':'div';return '<'+t+' class="tile"'+(act?' data-act="'+act+'"':'')+'><span class="tic">'+svg(ic,17)+'</span><b>'+esc(v)+'</b><span>'+esc(l)+'</span></'+t+'>'}
function dotsHTML(w,ti){let h='<div class="dots" aria-hidden="true">';for(let i=0;i<7;i++){const lv=w[i]>0?Math.max(1,Math.min(6,Math.ceil(w[i]/15))):0;
 h+='<div class="dc'+(i===ti?' t':'')+(i>ti?' f':'')+'">';for(let r=6;r>=1;r--)h+='<i'+(r<=lv?' class="on"':'')+'></i>';h+='<span>'+'LMMJVSD'[i]+'</span></div>'}return h+'</div>'}
function capsBars(w,ti){return '<div class="caps">'+w.map((v,i)=>'<div class="cpc'+(i===ti?' t':'')+'"><div class="cpw">'+(v>0?'<i style="height:'+Math.max(8,barH(v,w))+'%"></i>':'')+'</div><span>'+'LMMJVSD'[i]+'</span></div>').join('')+'</div>'}
let justToggled=null;
function taskCard(t){return '<div class="tcard'+(t.done?' done':'')+'"><button class="tc-b" data-act="sheet:task:'+t.id+'"><span class="tc-t">'+esc(t.title)+'</span><span class="tc-s">'+(t.client?clientDot(t.client)+esc(t.client):'Perso')+(t.block?'<span class="sep">·</span>'+esc(t.block):'')+'<span class="sep">·</span><b class="tc-pc">'+taskPct(t)+'\u202f%</b></span></button>'+
 '<button class="chk'+(t.done?' on':'')+(justToggled===t.id?' pop':'')+'" data-act="toggletask:'+t.id+'" aria-label="'+(t.done?'Remettre à faire':'Marquer comme fait')+'">'+svg('check',15)+'</button></div>'}
function clientCard(c,dark){const d=c.checks.filter(x=>x[1]).length,t=c.checks.length;
 return '<button class="ccard'+(dark?' dark':'')+'" data-act="sheet:client:'+c.id+'">'+(dark?waves():'')+'<span class="cct">'+cIcon(c,'lg')+(c.priority?'<span class="prio">Priorité</span>':'')+'</span><span class="ccn">'+esc(c.name)+'</span><span class="cck">'+esc(c.kind||'Client')+'</span><span class="ccp">'+pbar(t?d/t*100:0)+'<span>'+d+'/'+t+'</span></span><span class="cca">'+svg('caret',16)+'</span></button>'}
function clientRow(c){const o=c.checks.filter(x=>!x[1]).length;return '<button class="row" data-act="sheet:client:'+c.id+'"><span class="ri ri-c">'+cIcon(c)+'</span><span class="rb"><span class="rt">'+esc(c.name)+'</span><span class="rs">'+esc(c.kind||'Client')+'</span></span><span class="rv">'+(o?plural(o,'tâche'):'À jour')+'</span>'+chev()+'</button>'}
function bookCard(b){const pct=b.pages?Math.round(b.page/b.pages*100):0;
 return '<button class="bk" data-act="reader:'+b.id+'">'+bcov(b,'bkc')+'<span class="bkb"><span class="ck">Reprendre la lecture</span><span class="bkt">'+esc(b.title)+'</span><span class="bks">'+esc(b.author)+' · page '+b.page+' sur '+b.pages+'</span><span class="bkp">'+pbar(pct)+'<span>'+pct+' %</span></span></span></button>'}

/* ========== ÉCRANS ========== */
function render(){renderHome();renderJour();renderClients();renderFocus();renderIdees();renderShoots();if(!(document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.shoot))renderShoot();renderNews();renderMoi();renderBiblio();renderCarnet();renderInstall();renderSync();renderTabs();if(curScreen==='ideaview'&&typeof renderIdeaView==='function')renderIdeaView();}

function renderTabs(){const el=document.getElementById('tabs');
 if(MAC){const p=S.profile,dp=dayProgress();// app Mac : barre latérale (profil, recherche, créer, espaces, synchro)
  el.innerHTML='<button class="sws" data-act="go:moi" data-tab="moi" title="Moi"><span class="av">'+esc(initial(p.name))+'</span><span class="tl"><b>'+esc(p.name)+'</b><small>'+esc(p.role||'Mon espace')+'</small></span></button>'+
   '<button class="sbs" data-act="search" title="Rechercher (⌘K)">'+svg('search',16)+'<span>Rechercher</span><kbd>⌘K</kbd></button>'+
   '<button class="sbn" data-act="addmenu" title="Créer">'+svg('add',16)+'Nouveau</button>'+
   '<div class="ssec">Espace</div>'+['home','jour','focus','shoots','idees','news','clients','biblio','carnet'].map(k=>'<button class="tab" data-act="go:'+k+'" data-tab="'+k+'" title="'+esc(PAGE[k][1])+'"><span class="ib">'+svg(PAGE[k][0],18)+'</span><span class="tl">'+esc(PAGE[k][1])+'</span>'+
    (k==='jour'&&dp.total?'<span class="cnt">'+dp.done+'/'+dp.total+'</span>':k==='idees'?'<span class="cnt">'+S.ideas.length+'</span>':k==='shoots'&&upShoots().length?'<span class="cnt">'+upShoots().length+'</span>':'')+'</button>').join('')+
   '<div class="sgap"></div><button class="tab" data-act="go:sync" data-tab="sync" title="Synchro"><span class="ib">'+svg('sync',18)+'</span><span class="tl">Synchro</span><span class="cnt">'+esc(syShort())+'</span></button>';
  syncTabs();return}
 const tabs=[['home','home','Accueil'],['jour','cal','Planning'],['focus','focus','Focus'],['studio','clap','Studio'],['news','news','News']];
 el.innerHTML='<div class="tbar">'+tabs.map(t=>'<button class="tab" data-act="tab:'+t[0]+'" data-tab="'+t[0]+'" aria-label="'+t[2]+'">'+svg(t[1],24)+'</button>').join('')+'</div>'+
  '<button class="fab" data-act="addmenu" aria-label="Créer">'+svg('add',26)+'</button>';
 syncTabs();}
function syncTabs(){const cur=curScreen;let active=cur;if(MAC){if(cur==='install')active='moi';else if(cur==='shoot')active='shoots'}else{if(!TABS.includes(cur)&&cur!=='shoot')active=lastTab;if(active==='shoots'||active==='idees'||active==='shoot')active='studio'}
 document.querySelectorAll('.tab,.sws').forEach(e=>e.classList.toggle('on',e.dataset.tab===active));
 if(!MAC)return;const tb=document.getElementById('topbar');if(!tb)return;const last=SY&&SY.key?syLastOk():0;
 const par=cur==='install'?'Moi':cur==='shoot'?'Tournages':'',csh=cur==='shoot'&&curShoot&&shootOf(curShoot);
 tb.innerHTML='<div class="crumbs">'+(par?'<span class="crumb">'+par+'</span><span class="csep">'+svg('caret',12)+'</span>':'')+'<span class="crumb on">'+esc(csh?csh.title:(PAGE[cur]||PAGE.home)[1])+'</span></div>'+
  (SY&&SY.key?'<div class="tbr"><i class="dot'+(last&&Date.now()-last<864e5?' ok':'')+'"></i>'+(last?'Synchronisé '+esc(syAgo(last)):'En attente de l\'iPhone')+'</div>':'');}

let homeFilter='todo';
function renderHome(){const p=S.profile,dp=dayProgress(),st=streakDays(),eve=isEve(),ed=expiryDays();eveState=eve;
 const tasks=todayTasks().sort(byBlock),next=tasks.find(t=>!t.done),rbook=S.books.find(b=>b.status==='reading');
 const w=weekMins(),ti=todayIdx(),wtot=w.reduce((a,b)=>a+b,0),synced=SY&&SY.key&&syLastOk()&&Date.now()-syLastOk()<864e5;
 let h='<div class="hello"><div class="hl"><span class="kick">'+esc(dateLine())+'</span></div>'+
  (MAC?'':'<button class="circ" data-act="go:sync" aria-label="Synchro">'+svg('sync',19)+(SY&&SY.key?'<i class="sdot'+(synced?' ok':'')+'"></i>':'')+'</button><button class="av" data-act="go:moi" aria-label="Moi">'+esc(initial(p.name))+'</button>')+'</div>';
 const t2=!dp.total?'pose ton premier bloc.':dp.done===dp.total?'journée bouclée, bravo.':dp.done===0?(eve?'il reste du temps.':'on attaque ?'):'garde le cap.';
 h+='<h1 class="htitle">'+esc(hello())+' '+esc(p.name)+',<br><span>'+t2+'</span></h1>';
 if(!MAC)h+='<button class="search" data-act="search"><span class="si">'+svg('search',19)+'</span><span class="sp">Rechercher une tâche, une idée…</span><span class="sf">'+svg('sliders',18)+'</span></button>';
 if(isNative&&ed!==null&&ed<=2)h+='<button class="callout k k-red" data-act="go:install"><span class="ce">'+svg('bell',18)+'</span><span class="cb"><span class="ct">Me expire '+(ed<=0?'aujourd\'hui':ed===1?'demain':'dans '+ed+' jours')+'</span><span class="cs">Re-signe-la avec Sideloadly depuis ton Mac : 2 minutes, tes données restent.</span></span></button>';
 const hero='<div class="hero dark" data-act="go:jour" role="button">'+waves()+
  '<div class="hx"><div class="hl2"><span class="hk">Ta journée</span><span class="hbig">'+dp.done+'<small>/'+dp.total+'</small></span><span class="hs">'+(!dp.total?'Aucun bloc prévu':dp.done===dp.total?'Tous tes blocs sont bouclés':'blocs bouclés'+(next&&next.block?' · prochain à '+esc(next.block):''))+'</span></div>'+
  ring(dp.total?dp.done/dp.total:0,78,2.5,'<b>'+dp.pct+'<small>%</small></b>','hot')+'</div>'+
  '<div class="hf">'+(next?'<button class="btn light sm" data-act="startfocus:'+next.id+'">'+svg('playf',13)+'Lancer le focus</button>':'<button class="btn light sm" data-act="addtask">'+svg('add',15)+'Nouveau bloc</button>')+
  '<span class="hst"><span>'+svg('clock',15)+esc(fmtMin(S.focus.todayMin))+'</span><span>'+svg('fire',15)+st+' j</span></span></div></div>';
 const todo=tasks.filter(t=>!t.done),done=tasks.filter(t=>t.done),shown=homeFilter==='done'?done:todo,lim=MAC?6:4;
 const tk=sec('Tâches du jour','Planning','go:jour')+chips([['todo','À faire',todo.length],['done','Faites',done.length]],homeFilter,'homefilter')+
  '<div class="tlist">'+(shown.length?shown.slice(0,lim).map(taskCard).join(''):'<div class="emptyc">'+(homeFilter==='done'?'Rien de coché pour l\'instant.':dp.total?'Tout est fait. Prends du recul, ou lis 20 minutes.':'Aucun bloc aujourd\'hui.')+'</div>')+
  (shown.length>lim?'<button class="more" data-act="go:jour">'+plural(shown.length-lim,'autre')+' dans le planning'+svg('caret',14)+'</button>':'')+'</div>'+addLine('addtask','Nouveau bloc');
 const wk='<div class="card wk" data-act="sheet:focus" role="button"><div class="wkl"><span class="ck">Focus · cette semaine</span><span class="wkv">'+esc(fmtMin(wtot))+'</span><span class="wks">'+(S.focus.todayMin?esc(fmtMin(S.focus.todayMin))+' aujourd\'hui':'Rien encore aujourd\'hui')+'</span>'+
  '<button class="btn pri sm" data-act="startfocus'+(next?':'+next.id:'')+'">'+svg('playf',12)+'Lancer</button></div>'+dotsHTML(w,ti)+'</div>';
 const cl=sec('Clients','Tout voir','go:clients',S.clients.length)+(MAC?'<div class="list">'+S.clients.slice(0,5).map(clientRow).join('')+'</div>':
  '<div class="carousel">'+S.clients.map((c,i)=>clientCard(c,i===0)).join('')+'<button class="ccard add" data-act="addclient">'+svg('add',22)+'<span>Nouveau client</span></button></div>');
 const lec=sec('Lecture','Bibliothèque','go:biblio')+(rbook?bookCard(rbook):addLine('go:biblio','Choisir un livre'));
 const nsh=upShoots().find(s=>dnum(s.date)<=dnum(addDays(todayKey(),14))),shs=nsh?sec('Prochain tournage','Tournages','go:shoots')+shootCard(nsh):'';
 h+=MAC?'<div class="dash"><div class="dcol">'+hero+tk+'</div><div class="dcol">'+wk+shs+cl+lec+'</div></div>':hero+tk+shs+wk+cl+lec;
 document.getElementById('sc-home').innerHTML=wrap(h);trendsSlide();
}

// Planning : la semaine en pastilles, la journée en frise (le bloc en cours en carte sombre)
let planDate=null,planFilter='all',calYM=null;
const PERIODS=['Matin','Après-midi','Soir','Sans horaire'];
function periodOf(b){const m=minsOf(b);return m==null?3:m<720?0:m<1080?1:2}
function weekDates(){const t=new Date(),off=(t.getDay()+6)%7;return Array.from({length:7},(_,i)=>new Date(t.getFullYear(),t.getMonth(),t.getDate()-off+i))}
function dayLine(d){return cap1(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}
// avancement d'une tache : ses etapes cochees ; sans etapes, 0 ou 100 %
function taskPct(t){const st=(t&&t.steps)||[];if(st.length)return Math.round(st.filter(s=>s[1]).length/st.length*100);return t&&t.done?100:0}
// carte de la frise : nom, breve description, barre de finition en %, bouton de detail
function tlItem(t,cur){const rel=t.done||tDate(t)!==todayKey()?'':relTime(t.block),lt=t.late&&!t.done?'<span class="late">reporte</span>':'';
 const node='<button class="node'+(t.done?' on':'')+(justToggled===t.id?' pop':'')+'" data-act="toggletask:'+t.id+'" aria-label="'+(t.done?'Remettre a faire':'Marquer comme fait')+'">'+(t.done?svg('check',12):'')+'</button>';
 const pct=taskPct(t);
 const sub=(t.client?clientDot(t.client)+esc(t.client):'Perso')+(rel?'<span class="sep">·</span>'+rel:'')+lt+(t.runAt?'<span class="runchip">'+svg('clock',11)+'en cours</span>':'');
 const desc=t.desc?'<span class="tkc-d">'+esc(t.desc)+'</span>':'';
 const foot='<span class="tkc-f">'+pbar(pct)+'<span class="tkc-p">'+pct+'<small>%</small></span><span class="tkc-go" aria-hidden="true">'+svg('caret',14)+'</span></span>';
 const acts=cur?'<span class="tkc-a"><button class="btn light sm" data-act="startfocus:'+t.id+'">'+svg('playf',12)+'Lancer le focus</button><button class="sq" data-act="toggletask:'+t.id+'" aria-label="Marquer comme fait">'+svg('check',17)+'</button></span>':'';
 const c='<div class="tkc'+(cur?' cur dark':'')+(t.done?' done':'')+'" data-act="sheet:task:'+t.id+'" role="button">'+(cur?waves():'')+
  '<span class="tkc-t">'+esc(t.title)+'</span><span class="tkc-s">'+sub+'</span>'+desc+foot+acts+'</div>';
 return '<div class="tli'+(t.done?' done':'')+(cur?' cur':'')+'"><span class="tlh">'+esc(t.block||'')+'</span><span class="tlr">'+node+'</span>'+c+'</div>'}
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function weekOf(k){const d=kd(k),off=(d.getDay()+6)%7;return Array.from({length:7},(_,i)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()-off+i))}
function dayHas(k){return S.tasks.some(t=>tDate(t)===k)||(dnum(k)<=dnum(todayKey())&&((S.focus.log||{})[k]||0)>0)}
function kcolOf(t){const c=t.client&&clientOf(t.client);return c?ncol(c.color):'ink'}
// points sous les jours du calendrier : une couleur par client (3 max), atténués si tout est fait
function calDots(k){const ts=tasksOn(k).sort(byBlock);if(!ts.length)return'';const cols=[];ts.forEach(t=>{const c=kcolOf(t);if(cols.length<3&&!cols.includes(c))cols.push(c)});
 return '<i class="cdts'+(ts.every(t=>t.done)?' done':'')+'">'+cols.map(c=>'<i class="k-'+c+'"></i>').join('')+'</i>'}
function calHTML(sel){const tk=todayKey(),sd=kd(sel),ym=calYM||[sd.getFullYear(),sd.getMonth()],y=ym[0],m=ym[1];
 const off=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate(),cells=Math.ceil((off+dim)/7)*7;
 let g='';for(let i=0;i<cells;i++){const d=new Date(y,m,1-off+i),k=dayKey(d),out=d.getMonth()!==m;
  g+='<button class="cd'+(out?' out':'')+(k===sel?' on':'')+(k===tk?' today':'')+(dnum(k)<dnum(tk)?' past':'')+'" data-act="calday:'+k+'" aria-label="'+esc(dayLine(d))+'"><span>'+d.getDate()+'</span>'+(out?'':calDots(k))+'</button>'}
 const n=S.tasks.filter(t=>{if(t.done)return false;const d=kd(tDate(t));return d.getFullYear()===y&&d.getMonth()===m}).length;
 return '<div class="card cal"><div class="calh"><div class="calt"><b>'+cap1(MOIS[m])+' '+y+'</b><span>'+(n?plural(n,'bloc')+' à faire':'Rien de prévu')+'</span></div>'+
  '<span class="caln"><button class="circ" data-act="calm:-1" aria-label="Mois précédent">'+svg('back',17)+'</button><button class="circ" data-act="calm:1" aria-label="Mois suivant">'+svg('caret',17)+'</button></span></div>'+
  '<div class="calw">'+['L','M','M','J','V','S','D'].map(x=>'<span>'+x+'</span>').join('')+'</div><div class="calg">'+g+'</div></div>'}
// les prochains jours qui ont des blocs, groupés par date
function upcomingHTML(){const tk=todayKey(),tn=dnum(tk),by={};
 S.tasks.forEach(t=>{const k=tDate(t);if(!t.done&&dnum(k)>tn)(by[k]=by[k]||[]).push(t)});
 const keys=Object.keys(by).sort((a,b)=>dnum(a)-dnum(b)).slice(0,5);
 if(!keys.length)return '<div class="emptyc">Rien de prévu les prochains jours. Touche une date du calendrier pour y poser un bloc.</div>';
 return '<div class="agd">'+keys.map(k=>'<div class="agg"><button class="agh" data-act="calday:'+k+'"><b>'+esc(k===addDays(tk,1)?'Demain':dayLine(kd(k)))+'</b><span>'+plural(by[k].length,'bloc')+'</span></button>'+
  by[k].sort(byBlock).map(t=>'<button class="agi" data-act="sheet:task:'+t.id+'"><span class="agn k-'+kcolOf(t)+'"></span><span class="agc"><span class="agt">'+esc(t.title)+'</span><span class="ags">'+(t.block?esc(t.block):'Sans horaire')+'<span class="sep">·</span>'+(t.client?esc(t.client):'Perso')+'</span></span>'+chev()+'</button>').join('')+'</div>').join('')+'</div>'}
function planSide(sel){const pk=S.parking.filter(p=>!p.done).length;
 return calHTML(sel)+sec('À venir')+upcomingHTML()+
 '<button class="card tool" data-act="park"><span class="kic k-orange">'+svg('bolt',18)+'</span><span class="tb"><b>Parking à distractions</b><span>'+(pk?plural(pk,'note')+' en attente':'Note ce qui t\'interrompt')+'</span></span>'+svg('caret',16)+'</button>'}
function renderJour(){if(planView==='matrix'){renderMatrix();return}if(planView==='kanban'){renderKanban();return}const tk=todayKey(),sel=planDate||tk,isT=sel===tk,past=dnum(sel)<dnum(tk);
 const all=tasksOn(sel).sort(byBlock),nd=all.filter(t=>!t.done).length,dp=dayProgress(),DW=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
 let h='<div class="phead"><div class="phb"><span class="kick">'+esc(dayLine(kd(sel)))+'</span><h1 class="ptitle">'+esc(relDay(sel))+'</h1></div>'+
  (isT?ring(dp.total?dp.done/dp.total:0,54,2,'<b>'+dp.done+'</b><small>sur '+dp.total+'</small>'):'<button class="btn light sm tday" data-act="planday:'+tk+'">'+svg('undo',14)+'Aujourd\'hui</button>')+'</div>';
 const wk='<div class="week">'+weekOf(sel).map(d=>{const k=dayKey(d);return '<button class="day'+(k===sel?' on':'')+(k===tk?' today':'')+'" data-act="planday:'+k+'" aria-label="'+esc(dayLine(d))+'"><span class="dw">'+DW[(d.getDay()+6)%7]+'</span><span class="dn">'+d.getDate()+'</span><i'+(dayHas(k)?' class="has"':'')+'></i></button>'}).join('')+'</div>';
 const frise=list=>{const cur=isT?all.find(t=>!t.done):null;let lastP=-1,r='<div class="tl">';list.forEach(t=>{const p=periodOf(t.block);if(p!==lastP){r+='<div class="tlp"><span></span><span class="tlr"></span><span class="tlpl">'+PERIODS[p]+'</span></div>';lastP=p}r+=tlItem(t,!!cur&&t.id===cur.id)});return r+'</div>'};
 let m='';
 if(past){const ses=statSum('s',sel),rd=statSum('r',sel),fm=(S.focus.log||{})[sel]||0;
  m+='<div class="card"><span class="ck">Ce jour-là</span><div class="tiles">'+tile('clock',fmtMin(fm),'de focus')+tile('check',''+ses,ses>1?'sessions':'session')+tile('book',rd+' min','de lecture')+'</div></div>';
  m+=sec('Blocs de la journée',null,null,all.length||null)+(all.length?frise(all):'<div class="emptyc">Aucun bloc noté ce jour-là.</div>');
 }else{const list=isT?(planFilter==='todo'?all.filter(t=>!t.done):planFilter==='done'?all.filter(t=>t.done):all):all;
  if(isT)m+=chips([['all','Tout',all.length],['todo','À faire',nd],['done','Faits',all.length-nd]],planFilter,'planfilter');
  m+=list.length?frise(list):'<div class="emptyc">'+(isT?(planFilter==='done'?'Aucun bloc coché pour l\'instant.':planFilter==='todo'?'Tout est fait pour aujourd\'hui.':'Aucun bloc prévu aujourd\'hui.'):'Rien de prévu '+esc(shortDay(sel))+' pour l\'instant.')+'</div>';
  m+=addLine('addtask:'+sel,isT?'Ajouter un bloc':'Ajouter un bloc '+(sel===addDays(tk,1)?'demain':'le '+kd(sel).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})));
 }
 h+=MAC?'<div class="pgrid"><div class="pmain">'+wk+m+'</div><aside class="pside">'+planSide(sel)+'</aside></div>':wk+m+sec('Calendrier')+calHTML(sel)+sec('À venir')+upcomingHTML();
 document.getElementById('sc-jour').innerHTML=wrap(h);
 const ph=document.querySelector('#sc-jour .phead');if(ph)ph.insertAdjacentHTML('afterend',planSwitch());
}

function renderClients(){const cl=S.clients,open=cl.reduce((a,c)=>a+c.checks.filter(x=>!x[1]).length,0);
 const nb='<button class="btn pri sm" data-act="addclient">'+svg('add',15)+'Nouveau</button>';
 let h=backTo('home',nb)+pageHead('clients',plural(cl.length,'client')+' · '+plural(open,'tâche')+' à faire',MAC?nb:'');
 h+='<div class="cgrid">'+cl.map(c=>{const d=c.checks.filter(x=>x[1]).length,t=c.checks.length,nx=c.checks.find(x=>!x[1]);
  return '<button class="clc" data-act="sheet:client:'+c.id+'"><span class="clh">'+cIcon(c,'lg')+'<span class="clb"><span class="cln">'+esc(c.name)+'</span><span class="clk">'+esc(c.kind||'Client')+'</span></span>'+(c.priority?'<span class="prio">Priorité</span>':'')+'</span>'+
   '<span class="clp">'+pbar(t?d/t*100:0)+'<span>'+d+'/'+t+'</span></span>'+(nx?'<span class="cnx">'+svg('caret',14)+esc(nx[0])+'</span>':'<span class="cnx ok">'+svg('check',14)+'À jour</span>')+'</button>'}).join('')+
  '</div>'+addLine('addclient','Nouveau client');
 document.getElementById('sc-clients').innerHTML=wrap(h);
}

function renderFocus(){const w=weekMins(),ti=todayIdx(),tot=w.reduce((a,b)=>a+b,0),pk=S.parking.filter(p=>!p.done).length,next=todayTasks().filter(t=>!t.done).sort(byBlock)[0];
 let h=pageHead('focus','Une tâche à la fois. Le minuteur continue même écran verrouillé.');
 h+='<div class="fhero dark">'+waves()+'<div class="fl2"><span class="hk">Session de focus</span><span class="ftime">'+S.profile.focusMin+':00</span><span class="hs">'+(next?'Prochain bloc : '+esc(next.title):'Choisis une tâche, et lance-toi.')+'</span></div>'+
  '<span class="hf"><button class="btn hot" data-act="startfocus'+(next?':'+next.id:'')+'">'+svg('playf',14)+'Démarrer</button><button class="btn glassb" data-act="editfocus">'+svg('clock',16)+'Durée</button></span></div>';
 h+='<div class="tiles">'+tile('clock',fmtMin(S.focus.todayMin),'aujourd\'hui','sheet:focus')+tile('check',''+S.focus.sessions,S.focus.sessions>1?'sessions':'session','sheet:focus')+tile('fire',streakDays()+' j','de série','sheet:bilan')+'</div>';
 h+=sec('Cette semaine')+'<div class="card" data-act="sheet:focus" role="button"><div class="wbh"><b>'+esc(fmtMin(tot))+'</b><span>de focus · '+w.filter(v=>v>0).length+'/7 jours actifs</span></div>'+capsBars(w,ti)+'</div>';
 h+=sec('Outils')+'<div class="tools"><button class="card tool" data-act="decompose"><span class="kic k-purple">'+svg('magic',19)+'</span><span class="tb"><b>Décomposer</b><span>Des étapes courtes pour enfin commencer</span></span></button>'+
  '<button class="card tool" data-act="park"><span class="kic k-orange">'+svg('bolt',19)+'</span><span class="tb"><b>Parking'+(pk?' · '+pk:'')+'</b><span>Note ce qui t\'interrompt, sans le suivre</span></span></button></div>';
 document.getElementById('sc-focus').innerHTML=wrap(h);sessionsBlock();
}

const IDEA_KIND={reel:['play','Reel','purple'],note:['note','Note','yellow'],plan:['flag','Plan','green'],read:['book','À lire','blue']};
let ideaFilter='tout';
function ideaCard(i){const k=IDEA_KIND[i.kind]||IDEA_KIND.note;const act=i.kind==='read'?'readidea:'+i.id:(i.url?'openurl:'+i.id:'');const t=act?'button':'div';
 return '<'+t+' class="icard"'+(act?' data-act="'+act+'"':'')+'><span class="kic k-'+k[2]+'">'+svg(k[0],19)+'</span><span class="ib2"><span class="it">'+esc(i.title)+'</span>'+(i.sub?'<span class="is">'+esc(i.sub)+'</span>':'')+'</span>'+(i.kind==='read'&&i.done?tag('Lu','green'):tag(k[1],k[2]))+'</'+t+'>'}
/* ========== TOURNAGES ========== */
// Rangés dans le profil : ils se synchronisent aussi avec une app pas encore mise à jour (rien ne se perd).
const KIT_DEF=['Caméra','Objectifs','Batteries chargées','Cartes mémoire vidées','Micro-cravate','Micro + bonnette','Trépied','Gimbal','Lumière LED','Réflecteur','Disque dur','Câbles et chargeurs'];
function shoots(){const p=S.profile;if(!Array.isArray(p.shoots))p.shoots=[];return p.shoots}
function kit(){const p=S.profile;if(!Array.isArray(p.kit))p.kit=KIT_DEF.slice();return p.kit}
function shootOf(id){return shoots().find(x=>x&&x.id===id)}
function fval(id){const e=document.getElementById(id);return e?e.value.trim():''}
let curShoot=null,shootTab='matos',studioLast='shoots',popKey=null,shootT=null;
function shootStats(s){const g=s.gear||[],sh=s.shots||[],txt=(s.script||'').trim();
 return{gd:g.filter(x=>x[1]).length,gt:g.length,sd:sh.filter(x=>x[1]).length,st:sh.length,words:txt?txt.split(/\s+/).length:0}}
function shootState(s){if(s.status==='shot')return['Tourné','gray'];const st=shootStats(s);if(dnum(s.date)<dnum(todayKey()))return['Date passée','gray'];return st.gt&&st.gd===st.gt?['Prêt','green']:['À préparer','orange']}
function inDays(k){const n=Math.round((kd(k)-kd(todayKey()))/864e5);return n===0?'aujourd\'hui':n===1?'demain':n>1?'dans '+n+' jours':n===-1?'hier':'il y a '+(-n)+' jours'}
function mss(w){const n=Math.max(1,Math.round(w/140*60));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function fmtSec(n){n=Math.max(0,Math.round(n));const m=Math.floor(n/60),s=n%60;return m?m+' min'+(s?' '+String(s).padStart(2,'0'):''):s+' s'}
function dateTile(k,dark){const d=kd(k),f=o=>d.toLocaleDateString('fr-FR',o).replace('.','');
 return '<span class="dtile'+(dark?' on':'')+'"><small>'+esc(f({weekday:'short'}))+'</small><b>'+d.getDate()+'</b><small>'+esc(f({month:'short'}))+'</small></span>'}
function upShoots(){const tn=dnum(todayKey());return shoots().filter(s=>s.status!=='shot'&&dnum(s.date)>=tn).sort((a,b)=>dnum(a.date)-dnum(b.date)||(minsOf(a.time)||0)-(minsOf(b.time)||0))}
function pastShoots(){const tn=dnum(todayKey());return shoots().filter(s=>s.status==='shot'||dnum(s.date)<tn).sort((a,b)=>dnum(b.date)-dnum(a.date))}
function shootSub(s){return [s.client||'Perso',s.time,s.place].filter(Boolean).map(esc).join(' · ')}
function shootMeters(s,dark){const st=shootStats(s),m=(ic,l,a,b)=>'<span class="smt"><span class="smh">'+svg(ic,13)+'<span class="sml">'+l+'</span><b>'+(b?a+'/'+b:'—')+'</b></span><i class="smb"><i style="width:'+(b?Math.round(a/b*100):0)+'%"></i></i></span>';
 return '<span class="smeters'+(dark?' dk':'')+'">'+m('box','Matos',st.gd,st.gt)+m('list','Plans',st.sd,st.st)+
  '<span class="smt"><span class="smh">'+svg('doc',13)+'<span class="sml">Script</span><b>'+(st.words?mss(st.words):'—')+'</b></span><i class="smb"><i style="width:'+(st.words?100:0)+'%"></i></i></span></span>'}
function shootHero(s){return '<div class="shero dark" data-act="shoot:'+s.id+'" role="button">'+waves()+
 '<div class="shx">'+dateTile(s.date,true)+'<div class="shb"><span class="hk">Prochain tournage · '+esc(inDays(s.date))+'</span><span class="sht">'+esc(s.title)+'</span><span class="shs">'+shootSub(s)+'</span></div></div>'+shootMeters(s,true)+
 '<div class="hf"><button class="btn light sm" data-act="shoot:'+s.id+'">'+svg('clap',15)+'Préparer</button><button class="btn glassb sm" data-act="shootgear:'+s.id+'">'+svg('box',15)+'Checker le matos</button></div></div>'}
function shootCard(s){const st=shootState(s);return '<button class="scard" data-act="shoot:'+s.id+'">'+dateTile(s.date)+'<span class="scb"><span class="sctop"><span class="sct">'+esc(s.title)+'</span>'+tag(st[0],st[1])+'</span><span class="scs">'+esc(cap1(inDays(s.date)))+' · '+shootSub(s)+'</span>'+shootMeters(s)+'</span></button>'}
function studioSeg(cur){return MAC?'':'<div class="seg2"><button class="'+(cur==='shoots'?'on':'')+'" data-act="studio:shoots">'+svg('clap',16)+'Tournages</button><button class="'+(cur==='idees'?'on':'')+'" data-act="studio:idees">'+svg('idees',16)+'Idées</button></div>'}
function renderShoots(){const el=document.getElementById('sc-shoots');if(!el)return;const up=upShoots(),past=pastShoots(),k=kit();
 const nb='<button class="btn pri'+(MAC?'':' sm')+'" data-act="shootadd">'+svg('add',15)+(MAC?'Nouveau tournage':'Nouveau')+'</button>';
 let h=studioSeg('shoots')+pageHead('shoots','Matos, script et plans\u00a0: tout est prêt le jour\u00a0J.',nb);
 if(up.length){h+=shootHero(up[0]);if(up.length>1)h+=sec('À venir',null,null,up.length-1)+'<div class="slist">'+up.slice(1).map(shootCard).join('')+'</div>'}
 else h+='<div class="emptyc">Aucun tournage prévu. Crées-en un\u00a0: ton matos de base est déjà prêt à cocher.</div>';
 h+=addLine('shootadd','Nouveau tournage');
 h+=sec('Mon kit')+'<div class="list"><button class="row" data-act="kitedit"><span class="ri k-blue">'+svg('box',17)+'</span><span class="rb"><span class="rt">Matos de base</span><span class="rs">'+plural(k.length,'élément')+' · ajouté à chaque nouveau tournage</span></span>'+chev()+'</button></div>';
 if(past.length)h+=sec('Tournages passés',null,null,past.length)+'<div class="list">'+past.slice(0,10).map(s=>{const st=shootState(s);return '<button class="row" data-act="shoot:'+s.id+'"><span class="ri">'+svg('clap',17)+'</span><span class="rb"><span class="rt">'+esc(s.title)+'</span><span class="rs">'+esc(cap1(shortDay(s.date)))+' · '+esc(s.client||'Perso')+'</span></span>'+tag(st[0],st[1])+chev()+'</button>'}).join('')+'</div>';
 el.innerHTML=wrap(h)}
function itemRow(text,on,ta,da,pop,num){return '<div class="irow'+(on?' on':'')+'"><button class="ibt" data-act="'+ta+'"><span class="chk'+(on?' on':'')+(pop?' pop':'')+'">'+svg('check',13)+'</span>'+(num?'<span class="inum">'+num+'</span>':'')+'<span class="tt">'+esc(text)+'</span></button><button class="ix" data-act="'+da+'" aria-label="Retirer">'+svg('close',14)+'</button></div>'}
// étapes d'une tâche + barre de progression (ex. 2/4 = 50%)
function taskStepsHTML(t){const st=t.steps||[],tt=st.length,dn=st.filter(s=>s[1]).length,pct=tt?Math.round(dn/tt*100):0;
 return '<div class="h">Étapes'+(tt?'<span class="n">'+dn+'/'+tt+'</span>':'')+'</div>'+
  (tt?'<div class="stepprog"><span class="stepp-l">'+pct+'% fait</span>'+pbar(pct)+'</div>':'')+
  (tt?'<div class="todos">'+st.map((s,i)=>itemRow(s[0],s[1],'togglestep:'+t.id+':'+i,'delstep:'+t.id+':'+i,justToggled==='st'+t.id+':'+i)).join('')+'</div>':'')+
  '<div class="iadd"><input class="field" id="ca-step" data-cadd="step:'+t.id+'" placeholder="Ajouter une étape" autocomplete="off"><button class="btn pri" data-act="cadd:step:'+t.id+'" aria-label="Ajouter">'+svg('add',17)+'</button></div>'}
function addInline(kind,id,ph){return '<div class="iadd"><input class="field" id="ia-'+kind+'" data-add="'+kind+':'+id+'" placeholder="'+esc(ph)+'" enterkeyhint="done" autocomplete="off"><button class="btn pri" data-act="sadd:'+kind+':'+id+'" aria-label="Ajouter">'+svg('add',17)+'</button></div>'}
function autoGrow(t){if(!t||!t.offsetParent)return;t.style.height='auto';t.style.height=Math.max(t.scrollHeight+2,t.classList.contains('script')?220:140)+'px'}
function renderShoot(){const el=document.getElementById('sc-shoot');if(!el)return;const s=curShoot&&shootOf(curShoot);
 if(!s){el.innerHTML=wrap(backTo('shoots')+'<div class="emptyc" style="margin-top:20px">Ce tournage n\'existe plus.</div>');return}
 const st=shootStats(s),state=shootState(s),ed='shootedit:'+s.id,mu=t=>'<span class="mut">'+t+'</span>';
 let h=backTo('shoots','<button class="circ" data-act="shootmore:'+s.id+'" aria-label="Options">'+svg('dots',20)+'</button>');
 h+='<div class="phead"><div class="phb"><span class="kick">Tournage · '+esc(cap1(shortDay(s.date)))+(s.time?' · '+esc(s.time):'')+'</span><h1 class="ptitle">'+esc(s.title)+'</h1><div class="tags">'+(s.client?clientTag(s.client):tag('Perso','gray'))+tag(state[0],state[1])+'</div></div>'+
  (MAC?'<button class="btn light" data-act="shootmore:'+s.id+'">'+svg('dots',16)+'Options</button>':'')+'</div>';
 const props='<div class="props sprops">'+prop('cal','Date',esc(cap1(kd(s.date).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})))+' '+mu('· '+esc(inDays(s.date))),ed)+prop('clock','Heure',s.time?esc(s.time):mu('À définir'),ed)+prop('pin','Lieu',s.place?esc(s.place):mu('À définir'),ed)+prop('clients','Contact',s.contact?esc(s.contact):mu('Ajouter'),ed)+'</div>';
 const gear=gearBox(s);
 const shots='<div class="sbox" id="s-plans"><div class="ssh"><div><b>Plans à filmer</b><span>'+(st.st?st.sd+' sur '+st.st+' filmés':'Ta shot-list\u00a0: ce qu\'il faut filmer, dans l\'ordre')+'</span></div></div>'+
  (st.st?'<div class="todos">'+(s.shots||[]).map((x,i)=>itemRow(x[0],x[1],'ss:'+s.id+':'+i,'ssx:'+s.id+':'+i,popKey==='s'+i,i+1)).join('')+'</div>':'')+
  addInline('s',s.id,'Ex. Plan large de l\'atelier')+'</div>';
 const secs=Math.round(st.words/140*60);
 const script='<div class="sbox" id="s-script"><div class="ssh"><div><b>Script</b><span id="swc">'+(st.words?plural(st.words,'mot')+' · ≈ '+fmtSec(secs)+' à voix haute':'Voix off, questions d\'interview, texte face caméra')+'</span></div>'+
  '<button class="btn pri sm" data-act="prompter:'+s.id+'"'+(st.words?'':' disabled')+'>'+svg('playf',12)+'Prompteur</button></div>'+
  '<textarea class="field script" data-shoot="'+s.id+'" data-k="script" placeholder="Écris ton script ici. Le prompteur le fera défiler pendant que tu filmes.">'+esc(s.script||'')+'</textarea></div>';
 const notes='<div class="sbox" id="s-notes"><div class="ssh"><div><b>Notes</b><span>Accès, tenue, personne à demander, idées…</span></div></div>'+
  '<textarea class="field snotes" data-shoot="'+s.id+'" data-k="notes" placeholder="Code du portail, parking, contact sur place…">'+esc(s.notes||'')+'</textarea></div>';
 if(MAC)h+='<div class="sgrid"><div>'+props+gear+shots+'</div><div>'+script+notes+'</div></div>';
 else{h+=props+'<div class="stabs">'+[['matos','Matos',st.gt?st.gd+'/'+st.gt:''],['plans','Plans',st.st?st.sd+'/'+st.st:''],['script','Script',st.words?'✓':''],['notes','Notes','']].map(t=>'<button class="'+(shootTab===t[0]?'on':'')+'" data-act="shoottab:'+t[0]+'">'+t[1]+(t[2]?'<span class="n">'+t[2]+'</span>':'')+'</button>').join('')+'</div>';
  h+=shootTab==='plans'?shots:shootTab==='script'?script:shootTab==='notes'?notes:gear}
 el.innerHTML=wrap(h);requestAnimationFrame(()=>el.querySelectorAll('textarea[data-shoot]').forEach(autoGrow))}
function openShoot(id,tab){if(!shootOf(id))return;if(curShoot!==id)shootTab='matos';if(tab)shootTab=tab;curShoot=id;renderShoot();if(curScreen==='shoot'){const sc=document.getElementById('sc-shoot');if(sc)sc.scrollTop=0;syncTabs()}else go('shoot');
 requestAnimationFrame(()=>{const el=document.getElementById('sc-shoot');if(!el)return;el.querySelectorAll('textarea[data-shoot]').forEach(autoGrow);
  if(tab&&MAC){const x=document.getElementById('s-'+tab);if(x)x.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'})}})}
// le tournage apparaît aussi dans le planning (un bloc le jour J)
function linkTask(s){let t=s.task&&S.tasks.find(x=>x.id===s.task);if(!t){t={id:uid(),done:false};S.tasks.push(t);s.task=t.id}syncTask(s)}
function syncTask(s){const t=s.task&&S.tasks.find(x=>x.id===s.task);if(!t)return;t.title='Tournage · '+s.title;t.client=s.client||null;t.block=s.time||'';t.date=s.date;t.shoot=s.id;delete t.late}
function shootFields(s){return[{id:'sT',ph:'Ex. Interview du gérant',val:s?s.title:'',label:'Titre'},{id:'sD',val:isoOf(s?s.date:addDays(todayKey(),1)),input:'type="date"',label:'Date'},{id:'sH',val:s?s.time||'':'',input:'type="time"',label:'Heure (optionnel)'},
 {id:'sP',ph:'Ex. Atelier, Ouakam',val:s?s.place||'':'',label:'Lieu (optionnel)'}].concat(s?[{id:'sC',ph:'Ex. Awa · 77 000 00 00',val:s.contact||'',label:'Contact sur place (optionnel)'}]:[])}
function clientSeg(sel){return{label:'Client',options:['Perso'].concat(S.clients.map(c=>c.name)),sel:sel&&clientOf(sel)?sel:'Perso'}}
function openShootAdd(){promptSheet({icon:'clap',eye:'Nouveau tournage',title:'Prépare ton tournage',fields:shootFields(null),seg:clientSeg(null),ok:'Créer le tournage',onok:()=>{
 const t=fval('sT');if(!t){toast('Donne un titre au tournage');return}const cl=segVal('pseg');
 const s={id:uid(),title:t,client:cl&&cl!=='Perso'?cl:null,date:keyOfIso(fval('sD')),time:fval('sH'),place:fval('sP'),contact:'',status:'prep',gear:kit().map(n=>[n,false]),shots:[],script:'',notes:'',created:Date.now()};
 shoots().unshift(s);linkTask(s);save();closeSheet();render();studioLast='shoots';openShoot(s.id);hap('success');toast('Tournage créé · ton kit est prêt à cocher')}})}
function openShootEdit(id){const s=shootOf(id);if(!s)return;promptSheet({icon:'edit',eye:'Modifier le tournage',title:s.title,fields:shootFields(s),seg:clientSeg(s.client),ok:'Enregistrer',onok:()=>{
 const t=fval('sT');if(!t){toast('Donne un titre au tournage');return}const cl=segVal('pseg');
 s.title=t;s.client=cl&&cl!=='Perso'?cl:null;s.date=keyOfIso(fval('sD'));s.time=fval('sH');s.place=fval('sP');s.contact=fval('sC');syncTask(s);save();closeSheet();render();hap('light');toast('Tournage modifié')}})}
function openShootMore(id){const s=shootOf(id);if(!s)return;const t=s.task&&S.tasks.find(x=>x.id===s.task),armed=delArmId==='h'+id&&Date.now()-delArm<4000;
 showSheet(xb()+shHead('clap','Tournage',s.title)+'<div class="list">'+sRow('edit','Modifier les infos','Titre, date, heure, lieu, contact','shootedit:'+id)+
  (t?sRow('cal','Voir dans le planning',cap1(shortDay(tDate(t)))+(t.block?' · '+t.block:''),'planat:'+tDate(t)):sRow('cal','Ajouter au planning','Un bloc le jour du tournage','shoottask:'+id))+
  (s.status==='shot'?sRow('undo','Remettre en préparation','Il revient dans les tournages à venir','shootstatus:'+id+':prep'):sRow('check','Marquer comme tourné','Il passe dans les tournages passés','shootstatus:'+id+':shot'))+
  sRow('clap','Dupliquer','Même matos, mêmes plans, nouvelle date','shootdup:'+id)+'</div>'+
  '<button class="btn light red full" data-act="shootdel:'+id+'">'+svg('trash',16)+(armed?'Toucher encore pour supprimer':'Supprimer le tournage')+'</button>','shootmore')}
function openKit(){const k=kit(),y=open&&curSheetKey==='kit'?sheet.scrollTop:0;showSheet(xb()+shHead('box','Mon kit','Matos de base','Ajouté à chaque nouveau tournage, prêt à cocher.')+
 (k.length?'<div class="todos">'+k.map((n,i)=>'<div class="irow"><span class="ibt"><span class="kdot"></span><span class="tt">'+esc(n)+'</span></span><button class="ix" data-act="kitx:'+i+'" aria-label="Retirer">'+svg('close',14)+'</button></div>').join('')+'</div>':'<div class="emptyc">Ton kit est vide.</div>')+
 addInline('k','kit','Ex. Drone')+'<button class="btn light full" data-act="kitreset" style="margin-top:14px">'+svg('undo',15)+'Remettre le kit par défaut</button>','kit');sheet.scrollTop=y}
function shootAct(cmd,arg){const p=arg.split(':'),id=p[0],i=+p[1],s=shootOf(id);
 switch(cmd){
  case 'shoot':if(open)closeSheet();openShoot(id);return true;
  case 'shootgear':if(open)closeSheet();openShoot(id,'matos');return true;
  case 'shootadd':openShootAdd();return true;
  case 'shootedit':openShootEdit(id);return true;
  case 'shootmore':openShootMore(id);return true;
  case 'shoottab':shootTab=arg;renderShoot();hap('light');return true;
  case 'studio':studioLast=arg;go(arg,'tab');hap('light');return true;
  case 'kitedit':openKit();return true;
  case 'sadd':shootAdd(p[0],p[1]);return true;
  case 'kitx':{const k=kit();if(k[+arg]!=null){k.splice(+arg,1);save();openKit();renderShoots()}return true}
  case 'kitreset':S.profile.kit=KIT_DEF.slice();save();openKit();renderShoots();toast('Kit par défaut remis');return true;
 }
 if(!s)return false;
 switch(cmd){
  case 'sg':case 'ss':{const L=cmd==='sg'?s.gear:s.shots;if(!L||!L[i])return true;L[i][1]=!L[i][1];popKey=(cmd==='sg'?'g':'s')+i;save();renderShoot();renderShoots();renderHome();popKey=null;
   const st=shootStats(s);if(cmd==='sg'&&L[i][1]&&st.gd===st.gt){hap('success');toast('Tout le matos est prêt ✓')}else hap('light');return true}
  case 'sgx':case 'ssx':{const L=cmd==='sgx'?s.gear:s.shots;if(L&&L[i]){L.splice(i,1);save();renderShoot();renderShoots();hap('light')}return true}
  case 'shootreset':(s.gear||[]).forEach(g=>{g[1]=false;g[2]=false});save();renderShoot();renderShoots();toast('Matos décoché\u00a0: prêt pour le prochain check');return true;
  case 'kitload':{s.gear=s.gear||[];const have=new Set(s.gear.map(g=>g[0].toLowerCase()));let n=0;kit().forEach(k=>{if(!have.has(k.toLowerCase())){s.gear.push([k,false]);n++}});save();renderShoot();renderShoots();toast(n?plural(n,'élément')+' ajouté'+(n>1?'s':''):'Tout ton kit est déjà dans la liste');return true}
  case 'shoottask':linkTask(s);save();closeSheet();render();hap('success');toast('Ajouté au planning · '+shortDay(s.date));return true;
  case 'shootstatus':{s.status=p[1]==='shot'?'shot':'prep';gearMode=null;const t=s.task&&S.tasks.find(x=>x.id===s.task);if(t)t.done=s.status==='shot';save();closeSheet();render();renderShoot();hap('success');toast(s.status==='shot'?'Bien joué, c\'est dans la boîte':'Remis en préparation');return true}
  case 'shootdup':{const c=JSON.parse(JSON.stringify(s));c.id=uid();c.title=s.title+' (copie)';c.status='prep';c.task=null;c.date=addDays(todayKey(),1);c.created=Date.now();(c.gear||[]).forEach(g=>{g[1]=false;g[2]=false});(c.shots||[]).forEach(x=>x[1]=false);
   shoots().unshift(c);save();closeSheet();render();openShoot(c.id);toast('Tournage dupliqué\u00a0: change la date');return true}
  case 'shootdel':{if(delArmId!=='h'+id||Date.now()-delArm>4000){delArm=Date.now();delArmId='h'+id;openShootMore(id);hap('warning');setTimeout(()=>{if(delArmId==='h'+id&&open&&curSheetKey==='shootmore'){delArmId=null;openShootMore(id)}},4100);return true}
   delArmId=null;const t=s.task&&S.tasks.find(x=>x.id===s.task);if(t&&!t.done)S.tasks.splice(S.tasks.indexOf(t),1);
   shoots().splice(shoots().indexOf(s),1);save();closeSheet();render();go('shoots','pop');hap('success');toast('Tournage supprimé');return true}
 }
 return false}
function shootAdd(kind,id){const inp=document.getElementById('ia-'+kind);const v=inp?inp.value.trim():'';if(!v){if(inp)inp.focus();return}
 if(kind==='k'){kit().push(v);save();openKit();renderShoots()}
 else{const s=shootOf(id);if(!s)return;const L=kind==='g'?(s.gear=s.gear||[]):(s.shots=s.shots||[]);L.push([v,false]);save();renderShoot();renderShoots()}
 hap('light');const n=document.getElementById('ia-'+kind);if(n)n.focus()}
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||!t||!t.dataset||!t.dataset.add)return;e.preventDefault();e.stopPropagation();const p=t.dataset.add.split(':');shootAdd(p[0],p[1])},true);
// script et notes : enregistrés pendant la frappe (sans redessiner la page, le curseur reste en place)
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.shoot)return;const s=shootOf(t.dataset.shoot);if(!s)return;s[t.dataset.k]=t.value;autoGrow(t);
 if(t.dataset.k==='script'){const w=shootStats(s).words,x=document.getElementById('swc');if(x)x.textContent=w?plural(w,'mot')+' · ≈ '+fmtSec(Math.round(w/140*60))+' à voix haute':'Voix off, questions d\'interview, texte face caméra';const b=document.querySelector('[data-act="prompter:'+s.id+'"]');if(b)b.disabled=!w}
 clearTimeout(shootT);shootT=setTimeout(()=>{save();renderShoots();renderHome()},700)});
document.addEventListener('focusout',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.shoot){clearTimeout(shootT);save();renderShoots()}});

/* ---------- prompteur : le script défile pendant que tu filmes ---------- */
let PR=null;
const PR_SIZES=MAC?[38,48,60]:[28,34,42];
function prSpeedPx(v){return 12+v*9}
function openPrompter(id){const s=shootOf(id);if(!s||!(s.script||'').trim())return;closePrompter();
 const p=S.profile,el=document.createElement('div');el.className='prompter'+(p.prMirror?' mir':'');el.id='prompter';
 const sz=Math.min(PR_SIZES.length-1,Math.max(0,p.prSize==null?1:p.prSize));el.style.setProperty('--prz',PR_SIZES[sz]+'px');
 el.innerHTML='<div class="prs" id="prs"><div class="prt">'+esc(s.script).replace(/\n/g,'<br>')+'</div></div><div class="prl"></div>'+
  '<div class="prc"><button class="circ" data-act="prclose" aria-label="Fermer">'+svg('close',18)+'</button>'+
  '<span class="prsp"><button data-act="prspeed:-1" aria-label="Moins vite">'+svg('minus',16)+'</button><b id="prv"></b><button data-act="prspeed:1" aria-label="Plus vite">'+svg('add',16)+'</button></span>'+
  '<button class="prplay" data-act="prplay" aria-label="Lecture">'+svg('playf',22)+'</button>'+
  '<button class="circ" data-act="prsize" aria-label="Taille du texte">'+svg('text',18)+'</button><button class="circ" data-act="prmirror" aria-label="Miroir">'+svg('mirror',18)+'</button></div>';
 document.body.appendChild(el);document.body.classList.add('pron');
 PR={el,sc:el.querySelector('#prs'),speed:p.prSpeed||(MAC?3:4),size:sz,playing:false,raf:0,last:0,acc:0,lock:null};prLabel();
 PR.sc.addEventListener('click',()=>prPlay());
 try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{if(PR)PR.lock=l;else l.release()}).catch(()=>{})}catch(e){}
 hap('medium')}
function prLabel(){const b=document.getElementById('prv');if(b&&PR)b.textContent='×'+PR.speed;const pl=PR&&PR.el.querySelector('.prplay');if(pl)pl.innerHTML=svg(PR.playing?'pause':'playf',22)}
function prPlay(force){if(!PR)return;PR.playing=force!=null?force:!PR.playing;cancelAnimationFrame(PR.raf);
 if(PR.playing){PR.last=0;const step=t=>{if(!PR||!PR.playing)return;if(PR.last){PR.acc+=prSpeedPx(PR.speed)*(t-PR.last)/1000;const n=Math.floor(PR.acc);if(n){PR.sc.scrollTop+=n;PR.acc-=n}
   if(PR.sc.scrollTop+PR.sc.clientHeight>=PR.sc.scrollHeight-1){prPlay(false);return}}PR.last=t;PR.raf=requestAnimationFrame(step)};PR.raf=requestAnimationFrame(step)}
 prLabel();hap('light')}
function closePrompter(){if(!PR)return;cancelAnimationFrame(PR.raf);try{if(PR.lock)PR.lock.release()}catch(e){}PR.el.remove();PR=null;document.body.classList.remove('pron')}
function prAct(cmd,arg){if(cmd==='prompter'){openPrompter(arg);return true}if(!PR)return false;const p=S.profile;
 switch(cmd){
  case 'prclose':closePrompter();return true;
  case 'prplay':prPlay();return true;
  case 'prspeed':PR.speed=Math.max(1,Math.min(12,PR.speed+(+arg||0)));p.prSpeed=PR.speed;save();prLabel();hap('light');return true;
  case 'prsize':PR.size=(PR.size+1)%PR_SIZES.length;p.prSize=PR.size;save();PR.el.style.setProperty('--prz',PR_SIZES[PR.size]+'px');hap('light');return true;
  case 'prmirror':p.prMirror=!p.prMirror;save();PR.el.classList.toggle('mir',!!p.prMirror);hap('light');return true}
 return false}
document.addEventListener('keydown',e=>{if(!PR)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closePrompter()}
 else if(e.key===' '){e.preventDefault();prPlay()}else if(e.key==='ArrowUp'||e.key==='ArrowRight'){e.preventDefault();prAct('prspeed','1')}else if(e.key==='ArrowDown'||e.key==='ArrowLeft'){e.preventDefault();prAct('prspeed','-1')}},true);


/* ========== NEWS : tes sites, mis en page comme un magazine ========== */
// Les sources (adresses) sont rangées dans le profil et se synchronisent ; les articles restent en cache sur l'appareil.
// Tout le contenu venu des sites est reconstruit en texte échappé (aucun HTML externe n'est injecté tel quel).
function feeds(){const p=S.profile;if(!Array.isArray(p.feeds))p.feeds=[];return p.feeds}
function feedOf(id){if(id&&id.startsWith('tr:'))return{id,title:id.slice(3),url:''};return feeds().find(f=>f&&f.id===id)}
function fhost(f){try{return new URL(f.site||f.url).hostname.replace(/^www\./,'')}catch(e){return ''}}
function fname(f){return f?(f.title||fhost(f)||'Source'):'Source'}
function fcol(f){const c=['orange','blue','green','purple','pink','red','brown','yellow'];let h=7;const s=f?f.id:'';for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return c[Math.abs(h)%c.length]}
function frsp(t){return t?t.replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0'):t}
function nid(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return 'n'+(h>>>0).toString(36)}
let NS=null,NART=null,newsSrc='all',newsBusy=0,newsSig='',newsAdding=false,MG=null;
const NCONTENT=new Map();
function nsLoad(){if(NS)return NS;try{NS=JSON.parse(localStorage.getItem('me-news')||'null')}catch(e){NS=null}
 if(!NS||!Array.isArray(NS.items))NS={items:[],at:{},err:{}};NS.at=NS.at||{};NS.err=NS.err||{};return NS}
function nsSave(){try{localStorage.setItem('me-news',JSON.stringify({items:NS.items.slice(0,240),at:NS.at,err:NS.err}))}catch(e){}}
function artLoad(){if(!NART){try{NART=JSON.parse(localStorage.getItem('me-news-art')||'{}')||{}}catch(e){NART={}}}return NART}
function artSave(id,a){artLoad();NART[id]={blocks:a.blocks,img:a.img||'',au:a.au||'',mins:a.mins||1,at:Date.now()};
 const keep=n=>Object.keys(NART).sort((x,y)=>NART[y].at-NART[x].at).slice(n).forEach(k=>delete NART[k]);keep(24);
 try{localStorage.setItem('me-news-art',JSON.stringify(NART))}catch(e){keep(6);try{localStorage.setItem('me-news-art',JSON.stringify(NART))}catch(_){}}}
function openExt(u){if(!u)return;if(MAC)mac('open',{url:u});else window.open(u,'_blank')}
async function nGet(url,accept){const r=await netReq({url,headers:{'Accept':accept||'application/rss+xml,application/atom+xml,application/feed+json,application/xml;q=0.9,text/xml;q=0.9,text/html;q=0.8,*/*;q=0.5','Accept-Language':'fr-FR,fr;q=0.9,en;q=0.7','User-Agent':navigator.userAgent},timeout:15000});
 if(!r||!r.status||r.status>=400)throw new Error(r&&r.status?'Le site répond '+r.status:'Site injoignable');return r.data||''}
async function pool(arr,n,fn){let i=0;const run=async()=>{while(i<arr.length){const x=arr[i++];try{await fn(x)}catch(e){}}};await Promise.all(Array.from({length:Math.min(n,arr.length)},run))}

/* ---- lecture des flux : RSS 2.0, Atom, RDF, JSON Feed ---- */
function absUrl(u,base){if(!u)return '';try{const x=new URL(String(u).trim().replace(/&amp;/g,'&'),base||undefined);return /^https?:$/.test(x.protocol)?x.href:''}catch(e){return ''}}
function nTxt(el){return el?(el.textContent||'').replace(/\s+/g,' ').trim():''}
function nKid(el,names){if(!el)return null;for(const c of el.children)if(names.includes(c.nodeName.toLowerCase()))return c;return null}
function nKids(el,names){return el?[...el.children].filter(c=>names.includes(c.nodeName.toLowerCase())):[]}
function stripHtml(h){if(!h)return '';if(!/[<&]/.test(h))return h.replace(/\s+/g,' ').trim();
 try{const d=new DOMParser().parseFromString('<!doctype html><body>'+h,'text/html');d.querySelectorAll('script,style').forEach(e=>e.remove());return(d.body.textContent||'').replace(/\s+/g,' ').trim()}catch(e){return h.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}}
function cleanEx(t){return t.replace(/\s*(The post|L[’']article|Cet article)\s.+?\s(appeared first on|est apparu en premier sur)\s.+$/i,'').replace(/\s*(\[…\]|\[\.\.\.\]|\[&hellip;\]|Lire la suite|Read more|Continue reading)\s*\S{0,40}$/i,'').trim()}
function isFeedText(t){const s=(t||'').replace(/^\uFEFF/,'').trimStart();if(s[0]==='{')return /jsonfeed\.org\/version/i.test(s.slice(0,600));
 return /<(rss|feed|rdf:RDF)[\s>]/i.test(s.slice(0,6000))&&!/<html[\s>]/i.test(s.slice(0,1500))}
function firstImg(html,base){if(!html)return '';const re=/<img\b[^>]*>/gi;let m;
 while((m=re.exec(html))){const tag=m[0],g=a=>{const r=new RegExp('\\s'+a+'\\s*=\\s*["\']([^"\']+)["\']','i').exec(tag);return r?r[1]:''};
  const w=+g('width')||0,h=+g('height')||0;if((w&&w<120)||(h&&h<80))continue;const s=g('data-src')||g('data-lazy-src')||g('src');
  if(!s||/^data:|pixel|feedburner|doubleclick|gravatar|\/emoji\/|wp-includes\/images/i.test(s))continue;const u=absUrl(s,base);if(u)return u}return ''}
function mediaImg(e,base){let best='',bw=-1;
 for(const x of e.getElementsByTagName('*')){const n=x.nodeName.toLowerCase();if(n!=='media:content'&&n!=='media:thumbnail'&&n!=='itunes:image')continue;
  const u=x.getAttribute('url')||x.getAttribute('href')||'';if(!u)continue;
  if(n==='media:content'){const t=x.getAttribute('type')||'',md=x.getAttribute('medium')||'';if(!(md==='image'||/^image/i.test(t)||(!t&&!md&&/\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(u))))continue}
  const w=(+x.getAttribute('width')||0)+(n==='media:content'?1:0);if(w>bw){bw=w;best=u}}
 return best?absUrl(best,base):''}
function mdesc(e){for(const x of e.getElementsByTagName('*'))if(x.nodeName.toLowerCase()==='media:description')return x.textContent||'';return ''}
function nItem(o){let ex=cleanEx(stripHtml(o.ex||''));if(ex.length>320)ex=ex.slice(0,320).replace(/\s+\S*$/,'')+'…';
 let d=Date.parse(o.date||'');if(isNaN(d)||d>Date.now()+864e5)d=0;const title=stripHtml(o.title||'')||ex.slice(0,90);
 const au=stripHtml(o.au||'').replace(/^\S+@\S+\s*/,'').replace(/^\((.*)\)$/,'$1').trim();
 return{title:title.slice(0,240),link:o.link||'',date:d,img:o.img||'',ex,au:au.slice(0,60),content:o.content||'',guid:String(o.guid||o.link||title)}}
function parseFeed(text,url){text=(text||'').replace(/^\uFEFF/,'').trim();
 if(text[0]==='{'){let j;try{j=JSON.parse(text)}catch(e){return null}if(!j||!Array.isArray(j.items))return null;
  return{title:j.title||'',site:absUrl(j.home_page_url||'',url),items:j.items.map(it=>{const link=absUrl(it.url||it.external_url||'',url),html=it.content_html||'';
   return nItem({title:it.title,link,date:it.date_published||it.date_modified,img:absUrl(it.image||it.banner_image||'',link||url)||firstImg(html,link||url),ex:it.summary||it.content_text||html,au:(it.authors&&it.authors[0]&&it.authors[0].name)||(it.author&&it.author.name)||'',content:html,guid:it.id})})}}
 const tryX=t=>{try{const d=new DOMParser().parseFromString(t,'application/xml');return d.getElementsByTagName('parsererror').length?null:d}catch(e){return null}};
 const doc=tryX(text)||tryX(text.replace(/&(?!(?:[a-zA-Z][a-zA-Z0-9]*|#\d+|#x[0-9a-fA-F]+);)/g,'&amp;'));if(!doc)return null;
 const root=doc.documentElement,rn=root.nodeName.toLowerCase();
 if(rn==='feed'){const alt=el=>{const ls=nKids(el,['link']);const a=ls.find(x=>(x.getAttribute('rel')||'alternate')==='alternate'&&!/xml|json/i.test(x.getAttribute('type')||''))||ls.find(x=>!x.getAttribute('rel'));return a?a.getAttribute('href')||'':''};
  return{title:nTxt(nKid(root,['title'])),site:absUrl(alt(root),url),items:nKids(root,['entry']).map(e=>{const link=absUrl(alt(e),url),c=nKid(e,['content']),s=nKid(e,['summary']);
   const html=c?(c.getAttribute('type')==='xhtml'?c.innerHTML:c.textContent):'',sum=s?(s.getAttribute('type')==='xhtml'?s.innerHTML:s.textContent):'';
   const encl=nKids(e,['link']).find(x=>x.getAttribute('rel')==='enclosure'&&/^image/i.test(x.getAttribute('type')||''));
   return nItem({title:(nKid(e,['title'])||{}).textContent||'',link,date:nTxt(nKid(e,['published']))||nTxt(nKid(e,['updated'])),img:mediaImg(e,link||url)||(encl?absUrl(encl.getAttribute('href'),link||url):'')||firstImg(html||sum,link||url),
    ex:sum||html||mdesc(e),au:nTxt(nKid(nKid(e,['author']),['name'])),content:html,guid:nTxt(nKid(e,['id']))})})}}
 const chan=nKid(root,['channel']),items=rn==='rss'?nKids(chan,['item']):nKids(root,['item']);if(!chan&&!items.length)return null;
 return{title:nTxt(nKid(chan,['title'])),site:absUrl(nTxt(nKid(chan,['link'])),url),items:items.map(e=>{const g=nTxt(nKid(e,['guid'])),link=absUrl(nTxt(nKid(e,['link']))||(/^https?:\/\//.test(g)?g:''),url);
  const html=(nKid(e,['content:encoded'])||{}).textContent||'',desc=(nKid(e,['description'])||{}).textContent||'';
  const encl=nKids(e,['enclosure']).find(x=>/^image/i.test(x.getAttribute('type')||'')||/\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(x.getAttribute('url')||''));
  return nItem({title:(nKid(e,['title'])||{}).textContent||'',link,date:nTxt(nKid(e,['pubdate','dc:date','a10:updated'])),img:mediaImg(e,link||url)||(encl?absUrl(encl.getAttribute('url'),link||url):'')||firstImg(html||desc,link||url),
   ex:desc||html||mdesc(e),au:nTxt(nKid(e,['dc:creator','author'])),content:html||(desc.length>1500?desc:''),guid:g||link})})}}
// pas de flux : on lit les titres d'articles de la page elle-même
function pickSrc(im,base){let s=im.getAttribute('data-src')||im.getAttribute('data-lazy-src')||im.getAttribute('data-original')||'';
 if(!s){const ss=im.getAttribute('srcset')||im.getAttribute('data-srcset')||'';if(ss){const c=ss.split(',').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]).map(x=>[x[0],parseInt(x[1])||0]).sort((a,b)=>a[1]-b[1]);const g=c.find(x=>x[1]>=900)||c[c.length-1];s=g?g[0]:''}}
 if(!s)s=im.getAttribute('src')||'';if(!s||/^data:/i.test(s))return '';const w=+im.getAttribute('width')||0,h=+im.getAttribute('height')||0;if((w&&w<120)||(h&&h<80))return '';return absUrl(s,base)}
function scrapeDoc(doc,base){let host='';try{host=new URL(base).hostname.replace(/^www\./,'')}catch(e){return null}
 const meta=n=>{const x=doc.querySelector('meta[property="'+n+'"],meta[name="'+n+'"]');return x?(x.getAttribute('content')||'').trim():''};
 const title=meta('og:site_name')||(doc.title||'').split(/\s[|–—-]\s/)[0].trim()||host;
 doc.querySelectorAll('script,style,noscript,nav,footer,form').forEach(e=>e.remove());const seen=new Set(),items=[];
 for(const a of doc.querySelectorAll('a[href]')){const h=absUrl(a.getAttribute('href'),base);if(!h)continue;let u;try{u=new URL(h)}catch(e){continue}
  if(u.hostname.replace(/^www\./,'')!==host||u.pathname.length<8||/\/(tag|tags|category|categorie|author|auteur|page|search|recherche|login|compte|account)\//i.test(u.pathname))continue;
  const key=u.origin+u.pathname;if(seen.has(key))continue;const hd=a.querySelector('h1,h2,h3,h4')||a.closest('h1,h2,h3,h4');
  const t=(hd?hd.textContent:a.textContent).replace(/\s+/g,' ').trim();if(t.length<28||t.length>220||(!hd&&!a.closest('article')))continue;seen.add(key);
  const box=a.closest('article,li')||a.parentElement,im=box&&box.querySelector('img');
  const p=box?[...box.querySelectorAll('p')].map(x=>x.textContent.replace(/\s+/g,' ').trim()).find(x=>x.length>60&&x!==t)||'':'';
  items.push(nItem({title:t,link:u.href,date:0,img:im?pickSrc(im,base):'',ex:p,guid:key}));if(items.length>=24)break}
 return{title,site:base,items}}
// un lien de site → son flux (balise <link rel=alternate>, adresses habituelles, sinon la page elle-même)
async function discoverFeed(input){let u=(input||'').trim();if(!u)throw new Error('Colle l\'adresse d\'un site');if(!/^https?:\/\//i.test(u))u='https://'+u.replace(/^\/+/,'');
 let base;try{base=new URL(u)}catch(e){throw new Error('Adresse invalide')}if(!/\./.test(base.hostname))throw new Error('Adresse invalide');
 let t='';try{t=await nGet(base.href)}catch(e){throw new Error(isNative||MAC?'Site injoignable\u00a0: vérifie l\'adresse':'Le navigateur bloque ce site\u00a0: ajoute-le depuis l\'app iPhone ou Mac')}
 const ok=(txt,url)=>{if(!isFeedText(txt))return null;const p=parseFeed(txt,url);return p&&p.items.length?{url,kind:'feed',p}:null};
 let r=ok(t,base.href);if(r)return r;let doc=null;try{doc=new DOMParser().parseFromString(t,'text/html')}catch(e){}
 const cands=[];if(doc)doc.querySelectorAll('link[rel~="alternate"][href]').forEach(l=>{const ty=(l.getAttribute('type')||'').toLowerCase(),ti=(l.getAttribute('title')||'').toLowerCase();
  if(/rss|atom|feed\+json/.test(ty)&&!/comment/.test(ti)){const h=absUrl(l.getAttribute('href'),base.href);if(h&&!cands.includes(h))cands.push(h)}});
 for(const c of cands.slice(0,3)){try{r=ok(await nGet(c),c);if(r)return r}catch(e){}}
 const o=base.origin,pth=base.pathname.replace(/\/+$/,''),guess=[];
 [pth?o+pth+'/feed':'',pth?o+pth+'/rss':'',o+'/feed',o+'/rss',o+'/feed.xml',o+'/rss.xml',o+'/atom.xml',o+'/index.xml',o+'/?feed=rss2',o+'/feeds/posts/default',o+'/blog/feed',o+'/index.rss'].forEach(h=>{if(h&&!cands.includes(h)&&!guess.includes(h))guess.push(h)});
 const res=await Promise.all(guess.map(g=>nGet(g).then(x=>ok(x,g)).catch(()=>null)));r=res.find(Boolean);if(r)return r;
 if(doc){const p=scrapeDoc(doc,base.href);if(p&&p.items.length>=3)return{url:base.href,kind:'page',p}}
 throw new Error('Aucun flux trouvé sur ce site')}

/* ---- mise à jour ---- */
function ingest(f,p){nsLoad();const by=new Map(NS.items.map(x=>[x.id,x])),now=Date.now();
 (p.items||[]).slice(0,40).forEach((it,i)=>{const id=nid(f.id+'|'+it.guid),o=by.get(id);if(it.content)NCONTENT.set(id,it.content);
  by.set(id,{id,src:f.id,title:frsp(it.title),link:it.link,date:it.date||(o&&o.date)||now-i*60000,img:it.img||(o&&o.img)||'',ex:frsp(it.ex),au:it.au,noimg:o&&o.noimg?1:undefined})});
 NS.at[f.id]=now;NS.err[f.id]='';const ids=new Set(feeds().map(x=>x.id));
 NS.items=[...by.values()].filter(x=>ids.has(x.src)).sort((a,b)=>b.date-a.date).slice(0,240)}
async function refreshNews(force){const fs=feeds();if(newsBusy||!fs.length)return;nsLoad();const now=Date.now();
 const due=fs.filter(f=>force||!NS.at[f.id]||now-NS.at[f.id]>20*60000);if(!due.length)return;newsBusy=due.length;newsSig='';renderNews();
 await pool(due,4,async f=>{try{const t=await nGet(f.url);let p=null;
   if(f.kind==='page'){let d=null;try{d=new DOMParser().parseFromString(t,'text/html')}catch(e){}p=d&&scrapeDoc(d,f.url)}else p=parseFeed(t,f.url);
   if(!p)throw new Error('Flux illisible');if(!f.title&&p.title){f.title=stripHtml(p.title).slice(0,60);save()}ingest(f,p)}
  catch(e){NS.err[f.id]=(e&&e.message)||'Erreur';NS.at[f.id]=Date.now()-15*60000}finally{newsBusy=Math.max(0,newsBusy-1)}});
 nsSave();newsBusy=0;newsSig='';renderNews();if(typeof refreshTrends==='function')refreshTrends();enrichImages()}
// articles sans image : on va chercher l'image de partage de la page (et on garde l'article pour une lecture immédiate)
async function enrichImages(){if(!(isNative||MAC))return;nsLoad();const todo=NS.items.slice(0,24).filter(x=>!x.img&&!x.noimg&&x.link&&!isVid(x.link)).slice(0,6);if(!todo.length)return;
 await pool(todo,3,async x=>{try{const a=await fetchArticle(x);if(a&&a.img)x.img=a.img;else x.noimg=1}catch(e){x.noimg=1}});nsSave();newsSig='';renderNews()}

/* ---- l'article complet ---- */
function imgKey(u){return(u||'').replace(/^https?:/,'').split('?')[0].replace(/-\d+x\d+(?=\.\w+$)/,'')}
function walkBlocks(root,base,hero){const out=[],seen=new Set(),hk=imgKey(hero);let ni=0;
 root.querySelectorAll('h2,h3,h4,p,li,blockquote,pre,img,iframe').forEach(el=>{const tag=el.tagName;
  if(tag==='IFRAME'){let u=el.getAttribute('src')||el.getAttribute('data-src')||'';if(u.startsWith('//'))u='https:'+u;if(videoInfo(u)&&!seen.has(u)){seen.add(u);out.push(['vid',u])}return}
  if(tag==='IMG'){if(ni>=14)return;const s=pickSrc(el,base);if(!s)return;const k=imgKey(s);if((hk&&k===hk)||seen.has(k))return;seen.add(k);
   const fig=el.closest('figure'),fc=fig&&fig.querySelector('figcaption'),cap=fc?fc.textContent.replace(/\s+/g,' ').trim().slice(0,260):'';if(cap)seen.add(cap);out.push(['img',s,frsp(cap)]);ni++;return}
  if(el.closest('figcaption'))return;if(tag!=='BLOCKQUOTE'&&el.parentElement&&el.parentElement.closest('blockquote'))return;
  if(tag==='LI'&&el.querySelector('p'))return;if(tag==='P'&&el.closest('li'))return;
  const t=el.textContent.replace(/\s+/g,' ').trim();if(!t||seen.has(t))return;seen.add(t);
  if(tag==='P'||tag==='PRE'){if(t.length<25&&!/[.!?…:»"”)]$/.test(t))return;out.push(['p',frsp(t)])}
  else if(tag==='LI'){if(t.length>2)out.push(['li',frsp(t)])}else if(tag==='BLOCKQUOTE')out.push(['q',frsp(t)]);else if(t.length<160)out.push(['h2',frsp(t)])});
 while(out.length&&out[out.length-1][0]==='h2')out.pop();return out.slice(0,240)}
function htmlBlocks(html,base,hero){let d;try{d=new DOMParser().parseFromString('<!doctype html><body>'+html,'text/html')}catch(e){return []}d.querySelectorAll('script,style,form,button,svg').forEach(e=>e.remove());return walkBlocks(d.body,base,hero)}
function newsExtract(html,url){let doc;try{doc=new DOMParser().parseFromString(html,'text/html')}catch(e){return null}
 const meta=n=>{const m=doc.querySelector('meta[property="'+n+'"],meta[name="'+n+'"]');return m?(m.getAttribute('content')||'').trim():''};
 const img=absUrl(meta('og:image')||meta('og:image:url')||meta('twitter:image')||meta('twitter:image:src'),url);let au=meta('author')||meta('article:author')||'';if(/^https?:/.test(au))au='';
 doc.querySelectorAll('script,style,noscript,template,svg,form,nav,header,footer,aside,button,input,select,textarea,video,audio,[role=navigation],[role=banner],[role=contentinfo],[role=complementary],[aria-hidden=true],[hidden]').forEach(e=>e.remove());
 const score=new Map();doc.querySelectorAll('p').forEach(p=>{const t=p.textContent.replace(/\s+/g,' ').trim();if(t.length<60)return;let ln=0;p.querySelectorAll('a').forEach(a=>ln+=a.textContent.length);if(ln/t.length>.5)return;
  const s=Math.min(t.length,600)+t.split(',').length*10,par=p.parentElement;if(par)score.set(par,(score.get(par)||0)+s);const gp=par&&par.parentElement;if(gp)score.set(gp,(score.get(gp)||0)+s/2)});
 let best=null,bs=0;score.forEach((s,el)=>{if(s>bs){bs=s;best=el}});return{img,au:stripHtml(au).slice(0,60),blocks:best?walkBlocks(best,url,img):[]}}
function textLen(b){return(b||[]).reduce((a,x)=>a+(x[0]==='img'||x[0]==='vid'?0:x[1].length),0)}
function readMins(b){const w=(b||[]).reduce((a,x)=>a+(x[0]==='img'||x[0]==='vid'?0:x[1].split(/\s+/).length),0);return Math.max(1,Math.round(w/230))}
function isVid(u){return !!videoInfo(u)}
async function fetchArticle(x){const html=await nGet(x.link,'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5');const ex=newsExtract(html,x.link);if(!ex)return null;
 const a={blocks:ex.blocks,img:x.img||ex.img,au:x.au||ex.au,mins:readMins(ex.blocks)};if(textLen(a.blocks)>400)artSave(x.id,a);return a}
function ago(t){if(!t)return '';const m=Math.round((Date.now()-t)/60000);if(m<1)return 'à l\'instant';if(m<60)return 'il y a '+m+' min';const h=Math.round(m/60);if(h<24)return 'il y a '+h+' h';if(h<48)return 'hier';
 return new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}).replace('.','')}
function dlong(t){const d=new Date(t),s=d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:d.getFullYear()!==new Date().getFullYear()?'numeric':undefined});return Date.now()-t<20*36e5?cap1(ago(t)):s}

/* ---- le magazine : couverture, pages et blocs ---- */
function nkick(x,dk){const f=feedOf(x.src);return '<span class="nk'+(dk?' dk':'')+'"><i class="nsq k-'+fcol(f)+'">'+esc(initial(fname(f)))+'</i><b>'+esc(fname(f))+'</b>'+(x.date?'<span>'+esc(ago(x.date))+'</span>':'')+'</span>'}
function nimg(x,cls,lazy){return x.img?'<span class="ni '+cls+'"><img src="'+esc(x.img)+'" alt=""'+(lazy?' loading="lazy"':'')+' decoding="async" referrerpolicy="no-referrer" draggable="false" onerror="this.parentNode.classList.add(\'off\')"></span>':''}
const NB={
 cover:x=>'<button class="nb ncov'+(x.img?'':' dark')+'" data-act="newsopen:'+x.id+'">'+(x.img?'<img class="ncimg" src="'+esc(x.img)+'" alt="" decoding="async" referrerpolicy="no-referrer" draggable="false" onerror="this.remove()"><span class="ncg"></span>':waves())+
  '<span class="ncl">À la une</span><span class="ncb">'+nkick(x,true)+'<span class="nt nt-xl">'+esc(x.title)+'</span>'+(x.ex?'<span class="nx">'+esc(x.ex)+'</span>':'')+'</span></button>',
 feat:x=>'<button class="nb nfeat'+(x.img?'':' noimg')+'" data-act="newsopen:'+x.id+'">'+nimg(x,'nfi')+'<span class="nbb">'+nkick(x)+'<span class="nt '+(x.img?'nt-l':'nt-xl')+'">'+esc(x.title)+'</span>'+(x.ex?'<span class="nx">'+esc(x.ex)+'</span>':'')+'</span></button>',
 text:x=>'<button class="nb ntext" data-act="newsopen:'+x.id+'">'+nkick(x)+'<span class="nt nt-m">'+esc(x.title)+'</span>'+(x.ex?'<span class="nx">'+esc(x.ex)+'</span>':'')+'</button>',
 half:x=>'<button class="nb nhalf'+(x.img?'':' noimg')+'" data-act="newsopen:'+x.id+'">'+nimg(x,'nhi')+'<span class="nhb">'+nkick(x)+'<span class="nt nt-s">'+esc(x.title)+'</span>'+(!x.img&&x.ex?'<span class="nx">'+esc(x.ex)+'</span>':'')+'</span></button>',
 row:x=>'<button class="nb nrow" data-act="newsopen:'+x.id+'"><span class="nrb">'+nkick(x)+'<span class="nt nt-s">'+esc(x.title)+'</span></span>'+nimg(x,'nri')+'</button>'};
// pages : une couverture, puis des pages à 2, 3 ou 4 articles (les images vont dans les grands emplacements)
function buildPages(items){const L=items.slice(0,48),pages=[];
 const take=img=>{if(!L.length)return null;if(img){const k=L.slice(0,4).findIndex(x=>x.img);if(k>0)return L.splice(k,1)[0]}return L.shift()};
 const c=take(true);if(c)pages.push({t:'cover',a:[c]});let n=0;
 while(L.length){const t='ABC'[n++%3];const a=t==='A'?[take(true),take(false)]:t==='B'?[take(true),take(true),take(true)]:[take(false),take(false),take(false),take(false)];pages.push({t,a:a.filter(Boolean)})}
 if(pages.length)pages.push({t:'end',a:[]});return pages}
function pageHTML(p){const a=p.a;
 if(p.t==='cover')return '<div class="np">'+NB.cover(a[0])+'</div>';
 if(p.t==='A')return '<div class="np np-a">'+NB.feat(a[0])+(a[1]?NB.text(a[1]):'')+'</div>';
 if(p.t==='B')return '<div class="np np-b">'+NB.feat(a[0])+(a.length>1?'<div class="np2">'+a.slice(1).map(NB.half).join('')+'</div>':'')+'</div>';
 if(p.t==='C')return '<div class="np np-c"><div class="nsec">'+svg('news',15)+'En bref</div>'+a.map(NB.row).join('')+'</div>';
 return '<div class="np np-end"><div class="nend"><span class="nei">'+svg('check',22)+'</span><b>Tu es à jour</b><span>'+plural(NF.items.length,'article')+' · '+plural(feeds().length,'source')+'</span><button class="btn light sm" data-act="newsrefresh">'+svg('sync',15)+'Actualiser</button></div></div>'}

/* ---- feuilleter (iPhone) : la page se plie en son milieu et suit le doigt ---- */
const NF={i:0,pages:[],items:[],src:'all',drag:null,anim:0,fin:null,L:null,justMoved:false};
function nfPage(i){const p=NF.pages[i];return p?pageHTML(p):'<div class="np"></div>'}
function nfMount(){const st=document.getElementById('nstage');if(!st)return;NF.L=null;st.innerHTML='<div class="npage">'+nfPage(NF.i)+'</div>';
 const n=document.getElementById('npn');if(n)n.textContent=(NF.i+1)+' / '+NF.pages.length;if(!st._nf){st._nf=1;nfBind(st)}}
function nfLayers(st,dir){const cur=nfPage(NF.i),nx=nfPage(NF.i+dir),F=dir>0;
 st.innerHTML='<div class="nf-base nf-top">'+(F?cur:nx)+'<i class="nf-sh"></i></div><div class="nf-base nf-bot">'+(F?nx:cur)+'<i class="nf-sh"></i></div>'+
  '<div class="nf-leaf"><div class="nf-face '+(F?'bot':'top')+'">'+cur+'<i class="nf-sh"></i></div><div class="nf-face nf-back '+(F?'top':'bot')+'">'+nx+'<i class="nf-sh"></i></div></div>';
 NF.L={leaf:st.querySelector('.nf-leaf'),ff:st.querySelector('.nf-leaf>.nf-face:not(.nf-back)'),bf:st.querySelector('.nf-back'),fs:st.querySelector('.nf-face:not(.nf-back)>.nf-sh'),bs:st.querySelector('.nf-back>.nf-sh'),un:st.querySelector((F?'.nf-bot':'.nf-top')+'>.nf-sh'),ov:st.querySelector((F?'.nf-top':'.nf-bot')+'>.nf-sh')}}
function nfAngle(dir,th){const L=NF.L;if(!L)return;L.leaf.style.transform='rotateX('+(dir>0?th:-th).toFixed(2)+'deg)';L.ff.style.visibility=th<90?'':'hidden';L.bf.style.visibility=th<90?'hidden':'';
 L.fs.style.opacity=(th<90?th/90*.26:0).toFixed(3);L.bs.style.opacity=(th>90?(180-th)/90*.26:0).toFixed(3);L.un.style.opacity=((1-th/180)*.3).toFixed(3);L.ov.style.opacity=(th>90?(th-90)/90*.12:0).toFixed(3)}
function nfSettle(dir,from,to,done){cancelAnimationFrame(NF.anim);const dur=reduce?0:Math.max(160,Math.min(420,Math.abs(to-from)/180*460)),t0=performance.now();NF.fin=done;
 const step=t=>{const p=dur?Math.min(1,(t-t0)/dur):1,k=1-Math.pow(1-p,3);nfAngle(dir,from+(to-from)*k);if(p<1)NF.anim=requestAnimationFrame(step);else{NF.anim=0;const f=NF.fin;NF.fin=null;if(f)f()}};
 NF.anim=requestAnimationFrame(step)}
function nfFinishNow(){if(!NF.anim&&!NF.fin)return;cancelAnimationFrame(NF.anim);NF.anim=0;const f=NF.fin;NF.fin=null;if(f)f()}
function rubber(x,m){return m*(1-1/(x/m*.6+1))}
function nfBind(st){
 st.addEventListener('pointerdown',e=>{if((e.button||0)>0||NF.drag)return;if(NF.anim)nfFinishNow();NF.drag={x0:e.clientX,y0:e.clientY,id:e.pointerId,dir:0,th:0,h:Math.max(200,st.clientHeight),hist:[[e.timeStamp,e.clientY]]}});
 st.addEventListener('pointermove',e=>{const d=NF.drag;if(!d||e.pointerId!==d.id)return;
  if(!d.dir){const dy=e.clientY-d.y0,dx=e.clientX-d.x0;if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)){NF.drag=null;return}if(Math.abs(dy)<9)return;
   d.dir=dy<0?1:-1;d.edge=!NF.pages[NF.i+d.dir];d.y0=e.clientY;try{st.setPointerCapture(d.id)}catch(_){}nfLayers(st,d.dir)}
  const raw=Math.max(0,(e.clientY-d.y0)*(d.dir>0?-1:1)/d.h*180);d.th=d.edge?rubber(raw,34):Math.min(180,raw);nfAngle(d.dir,d.th);
  d.hist.push([e.timeStamp,e.clientY]);if(d.hist.length>5)d.hist.shift()});
 const end=e=>{const d=NF.drag;if(!d||e.pointerId!==d.id)return;NF.drag=null;if(!d.dir)return;NF.justMoved=true;setTimeout(()=>{NF.justMoved=false},80);
  const h=d.hist,a=h[0],b=h[h.length-1],v=b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0,vf=d.dir>0?-v:v;
  const flip=!d.edge&&e.type!=='pointercancel'&&(d.th>90?vf>-.25:(vf>.3&&d.th>10));
  if(d.edge&&d.dir<0&&NF.i===0&&d.th>20)refreshNews(true);
  nfSettle(d.dir,d.th,flip?180:0,()=>{if(flip){NF.i+=d.dir;hap('light')}nfMount()})};
 st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 st.addEventListener('click',e=>{if(NF.justMoved){e.stopPropagation();e.preventDefault()}},true)}
function nfGo(dir){const st=document.getElementById('nstage');if(!st||NF.drag||!NF.pages.length)return;if(NF.anim||NF.fin)nfFinishNow();if(!NF.pages[NF.i+dir])return;
 nfLayers(st,dir);nfSettle(dir,0,180,()=>{NF.i+=dir;nfMount()})}

/* ---- la page News ---- */
function newsItems(){nsLoad();const ids=new Set(feeds().map(f=>f.id));return NS.items.filter(x=>ids.has(x.src)&&(newsSrc==='all'||x.src===newsSrc))}
function newsDesc(){const t=Math.max(0,...feeds().map(f=>(NS&&NS.at[f.id])||0));return cap1(dateLine())+(newsBusy?' · mise à jour…':t?' · à jour '+ago(t).replace(/^il y a/,'depuis'):'')}
function newsEmpty(){return '<div class="nempty dark">'+waves()+'<span class="nei2">'+svg('news',24)+'</span><b>Ton kiosque, tes sites</b><span>Colle l\'adresse d\'un site, d\'un blog ou d\'une chaîne YouTube\u00a0: Me trouve son flux et le met en page comme un magazine.</span>'+
 '<div class="iadd"><input class="field" id="nsU0" type="url" inputmode="url" placeholder="Ex. lemonde.fr" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" data-nadd="nsU0"><button class="btn light" data-act="newsadd:nsU0" aria-label="Ajouter">'+svg('add',18)+'</button></div></div>'}
function newsWait(){return '<div class="nwait"><i></i><i></i><i></i><span>'+(newsBusy?'Lecture de tes sources…':'Rien pour l\'instant. Touche Actualiser.')+'</span></div>'}
function macNewsGrid(items){const L=items.slice(0,60);let k=L.findIndex((x,i)=>x.img&&i<4);if(k<0)k=0;const h=L.splice(k,1)[0];
 return '<button class="nmhero'+(h.img?'':' noimg')+'" data-act="newsopen:'+h.id+'">'+(h.img?'<span class="ni nmhi"><img src="'+esc(h.img)+'" alt="" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'off\')"></span>':'')+
  '<span class="nmhb"><span class="ncl2">À la une</span>'+nkick(h)+'<span class="nt nt-xl">'+esc(h.title)+'</span>'+(h.ex?'<span class="nx">'+esc(h.ex)+'</span>':'')+'<span class="nmread">Lire l\'article'+svg('caret',14)+'</span></span></button>'+
  (L.length?'<div class="nmgrid">'+L.map((x,i)=>{const w=x.img&&i%7===3;return '<button class="nmc'+(w?' wide':'')+(x.img?'':' noimg')+'" data-act="newsopen:'+x.id+'">'+nimg(x,'nmi',1)+'<span class="nmb">'+nkick(x)+'<span class="nt '+(w?'nt-l':'nt-m')+'">'+esc(x.title)+'</span>'+(x.ex?'<span class="nx">'+esc(x.ex)+'</span>':'')+'</span></button>'}).join('')+'</div>':'')}
function renderNews(){const el=document.getElementById('sc-news');if(!el)return;nsLoad();const fs=feeds();if(newsSrc!=='all'&&!feedOf(newsSrc))newsSrc='all';
 const items=newsItems(),errs=fs.filter(f=>NS.err[f.id]).length;
 const sig=[MAC?1:0,newsSrc,todayKey(),fs.map(f=>f.id+':'+f.title+':'+f.kind).join(','),items.length,items.slice(0,60).map(x=>x.id+(x.img?1:0)).join(''),newsBusy?1:0,errs].join('|');
 if(sig===newsSig&&el.firstChild){const d=document.getElementById('nst');if(d)d.textContent=newsDesc();return}
 if(NF.drag||NF.anim)return;newsSig=sig;
 const ch=fs.length>1?chips([['all','À la une']].concat(fs.map(f=>[f.id,fname(f)])),newsSrc,'newsfilter'):'';
 const web=!isNative&&!MAC&&errs?'<div class="callout k k-orange nweb"><span class="ce">'+svg('bell',18)+'</span><div class="cb"><div class="ct">Le navigateur bloque certains sites</div><div class="cs">Ouvre Me sur ton iPhone ou ton Mac\u00a0: l\'app lit tous les flux.</div></div></div>':'';
 if(MAC){el.classList.remove('nscroll');
  const mb='<div class="nmbtn"><button class="btn light'+(newsBusy?' busy':'')+'" data-act="newsrefresh">'+svg('sync',15)+'Actualiser</button><button class="btn pri" data-act="newssrc">'+svg('rss',15)+'Sources</button></div>';
  el.innerHTML=wrap(pageHead('news','<span id="nst">'+esc(newsDesc())+'</span>',mb)+ch+web+(!fs.length?newsEmpty():items.length?macNewsGrid(items):newsWait()));return}
 el.classList.add('nscroll');
 el.innerHTML='<div class="nhead"><span class="kick" id="nst">'+esc(newsDesc())+'</span><div class="nhd"><h1 class="ptitle">News</h1>'+(items.length?'<span class="npn" id="npn"></span>':'')+
  '<button class="circ'+(newsBusy?' busy':'')+'" data-act="newsrefresh" aria-label="Actualiser">'+svg('sync',19)+'</button><button class="circ" data-act="newssrc" aria-label="Mes sources">'+svg('rss',19)+'</button></div>'+ch+web+'</div>'+
  '<div class="nstage" id="nstage">'+(!fs.length?newsEmpty():items.length?'':newsWait())+'</div>';
 if(fs.length&&items.length){NF.items=items;NF.pages=buildPages(items);if(NF.src!==newsSrc){NF.i=0;NF.src=newsSrc}NF.i=Math.max(0,Math.min(NF.i,NF.pages.length-1));nfMount()}}

/* ---- sources ---- */
function openSources(){nsLoad();const fs=feeds(),y=open&&curSheetKey==='newssrc'?sheet.scrollTop:0;
 showSheet(xb()+shHead('rss','News','Mes sources','Colle l\'adresse d\'un site, d\'un blog ou d\'une chaîne YouTube\u00a0: Me trouve son flux RSS, ou lit sa page d\'accueil s\'il n\'en a pas.')+
  '<div class="iadd nadd"><input class="field" id="nsU" type="url" inputmode="url" placeholder="Ex. lemonde.fr" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" data-nadd="nsU"><button class="btn pri" data-act="newsadd:nsU" aria-label="Ajouter">'+svg('add',17)+'</button></div>'+
  (fs.length?'<div class="sgrp">'+plural(fs.length,'source')+'</div><div class="list">'+fs.map(f=>{const n=NS.items.filter(x=>x.src===f.id).length,er=NS.err[f.id];
    return '<button class="row" data-act="newsfeed:'+f.id+'"><span class="ri k-'+fcol(f)+'"><b class="nsi">'+esc(initial(fname(f)))+'</b></span><span class="rb"><span class="rt">'+esc(fname(f))+'</span><span class="rs">'+esc(fhost(f))+' · '+(er?'injoignable':n?plural(n,'article'):'en attente')+(f.kind==='page'?' · sans flux':'')+'</span></span>'+chev()+'</button>'}).join('')+'</div>'
   :'<div class="emptyc" style="margin-top:16px">Aucune source pour l\'instant. Commence par ton média ou ton blog préféré.</div>'),'newssrc','tall');
 sheet.scrollTop=y;if(!fs.length)setTimeout(()=>{const f=document.getElementById('nsU');if(f)try{f.focus({preventScroll:true})}catch(e){}},MAC?60:350)}
function openFeedMore(id){const f=feedOf(id);if(!f)return;nsLoad();const n=NS.items.filter(x=>x.src===id).length,er=NS.err[id],armed=delArmId==='f'+id&&Date.now()-delArm<4000;
 showSheet(xb()+shHead('rss','Source',fname(f),esc(fhost(f))+' · '+(er?'injoignable ('+esc(er)+')':plural(n,'article'))+(f.kind==='page'?'<br>Pas de flux RSS\u00a0: Me lit les titres de sa page d\'accueil.':''))+
  '<div class="list">'+sRow('news','Lire seulement cette source','Le magazine n\'affiche qu\'elle','newsonly:'+id)+sRow('globe','Ouvrir le site',fhost(f),'newsweb:'+id)+sRow('edit','Renommer',f.title||fhost(f),'newsren:'+id)+'</div>'+
  '<button class="btn light red full" data-act="newsdel:'+id+'">'+svg('trash',16)+(armed?'Toucher encore pour retirer':'Retirer la source')+'</button>','newsfeed')}
async function addSource(iid){const inp=document.getElementById(iid),v=inp?inp.value.trim():'';if(!v){if(inp)inp.focus();return}if(newsAdding)return;newsAdding=true;
 const b0=document.querySelector('[data-act="newsadd:'+iid+'"]');if(b0){b0.classList.add('busy');b0.innerHTML=svg('sync',17)}if(inp)inp.blur();toast('Recherche du flux…');
 try{const r=await discoverFeed(v);if(feeds().some(f=>f.url===r.url)){toast('Cette source est déjà dans ta liste');return}
  const f={id:uid(),url:r.url,site:r.p.site||r.url,title:stripHtml(r.p.title||'').slice(0,60),kind:r.kind==='page'?'page':'feed',added:Date.now()};
  feeds().push(f);save();ingest(f,r.p);nsSave();newsSrc='all';NF.i=0;newsSig='';renderNews();if(open&&curSheetKey==='newssrc')openSources();hap('success');
  toast((r.kind==='page'?'Pas de flux RSS\u00a0: Me lira la page · ':'Source ajoutée · ')+plural(r.p.items.length,'article'));enrichImages()}
 catch(e){hap('error');toast(e&&e.message?e.message:'Impossible d\'ajouter ce site')}
 finally{newsAdding=false;const b=document.querySelector('[data-act="newsadd:'+iid+'"]');if(b){b.classList.remove('busy');b.innerHTML=svg('add',17)}}}

/* ---- l'article, façon magazine ---- */
function heroHTML(x){return x.img?'<img class="mghi" src="'+esc(x.img)+'" alt="" decoding="async" referrerpolicy="no-referrer" draggable="false" onerror="this.parentNode.classList.add(\'noimg\');this.remove()">':'<span class="mghb dark">'+waves()+'</span>'}
function playBtn(x){return isVid(x.link)?'<button class="mgplay" data-act="magplay" aria-label="Regarder la vidéo">'+svg('playf',26)+'</button>':''}
function blocksHTML(b){return b.map(x=>x[0]==='vid'?vidBlock(x[1]):x[0]==='img'?'<figure><img src="'+esc(x[1])+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()">'+(x[2]?'<figcaption>'+esc(x[2])+'</figcaption>':'')+'</figure>'
 :x[0]==='h2'?'<h2>'+esc(x[1])+'</h2>':x[0]==='q'?'<blockquote>'+esc(x[1])+'</blockquote>':x[0]==='li'?'<p class="li">'+esc(x[1])+'</p>':'<p>'+esc(x[1])+'</p>').join('')}
function magNext(x){const L=newsItems(),i=L.findIndex(y=>y.id===x.id),n=i>=0?L[i+1]:null;if(!n)return '';
 return '<div class="mgnl">À suivre</div><button class="mgnext" data-act="newsopen:'+n.id+'">'+nimg(n,'mgni',1)+'<span class="mgnb">'+nkick(n)+'<span class="nt nt-s">'+esc(n.title)+'</span></span>'+chev()+'</button>'}
function magHTML(x){const f=feedOf(x.src),v=isVid(x.link);
 return '<div class="mgbar"><button class="circ" data-act="magclose" aria-label="Fermer">'+svg(MAC?'close':'back',19)+'</button><span class="mgbt">'+esc(fname(f))+'</span><span class="mgsp"></span><button class="circ" data-act="magsave" aria-label="Garder dans Idées">'+svg('bookmark',18)+'</button><button class="circ" data-act="magweb" aria-label="Ouvrir sur le site">'+svg('ext',18)+'</button></div>'+
 '<div class="mgs"><header class="mgh'+(x.img?'':' noimg')+'">'+heroHTML(x)+playBtn(x)+'</header><article class="mga">'+
 '<div class="mgk"><b>'+esc(fname(f))+'</b>'+(x.date?'<span>'+esc(dlong(x.date))+'</span>':'')+'</div><h1 class="mgt">'+esc(x.title)+'</h1>'+(x.ex?'<p class="mgd">'+esc(x.ex)+'</p>':'')+
 '<div class="mgby"><span class="mgau">'+(x.au?'Par '+esc(x.au):'')+'</span><span class="mgmin"></span></div>'+translateBtn(x)+'<div class="mgb"><div class="mgload"><i></i><i></i><i></i><i></i><i></i></div></div>'+
 '<div class="mgend"><i></i>'+svg('news',16)+'<i></i></div><div class="btns grow mgbtns"><button class="btn pri" data-act="'+(v?'magplay':'magweb')+'">'+svg(v?'playf':'ext',15)+(v?'Regarder':'Lire sur le site')+'</button><button class="btn light" data-act="magsave">'+svg('bookmark',15)+'Garder</button></div>'+magNext(x)+'</article></div>'}
function magStatus(){if(!isNative||!MG)return;const onImg=!MG.el.classList.contains('solid');if(onImg)nat('StatusBar','setStyle',{style:'DARK'});else statusBarFor(false)}
function magScroll(e){if(!MG)return;const y=e.currentTarget.scrollTop,im=MG.el.querySelector('.mghi'),hd=MG.el.querySelector('.mgh');
 if(im&&!reduce)im.style.transform=y>0?'translate3d(0,'+(y*.4).toFixed(1)+'px,0)':'scale('+(1-y/420).toFixed(3)+')';
 const sol=y>(hd?hd.offsetHeight:200)-90;if(sol!==MG.el.classList.contains('solid')){MG.el.classList.toggle('solid',sol);magStatus()}}
function openNews(id){nsLoad();const x=NS.items.find(i=>i.id===id)||trLoad().items.find(i=>i.id===id);if(!x)return;if(open)closeSheet();closeMag(true);
 const el=document.createElement('div');el.className='mag';el.setAttribute('role','dialog');el.setAttribute('aria-label',x.title);
 MG={el,id,x,a:null};el.innerHTML=magHTML(x);document.body.appendChild(el);document.body.classList.add('magon');
 el.querySelector('.mgs').addEventListener('scroll',magScroll,{passive:true});
 if(!MAC){let sx=null,sy=0;el.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX<24?t.clientX:null;sy=t.clientY},{passive:true});
  el.addEventListener('touchmove',e=>{if(sx==null)return;const t=e.touches[0];if(t.clientX-sx>70&&Math.abs(t.clientY-sy)<50){sx=null;hap('light');closeMag()}else if(Math.abs(t.clientY-sy)>30)sx=null},{passive:true})}
 magStatus();hap('light');loadMag(x)}
async function loadMag(x){const id=x.id;let a=artLoad()[id]||null;
 if(!a){const c=NCONTENT.get(id);if(c){const b=htmlBlocks(c,x.link||'',x.img);if(textLen(b)>600)a={blocks:b,img:x.img,au:x.au,mins:readMins(b)}}}
 if(!a&&x.link&&!isVid(x.link)){try{a=await fetchArticle(x)}catch(e){a=null}}
 if(!MG||MG.id!==id)return;MG.a=a&&a.blocks&&textLen(a.blocks)>200?a:null;magFill()}
function magFill(){if(!MG)return;MG.ready=true;const x=MG.x,a=MG.a,el=MG.el,b=el.querySelector('.mgb');if(!b)return;
 if(!a){b.innerHTML='<p class="mgno">'+(isVid(x.link)?'Touche le bouton lecture pour la regarder ici.':(isNative||MAC)?'Ce site ne laisse pas lire l\'article ici\u00a0: la suite est sur le site.':'Dans un navigateur, la plupart des sites bloquent la lecture intégrée. Ouvre l\'article sur le site, ou utilise l\'app iPhone ou Mac.')+'</p>';return}
 b.innerHTML=blocksHTML(a.blocks);const d=el.querySelector('.mgd'),f0=a.blocks.find(z=>z[0]==='p');if(d&&f0&&norm(f0[1]).replace(/\s+/g,' ').slice(0,60)===norm(x.ex).replace(/\s+/g,' ').slice(0,60))d.remove();
 const k=el.querySelector('.mgmin');if(k)k.textContent=a.mins+' min de lecture';const by=el.querySelector('.mgau');if(by&&!by.textContent&&a.au)by.textContent='Par '+a.au;
 if(!x.img&&a.img){x.img=a.img;nsSave();newsSig='';const h=el.querySelector('.mgh');if(h){h.classList.remove('noimg');h.innerHTML=heroHTML(x)+playBtn(x)}magStatus()}}
function closeMag(now){if(!MG)return;if(typeof vplayPipOnClose==='function')vplayPipOnClose();const el=MG.el;MG=null;document.body.classList.remove('magon');if(isNative&&!RD)statusBarFor(false);if(now||reduce){el.remove();return}el.classList.add('out');setTimeout(()=>el.remove(),200)}
function magSave(){if(!MG)return;const x=MG.x,a=MG.a,f=feedOf(x.src);if(x.link&&S.ideas.some(i=>i.url===x.link)){toast('Déjà dans tes idées · À lire');return}
 const it={id:uid(),kind:'read',title:x.title,url:x.link,sub:fname(f)+' · '+((a&&a.mins)||1)+' min'};const body=a?a.blocks.filter(z=>z[0]!=='img'&&z[0]!=='vid').map(z=>[z[0],z[1]]):null;
 if(body&&body.length>2){it.body=body;it.mins=a.mins;it.site=fname(f)}S.ideas.unshift(it);save();render();hap('success');toast('Gardé dans Idées · À lire')}
function newsAct(cmd,arg){switch(cmd){
 case 'newsopen':openNews(arg);return true;
 case 'newsfilter':newsSrc=arg||'all';NF.i=0;newsSig='';renderNews();hap('light');return true;
 case 'newsrefresh':if(!feeds().length){openSources();return true}refreshNews(true);hap('light');return true;
 case 'newssrc':openSources();return true;
 case 'newsadd':addSource(arg||'nsU');return true;
 case 'newsfeed':openFeedMore(arg);return true;
 case 'newsonly':if(open)closeSheet();newsSrc=arg;NF.i=0;newsSig='';renderNews();go('news');return true;
 case 'newsweb':{const f=feedOf(arg);if(f)openExt(f.site||f.url);return true}
 case 'newsren':{const f=feedOf(arg);if(!f)return true;promptSheet({icon:'edit',eye:'Source',title:'Renommer la source',fields:[{id:'nfT',ph:fhost(f),val:f.title||''}],ok:'Enregistrer',onok:()=>{f.title=fval('nfT').slice(0,60);save();newsSig='';renderNews();openSources();toast('Source renommée')}});return true}
 case 'newsdel':{const f=feedOf(arg);if(!f)return true;
  if(delArmId!=='f'+arg||Date.now()-delArm>4000){delArm=Date.now();delArmId='f'+arg;openFeedMore(arg);hap('warning');setTimeout(()=>{if(delArmId==='f'+arg&&open&&curSheetKey==='newsfeed'){delArmId=null;openFeedMore(arg)}},4100);return true}
  delArmId=null;feeds().splice(feeds().indexOf(f),1);nsLoad();NS.items=NS.items.filter(x=>x.src!==f.id);delete NS.at[f.id];delete NS.err[f.id];nsSave();save();if(newsSrc===f.id)newsSrc='all';newsSig='';renderNews();openSources();hap('success');toast('Source retirée');return true}
 case 'magclose':closeMag();return true;
 case 'magsave':magSave();return true;
 case 'magweb':if(MG&&MG.x.link)openExt(MG.x.link);return true}
 return false}
document.addEventListener('keydown',e=>{const t=e.target;
 if(e.key==='Enter'&&!e.isComposing&&t&&t.dataset&&t.dataset.nadd){e.preventDefault();e.stopPropagation();addSource(t.dataset.nadd);return}
 if(MG&&e.key==='Escape'){e.preventDefault();e.stopPropagation();closeMag();return}
 if(!MAC&&!MG&&!open&&!PR&&curScreen==='news'&&!(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))){if(e.key==='ArrowDown'||e.key==='PageDown'||e.key===' '){e.preventDefault();nfGo(1)}else if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();nfGo(-1)}}},true);

function renderMoi(){const p=S.profile,ed=expiryDays(),me=MAC?macPeerExpiry():null;
 let h=backTo('home')+pageHead('moi','');
 h+='<div class="card prof"><span class="av xl">'+esc(initial(p.name))+'</span><span class="pb"><b>'+esc(p.name)+'</b><span>'+esc([p.city,p.role].filter(Boolean).join(' · '))+'</span></span><button class="btn light sm" data-act="editprofile">Modifier</button></div>';
 h+='<button class="goal dark" data-act="sheet:bilan">'+waves()+'<span class="hk">Ce que je veux changer</span><span class="gq">'+esc(p.goal)+'</span><span class="gl">Voir mon bilan de la semaine'+svg('caret',14)+'</span></button>';
 h+='<div class="tiles">'+tile('clock',fmtMin(S.focus.todayMin),'de focus','sheet:focus')+tile('fire',streakDays()+' j','de série','sheet:bilan')+tile('book',S.reading.todayMin+'/'+S.reading.goalMin,'min lues','go:biblio')+'</div>';
 const th=['auto','clair','sombre'].map(k=>'<button class="'+(S.theme===k?'on':'')+'" data-act="theme:'+k+'">'+(MAC?svg(k==='auto'?'display':k==='clair'?'sun':'moon',14):'')+THEME_LABEL[k]+'</button>').join('');
 h+=sec('Réglages')+'<div class="list">'+
  '<div class="row"><span class="ri">'+svg('display',18)+'</span><span class="rb"><span class="rt">'+(MAC?'Apparence':'Thème')+'</span></span><span class="segc">'+th+'</span></div>'+
  '<button class="row" data-act="editmorning"><span class="ri">'+svg('sun',18)+'</span><span class="rb"><span class="rt">Rappel du matin</span></span><span class="rv">'+esc(p.morning)+'</span>'+chev()+'</button>'+
  '<button class="row" data-act="editfocus"><span class="ri">'+svg('clock',18)+'</span><span class="rb"><span class="rt">Durée du focus</span></span><span class="rv">'+p.focusMin+' min</span>'+chev()+'</button>'+
  '<button class="row" data-act="notif"><span class="ri">'+svg('bell',18)+'</span><span class="rb"><span class="rt">Notifications</span></span><span class="swi'+(S.notif?' on':'')+'"></span></button>'+
  '<button class="row" data-act="go:sync"><span class="ri">'+svg('sync',18)+'</span><span class="rb"><span class="rt">Synchronisation</span></span><span class="rv">'+esc(syShort())+'</span>'+chev()+'</button>'+
  (MAC?'<button class="row" data-act="go:install"><span class="ri">'+svg('download',18)+'</span><span class="rb"><span class="rt">Renouveler l\'app iPhone</span></span><span class="rv">'+(me!==null?(me>0?'J-'+me:'expirée'):'')+'</span>'+chev()+'</button>'
   :'<button class="row" data-act="go:install"><span class="ri">'+svg(isNative?'check':'share',18)+'</span><span class="rb"><span class="rt">'+(isNative?'Ton app iPhone':'Installer sur l\'iPhone')+'</span></span><span class="rv">'+(isNative&&ed!==null?(ed>0?'J-'+ed:'expire'):'')+'</span>'+chev()+'</button>')+
 '</div><div class="foot">'+(SY&&SY.key?'Tes données restent sur tes appareils, chiffrées de bout en bout.':'Tes données restent sur cet appareil.')+'</div>';
 document.getElementById('sc-moi').innerHTML=wrap(h);
}

function biblioMigrate(){let ch=false;for(const b of S.books){if(!b.importedAt){b.importedAt=Date.now()-S.books.indexOf(b)*1000;ch=true}if(b.status==='done'&&!b.finishedAt){b.finishedAt=b.importedAt;ch=true}}if(ch)save()}
function bySortFin(a,b){return (b.finishedAt||b.importedAt||0)-(a.finishedAt||a.importedAt||0)||a.title.localeCompare(b.title,'fr')}
function biblioGroups(view,books){
 const by=(keyFn,sortKeys)=>{const m=new Map();for(const b of books){const k=keyFn(b);if(!m.has(k))m.set(k,[]);m.get(k).push(b)}let keys=[...m.keys()];keys=sortKeys(keys);return keys.map(k=>({key:k,items:m.get(k)}))};
 if(view==='list')return[{label:null,items:books.slice().sort(bySortFin)}];
 if(view==='title')return by(b=>(b.title[0]||'#').toUpperCase(),ks=>ks.sort()).map(g=>({label:g.key,items:g.items.sort((a,b)=>a.title.localeCompare(b.title,'fr'))}));
 if(view==='author')return by(b=>b.author||'Auteur inconnu',ks=>ks.sort((a,b)=>a.localeCompare(b,'fr'))).map(g=>({label:g.key,items:g.items}));
 if(view==='genre')return by(b=>b.genre||'Sans genre',ks=>ks.sort((a,b)=>a==='Sans genre'?1:b==='Sans genre'?-1:a.localeCompare(b,'fr'))).map(g=>({label:g.key,items:g.items}));
 if(view==='rating')return by(b=>b.rating||0,ks=>ks.sort((a,b)=>b-a)).map(g=>({label:g.key?'★'.repeat(g.key):'Non noté',items:g.items.sort(bySortFin)}));
 return by(b=>{if(b.status==='done'&&b.finishedAt){const d=new Date(b.finishedAt);return d.getFullYear()*12+d.getMonth()}return b.status==='reading'?-1:-2},ks=>ks.sort((a,b)=>b-a)).map(g=>{let label;const k=g.key;if(k===-1)label='En cours';else if(k===-2)label='À lire';else{label=new Date(Math.floor(k/12),k%12,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});label=label.charAt(0).toUpperCase()+label.slice(1)}return{label,items:g.items.sort(bySortFin)}})}
function bookTile(b){const armed=delArmId===b.id&&Date.now()-delArm<4000;
 const pct=b.status==='done'?100:(b.pages?Math.round(b.page/b.pages*100):0);
 const line=pct+' %'+(b.status==='done'&&b.rating?' · <span class="bt-st">'+'★'.repeat(b.rating)+'</span>':'');
 return '<div class="bt"><button class="bt-c" data-act="reader:'+b.id+'">'+bcov(b,'bt-cov')+'</button>'
  +'<button class="bt-del'+(armed?' arm':'')+'" data-act="bookdel:'+b.id+'" aria-label="Supprimer le livre">'+svg(armed?'check':'trash',14)+'</button>'
  +'<div class="bt-t">'+esc(b.title)+'</div><div class="bt-bar'+(pct>=100?' done':'')+'"><i style="width:'+pct+'%"></i></div><div class="bt-s">'+line+'</div></div>'}
function biblioGridHTML(){const view=(S.read&&S.read.bView)||'month',q=bQuery.trim().toLowerCase();
 const all=q?S.books.filter(b=>(b.title+' '+(b.author||'')+' '+(b.genre||'')).toLowerCase().indexOf(q)>=0):S.books;
 if(!all.length)return '<div class="blib-empty">'+(q?'Aucun livre ne correspond.':'Aucun livre pour l\'instant. Touche + pour importer un PDF.')+'</div>';
 return biblioGroups(view,all).map(g=>'<div class="bgrp">'+(g.label?'<div class="bgrp-h"><span class="bgrp-t">'+esc(g.label)+'</span><span class="bgrp-n">'+svg('book',13)+plural(g.items.length,'livre')+'</span></div>':'')+'<div class="bgrid">'+g.items.map(bookTile).join('')+'</div></div>').join('')}
function renderBiblio(){biblioMigrate();const r=S.books.find(b=>b.status==='reading');const view=(S.read&&S.read.bView)||'month';
 const yearN=S.books.filter(b=>b.status==='done'&&b.finishedAt&&new Date(b.finishedAt).getFullYear()===new Date().getFullYear()).length;
 let h=backTo('home')+'<h1 class="bhd">Lecture</h1>';
 if(r)h+='<div style="margin:2px 0 16px">'+bookCard(r)+'</div>';
 h+='<div class="blib"><div class="blib-top"><div class="blib-c">'+svg('book',22)+'<div><div class="blib-n">'+plural(S.books.length,'livre')+'</div><div class="blib-sub">'+yearN+' cette année</div></div></div>'
  +'<div class="blib-act"><button class="blib-ib'+(bSearch?' on':'')+'" data-act="booksearch" aria-label="Rechercher">'+svg('search',18)+'</button><button class="blib-ib" data-act="bookimport" aria-label="Importer un PDF">'+svg('add',18)+'</button></div></div>'
  +(bSearch?'<input class="blib-q" id="bQ" type="text" placeholder="Rechercher un titre, un auteur…" value="'+esc(bQuery)+'">':'')
  +'<div class="blib-tabs">'+[['list','Liste','list'],['month','Par mois','cal'],['genre','Genre','grid'],['author','Auteur','person'],['rating','Note','star'],['title','Titre','text']].map(t=>'<button class="blib-tab'+(view===t[0]?' on':'')+'" data-act="bview:'+t[0]+'">'+svg(t[2],15)+'<span>'+t[1]+'</span></button>').join('')+'</div></div>';
 h+='<div id="bGroups">'+biblioGridHTML()+'</div>';
 if(S.concepts.length)h+=sec('Carnet','Tout voir','go:carnet',S.concepts.length)+'<div class="notes">'+S.concepts.slice(0,6).map(c=>'<div class="quote serif">'+esc(c.explanation)+(c.ref?'<div class="qr">'+esc(c.ref)+'</div>':'')+'</div>').join('')+'</div>';
 document.getElementById('sc-biblio').innerHTML=wrap(h);
 if(bSearch){const el=document.getElementById('bQ');if(el){el.focus();el.oninput=()=>{bQuery=el.value;clearTimeout(bQT);bQT=setTimeout(()=>{const g=document.getElementById('bGroups');if(g)g.innerHTML=biblioGridHTML()},160)}}}
}
let bQT=null;

/* ========== IMPORT DE LIVRES PDF ========== */
// pdf.js chargé à la demande (fichiers dans vendor/) ; le worker tourne via un blob pour marcher hors ligne (web, iPhone, Mac)
let PDFW=null,bookBusy=false;
function loadScript(src){return new Promise((res,rej)=>{const el=document.createElement('script');el.src=src;el.onload=()=>res();el.onerror=()=>rej(new Error('chargement'));document.head.appendChild(el)})}
async function ensurePdf(){
 if(!window.pdfjsLib)await loadScript('vendor/pdf.min.js');
 if(!window.pdfjsLib)throw new Error('pdf.js introuvable');
 if(!PDFW){const r=await fetch('vendor/pdf.worker.min.js');const t=await r.text();PDFW=URL.createObjectURL(new Blob([t],{type:'text/javascript'}))}
 pdfjsLib.GlobalWorkerOptions.workerSrc=PDFW;
}
// lignes extraites -> paragraphes : on recolle les retours à la ligne « doux » (fin de ligne sans ponctuation, suite en minuscule)
function joinParagraphs(text){const lines=text.split('\n').map(l=>l.replace(/\s+/g,' ').trim());const paras=[];let cur='';
 for(const ln of lines){if(!ln){if(cur){paras.push(cur);cur=''}continue}
  if(!cur){cur=ln;continue}
  const soft=!/[.!?…»:)"]$/.test(cur)&&/^[a-zà-ÿ(«"']/.test(ln);
  if(soft)cur+=' '+ln;else{paras.push(cur);cur=ln}}
 if(cur)paras.push(cur);return paras}
async function pdfPageImages(page){const out=[];let ops;try{ops=await page.getOperatorList()}catch(e){return out}
 const OPS=(window.pdfjsLib&&pdfjsLib.OPS)||{};const names=[];
 for(let i=0;i<ops.fnArray.length;i++){const fn=ops.fnArray[i];if(fn===OPS.paintImageXObject||fn===OPS.paintJpegXObject||fn===OPS.paintImageXObjectRepeat){const nm=ops.argsArray[i]&&ops.argsArray[i][0];if(nm&&names.indexOf(nm)<0)names.push(nm)}}
 for(const name of names){try{const img=await new Promise(res=>{let done=false;try{page.objs.get(name,v=>{if(!done){done=true;res(v)}})}catch(e){res(null)}setTimeout(()=>{if(!done){done=true;res(null)}},1500)});const d=pdfImgToDataURL(img);if(d)out.push(d)}catch(e){}}
 return out}
function pdfImgToDataURL(img){try{if(!img)return'';const w=img.width,h=img.height;if(!w||!h||w<70||h<70)return'';
  const mx=680,sc=Math.min(1,mx/w),cw=Math.round(w*sc),ch=Math.round(h*sc);
  const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const ctx=cv.getContext('2d');
  const bmp=img.bitmap||(typeof ImageBitmap!=='undefined'&&img instanceof ImageBitmap?img:null);
  if(bmp){ctx.drawImage(bmp,0,0,cw,ch)}
  else if(img.data&&img.data.length){const src=img.data,tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;const tctx=tmp.getContext('2d'),id=tctx.createImageData(w,h),dst=id.data;
   if(src.length===w*h*4){dst.set(src)}
   else if(src.length===w*h*3){for(let p=0,q=0;p<src.length;p+=3,q+=4){dst[q]=src[p];dst[q+1]=src[p+1];dst[q+2]=src[p+2];dst[q+3]=255}}
   else if(src.length===w*h){for(let p=0,q=0;p<src.length;p++,q+=4){dst[q]=dst[q+1]=dst[q+2]=src[p];dst[q+3]=255}}
   else return'';
   tctx.putImageData(id,0,0);ctx.drawImage(tmp,0,0,cw,ch)}
  else return'';
  return cv.toDataURL('image/jpeg',0.74)}catch(e){return''}}
// le PDF d'origine est gardé sur l'appareil (IndexedDB, hors synchro) pour le lecteur PDF simple
function pdfDB(){return new Promise((res,rej)=>{const r=indexedDB.open('me-pdf',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function pdfPut(id,blob){const buf=blob instanceof ArrayBuffer?blob:await blob.arrayBuffer();const db=await pdfDB();return new Promise((res,rej)=>{const t=db.transaction('f','readwrite');t.objectStore('f').put(buf,id);t.oncomplete=()=>res(true);t.onerror=()=>rej(t.error)})}
async function pdfGet(id){try{const db=await pdfDB();return await new Promise(res=>{const q=db.transaction('f').objectStore('f').get(id);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}}
async function pdfDel(id){try{const db=await pdfDB();db.transaction('f','readwrite').objectStore('f').delete(id)}catch(e){}}
function abToB64(ab){const u=new Uint8Array(ab);let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
function b64ToAb(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u.buffer}
// récupère le PDF : local d'abord, sinon depuis le Mac sur le même Wi-Fi (puis mis en cache local)
async function pdfEnsure(id){let f=null;try{f=await pdfGet(id)}catch(e){}if(f)return f;
 if(isNative&&typeof SY!=='undefined'&&SY&&SY.mac){try{const ab=await pdfFetchMac(id);if(ab){try{await pdfPut(id,ab)}catch(e){}return ab}}catch(e){}}
 return null}
// Mac : recopie sur le disque les PDF des livres déjà importés (depuis IndexedDB) pour pouvoir les servir à l'iPhone
async function pdfSyncToMac(){if(!MAC)return;let done={};try{done=JSON.parse(localStorage.getItem('me-pdfmac')||'{}')}catch(e){}
 for(const b of (S.books||[])){if(!b||!b.id||done[b.id])continue;let f=null;try{f=await pdfGet(b.id)}catch(e){}if(!f)continue;
  try{const ab=f.arrayBuffer?await f.arrayBuffer():f;const ok=await mac('pdfStore',{id:b.id,b64:abToB64(ab)});if(ok){done[b.id]=1;try{localStorage.setItem('me-pdfmac',JSON.stringify(done))}catch(e){}}}catch(e){}}}
async function pdfFetchMac(id){const m=SY.mac;if(!m)return null;const port=m.port||47470;
 const tries=[m.addr,m.host].concat(m.ips||[]).filter((a,i,arr)=>a&&arr.indexOf(a)===i);
 for(const a of tries){try{const r=await netReq({url:'http://'+a+':'+port+'/me/pdf/'+encodeURIComponent(id),method:'GET',timeout:20000});
   if(r.status===200&&typeof r.data==='string'&&r.data.length>100)return b64ToAb(r.data.trim())}catch(e){}}
 return null}
function pdfAttach(b,ok){const inp=document.createElement('input');inp.type='file';inp.accept='application/pdf,.pdf';inp.style.display='none';document.body.appendChild(inp);
 inp.addEventListener('change',async()=>{const f=inp.files&&inp.files[0];inp.remove();if(!f)return;
  try{toast('Enregistrement du PDF…');await pdfPut(b.id,f);ok()}catch(e){toast('Impossible de garder le PDF : '+((e&&e.message)||'stockage indisponible'))}});
 inp.click()}
function bookImport(){if(bookBusy){toast('Import déjà en cours…');return}
 const inp=document.createElement('input');inp.type='file';inp.accept='application/pdf,.pdf';inp.style.display='none';
 document.body.appendChild(inp);
 inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];inp.remove();if(f)pdfToBook(f)});
 inp.click()}
async function pdfToBook(file){bookBusy=true;
 try{toast('Lecture du PDF…');await ensurePdf();
  const buf=new Uint8Array(await file.arrayBuffer());
  const pdf=await pdfjsLib.getDocument({data:buf,isEvalSupported:false}).promise;
  const n=pdf.numPages;let cover='';const body=[];const wantImg=n<=400;let imgN=0;const seenImg=new Set();
  try{const pg=await pdf.getPage(1),v0=pg.getViewport({scale:1}),sc=Math.min(2,360/v0.width),vp=pg.getViewport({scale:sc});
   const cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);
   await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;cover=cv.toDataURL('image/jpeg',0.72)}catch(e){}
  for(let i=1;i<=n;i++){const page=await pdf.getPage(i);const tc=await page.getTextContent();let lines='',lb='';
   for(const it of tc.items){lb+=it.str;if(it.hasEOL){lines+=lb.trim()+'\n';lb=''}else lb+=' '}
   if(lb.trim())lines+=lb.trim()+'\n';
   for(const p of joinParagraphs(lines))body.push(['p',p]);
   if(wantImg&&imgN<200){try{const imgs=await pdfPageImages(page);for(const d of imgs){if(imgN>=200)break;const sig=d.length+':'+d.slice(-56);if(seenImg.has(sig))continue;seenImg.add(sig);body.push(['img',d]);imgN++}}catch(e){}}
   try{page.cleanup&&page.cleanup()}catch(e){}
   if(i%10===0||i===n)toast('Lecture du PDF… '+i+'/'+n+(imgN?' · '+imgN+' ill.':''));
   if(i%4===0)await new Promise(r=>setTimeout(r,0));}
  const paras=body.filter(x=>x[0]==='p');
  if(!paras.length){toast('Aucun texte trouvé (PDF sans doute scanné)');bookBusy=false;return}
  let title=(file.name||'Livre').replace(/\.pdf$/i,'').replace(/[_]+/g,' ').trim()||'Livre',author='';
  try{const md=await pdf.getMetadata();if(md&&md.info){if(md.info.Title&&md.info.Title.trim())title=md.info.Title.trim();if(md.info.Author&&md.info.Author.trim())author=md.info.Author.trim()}}catch(e){}
  const colors=['#C94B3A','#3E6B8C','#5B7A52','#8C5A3E','#6D5B8C','#B06A2E'];
  const chars=paras.reduce((a,x)=>a+x.length,0);
  // on enregistre le livre AVANT tout : rien ne doit empêcher sa sauvegarde (l'iPhone perdait le livre si le stockage du PDF bloquait)
  const bid=uid();
  const b={id:bid,title,author,color:colors[S.books.length%colors.length],cover,pages:n,page:0,status:'reading',body};
  S.books.unshift(b);try{if(typeof SY!=='undefined'&&SY&&SY.pristine){SY.pristine=false;sySave()}}catch(e){}  // cet appareil a une vraie donnée : il ne doit plus « adopter » les listes de l'autre et perdre ce livre
  save();render();hap('success');
  toast(chars>600000?'Livre importé (volumineux : la synchro peut être lente)':'Livre importé');
  // le PDF d'origine est gardé ensuite, sans bloquer (délai de sécurité pour iOS) ; sert au lecteur PDF
  const stored=await Promise.race([pdfPut(bid,file).then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),8000))]);
  if(!stored)toast('Livre ajouté. Le mode PDF ne sera pas dispo pour ce livre sur cet appareil.');
  if(MAC){try{const ab=await file.arrayBuffer();await mac('pdfStore',{id:bid,b64:abToB64(ab)})}catch(e){}}  // copie servie à l'iPhone sur le Wi-Fi
  openReader('b',b.id);
 }catch(e){toast('Import impossible : '+((e&&e.message)||'PDF illisible'))}
 bookBusy=false}
function bookDel(id){if(delArmId!==id||Date.now()-delArm>4000){delArm=Date.now();delArmId=id;render();hap('warning');setTimeout(()=>{if(delArmId===id&&Date.now()-delArm>=4000){delArmId=null;render()}},4100);return}
 delArmId=null;const b=S.books.find(x=>x.id===id);if(b){S.books=S.books.filter(x=>x!==b);pdfDel(id);delete S.readPos['b:'+id];save();render();hap('success');toast('Livre supprimé')}}

/* ========== CARNET : passages gardés, rangés par source ========== */
function carnetSrc(c){return c.src||((c.ref||'').split(' · ')[0])||'Autres'}
function renderCarnet(){const el=document.getElementById('sc-carnet');if(!el)return;const notes=S.concepts||[];
 let h=pageHead('carnet','Tes passages gardés — sélectionne du texte en lecture pour en ajouter.');
 if(!notes.length){el.innerHTML=h+'<div class="empty"><div class="emoji">'+svg('bookmark',26)+'</div><b>Ton carnet est vide</b><p>Pendant une lecture, sélectionne un passage puis touche « Ajouter au carnet ».</p></div>';return}
 const groups={},order=[];notes.forEach(c=>{const k=carnetSrc(c);if(!groups[k]){groups[k]=[];order.push(k)}groups[k].push(c)});
 order.forEach(k=>{const arr=groups[k];h+=sec(k,null,null,arr.length)+'<div class="notes">'+arr.map(c=>'<div class="quote serif cnote"><button class="cnote-x" data-act="cardel:'+c.id+'" aria-label="Supprimer">'+svg('close',13)+'</button>'+esc(c.explanation)+(c.ref?'<div class="qr">'+esc(c.ref)+'</div>':'')+'</div>').join('')+'</div>'});
 el.innerHTML=h}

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
let RD=null,rdTimer=null,rdChromeT=null,rdScrollT=null,rdSaveT=null,rdLastY=0,rdSel='',rdSelClearedAt=0,rdPanelSel='',rdSelPage=0,rdHideT=null,rdArm='';
function rdTheme(){const t=S.read.theme;return t==='auto'?(themeNow()==='clair'?'papier':'nuit'):t}
function rdIsLight(){return rdTheme()!=='nuit'}
function rdData(kind,id){
 if(kind==='b'){const b=S.books.find(x=>x.id===id);if(!b)return null;const own=!!(b.body&&b.body.length);
  return{kind,id,key:'b:'+id,book:b,sample:!own,title:own?(b.chapter||b.title):BOOK_SAMPLE.title,kicker:(own?'':BOOK_SAMPLE.kicker+' · ')+b.title.toUpperCase(),meta:b.author,blocks:own?b.body:BOOK_SAMPLE.blocks}}
 const it=S.ideas.find(x=>x.id===id);if(!it||!it.body||!it.body.length)return null;
 return{kind,id,key:'a:'+id,item:it,title:it.title,kicker:(it.site||'ARTICLE').toUpperCase(),meta:'',blocks:it.body}}
// typographie française : espaces insécables autour des guillemets et avant : ; ! ?
function typoFR(t){return t.replace(/« /g,'«\u00A0').replace(/ »/g,'\u00A0»').replace(/ :/g,'\u00A0:').replace(/ ([;!?])/g,'\u202F$1')}
function rdBlocksHTML(blocks){return blocks.map((b,i)=>{const at=' data-b="'+i+'"';if(b[0]==='img')return '<figure'+at+'><img src="'+esc(b[1])+'" alt="" loading="lazy" decoding="async" onerror="this.closest(\'figure\').remove()">'+(b[2]?'<figcaption>'+esc(b[2])+'</figcaption>':'')+'</figure>';if(b[0]==='vid')return '';const t=typoFR(esc(b[1]));return b[0]==='h2'?'<h2'+at+'>'+t+'</h2>':b[0]==='q'?'<blockquote'+at+'>'+t+'</blockquote>':b[0]==='li'?'<p class="li"'+at+'>'+t+'</p>':'<p'+at+'>'+t+'</p>'}).join('')}
// chapitres : les vrais titres (h2) + les paragraphes qui ressemblent à des titres (PDF sans balises)
function rdLooksHeading(s){if(!s)return false;const t=s.trim();if(t.length<3||t.length>64)return false;if(/[.!?,;:]$/.test(t))return false;
 if(/^(chap(itre|ter)?|partie|part\b|section|livre|introduction|conclusion|pr[ée]face|[ée]pilogue|prologue|avant[- ]propos|sommaire|annexe|remerciements)\b/i.test(t))return true;
 if(/^\d{1,3}[\.\)]\s+\S/.test(t))return true;
 const L=t.replace(/[^A-Za-zÀ-ÿ]/g,'');if(L.length>=4&&L===L.toUpperCase())return true;
 return false}
function rdChapters(){if(!RD)return [];const out=[];RD.blocks.forEach((b,i)=>{if(b[0]==='h2')out.push({i,t:b[1],sub:false});else if(b[0]==='p'&&rdLooksHeading(b[1]))out.push({i,t:b[1],sub:true})});return out}
function rdScrollToBlock(i){const sc=document.getElementById('rdScroll'),t=document.querySelector('#rdBody [data-b="'+i+'"]');if(!sc||!t)return;
 const y=sc.scrollTop+(t.getBoundingClientRect().top-sc.getBoundingClientRect().top)-64;sc.scrollTo({top:Math.max(0,y),behavior:'smooth'})}
function rdGoPage(n){const sc=document.getElementById('rdScroll');if(!sc||RD.kind!=='b')return;const b=RD.book;n=Math.max(1,Math.min(b.pages||1,n|0));
 if(RD.pdf){const d=document.querySelector('#rdBody .pdfp[data-p="'+n+'"]');if(d){const y=sc.scrollTop+d.getBoundingClientRect().top-sc.getBoundingClientRect().top-70;sc.scrollTo({top:Math.max(0,y),behavior:'smooth'})}return}
 const frac=(b.pages>1)?(n-1)/(b.pages-1):0;sc.scrollTo({top:frac*(sc.scrollHeight-sc.clientHeight),behavior:'smooth'});
 b.page=n;b.status=b.page>=b.pages?'done':'reading';save();const pg=document.getElementById('rdPage');if(pg)pg.textContent='p. '+b.page+' / '+b.pages}
function rdMapHTML(){const ch=RD.pdf?[]:rdChapters(),isB=RD.kind==='b',b=RD.book;
 let h='<div class="grip" data-act="rd-mapclose"></div><div class="rpe">PLAN DU LIVRE</div>';
 if(isB)h+='<div class="rdm-go"><input id="rdGoPage" class="rdm-inp" type="number" min="1" max="'+b.pages+'" inputmode="numeric" placeholder="Page (1–'+b.pages+')"><button class="rpa acc" data-act="rd-gopage">Aller</button></div>';
 if(ch.length)h+='<div class="rpe" style="margin:14px 2px 8px">CHAPITRES</div><div class="rdm-list">'+ch.map(c=>'<button class="rdm-ch'+(c.sub?' sub':'')+'" data-act="rd-goch:'+c.i+'">'+esc(c.t.length>72?c.t.slice(0,72)+'…':c.t)+'</button>').join('')+'</div>';
 else h+='<div class="rph" style="margin-top:12px">'+(RD.pdf?'En mode PDF, utilise la page pour te déplacer.':'Aucun chapitre détecté dans ce texte.')+'</div>';
 return h}
function rdEndHTML(){if(RD.kind==='b'){const b=RD.book;
  return '<div class="rd-end" id="rdEnd"><div class="rde-k">'+(RD.sample?'FIN DE L\'EXTRAIT':'FIN DU CHAPITRE')+'</div><div class="rde-t">Où en es-tu dans « '+esc(b.title)+' » ?</div>'+
  '<div class="rde-pg"><button class="rp-b" data-act="rd-page:-10">−10</button><button class="rp-b" data-act="rd-page:-1">−1</button><div class="rde-n" id="rdPage">p. '+b.page+' / '+b.pages+'</div><button class="rp-b" data-act="rd-page:1">+1</button><button class="rp-b" data-act="rd-page:10">+10</button></div>'+
  '<div class="rde-lbl">Ta note</div><div class="rde-rate">'+[1,2,3,4,5].map(i=>'<button class="rde-star'+((b.rating||0)>=i?' on':'')+'" data-act="rd-rate:'+i+'" aria-label="'+i+'/5">'+svg((b.rating||0)>=i?'starf':'star',24)+'</button>').join('')+'</div>'+
  '<div class="rde-lbl">Genre</div><div class="rde-gen">'+['Roman','Essai','BD','Jeunesse','Pro','Autre'].map(g=>'<button class="rde-gchip'+(b.genre===g?' on':'')+'" data-act="rd-genre:'+g+'">'+esc(g)+'</button>').join('')+'</div>'+
  '</div>'}
 const it=RD.item;return '<div class="rd-end"><div class="rde-k">FIN DE L\'ARTICLE</div><div class="rde-row"><button class="rp-b acc" data-act="rd-done">'+svg('check',18)+(it.done?'Lu':'Marquer comme lu')+'</button>'+(it.url?'<button class="rp-b" data-act="rd-source">Source</button>':'')+'</div></div>'}
let rdIO=null;
async function rdPdfStart(file,done){const host=document.getElementById('rdBody'),sc=document.getElementById('rdScroll');
 try{await ensurePdf();const raw=file.arrayBuffer?await file.arrayBuffer():file;const doc=await pdfjsLib.getDocument({data:new Uint8Array(raw.slice(0)),isEvalSupported:false}).promise;
  if(!RD||!document.getElementById('rdBody'))return;RD.pdfDoc=doc;const n=doc.numPages;RD.pdfN=n;
  const W=Math.max(240,Math.min(sc.clientWidth-16,940));RD.pdfW=W;
  const p1=await doc.getPage(1),v1=p1.getViewport({scale:1}),H=Math.round(v1.height*W/v1.width);
  host.innerHTML=Array.from({length:n},(_,i)=>'<div class="pdfp" data-p="'+(i+1)+'" style="width:'+W+'px;height:'+H+'px"></div>').join('');
  rdIO=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)rdPdfRender(e.target);else rdPdfFree(e.target)}},{root:sc,rootMargin:'1400px 0px'});
  host.querySelectorAll('.pdfp').forEach(d=>rdIO.observe(d));
  if(done)requestAnimationFrame(done)
 }catch(e){toast('Lecteur PDF impossible : '+((e&&e.message)||'erreur'))}}
async function rdPdfRender(div){if(!RD||!RD.pdfDoc||div.dataset.r==='1')return;div.dataset.r='1';
 try{const pg=await RD.pdfDoc.getPage(+div.dataset.p),W=RD.pdfW,v1=pg.getViewport({scale:1}),k=W/v1.width,dpr=Math.min(2,window.devicePixelRatio||1),vp=pg.getViewport({scale:k*dpr});
  let cv=div.querySelector('canvas');if(!cv){cv=document.createElement('canvas');div.appendChild(cv)}
  cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);cv.style.width=W+'px';cv.style.height=Math.round(v1.height*k)+'px';div.style.height=cv.style.height;
  await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;await rdPdfText(pg,div,k);pg.cleanup&&pg.cleanup()}catch(e){div.dataset.r='0'}}
// Les pages PDF sont dessinees en canvas : sans cette couche de texte transparente,
// rien n'est selectionnable et le carnet reste inatteignable.
async function rdPdfText(pg,div,k){try{if(div.querySelector('.pdft'))return;
 const tc=await pg.getTextContent();if(!tc||!tc.items||!tc.items.length)return;
 if(!RD||div.dataset.r!=='1')return;
 const vp=pg.getViewport({scale:k}),layer=document.createElement('div');layer.className='pdft';
 div.style.setProperty('--scale-factor',k);div.appendChild(layer);
 const task=pdfjsLib.renderTextLayer({textContentSource:tc,textContent:tc,container:layer,viewport:vp,textDivs:[]});
 await (task&&task.promise?task.promise:task)}catch(e){}}
function rdPdfFree(div){div.dataset.r='0';const cv=div.querySelector('canvas');if(cv){cv.width=0;cv.height=0}const tl=div.querySelector('.pdft');if(tl)tl.remove()}
function rdPdfStop(){try{if(rdIO)rdIO.disconnect()}catch(e){}rdIO=null;try{if(RD&&RD.pdfDoc)RD.pdfDoc.destroy()}catch(e){}}
function rdPdfPage(p){const N=RD.pdfN||RD.book.pages||1;return Math.max(1,Math.min(N,Math.round(p*(N-1))+1))}
function rdProgress(){const sc=document.getElementById('rdScroll');if(!sc)return 0;const max=sc.scrollHeight-sc.clientHeight;return max>0?Math.min(1,Math.max(0,sc.scrollTop/max)):1}
function rdLeftText(p){const left=Math.max(0,Math.ceil(RD.mins*(1-p)));return Math.round(p*100)+' % · '+(left?left+' min restante'+(left>1?'s':''):'terminé')}
function rdUpdate(){if(!RD)return;const p=rdProgress();const bar=document.getElementById('rdBar');if(bar)bar.style.width=(p*100).toFixed(1)+'%';const l=document.getElementById('rdLeft');
 if(l){if(RD.pdf&&RD.pdfN){const n=rdPdfPage(p);RD.book.page=n;l.textContent='p. '+n+' / '+RD.pdfN+' · '+Math.round(p*100)+' %'}else l.textContent=rdLeftText(p)}}
function rdViewRow(){if(!RD||RD.kind!=='b'||RD.sample)return '';return '<div class="rp-lbl">Lecteur</div><div class="rp-row"><button class="rp-b'+(!RD.pdf?' on':'')+'" data-act="rd-view:text">Livre</button><button class="rp-b'+(RD.pdf?' on':'')+'" data-act="rd-view:pdf">PDF</button></div>'}
function rdPopHTML(){const st=S.read,th=rdTheme(),lh=st.lh||1.6,ill=st.illus!==false;
 const sw='<div class="rp-lbl">Couleur de la page</div><div class="rp-sws">'+[['papier','Papier','#FFFFFF','#37352F'],['creme','Crème','#FBF6EC','#4A4038'],['sepia','Sépia','#F4ECDD','#46372A'],['gris','Gris','#DADAD6','#2E2E2B'],['encre','Encre','#10151E','#C3CCD8'],['nuit','Nuit','#191919','#D9D9D6']].map(t=>'<button class="rp-sw'+(th===t[0]?' on':'')+'" data-act="rd-theme:'+t[0]+'" style="background:'+t[2]+';color:'+t[3]+'" title="'+t[1]+'"><span>Aa</span>'+t[1]+'</button>').join('')+'</div>';
 if(RD&&RD.pdf)return rdViewRow()+sw;
 return rdViewRow()+'<div class="rp-lbl">Taille</div><div class="rp-row"><button class="rp-b" data-act="rd-size:-1" aria-label="Texte plus petit" style="font-size:14px">A</button><div class="rp-v">'+st.size+'</div><button class="rp-b" data-act="rd-size:1" aria-label="Texte plus grand" style="font-size:22px">A</button></div>'+
 '<div class="rp-lbl">Interligne</div><div class="rp-row"><button class="rp-b" data-act="rd-lh:-1" aria-label="Interligne plus serré">'+rdIco('lh-')+'</button><div class="rp-v">'+lh.toFixed(1)+'</div><button class="rp-b" data-act="rd-lh:1" aria-label="Interligne plus aéré">'+rdIco('lh+')+'</button></div>'+
 '<div class="rp-lbl">Forme</div><div class="rp-row"><button class="rp-b'+(st.font==='serif'?' on':'')+'" data-act="rd-font:serif" style="font-family:ui-serif,Georgia,serif">Serif</button><button class="rp-b'+(st.font==='sans'?' on':'')+'" data-act="rd-font:sans" style="font-family:-apple-system,system-ui,sans-serif">Sans</button></div>'+
 '<div class="rp-lbl">Illustrations</div><div class="rp-row"><button class="rp-b'+(ill?' on':'')+'" data-act="rd-illus:1"'+(ill?' aria-pressed="true"':'')+'>Avec</button><button class="rp-b'+(!ill?' on':'')+'" data-act="rd-illus:0"'+(!ill?' aria-pressed="true"':'')+'>Sans</button></div>'+
 '<div class="rp-lbl">Couleur de la page</div><div class="rp-sws">'+[['papier','Papier','#FFFFFF','#37352F'],['creme','Crème','#FBF6EC','#4A4038'],['sepia','Sépia','#F4ECDD','#46372A'],['gris','Gris','#DADAD6','#2E2E2B'],['encre','Encre','#10151E','#C3CCD8'],['nuit','Nuit','#191919','#D9D9D6']].map(t=>'<button class="rp-sw'+(th===t[0]?' on':'')+'" data-act="rd-theme:'+t[0]+'" style="background:'+t[2]+';color:'+t[3]+'" title="'+t[1]+'"><span>Aa</span>'+t[1]+'</button>').join('')+'</div>'}
function rdIco(k){const s='width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"';
 if(k==='lh-')return '<svg '+s+'><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
 return '<svg '+s+'><path d="M4 4h16M4 12h16M4 20h16"/></svg>'}
function rdApply(keep){const el=document.getElementById('reader');const p=keep?rdProgress():0;
 el.classList.remove('t-nuit','t-sepia','t-papier','t-creme','t-gris','t-encre','f-serif','f-sans');el.classList.add('t-'+rdTheme(),'f-'+S.read.font);el.style.setProperty('--rfs',S.read.size+'px');el.style.setProperty('--rlh',S.read.lh||1.6);el.classList.toggle('no-illus',S.read.illus===false);
 const pop=document.getElementById('rdPop');if(pop)pop.innerHTML=rdPopHTML();
 if(keep){const sc=document.getElementById('rdScroll');sc.scrollTop=p*(sc.scrollHeight-sc.clientHeight);rdUpdate()}
 if(isNative&&el.classList.contains('chrome'))statusBarFor(true);
 macChrome()}
function openReader(kind,id){openReaderNow(kind,id,null);
 if(kind==='b'){const b=S.books.find(x=>x.id===id);
  if(b&&b.view==='pdf'){let acted=false;const t=setTimeout(()=>{acted=true},12000);
   pdfEnsure(id).then(f=>{if(acted)return;acted=true;clearTimeout(t);
     if(f&&RD&&RD.kind==='b'&&RD.id===id)openReaderNow('b',id,f);
     else if(!f&&b.view==='pdf'){b.view='text';save();toast('PDF introuvable ici — ouvre Me sur le Mac (même Wi-Fi) ou ré-importe le livre')}
   }).catch(()=>{clearTimeout(t)})}}}
function openReaderNow(kind,id,pdfFile){const d=rdData(kind,id);if(!d){if(kind==='a')openArticleEdit(id);return}
 RD=d;RD.pdf=!!pdfFile;const words=d.blocks.reduce((a,b)=>a+(b[0]==='img'||b[0]==='vid'?0:(b[1]||'').split(/\s+/).length),0);RD.mins=Math.max(1,Math.round(words/230));
 const el=document.getElementById('reader');el.className='reader'+(RD.pdf?' pdfmode':'');
 el.innerHTML='<div class="rd-scroll" id="rdScroll" tabindex="-1"><article class="rd" lang="fr">'+
  (RD.pdf?'':'<div class="rd-kicker">'+esc(d.kicker)+'</div><h1 class="rd-title">'+esc(d.title)+'</h1>'+
  '<div class="rd-meta">'+(d.meta?esc(d.meta)+' · ':'')+RD.mins+' min de lecture</div>')+
  (RD.pdf?'<div class="rd-pdf" id="rdBody"></div>':'<div class="rd-body" id="rdBody">'+rdBlocksHTML(d.blocks)+'</div>')+rdEndHTML()+'</article></div>'+
  '<div class="rd-fade-t"><i id="rdBar"></i></div><div class="rd-fade-b"></div>'+
  '<div class="rd-top"><div class="rd-tt"><b>'+esc(kind==='b'?d.book.title:(d.item.site||d.title))+'</b><span id="rdLeft"></span></div><button class="rd-aa" data-act="rd-aa" aria-label="Affichage">Aa</button></div>'+
  '<div class="rd-pop" id="rdPop"></div>'+
  '<button class="glass rd-exit" data-act="rd-exit" aria-label="Quitter la lecture">'+svg('close',22)+'</button>'+
  '<button class="glass rd-mapb" data-act="rd-map" aria-label="Plan du livre">'+svg('list',22)+'</button>'+
  '<button class="glass rd-ask" data-act="rd-ask" aria-label="Assistant de lecture">'+svg('magic',22)+'</button>'+
  '<button class="rd-selbtn" id="rdSelBtn" data-act="rd-save">'+svg('bookmark',16)+'Ajouter au carnet</button>'+
  '<div class="rd-map-pnl" id="rdMap"></div>'+
  '<div class="rd-panel" id="rdPanel"></div>';
 rdApply(false);
 const sc=document.getElementById('rdScroll');sc.addEventListener('scroll',rdOnScroll,{passive:true});sc.addEventListener('click',rdOnTap);
 document.body.classList.add('reading');
 const restore=()=>{const pos=S.readPos[d.key]||0;sc.scrollTop=pos*(sc.scrollHeight-sc.clientHeight);rdLastY=sc.scrollTop;rdUpdate()};
 if(RD.pdf)rdPdfStart(pdfFile,restore);else requestAnimationFrame(restore);
 clearInterval(rdTimer);rdTimer=setInterval(()=>{if(document.visibilityState==='visible'){rollDay();addStat('r',1);save()}},60000);
 if(kind==='b'&&d.book.status==='to_read'){d.book.status='reading';save()}
 if(isNative)nat('StatusBar','hide',{animation:'FADE'});
 if(MAC)setTimeout(()=>{try{sc.focus({preventScroll:true})}catch(e){}},50); // flèches / espace pour défiler
 hap('light')}
function closeReader(){if(!RD)return;rdPdfStop();S.readPos[RD.key]=rdProgress();save();clearInterval(rdTimer);rdTimer=null;clearTimeout(rdChromeT);
 const el=document.getElementById('reader');el.classList.remove('chrome','pop','ask','map','scrolling');rdHideSelBtn();document.body.classList.remove('reading');
 if(isNative){statusBarFor(false);nat('StatusBar','show',{animation:'FADE'})}
 RD=null;macChrome();hap('light');render()}
function setChrome(on){const el=document.getElementById('reader');if(!el)return;el.classList.toggle('chrome',on);if(!on)el.classList.remove('pop');clearTimeout(rdChromeT);
 if(isNative){if(on){statusBarFor(true);nat('StatusBar','show',{animation:'FADE'})}else nat('StatusBar','hide',{animation:'FADE'})}
 if(on)rdChromeT=setTimeout(()=>{if(!el.classList.contains('pop'))setChrome(false)},4000)}
function rdOnTap(e){if(e.target.closest('[data-act],a,button'))return;const s=window.getSelection();if(s&&s.toString().trim())return;
 const el=document.getElementById('reader');if(el.classList.contains('ask')){el.classList.remove('ask');return}
 if(el.classList.contains('map')){el.classList.remove('map');return}
 if(el.classList.contains('pop')){el.classList.remove('pop');setChrome(true);return}
 setChrome(!el.classList.contains('chrome'))}
function rdOnScroll(){const sc=document.getElementById('rdScroll');if(!sc||!RD)return;const el=document.getElementById('reader');const y=sc.scrollTop;
 if(Math.abs(y-rdLastY)>3){el.classList.add('scrolling');if(el.classList.contains('chrome')&&!el.classList.contains('pop'))setChrome(false)}
 rdLastY=y;clearTimeout(rdScrollT);rdScrollT=setTimeout(()=>el.classList.remove('scrolling'),650);
 rdUpdate();clearTimeout(rdSaveT);rdSaveT=setTimeout(()=>{if(RD){S.readPos[RD.key]=rdProgress();save()}},400)}
// sélection de texte : mémorisée pour l'assistant (toucher le bouton peut l'effacer juste avant)
document.addEventListener('selectionchange',()=>{if(!RD)return;const s=window.getSelection();const t=s?s.toString().replace(/\s+/g,' ').trim():'';const body=document.getElementById('rdBody');
 if(t&&body&&s.anchorNode&&body.contains(s.anchorNode)){rdSel=t;try{const an=s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement;const pp=an&&an.closest?an.closest('.pdfp'):null;rdSelPage=pp?+pp.dataset.p:0}catch(e){rdSelPage=0}rdShowSelBtn(s)}else if(!t){rdSelClearedAt=Date.now();rdHideSelBtnSoon()}});
// iOS efface la selection des qu'on touche le bouton, avant meme le clic :
// on met le passage de cote au premier contact.
['pointerdown','touchstart'].forEach(ev=>document.addEventListener(ev,e=>{
 if(!RD||!e.target||!e.target.closest)return;
 if(e.target.closest('#rdSelBtn')){const t=rdCurrentSel();if(t)rdArm=t}},true));
function rdShowSelBtn(s){const btn=document.getElementById('rdSelBtn'),el=document.getElementById('reader');if(!btn||!el)return;
 clearTimeout(rdHideT);rdHideT=null;
 try{const r=s.getRangeAt(0).getBoundingClientRect();if(!r||(!r.width&&!r.height))return;const rb=el.getBoundingClientRect();
  let x=r.left+r.width/2-rb.left,y=r.top-rb.top-48;x=Math.max(72,Math.min(rb.width-72,x));if(y<12)y=r.bottom-rb.top+12;
  btn.style.left=x+'px';btn.style.top=y+'px';btn.classList.add('on')}catch(e){}}
function rdHideSelBtn(){clearTimeout(rdHideT);rdHideT=null;rdSel='';rdArm='';rdSelPage=0;
 const btn=document.getElementById('rdSelBtn');if(btn)btn.classList.remove('on')}
// Le passage reste valable tant que le bouton est a l'ecran, pas 1,2 seconde.
function rdHideSelBtnSoon(){clearTimeout(rdHideT);rdHideT=setTimeout(rdHideSelBtn,4500)}
function rdKeep(t){if(!t)return;const isB=RD.kind==='b',src=isB?RD.book.title:(RD.item.site||RD.item.title||'Article');
 const pno=rdSelPage||RD.book.page;const ref=src+(isB?' · p. '+pno:'')+' · '+Math.round(rdProgress()*100)+' %';
 S.concepts.unshift({id:uid(),title:t.split(' ').slice(0,6).join(' ')+'…',explanation:t.length>800?t.slice(0,800)+'…':t,ref,src,kind:RD.kind,rid:RD.id,page:isB?pno:0,pos:rdProgress(),at:Date.now()});
 save();const el=document.getElementById('reader');el.classList.remove('ask');rdHideSelBtn();try{window.getSelection().removeAllRanges()}catch(e){}rdSel='';hap('success');toast('Ajouté au carnet');if(typeof renderCarnet==='function')renderCarnet()}
function rdCurrentSel(){const s=window.getSelection();const t=s?s.toString().replace(/\s+/g,' ').trim():'';return t||rdSel||''}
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
  case 'rd-aa':{const on=!el.classList.contains('pop');el.classList.remove('map');el.classList.toggle('pop',on);clearTimeout(rdChromeT);if(on)document.getElementById('rdPop').innerHTML=rdPopHTML();else setChrome(true);break}
  case 'rd-map':{const on=!el.classList.contains('map');el.classList.remove('pop','ask');el.classList.toggle('map',on);if(on){document.getElementById('rdMap').innerHTML=rdMapHTML();setChrome(false)}break}
  case 'rd-mapclose':el.classList.remove('map');break;
  case 'rd-goch':el.classList.remove('map');rdScrollToBlock(+arg);hap('light');break;
  case 'rd-gopage':{const inp=document.getElementById('rdGoPage'),n=inp?parseInt(inp.value,10):0;if(n>0){el.classList.remove('map');rdGoPage(n);hap('light')}break}
  case 'rd-save':{const t=rdArm||rdCurrentSel();rdArm='';if(!t){toast('Sélectionne d\'abord un passage');break}rdKeep(t);break}
  case 'rd-size':S.read.size=Math.max(15,Math.min(26,S.read.size+(+arg)));save();rdApply(true);hap('light');break;
  case 'rd-font':S.read.font=arg;save();rdApply(true);hap('light');break;
  case 'rd-lh':S.read.lh=Math.max(1.3,Math.min(2.1,Math.round(((S.read.lh||1.6)+(+arg)*0.1)*10)/10));save();rdApply(true);hap('light');break;
  case 'rd-view':{const b=RD&&RD.book;if(!b)break;if((arg==='pdf')===!!RD.pdf)break;
   const goPdf=()=>{b.view='pdf';save();const id=b.id;closeReader();openReader('b',id)};
   if(arg==='pdf'){toast('Préparation du PDF…');pdfEnsure(b.id).then(f=>{if(f)goPdf();else{toast('Ce livre a été importé sans son PDF — choisis le fichier, ou ouvre-le une fois sur le même Wi-Fi que le Mac');pdfAttach(b,goPdf)}}).catch(()=>{pdfAttach(b,goPdf)})}
   else{b.view='text';save();const id=b.id;closeReader();openReader('b',id)}break}
  case 'rd-illus':S.read.illus=(arg==='1');save();rdApply(true);hap('light');break;
  case 'rd-theme':S.read.theme=arg;save();rdApply(true);hap('light');break;
  case 'rd-keep':rdKeep(rdPanelSel);break;
  case 'rd-sum':{const box=document.getElementById('rdSum');const s=summarize(RD.blocks.filter(b=>b[0]!=='img'&&b[0]!=='vid'),3);box.innerHTML=s.length?'<div class="rph" style="margin:12px 2px 0">Les phrases clés du texte :</div><ol>'+s.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<div class="rph" style="margin-top:12px">Texte trop court pour un résumé.</div>';hap('light');break}
  case 'rd-page':{const b=RD.book;const was=b.status;b.page=Math.max(0,Math.min(b.pages,b.page+(+arg)));b.status=b.page>=b.pages?'done':(b.page>0?'reading':b.status);if(b.status==='done'&&!b.finishedAt)b.finishedAt=Date.now();save();const n=document.getElementById('rdPage');if(n)n.textContent='p. '+b.page+' / '+b.pages;hap('light');if(b.status==='done'&&was!=='done')toast('Livre terminé 🎉');break}
  case 'rd-rate':{const b=RD.book,v=+arg;b.rating=(v===b.rating?0:v);save();document.querySelectorAll('#rdEnd .rde-star').forEach((el,i)=>{const on=(b.rating||0)>=i+1;el.classList.toggle('on',on);el.innerHTML=svg(on?'starf':'star',24)});hap('light');break}
  case 'rd-genre':{const b=RD.book;b.genre=(b.genre===arg?'':arg);save();document.querySelectorAll('#rdEnd .rde-gchip').forEach(el=>el.classList.toggle('on',el.getAttribute('data-act')==='rd-genre:'+(b.genre||'\u0000')));hap('light');break}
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
 promptSheet({icon:'book',eye:'À lire',title:it.title,fields:[{id:'aU',ph:'Lien de l\'article',val:it.url||''},{id:'aX',type:'textarea',ph:'Ou colle ici le texte de l\'article'}],ok:'Lire',onok:()=>{
  const u=document.getElementById('aU').value.trim(),x=document.getElementById('aX').value.trim();it.url=u;
  if(x){it.body=textToBlocks(x);it.mins=Math.max(1,Math.round(x.split(/\s+/).length/230));it.sub=it.mins+' min'}
  save();closeSheet();if(it.body&&it.body.length)openReader('a',id);else if(u)openArticle(id);else toast('Ajoute un lien ou colle un texte')}})}

function renderInstallNative(){const ed=expiryDays(),exp=S.expiry?new Date(S.expiry):null;
 document.getElementById('sc-install').innerHTML=wrap(backTo('moi')+pageHead('install','Vraie app iPhone : notifications, vibrations, hors-ligne.','','Ton app iPhone')+
 '<div class="callout k k-green"><span class="ce">'+svg('check',18)+'</span><div class="cb"><div class="ct">Me est installée</div><div class="cs">'+(exp?'Signature valable jusqu\'au '+esc(fmtDate(exp))+(ed!==null?' · '+(ed>0?plural(ed,'jour')+' restant'+(ed>1?'s':''):'expire aujourd\'hui'):''):'Signature valable 7 jours après chaque installation.')+'</div></div></div>'+
 '<div class="h">Prolonger de 7 jours</div><div class="ol">'+oli(1,'Branche l\'iPhone au Mac avec un câble.')+oli(2,'Ouvre <b>Sideloadly</b>, glisse <b>Me.ipa</b> et clique <b>Start</b>.')+oli(3,'Tes données restent sur le téléphone, et Me te prévient la veille.')+'</div>'+
 '<div class="h">Ce que Me peut faire</div><p class="p">Focus anti-distraction avec alerte de fin même écran verrouillé, suivi de ton temps de focus et de lecture, rappel du matin, clients, idées, lecture immersive. Tout reste sur ton téléphone.</p>'+
 '<p class="p mut">Bloquer tes autres apps : seul « Temps d\'écran » d\'Apple le fait (Réglages › Temps d\'écran › Limites d\'apps). Pour qu\'une app perso y accède, Apple exige un compte développeur payant et une autorisation spéciale.</p>');}

// app Mac : l'écran sert à renouveler l'app iPhone (c'est depuis le Mac qu'on la re-signe chaque semaine)
function renderInstallMac(){const ed=macPeerExpiry();
 document.getElementById('sc-install').innerHTML=wrap(pageHead('install','Avec un Apple ID gratuit, l\'app iPhone reste valable 7 jours après chaque installation.','','Renouveler l\'app iPhone')+
 (ed!==null?'<div class="callout k '+(ed>1?'k-blue':'k-red')+'"><span class="ce">'+svg(ed>1?'cal':'bell',18)+'</span><div class="cb"><div class="ct">'+(ed>0?'L\'app Me de ton iPhone expire dans '+plural(ed,'jour'):'L\'app Me de ton iPhone a expiré')+'</div><div class="cs">'+(S.notif?'Ce Mac te le rappelle la veille.':'Active les notifications (Moi) pour un rappel la veille.')+'</div></div></div>':'')+
 '<div class="h">Renouveler en 2 minutes</div><div class="ol">'+oli(1,'Branche l\'iPhone à ce Mac avec un câble et déverrouille-le.')+oli(2,'Ouvre <b>Sideloadly</b>, glisse <b>Me.ipa</b> dans la fenêtre, choisis ton iPhone et clique <b>Start</b>.')+oli(3,'Tes données restent sur l\'iPhone, et sur ce Mac.')+'</div>'+
 '<div class="btns"><button class="btn pri" data-act="sy-sideloadly">Ouvrir Sideloadly</button><button class="btn" data-act="sy-ipa">'+svg('download',15)+'Télécharger la dernière Me.ipa</button></div>');}
function renderInstall(){if(MAC){renderInstallMac();return}if(isNative){renderInstallNative();return}const standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
 document.getElementById('sc-install').innerHTML=wrap(backTo('moi')+pageHead('install','Sans App Store, depuis Safari.','','Installer sur l\'iPhone')+
 (standalone?'<div class="callout k k-green"><span class="ce">'+svg('check',18)+'</span><div class="cb"><div class="ct">C\'est déjà installé</div><div class="cs">Tu utilises Me en plein écran.</div></div></div>':
 '<p class="p">Sur ton iPhone, ouvre cette page dans <b>Safari</b>, puis :</p><div class="ol">'+oli(1,'Touche le bouton <b>Partager</b> en bas de Safari.')+oli(2,'Choisis <b>« Sur l\'écran d\'accueil »</b>.')+oli(3,'Touche <b>Ajouter</b> en haut à droite.')+oli(4,'Lance <b>Me</b> depuis ton écran d\'accueil : plein écran, comme une vraie app.')+'</div>')+
 '<div class="h">Ce que Me peut faire</div><p class="p">Focus avec mode anti-distraction, suivi de ton temps de focus et de lecture, rappels, tes clients, idées et livres. Tout reste sur ton téléphone.</p>'+
 '<p class="p mut">Limite d\'iOS : une app web ne peut pas bloquer tes autres applications ni lire le Temps d\'écran du système. Me t\'aide à te concentrer, pas à verrouiller iOS.</p>');
}

/* ========== FICHES (feuille du bas sur iPhone, fenêtre centrée sur Mac) ========== */
function sheetData(key){
 if(key==='jour'){const dp=dayProgress();const nh=new Date().getHours();const next=todayTasks().filter(t=>!t.done).sort(byBlock)[0];
  const bars=[8,10,12,14,16,18].map(h=>{const ts=todayTasks().filter(t=>{const th=parseInt(t.block,10);return th>=h&&th<h+2});const d=ts.filter(t=>t.done).length;return[ts.length?Math.max(14,Math.round(d/ts.length*100)):0,(h<10?'0':'')+h+'h',nh>=h&&nh<h+2?1:0]});
  return{type:'stat',icon:'chart',eye:'Avancement de ta journée',big:''+dp.pct,u:'%',delta:dp.done+'/'+dp.total,sub:plural(dp.done,'bloc')+' fait'+(dp.done>1?'s':'')+' sur '+dp.total+'.'+(next?' Le prochain : '+esc(next.title)+'.':' Journée bouclée.'),bars,cap:'Tes blocs · aujourd\'hui',foot:next?'Lance-le en focus : un geste de 2 minutes suffit pour démarrer.':'Tout est fait — prends du recul ou lis 20 min.',fe:next?'focus':'check'}}
 if(key==='focus'){const w=weekMins(),ti=todayIdx();const tot=w.reduce((a,b)=>a+b,0);return{type:'stat',icon:'clock',eye:'Temps de focus · aujourd\'hui',big:''+(S.focus.todayMin||0),u:'min',delta:plural(S.focus.sessions,'session'),sub:'Lance le mode focus pour avancer sans distraction.',bars:w.map((v,i)=>[barH(v,w),'LMMJVSD'[i],i===ti?1:0]),cap:'Cette semaine · minutes',foot:tot?'Cette semaine : '+fmtMin(tot)+' de focus.':'Ta première session de la semaine t\'attend.',fe:'cal'}}
 if(key==='bilan'){const w=weekMins(),ti=todayIdx(),st=streakDays(),act=w.filter(v=>v>0).length;return{type:'stat',icon:'fire',eye:'Bilan · cette semaine',big:''+st,u:st>1?'jours de suite':'jour de suite',delta:act+'/7 actifs',sub:act+' jour'+(act>1?'s':'')+' de focus sur 7 cette semaine.',bars:w.map((v,i)=>[barH(v,w),'LMMJVSD'[i],i===ti?1:0]),cap:'Régularité · cette semaine',foot:'Ton cap : '+esc(S.profile.goal),fe:'flag'}}
 if(key.startsWith('client:')){const c=S.clients.find(x=>x.id===key.slice(7));return c?{type:'client',c}:null}
 if(key.startsWith('task:')){const t=S.tasks.find(x=>x.id===key.slice(5));return t?{type:'task',t}:null}
 if(key==='plan'&&curPlan)return curPlan;
 return null;
}
// en-tête d'une fiche : icône (nom d'icône de Me ou emoji), sur-titre, titre, description
function shHead(ic,eye,title,desc){return '<div class="shh">'+(ic?'<div class="sh-ic">'+(IC[ic]?svg(ic,24):esc(ic))+'</div>':'')+(eye?'<div class="sh-k">'+esc(eye)+'</div>':'')+(title?'<h2 class="sh-t">'+esc(title)+'</h2>':'')+(desc?'<div class="sh-d">'+desc+'</div>':'')+'</div>'}
function todoRow(text,on,act,pop){return '<button class="todo'+(on?' on':'')+'" data-act="'+act+'"><span class="chk'+(on?' on':'')+(pop?' pop':'')+'">'+svg('check',13)+'</span><span class="tt">'+esc(text)+'</span></button>'}
let delArm=0,delArmId=null,bQuery='',bSearch=false;
function build(d){let h=xb();
 if(d.type==='stat'){h+=shHead(d.icon,d.eye)+'<div class="big"><b>'+esc(d.big)+'</b>'+(d.u?'<span class="u">'+esc(d.u)+'</span>':'')+(d.delta?'<span class="chip sm on">'+esc(d.delta)+'</span>':'')+'</div><div class="sh-d">'+d.sub+'</div>'+barsHTML(d)+
  (d.foot?'<div class="callout"><span class="ce">'+svg(d.fe,18)+'</span><div class="cb"><div class="cp">'+d.foot+'</div></div></div>':'')}
 else if(d.type==='client'){h+=clientSheet(d.c)}
 else if(d.type==='task'){const t=d.t,rel=t.done||tDate(t)!==todayKey()?'':relTime(t.block);const armed=delArmId===t.id&&Date.now()-delArm<4000,sho=t.shoot&&shootOf(t.shoot);
  const chrono='<div class="chrono'+(t.runAt?' run':'')+'"><div class="chl"><span class="chk2">'+(t.runAt?'Chrono en cours':'Temps passé')+'</span><span class="chv" id="taskChrono">'+fmtDur(taskSpent(t))+'</span></div>'+(t.est?'<div class="che">Estimé&nbsp;: '+t.est+' min</div>':'')+(t.done?'':'<button class="btn '+(t.runAt?'light':'pri')+' full tight" data-act="'+(t.runAt?'taskstop':'taskstart')+':'+t.id+'">'+svg(t.runAt?'clock':'playf',15)+(t.runAt?'Arrêter le chrono':'Démarrer')+'</button>')+'</div>';
  h+=shHead('check','Bloc · '+shortDay(tDate(t))+(t.block?' · '+t.block:'')+(rel?' · '+rel:''),t.title)+
  '<div class="props">'+prop('cal','Date',esc(cap1(shortDay(tDate(t)))))+prop('clock','Heure',t.block?esc(t.block):'<span class="mut">Sans horaire</span>')+prop('clients','Client',t.client?clientTag(t.client):'<span class="mut">Perso</span>')+prop('flag','Type',t.type?tag(t.type,'blue'):'<span class="mut">—</span>')+prop('check','Statut',t.done?tag('Fait','green'):tag(t.late?'Reporté':'À faire','orange'))+'</div>'+
  (sho?'<button class="btn pri full" data-act="shoot:'+sho.id+'">'+svg('clap',16)+'Ouvrir le tournage</button>':chrono)+
  '<button class="btn light full tight" data-act="toggletask:'+t.id+'">'+svg(t.done?'undo':'check',17)+(t.done?'Remettre à faire':'Marquer comme fait et arrêter')+'</button>'+
  taskStepsHTML(t)+
  eisPicker(t)+
  '<div class="btns grow"><button class="btn light" data-act="taskedit:'+t.id+'">'+svg('edit',16)+'Modifier</button><button class="btn light red" data-act="taskdel:'+t.id+'">'+svg('trash',16)+(armed?'Confirmer':'Supprimer')+'</button></div>'}
 else if(d.type==='plan'){h+=shHead('flag',d.eye,d.name)+'<div class="tags">'+d.meta.map(m=>tag(m)).join('')+'</div>'+
  '<div class="callout"><span class="ce">'+svg('magic',18)+'</span><div class="cb"><div class="cp">'+esc(d.first)+'</div></div></div>'+
  '<div style="margin-top:10px">'+d.steps.map((s,i)=>'<div class="step'+(s.done?' done':(i===d.cur?' cur':''))+'" data-act="planstep:'+i+'"><span class="chk sm'+(s.done?' on':'')+'">'+svg('check',12)+'</span><div class="sbd"><div class="sn">'+esc(s.t)+'</div><div class="sx">'+esc(s.why)+'</div>'+(s.tag&&!s.done?tag(s.tag,'orange'):'')+'</div><span class="sd">'+esc(s.d)+'</span></div>').join('')+'</div>'+
  '<div class="btns grow"><button class="btn light" data-act="planblocked">Je suis bloqué</button><button class="btn pri" data-act="planfocus">'+svg('playf',15)+'Démarrer</button></div>'}
 return h;
}
let curSheetKey=null,curPlan=null,open=false;
const sheet=document.getElementById('sheet'),scrimEl=document.getElementById('scrim');
function showSheet(html,key,cls){curSheetKey=key;sheet.className='sheet'+(cls?' '+cls:'');sheet.style.transform='';scrimEl.style.opacity='';sheet.innerHTML=html;sheet.scrollTop=0;document.body.classList.add('open');open=true}
function openSheet(key){const d=sheetData(key);if(!d)return;showSheet(build(d),key)}
function refreshSheet(){if(!open||!curSheetKey)return;const d=sheetData(curSheetKey);if(d){const y=sheet.scrollTop;sheet.innerHTML=build(d);sheet.scrollTop=y}else if(/^(task|client):/.test(curSheetKey))closeSheet()}
function closeSheet(){document.body.classList.remove('open');open=false;curSheetKey=null;sheet.classList.remove('dragging');sheet.style.transform='';scrimEl.style.opacity=''}
// glisser la feuille vers le bas pour la fermer : elle suit le doigt, un geste vif suffit
(function(){let y0=null,dy=0,drag=false,ly=0,lt=0,v=0,top=false;
 sheet.addEventListener('touchstart',e=>{if(MAC||e.touches.length>1){y0=null;return}const t=e.touches[0];y0=ly=t.clientY;lt=e.timeStamp;dy=0;v=0;drag=false;top=sheet.scrollTop<=0},{passive:true});
 sheet.addEventListener('touchmove',e=>{if(y0==null)return;const y=e.touches[0].clientY,d=y-y0;
  if(!drag){if(top&&d>6&&!(e.target.closest&&e.target.closest('textarea'))){drag=true;sheet.classList.add('dragging');y0=y;}else if(d<-4||!top){y0=null;return}else return}
  e.preventDefault();const dd=y-y0;dy=dd>0?dd:-Math.sqrt(-dd)*3;const dt=Math.max(1,e.timeStamp-lt);v=(y-ly)/dt;ly=y;lt=e.timeStamp;
  sheet.style.transform='translateY('+dy.toFixed(1)+'px)';scrimEl.style.opacity=String(Math.max(0,1-Math.max(0,dy)/(sheet.offsetHeight||600)))},{passive:false});
 const end=()=>{if(!drag){y0=null;return}drag=false;y0=null;sheet.classList.remove('dragging');
  if(dy>Math.min(160,(sheet.offsetHeight||600)*.28)||(v>.45&&dy>12)){hap('light');closeSheet()}else{sheet.style.transform='';scrimEl.style.opacity=''}};
 sheet.addEventListener('touchend',end);sheet.addEventListener('touchcancel',end)})();

/* ---- recherche (⌘K sur Mac) ---- */
function norm(s){return(''+(s||'')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function sRow(ic,t,s,act,col){return '<button class="row" data-act="'+act+'"><span class="ri'+(col?' k-'+col:'')+'">'+svg(ic,17)+'</span><span class="rb"><span class="rt">'+esc(t)+'</span>'+(s?'<span class="rs">'+esc(s)+'</span>':'')+'</span>'+chev()+'</button>'}
function searchHTML(q){q=norm(q.trim());const m=s=>!q||norm(s).includes(q),G=[];
 const grp=(name,rows,lim)=>{if(rows.length)G.push('<div class="sgrp">'+name+'</div><div class="list">'+rows.slice(0,q?30:lim).join('')+'</div>')};
 grp('Blocs',S.tasks.filter(t=>(m(t.title)||m(t.client))&&(!t.done||tDate(t)===todayKey())).sort((a,b)=>dnum(tDate(a))-dnum(tDate(b))||byBlock(a,b)).map(t=>sRow(t.done?'check':'cal',t.title,cap1(shortDay(tDate(t)))+' · '+(t.block||'sans horaire')+' · '+(t.client||'Perso')+(t.done?' · fait':''),'sheet:task:'+t.id)),5);
 grp('Tournages',shoots().filter(s=>m(s.title)||m(s.client)||m(s.place)).sort((a,b)=>dnum(b.date)-dnum(a.date)).map(s=>sRow('clap',s.title,cap1(shortDay(s.date))+' · '+(s.client||'Perso')+(s.place?' · '+s.place:''),'shoot:'+s.id,'red')),3);
 if(q){nsLoad();grp('News',NS.items.filter(x=>feedOf(x.src)&&(m(x.title)||m(x.ex))).map(x=>sRow('news',x.title,fname(feedOf(x.src))+(x.date?' · '+ago(x.date):''),'newsopen:'+x.id,'blue')),4)}
 grp('Idées',S.ideas.filter(i=>m(i.title)||m(i.sub)).map(i=>{const k=IDEA_KIND[i.kind]||IDEA_KIND.note;return sRow(k[0],i.title,i.sub||k[1],i.kind==='read'?'readidea:'+i.id:(i.url?'openurl:'+i.id:'go:idees'),k[2])}),4);
 grp('Clients',S.clients.filter(c=>m(c.name)||m(c.kind)).map(clientRow),4);
 grp('Lecture',S.books.filter(b=>m(b.title)||m(b.author)).map(b=>sRow('book',b.title,b.author,'reader:'+b.id,'brown')),3);
 if(q&&S.concepts.some(c=>m(c.explanation)||m(c.ref)))grp('Carnet',S.concepts.filter(c=>m(c.explanation)||m(c.ref)).map(c=>sRow('note',c.explanation.slice(0,80),c.ref,'go:biblio','yellow')),5);
 return G.length?G.join(''):'<div class="emptyc" style="margin-top:14px">Aucun résultat pour « '+esc(q)+' ».</div>'}
function openSearch(){showSheet(xb()+'<div class="sbar">'+svg('search',19)+'<input class="sfield" id="sq" type="search" placeholder="Rechercher un bloc, un tournage, un article…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></div><div id="sres">'+searchHTML('')+'</div>','search','tall srch');
 const f=document.getElementById('sq');f.addEventListener('input',()=>{const r=document.getElementById('sres');if(r)r.innerHTML=searchHTML(f.value)});setTimeout(()=>{try{f.focus({preventScroll:true})}catch(e){}},MAC?30:340)}

/* ---- créer (bouton + de l'iPhone, « Nouveau » sur Mac) ---- */
function amItem(act,ic,t,s,col){return '<button class="ami" data-act="'+act+'"><span class="kic k-'+col+'">'+svg(ic,20)+'</span><b>'+t+'</b><span>'+s+'</span></button>'}
function openAddMenu(){showSheet(xb()+shHead(null,null,'Créer')+'<div class="amenu">'+
 amItem('addtask','check','Bloc','Une tâche datée','orange')+amItem('shootadd','clap','Tournage','Matos, script, plans','red')+amItem('idea-add','idees','Idée','Reel, note, lien','yellow')+amItem('addclient','clients','Client','Nouveau client','blue')+'</div>'+
 '<button class="row amw" data-act="bookimport"><span class="ri k-brown">'+svg('book',18)+'</span><span class="rb"><span class="rt">Importer un livre</span><span class="rs">Un PDF à lire dans l\'app</span></span>'+chev()+'</button>'+
 '<button class="row amw" data-act="sesopen"><span class="ri k-orange">'+svg('clock',18)+'</span><span class="rb"><span class="rt">Session minutée</span><span class="rs">Des tâches précises et un temps limite</span></span>'+chev()+'</button>'+
 '<button class="row amw" data-act="startfocus"><span class="ri k-purple">'+svg('focus',18)+'</span><span class="rb"><span class="rt">Lancer un focus</span><span class="rs">'+S.profile.focusMin+' minutes sans distraction</span></span>'+chev()+'</button>'+
 '<button class="row amw" data-act="decompose"><span class="ri k-green">'+svg('magic',18)+'</span><span class="rb"><span class="rt">Décomposer une tâche</span><span class="rs">Des étapes courtes, la première tient en 2 minutes</span></span>'+chev()+'</button>','addmenu')}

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
 return{type:'plan',eye:'Plan proposé · ajustable',name:txt||tpl.title,cur:0,
  meta:[client||tpl.title,'≈ '+(h?h+' h ':'')+(m?m+' min':''),steps.length+' étapes'],
  first:'Commence tout petit : '+lc1(steps[0].first||'fais le plus petit geste possible')+'. 2 minutes, et tu es lancé.',
  steps}}
function openDecompose(){
 showSheet(xb()+shHead('magic',null,'Décomposer une tâche','Écris ce que tu repousses : Me propose des étapes courtes, et la première tient en 2 minutes.')+
 '<label class="fl" for="dcTask">Tâche</label><input class="field" id="dcTask" placeholder="Ex. Monter la vidéo Fabrimetal" autocomplete="off">'+
 '<div class="fl">Client</div><div class="seg" id="dcClient">'+['Aucun'].concat(S.clients.map(c=>c.name)).map((n,i)=>'<span class="segb'+(i===0?' on':'')+'" data-seg="'+esc(n)+'">'+esc(n)+'</span>').join('')+'</div>'+
 '<div class="fl">Ton énergie</div><div class="seg" id="dcEnergy">'+[['haut','Haute'],['moyen','Moyenne'],['bas','Basse']].map((n,i)=>'<span class="segb'+(i===1?' on':'')+'" data-seg="'+n[0]+'">'+n[1]+'</span>').join('')+'</div>'+
 '<button class="btn pri full" data-act="dogenerate">'+svg('magic',16)+'Proposer un plan</button>','decomp-form');
 setupSeg('dcClient');setupSeg('dcEnergy');setTimeout(()=>{const f=document.getElementById('dcTask');if(f)f.focus()},MAC?60:350);
}
function setupSeg(id){const box=document.getElementById(id);if(!box)return;box.addEventListener('click',e=>{const b=e.target.closest('.segb');if(!b)return;box.querySelectorAll('.segb').forEach(x=>x.classList.remove('on'));b.classList.add('on')})}
function segVal(id){const b=document.querySelector('#'+id+' .segb.on');return b?b.dataset.seg:''}

/* ========== FOCUS LOCKDOWN ========== */
// Minuteur basé sur l'heure de fin (endAt) : reste juste même si iOS met l'app en pause ou la ferme.
let focusState={running:false,remain:0,total:0,label:'',timer:null,endAt:0};
function persistFocus(){S.activeFocus=focusState.total?{label:focusState.label,total:focusState.total,remain:focusState.remain,running:focusState.running,endAt:focusState.endAt}:null;save();macFocus();}
function openFocus(label){const mins=S.profile.focusMin;focusState={running:false,remain:mins*60,total:mins*60,label:label||'Session de focus',timer:null,endAt:0};renderLock();document.body.classList.add('lockon');startFocus();}
function remainNow(){return focusState.running?Math.max(0,Math.ceil((focusState.endAt-Date.now())/1000)):focusState.remain}
let lockSig='';
function renderLock(){const el=document.getElementById('lock');const pct=focusState.total?1-focusState.remain/focusState.total:0;
 const mm=Math.floor(focusState.remain/60),ss=focusState.remain%60;const time=mm+':'+String(ss).padStart(2,'0');
 // chaque seconde : seuls le chiffre et l'anneau bougent (les boutons restent en place sous le doigt)
 const sig=focusState.running+'|'+focusState.label+'|'+focusState.total,tEl=el.querySelector('.lk-time');
 if(sig===lockSig&&tEl){tEl.textContent=time;const rp=el.querySelector('.ring .rp');if(rp){const c=parseFloat(rp.getAttribute('stroke-dasharray'));rp.setAttribute('stroke-dashoffset',(c*(1-pct)).toFixed(2))}return}
 lockSig=sig;
 el.innerHTML=waves()+'<div class="lk-k">'+svg('focus',15)+'Mode focus</div><div class="lk-t">'+esc(focusState.label.replace(/^Focus · /,''))+'</div>'+
 '<div class="lk-ring">'+ring(pct,MAC?300:272,9,'<span class="lk-time">'+time+'</span><span class="lk-sub">'+(focusState.running?'Reste sur l\'essentiel':'En pause')+'</span>','hot',true)+'</div>'+
 '<div class="lk-btns">'+(focusState.running?'<button class="btn light" data-act="focus-pause">'+svg('pause',15)+'Pause</button>':'<button class="btn hot" data-act="focus-start">'+svg('playf',15)+'Reprendre</button>')+
  '<button class="btn glassb" data-act="focus-end">'+svg('check',15)+'Terminer</button></div>'+
 '<button class="lk-park" data-act="park">'+svg('bolt',16)+'Une distraction ? Note-la</button>'+
 '<div class="lk-hint">'+(MAC?'Le compte à rebours reste dans la barre des menus, et Me te prévient à la fin même si tu changes d\'app.':isNative?'Pose le téléphone : Me te prévient à la fin, même écran verrouillé. Pour bloquer d\'autres apps : Réglages › Temps d\'écran.':'Reste ici jusqu\'à la fin. iOS ne laisse pas une app web bloquer tes autres apps — mais toi, tu peux rester sur l\'essentiel.')+'</div>';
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
// 5 onglets ; les pages secondaires glissent depuis la droite sur iPhone (et repartent par la droite au retour)
const TABS=['home','jour','focus','shoots','idees','news'];
const DEPTH={home:0,jour:0,focus:0,idees:0,shoots:0,shoot:1,news:0,clients:1,biblio:1,moi:1,install:2,sync:2};
const PARENT={shoot:'shoots',clients:'home',biblio:'home',carnet:'home',moi:'home',install:'moi',sync:'moi',ideaview:'idees'};
let curScreen='home',lastTab='home',navGen=0;const backOf={};
function scr(s){return document.querySelector('.screen[data-s="'+s+'"]')}
function go(s,how){if(MG)closeMag(true);if(!scr(s))s='home';const prev=curScreen;
 if(s===prev){const sc=scr(s).querySelector('.scroll');if(sc&&how==='tab')sc.scrollTo({top:0,behavior:reduce?'auto':'smooth'});return}
 if(TABS.includes(s))lastTab=s;if(s==='shoots'||s==='idees')studioLast=s;if(s==='news')setTimeout(()=>refreshNews(false),350);
 let mode='none';if(!MAC&&!reduce)mode=how==='pop'?'pop':how==='tab'?'fade':DEPTH[s]>DEPTH[prev]?'push':DEPTH[s]<DEPTH[prev]?'pop':'fade';
 if(mode==='push')backOf[s]=prev;
 const a=scr(prev),b=scr(s),gen=++navGen;curScreen=s;
 document.querySelectorAll('.screen').forEach(e=>{e.getAnimations().forEach(x=>x.cancel());e.style.zIndex='';if(e!==b)e.classList.remove('on','leaving')});
 if(mode!=='pop'){const sc=b.querySelector('.scroll');if(sc)sc.scrollTop=0}
 b.classList.add('on');
 if(mode==='push'||mode==='pop'){const push=mode==='push',top=push?b:a,under=push?a:b;a.classList.add('leaving');top.style.zIndex=2;under.style.zIndex=1;
  const o={duration:push?440:400,easing:'cubic-bezier(.32,.72,0,1)'};
  const an=top.animate(push?[{transform:'translateX(100%)'},{transform:'none'}]:[{transform:'none'},{transform:'translateX(100%)'}],o);
  under.animate(push?[{transform:'none',filter:'brightness(1)'},{transform:'translateX(-26%)',filter:'brightness(.94)'}]:[{transform:'translateX(-26%)',filter:'brightness(.94)'},{transform:'none',filter:'brightness(1)'}],o);
  an.onfinish=()=>{if(gen!==navGen)return;a.classList.remove('leaving');top.style.zIndex='';under.style.zIndex=''}}
 else if(mode==='fade')b.animate([{opacity:0},{opacity:1}],{duration:170,easing:'ease-out'});
 syncTabs();}
function goBack(fb){go(backOf[curScreen]||PARENT[curScreen]||fb||'home','pop')}
// glisser depuis le bord gauche d'une page secondaire = retour (comme sur iOS)
(function(){const v=document.querySelector('.views');if(!v)return;let sx=null,sy=0;
 v.addEventListener('touchstart',e=>{const t=e.touches[0];sx=(!MAC&&!TABS.includes(curScreen)&&t.clientX<22)?t.clientX:null;sy=t.clientY},{passive:true});
 v.addEventListener('touchmove',e=>{if(sx==null)return;const t=e.touches[0];if(t.clientX-sx>70&&Math.abs(t.clientY-sy)<50){sx=null;hap('light');goBack()}else if(Math.abs(t.clientY-sy)>30)sx=null},{passive:true})})();

/* ========== PROMPT SHEET (generic input) ========== */
function promptSheet(opts){
 const fields=opts.fields.map(f=>(f.label?'<label class="fl" for="'+f.id+'">'+esc(f.label)+'</label>':'')+(f.type==='textarea'?'<textarea class="field" id="'+f.id+'" placeholder="'+esc(f.ph)+'">'+esc(f.val||'')+'</textarea>':'<input class="field" id="'+f.id+'" placeholder="'+esc(f.ph)+'" value="'+esc(f.val||'')+'" '+(f.input||'')+' autocomplete="off">')).join('');
 let segs='';if(opts.seg){const sel=opts.seg.sel;segs='<div class="fl">'+esc(opts.seg.label)+'</div><div class="seg" id="pseg">'+opts.seg.options.map((o,i)=>'<span class="segb'+((sel!=null?o===sel:i===0)?' on':'')+'" data-seg="'+esc(o)+'">'+esc(o)+'</span>').join('')+'</div>'}
 if(opts.seg2)segs+='<div class="fl">'+esc(opts.seg2.label)+'</div><div class="seg" id="pseg2">'+opts.seg2.options.map(o=>'<span class="segb'+(o===opts.seg2.sel?' on':'')+'" data-seg="'+esc(o)+'">'+esc(o)+'</span>').join('')+'</div>';
 if(opts.seg3)segs+='<div class="fl">'+esc(opts.seg3.label)+'</div><div class="seg wrap" id="pseg3">'+opts.seg3.options.map(o=>'<span class="segb'+(o===opts.seg3.sel?' on':'')+'" data-seg="'+esc(o)+'">'+esc(o)+'</span>').join('')+'</div>';
 showSheet(xb()+shHead(opts.icon,opts.eye,opts.title,opts.desc)+'<div style="height:10px"></div>'+fields+segs+'<button class="btn pri full" data-act="promptok">'+esc(opts.ok||'Enregistrer')+'</button>','prompt');
 promptSheet._cb=opts.onok;if(opts.seg)setupSeg('pseg');if(opts.seg2)setupSeg('pseg2');if(opts.seg3)setupSeg('pseg3');setTimeout(()=>{const f=document.getElementById(opts.fields[0].id);if(f)f.focus()},MAC?60:350);
}

/* ========== CLICK DELEGATION ========== */
function toggleTask(id){const t=S.tasks.find(x=>x.id===id);if(!t)return;
 if(!t.done&&t.runAt){t.spent=(t.spent||0)+Math.round((Date.now()-t.runAt)/1000);delete t.runAt}  // on fige le chrono au moment où on coche
 t.done=!t.done;if(t.shoot){const s=shootOf(t.shoot);if(s)s.status=t.done?'shot':'prep'}hap(t.done?'success':'light');save();justToggled=id;render();refreshSheet();justToggled=null}
function taskStart(id){const t=S.tasks.find(x=>x.id===id);if(!t||t.runAt||t.done)return;t.runAt=Date.now();hap('light');save();refreshSheet()}
function taskStop(id){const t=S.tasks.find(x=>x.id===id);if(!t||!t.runAt)return;t.spent=(t.spent||0)+Math.round((Date.now()-t.runAt)/1000);delete t.runAt;hap('light');save();refreshSheet();render()}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const act=el.dataset.act;const[cmd,...rest]=act.split(':');const arg=rest.join(':');
 switch(cmd){
  case 'go':if(open)closeSheet();go(arg);break;
  case 'tab':if(arg==='news'&&curScreen==='news'&&!MAC){if(NF.i&&!NF.drag){nfFinishNow();NF.i=0;nfMount();hap('light')}break}go(arg==='studio'?studioLast:arg,'tab');break;
  case 'planat':{if(open)closeSheet();planDate=arg&&arg!==todayKey()?arg:null;calYM=null;planFilter='all';renderJour();go('jour');break;}
  case 'back':goBack(arg);break;
  case 'sheet':openSheet(arg);break;
  case 'closesheet':closeSheet();break;
  case 'search':if(open&&curSheetKey==='search')closeSheet();else openSearch();break;
  case 'addmenu':openAddMenu();break;
  case 'theme':setTheme(arg);break;
  case 'ideafilter':ideaFilter=arg;renderIdees();break;
  case 'homefilter':homeFilter=arg;renderHome();break;
  case 'planfilter':planFilter=arg;renderJour();break;
  case 'planday':{planDate=arg&&arg!==todayKey()?arg:null;calYM=null;planFilter='all';renderJour();hap('light');break;}
  case 'calm':{const d=kd(planDate||todayKey());let y=(calYM||[d.getFullYear(),d.getMonth()])[0],mo=(calYM||[d.getFullYear(),d.getMonth()])[1]+(+arg||0);if(mo<0){mo=11;y--}if(mo>11){mo=0;y++}calYM=[y,mo];renderJour();hap('light');break;}
  case 'calday':{planDate=arg&&arg!==todayKey()?arg:null;calYM=null;planFilter='all';renderJour();hap('light');if(!MAC){const sc=document.getElementById('sc-jour');if(sc)sc.scrollTo({top:0,behavior:reduce?'auto':'smooth'})}break;}
  case 'togglecheck':{const[cid,idx]=arg.split(':');const c=S.clients.find(x=>x.id===cid);if(c){c.checks[+idx][1]=!c.checks[+idx][1];hap(c.checks[+idx][1]?'success':'light');save();justToggled='c'+cid+':'+idx;refreshSheet();render();justToggled=null}break;}
  case 'togglestep':{const[tid,idx]=arg.split(':');const t=S.tasks.find(x=>x.id===tid);if(t&&t.steps&&t.steps[+idx]){t.steps[+idx][1]=!t.steps[+idx][1];hap(t.steps[+idx][1]?'success':'light');save();justToggled='st'+tid+':'+idx;refreshSheet();render();justToggled=null}break;}
  case 'delstep':{const[tid,idx]=arg.split(':');const t=S.tasks.find(x=>x.id===tid);if(t&&t.steps){t.steps.splice(+idx,1);save();refreshSheet();render()}break;}
  case 'toggletask':toggleTask(arg);break;
  case 'taskedit':openTaskEdit(arg);break;
  case 'taskstart':taskStart(arg);break;
  case 'taskstop':taskStop(arg);break;
  case 'clientdel':{if(delArmId!==arg||Date.now()-delArm>4000){delArm=Date.now();delArmId=arg;refreshSheet();hap('warning');setTimeout(()=>{if(delArmId===arg&&Date.now()-delArm>=4000){delArmId=null;refreshSheet()}},4100);break}
   delArmId=null;const c=S.clients.find(x=>x.id===arg);if(c){S.clients=S.clients.filter(x=>x!==c);S.tasks.forEach(t=>{if(t.client===c.name)t.client=null});save();closeSheet();render();hap('success');toast('Client supprimé')}break;}
  case 'taskdel':{if(delArmId!==arg||Date.now()-delArm>4000){delArm=Date.now();delArmId=arg;refreshSheet();hap('warning');setTimeout(()=>{if(delArmId===arg&&Date.now()-delArm>=4000){delArmId=null;refreshSheet()}},4100);break}
   delArmId=null;const i=S.tasks.findIndex(x=>x.id===arg);if(i>=0){S.tasks.splice(i,1);save();closeSheet();render();hap('success');toast('Bloc supprimé')}break;}
  case 'startfocus':{const key=curSheetKey;let label='Session de focus';const tk=arg&&S.tasks.find(x=>x.id===arg);if(tk)label='Focus · '+tk.title;else if(key&&key.startsWith('client:')){const c=S.clients.find(x=>x.id===key.slice(7));if(c)label='Focus · '+c.name;}closeSheet();openFocus(label);break;}
  case 'focus-start':startFocus();break;
  case 'focus-pause':pauseFocus();break;
  case 'focus-end':endFocus(false);break;
  case 'park':openPark();break;
  case 'decompose':openDecompose();break;
  case 'dogenerate':{const t=document.getElementById('dcTask').value.trim();const cl=segVal('dcClient');const en=segVal('dcEnergy');curPlan=makePlan(t,cl==='Aucun'?'':cl,'',en);showSheet(build(curPlan),'plan');break;}
  case 'planstep':{if(!curPlan)break;const i=+arg;if(curPlan.steps[i]){curPlan.steps[i].done=!curPlan.steps[i].done;hap(curPlan.steps[i].done?'success':'light');const nd=curPlan.steps.findIndex(s=>!s.done);curPlan.cur=nd<0?curPlan.steps.length:nd;refreshSheet();}break;}
  case 'planblocked':{if(!curPlan)break;const i=curPlan.cur;const s=curPlan.steps[i];if(s){const micro=[{t:s.t+' — geste 1',why:'Le plus petit début possible.',d:'2 min',min:2,tag:'Commence ici',done:false},{t:s.t+' — geste 2',why:'Continue sur ta lancée.',d:'5 min',min:5,tag:'',done:false},{t:s.t+' — finir',why:'Termine l’étape.',d:(Math.max(3,s.min-7))+' min',min:Math.max(3,s.min-7),tag:'',done:false}];curPlan.steps.splice(i,1,...micro);refreshSheet();toast('Étape re-découpée en micro-gestes');}break;}
  case 'planfocus':{const label=curPlan?('Focus · '+(curPlan.steps[curPlan.cur]||curPlan.steps[0]).t):'Focus';closeSheet();openFocus(label);break;}
  case 'togglepri':{const c=S.clients.find(x=>x.id===arg);if(c){c.priority=!c.priority;hap('light');save();render();refreshSheet();}break;}
  case 'addtask':openAddTask(arg||null);break;
  case 'idea-add':openIdeaAdd();break;
  case 'addclient':openAddClient();break;
  case 'reader':if(open)closeSheet();openReader('b',arg);break;
  case 'bookimport':if(open)closeSheet();bookImport();break;
  case 'bookdel':bookDel(arg);break;
  case 'cardel':S.concepts=S.concepts.filter(c=>c.id!==arg);save();renderCarnet();hap('light');break;
  case 'bview':S.read.bView=arg;save();renderBiblio();hap('light');break;
  case 'booksearch':bSearch=!bSearch;if(!bSearch)bQuery='';renderBiblio();hap('light');break;
  case 'readidea':if(open)closeSheet();openArticle(arg);break;
  case 'openurl':{const it=S.ideas.find(x=>x.id===arg);if(it&&it.url)window.open(it.url,'_blank');break;}
    case 'notif':toggleNotif();break;
  case 'editprofile':openEditProfile();break;
  case 'editmorning':promptSheet({icon:'sun',eye:'Réglage',title:'Rappel du matin',fields:[{id:'pm',ph:'08:00',val:S.profile.morning,input:'type="time"'}],ok:'Enregistrer',onok:()=>{const v=document.getElementById('pm').value;if(v){S.profile.morning=v;save();scheduleMorning();}closeSheet();render();toast('Rappel réglé');}});break;
  case 'editfocus':promptSheet({icon:'clock',eye:'Réglage',title:'Durée du focus',fields:[{id:'pf',ph:'25',val:S.profile.focusMin,input:'type="number" min="5" max="90" inputmode="numeric"'}],ok:'Enregistrer',onok:()=>{const v=parseInt(document.getElementById('pf').value,10);if(v>=5&&v<=90){S.profile.focusMin=v;save();}closeSheet();render();toast('Durée réglée');}});break;
  case 'promptok':{if(promptSheet._cb)promptSheet._cb();break;}
  default:if(cmd.startsWith('rd-'))rdAct(cmd,arg);else if(cmd.startsWith('sy-'))syAct(cmd,arg);else if(!extraAct(cmd,arg)&&!shootAct(cmd,arg)&&!newsAct(cmd,arg))prAct(cmd,arg);
 }
});
// Entrée dans un champ d'une feuille = valider (clavier du Mac, touche « OK » de l'iPhone)
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.isComposing||!open||!e.target||e.target.tagName!=='INPUT'||e.target.id==='sq')return;
 const b=sheet.querySelector('[data-act="promptok"],[data-act="dogenerate"],[data-act="parkadd"]');if(b){e.preventDefault();b.click()}});
/* sheet close gestures */
scrimEl.addEventListener('click',closeSheet);
document.addEventListener('keydown',e=>{
 // ⌘K dans le navigateur (sur Mac, c'est le menu de l'app qui s'en charge)
 if(!MAC&&(e.metaKey||e.ctrlKey)&&!e.altKey&&(e.key==='k'||e.key==='K')&&!document.body.classList.contains('lockon')&&!RD){e.preventDefault();if(open&&curSheetKey==='search')closeSheet();else openSearch();return}
 if(e.key==='Escape'){if(document.body.classList.contains('lockon')&&!open)return;if(RD){const el=document.getElementById('reader');if(el.classList.contains('ask')||el.classList.contains('pop')){el.classList.remove('ask','pop');return}closeReader();return}if(open)closeSheet();}});

function openPark(){const list=S.parking.length?'<div class="list" style="margin-top:14px">'+S.parking.map(p=>todoRow(p.text,p.done,'parktoggle:'+p.id)).join('')+'</div>':'<div class="emptyc" style="margin-top:14px">Rien de parké pour l\'instant.</div>';
 showSheet(xb()+shHead('bolt',null,'Parking à distractions','Note ce qui t\'interrompt, puis reviens à ta tâche : tu t\'en occuperas après.')+
 '<div class="addrow"><input class="field" id="parkIn" placeholder="Ex. répondre à Mme Coulibaly" autocomplete="off"><button class="btn pri" data-act="parkadd">Ajouter</button></div>'+list,'park');
 setTimeout(()=>{const f=document.getElementById('parkIn');if(f)f.focus()},MAC?60:350);
}
function openAddTask(k){const dk=k||(curScreen==='jour'&&planDate)||todayKey();
 promptSheet({icon:'check',eye:cap1(shortDay(dk)),title:'Nouveau bloc',fields:[{id:'tT',ph:'Ex. Monter la vidéo promo'},{id:'tDs',type:'textarea',ph:'Une très brève description (optionnel)'},{id:'tD',ph:'',val:isoOf(dk),input:'type="date"',label:'Date'},{id:'tH',ph:'09:00',val:'',input:'type="time"',label:'Heure (optionnel)'},{id:'tE',ph:'30',val:'',input:'type="number" min="0" inputmode="numeric"',label:'Temps estimé (min, optionnel)'}],seg:{label:'Client',options:['Perso'].concat(S.clients.map(c=>c.name))},seg3:{label:'Type',options:['—'].concat(TASK_TYPES),sel:'—'},seg2:{label:'Priorité',options:EIS_OPTS,sel:'—'},ok:'Ajouter',onok:()=>{
 const q=eisOf(segVal('pseg2'));const t=document.getElementById('tT').value.trim();if(!t){toast('Écris un titre');return}const b=document.getElementById('tH').value;const cl=segVal('pseg');
 const dd=keyOfIso(document.getElementById('tD').value);const est=parseInt(document.getElementById('tE').value,10);const ty=segVal('pseg3');
 const nt={id:uid(),client:cl&&cl!=='Perso'?cl:null,title:t,block:b||'',done:false,date:dd,q};if(est>0)nt.est=est;if(ty&&ty!=='—')nt.type=ty;
 const ds=document.getElementById('tDs').value.trim();if(ds)nt.desc=ds;S.tasks.push(nt);save();closeSheet();render();hap('light');toast(dd===todayKey()?'Bloc ajouté':'Bloc ajouté · '+shortDay(dd));}});
}
function openTaskEdit(id){const t=S.tasks.find(x=>x.id===id);if(!t)return;
 promptSheet({icon:'edit',eye:'Modifier le bloc',title:t.title,fields:[{id:'tT',ph:'Titre',val:t.title},{id:'tDs',type:'textarea',ph:'Une très brève description (optionnel)',val:t.desc||''},{id:'tD',ph:'',val:isoOf(tDate(t)),input:'type="date"',label:'Date'},{id:'tH',ph:'09:00',val:t.block||'',input:'type="time"',label:'Heure (optionnel)'},{id:'tE',ph:'30',val:t.est||'',input:'type="number" min="0" inputmode="numeric"',label:'Temps estimé (min, optionnel)'}],seg:{label:'Client',options:['Perso'].concat(S.clients.map(c=>c.name)),sel:t.client&&clientOf(t.client)?t.client:'Perso'},seg3:{label:'Type',options:['—'].concat(TASK_TYPES),sel:t.type||'—'},seg2:{label:'Priorité',options:EIS_OPTS,sel:EIS_OPTS[t.q||0]},ok:'Enregistrer',onok:()=>{t.q=eisOf(segVal('pseg2'));
  const v=document.getElementById('tT').value.trim();if(!v){toast('Écris un titre');return}t.title=v;const ds=document.getElementById('tDs').value.trim();if(ds)t.desc=ds;else delete t.desc;t.block=document.getElementById('tH').value||'';t.date=keyOfIso(document.getElementById('tD').value);delete t.late;const cl=segVal('pseg');t.client=cl&&cl!=='Perso'?cl:null;const est=parseInt(document.getElementById('tE').value,10);if(est>0)t.est=est;else delete t.est;const ty=segVal('pseg3');if(ty&&ty!=='—')t.type=ty;else delete t.type;if(t.shoot){const s=shootOf(t.shoot);if(s){s.date=t.date;s.time=t.block}}
  save();render();openSheet('task:'+t.id);hap('light');toast('Bloc modifié')}})}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act;
 if(a==='parkadd'){const v=document.getElementById('parkIn').value.trim();if(v){S.parking.unshift({id:uid(),text:v,done:false});save();openPark();render();toast('Parké — reviens-y après');}}
 else if(a.startsWith('parktoggle:')){const id=a.slice(11);const p=S.parking.find(x=>x.id===id);if(p){p.done=!p.done;save();openPark();render();}}
});

function openIdeaAdd(){ideaSheet(null,'')}
function openAddClient(){promptSheet({icon:'clients',eye:'Nouveau client',title:'Ajouter un client',fields:[{id:'cN',ph:'Nom'},{id:'cK',ph:'Type (ex. Salon · coiffure)'},{id:'cR',ph:'Première règle / tâche'}],ok:'Ajouter',onok:()=>{const n=document.getElementById('cN').value.trim();if(!n){toast('Donne un nom');return}const k=document.getElementById('cK').value.trim()||'Client';const r=document.getElementById('cR').value.trim();const colors=['#C9A24B','#D86A8E','#4E8DCB','#9B6DD8','#5BB97E','#E0975C','#6D9BFF','#4ECB86'];S.clients.push({id:uid(),name:n,kind:k,color:colors[S.clients.length%colors.length],priority:false,tag:k.toUpperCase(),rules:r?[r]:[],checks:r?[[r,false]]:[]});save();closeSheet();render();go('clients');toast('Client ajouté');}});
}
function openEditProfile(){promptSheet({icon:'moi',eye:'Profil',title:'Modifier ton profil',fields:[{id:'pN',ph:'Nom',val:S.profile.name},{id:'pC',ph:'Ville',val:S.profile.city},{id:'pR',ph:'Métier',val:S.profile.role},{id:'pG',type:'textarea',ph:'Ce que je veux changer',val:S.profile.goal}],ok:'Enregistrer',onok:()=>{S.profile.name=document.getElementById('pN').value.trim()||S.profile.name;S.profile.city=document.getElementById('pC').value.trim();S.profile.role=document.getElementById('pR').value.trim();S.profile.goal=document.getElementById('pG').value.trim()||S.profile.goal;save();closeSheet();render();toast('Profil mis à jour');}});
}

/* ========== THÈME ========== */
function setTheme(n){S.theme=themeNorm(n);const t=themeNow();document.documentElement.dataset.theme=t==='sombre'?'dark':'light';
 const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.setAttribute('content',THEMES[t].bg);save();render();if(!RD)statusBarFor(false);macChrome();}
// barre d'état iOS : texte clair sur fond sombre, foncé sur fond clair
function statusBarFor(reading){if(!isNative)return;const light=reading?rdIsLight():themeNow()==='clair';nat('StatusBar','setStyle',{style:light?'LIGHT':'DARK'});}

/* ========== BOOT ========== */
function boot(){load();syInit(FRESH);
 document.body.insertAdjacentHTML('afterbegin',WAVES_DEF);
 if(MAC)document.body.classList.add('mac','standalone');
 if(!reduce)document.body.classList.add('intro');
 setTheme(S.theme);render();clock();setInterval(clock,20000);
 setTimeout(()=>document.body.classList.remove('intro'),1500); // l'entrée ne se joue qu'au lancement
 try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(S.theme==='auto'&&!RD)setTheme('auto')})}catch(e){}
 if(isNative||matchMedia('(display-mode:standalone)').matches||navigator.standalone)document.body.classList.add('standalone');
 if(isNative)document.body.classList.add('native');
 restoreFocus();sesWatch();setTimeout(refreshTrends,900);setTimeout(meWatchPush,1500);
 setInterval(()=>{if(open&&curSheetKey&&curSheetKey.indexOf('task:')===0){const t=S.tasks.find(x=>x.id===curSheetKey.slice(5));if(t&&t.runAt){const el=document.getElementById('taskChrono');if(el)el.textContent=fmtDur(taskSpent(t))}}},1000);
 if(isNative)nativeBoot();
 else if(MAC)macAppBoot();
 else{if(S.notif&&'Notification'in window&&Notification.permission==='granted')scheduleMorning();
  if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')onResume();});
 document.addEventListener('touchstart',()=>{},{passive:true}); // active les effets :active (appui) sur iOS
 // « dans 45 min », salutation : l'accueil et le planning se remettent à l'heure chaque minute
 setInterval(()=>{if(document.visibilityState==='visible'&&!open&&!RD&&!document.body.classList.contains('lockon')){renderHome();renderJour()}},60000);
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
function onResume(){clock();const changed=rollDay();if(focusState.running)tick();if(changed||isEve()!==eveState)render();syncNow('resume');sesWatch();refreshTrends();if(curScreen==='news')refreshNews(false);}
