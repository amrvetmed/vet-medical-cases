import { useEffect, useState } from 'react';
import { Bell, BellRing, Loader2 } from 'lucide-react';
import {
  ensureSubscription,
  existingSubscription,
  isStandalone,
  pushSupported,
  storeSubscription,
  subscribeToNewContent,
  unsubscribeFromNewContent,
} from '@/lib/push';

type Status = 'loading' | 'hidden' | 'need-install' | 'off' | 'on' | 'denied';
type Detail = { permission: string; stage: string; error: string } | null;

// سطر واحد تحت شريط «جديد من آخر زيارة»: بيفعّل إشعار المتصفح لما ينزل محتوى جديد.
// الاشتراك بيتبعت لمخزن صغير على Cloudflare، والتسليم من GitHub Actions لكل المشتركين.
export function NotifyCard() {
  const [status, setStatus] = useState<Status>('loading');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [detail, setDetail] = useState<Detail>(null);

  // القراءة مش ضغطة واحدة: الموبايل بيفتح التطبيق والسيرفس وركر لسه بيقوم،
  // وفي اللحظة دي getSubscription() بترجّع null حتى لو الاشتراك موجود. بنحاول
  // كذا مرة قبل ما نقول «مقفولة»، وبعد كده بنسترجع الاشتراك بهدوء لو الإذن
  // متاح، عشان ما نطلبش من المستخدم يفعّل تاني حاجة متفعّلة أصلاً.
  useEffect(() => {
    let alive = true;

    const readOnce = async (): Promise<PushSubscription | null> => {
      try {
        return await existingSubscription();
      } catch {
        return null;
      }
    };

    const settle = async () => {
      for (const delay of [0, 400, 1200, 2500]) {
        if (delay) await new Promise((r) => window.setTimeout(r, delay));
        if (!alive) return;
        const sub = await readOnce();
        if (!alive) return;
        if (sub) {
          // «مفعّلة» بتتقال بس لما يبقى فيه اشتراك حقيقي والإذن متاح. اشتراك
          // قديم مع إذن مقفول مش تفعيل، وما ينفعش نعرضه على إنه شغال.
          if (Notification.permission === 'granted') {
            setStatus('on');
            // اشتراك قائم: بنعيد تسجيله عندنا، عشان لو المخزن نضّف الجهاز يرجع تاني.
            void storeSubscription(sub);
          } else {
            setStatus(Notification.permission === 'denied' ? 'denied' : 'off');
          }
          return;
        }
      }
      const restored = await ensureSubscription();
      if (!alive) return;
      if (restored && Notification.permission === 'granted') {
        setStatus('on');
        void storeSubscription(restored);
        return;
      }
      setStatus(Notification.permission === 'denied' ? 'denied' : 'off');
    };

    (async () => {
      if (!pushSupported()) {
        if (!alive) return;
        setStatus(isStandalone() ? 'hidden' : 'need-install');
        return;
      }
      await settle();
    })();

    // الرجوع للتطبيق من الخلفية: بنعيد القراءة من غير ما ننزّل الحالة من
    // «مفعّلة» لـ«مقفولة»، لأن ده اللي كان بيحصل مع كل فتحة.
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      void (async () => {
        const sub = await readOnce();
        if (!alive || !sub || Notification.permission !== 'granted') return;
        setStatus('on');
        void storeSubscription(sub);
      })();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      alive = false;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  if (status === 'loading' || status === 'hidden') return null;

  if (status === 'need-install') {
    return (
      <section className="bg-[var(--surface)] pt-3">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--muted-ink)]">
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#49c48c]" />
            <span>
              عشان توصلك إشعارات المحتوى الجديد، ضيف الموقع للشاشة الرئيسية الأول، وبعدها فعّل
              الإشعارات من هنا.
            </span>
          </div>
        </div>
      </section>
    );
  }

  if (status === 'denied') {
    return (
      <section className="bg-[var(--surface)] pt-3">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3">
            <p className="flex items-start gap-2 text-sm font-semibold text-[var(--ink)]">
              <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#49c48c]" />
              الإشعارات مقفولة للموقع من كروم، ومحتاجة تتفتح من إعدادات كروم نفسه:
            </p>
            <ol className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--muted-ink)]">
              {[
                'افتح تطبيق كروم نفسه، مش تطبيق VetMed.',
                'اضغط النقاط التلاتة فوق، وبعدها الإعدادات.',
                'إعدادات المواقع، وبعدها الإشعارات.',
                'دوّر على VetMed في القائمة واختار «السماح».',
                'ارجع هنا واضغط «فعّل» تاني.',
              ].map((step, i) => (
                <li key={step} className="flex gap-1.5">
                  <span className="shrink-0 font-semibold text-[#49c48c]">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-2 font-mono text-[10px] leading-relaxed text-[var(--muted-ink)]" dir="ltr">
              Notification.permission = {detail ? detail.permission : 'denied'}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const enable = async () => {
    setBusy(true);
    setError('');
    setDetail(null);
    const result = await subscribeToNewContent();
    if (!result.ok) {
      setBusy(false);
      setDetail({ permission: result.permission, stage: result.stage, error: result.error });
      if (result.permission === 'denied') {
        setStatus('denied');
        return;
      }
      setError('الإشعارات ما اتفعّلتش. جرّب تاني، ولو فضلت المشكلة ابعت السطر اللي تحت لإنستنكت.');
      return;
    }
    const stored = await storeSubscription(result.sub);
    setBusy(false);
    if (!stored) {
      setError('الإشعارات اتفعّلت على الموبايل بس مش اتسجلت عندنا. اضغط «فعّل» تاني.');
      return;
    }
    setStatus('on');
  };

  const turnOff = async () => {
    setBusy(true);
    setError('');
    try {
      await unsubscribeFromNewContent();
      setStatus('off');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-[var(--surface)] pt-3">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)]">
              {status === 'on' ? (
                <BellRing className="h-4 w-4 shrink-0 text-[#49c48c]" />
              ) : (
                <Bell className="h-4 w-4 shrink-0 text-[#49c48c]" />
              )}
              {status === 'on' ? 'إشعارات المحتوى الجديد مفعّلة' : 'إشعارات المحتوى الجديد'}
            </span>

            {status === 'off' ? (
              <button
                type="button"
                onClick={enable}
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#49c48c] px-3 py-1 text-xs font-semibold text-[#06302a] transition-colors hover:bg-[#3db37d] disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                فعّل
              </button>
            ) : (
              <button
                type="button"
                onClick={turnOff}
                disabled={busy}
                className="ms-auto text-xs font-medium text-[var(--muted-ink)] underline decoration-dotted hover:text-[var(--ink)] disabled:opacity-60"
              >
                إلغاء الإشعارات
              </button>
            )}
          </div>

          {status === 'off' && !error ? (
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-ink)]">
              إشعار واحد بس لما ينزل محتوى جديد، ومفيش أي حاجة تتبعت غير كده.
            </p>
          ) : null}

          {status === 'on' ? (
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-ink)]">
              هيتابع معاك على الموبايل ده، ومش محتاج تعمل أي حاجة تانية.
            </p>
          ) : null}

          {error ? <p className="mt-1.5 text-xs leading-relaxed text-red-500">{error}</p> : null}

          {detail && status === 'off' ? (
            <p
              className="mt-2 break-all rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 font-mono text-[10px] leading-relaxed text-[var(--muted-ink)]"
              dir="ltr"
            >
              stage={detail.stage} · permission={detail.permission} · {detail.error}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
