import { Calculator } from 'lucide-react';
import { DoseCalculator } from '@/components/DoseCalculator';

// صفحة حاسبة الجرعة: العنوان والشرح بس. الحاسبة نفسها في DoseCalculator،
// وبتظهر كمان جوه صفحة الأدوية بنفس الكود بالظبط.
export function Dose() {
  return (
    <div className="min-h-screen pt-20 pb-24">
      <section className="bg-[var(--brand)] text-white py-8">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
            <Calculator className="w-6 h-6" />
            حاسبة الجرعة
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            اختار الدواء والنوع، اكتب الوزن، والكمية المطلوبة تظهر لو الجرعة مسجلة من مصدر منشور. ولو مش مسجلة، الصفحة بتقول كده وبتحوّل الأرقام اللي بتدخلها.
          </p>
        </div>
      </section>

      <section className="py-6">
        <div className="container-custom mx-auto max-w-3xl px-4 sm:px-6">
          <DoseCalculator />
        </div>
      </section>
    </div>
  );
}
