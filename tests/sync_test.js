// Tests du moteur de synchro de Me (fusion, chiffrement, Wi-Fi local, cloud).
// Lancer : node tests/sync_test.js
// Chaque « appareil » tourne dans son propre contexte JS isolé, avec le vrai code de me_app.js (état) et me_sync.js.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const ROOT = path.join(__dirname, '..');
const appSrc = fs.readFileSync(path.join(ROOT, 'me_app.js'), 'utf8');
const sql = fs.readFileSync(path.join(ROOT, 'supabase', 'me_sync.sql'), 'utf8');
const syncSrc = fs.readFileSync(path.join(ROOT, 'me_sync.js'), 'utf8').replace('__SY_SQL__', () => JSON.stringify(sql));   // fonction : le SQL contient des « $ »
// partie « état » de l'app : de uid() jusqu'aux helpers (seed, load, compteurs, save)
const a = appSrc.indexOf('function uid()'), b = appSrc.indexOf('/* ---------- helpers ---------- */');
assert(a > 0 && b > a, 'sections de me_app.js introuvables');
const stateSrc = appSrc.slice(a, b);
const themesSrc = appSrc.slice(appSrc.indexOf('const THEMES='), appSrc.indexOf('const THEME_LABEL='));

const STUBS = `
var MAC=false,isNative=false,P={},RD=null,NID={morning:1,focus:2,exp1:3,exp2:4,iexp:5};
var focusState={total:0};function remainNow(){return 0}
function noop(){}
var setTheme=noop,refreshSheet=noop,scheduleMorning=noop,renderTabs=noop,renderMoi=noop,toast=noop,hap=noop,go=noop,render=noop,
 closeSheet=noop,promptSheet=noop,closeReader=noop,onResume=noop,rdTheme=function(){return'nuit'},svg=function(){return''},esc=function(s){return String(s)};
function mac(){return Promise.resolve(null)}
function nCancel(){return Promise.resolve()}function nSchedule(){return Promise.resolve()}
`;

let clock = Date.parse('2026-12-04T10:00:00Z');
function makeDevice(name, opts) {
  opts = opts || {};
  const store = Object.assign({}, opts.store || {});
  const ctx = {
    console, setTimeout: () => 0, clearTimeout: () => {}, crypto: globalThis.crypto, btoa, atob,
    TextEncoder, TextDecoder, Blob, Response, CompressionStream, DecompressionStream, URL,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v) }, removeItem: k => { delete store[k] } },
    document: { getElementById: () => null, querySelector: () => null, body: { classList: { contains: () => false } } },
    matchMedia: () => ({ matches: false }),
  };
  ctx.window = ctx;
  // horloge contrôlée par les tests
  ctx.Date = class extends Date { constructor(...x) { if (x.length) super(...x); else super(clock) } static now() { return clock } };
  vm.createContext(ctx);
  vm.runInContext(STUBS + '\n' + themesSrc + '\n' + stateSrc + '\n' + syncSrc, ctx, { filename: name });
  const dev = {
    name, ctx, store,
    run: code => vm.runInContext(code, ctx),
    get S() { return vm.runInContext('S', ctx) },
    get SY() { return vm.runInContext('SY', ctx) },
    boot() { vm.runInContext('load();syInit(FRESH)', ctx); return dev },
    save() { vm.runInContext('save()', ctx) },
    doc() { return JSON.parse(JSON.stringify(vm.runInContext('syDoc()', ctx))) },
    merge(doc) { return vm.runInContext('syMerge', ctx)(JSON.parse(JSON.stringify(doc))) },
    edit(fn) { fn(vm.runInContext('S', ctx)); vm.runInContext('save()', ctx) },
  };
  if (opts.devId) store['me-dev'] = opts.devId;
  return dev;
}
// une synchro complète entre deux appareils (comme le Wi-Fi local : A envoie, B fusionne et renvoie, A fusionne)
function sync(A, B) { const r1 = B.merge(A.doc()); const r2 = A.merge(B.doc()); return [r1, r2] }
function tick(ms) { clock += ms || 1000 }
// données « utilisées » : un iPhone qui avait déjà l'app (build 3), mis à jour vers la version synchro
function upgradedPhone(devId) {
  const d = makeDevice('iphone', { devId: devId || 'IPHONE01' });
  d.boot();                         // premier lancement : données d'exemple
  // on simule l'ancienne app : état existant, mais pas encore de synchro
  delete d.store['me-sync'];
  d.edit(S => { S.profile.name = 'Théo'; S.theme = 'clair'; S.tasks.unshift({ id: 'tphone1', client: null, title: 'Appeler le client', block: '09:00', done: false }) });
  delete d.store['me-sync'];
  d.run('load();syInit(FRESH)');   // la nouvelle app démarre : FRESH=false
  return d;
}
const J = v => JSON.parse(JSON.stringify(v));   // objets venus d'un autre contexte JS -> objets d'ici
const titles = d => J(d.S.tasks.map(t => t.title));
const ids = (d, coll) => J(d.S[coll].map(x => x.id));

