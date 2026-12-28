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


// ===== الكرون اليومي =====
// كلاودفلير بيشغّل الكرون بتوقيت UTC، والقاهرة +2 شتاءً و+3 في التوقيت الصيفي
// (من آخر جمعة في أبريل للساعة 00:00 لحد آخر خميس في أكتوبر 24:00). عشان كده
// بنشغّل الساعة 05:00 و06:00 UTC، ونسأل الساعة كام في القاهرة، واللي يطلع
// 08:00 هو اللي بيطلب من الوركفلو يبعت: شتاءً 06:00 UTC، وصيفًا 05:00 UTC. الوركفلو نفسه هو اللي بيبعت، بمفاتيحه،
// وبيمنع التكرار بالماركر بتاعه.
const GH_OWNER = 'amrvetmed';
const GH_REPO = 'vet-medical-cases';
const GH_WORKFLOW = 'daily.yml';

function lastWeekdayOfMonth(year, monthIndex, weekday) {
  const d = new Date(Date.UTC(year, monthIndex + 1, 0));
  while (d.getUTCDay() !== weekday) d.setUTCDate(d.getUTCDate() - 1);
  return d;
}

function cairoOffsetHours(date) {
  const y = date.getUTCFullYear();
  const start = lastWeekdayOfMonth(y, 3, 5); // آخر جمعة في أبريل
  start.setUTCHours(0, 0, 0, 0);
  const end = lastWeekdayOfMonth(y, 9, 4); // آخر خميس في أكتوبر
  end.setUTCHours(24, 0, 0, 0);
  return date >= start && date < end ? 3 : 2;
}

function cairoNow(date) {
  const shifted = new Date(date.getTime() + cairoOffsetHours(date) * 3600 * 1000);
  return {
    day: shifted.toISOString().slice(0, 10),
    hour: shifted.getUTCHours(),
  };
}

async function dispatchDaily(env, dryRun) {
  if (!env.GH_DISPATCH_TOKEN) return { ok: false, error: 'no token' };
  const res = await fetch(
    'https://api.github.com/repos/' + GH_OWNER + '/' + GH_REPO + '/actions/workflows/' + GH_WORKFLOW + '/dispatches',
    {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env.GH_DISPATCH_TOKEN,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'User-Agent': 'vetmed-push-cron',
      },
      body: JSON.stringify({ ref: 'main', inputs: { dry_run: dryRun ? 'true' : 'false' } }),
    },
  );
  const text = await res.text();
  return { ok: res.ok, status: res.status, body: text.slice(0, 200) };
}

async function runCron(env, now) {
  const c = cairoNow(now);
  if (c.hour !== 8) return { ok: true, skipped: 'hour ' + c.hour };
  const last = await env.PUSH_KV.get('daily:dispatched');
  if (last === c.day) return { ok: true, skipped: 'already ' + c.day };
  const r = await dispatchDaily(env);
  if (r.ok) await env.PUSH_KV.put('daily:dispatched', c.day);
  return { ...r, day: c.day };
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
    // اختبار يدوي لنفس المسار اللي الكرون بيمشيه، بمفتاح مستقل.
    if (url.pathname === '/dispatch-daily' && req.method === 'POST') {
      const key = (req.headers.get('Authorization') || '').replace(/^Bearer /, '').trim();
      if (!env.DISPATCH_TEST_KEY || !timingSafeEqual(key, env.DISPATCH_TEST_KEY)) {
        return json({ ok: false, error: 'auth' }, 401);
      }
      const forced = url.searchParams.get('force') === '1';
      const dry = url.searchParams.get('dry') === '1';
      const result = forced ? await dispatchDaily(env, dry) : await runCron(env, new Date());
      return json(result, 200, cors);
    }
    return json({ ok: false, error: 'not found' }, 404, cors);
  },

  async scheduled(event, env) {
    await runCron(env, new Date(event.scheduledTime || Date.now()));
  },
};
