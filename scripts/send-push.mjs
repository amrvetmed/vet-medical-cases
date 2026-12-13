// يبعت الإشعار من GitHub Actions لكل المشتركين المحفوظين في المخزن.
// القائمة بتيجي من الـ Worker بمفتاح سري، والاشتراكات الميتة بتتشال.
// لو PUSH_SUBSCRIPTION موجود (المسار القديم لجهاز واحد) بيتبعت له كمان.
import { readFileSync } from 'node:fs';
import webpush from 'web-push';

const publicKey = process.env.VAPID_PUBLIC_KEY;
const privateKey = process.env.VAPID_PRIVATE_KEY;
const storeUrl = (process.env.PUSH_STORE_URL || '').replace(/\/$/, '');
const sharedSecret = process.env.PUSH_SHARED_SECRET;
const legacySubscription = process.env.PUSH_SUBSCRIPTION;
const subject = 'https://github.com/amrvetmed/vet-medical-cases';

if (!publicKey || !privateKey) {
  console.error('VAPID keys are missing from the repo secrets.');
  process.exit(1);
}

const payloadPath = process.argv[2] || '/tmp/payload.json';
const payload = JSON.parse(readFileSync(payloadPath, 'utf8'));
if (!payload.count) {
  console.log('Nothing new, no notification sent.');
  process.exit(0);
}

webpush.setVapidDetails(subject, publicKey, privateKey);

const notification = {
  title: payload.title,
  body: payload.body,
  url: payload.url,
  tag: payload.tag,
};

async function loadSubscribers() {
  const subscribers = [];
  if (storeUrl && sharedSecret) {
    const res = await fetch(`${storeUrl}/subscribers`, {
      headers: { Authorization: `Bearer ${sharedSecret}` },
    });
    if (!res.ok) {
      console.error('Could not read the subscriber list:', res.status, (await res.text()).slice(0, 200));
      process.exit(1);
    }
    const data = await res.json();
    for (const s of data.subscribers || []) {
      subscribers.push({ id: s.id, subscription: { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } } });
    }
    console.log('subscribers in the store:', subscribers.length);
  } else {
    console.log('PUSH_STORE_URL or PUSH_SHARED_SECRET is missing, so no fan-out list.');
  }
  if (legacySubscription) {
    try {
      const legacy = JSON.parse(legacySubscription);
      if (!subscribers.some((s) => s.subscription.endpoint === legacy.endpoint)) {
        subscribers.push({ id: null, subscription: legacy });
        console.log('plus the single saved subscription (legacy path)');
      }
    } catch {
      console.log('PUSH_SUBSCRIPTION is not valid JSON, ignoring it');
    }
  }
  return subscribers;
}

async function dropSubscriber(id) {
  if (!id || !storeUrl || !sharedSecret) return;
  try {
    await fetch(`${storeUrl}/subscriber`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${sharedSecret}` },
      body: JSON.stringify({ id }),
    });
  } catch {
    /* مش مشكلة، هيتشال في المرة الجاية */
  }
}

const subscribers = await loadSubscribers();
if (subscribers.length === 0) {
  console.log('No subscribers yet, nothing sent.');
  process.exit(0);
}

let sent = 0;
let dropped = 0;
let failed = 0;
for (const { id, subscription } of subscribers) {
  try {
    const res = await webpush.sendNotification(subscription, JSON.stringify(notification), {
      TTL: 86400,
      urgency: 'high',
    });
    sent += 1;
    console.log('sent', res.statusCode, id || 'legacy');
  } catch (err) {
    const code = err && err.statusCode;
    if (code === 404 || code === 410) {
      dropped += 1;
      console.log('subscription gone, removing', id || 'legacy');
      await dropSubscriber(id);
      continue;
    }
    failed += 1;
    console.error('send failed', code, id || 'legacy', err && err.body ? String(err.body).slice(0, 120) : '');
  }
}

console.log(`done: sent=${sent} dropped=${dropped} failed=${failed} total=${subscribers.length}`);
if (failed > 0 && sent === 0) process.exit(1);