const tests = [];
function test(name, fn) { tests.push([name, fn]) }

test('appareil neuf (Mac) + iPhone déjà utilisé : le Mac reprend tout, sans doublons', () => {
  const phone = upgradedPhone();
  tick(); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  assert.strictEqual(mac.SY.pristine, true);
  assert.strictEqual(phone.SY.pristine, false);
  tick(); sync(phone, mac);
  assert.deepStrictEqual(ids(mac, 'clients'), ids(phone, 'clients'));
  assert.deepStrictEqual(ids(mac, 'tasks'), ids(phone, 'tasks'));
  assert.deepStrictEqual(ids(mac, 'ideas'), ids(phone, 'ideas'));
  assert.deepStrictEqual(ids(mac, 'books'), ids(phone, 'books'));
  assert.strictEqual(mac.S.clients.length, 6);
  assert.strictEqual(mac.S.theme, 'encre', 'la couleur du fond reste propre à chaque appareil');
  assert.strictEqual(mac.S.profile.name, 'Théo');
  assert.strictEqual(phone.S.theme, 'clair');
  assert.strictEqual(mac.SY.pristine, false);
});

test('Mac neuf : livre d\'exemple lu et thème changé avant le jumelage → pas de doublon, chacun garde son thème', () => {
  const phone = upgradedPhone();
  tick(5000); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  const macBook = mac.S.books[0].id;
  tick(); mac.edit(S => { S.theme = 'foret'; S.books[0].page = 150; S.readPos['b:' + macBook] = 0.4 });
  assert.strictEqual(mac.SY.pristine, true, 'lire ou changer le thème ne compte pas comme une vraie donnée de liste');
  tick(); sync(phone, mac); tick(); sync(phone, mac);
  assert.deepStrictEqual(ids(mac, 'books'), ids(phone, 'books'));
  assert.strictEqual(mac.S.books.length, 3, 'pas de livre en double');
  assert(!ids(phone, 'books').includes(macBook));
  assert.strictEqual(mac.S.theme, 'foret');
  assert.strictEqual(phone.S.theme, 'clair');
  assert(!(('b:' + macBook) in phone.S.readPos) && !(('b:' + macBook) in mac.S.readPos), 'pas de position de lecture orpheline');
  assert.deepStrictEqual(ids(mac, 'tasks'), ids(phone, 'tasks'));
  assert.strictEqual(mac.S.tasks.length, 6);
  // après le jumelage, changer de thème sur un appareil ne touche pas l'autre
  tick(); phone.edit(S => { S.theme = 'ardoise' }); tick(); sync(phone, mac);
  assert.strictEqual(mac.S.theme, 'foret');
  assert.strictEqual(phone.S.theme, 'ardoise');
});

