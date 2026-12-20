/**
 * Tencent EdgeOne Makers Edge Function: GET & DELETE /api/export
 * Protected by ADMIN_KEY environment variable (fallback: whale-news-2026).
 *   GET    /api/export?key=...&format=json|csv
 *   DELETE /api/export?key=...&id=<recordId>   (for cleaning up test submissions)
 */
import { getStore } from '@edgeone/pages-blob';

const STORE_NAME = 'ai-news-survey-v1';

function resolveStore(context) {
  if (context && context.env && context.env.__LOCAL_BLOB_STORE) {
    return context.env.__LOCAL_BLOB_STORE;
  }
  return getStore({ name: STORE_NAME, consistency: 'strong' });
}

function csvEscape(val) {
  const s = val === undefined || val === null ? '' : String(val);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function checkAuth(context, url) {
  const providedKey = (
    url.searchParams.get('key') ||
    context.request.headers.get('x-admin-key') ||
    ''
  ).trim();
  const expectedKey = String(
    (context && context.env && context.env.ADMIN_KEY) || 'whale-news-2026'
  ).trim();
  return Boolean(providedKey && providedKey === expectedKey);
}

async function fetchAllRecords(store) {
  const listed = await store.list({ prefix: 'responses/', consistency: 'strong' });
  const blobs = (listed && Array.isArray(listed.blobs)) ? listed.blobs : [];
  const records = [];
  for (let i = 0; i < blobs.length; i += 15) {
    const chunk = blobs.slice(i, i + 15);
    const vals = await Promise.all(
      chunk.map((b) => store.get(b.key, { type: 'json', consistency: 'strong' }).catch(() => null))
    );
    for (const rec of vals) {
      if (rec && typeof rec === 'object') records.push(rec);
    }
  }
  records.sort((a, b) => String(a.submitted_iso || '').localeCompare(String(b.submitted_iso || '')));
  return records;
}

export async function onRequestDelete(context) {
  const url = new URL(context.request.url);
  const jsonHeaders = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (!checkAuth(context, url)) {
    return new Response(JSON.stringify({ ok: false, error: 'UNAUTHORIZED' }), { status: 401, headers: jsonHeaders });
  }
  try {
    const store = resolveStore(context);
    const targetId = (url.searchParams.get('id') || '').trim();
    if (!targetId) {
      return new Response(JSON.stringify({ ok: false, error: 'MISSING_ID' }), { status: 400, headers: jsonHeaders });
    }
    await store.delete(`responses/${targetId}.json`);
    // Rebuild authoritative summary
    const remaining = await fetchAllRecords(store);
    const summary = { total: remaining.length, valid: 0, archetypes: {}, channels: {} };
    for (const r of remaining) {
      if (r.auto_valid) summary.valid += 1;
      if (r.archetype) summary.archetypes[r.archetype] = (summary.archetypes[r.archetype] || 0) + 1;
      if (r.channel) summary.channels[r.channel] = (summary.channels[r.channel] || 0) + 1;
    }
    await store.setJSON('meta/summary.json', summary);
    return new Response(JSON.stringify({ ok: true, deleted: targetId, remaining: remaining.length }), { status: 200, headers: jsonHeaders });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String((err && err.message) || err) }), { status: 500, headers: jsonHeaders });
  }
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const jsonHeaders = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (!checkAuth(context, url)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'UNAUTHORIZED', message: '管理口令不正确。' }),
      { status: 401, headers: jsonHeaders }
    );
  }

  try {
    const store = resolveStore(context);
    const records = await fetchAllRecords(store);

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
      { status: 200, headers: jsonHeaders }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'EXPORT_ERROR', message: String((err && err.message) || err) }),
      { status: 500, headers: jsonHeaders }
    );
  }
}
