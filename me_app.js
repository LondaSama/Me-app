/* ===== Me — app logic (IC icon dict is prepended at build time) ===== */
Object.assign(IC,{
 lock:{b:'<path fill="currentColor" d="M6 10V8a6 6 0 0 1 12 0v2h.5A2.5 2.5 0 0 1 21 12.5v6A2.5 2.5 0 0 1 18.5 21h-13A2.5 2.5 0 0 1 3 18.5v-6A2.5 2.5 0 0 1 5.5 10H6Zm2 0h8V8a4 4 0 0 0-8 0v2Z"/>',w:24,h:24},
 pause:{b:'<path fill="currentColor" d="M8 4.5A1.5 1.5 0 0 1 9.5 6v12a1.5 1.5 0 0 1-3 0V6A1.5 1.5 0 0 1 8 4.5Zm8 0A1.5 1.5 0 0 1 17.5 6v12a1.5 1.5 0 0 1-3 0V6A1.5 1.5 0 0 1 16 4.5Z"/>',w:24,h:24},
 close:{b:'<path fill="currentColor" d="M6.4 5A1 1 0 0 0 5 6.4L10.6 12 5 17.6A1 1 0 0 0 6.4 19L12 13.4 17.6 19A1 1 0 0 0 19 17.6L13.4 12 19 6.4A1 1 0 0 0 17.6 5L12 10.6 6.4 5Z"/>',w:24,h:24},
 share:{b:'<path fill="currentColor" d="M12 2.5a1 1 0 0 1 .7.3l3.5 3.5a1 1 0 1 1-1.4 1.4L13 5.9V15a1 1 0 1 1-2 0V5.9L9.2 7.7a1 1 0 1 1-1.4-1.4l3.5-3.5a1 1 0 0 1 .7-.3Z"/><path fill="currentColor" d="M5 10a2 2 0 0 1 2-2h2a1 1 0 1 1 0 2H7v9h10v-9h-2a1 1 0 1 1 0-2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9Z"/>',w:24,h:24},
 trash:{b:'<path fill="currentColor" fill-rule="evenodd" d="M10 2a1 1 0 0 0-1 1v1H5a1 1 0 0 0 0 2h14a1 1 0 1 0 0-2h-4V3a1 1 0 0 0-1-1h-4ZM6 8a1 1 0 0 1 1 1v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9a1 1 0 1 1 2 0v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a1 1 0 0 1 1-1Z" clip-rule="evenodd"/>',w:24,h:24},
 edit:{b:'<path fill="currentColor" d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8.9 17.1l-4 1.1 1.1-4L16.5 3.5Z"/>',w:24,h:24},
 link:{b:'<path fill="currentColor" d="M10.5 7.5a1 1 0 0 1 0 2 2.5 2.5 0 0 0 0 5h2a1 1 0 1 1 0 2h-2a4.5 4.5 0 0 1 0-9Zm3 0h2a4.5 4.5 0 0 1 0 9 1 1 0 1 1 0-2 2.5 2.5 0 0 0 0-5h-2a1 1 0 1 1 0-2Z"/><path fill="currentColor" d="M8.5 11h7a1 1 0 1 1 0 2h-7a1 1 0 1 1 0-2Z"/>',w:24,h:24}
});
function svg(n,s,c){const g=IC[n]||IC.caret;return '<svg viewBox="0 0 '+g.w+' '+g.h+'" width="'+s+'" height="'+s+'" style="display:block'+(c?';color:'+c:'')+'" aria-hidden="true">'+g.b+'</svg>'}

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
 focus:{todayMin:0,sessions:0,week:[48,70,36,92,60,22,44]},
 reading:{todayMin:0,goalMin:20},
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
  {title:'Commencer petit',explanation:'Réduire la première étape jusqu’à deux minutes.',ref:'Atomic Habits · p. 108'}
 ],
 parking:[],
 textSize:17
}}
function todayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
let S;
function load(){try{const r=localStorage.getItem('me-state');if(r){S=JSON.parse(r);if(!S||S.v!==1)S=seed();}else S=seed();}catch(e){S=seed();}
 // daily reset of day counters
 if(S.lastDay!==todayKey()){S.focus.todayMin=0;S.focus.sessions=0;S.reading.todayMin=0;S.lastDay=todayKey();save();}}
