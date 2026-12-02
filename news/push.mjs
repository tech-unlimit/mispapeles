// Sends Firebase Cloud Messaging (HTTP v1) notifications to topics, without extra packages.
// Topics the Android app subscribes to: news_ar, news_es, and prov_<province> (e.g. prov_madrid).
import crypto from 'node:crypto';

const MAX_PER_RUN = 3;

async function accessToken(sa) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/firebase.messaging',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now, exp: now + 3600,
  })}`;
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(sa.private_key).toString('base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  if (!res.ok) throw new Error(`token HTTP ${res.status}`);
  return (await res.json()).access_token;
}

async function send(token, projectId, message) {
  const res = await fetch(`https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) console.warn(`! FCM ${message.topic}: HTTP ${res.status} ${await res.text()}`);
}

export async function sendPushes(items, sa) {
  const token = await accessToken(sa);
  // Official BOE items first, then press.
  const pick = [...items].sort((a, b) => (a.kind === 'boe' ? -1 : 0) - (b.kind === 'boe' ? -1 : 0)).slice(0, MAX_PER_RUN);
  for (const it of pick) {
    const ar = it.lang === 'ar' ? it.title : it.title_ar;
    const es = it.lang === 'es' ? it.title : it.title_es;
    const data = { url: it.url, id: it.id };
    const msg = (topic, title, body) => ({ topic, notification: { title, body }, data, android: { priority: 'high' } });
    if (ar) await send(token, sa.project_id, msg('news_ar', it.kind === 'boe' ? '📜 جديد في الجريدة الرسمية' : '📰 خبر جديد', ar));
    if (es) await send(token, sa.project_id, msg('news_es', it.kind === 'boe' ? '📜 Novedad en el BOE' : '📰 Noticia nueva', es));
    for (const p of it.prov || []) await send(token, sa.project_id, msg(`prov_${p}`, '📍 ' + (ar ? 'خبر في إقليمك' : 'Noticia en tu provincia'), ar || es || it.title));
  }
  console.log(`push: ${pick.length} noticias enviadas`);
}