test('mise à jour d\'un Mac déjà essayé avec l\'ancienne version : il redevient neuf, thème local, pas de doublon', () => {
  const phone = upgradedPhone();
  tick(); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  const macBook = mac.S.books[0].id;
  tick(); mac.edit(S => { S.theme = 'clair'; S.books[0].page = 130; S.readPos['b:' + macBook] = 0.2 });
  // état laissé par la version précédente : plus « neuf » (livre lu) et thème suivi comme une donnée
  mac.run("SY.pristine=false;delete SY.pv;SY.base.theme=jhash('clair');SY.mt.theme=Date.now();sySave()");
  mac.run('load();syInit(FRESH)');
  assert.strictEqual(mac.SY.pristine, true);
  assert(!('theme' in mac.SY.mt) && !('theme' in mac.SY.base));
  tick(); sync(phone, mac); tick(); sync(phone, mac);
  assert.deepStrictEqual(ids(mac, 'books'), ids(phone, 'books'));
  assert.strictEqual(phone.S.books.length, 3);
  assert.strictEqual(mac.S.theme, 'clair');
  // un document d'une ancienne version qui contient encore le thème : ignoré
  const old = phone.doc(); old.recs.theme = [Date.now() + 1e6, 'chaude', 'x'];
  mac.merge(old);
  assert.strictEqual(mac.S.theme, 'clair');
  assert(!('theme' in mac.SY.mt) && !('theme' in mac.SY.base), 'le thème n\'entre plus dans le suivi');
  // un appareil qui avait déjà ajouté quelque chose reste « utilisé »
  const used = makeDevice('mac2', { devId: 'MACMAC02' }).boot();
  tick(); used.edit(S => { S.ideas.unshift({ id: 'i-mac', kind: 'note', title: 'Idée Mac', sub: '', url: '' }) });
  used.run('delete SY.pv;sySave()'); used.run('load();syInit(FRESH)');
  assert.strictEqual(used.SY.pristine, false);
});

test('Mac neuf utilisé avant le jumelage : ses exemples s\'effacent, sa vraie tâche est gardée', () => {
  const phone = upgradedPhone();
  tick(); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  tick(); mac.edit(S => { S.tasks.push({ id: 'tmac1', client: null, title: 'Tâche ajoutée sur le Mac', block: '', done: false }) });
  assert.strictEqual(mac.SY.pristine, false);
  tick(); sync(phone, mac); tick(); sync(phone, mac);
  assert.deepStrictEqual(titles(mac), titles(phone));
  assert.strictEqual(mac.S.tasks.length, 7, '6 tâches de l\'iPhone + 1 du Mac, sans les exemples du Mac');
  assert(titles(mac).includes('Tâche ajoutée sur le Mac'));
  assert.strictEqual(mac.S.clients.length, 6, 'pas de clients en double');
  assert.deepStrictEqual(ids(mac, 'clients'), ids(phone, 'clients'));
  assert.deepStrictEqual(ids(mac, 'ideas'), ids(phone, 'ideas'));
});

test('deux appareils neufs : un seul jeu d\'exemples', () => {
  const A = makeDevice('a', { devId: 'AAAAAA01' }).boot(), B = makeDevice('b', { devId: 'BBBBBB01' }).boot();
  tick(); sync(A, B); tick(); sync(A, B);
  assert.deepStrictEqual(ids(A, 'clients'), ids(B, 'clients'));
  assert.strictEqual(A.S.clients.length, 6);
  assert.deepStrictEqual(ids(A, 'tasks'), ids(B, 'tasks'));
});

function pairedPair() {
  const phone = upgradedPhone();
  tick(); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  tick(); sync(phone, mac);
  tick(); return { phone, mac };
}