function save(){try{localStorage.setItem('me-state',JSON.stringify(S))}catch(e){}}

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

/* ---------- gauge ---------- */
function gauge(pct,size,label){const r=52,c=2*Math.PI*r,dash=Math.max(0,Math.min(100,pct))/100*c;return '<div class="gauge" style="width:'+size+'px;height:'+size+'px"><svg width="'+size+'" height="'+size+'" viewBox="0 0 118 118" fill="none"><circle cx="59" cy="59" r="52" stroke="var(--track)" stroke-width="9"/><circle cx="59" cy="59" r="52" stroke="var(--acc)" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 59 59)"/></svg><div class="pct"><b>'+pct+'%</b><span>'+label+'</span></div></div>'}

/* ========== RENDER SCREENS ========== */
function render(){renderJour();renderClients();renderFocus();renderIdees();renderMoi();renderBiblio();renderInstall();renderTabs();}

function renderTabs(){const tabs=[['jour','home','Jour'],['clients','clients','Clients'],['focus','focus','Focus'],['idees','idees','Idées'],['moi','moi','Moi']];
 document.getElementById('tabs').innerHTML=tabs.map(t=>'<button class="tab" data-act="go:'+t[0]+'" data-tab="'+t[0]+'"><span class="ib">'+svg(t[1],27)+'</span>'+t[2]+'</button>').join('');
 syncTabs();}
function syncTabs(){const cur=document.querySelector('.screen.on').dataset.s;const map={biblio:'jour',lecteur:'jour',install:'moi'};const active=map[cur]||cur;document.querySelectorAll('.tab').forEach(e=>e.classList.toggle('on',e.dataset.tab===active));}

