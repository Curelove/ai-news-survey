/**
 * Tencent EdgeOne Makers Edge Function: POST /api/submit (V2 Stratified Quota Edition)
 * Uses separate store `ai-news-survey-v2` so legacy V1 data remains untouched.
 */
import { getStore } from '@edgeone/pages-blob';

const STORE_NAME = 'ai-news-survey-v2';
const LIKERT_12 = ['Q12','Q13','Q14','Q15','Q16','Q17','Q18','Q19','Q21','Q22','Q23','Q24'];

function resolveStore(context) {
  if (context && context.env && context.env.__LOCAL_BLOB_STORE) {
    return context.env.__LOCAL_BLOB_STORE;
  }
  return getStore({ name: STORE_NAME, consistency: 'strong' });
}

function resolveAgeTier(code) {
  const c = String(code || '').trim();
  if (c === '1') return 'under_18';
  if (c === '2') return '18-25';
  if (c === '3' || c === '4') return '26-45';
  if (c === '5' || c === '6') return '46+';
  return 'unknown';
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
    const store = resolveStore(context);
    const body = await context.request.json();
    const answers = body && typeof body.answers === 'object' ? body.answers : null;
    if (!answers) {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_PAYLOAD', message: '提交数据格式有误。' }), { status: 400, headers: corsHeaders() });
    }

    let screenedOut = Boolean(body.screenedOut || body.screened_out);
    let screenReason = '';
    if (String(answers.Q1 || '') === '4') { screenedOut = true; screenReason = 'no_news'; }
    else if (String(answers.Q2 || '') === '1') { screenedOut = true; screenReason = 'under_18'; }
    else if (screenedOut) { screenReason = String(body.screenReason || 'screened').slice(0, 24); }

    if (!screenedOut) {
      const requiredIds = Array.from({ length: 27 }, (_, i) => `Q${i + 1}`);
      const missing = requiredIds.filter((k) => {
        const v = answers[k];
        if (Array.isArray(v)) return v.length === 0;
        return v === undefined || v === null || String(v).trim() === '';
      });
      if (missing.length > 0) {
        return new Response(JSON.stringify({ ok: false, error: 'MISSING_FIELDS', missing }), { status: 400, headers: corsHeaders() });
      }
    }

    const now = new Date();
    const bjTime = new Date(now.getTime() + 8 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 19);
    const rand = Math.random().toString(36).slice(2, 8);
    const recordId = `resp_v2_${now.getTime()}_${rand}`;

    const sanitizedAnswers = {};
    for (let i = 1; i <= 27; i++) {
      const k = `Q${i}`;
      const v = answers[k];
      if (v === undefined || v === null) sanitizedAnswers[k] = '';
      else sanitizedAnswers[k] = Array.isArray(v) ? v.map((x) => String(x).slice(0, 16)).slice(0, 8) : String(v).slice(0, 32);
    }
    sanitizedAnswers.Q28 = typeof answers.Q28 === 'string' ? answers.Q28.trim().slice(0, 240) : '';

    const durationSec = Math.max(0, Math.min(7200, Number(body.durationSec) || 0));
    const ageTier = resolveAgeTier(sanitizedAnswers.Q2);
    const attentionPass = !screenedOut && sanitizedAnswers.Q20 === '4';
    const durationPass = !screenedOut && durationSec >= 45;
    const likerts = LIKERT_12.map((k) => sanitizedAnswers[k]).filter(Boolean);
    const straightLine = !screenedOut && likerts.length === LIKERT_12.length && new Set(likerts).size === 1;

    let invalidReason = '';
    let autoValid = false;
    if (screenedOut) invalidReason = screenReason === 'no_news' ? 'screen_no_news' : 'screen_under_18';
    else if (!attentionPass) invalidReason = 'attention_fail';
    else if (!durationPass) invalidReason = 'too_fast';
    else if (straightLine) invalidReason = 'straight_line';
    else autoValid = true;

    const archetype = screenedOut ? 'screened' : String(body.archetype || 'pragmatist').slice(0, 24);
    const channel = String(body.channel || 'direct').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'direct';
    const deviceType = String(body.deviceType || 'unknown').slice(0, 20);
    const clientToken = String(body.clientToken || '').slice(0, 48);

    const record = {
      id: recordId,
      survey_version: 'v2',
      submitted_iso: now.toISOString(),
      submitted_bj: bjTime,
      duration_sec: durationSec,
      screened_out: screenedOut,
      screen_reason: screenReason,
      age_quota_tier: ageTier,
      attention_pass: attentionPass,
      duration_pass: durationPass,
      straight_line: straightLine,
      auto_valid: autoValid,
      invalid_reason: invalidReason,
      archetype,
      channel,
      device_type: deviceType,
      client_token: clientToken,
      answers: sanitizedAnswers
    };

    await store.setJSON(`responses/${recordId}.json`, record);

    let summary = { total: 0, valid: 0, archetypes: {}, channels: {} };
    try {
      const existing = await store.get('meta/summary.json', { type: 'json', consistency: 'strong' });
      if (existing && typeof existing === 'object') summary = existing;
    } catch (_) {}

    summary.total = (summary.total || 0) + 1;
    if (autoValid) summary.valid = (summary.valid || 0) + 1;
    summary.archetypes = summary.archetypes || {};
    summary.archetypes[archetype] = (summary.archetypes[archetype] || 0) + 1;
    summary.channels = summary.channels || {};
    summary.channels[channel] = (summary.channels[channel] || 0) + 1;
    summary.updated_bj = bjTime;

    await store.setJSON('meta/summary.json', summary);

    return new Response(
      JSON.stringify({ ok: true, id: recordId, surveyVersion: 'v2', screenedOut, autoValid, totalCount: summary.total, validCount: summary.valid, archetypeCounts: summary.archetypes }),
      { status: 201, headers: corsHeaders() }
    );
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: 'SERVER_ERROR', message: String((err && err.message) || err) }), { status: 500, headers: corsHeaders() });
  }
}
