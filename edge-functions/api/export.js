/**
 * Tencent EdgeOne Pages Edge Function: GET /api/export
 * Protected by ADMIN_KEY environment variable (default fallback: whale-news-2026).
 * Query params:
 *   ?key=<ADMIN_KEY>&format=json|csv
 */
function resolveKV(context) {
  if (typeof SURVEY_KV !== 'undefined' && SURVEY_KV) return SURVEY_KV;
  if (context && context.env && context.env.SURVEY_KV) return context.env.SURVEY_KV;
  return null;
}

function csvEscape(val) {
  const s = val === undefined || val === null ? '' : String(val);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const providedKey = (
    url.searchParams.get('key') ||
    context.request.headers.get('x-admin-key') ||
    ''
  ).trim();
  const expectedKey = String(
    (context && context.env && context.env.ADMIN_KEY) || 'whale-news-2026'
  ).trim();

  if (!providedKey || providedKey !== expectedKey) {
    return new Response(
      JSON.stringify({ ok: false, error: 'UNAUTHORIZED', message: '管理口令不正确。' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      }
    );
  }

  const kv = resolveKV(context);
  if (!kv) {
    return new Response(
      JSON.stringify({ ok: false, error: 'KV_NOT_BOUND', message: '尚未绑定 SURVEY_KV 存储空间。' }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      }
    );
  }

  try {
    const keys = [];
    let cursor = undefined;
    let safety = 0;
    do {
      const listOpts = { prefix: 'resp:', limit: 100 };
      if (cursor) listOpts.cursor = cursor;
      const page = await kv.list(listOpts);
      if (page && Array.isArray(page.keys)) {
        for (const item of page.keys) {
          const name = typeof item === 'string' ? item : item.name || item.key;
          if (name) keys.push(name);
        }
      }
      cursor = page && page.cursor ? page.cursor : null;
      safety += 1;
    } while (cursor && safety < 50);

    // Fetch values in chunks of 15 to respect subrequest concurrency
    const records = [];
    for (let i = 0; i < keys.length; i += 15) {
      const chunk = keys.slice(i, i + 15);
      const vals = await Promise.all(chunk.map((k) => kv.get(k)));
      for (const raw of vals) {
        if (!raw) continue;
        try {
          records.push(JSON.parse(raw));
        } catch (_) {}
      }
    }

    records.sort((a, b) => String(a.submitted_iso || '').localeCompare(String(b.submitted_iso || '')));

    const format = (url.searchParams.get('format') || 'json').toLowerCase();
    if (format === 'csv') {
      const qCols = Array.from({ length: 18 }, (_, idx) => `Q${idx + 1}`);
      const header = [
        'id', 'submitted_bj', 'duration_sec', 'attention_pass', 'auto_valid',
        'archetype', 'channel', 'device_type', 'client_token', ...qCols
      ];
      const rows = [header.join(',')];
      for (const rec of records) {
        const ans = rec.answers || {};
        const line = [
          rec.id,
          rec.submitted_bj,
          rec.duration_sec,
          rec.attention_pass ? '1' : '0',
          rec.auto_valid ? '1' : '0',
          rec.archetype,
          rec.channel,
          rec.device_type,
          rec.client_token,
          ...qCols.map((q) => (Array.isArray(ans[q]) ? ans[q].join('|') : (ans[q] ?? '')))
        ].map(csvEscape);
        rows.push(line.join(','));
      }
      const csvText = '\uFEFF' + rows.join('\r\n');
      return new Response(csvText, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="pengpai_ai_news_survey_${records.length}.csv"`,
          'Cache-Control': 'no-store'
        }
      });
    }

    return new Response(
      JSON.stringify({
        ok: true,
        total: records.length,
        validCount: records.filter((r) => r.auto_valid).length,
        records
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'EXPORT_ERROR', message: String(err && err.message || err) }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
      }
    );
  }
}