function renderJour(){const p=S.profile,dp=dayProgress(),fh=focusHM();const rest=dp.total-dp.done;
 const prio=S.clients.find(c=>c.priority)||S.clients[0];
 const prioTask=S.tasks.find(t=>!t.done)||S.tasks[0];
 const wk=S.focus.week.map((v,i)=>'<i class="'+(i===3?'a':'')+'" style="height:'+Math.max(12,v)+'%"></i>').join('');
 const rbook=S.books.find(b=>b.status==='reading');
 document.getElementById('sc-jour').innerHTML=
 '<div class="hd rise" style="animation-delay:.02s"><div><div class="ov">'+dateLine()+'</div><div class="hi">Bonjour, '+esc(p.name)+'</div></div>'+
 '<div class="streak">'+svg('fire',18)+S.streak+'</div><div class="ava">'+initial(p.name)+'</div></div>'+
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

function renderFocus(){const fh=focusHM();const wk=S.focus.week.map((v,i)=>'<i class="'+(i===3?'a':'')+'" style="height:'+Math.max(12,v)+'%"></i>').join('');
 const open=S.parking.filter(p=>!p.done).length;
 document.getElementById('sc-focus').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">CONCENTRATION</div><h1>Focus</h1></div><span class="tpill">'+S.focus.sessions+' session'+(S.focus.sessions!==1?'s':'')+'</span></div>'+
 '<button class="hero rise" data-act="startfocus" style="animation-delay:.08s"><div class="hglow"></div><div class="l"><div class="t">SESSION DU JOUR</div><div class="big">'+S.profile.focusMin+':00</div><div class="s">Lance une session sans distraction.</div></div><span class="gauge" style="width:72px;height:72px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--acc);color:#160A05">'+svg('playf',30)+'</span></button>'+
 '<button class="decomp rise" data-act="decompose" style="animation-delay:.12s"><span class="di">'+svg('magic',24)+'</span><span class="dt"><b>Pas clair ? Décompose-la</b><span>Des étapes intelligentes et un suivi</span></span><span style="color:var(--acc)">'+svg('caret',18)+'</span></button>'+
 '<div class="bento rise" style="animation-delay:.16s;grid-template-columns:1fr 1fr">'+
  '<button class="sm" data-act="sheet:focus"><span class="cnr">'+svg('caret',16)+'</span><span class="ic" style="color:var(--acc)">'+svg('clock',30)+'</span><div class="v">'+fh.v+fh.u+'</div><div class="l">focus aujourd\'hui</div><div class="spark">'+wk+'</div></button>'+
  '<button class="sm" data-act="sheet:bilan"><span class="ic" style="color:var(--gold)">'+svg('fire',30)+'</span><div class="v">'+S.streak+' jours</div><div class="l">série de focus</div><div style="height:22px"></div></button>'+
 '</div>'+
 '<button class="park rise" data-act="park" style="animation-delay:.2s;width:100%"><span class="pi">'+svg('bolt',22,'var(--acc)')+'</span><div style="flex:1"><div style="font-size:13.5px;font-weight:600">Parking à distractions'+(open?' · '+open:'')+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:3px;line-height:1.35">Une idée t\'interrompt ? Note-la, tu y reviens après.</div></div><span style="width:40px;height:40px;border-radius:11px;background:var(--card2);display:flex;align-items:center;justify-content:center;flex:none">'+svg('add',20)+'</span></button>';
}

const IDEA_KIND={reel:['gallery','var(--acc2)','Reel'],note:['note','var(--gold)','Note'],plan:['flag','var(--acc)','Plan'],read:['book','var(--ink)','À lire']};
let ideaFilter='tout';
function renderIdees(){const filters=[['tout','Tout'],['reel','Reels'],['note','Notes'],['plan','Plans'],['read','À lire']];
 let items=S.ideas.slice();if(ideaFilter!=='tout')items=items.filter(i=>i.kind===ideaFilter);
 const cards=items.map((i,idx)=>{const k=IDEA_KIND[i.kind]||IDEA_KIND.note;
  if(idx===0&&i.kind==='reel')return '<div class="ideaBig"><div class="et">REEL · RÉFÉRENCE</div><h4>'+esc(i.title)+'</h4><div class="cl">'+esc(i.sub)+'</div>'+(i.url?'<a class="pl" href="'+esc(i.url)+'" target="_blank" rel="noopener">'+svg('playf',24)+'</a>':'<span class="pl">'+svg('playf',24)+'</span>')+'</div>';
  return '<div class="sm"><span class="ic" style="color:'+k[1]+'">'+svg(k[0],28)+'</span><div class="v" style="font-size:16px;letter-spacing:-.01em;line-height:1.15">'+esc(i.title)+'</div><div class="l">'+k[2]+(i.sub?' · '+esc(i.sub):'')+'</div></div>'}).join('');
 document.getElementById('sc-idees').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">INSPIRATION & CONTENUS</div><h1>Idées</h1></div><span class="tpill">'+S.ideas.length+'</span></div>'+
 '<button class="decomp rise" data-act="idea-add" style="animation-delay:.06s;background:var(--card);box-shadow:inset 0 0 0 1px var(--hair)"><span class="di" style="background:var(--card2);color:var(--ink)">'+svg('add',24)+'</span><span class="dt"><b>Colle un lien ou écris une idée</b><span>Un Reel, une note, un plan de tournage…</span></span></button>'+
 '<div class="rise" style="animation-delay:.1s;display:flex;gap:8px;overflow-x:auto;margin:0 -18px 16px;padding:0 18px">'+filters.map(f=>'<span class="fchip'+(ideaFilter===f[0]?' on':'')+'" data-act="ideafilter:'+f[0]+'">'+f[1]+'</span>').join('')+'</div>'+
 (items.length?'<div class="bento rise" style="animation-delay:.14s">'+cards+'</div>':'<div class="empty">Rien ici pour l’instant. Colle un lien ou écris une idée.</div>');
}

function renderMoi(){const p=S.profile;const weekFocus=S.focus.week.reduce((a,b)=>a+ (b>0?1:0),0);
 const sw=Object.keys(THEMES).map(k=>'<div class="swo"><button class="sw'+(S.theme===k?' on':'')+'" data-act="theme:'+k+'" style="background:'+THEMES[k].bg+'"></button><span>'+THEME_LABEL[k]+'</span></div>').join('');
 const totalFocus=S.focus.week.reduce((a,b)=>a+b,0);
 document.getElementById('sc-moi').innerHTML=
 '<div class="tt rise" style="animation-delay:.02s"><div><div class="ov">TON PROFIL</div><h1>Moi</h1></div></div>'+
 '<button class="pcard rise" data-act="editprofile" style="animation-delay:.06s;width:100%"><span class="pa">'+initial(p.name)+'</span><div style="flex:1"><div style="font-size:17px;font-weight:600">'+esc(p.name)+'</div><div style="font-size:13px;color:var(--mut);margin-top:2px">'+esc(p.city)+' · '+esc(p.role)+'</div></div><span style="color:var(--mut2)">'+svg('edit',18)+'</span></button>'+
 '<button class="hero rise" data-act="sheet:bilan" style="animation-delay:.1s;padding:18px"><div class="hglow"></div><div class="l"><div class="t" style="color:var(--acc)">CE QUE JE VEUX CHANGER</div><div style="font-size:22px;font-weight:600;letter-spacing:-.02em;line-height:1.16;margin-top:10px">'+esc(p.goal)+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:10px;display:flex;align-items:center;gap:3px">Voir mon bilan '+svg('caret',14)+'</div></div></button>'+
 '<div class="bento rise" style="animation-delay:.14s">'+
  '<div class="sm"><span class="ic" style="color:var(--acc)">'+svg('clock',30)+'</span><div class="v">'+S.focus.sessions+'</div><div class="l">focus aujourd\'hui</div></div>'+
  '<div class="sm"><span class="ic" style="color:var(--gold)">'+svg('fire',30)+'</span><div class="v">'+S.streak+' jours</div><div class="l">série de focus</div></div>'+
 '</div>'+
 '<div class="ov2 rise" style="animation-delay:.18s">RÉGLAGES</div>'+
 '<div class="setcard rise" style="animation-delay:.2s"><div class="setlabel">COULEUR DU FOND</div><div class="swrow">'+sw+'</div></div>'+
 '<div class="setcard rise" style="animation-delay:.24s;padding:2px 16px">'+
  '<button class="setrow" data-act="editmorning"><span class="si">'+svg('bell',20)+'</span><span class="sl">Rappel du matin</span><span class="sv">'+esc(p.morning)+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  '<button class="setrow" data-act="editfocus"><span class="si">'+svg('clock',20)+'</span><span class="sl">Durée du focus</span><span class="sv">'+p.focusMin+' min</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  '<button class="setrow" data-act="notif"><span class="si">'+svg('bell',20)+'</span><span class="sl">Notifications</span><span class="sv">'+(S.notif?'Activées':'Activer')+'</span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
  '<button class="setrow" data-act="go:install"><span class="si">'+svg('share',20)+'</span><span class="sl">Installer sur l\'iPhone</span><span class="sv"></span><span style="color:var(--mut2)">'+svg('caret',16)+'</span></button>'+
 '</div>'+
 '<div class="empty" style="padding:12px 6px 30px">Me · tes données restent sur cet appareil.</div>';
}

function renderBiblio(){const reading=S.books.filter(b=>b.status==='reading');const resume=reading[0];
 const bks=S.books.map(b=>{const pct=Math.round(b.page/b.pages*100);const st=b.status==='done'?'Terminé':(b.status==='to_read'?'À lire':'En cours · '+pct+'%');return '<button class="bk" data-act="reader:'+b.id+'"><span class="bkc" style="background:'+b.color+'">'+esc(b.title)+'</span><span class="bkn">'+esc(b.author)+'</span><span class="bkp"><i style="width:'+pct+'%"></i></span><span class="bks">'+st+'</span></button>'}).join('');
 document.getElementById('sc-biblio').innerHTML=
 '<button class="backb" data-act="go:jour">'+'<span style="transform:scaleX(-1);display:flex">'+svg('caret',18)+'</span>Retour</button>'+
 '<div class="tt" style="margin-top:2px"><div><div class="ov">MA BIBLIOTHÈQUE</div><h1>Lecture</h1></div><span class="tpill">'+S.books.length+' livres</span></div>'+
 (resume?'<button class="resume" data-act="reader:'+resume.id+'"><span class="rc" style="background:'+resume.color+'">'+initial(resume.title)+'</span><div style="flex:1"><div style="font-size:12px;font-weight:600;letter-spacing:.06em;color:var(--mut)">REPRENDRE</div><div style="font-size:16px;font-weight:600;margin-top:4px">'+esc(resume.title)+'</div><div style="font-size:12.5px;color:var(--mut);margin-top:4px">Page '+resume.page+' / '+resume.pages+' · '+Math.max(0,S.reading.goalMin-S.reading.todayMin)+' min pour ton objectif</div></div><span style="width:44px;height:44px;border-radius:50%;background:var(--acc);color:#160A05;display:flex;align-items:center;justify-content:center;flex:none">'+svg('playf',20)+'</span></button>':'')+
 '<div class="bgrid">'+bks+'<button class="bk" data-act="importbook"><span class="import">'+svg('add',26)+'<span style="font-size:12.5px;font-weight:600">Importer un PDF</span></span></button></div>';
}

let readerBook=null,readerTimer=null,readerStart=0;
const READER_TEXT={default:["Le plus dur n'est jamais de faire l'action, mais de la commencer. Une fois lancé, le cerveau suit presque toujours, et l'effort que l'on redoutait disparaît en quelques minutes.","Il suffit de réduire la première étape jusqu'à ce qu'elle paraisse ridicule : ouvrir le fichier, poser une seule phrase, lancer le minuteur pour cinq minutes. Le reste vient ensuite, sans effort de volonté.","Cette semaine, choisis une tâche que tu repousses et découpe son premier geste en moins de deux minutes."]};
function openReader(id){readerBook=S.books.find(b=>b.id===id);if(!readerBook)return;renderReader();go('lecteur');readerStart=Date.now();clearInterval(readerTimer);readerTimer=setInterval(()=>{S.reading.todayMin=Math.min(999,S.reading.todayMin+1);save();},60000);}
function leaveReader(){if(readerTimer){clearInterval(readerTimer);readerTimer=null;}}
function renderReader(){const b=readerBook;if(!b)return;const pct=Math.round(b.page/b.pages*100);const ts=S.textSize;
 const paras=READER_TEXT.default.map(p=>'<p style="margin:0 0 15px;font-size:'+ts+'px;line-height:1.68">'+esc(p)+'</p>').join('');
 document.getElementById('sc-lecteur').innerHTML=
 '<div class="rdtop"><button class="rdbtn" data-act="backbiblio"><span style="transform:scaleX(-1);display:flex">'+svg('caret',20)+'</span></button><div style="text-align:center"><div style="font-size:13px;font-weight:600">'+esc(b.title)+'</div><div style="font-size:11px;color:var(--mut)">Page '+b.page+' / '+b.pages+'</div></div><button class="rdbtn" data-act="textsize" style="font-weight:600;font-size:19px">Aa</button></div>'+
 '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--mut);margin:0 2px 7px"><span style="font-weight:600;color:var(--ink)">'+S.reading.todayMin+' min sur '+S.reading.goalMin+' aujourd\'hui</span><span>'+pct+'%</span></div>'+
 '<div style="height:4px;border-radius:2px;background:var(--track);margin:0 2px 20px"><div style="width:'+pct+'%;height:4px;border-radius:2px;background:var(--acc)"></div></div>'+
 '<div style="font-size:11.5px;letter-spacing:.1em;font-weight:600;color:var(--mut);margin:0 2px 8px">CHAPITRE 4</div>'+
 '<h2 style="margin:0 2px 16px;font-size:29px;font-weight:600;letter-spacing:-.02em;line-height:1.05">Commencer petit</h2>'+
 '<div style="color:var(--ink);padding:0 2px">'+paras+'</div>'+
 '<div style="display:flex;gap:10px;margin-top:20px"><button class="pbtn ghost" data-act="pageprev" style="flex:1;margin-top:0">− page</button><button class="pbtn" data-act="pagenext" style="flex:1;margin-top:0">+ page</button></div>'+
 '<button class="askbtn" data-act="sheet:ask">'+svg('magic',18)+'Demander à l\'assistant</button>';
}

function renderInstall(){const standalone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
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
 if(key==='jour'){const dp=dayProgress();return{type:'stat',eye:'AVANCEMENT DE TA JOURNÉE',big:''+dp.pct,u:'%',delta:dp.done+'/'+dp.total,sub:dp.done+' bloc'+(dp.done>1?'s':'')+' fait'+(dp.done>1?'s':'')+' sur '+dp.total+'. Ton meilleur élan est le matin — garde l\'après-midi pour le montage.',bars:[[70,'08h',0],[90,'10h',1],[55,'12h',0],[dp.pct>60?60:20,'14h',0],[0,'16h',0],[0,'18h',0]],cap:'TES BLOCS · AUJOURD\'HUI',foot:'Prochain bloc conseillé : '+((S.tasks.find(t=>!t.done)||{}).title||'repos')+'.',fic:'flag'}}
 if(key==='focus'){const fh=focusHM();return{type:'stat',eye:'TEMPS DE FOCUS · AUJOURD\'HUI',big:''+(S.focus.todayMin||0),u:'min',delta:'+'+S.focus.sessions+' sess',sub:S.focus.sessions+' session'+(S.focus.sessions!==1?'s':'')+' aujourd\'hui. Lance le mode focus pour avancer sans distraction.',bars:S.focus.week.map((v,i)=>[Math.max(10,v),DAYS[(i+1)%7][0],i===3?1:0]),cap:'CETTE SEMAINE · MINUTES',foot:'Ton meilleur créneau reste avant 9 h.',fic:'clock'}}
 if(key==='bilan'){return{type:'stat',eye:'BILAN · CETTE SEMAINE',big:''+dayProgress().pct,u:'%',delta:'+'+S.streak+' j',sub:S.focus.sessions+' session'+(S.focus.sessions!==1?'s':'')+' de focus, série de '+S.streak+' jours. Ton matin reste ton moment fort.',bars:[[60,'L',0],[80,'M',0],[50,'M',0],[90,'J',1],[70,'V',0],[40,'S',0],[30,'D',0]],cap:'RÉGULARITÉ · CETTE SEMAINE',foot:'Lundi : commence par Hoballahome.',fic:'flag'}}
 if(key==='ask'){return{type:'ask',quote:'Réduire la première étape jusqu\'à ce qu\'elle paraisse ridicule.',q:'C\'est quoi un premier geste « ridicule » ?',a:['Un geste si petit qu\'on ne peut pas refuser de le faire : ouvrir le document, écrire une ligne, lancer un minuteur de cinq minutes.','L\'idée est que le démarrage ne coûte presque rien, pour que la suite vienne sans effort de volonté.']}}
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
let focusState={running:false,remain:0,total:0,label:'',timer:null};
function openFocus(label){const mins=S.profile.focusMin;focusState={running:false,remain:mins*60,total:mins*60,label:label||'Session de focus',timer:null};renderLock();document.body.classList.add('lockon');startFocus();}
function renderLock(){const r=52,c=2*Math.PI*r;const pct=focusState.total?focusState.remain/focusState.total:0;const dash=pct*c;
 const mm=Math.floor(focusState.remain/60),ss=focusState.remain%60;const time=mm+':'+String(ss).padStart(2,'0');
 document.getElementById('lock').innerHTML=
 '<div class="le">MODE FOCUS</div><div class="lname">'+esc(focusState.label)+'</div>'+
 '<div class="ring"><svg width="260" height="260" viewBox="0 0 118 118" fill="none"><circle cx="59" cy="59" r="52" stroke="var(--track)" stroke-width="7"/><circle cx="59" cy="59" r="52" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 59 59)"/></svg><div class="time">'+time+'</div></div>'+
 '<div class="lockbtns">'+
  (focusState.running?'<button class="lb-ghost" data-act="focus-pause">'+svg('pause',20)+'Pause</button>':'<button class="lb-main" data-act="focus-start">'+svg('playf',20)+'Reprendre</button>')+
  '<button class="lb-ghost" data-act="focus-end">'+svg('check',20)+'Terminer</button></div>'+
 '<button class="parkbtn" data-act="park">'+svg('bolt',18)+'Une distraction ? Note-la</button>'+
 '<div class="hint">Reste ici jusqu\'à la fin. iOS ne laisse pas une app web bloquer tes autres apps — mais toi, tu peux rester sur l\'essentiel.</div>';
}
function tick(){if(!focusState.running)return;focusState.remain--;if(focusState.remain<=0){focusState.remain=0;completeFocus();return}renderLock();}
function startFocus(){if(focusState.running)return;focusState.running=true;clearInterval(focusState.timer);focusState.timer=setInterval(tick,1000);renderLock();}
function pauseFocus(){focusState.running=false;clearInterval(focusState.timer);renderLock();}
function endFocus(completed){focusState.running=false;clearInterval(focusState.timer);document.body.classList.remove('lockon');
 const done=Math.round((focusState.total-focusState.remain)/60);
 if(done>=1){S.focus.todayMin+=done;S.focus.sessions++;save();}
 render();
 if(completed){S.streak=S.streak;save();notify('Session terminée 🎯',done+' min de focus. Beau boulot.');toast('Bravo — '+done+' min de focus ajoutées');}
 else if(done>=1)toast(done+' min de focus comptées');
}
function completeFocus(){endFocus(true);}

/* ========== NOTIFICATIONS ========== */
function notify(title,body){if(!S.notif)return;if(!('Notification'in window)||Notification.permission!=='granted')return;try{new Notification(title,{body:body,icon:'icon-192.png'})}catch(e){}}
function requestNotif(){if(!('Notification'in window)){toast('Notifications non supportées ici');return}
 Notification.requestPermission().then(p=>{S.notif=(p==='granted');save();render();if(p==='granted'){toast('Notifications activées');scheduleMorning();try{new Notification('Me',{body:'Les rappels sont activés 👍',icon:'icon-192.png'})}catch(e){}}else toast('Autorisation refusée');});}
function scheduleMorning(){/* local reminder while app runs */ if(!S.notif)return;const[h,m]=(S.profile.morning||'08:00').split(':').map(Number);const now=new Date();const t=new Date();t.setHours(h,m,0,0);if(t<=now)t.setDate(t.getDate()+1);const ms=t-now;clearTimeout(scheduleMorning._t);if(ms<86400000)scheduleMorning._t=setTimeout(()=>{notify('Bonjour '+S.profile.name+' ☀️','Prépare ta journée : ouvre Me et cale ton premier bloc.');scheduleMorning();},ms);}

/* ========== NAV ========== */
function go(s){if(document.querySelector('.screen.on').dataset.s==='lecteur'&&s!=='lecteur')leaveReader();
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
  case 'togglecheck':{const[cid,idx]=arg.split(':');const c=S.clients.find(x=>x.id===cid);if(c){c.checks[+idx][1]=!c.checks[+idx][1];save();refreshSheet();render();}break;}
  case 'toggletask':{const t=S.tasks.find(x=>x.id===arg);if(t){t.done=!t.done;save();render();refreshSheet();}break;}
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
  case 'keepconcept':{S.concepts.unshift({title:'Commencer petit',explanation:'Réduire la première étape jusqu’à deux minutes.',ref:(readerBook?readerBook.title:'Lecture')+' · p. '+(readerBook?readerBook.page:'—')});save();closeSheet();toast('Gardé dans ton carnet');break;}
  case 'ideafilterx':break;
  case 'idea-add':openIdeaAdd();break;
  case 'addclient':openAddClient();break;
  case 'reader':openReader(arg);break;
  case 'backbiblio':leaveReader();go('biblio');break;
  case 'importbook':toast('Import PDF : bientôt (nécessite un serveur).');break;
  case 'pagenext':{if(readerBook){readerBook.page=Math.min(readerBook.pages,readerBook.page+1);save();renderReader();}break;}
  case 'pageprev':{if(readerBook){readerBook.page=Math.max(0,readerBook.page-1);save();renderReader();}break;}
  case 'textsize':{S.textSize=S.textSize>=21?15:S.textSize+2;save();renderReader();break;}
  case 'notif':requestNotif();break;
  case 'editprofile':openEditProfile();break;
  case 'editmorning':promptSheet({eye:'RÉGLAGE',title:'Rappel du matin',fields:[{id:'pm',ph:'08:00',val:S.profile.morning,input:'type="time"'}],ok:'Enregistrer',onok:()=>{const v=document.getElementById('pm').value;if(v){S.profile.morning=v;save();scheduleMorning();}closeSheet();render();toast('Rappel réglé');}});break;
  case 'editfocus':promptSheet({eye:'RÉGLAGE',title:'Durée du focus',fields:[{id:'pf',ph:'25',val:S.profile.focusMin,input:'type="number" min="5" max="90"'}],ok:'Enregistrer',onok:()=>{const v=parseInt(document.getElementById('pf').value,10);if(v>=5&&v<=90){S.profile.focusMin=v;save();}closeSheet();render();toast('Durée réglée');}});break;
  case 'promptok':{if(promptSheet._cb)promptSheet._cb();break;}
  case 'openurl':break;
 }
});
/* sheet close gestures */
document.getElementById('scrim').addEventListener('click',closeSheet);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.body.classList.contains('lockon'))return;if(open)closeSheet();}});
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

