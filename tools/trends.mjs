// « Top 5 viral du jour » — tourne dans GitHub Actions, 1×/jour.
// Appelle l'API Claude avec l'outil de recherche web : 5 sujets vérifiés (24 h),
// ordre imposé 1 Gabon · 1 Sénégal · 3 mondiaux, résumés français < 25 mots, rien d'inventé.
// Écrit trends.json. La clé reste côté serveur (secret GitHub), jamais dans l'app.
const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5-5';
if (!API_KEY) { console.error('ANTHROPIC_API_KEY manquante'); process.exit(1); }

const today = new Date().toISOString().slice(0, 10);

const SYSTEM = `Tu es l'éditeur du fil "Top 5 viral du jour" d'une app perso. Tu réponds en français, uniquement avec des faits vérifiés.`;

const PROMPT = `Nous sommes le ${today}. Avec l'outil de recherche web, trouve les sujets qui font LE PLUS parler sur les réseaux sociaux (TikTok, X, Instagram, YouTube, Facebook) ces dernières 24 heures.

Donne EXACTEMENT 5 sujets, dans CET ordre précis :
1. un sujet qui buzze au GABON,
2. un sujet qui buzze au SÉNÉGAL,
3, 4, 5. trois sujets qui buzzent dans le MONDE.

Règles strictes :
- Chaque sujet doit être VÉRIFIÉ par au moins une source d'actualité fiable, avec un vrai lien d'article récent. N'invente RIEN. Si une info n'est pas vérifiable, ne la mets pas.
- Si aucun sujet viral n'est vérifiable pour le Gabon (ou le Sénégal) aujourd'hui, prends le sujet le plus discuté de ce pays dans l'actualité récente.
- Tout en français.
- Pour chaque sujet : un titre court (max 7 mots), un résumé d'UNE phrase de MOINS DE 25 mots qui dit ce qui se passe ET pourquoi ça buzze, le nom de la source, l'URL exacte de l'article, et la date (AAAA-MM-JJ).

Réponds UNIQUEMENT avec un tableau JSON valide, sans texte autour, sans balises de code, de cette forme exacte :
[{"rank":1,"pays":"Gabon","titre":"...","resume":"...","source":"...","url":"https://...","date":"${today}"}, ... 5 objets ...]`;

async function callClaude() {
  const body = {
    model: MODEL,
    max_tokens: 4000,
    system: SYSTEM,
    tools: [{ type: 'web_search_20260318', name: 'web_search', max_uses: 10 }],
    messages: [{ role: 'user', content: PROMPT }],
  };
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    // repli : si l'outil daté n'est pas supporté par le compte, on retente avec la variante de base
    const txt = await r.text();
    if (r.status === 400 && /web_search_20260318/.test(txt)) {
      body.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: 10 }];
      const r2 = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify(body) });
      if (!r2.ok) throw new Error('API ' + r2.status + ' ' + (await r2.text()).slice(0, 300));
      return r2.json();
    }
    throw new Error('API ' + r.status + ' ' + txt.slice(0, 300));
  }
  return r.json();
}

function extractJSON(resp) {
  const text = (resp.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
  const a = text.indexOf('['), b = text.lastIndexOf(']');
  if (a < 0 || b < 0) throw new Error('pas de JSON dans la réponse : ' + text.slice(0, 200));
  return JSON.parse(text.slice(a, b + 1));
}

function validate(items) {
  if (!Array.isArray(items) || items.length < 5) throw new Error('moins de 5 sujets');
  const clean = items.slice(0, 5).map((x, i) => {
    const resume = String(x.resume || '').trim();
    const words = resume.split(/\s+/).filter(Boolean);
    return {
      rank: i + 1,
      pays: String(x.pays || '').trim(),
      titre: String(x.titre || '').trim().slice(0, 90),
      resume: words.length > 25 ? words.slice(0, 25).join(' ') + '…' : resume,
      source: String(x.source || '').trim().slice(0, 60),
      url: String(x.url || '').trim(),
      date: String(x.date || today).slice(0, 10),
    };
  });
  for (const c of clean) if (!c.titre || !/^https?:\/\//.test(c.url)) throw new Error('sujet incomplet : ' + JSON.stringify(c));
  return clean;
}

(async () => {
  const resp = await callClaude();
  const items = validate(extractJSON(resp));
  const doc = { at: new Date().toISOString(), day: today, items, generatedBy: 'claude+web' };
  const fs = await import('fs');
  fs.writeFileSync('trends.json', JSON.stringify(doc, null, 1));
  console.error('écrit trends.json :', items.map(i => '[' + i.pays + '] ' + i.titre).join(' | '));
})().catch(e => { console.error('échec', e.message); process.exit(1); });
