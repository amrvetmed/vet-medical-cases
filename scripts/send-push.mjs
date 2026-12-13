// يبعت الإشعار من GitHub Actions. المفاتيح والاشتراك بييجوا من أسرار الريبو.
// بيقرا الحمولة اللي scripts/notify-new.mjs كتبها في /tmp/payload.json.
import { readFileSync } from 'node:fs';
import webpush from 'web-push';

const publicKey = process.env.VAPID_PUBLIC_KEY;
const privateKey = process.env.VAPID_PRIVATE_KEY;
const rawSubscription = process.env.PUSH_SUBSCRIPTION;
const subject = 'https://github.com/amrvetmed/vet-medical-cases';

if (!publicKey || !privateKey) {
  console.error('VAPID keys are missing from the repo secrets.');
  process.exit(1);
}
if (!rawSubscription) {
  console.log('No PUSH_SUBSCRIPTION secret yet, so nothing to send.');
  process.exit(0);
}

const payloadPath = process.argv[2] || '/tmp/payload.json';
const payload = JSON.parse(readFileSync(payloadPath, 'utf8'));
if (!payload.count) {
  console.log('Nothing new, no notification sent.');
  process.exit(0);
}

let subscription;
try {
  subscription = JSON.parse(rawSubscription);
} catch {
  console.error('PUSH_SUBSCRIPTION is not valid JSON. It should be the text the app copies out.');
  process.exit(1);
}

webpush.setVapidDetails(subject, publicKey, privateKey);

const notification = {
  title: payload.title,
  body: payload.body,
  url: payload.url,
  tag: payload.tag,
};

try {
  const res = await webpush.sendNotification(subscription, JSON.stringify(notification), {
    TTL: 86400,
    urgency: 'normal',
  });
  console.log('sent', res.statusCode, payload.body);
} catch (err) {
  const code = err && err.statusCode;
  if (code === 404 || code === 410) {
    console.log(
      '::warning::The stored push subscription is gone (uninstalled, or the device made a new one). Open the app, copy the subscription again, and update the PUSH_SUBSCRIPTION secret.',
    );
    process.exit(0);
  }
  console.error('send failed', code, err && err.body ? err.body : err);
  process.exit(1);
}