function openIdeaAdd(){promptSheet({eye:'NOUVELLE IDÉE',title:'Colle un lien ou écris',fields:[{id:'iT',ph:'Titre ou idée'},{id:'iU',ph:'Lien (optionnel)'}],seg:{label:'TYPE',options:['Reel','Note','Plan','À lire']},ok:'Ajouter',onok:()=>{const t=document.getElementById('iT').value.trim();if(!t){toast('Écris au moins un titre');return}const u=document.getElementById('iU').value.trim();const map={'Reel':'reel','Note':'note','Plan':'plan','À lire':'read'};const kind=map[segVal('pseg')]||'note';S.ideas.unshift({id:uid(),kind:kind,title:t,sub:u?'Lien enregistré':'',url:u});save();closeSheet();ideaFilter='tout';renderIdees();go('idees');toast('Idée ajoutée');}});
}
function openAddClient(){promptSheet({eye:'NOUVEAU CLIENT',title:'Ajouter un client',fields:[{id:'cN',ph:'Nom'},{id:'cK',ph:'Type (ex. Salon · coiffure)'},{id:'cR',ph:'Première règle / tâche'}],ok:'Ajouter',onok:()=>{const n=document.getElementById('cN').value.trim();if(!n){toast('Donne un nom');return}const k=document.getElementById('cK').value.trim()||'Client';const r=document.getElementById('cR').value.trim();const colors=['#C9A24B','#D86A8E','#4E8DCB','#9B6DD8','#5BB97E','#E0975C','#6D9BFF','#4ECB86'];S.clients.push({id:uid(),name:n,kind:k,color:colors[S.clients.length%colors.length],priority:false,tag:k.toUpperCase(),rules:r?[r]:[],checks:r?[[r,false]]:[]});save();closeSheet();render();go('clients');toast('Client ajouté');}});
}
function openEditProfile(){promptSheet({eye:'PROFIL',title:'Modifier',fields:[{id:'pN',ph:'Nom',val:S.profile.name},{id:'pC',ph:'Ville',val:S.profile.city},{id:'pR',ph:'Métier',val:S.profile.role},{id:'pG',type:'textarea',ph:'Ce que je veux changer',val:S.profile.goal}],ok:'Enregistrer',onok:()=>{S.profile.name=document.getElementById('pN').value.trim()||S.profile.name;S.profile.city=document.getElementById('pC').value.trim();S.profile.role=document.getElementById('pR').value.trim();S.profile.goal=document.getElementById('pG').value.trim()||S.profile.goal;save();closeSheet();render();toast('Profil mis à jour');}});
}

/* ========== THEME ========== */
function setTheme(n){const t=THEMES[n];if(!t)return;S.theme=n;const r=document.documentElement.style;for(const k in t)r.setProperty('--'+k,t[k]);const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.setAttribute('content',t.bg);save();render();}

/* ========== BOOT ========== */
function boot(){load();setTheme(S.theme);render();clock();setInterval(clock,20000);
 if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)document.body.classList.add('standalone');
 if(S.notif&&'Notification'in window&&Notification.permission==='granted')scheduleMorning();
 if('serviceWorker'in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});}
}
document.getElementById('lock');
boot();
