import { Link } from 'react-router-dom';
import { Stethoscope, LifeBuoy } from 'lucide-react';

const quickLinks = [
  { path: '/', label: 'الرئيسية' },
  { path: '/about', label: 'عن الموقع' },
  { path: '/cases', label: 'الحالات البيطرية' },
  { path: '/signs', label: 'بحث بالعَرَض' },
  { path: '/articles', label: 'المقالات' },
  { path: '/courses', label: 'الكورسات' },
  { path: '/categories', label: 'التصنيفات' },
  { path: '/tips', label: 'نصائح من الفيلد' },
  { path: '/discussion', label: 'النقاش العام' },
  { path: '/companies', label: 'الشركات' },
  { path: '/jobs', label: 'الوظائف' },
];

const categories = [
  { name: 'أمراض الكلى', path: '/categories' },
  { name: 'جراحة العظام', path: '/categories' },
  { name: 'أمراض الجلد', path: '/categories' },
  { name: 'الجهاز الهضمي', path: '/categories' },
];

export function Footer() {
  return (
    <footer className="bg-[var(--brand)] text-white">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#49c48c] transition-colors duration-300">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-tight">VetMed</span>
                <span className="text-xs text-white/70">التعليم البيطري</span>
              </div>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              منصة تعليمية متخصصة في نشر الحالات البيطرية للطلاب والخريجين، بهدف رفع مستوى الرعاية
              الصحية للحيوانات.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#49c48c]"></span>
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-[#49c48c] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-[#49c48c] transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#49c48c]"></span>
              التصنيفات
            </h3>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={cat.path}
                    className="text-white/80 hover:text-[#49c48c] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-[#49c48c] transition-colors"></span>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#49c48c]"></span>
              الدعم
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              عندك سؤال عن حالة، أو لقيت غلط في محتوى، أو عايز تقترح إضافة؟ ابعتلنا من صفحة الدعم
              وهنرد عليك.
            </p>
            <Link
              to="/support"
              className="inline-flex items-center gap-2 bg-[#49c48c] hover:bg-[#3db37d] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <LifeBuoy className="w-4 h-4" />
              صفحة الدعم
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center md:text-right">
              © {new Date().getFullYear()} VetMed. جميع الحقوق محفوظة.
            </p>
            <p className="text-white/50 text-xs text-center md:text-left max-w-md leading-relaxed">
              المحتوى تعليمي: ملخصات من حالات ومقالات منشورة، مش الأصل المنشور، ومش نصيحة طبية.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
