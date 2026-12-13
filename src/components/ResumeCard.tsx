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
      className="mb-6 flex items-center gap-3 rounded-xl border border-[#49c48c]/40 bg-[#f0f9f4] p-4 hover:bg-[#e7f5ec] transition-colors"
    >
      <PlayCircle className="w-6 h-6 text-[#2f7d63] shrink-0" />
      <span className="flex-1">
        <span className="block text-xs text-[#2f7d63] font-semibold">كمّل من هنا</span>
        <span className="block text-sm text-[#06474a] font-medium leading-snug">{point.title}</span>
      </span>
    </Link>
  );
}
