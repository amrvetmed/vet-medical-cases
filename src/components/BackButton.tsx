import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { historyIndex, parentPath } from '@/lib/history-nav';

// زرار الرجوع في الهيدر: بيرجع لصفحة اللي قبلها جوه التطبيق.
// لو مفيش صفحة قبلها (فتح مباشر من لينك)، بيرجع لقسمها الطبيعي.
export function BackButton({ onDark = false }: { onDark?: boolean }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const goBack = useCallback(() => {
    if (historyIndex() > 0) {
      navigate(-1);
      return;
    }
    navigate(parentPath(pathname), { replace: true });
  }, [navigate, pathname]);

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="رجوع للصفحة اللي قبلها"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
        onDark
          ? 'border-white/25 text-white hover:bg-white/15'
          : 'border-[var(--line)] text-[var(--ink)] hover:bg-[var(--tint)]'
      }`}
    >
      <ChevronRight className="h-5 w-5" />
    </button>
  );
}
