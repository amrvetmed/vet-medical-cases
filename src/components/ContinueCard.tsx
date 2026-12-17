import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import { useResumeMap } from '@/lib/app-store';

// «كمّل من حيث وقفت» على الصفحة الرئيسية: آخر درس فتحه الطالب، أيّاً كان الكورس.
// قبل كده كان لازم يفتح الكورسات ← الحيوان ← الكورس عشان يوصل لآخر درس، وده
// أكتر حاجة بيعملها الطالب الراجع للموقع. البيانات محفوظة على جهازه، مفيش حساب.
export function ContinueCard() {
  const resume = useResumeMap();
  const latest = useMemo(() => {
    const points = Object.values(resume);
    if (points.length === 0) return null;
    return points.reduce((a, b) => (b.at > a.at ? b : a));
  }, [resume]);

  if (!latest) return null;

  return (
    <Link
      to={latest.href}
      className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#49c48c]/50 bg-[#06474a]/70 px-4 py-2 text-sm text-white backdrop-blur transition-colors hover:bg-[#06474a]/90"
    >
      <PlayCircle className="w-4 h-4 shrink-0 text-[#49c48c]" aria-hidden="true" />
      <span className="shrink-0 text-white/70">كمّل من حيث وقفت</span>
      <span className="min-w-0 truncate font-semibold">{latest.title}</span>
    </Link>
  );
}