test('modifications en parallèle sur des éléments différents : tout est gardé', () => {
  const { phone, mac } = pairedPair();
  const t0 = phone.S.tasks[1].id, t1 = phone.S.tasks[2].id, idea = phone.S.ideas[0].id;
  phone.edit(S => { S.tasks.find(t => t.id === t0).title = 'Titre iPhone' });
  tick(); mac.edit(S => { S.tasks.find(t => t.id === t1).done = !S.tasks.find(t => t.id === t1).done });
  tick(); mac.edit(S => { S.ideas = S.ideas.filter(i => i.id !== idea) });
  tick(); phone.edit(S => { S.ideas.unshift({ id: 'iphone-new', kind: 'note', title: 'Idée iPhone', sub: '', url: '' }) });
  tick(); sync(phone, mac);
  for (const d of [phone, mac]) {
    assert.strictEqual(d.S.tasks.find(t => t.id === t0).title, 'Titre iPhone', d.name);
    assert(!d.S.ideas.some(i => i.id === idea), d.name + ' : idée supprimée');
    assert.strictEqual(d.S.ideas[0].id, 'iphone-new', d.name + ' : nouvelle idée en tête');
  }
  assert.strictEqual(phone.S.tasks.find(t => t.id === t1).done, mac.S.tasks.find(t => t.id === t1).done);
  assert.deepStrictEqual(ids(phone, 'ideas'), ids(mac, 'ideas'));
  assert.deepStrictEqual(ids(phone, 'tasks'), ids(mac, 'tasks'));
});

test('même élément modifié des deux côtés : la modification la plus récente gagne', () => {
  const { phone, mac } = pairedPair();
  const id = phone.S.tasks[0].id;
  mac.edit(S => { S.tasks[0].title = 'Mac (ancien)' });
  tick(); phone.edit(S => { S.tasks[0].title = 'iPhone (récent)' });
  tick(); sync(mac, phone);
  assert.strictEqual(mac.S.tasks.find(t => t.id === id).title, 'iPhone (récent)');
  assert.strictEqual(phone.S.tasks.find(t => t.id === id).title, 'iPhone (récent)');
});

test('cocher une case sur le Mac + renommer le client sur l\'iPhone : les deux sont gardés', () => {
  const { phone, mac } = pairedPair();
  const id = mac.S.clients[1].id;
  mac.edit(S => { S.clients[1].checks[0][1] = true });
  tick(); phone.edit(S => { S.clients[1].name = 'Halima Beauty Dakar' });
  tick(); sync(mac, phone);
  for (const d of [phone, mac]) { const c = d.S.clients.find(x => x.id === id); assert.strictEqual(c.name, 'Halima Beauty Dakar', d.name); assert.strictEqual(c.checks[0][1], true, d.name) }
});

test('suppression contre modification : la plus récente gagne', () => {
  let { phone, mac } = pairedPair();
  let id = phone.S.books[0].id;
  phone.edit(S => { S.books = S.books.filter(x => x.id !== id) });
  tick(); mac.edit(S => { S.books.find(x => x.id === id).page = 150 });
  tick(); sync(phone, mac);
  assert(phone.S.books.some(x => x.id === id), 'modifié après la suppression : le livre revient');
  assert.strictEqual(phone.S.books.find(x => x.id === id).page, 150);
  ({ phone, mac } = pairedPair());
  id = phone.S.books[1].id;
  mac.edit(S => { S.books.find(x => x.id === id).page = 99 });
  tick(); phone.edit(S => { S.books = S.books.filter(x => x.id !== id) });
  tick(); sync(phone, mac);
  assert(!mac.S.books.some(x => x.id === id), 'supprimé après la modification : supprimé partout');
  assert(!phone.S.books.some(x => x.id === id));
});

