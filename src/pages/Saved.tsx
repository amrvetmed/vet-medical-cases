import { Link } from 'react-router-dom';
import { Bookmark, Stethoscope, GraduationCap, Trash2 } from 'lucide-react';
import { removeSaved, useSaved } from '@/lib/app-store';

export function Saved() {
  const items = useSaved();
  const cases = items.filter((i) => i.type === 'case');
  const lessonsSaved = items.filter((i) => i.type === 'lesson');

  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold">المحفوظات</h1>
          <p className="text-white/70 text-sm mt-2">
            محفوظة على الجهاز ده بس. مفيش حساب، ومفيش حاجة بتتبعت لأي حد.
          </p>
        </div>
      </section>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--line-strong)] p-6 text-center">
              <Bookmark className="w-8 h-8 text-[#b9c6c2] mx-auto mb-3" />
              <p className="text-sm text-[var(--muted-ink)] mb-4">لسه مفيش حاجة محفوظة. افتح أي حالة أو درس واضغط «حفظ».</p>
              <div className="flex gap-3 justify-center">
                <Link to="/cases" className="rounded-lg bg-[var(--brand)] text-white text-sm px-4 py-2">الحالات</Link>
                <Link to="/courses" className="rounded-lg border border-[var(--brand)] text-[var(--ink)] text-sm px-4 py-2">الكورسات</Link>
              </div>
            </div>
          ) : (
            <>
              {[
                { title: 'حالات محفوظة', list: cases, Icon: Stethoscope },
                { title: 'دروس محفوظة', list: lessonsSaved, Icon: GraduationCap },
              ]
                .filter((g) => g.list.length > 0)
                .map((group) => (
                  <div key={group.title} className="mb-8">
                    <h2 className="text-sm font-bold text-[var(--ink)] mb-2">{group.title}</h2>
                    <ul className="divide-y divide-[#f0f0f0]">
                      {group.list.map((item) => (
                        <li key={`${item.type}-${item.id}`} className="flex items-center gap-3 py-3">
                          <group.Icon className="w-5 h-5 text-[#49c48c] shrink-0" />
                          <Link to={item.href} className="flex-1 min-w-0">
                            <span className="block text-sm font-semibold text-[var(--ink)] leading-snug">{item.title}</span>
                            {item.meta && <span className="block text-xs text-[var(--muted-ink)] mt-0.5">{item.meta}</span>}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeSaved(item.type, item.id)}
                            aria-label="إزالة من المحفوظات"
                            className="text-[#b0b0b0] hover:text-[var(--danger-ink)] p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
