// netlify/functions/get-events.js
// Returns { session, events } for a given token

export async function handler(event) {
  try {
    const token = (event.queryStringParameters?.token || '').trim();
    if (!token) return { statusCode: 400, body: 'Missing token' };

    const { getStore } = await import('@netlify/blobs');
    const sessions = getStore({ name: 'sessions' });
    const events = getStore({ name: 'events' });

    const session = await sessions.get(`session:${token}`, { type: 'json' });
    const list = await events.get(`events:${token}`, { type: 'json' }) || [];
    list.sort((a,b)=> (a.ts||0) - (b.ts||0));

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session, events: list })
    };
  } catch (e) {
    return { statusCode: 500, body: e.message || 'Server error' };
  }
}
