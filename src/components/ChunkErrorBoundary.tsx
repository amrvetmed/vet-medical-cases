import { Component, type ErrorInfo, type ReactNode } from 'react';

// صفحة بملف لوحدها بتتنزّل وقت فتحها. لو الملف ده ما نزلش — نشر جديد مسح اسم
// الملف القديم، أو النت قطع في نص التحميل — كان الصفحة بتفضل بيضا من غير أي
// كلام، والمستخدم مش عارف يعمل إيه. الحدود دي بتلقط الحالة: بتحدّث الصفحة مرة
// واحدة لوحدها، ولو فشلت تاني بتقول له بالعربي إن فيه تحديث وإنه يضغط زرار.
const CHUNK_ERROR =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError|Loading chunk \d+ failed/i;

const RELOAD_KEY = 'vetmed-chunk-reload-at';
const RELOAD_COOLDOWN_MS = 60_000;

type Props = { children: ReactNode };
type State = { failed: boolean };

export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    const message = `${error?.name ?? ''} ${error?.message ?? ''}`;
    if (!CHUNK_ERROR.test(message)) return;
    // تحديث واحد بس في الدقيقة، عشان ما ندخلش في لوب تحديث لو السبب مش النشر.
    try {
      const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
      if (Date.now() - last < RELOAD_COOLDOWN_MS) return;
      window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    } catch {
      /* المتصفح قافل التخزين: بنكمل من غير الحماية من اللوب */
    }
    window.location.reload();
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center">
          <p className="text-base font-semibold text-[var(--ink)]">فيه تحديث جديد للموقع</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-ink)]">
            الصفحة دي محتاجة تنزّل نسخة جديدة عشان تفتح. اضغط الزرار تحت.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#49c48c] px-5 py-2.5 text-sm font-semibold text-[#06302a] transition-colors hover:bg-[#3db37d]"
          >
            تحديث الصفحة
          </button>
        </div>
      </div>
    );
  }
}
