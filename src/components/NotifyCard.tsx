import { useEffect, useState } from 'react';
import { Bell, BellRing, Check, Copy, ExternalLink, Loader2 } from 'lucide-react';
import {
  SECRET_PAGE_URL,
  existingSubscription,
  isStandalone,
  pushSupported,
  subscribeToNewContent,
  subscriptionText,
  unsubscribeFromNewContent,
} from '@/lib/push';

type Status = 'loading' | 'hidden' | 'need-install' | 'off' | 'on' | 'denied';

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

// سطر واحد تحت شريط «جديد من آخر زيارة»: بيفعّل إشعار المتصفح لما ينزل محتوى جديد.
// بعد التفعيل بيوري بيانات الاشتراك عشان تتحفظ في الريبو، لأن التسليم بيتم من GitHub Actions.
export function NotifyCard() {
  const [status, setStatus] = useState<Status>('loading');
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!pushSupported()) {
        if (!alive) return;
        setStatus(isStandalone() ? 'hidden' : 'need-install');
        return;
      }
      try {
        const sub = await existingSubscription();
        if (!alive) return;
        if (sub) {
          setText(subscriptionText(sub));
          setStatus('on');
          return;
        }
        setStatus(Notification.permission === 'denied' ? 'denied' : 'off');
      } catch {
        if (alive) setStatus('off');
      }
    })();
    return () => {
      alive = false;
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
          <div className="flex items-start gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--muted-ink)]">
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#49c48c]" />
            <span>الإشعارات متقفلة للموقع ده من إعدادات المتصفح. افتحها من إعدادات الموقع وبعدها ارجع هنا.</span>
          </div>
        </div>
      </section>
    );
  }

  const enable = async () => {
    setBusy(true);
    setError('');
    try {
      const sub = await subscribeToNewContent();
      const value = subscriptionText(sub);
      setText(value);
      setStatus('on');
      setOpen(true);
      if (await copyText(value)) setCopied(true);
    } catch {
      setError('مش قادر أفعّل الإشعارات دلوقتي. جرّب تاني، ولو المشكلة فضلت اتأكد من إذن الإشعارات للموقع.');
    } finally {
      setBusy(false);
    }
  };

  const turnOff = async () => {
    setBusy(true);
    setError('');
    try {
      await unsubscribeFromNewContent();
      setText('');
      setStatus('off');
      setOpen(false);
      setCopied(false);
    } finally {
      setBusy(false);
    }
  };

  const copyAgain = async () => {
    if (await copyText(text)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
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
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[#49c48c]"
              >
                {open ? 'إخفاء' : 'تفاصيل التفعيل'}
              </button>
            )}
          </div>

          {status === 'off' && !error ? (
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-ink)]">
              إشعار واحد بس لما ينزل محتوى جديد، ومفيش أي حاجة تتبعت غير كده.
            </p>
          ) : null}

          {error ? <p className="mt-1.5 text-xs leading-relaxed text-red-500">{error}</p> : null}

          {status === 'on' && open ? (
            <div className="mt-3 space-y-2 border-t border-[var(--line)] pt-3">
              <p className="text-xs leading-relaxed text-[var(--muted-ink)]">
                الإشعارات اتفعّلت. النص اللي تحت ده هو اللي بيخلّي الإشعارات توصل لموبايلك، فاضغط
                «انسخ» وابعته لإنستنكت على واتساب وهو يكمّل الباقي.
              </p>
              <textarea
                readOnly
                value={text}
                dir="ltr"
                rows={4}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full resize-none break-all rounded-lg border border-[var(--line)] bg-[var(--surface)] p-2 font-mono text-[10px] leading-relaxed text-[var(--muted-ink)]"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={copyAgain}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#49c48c] px-3 py-1 text-xs font-semibold text-[#06302a] transition-colors hover:bg-[#3db37d]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'اتنسخ' : 'انسخ'}
                </button>
                <a
                  href={SECRET_PAGE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--muted-ink)] underline decoration-dotted hover:text-[var(--ink)]"
                >
                  أو حطها بنفسك
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={turnOff}
                  disabled={busy}
                  className="ms-auto text-xs font-medium text-[var(--muted-ink)] underline decoration-dotted hover:text-[var(--ink)] disabled:opacity-60"
                >
                  إلغاء الإشعارات
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
