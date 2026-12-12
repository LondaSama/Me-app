// Agrégateur « Top 5 viral du jour » — tourne dans GitHub Actions (Node 20), toutes les 12 h.
// Sources accessibles sans API payante : Google Trends (FR), X via trends24, YouTube (clé optionnelle), Reddit (best-effort).
// Écrit trends.json. Chaque source est défensive : si une tombe, les autres suffisent.
const GEO = 'FR';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121 Safari/537.36';

async function get(url, headers = {}, timeout = 20000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeout);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.7', ...headers }, signal: ctl.signal, redirect: 'follow' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.text();
  } finally { clearTimeout(t); }
}

const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[#@'’""«».!?,:;()\[\]-]/g, ' ').replace(/\s+/g, ' ').trim();
const decodeEnt = s => (s || '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

// ---------- Google Trends (recherches qui explosent, avec actu liée) ----------
async function googleTrends() {
  const xml = await get('https://trends.google.com/trending/rss?geo=' + GEO);
  const out = [];
  const items = xml.split(/<item>/).slice(1);
  for (const it of items) {
    const g = (tag) => { const m = new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>').exec(it); return m ? decodeEnt(m[1]).trim() : ''; };
    const topic = g('title');
    if (!topic) continue;
    const trafficRaw = g('ht:approx_traffic');
    const traffic = parseInt((trafficRaw || '0').replace(/[^\d]/g, '')) || 0;
    // première actu liée (titre, lien, image, source)
    const nTitle = g('ht:news_item_title'), nUrl = g('ht:news_item_url'), nImg = g('ht:news_item_picture'), nSrc = g('ht:news_item_source');
    out.push({ topic, title: nTitle || topic, url: nUrl || ('https://www.google.com/search?q=' + encodeURIComponent(topic)), img: nImg || '', src: nSrc || '', traffic });
  }
  return out;
}

// ---------- X (Twitter) via trends24 : dernières tendances France ----------
async function xTrends() {
  const html = await get('https://trends24.in/' + (GEO === 'FR' ? 'france' : GEO.toLowerCase()) + '/');
  // le bloc le plus récent est en tête de page : on prend les premiers liens de tendance, sans doublon
  const seen = new Set(), names = [];
  for (const m of html.matchAll(/trend-link[^>]*>([^<]+)<\/a>/g)) {
    const n = decodeEnt(m[1]).trim();
    if (!n || seen.has(n.toLowerCase())) continue;
    seen.add(n.toLowerCase()); names.push(n);
    if (names.length >= 30) break;
  }
  return names;
}

// ---------- Reddit (best-effort : souvent 403 depuis un serveur) ----------
async function redditTop() {
  try {
    const j = JSON.parse(await get('https://www.reddit.com/r/popular/top.json?limit=15&t=day', { 'User-Agent': 'me-app-trends/1.0 (by /u/me-app)' }));
    return (j.data?.children || []).map(c => ({ title: decodeEnt(c.data.title), url: 'https://www.reddit.com' + c.data.permalink, score: c.data.score || 0 })).filter(x => x.title);
  } catch (e) { return []; }
}

// ---------- YouTube (optionnel, clé gratuite dans les secrets) ----------
async function youtubePopular() {
  const key = process.env.YT_API_KEY;
  if (!key) return [];
  try {
    const j = JSON.parse(await get('https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=' + GEO + '&maxResults=15&key=' + key));
    return (j.items || []).map(v => ({ title: v.snippet?.title || '', channel: v.snippet?.channelTitle || '', url: 'https://www.youtube.com/watch?v=' + v.id, img: v.snippet?.thumbnails?.medium?.url || '' })).filter(x => x.title);
  } catch (e) { return []; }
}

const containsAny = (hay, needleTokens) => { const h = ' ' + norm(hay) + ' '; return needleTokens.some(t => t.length >= 4 && h.includes(' ' + t + ' ')); };

async function main() {
  const [gt, xt, rd, yt] = await Promise.all([
    googleTrends().catch(e => (console.error('google', e.message), [])),
    xTrends().catch(e => (console.error('x', e.message), [])),
    redditTop().catch(() => []),
    youtubePopular().catch(() => []),
  ]);
  console.error(`sources: google=${gt.length} x=${xt.length} reddit=${rd.length} youtube=${yt.length}`);

  const xNorm = xt.map(norm).filter(Boolean);
  const maxTraffic = Math.max(1, ...gt.map(g => g.traffic));

  // on part de Google Trends (volume réel) et on crédite les sujets confirmés ailleurs
  const scored = gt.map(g => {
    const topTokens = norm(g.topic).split(' ').filter(w => w.length >= 4);
    const onX = xNorm.some(x => topTokens.some(tk => x.includes(tk)) || norm(g.topic).includes(x));
    const onReddit = rd.some(r => containsAny(r.title, topTokens));
    const onYt = yt.some(v => containsAny(v.title, topTokens));
    const sources = ['Google Trends'];
    if (onX) sources.push('X');
    if (onReddit) sources.push('Reddit');
    if (onYt) sources.push('YouTube');
    // score : volume de recherche normalisé + fort bonus par plateforme additionnelle (= viralité multi-canal)
    const score = g.traffic / maxTraffic + (onX ? 0.8 : 0) + (onReddit ? 0.4 : 0) + (onYt ? 0.4 : 0);
    return { topic: cap(g.topic), title: g.title, url: g.url, img: g.img, origin: g.src, sources, traffic: g.traffic, score };
  });

  // tendances X fortes absentes de Google Trends (ex. hashtags d'un événement live) : on en garde 1-2
  const gtNorm = gt.map(g => norm(g.topic));
  let xRank = 0;
  for (const x of xt) {
    xRank++;
    const nx = norm(x);
    if (!nx || nx.length < 3) continue;
    if (gtNorm.some(g => g.includes(nx) || nx.split(' ').some(tk => tk.length >= 4 && g.includes(tk)))) continue;
    scored.push({ topic: x.replace(/^#/, ''), title: x, url: 'https://twitter.com/search?q=' + encodeURIComponent(x), img: '', origin: 'X', sources: ['X'], traffic: 0, score: 0.5 - xRank * 0.01 });
  }

  scored.sort((a, b) => b.score - a.score);
  // dédoublonnage par mots
  const used = new Set(), items = [];
  for (const s of scored) {
    const toks = norm(s.topic).split(' ').filter(w => w.length >= 4);
    if (toks.length && toks.every(t => used.has(t))) continue;
    toks.forEach(t => used.add(t));
    items.push({
      rank: items.length + 1,
      topic: s.topic,
      title: s.title,
      url: s.url,
      img: s.img || '',
      sources: s.sources,
      approx: s.traffic ? approxFmt(s.traffic) : '',
    });
    if (items.length === 5) break;
  }

  const doc = { at: new Date().toISOString(), geo: GEO, items, from: { google: gt.length, x: xt.length, reddit: rd.length, youtube: yt.length } };
  const fs = await import('fs');
  fs.writeFileSync('trends.json', JSON.stringify(doc, null, 1));
  console.error('écrit trends.json :', items.map(i => i.topic + ' [' + i.sources.join('+') + ']').join(' | '));
}

function cap(s) { s = (s || '').trim(); return s.charAt(0).toUpperCase() + s.slice(1); }
function approxFmt(n) { return n >= 1000 ? Math.round(n / 1000) + 'k+ recherches' : n + '+ recherches'; }

main().catch(e => { console.error('échec', e); process.exit(1); });