test('ajouts en parallèle : les deux appareils finissent avec la même liste, dans le même ordre', () => {
  const { phone, mac } = pairedPair();
  phone.edit(S => { S.tasks.push({ id: 'p-add', title: 'Ajout iPhone', client: null, block: '', done: false }) });
  tick(); mac.edit(S => { S.tasks.push({ id: 'm-add', title: 'Ajout Mac', client: null, block: '', done: false }) });
  tick(); mac.edit(S => { S.clients.push({ id: 'm-cli', name: 'Nouveau client', kind: '', color: '#fff', priority: false, tag: '', rules: [], checks: [] }) });
  tick(); phone.edit(S => { S.clients.unshift(S.clients.pop()) });   // réordonne sur l'iPhone
  tick(); sync(phone, mac); tick(); sync(phone, mac);
  assert.deepStrictEqual(ids(phone, 'tasks'), ids(mac, 'tasks'));
  assert.deepStrictEqual(ids(phone, 'clients'), ids(mac, 'clients'));
  assert(ids(mac, 'tasks').includes('p-add') && ids(mac, 'tasks').includes('m-add'));
  assert.strictEqual(phone.S.clients.length, 7);
  // stabilité : une synchro de plus ne change plus rien
  tick(); const [r1, r2] = sync(phone, mac);
  assert.strictEqual(r1.changed, false); assert.strictEqual(r2.changed, false); assert.strictEqual(r2.ahead, false);
});

test('minutes de focus et de lecture : additionnées entre appareils, jamais écrasées', () => {
  const { phone, mac } = pairedPair();
  phone.run("addStat('f',30);addStat('s',1);save()");
  tick(); mac.run("addStat('f',25);addStat('s',1);addStat('r',10);save()");
  tick(); sync(phone, mac);
  for (const d of [phone, mac]) {
    assert.strictEqual(d.S.focus.todayMin, 55, d.name);
    assert.strictEqual(d.S.focus.sessions, 2, d.name);
    assert.strictEqual(d.S.reading.todayMin, 10, d.name);
  }
  tick(); phone.run("addStat('f',5);save()"); tick(); sync(mac, phone);
  assert.strictEqual(mac.S.focus.todayMin, 60);
  tick(); sync(mac, phone);
  assert.strictEqual(phone.S.focus.todayMin, 60);
});

test('synchro répétée sans changement : rien ne bouge (pas de ping-pong)', () => {
  const { phone, mac } = pairedPair();
  tick(); sync(phone, mac);
  const before = JSON.stringify([phone.S, mac.S]);
  tick(); const [r1, r2] = sync(phone, mac);
  assert.strictEqual(JSON.stringify([phone.S, mac.S]), before);
  assert(!r1.changed && !r2.changed && !r2.ahead);
});

test('les « tombes » de plus de 120 jours sont oubliées', () => {
  const { phone, mac } = pairedPair();
  const id = phone.S.concepts[0].id;
  phone.edit(S => { S.concepts = [] });
  tick(); sync(phone, mac);
  assert.strictEqual(mac.S.concepts.length, 0);
  assert('n.' + id in phone.SY.tomb);
  tick(121 * 864e5); sync(phone, mac);
  assert(!('n.' + id in phone.SY.tomb), 'tombe expirée');
  assert(!('n.' + id in mac.SY.tomb));
});

test('même date, contenus différents : les deux appareils choisissent la même version', () => {
  const { phone, mac } = pairedPair();
  phone.edit(S => { S.profile.city = 'Dakar (iPhone)' });
  mac.edit(S => { S.profile.city = 'Dakar (Mac)' });   // même horloge : même date
  sync(phone, mac); sync(phone, mac);
  assert.strictEqual(phone.S.profile.city, mac.S.profile.city);
});

