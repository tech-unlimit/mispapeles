// Collects immigration news for MisPapeles and writes ../news.json.
//   node news/fetch-news.mjs            -> fetch + merge + write
// Optional env:
//   ANTHROPIC_API_KEY    -> translate new headlines (es <-> ar) with Claude
//   FCM_SERVICE_ACCOUNT  -> Firebase service-account JSON; sends push for new items
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { translateTitles } from './translate.mjs';
import { sendPushes } from './push.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '..');
const OUT = path.join(ROOT, 'news.json');
const SEEN = path.join(here, 'seen.json');
const MAX_ITEMS = 80;
const SEEN_MAX = 1500;
const MAX_AGE_DAYS = 30;
const PRESS_MAX_AGE_DAYS = 10;
const UA = 'Mozilla/5.0 (compatible; MisPapelesNewsBot/1.0)';

// ---- sources ----
const BOE_INCLUDE = /extranjer|inmigra|arraigo|regularizaci[oó]n extraordinaria|protecci[oó]n internacional|reagrupaci[oó]n familiar|Ley Org[aá]nica 4\/2000|Real Decreto 1155\/2024|apatridia/i;
const BOE_EXCLUDE = /carta de naturaleza|(proceso|procedimiento) selectivo|oposici[oó]n|se nombra|nombramiento|\bcese\b|convocatoria de (plazas|ayudas)|subvenci|lenguas extranjeras|t[ií]tulos? (universitarios? )?extranjeros?|homologaci/i;

const GN_QUERIES = [
  { q: 'extranjería', hl: 'es', gl: 'ES', ceid: 'ES:es' },
  { q: 'regularización inmigrantes', hl: 'es', gl: 'ES', ceid: 'ES:es' },
  { q: 'arraigo extranjería', hl: 'es', gl: 'ES', ceid: 'ES:es' },
  { q: '"cita previa" extranjería', hl: 'es', gl: 'ES', ceid: 'ES:es' },
  { q: 'TIE extranjeros policía', hl: 'es', gl: 'ES', ceid: 'ES:es' },
  { q: 'إسبانيا المهاجرين المغاربة', hl: 'ar', gl: 'MA', ceid: 'MA:ar' },
  { q: 'إسبانيا تسوية أوضاع المهاجرين', hl: 'ar', gl: 'MA', ceid: 'MA:ar' },
];
// Spanish-language results often come from Latin America; keep only media from Spain.
const SPAIN_MEDIA = /(\.es$)|(^|\.)(elpais\.com|lavanguardia\.com|elconfidencial\.com|elperiodico\.com|cadenaser\.com|antena3\.com|lasexta\.com|efe\.com|elespanol\.com|elindependiente\.com|eldiario\.es|niusdiario\.es|huffingtonpost\.es|okdiario\.com|vozpopuli\.com|libertaddigital\.com|telemadrid\.es|eitb\.eus|naiz\.eus|ara\.cat|elnacional\.cat|vilaweb\.cat|ccma\.cat|lavozdegalicia\.es|diariodesevilla\.es|europapress\.es)$/i;
// Press items must still mention Spain/immigration, to drop noise.
const PRESS_KEEP = /extranjer|inmigra|migra|arraigo|regulariz|TIE\b|NIE\b|asilo|nacionalidad|cita previa|إسبانيا|اسبانيا|المهاجر|الهجرة|الإقامة|تسوية/i;

// ---- helpers ----
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const normTitle = (s) => stripAccents(String(s).toLowerCase()).replace(/[^a-z0-9؀-ۿ]+/g, ' ').trim();
const ymd = (d) => d.toISOString().slice(0, 10).replace(/-/g, '');
const decode = (s) => String(s)
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, '&').trim();

async function get(url, accept) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, ...(accept ? { Accept: accept } : {}) }, signal: AbortSignal.timeout(20000) });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (attempt === 2) { console.warn(`! ${url}: ${e.message}`); return null; }
      await sleep(1500 * (attempt + 1));
    }
  }
  return null;
}

function loadProvinces() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data-extra.js'), 'utf8'), ctx);
  return ctx.window.MP_EXTRA.PROVINCES;
}
const provSlug = (p) => stripAccents(p).toLowerCase().replace(/[^a-z0-9]+/g, '_');
function tagProvinces(title, provinces) {
  const t = stripAccents(title).toLowerCase();
  return provinces.filter((p) => new RegExp(`(^|[^a-z])${stripAccents(p).toLowerCase()}([^a-z]|$)`).test(t)).map(provSlug);
}

