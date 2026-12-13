// إشعارات المحتوى الجديد: الاشتراك بيتعمل هنا في المتصفح، والتسليم بيتم من
// GitHub Actions بعد كل نشر فيه محتوى جديد. المفتاح العام بس هو اللي بيوصل
// للموقع؛ المفتاح الخاص محفوظ في أسرار الريبو ومش موجود في الكود.

export const VAPID_PUBLIC_KEY =
  'BKOVEviizJKEQGqXiOinau_unXyesdntIABnXlBkYscncGGZ9mjF5ac5ng10t3nnCDiazrjOgSBDXXjiAXSV8Yk';

// اسم السر اللي بيتحفظ فيه الاشتراك، وصفحة إضافته في الريبو.
export const SUBSCRIPTION_SECRET_NAME = 'PUSH_SUBSCRIPTION';
export const SECRET_PAGE_URL =
  'https://github.com/amrvetmed/vet-medical-cases/settings/secrets/actions/new';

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

export async function existingSubscription(): Promise<PushSubscription | null> {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return null;
  return reg.pushManager.getSubscription();
}

// لازم تتنادى من ضغطة إصبع، عشان المتصفح يقبل طلب الإذن.
export async function subscribeToNewContent(): Promise<PushSubscription> {
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') throw new Error('permission');
  const reg = await navigator.serviceWorker.ready;
  const already = await reg.pushManager.getSubscription();
  if (already) return already;
  return reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: keyBytes(VAPID_PUBLIC_KEY) as unknown as BufferSource,
  });
}

export function subscriptionText(sub: PushSubscription): string {
  return JSON.stringify(sub.toJSON());
}

export async function unsubscribeFromNewContent(): Promise<void> {
  const sub = await existingSubscription();
  if (sub) await sub.unsubscribe();
}