test('chiffrement : aller-retour, compression, mauvaise clé refusée', async () => {
  const A = makeDevice('a').boot(), B = makeDevice('b').boot();
  A.run("SY.key=b64u(rndBytes(32))"); B.run('SY.key=' + JSON.stringify(A.SY.key));
  const big = { doc: A.doc(), pad: 'x'.repeat(5000) };
  const box = await A.run('syBox')(big);
  assert(/^m1\.[A-Za-z0-9_-]+$/.test(box));
  assert(box.length < 4000, 'compressé avant chiffrement (' + box.length + ')');
  const back = await B.run('syUnbox')(box);
  assert.strictEqual(JSON.stringify(back), JSON.stringify(big));
  const small = await A.run('syBox')({ hi: 1 });
  assert.deepStrictEqual(J(await B.run('syUnbox')(small)), { hi: 1 });
  B.run("SY.key=b64u(rndBytes(32));_syCKraw=''");
  await assert.rejects(() => B.run('syUnbox')(box));
  const s1 = await A.run('sySpace')();
  assert(/^[0-9a-f]{64}$/.test(s1));
});

test('jumelage par lien (QR) puis synchro Wi-Fi local iPhone → Mac, chiffrée de bout en bout', async () => {
  const phone = upgradedPhone();
  tick(); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  mac.run("MACINFO={name:'MacBook de Théo',host:'macbook.local',ips:['192.168.1.20'],port:47470}");
  const link = await mac.run('syPairLink')();
  assert(/^meapp:\/\/pair\?d=[A-Za-z0-9_-]+$/.test(link));
  assert.strictEqual(phone.run('syAcceptLink')(link), true);
  assert.strictEqual(phone.SY.key, mac.SY.key);
  assert.strictEqual(phone.SY.mac.host, 'macbook.local');
  // le réseau : l'iPhone parle directement au serveur du Mac
  const calls = [];
  phone.ctx.netReq = async o => {
    calls.push(o.url);
    if (!o.url.startsWith('http://192.168.1.20:47470/')) throw new Error('injoignable');
    const out = await mac.ctx.meLanHandle(JSON.stringify(o.json));
    return { status: 200, data: out };
  };
  phone.run('MAC=false');
  tick(); const ok = await phone.run('syLan')();
  assert.strictEqual(ok, true, 'synchro réussie');
  assert.deepStrictEqual(calls, ['http://macbook.local:47470/me/sync', 'http://192.168.1.20:47470/me/sync'], 'essaie le nom puis l\'adresse IP');
  assert.strictEqual(phone.SY.mac.addr, '192.168.1.20', 'retient l\'adresse qui marche');
  assert.deepStrictEqual(ids(mac, 'tasks'), ids(phone, 'tasks'));
  assert.strictEqual(mac.S.theme, 'encre', 'thème propre à chaque appareil');
  assert(Object.keys(mac.SY.peers).length === 1);
  // une modif sur le Mac revient à l'iPhone à la synchro suivante
  tick(); mac.edit(S => { S.tasks[0].title = 'Modifié sur le Mac' });
  tick(); calls.length = 0; await phone.run('syLan')();
  assert.deepStrictEqual(calls, ['http://192.168.1.20:47470/me/sync']);
  assert.strictEqual(phone.S.tasks[0].title, 'Modifié sur le Mac');
  // un appareil avec une autre clé est refusé
  const intrus = makeDevice('intrus').boot();
  intrus.run("SY.key=b64u(rndBytes(32))");
  const box = await intrus.run('syBox')({ doc: intrus.doc() });
  const res = JSON.parse(await mac.ctx.meLanHandle(JSON.stringify({ v: 1, dev: 'X', box })));
  assert.strictEqual(res.error, 'key');
});

