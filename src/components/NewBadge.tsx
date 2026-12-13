// علامة هادية على المحتوى اللي نزل بعد آخر زيارة.
export function NewBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border border-[#49c48c]/60 bg-[#49c48c]/15 px-2 py-0.5 text-[11px] font-semibold leading-5 text-[var(--ink)] ${className}`}
    >
      جديد
    </span>
  );
}
