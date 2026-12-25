/**
 * Tencent EdgeOne Makers Edge Function: GET /api/stats (V2)
 */
import { getStore } from '@edgeone/pages-blob';

const STORE_NAME = 'ai-news-survey-v2';

function resolveStore(context) {
  if (context && context.env && context.env.__LOCAL_BLOB_STORE) {
    return context.env.__LOCAL_BLOB_STORE;
  }
  return getStore({ name: STORE_NAME, consistency: 'strong' });
}

export async function onRequestGet(context) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };
  try {
    const store = resolveStore(context);
    let summary = { total: 0, valid: 0, archetypes: {} };
    try {
      const existing = await store.get('meta/summary.json', { type: 'json', consistency: 'strong' });
      if (existing && typeof existing === 'object') summary = existing;
    } catch (_) {}
    return new Response(
      JSON.stringify({ ok: true, surveyVersion: 'v2', total: Number(summary.total || 0), valid: Number(summary.valid || 0), archetypes: summary.archetypes || {} }),
      { status: 200, headers }
    );
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String((err && err.message) || err) }), { status: 500, headers });
  }
}
