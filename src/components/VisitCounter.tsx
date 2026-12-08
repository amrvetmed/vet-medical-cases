import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// عدّاد زيارات بسيط ومخفي: كل مرة الصفحة تفتح أو المسار يتغير، بنبعت طلب واحد
// لخدمة عدّ (abacus.jasoncameron.dev) من غير حساب ولا مفتاح. مفيش أي حاجة بتظهر
// للزائر، ومفيش كوكيز ولا سكربت خارجي، والفشل هنا مش بيأثر على الموقع خالص.
const ENDPOINT = 'https://abacus.jasoncameron.dev/hit/vetmed/visits';

// المسارات اللي اتحسبت في نفس فتحة الصفحة، عشان ما نعدّش نفس المشاهدة مرتين
const countedThisSession = new Set<string>();

function sendHit() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch(ENDPOINT, {
      mode: 'cors',
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
  } catch {
    // لو حصل أي خطأ متزامن، بنتجاهله تمامًا
  }
}

function countView(path: string) {
  if (countedThisSession.has(path)) return;
  countedThisSession.add(path);
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void })
    .requestIdleCallback;
  if (typeof idle === 'function') idle(sendHit, { timeout: 2000 });
  else setTimeout(sendHit, 0);
}

export function VisitCounter() {
  const { pathname } = useLocation();
  useEffect(() => {
    countView(pathname);
  }, [pathname]);
  return null;
}
