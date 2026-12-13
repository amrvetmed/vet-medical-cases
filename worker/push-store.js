// مخزن اشتراكات الإشعارات للموقع.
// الموقع بيبعت اشتراك المتصفح هنا (مسار عام للكتابة بس)، والتسليم بيتم من
// GitHub Actions اللي بيقرا القائمة بمفتاح سري. مفيش أي توكن بيوصل للمتصفح.

const ALLOWED_ORIGINS = ['https://amrvetmed.github.io', 'http://localhost:4173'];
const MAX_BODY_BYTES = 4096;

// نفس خدمات الدفع اللي بتقبلها المتصفحات، ومفيش غيرها.
const PUSH_HOSTS = [
  /^https:\/\/fcm\.googleapis\.com\//,
  /^https:\/\/[^/]+\.notify\.windows\.com\//,
  /^https:\/\/updates\.push\.services\.mozilla\.com\//,
  /^https:\/\/web\.push\.apple\.com\//,
  /^https:\/\/[^/]+\.mozaws\.net\//,
];

function corsHeaders(req) {
  const origin = req.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(body, status, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function authorized(req, env) {
  if (!env.PUSH_SHARED_SECRET) return false;
  const header = req.headers.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  return timingSafeEqual(token, env.PUSH_SHARED_SECRET);
}

// الكتابة العامة: بنقبل الاشتراك لو جه من الموقع نفسه، وبشكل صحيح، ولخدمة دفع معروفة.
async function subscribe(req, env) {
  const origin = req.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ ok: false, error: 'origin' }, 403);

  const length = Number(req.headers.get('Content-Length') || '0');
  if (length > MAX_BODY_BYTES) return json({ ok: false, error: 'too large' }, 413);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: 'bad json' }, 400);
  }

  const sub = body && typeof body === 'object' && body.subscription ? body.subscription : body;
  const endpoint = sub && sub.endpoint;
  const keys = sub && sub.keys;
  if (typeof endpoint !== 'string' || !endpoint || !keys || typeof keys.p256dh !== 'string' || typeof keys.auth !== 'string') {
    return json({ ok: false, error: 'shape' }, 400);
  }
  if (!PUSH_HOSTS.some((re) => re.test(endpoint))) return json({ ok: false, error: 'endpoint' }, 400);
  if (keys.p256dh.length < 40 || keys.p256dh.length > 200 || keys.auth.length < 8 || keys.auth.length > 100) {
    return json({ ok: false, error: 'keys' }, 400);
  }

  const hash = await sha256Hex(endpoint);
  await env.PUSH_KV.put(
    'sub:' + hash,
    JSON.stringify({ endpoint, p256dh: keys.p256dh, auth: keys.auth, at: new Date().toISOString() }),
  );
  return json({ ok: true, id: hash.slice(0, 12) });
}

// القراءة: للمفتاح السري بس، ومستخدمة من الوركفلو وقت الإرسال.
async function listSubscribers(req, env) {
  if (!authorized(req, env)) return json({ ok: false, error: 'auth' }, 401);
  const out = [];
  let cursor;
  do {
    const page = await env.PUSH_KV.list({ prefix: 'sub:', cursor });
    for (const key of page.keys) {
      const value = await env.PUSH_KV.get(key.name);
      if (value) out.push({ id: key.name.slice(4), ...JSON.parse(value) });
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return json({ ok: true, count: out.length, subscribers: out });
}

// الحذف: بعد ما خدمة الدفع ترد إن الاشتراك مات (404 أو 410).
async function removeSubscriber(req, env) {
  if (!authorized(req, env)) return json({ ok: false, error: 'auth' }, 401);
  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: 'bad json' }, 400);
  }
  let hash = body && body.id;
  if (!hash && body && body.endpoint) hash = await sha256Hex(body.endpoint);
  if (!hash) return json({ ok: false, error: 'id' }, 400);
  await env.PUSH_KV.delete('sub:' + hash);
  return json({ ok: true });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = corsHeaders(req);

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (url.pathname === '/subscribe' && req.method === 'POST') {
      const res = await subscribe(req, env);
      const headers = new Headers(res.headers);
      for (const [k, v] of Object.entries(cors)) headers.set(k, v);
      return new Response(res.body, { status: res.status, headers });
    }
    if (url.pathname === '/subscribers' && req.method === 'GET') return listSubscribers(req, env);
    if (url.pathname === '/subscriber' && req.method === 'DELETE') return removeSubscriber(req, env);
    if (url.pathname === '/') return json({ ok: true, service: 'vetmed-push' }, 200, cors);
    return json({ ok: false, error: 'not found' }, 404, cors);
  },
};
