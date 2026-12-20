/**
 * Tencent EdgeOne Pages Edge Function: POST /api/submit
 * Bind a KV Namespace named `SURVEY_KV` in EdgeOne Pages Console.
 */
function resolveKV(context) {
  if (typeof SURVEY_KV !== 'undefined' && SURVEY_KV) return SURVEY_KV;
  if (context && context.env && context.env.SURVEY_KV) return context.env.SURVEY_KV;
  return null;
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function onRequestPost(context) {
  try {
    const kv = resolveKV(context);
    if (!kv) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'KV_NOT_BOUND',
          message: '尚未在 EdgeOne Pages 控制台绑定名为 SURVEY_KV 的 KV 存储空间。'
        }),
        { status: 503, headers: corsHeaders() }
      );
    }

    const body = await context.request.json();
    const answers = body && typeof body.answers === 'object' ? body.answers : null;
    if (!answers) {
      return new Response(
        JSON.stringify({ ok: false, error: 'INVALID_PAYLOAD', message: '提交数据格式有误。' }),
        { status: 400, headers: corsHeaders() }
      );
    }

    const requiredIds = [
      'Q1','Q2','Q3','Q4','Q5','Q6','Q7','Q8','Q9',
      'Q10','Q11','Q12','Q13','Q14','Q15','Q16','Q17'
    ];
    const missing = requiredIds.filter((k) => {
      const v = answers[k];
      if (Array.isArray(v)) return v.length === 0;
      return v === undefined || v === null || String(v).trim() === '';
    });
    if (missing.length > 0) {
      return new Response(
        JSON.stringify({ ok: false, error: 'MISSING_FIELDS', missing }),
        { status: 400, headers: corsHeaders() }
      );
    }

    const now = new Date();
    const bjTime = new Date(now.getTime() + 8 * 3600 * 1000)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19);
    const rand = Math.random().toString(36).slice(2, 8);
    const recordId = `resp_${now.getTime()}_${rand}`;

    const sanitizedAnswers = {};
    for (let i = 1; i <= 17; i++) {
      const k = `Q${i}`;
      const v = answers[k];
      sanitizedAnswers[k] = Array.isArray(v)
        ? v.map((x) => String(x).slice(0, 16)).slice(0, 8)
        : String(v).slice(0, 32);
    }
    sanitizedAnswers.Q18 = typeof answers.Q18 === 'string' ? answers.Q18.trim().slice(0, 240) : '';

    const durationSec = Math.max(0, Math.min(7200, Number(body.durationSec) || 0));
    const attentionPass = sanitizedAnswers.Q14 === '4';
    const isValid = attentionPass && durationSec >= 20;
    const archetype = String(body.archetype || 'pragmatist').slice(0, 24);
    const channel = String(body.channel || 'direct').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'direct';
    const deviceType = String(body.deviceType || 'unknown').slice(0, 20);
    const clientToken = String(body.clientToken || '').slice(0, 48);

    const record = {
      id: recordId,
      submitted_iso: now.toISOString(),
      submitted_bj: bjTime,
      duration_sec: durationSec,
      attention_pass: attentionPass,
      auto_valid: isValid,
      archetype,
      channel,
      device_type: deviceType,
      client_token: clientToken,
      answers: sanitizedAnswers
    };

    await kv.put(`resp:${recordId}`, JSON.stringify(record));

    // Update lightweight aggregate summary (best-effort)
    let summary = { total: 0, valid: 0, archetypes: {}, channels: {} };
    try {
      const raw = await kv.get('meta:summary');
      if (raw) summary = JSON.parse(raw);
    } catch (_) {}

    summary.total = (summary.total || 0) + 1;
    if (isValid) summary.valid = (summary.valid || 0) + 1;
    summary.archetypes = summary.archetypes || {};
    summary.archetypes[archetype] = (summary.archetypes[archetype] || 0) + 1;
    summary.channels = summary.channels || {};
    summary.channels[channel] = (summary.channels[channel] || 0) + 1;
    summary.updated_bj = bjTime;

    await kv.put('meta:summary', JSON.stringify(summary));

    return new Response(
      JSON.stringify({
        ok: true,
        id: recordId,
        totalCount: summary.total,
        archetypeCounts: summary.archetypes
      }),
      { status: 201, headers: corsHeaders() }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'SERVER_ERROR', message: String(err && err.message || err) }),
      { status: 500, headers: corsHeaders() }
    );
  }
}
