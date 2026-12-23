import { useEffect, useRef, useState, type ReactNode } from 'react';

// بيرسم الأبناء لما الجزء ده يقرب من الشاشة بس.
// ليه؟ قسم النقاش بيحمّل Firebase (حوالي 170 كيلوبايت) أول ما يتركّب،
// وكان الطالب اللي فاتح حالة يقراها بيدفع الحجم ده كله وهو مش ناوي يعلّق.
// دلوقتي النقاش بيتحمّل وقت ما ينزل ناحيته، والقارئ العادي مش بيدفعه.
export function LazyMount({
  children,
  minHeight = 160,
  rootMargin = '600px 0px',
}: {
  children: ReactNode;
  minHeight?: number;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show, rootMargin]);

  if (show) return <>{children}</>;
  return <div ref={ref} style={{ minHeight }} aria-hidden="true" />;
}
