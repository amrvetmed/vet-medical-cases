import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';

// سويتش الوضع الليلي. الشكلين: زرار أيقونة في الهيدر، وسطر واضح جوه قائمة الموبايل.
export function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'تشغيل الوضع النهاري' : 'تشغيل الوضع الليلي'}
      aria-pressed={isDark}
      className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
        onDark
          ? 'border-white/25 text-white hover:bg-white/15'
          : 'border-[var(--line)] text-[var(--ink)] hover:bg-[var(--tint)]'
      }`}
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export function ThemeRow() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-[var(--muted-ink)] transition-colors hover:bg-[var(--page)] hover:text-[var(--ink)]"
    >
      <span className="flex items-center gap-2">
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        الوضع الليلي
      </span>
      <span
        aria-hidden="true"
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${isDark ? 'bg-[#49c48c]' : 'bg-[var(--line-strong)]'}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-[var(--surface)] shadow transition-all ${isDark ? 'left-0.5' : 'right-0.5'}`}
        />
      </span>
    </button>
  );
}