// ---- BOE ----
async function fetchBoe(days = 3) {
  const out = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() - i * 86400000);
    const body = await get(`https://www.boe.es/datosabiertos/api/boe/sumario/${ymd(d)}`, 'application/json');
    if (!body) continue;
    let json; try { json = JSON.parse(body); } catch { continue; }
    const found = [];
    const walk = (o) => {
      if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === 'object') {
        if (typeof o.titulo === 'string' && typeof o.identificador === 'string') found.push(o);
        Object.values(o).forEach(walk);
      }
    };
    walk(json);
    for (const it of found) {
      if (!BOE_INCLUDE.test(it.titulo) || BOE_EXCLUDE.test(it.titulo)) continue;
      const html = typeof it.url_html === 'string' ? it.url_html : it.url_html?.texto;
      out.push({
        id: `boe:${it.identificador}`, kind: 'boe', lang: 'es', source: 'BOE',
        title: it.titulo.replace(/\s+/g, ' ').trim(),
        url: html || `https://www.boe.es/diario_boe/txt.php?id=${it.identificador}`,
        date: `${d.toISOString().slice(0, 10)}T08:00:00Z`,
      });
    }
  }
  return out;
}

// ---- Google News RSS ----
async function fetchGoogleNews() {
  const out = [];
  for (const g of GN_QUERIES) {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(`${g.q} when:7d`)}&hl=${g.hl}&gl=${g.gl}&ceid=${g.ceid}`;
    const xml = await get(url);
    if (!xml) continue;
    for (const block of xml.split('<item>').slice(1)) {
      const pick = (tag) => { const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)); return m ? decode(m[1]) : ''; };
      let title = pick('title'); const link = pick('link'); const pub = pick('pubDate'); const source = pick('source');
      if (!title || !link) continue;
      if (g.hl === 'es') {
        const srcUrl = (block.match(/<source[^>]*url="([^"]+)"/) || [])[1] || '';
        let host = ''; try { host = new URL(srcUrl).hostname.replace(/^www\./, ''); } catch { /* no source url */ }
        if (!SPAIN_MEDIA.test(host)) continue;
      }
      if (source && title.endsWith(` - ${source}`)) title = title.slice(0, -(source.length + 3));
      const date = new Date(pub);
      if (Number.isNaN(date.getTime()) || Date.now() - date > PRESS_MAX_AGE_DAYS * 86400000) continue;
      if (!PRESS_KEEP.test(title)) continue;
      out.push({ id: `gn:${normTitle(title).slice(0, 120)}`, kind: 'press', lang: g.hl, source: source || 'Google News', title, url: link, date: date.toISOString() });
    }
    await sleep(800);
  }
  return out;
}

// ---- main ----
async function main() {
  const provinces = loadProvinces();
  const prevFile = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : null;
  const prev = prevFile?.items || [];
  // `seen` remembers more ids than we show, so items cut by MAX_ITEMS never come back as "new".
  const seen = new Set([...(fs.existsSync(SEEN) ? JSON.parse(fs.readFileSync(SEEN, 'utf8')) : []), ...prev.map((i) => i.id)]);
  const seenTitles = new Set(prev.map((i) => normTitle(i.title)));

  const [boe, press] = await Promise.all([fetchBoe(), fetchGoogleNews()]);
  const fresh = [];
  for (const it of [...boe, ...press]) {
    const nt = normTitle(it.title);
    if (seen.has(it.id) || seenTitles.has(nt)) continue;
    seen.add(it.id); seenTitles.add(nt);
    const prov = tagProvinces(it.title, provinces);
    fresh.push({ ...it, ...(prov.length ? { prov } : {}) });
  }
  console.log(`BOE: ${boe.length} · prensa: ${press.length} · nuevas: ${fresh.length}`);

  if (fresh.length && process.env.ANTHROPIC_API_KEY) {
    try { await translateTitles(fresh); } catch (e) { console.warn(`! translate: ${e.message}`); }
  }

  const cutoff = Date.now() - MAX_AGE_DAYS * 86400000;
  const items = [...fresh, ...prev]
    .filter((i) => new Date(i.date).getTime() >= cutoff)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, MAX_ITEMS);

  const changed = fresh.length > 0 || items.length !== prev.length;
  if (changed || !prevFile) {
    fs.writeFileSync(OUT, `${JSON.stringify({ updated: new Date().toISOString(), items }, null, 1)}\n`);
    fs.writeFileSync(SEEN, JSON.stringify([...seen].slice(-SEEN_MAX)));
    console.log(`news.json: ${items.length} items`);
  } else console.log('news.json: sin cambios');

  // No pushes on the very first run, so subscribers are not flooded with old news.
  if (prevFile && fresh.length && process.env.FCM_SERVICE_ACCOUNT) {
    try { await sendPushes(fresh, JSON.parse(process.env.FCM_SERVICE_ACCOUNT)); } catch (e) { console.warn(`! push: ${e.message}`); }
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
