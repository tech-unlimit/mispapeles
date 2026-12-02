// Translates headlines with Claude: Spanish items get `title_ar`, Arabic items get `title_es`.
// Only runs when ANTHROPIC_API_KEY is set (see fetch-news.mjs).
const MODEL = 'claude-opus-5-5';

export async function translateTitles(items) {
  // Loaded only here, so the fetcher still runs when the SDK is not installed.
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic();
  const jobs = items.map((it, i) => ({ i, from: it.lang === 'ar' ? 'ar' : 'es', text: it.title }));
  for (let k = 0; k < jobs.length; k += 25) {
    const batch = jobs.slice(k, k + 25);
    const prompt = [
      'Translate each news headline about immigration in Spain.',
      'Items with "from":"es" go into clear Modern Standard Arabic; items with "from":"ar" go into Spanish.',
      'Keep official names and acronyms (BOE, TIE, NIE, arraigo, Real Decreto 316/2026) as they are.',
      'Reply with only a JSON array of objects {"i": number, "t": string}, one per item, no other text.',
      '',
      JSON.stringify(batch),
    ].join('\n');

    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      messages: [{ role: 'user', content: prompt }],
    });
    if (response.stop_reason === 'refusal') { console.warn('! translate: refused, skipping batch'); continue; }

    const text = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    const json = text.slice(text.indexOf('['), text.lastIndexOf(']') + 1);
    let out;
    try { out = JSON.parse(json); } catch { console.warn('! translate: could not parse reply'); continue; }
    for (const { i, t } of out) {
      const it = items[i];
      if (!it || typeof t !== 'string' || !t.trim()) continue;
      if (it.lang === 'ar') it.title_es = t.trim(); else it.title_ar = t.trim();
    }
  }
}
