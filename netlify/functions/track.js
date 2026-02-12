// netlify/functions/track.js
// Logs events: open, yes, no_attempt, no_clicked using Netlify Blob Storage

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  try {
    const { token, type, fromName, toName, ua } = JSON.parse(event.body || '{}');
    if (!token || !type) {
      return { statusCode: 400, body: 'Missing token/type' };
    }

    const { getStore } = await import('@netlify/blobs');
    const store = getStore({ name: 'events' });
    const key = `events:${token}`;

    const existing = await store.get(key, { type: 'json' }) || [];
    existing.push({
      token,
      type: String(type).slice(0, 24),
      fromName: (fromName || '').slice(0, 60),
      toName: (toName || '').slice(0, 60),
      ua: (ua || '').slice(0, 500),
      ts: Date.now()
    });

    await store.set(key, JSON.stringify(existing), { metadata: { token } });

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e) {
    return { statusCode: 500, body: e.message || 'Server error' };
  }
}
