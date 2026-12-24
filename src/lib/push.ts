// إشعارات المحتوى الجديد: الاشتراك بيتعمل هنا في المتصفح، والتسليم بيتم من
// GitHub Actions بعد كل نشر فيه محتوى جديد. المفتاح العام بس هو اللي بيوصل
// للموقع؛ المفتاح الخاص محفوظ في أسرار الريبو ومش موجود في الكود.

export const VAPID_PUBLIC_KEY =
  'BKOVEviizJKEQGqXiOinau_unXyesdntIABnXlBkYscncGGZ9mjF5ac5ng10t3nnCDiazrjOgSBDXXjiAXSV8Yk';

// اسم السر اللي بيتحفظ فيه الاشتراك، وصفحة إضافته في الريبو.
// مخزن الاشتراكات: عامل Cloudflare صغير بياخد الاشتراك ويحفظه، والتسليم من GitHub Actions.
export const PUSH_STORE_URL = 'https://vetmed-push.amrvetmed.workers.dev';

// بتبعت الاشتراك للمخزن. المسار ده كتابة بس، ومفيش أي مفتاح بيوصل للمتصفح.
export async function storeSubscription(sub: PushSubscription): Promise<boolean> {
  const body = sub.toJSON();
  try {
    const res = await fetch(`${PUSH_STORE_URL}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: body.endpoint, keys: body.keys }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function pushSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window
  );
}

// آيفون بيسمح بالإشعارات بس لما الموقع يكون متضاف للشاشة الرئيسية.
export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function keyBytes(base64: string): Uint8Array {
  const pad = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

// التسجيل النشط. getRegistration() بترجّع التسجيل حتى لو الـ worker لسه مش
// نشط، وفي الحالة دي getSubscription() بترجّع null وده اللي بيخلّي الصفحة تقول
// «مقفولة» وهي متفعّلة. ready بترجّع بس لما يبقى فيه worker نشط، والوقت
// الاحتياطي بيمنع الصفحة إنها تعلّق لو المتصفح اتأخر.
const SW_READY_TIMEOUT_MS = 6000;

async function activeRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (!pushSupported()) return null;
  const timeout = new Promise<null>((resolve) => {
    window.setTimeout(() => resolve(null), SW_READY_TIMEOUT_MS);
  });
  const reg = await Promise.race([navigator.serviceWorker.ready, timeout]);
  if (reg) return reg;
  return (await navigator.serviceWorker.getRegistration()) ?? null;
}

export async function existingSubscription(): Promise<PushSubscription | null> {
  const reg = await activeRegistration();
  if (!reg || !reg.active) return null;
  try {
    return await reg.pushManager.getSubscription();
  } catch {
    return null;
  }
}

// استرجاع الاشتراك من غير ما نطلب من اللي قدامنا يفعّل تاني: لو الإذن متاح
// أصلاً، المتصفح بيرجّع نفس الاشتراك الموجود، ولو مش موجود بيعمل واحد جديد من
// غير أي طلب إذن. بتترجع null لو الإذن مش متاح، وساعتها الصفحة بتعرض «فعّل».
export async function ensureSubscription(): Promise<PushSubscription | null> {
  if (!pushSupported()) return null;
  if (Notification.permission !== 'granted') return null;
  const reg = await activeRegistration();
  if (!reg) return null;
  try {
    const existing = await reg.pushManager.getSubscription();
    if (existing) return existing;
    return await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) as unknown as BufferSource,
    });
  } catch {
    return null;
  }
}

// نتيجة محاولة الاشتراك. بنرجّع المرحلة اللي وقفت بالظبط بدل ما نرمي خطأ عام،
// عشان الشاشة تقول السبب الحقيقي بدل «جرّب تاني».
export type SubscribeResult =
  | { ok: true; sub: PushSubscription }
  | {
      ok: false;
      stage: 'permission' | 'subscribe';
      permission: string;
      error: string;
    };

// لازم تتنادى من ضغطة إصبع، عشان المتصفح يقبل طلب الإذن.
export async function subscribeToNewContent(): Promise<SubscribeResult> {
  let permission = 'unknown';
  try {
    permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      return { ok: false, stage: 'permission', permission, error: `requestPermission returned ${permission}` };
    }
    const reg = await navigator.serviceWorker.ready;
    const already = await reg.pushManager.getSubscription();
    if (already) return { ok: true, sub: already };
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) as unknown as BufferSource,
    });
    return { ok: true, sub };
  } catch (err) {
    const name = err instanceof Error ? err.name : 'Error';
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, stage: 'subscribe', permission, error: `${name}: ${message}` };
  }
}

export function subscriptionText(sub: PushSubscription): string {
  return JSON.stringify(sub.toJSON());
}

export async function unsubscribeFromNewContent(): Promise<void> {
  const sub = await existingSubscription();
  if (sub) await sub.unsubscribe();
}