// faux Supabase : mêmes règles que supabase/me_sync.sql (version, écriture « si personne n'a écrit entre-temps »)
function fakeSupabase() {
  const rows = {};
  const api = {
    rows, calls: 0,
    async handle(o) {
      api.calls++;
      const fn = o.url.split('/rpc/')[1], a = o.json;
      if (!/^[0-9a-f]{64}$/.test(a.space)) return { status: 400, data: '{"message":"identifiant invalide"}' };
      if (fn === 'me_rev') return { status: 200, data: String(rows[a.space] ? rows[a.space].rev : 0) };
      if (fn === 'me_pull') return { status: 200, data: JSON.stringify(rows[a.space] ? [rows[a.space]] : []) };
      if (fn === 'me_push') {
        const r = rows[a.space];
        if (a.base_rev === 0) { if (r) return { status: 200, data: '-1' }; rows[a.space] = { rev: 1, data: a.payload }; return { status: 200, data: '1' } }
        if (!r || r.rev !== a.base_rev) return { status: 200, data: '-1' };
        r.rev++; r.data = a.payload; return { status: 200, data: String(r.rev) };
      }
      return { status: 404, data: '{"code":"PGRST202"}' };
    },
  };
  return api;
}

test('cloud : synchro par Supabase (4G), conflits d\'écriture rattrapés, rien de lisible côté serveur', async () => {
  const { phone, mac } = pairedPair();
  const key = 'k'.repeat(43);
  for (const d of [phone, mac]) { d.run('SY.key=' + JSON.stringify(key) + ";_syCKraw='';SY.cloud={url:'https://demo.supabase.co',anon:'sb_publishable_demo_demo_demo'}") }
  const sb = fakeSupabase();
  for (const d of [phone, mac]) d.ctx.netReq = o => sb.handle(o);
  tick(); mac.edit(S => { S.tasks[0].title = 'Depuis le Mac' });
  assert.strictEqual(await mac.run('syCloud')(), true);
  const row = Object.values(sb.rows)[0];
  assert(row && row.rev === 1);
  assert(!row.data.includes('Depuis le Mac') && row.data.startsWith('m1.'), 'données chiffrées');
  tick(); phone.edit(S => { S.ideas.unshift({ id: 'cloud-idea', kind: 'note', title: 'Idée en 4G', sub: '', url: '' }) });
  assert.strictEqual(await phone.run('syCloud')(), true);
  assert.strictEqual(phone.S.tasks[0].title, 'Depuis le Mac');
  assert.strictEqual(row.rev, 2);
  // pas de changement : pas d'écriture inutile
  const n = sb.calls; await phone.run('syCloud')();
  assert.strictEqual(row.rev, 2); assert.strictEqual(sb.calls - n, 1, 'une seule lecture de version');
  // le Mac écrit pendant que l'iPhone lit : conflit, relecture, fusion, nouvel envoi
  tick(); mac.edit(S => { S.tasks[1].title = 'Mac pendant' });
  tick(); phone.edit(S => { S.tasks[2].title = 'iPhone pendant' });
  let raced = false; const orig = sb.handle;
  phone.ctx.netReq = async o => {
    if (!raced && o.url.endsWith('/me_push')) { raced = true; await mac.run('syCloud')() }   // le Mac passe juste avant
    return orig(o);
  };
  assert.strictEqual(await phone.run('syCloud')(), true);
  await mac.run('syCloud')();
  for (const d of [phone, mac]) {
    assert.strictEqual(d.S.tasks[1].title, 'Mac pendant', d.name);
    assert.strictEqual(d.S.tasks[2].title, 'iPhone pendant', d.name);
    assert.strictEqual(d.S.ideas[0].id, 'cloud-idea', d.name);
  }
});

test('le lien de jumelage transmet le réglage cloud, et le Mac le propage au Wi-Fi', async () => {
  const phone = upgradedPhone();
  tick(); const mac = makeDevice('mac', { devId: 'MACMAC01' }).boot();
  mac.run("MACINFO={name:'Mac',host:'m.local',ips:[],port:47470};SY.cloud={url:'https://x.supabase.co',anon:'sb_publishable_123456789012345'}");
  const link = await mac.run('syPairLink')();
  phone.run('syAcceptLink')(link);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(phone.SY.cloud)), { url: 'https://x.supabase.co', anon: 'sb_publishable_123456789012345', peer: 1 });
  // le Mac coupe le cloud : l'iPhone suit à la synchro Wi-Fi suivante
  mac.run('SY.cloud=null');
  phone.ctx.netReq = async o => ({ status: 200, data: await mac.ctx.meLanHandle(JSON.stringify(o.json)) });
  await phone.run('syLan')();
  assert.strictEqual(phone.SY.cloud, null);
});

