import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { parentPath } from '@/lib/history-nav';

// لما التطبيق يتفتح على صفحة جوّه الموقع (لينك حالة من واتساب، أو من الشاشة
// الرئيسية)، مفيش صفحة قبلها في تاريخ التطبيق، فزرار الرجوع بتاع أندرويد
// بيقفل التطبيق. هنا بنحط صفحة القسم قبلها في التاريخ، فالرجوع بيرجّع للقسم.
export function DeepLinkHistory() {
  const { pathname, search, hash } = useLocation();
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    if (typeof window === 'undefined') return;
    if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) return;
    const parent = parentPath(pathname);
    if (parent === pathname) return;
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const current = `${base}${pathname === '/' ? '/' : pathname.replace(/\/$/, '') + '/'}${search}${hash}`;
    const parentUrl = `${base}${parent === '/' ? '/' : parent + '/'}`;
    try {
      const state = (window.history.state ?? {}) as Record<string, unknown>;
      window.history.replaceState({ ...state, idx: 0 }, '', parentUrl);
      window.history.pushState({ ...state, idx: 1 }, '', current);
    } catch {
      /* لو المتصفح رفض، زرار الرجوع في الهيدر لسه شغال بخطة الأب */
    }
  }, [pathname, search, hash]);

  return null;
}
