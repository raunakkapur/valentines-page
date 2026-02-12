// netlify/functions/new-session.js
// Creates a session record { token, fromName, toName, createdAt }
// Uses Netlify Blobs (KV-like storage)

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  try {
    const { token, fromName, toName } = JSON.parse(event.body || '{}');
    if (!token || !fromName || !toName) {
      return { statusCode: 400, body: 'Missing fields' };
    }

    const { getStore } = await import('@netlify/blobs');

    const sessions = getStore({ name: 'sessions' });
    const key = `session:${token}`;

    const payload = {
      token,
      fromName: String(fromName).slice(0, 60),
      toName: String(toName).slice(0, 60),
      createdAt: Date.now()
    };

    await sessions.set(key, JSON.stringify(payload), { metadata: { token } });

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e) {
    return { statusCode: 500, body: e.message || 'Server error' };
  }
}
