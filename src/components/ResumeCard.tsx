import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import { useResumeMap } from '@/lib/app-store';

// "كمّل من هنا": آخر درس وقف عنده في الكورس، محفوظ على الجهاز.
export function ResumeCard({ courseSlug }: { courseSlug: string }) {
  const resume = useResumeMap();
  const point = resume[courseSlug];
  if (!point) return null;
  return (
    <Link
      to={point.href}
      className="mb-6 flex items-center gap-3 rounded-xl border border-[#49c48c]/40 bg-[var(--tint)] p-4 hover:bg-[#e7f5ec] transition-colors"
    >
      <PlayCircle className="w-6 h-6 text-[var(--accent-ink)] shrink-0" />
      <span className="flex-1">
        <span className="block text-xs text-[var(--accent-ink)] font-semibold">كمّل من هنا</span>
        <span className="block text-sm text-[var(--ink)] font-medium leading-snug">{point.title}</span>
      </span>
    </Link>
  );
}
