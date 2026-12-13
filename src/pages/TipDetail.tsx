import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { fieldTips } from '@/data/tips';
import { ContentFigure } from '@/components/ContentFigure';

// صفحة نصيحة واحدة. لو العنوان مش موجود، رسالة واضحة ورجوع للقسم.
export function TipDetail() {
  const { slug } = useParams<{ slug: string }>();
  const tip = fieldTips.find((t) => t.slug === slug);

  if (!tip) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto max-w-3xl px-4 text-center">
          <h1 className="mb-4 text-2xl font-bold text-[var(--ink)]">النصيحة دي مش موجودة</h1>
          <Link to="/tips" className="text-[#49c48c] hover:underline">رجوع لنصائح الميدان</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-[var(--brand)] text-white pt-24 pb-8 px-4 sm:px-6 lg:px-8 md:pt-28 md:pb-10">
        <div className="container-custom mx-auto max-w-3xl">
          <nav className="mb-4 flex items-center gap-1 text-sm text-white/60">
            <Link to="/" className="hover:text-white">الرئيسية</Link>
            <span>/</span>
            <Link to="/tips" className="hover:text-white">نصائح من الفيلد</Link>
          </nav>
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)]/10 px-3 py-1 text-xs text-white">
            <Lightbulb className="h-3.5 w-3.5" />
            نصيحة من الفيلد
          </div>
          <h1 className="text-2xl font-bold leading-tight md:text-3xl">{tip.title}</h1>
          <p className="mt-3 text-sm text-white/70">
            {tip.author ? `${tip.author} · ` : ''}
            {tip.date}
          </p>
        </div>
      </section>

      <article className="px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <div className="container-custom mx-auto max-w-3xl">
          {tip.photo && (
            <div className="mb-6">
              <ContentFigure image={tip.photo} />
            </div>
          )}
          {tip.body.split(/\n{2,}/).map((para, i) => (
            <p key={i} className="mb-4 leading-relaxed text-[var(--ink)]">{para}</p>
          ))}
          <Link to="/tips" className="mt-6 inline-flex items-center gap-1.5 text-sm text-[var(--ink)] hover:text-[#49c48c]">
            <ArrowRight className="h-4 w-4" />
            كل النصائح
          </Link>
        </div>
      </article>
    </div>
  );
}