test('l\'ordre des listes fusionne sans mélanger : ajout en tête des idées des deux côtés', () => {
  const { phone, mac } = pairedPair();
  phone.edit(S => { S.ideas.unshift({ id: 'ip1', kind: 'note', title: 'iPhone 1', sub: '', url: '' }) });
  tick(); mac.edit(S => { S.ideas.unshift({ id: 'mc1', kind: 'note', title: 'Mac 1', sub: '', url: '' }) });
  tick(); sync(phone, mac);
  const order = ids(phone, 'ideas');
  assert.deepStrictEqual(order, ids(mac, 'ideas'));
  assert.deepStrictEqual(order.slice(0, 2).sort(), ['ip1', 'mc1']);
});

test('échange croisé (chacun reçoit l\'ancien état de l\'autre) : même résultat des deux côtés', () => {
  const { phone, mac } = pairedPair();
  phone.edit(S => { S.profile.city = 'Dakar (iPhone)'; S.tasks[0].title = 'T iPhone' });
  mac.edit(S => { S.profile.city = 'Dakar (Mac)'; S.tasks[0].title = 'T Mac' });   // même horloge : même date
  const dp = phone.doc(), dm = mac.doc();
  phone.merge(dm); mac.merge(dp);
  assert.strictEqual(phone.S.profile.city, mac.S.profile.city);
  assert.strictEqual(phone.S.tasks[0].title, mac.S.tasks[0].title);
});

test('appareil restauré depuis une vieille sauvegarde : ses minutes de focus ne reculent pas', () => {
  const { phone, mac } = pairedPair();
  const old = phone.store['me-state'];
  phone.run("addStat('f',30);save()");
  tick(); sync(phone, mac);
  assert.strictEqual(mac.S.focus.todayMin, 30);
  // l'iPhone revient à l'état d'avant (sauvegarde), puis ajoute 5 min
  tick(); phone.store['me-state'] = old; phone.run("load();addStat('f',5);save()");
  assert.strictEqual(phone.S.focus.todayMin, 5);
  tick(); sync(phone, mac);
  assert.strictEqual(mac.S.focus.todayMin, 30, 'on garde le plus grand compteur connu du jour');
  assert.strictEqual(phone.S.focus.todayMin, 30);
});

test('une tâche insérée au milieu sur le Mac garde sa place malgré un réordonnancement sur l\'iPhone', () => {
  const { phone, mac } = pairedPair();
  const after = mac.S.tasks[2].id;
  mac.edit(S => { S.tasks.splice(3, 0, { id: 'mid', client: null, title: 'Insérée', block: '', done: false }) });
  tick(); phone.edit(S => { S.tasks.unshift(S.tasks.pop()) });   // plus récent : l'ordre de l'iPhone gagne
  tick(); sync(phone, mac);
  for (const d of [phone, mac]) { const o = ids(d, 'tasks'); assert.strictEqual(o[o.indexOf(after) + 1], 'mid', d.name + ' : ' + o.join(',')) }
  assert.deepStrictEqual(ids(phone, 'tasks'), ids(mac, 'tasks'));
});

(async () => {
  let fail = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('  ✓ ' + name) }
    catch (e) { fail++; console.log('  ✗ ' + name + '\n    ' + (e && e.stack || e).split('\n').slice(0, 4).join('\n    ')) }
  }
  console.log(fail ? `\n${fail} test(s) en échec sur ${tests.length}` : `\n${tests.length} tests OK`);
  process.exit(fail ? 1 : 0);
})();
