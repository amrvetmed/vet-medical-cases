import { SupportForm } from '@/components/SupportForm';

// صفحة التواصل = الفورم نفسه. مفيش كروت تليفون أو إيميل أو عنوان، لأن مفيش بيانات
// تواصل معلنة لسه، ومش صح نعرض خانة فاضية أو وعد برد في وقت مش موجود.
export function Contact() {
  return (
    <div className="min-h-screen pt-16">
      <section className="py-6 md:py-10 bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">تواصل معنا</h1>
          <p className="text-white/80 text-sm md:text-base leading-relaxed">
            اكتب اسمك ووسيلة تواصل ترجع بيها عليك، ورسالتك، وهنرد عليك.
          </p>
        </div>
      </section>

      <section className="py-6 md:py-10 bg-[var(--surface)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <SupportForm />
          </div>
        </div>
      </section>
    </div>
  );
}
