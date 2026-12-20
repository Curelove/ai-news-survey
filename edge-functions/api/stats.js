/**
 * Tencent EdgeOne Pages Edge Function: GET /api/stats
 * Returns public anonymous counts only (zero individual records).
 */
function resolveKV(context) {
  if (typeof SURVEY_KV !== 'undefined' && SURVEY_KV) return SURVEY_KV;
  if (context && context.env && context.env.SURVEY_KV) return context.env.SURVEY_KV;
  return null;
}

export async function onRequestGet(context) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };

  try {
    const kv = resolveKV(context);
    if (!kv) {
      return new Response(
        JSON.stringify({ ok: true, mode: 'unbound', total: 0, archetypes: {} }),
        { status: 200, headers }
      );
    }

    let summary = { total: 0, valid: 0, archetypes: {} };
    const raw = await kv.get('meta:summary');
    if (raw) {
      try {
        summary = JSON.parse(raw);
      } catch (_) {}
    }

    return new Response(
      JSON.stringify({
        ok: true,
        total: summary.total || 0,
        archetypes: summary.archetypes || {}
      }),
      { status: 200, headers }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: String(err && err.message || err) }),
      { status: 500, headers }
    );
  }
}
