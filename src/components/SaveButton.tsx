import { Bookmark, BookmarkCheck } from 'lucide-react';
import { toggleSaved, useIsSaved, type SavedItem } from '@/lib/app-store';

// زر الحفظ: بيشتغل على الجهاز بس، ومفيش أي حساب.
export function SaveButton({
  item,
  tone = 'dark',
  className = '',
}: {
  item: SavedItem;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const saved = useIsSaved(item.type, item.id);
  const idle =
    tone === 'dark'
      ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
      : 'border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--tint)]';
  return (
    <button
      type="button"
      onClick={() => toggleSaved(item)}
      aria-pressed={saved}
      aria-label={saved ? 'إزالة من المحفوظات' : 'حفظ في المحفوظات'}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
        saved ? 'border-[#49c48c] bg-[var(--tint)] text-[var(--accent-ink)]' : idle
      } ${className}`}
    >
      {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
      {saved ? 'محفوظة' : 'حفظ'}
    </button>
  );
}
