import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, ExternalLink, FileText, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ContentFigure } from '@/components/ContentFigure';
import { Card, CardContent } from '@/components/ui/card';
import { articles } from '@/data/articles';
import { ShareButton } from '@/components/ShareButton';

export function ArticleDetail() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto px-4 text-center">
          <BookOpen className="w-16 h-16 text-[#49c48c] mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-[var(--ink)] mb-3">المقال غير موجود</h1>
          <p className="text-[var(--muted-ink)] mb-6">يمكن اللينك قديم أو المقال اتشال.</p>
          <Link to="/articles" className="text-[#49c48c] font-medium hover:text-[#3db37d]">
            رجوع لكل المقالات
          </Link>
        </div>
      </div>
    );
  }

  const others = articles.filter((a) => a.id !== article.id).slice(0, 3);
  const paragraphs = article.content.split('\n\n').filter((p) => p.trim() !== '');

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-[var(--brand)] text-white py-12 md:py-16">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6"
          >
            <ArrowRight className="w-4 h-4" />
            كل المقالات
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge className="bg-white/10 text-white">{article.category}</Badge>
            <span className="inline-flex items-center gap-1 text-sm text-white/70">
              <Calendar className="w-4 h-4" />
              <span dir="ltr">{article.date}</span>
            </span>
            {article.readMinutes ? (
              <span className="text-sm text-white/70">{article.readMinutes} دقائق قراءة</span>
            ) : null}
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-snug mb-3">{article.title}</h1>
          <p className="text-base md:text-lg text-white/80 leading-relaxed" dir="ltr">
            {article.titleEn}
          </p>
          <div className="mt-5">
            <ShareButton
              tone="dark"
              title={`${article.title} | VetMed`}
              text={`${article.title} — مقال على VetMed`}
              path={`articles/${article.id}`}
            />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-[var(--surface)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <article className="lg:col-span-2">
              <div className="text-[17px] text-[var(--ink)] leading-8 text-left" dir="ltr">
                {paragraphs.map((p, i) => (
                  <div key={i}>
                    <p className="mb-5">{p}</p>
                    {i === 0 && article.heroImage ? (
                      <div className="mb-6">
                        <ContentFigure image={article.heroImage} />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-[var(--tint)] border border-[#d8ecdf] p-5 text-sm text-[var(--ink)] leading-relaxed">
                دي صفحة تعليمية: ملخص مكتوب بأسلوبنا من المقال المنشور، مش المقال الأصلي، ومش
                بديل عن قراءة النص الكامل، ومش نصيحة طبية.
              </div>
            </article>

            <aside className="lg:col-span-1">
              <Card className="border-[var(--line)] bg-[var(--page)] sticky top-24">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-[#49c48c]" />
                    <h2 className="font-bold text-[var(--ink)]">المصدر المنشور</h2>
                  </div>
                  <p className="font-semibold text-[var(--ink)] leading-relaxed mb-2" dir="ltr">
                    {article.sourceTitle}
                  </p>
                  {article.sourceAuthors ? (
                    <p className="text-sm text-[var(--muted-ink)] mb-2" dir="ltr">
                      {article.sourceAuthors}
                    </p>
                  ) : null}
                  <p className="text-sm text-[var(--muted-ink)] mb-2" dir="ltr">
                    {article.sourceJournal} · {article.sourceYear}
                  </p>
                  {article.sourceDoi ? (
                    <p className="text-xs text-[var(--muted-ink)] mb-4 break-all" dir="ltr">
                      DOI: {article.sourceDoi}
                    </p>
                  ) : null}
                  <a
                    href={article.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#49c48c] hover:text-[#3db37d] font-medium text-sm"
                  >
                    قراءة المقال الأصلي
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <div className="mt-5 pt-4 border-t border-[var(--line)] flex items-center gap-2 text-sm text-[var(--muted-ink)]">
                    <User className="w-4 h-4" />
                    <span dir="ltr" className="line-clamp-2">
                      {article.author}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>

          {others.length > 0 ? (
            <div className="mt-14">
              <h2 className="text-xl font-bold text-[var(--ink)] mb-5">مقالات تانية</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {others.map((a) => (
                  <Link key={a.id} to={`/articles/${a.id}`}>
                    <Card className="card-hover border-[var(--line)] h-full">
                      <CardContent className="p-5">
                        <Badge variant="outline" className="text-[#49c48c] border-[#49c48c] mb-3">
                          {a.category}
                        </Badge>
                        <h3 className="font-semibold text-[var(--ink)] mb-2 line-clamp-2">{a.title}</h3>
                        <p className="text-sm text-[var(--muted-ink)] line-clamp-2" dir="ltr">
                          {a.titleEn}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
