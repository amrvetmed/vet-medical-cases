import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, BookOpen, Clock, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { NewBadge } from '@/components/NewBadge';
import { isNew } from '@/lib/new-content';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// المقالات من ملف البيانات، والتصنيفات بتتحسب منه مش مكتوبة بالإيد
import { articles } from '@/data/articles';

const articleCategories = [
  { value: 'all', label: 'جميع التصنيفات' },
  ...Array.from(new Set(articles.map((a) => a.category))).map((c) => ({ value: c, label: c })),
];

export function Articles() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [searchQuery, selectedCategory]);

  const query = searchQuery.trim().toLowerCase();
  const filteredArticles = articles.filter((article) => {
    const matchesQuery =
      query === '' ||
      [article.title, article.titleEn, article.excerpt, article.category, article.sourceJournal, article.author]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(query));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const featuredArticle = articles[0];
  const showFeatured = !query && selectedCategory === 'all' && featuredArticle;

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto reveal">
            <Badge className="bg-[var(--surface)]/10 text-white mb-4">المقالات التعليمية</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">مقالات تعليمية في الطب البيطري</h1>
            <p className="text-lg text-white/80 leading-relaxed">
              ملخصات مكتوبة بأسلوبنا من مقالات منشورة في مجلات بيطرية عالمية، وكل مقال تحته مصدره
              ولينكه.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-ink)]" />
              <Input
                placeholder="البحث في المقالات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-[220px] border-[var(--line)]">
                <SelectValue placeholder="التصنيف" />
              </SelectTrigger>
              <SelectContent>
                {articleCategories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(searchQuery || selectedCategory !== 'all') && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="border-[var(--line)] text-[var(--muted-ink)]"
              >
                إعادة ضبط
              </Button>
            )}
          </div>
          <div className="mt-4 text-sm text-[var(--muted-ink)]">تم العثور على {filteredArticles.length} مقال</div>
        </div>
      </section>

      {showFeatured && (
        <section className="section-padding bg-[var(--page)]">
          <div className="container-custom mx-auto">
            <div className="mb-6">
              <Badge className="bg-[var(--tint)] text-[var(--ink)]">مقال مميز</Badge>
            </div>
            <Card className="overflow-hidden border-0 shadow-xl">
              {/* الكارت المميز كله لينك واحد */}
              <Link
                to={`/articles/${featuredArticle.id}`}
                aria-label={featuredArticle.title}
                className="block h-full rounded-xl transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
              >
              <CardContent className="p-8 lg:p-12">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <Badge className="bg-[#49c48c] text-white">{featuredArticle.category}</Badge>
                  <span className="text-sm text-[var(--muted-ink)]">{featuredArticle.date}</span>
                  <span className="text-sm text-[var(--muted-ink)]">{featuredArticle.sourceJournal}</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-[var(--ink)] mb-2">
                  {featuredArticle.title}
                </h2>
                <p className="text-[var(--muted-ink)] mb-4" dir="ltr">
                  {featuredArticle.titleEn}
                </p>
                <p className="text-[var(--muted-ink)] mb-6 leading-relaxed text-left" dir="ltr">{featuredArticle.excerpt}</p>
                <div className="flex flex-wrap items-center gap-5 mb-6 text-sm text-[var(--muted-ink)]">
                  <span className="inline-flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span dir="ltr" className="line-clamp-1">
                      {featuredArticle.author}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredArticle.readMinutes ?? 4} دقائق قراءة
                  </span>
                </div>
                <span className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white">
                  قراءة المقال
                  <ChevronLeft className="w-4 h-4" />
                </span>
              </CardContent>
              </Link>
            </Card>
          </div>
        </section>
      )}

      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto">
          <div className="mb-8">
            <Badge className="bg-[var(--tint)] text-[var(--ink)]">جميع المقالات</Badge>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Link key={article.id} to={`/articles/${article.id}`}>
                  <Card className="card-hover border-[var(--line)] h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        {isNew('article', article.id) && <NewBadge />}
                        <Badge variant="outline" className="text-[#49c48c] border-[#49c48c]">
                          {article.category}
                        </Badge>
                        <span className="text-xs text-[var(--muted-ink)]" dir="ltr">{article.date}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[var(--ink)] mb-2 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[var(--muted-ink)] mb-3 line-clamp-2" dir="ltr">
                        {article.titleEn}
                      </p>
                      <p className="text-[var(--muted-ink)] text-sm mb-4 line-clamp-3 text-left" dir="ltr">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[var(--muted-ink)] line-clamp-1" dir="ltr">
                          {article.sourceJournal}
                        </span>
                        <span className="text-[#49c48c] text-sm font-medium inline-flex items-center gap-1">
                          قراءة
                          <ChevronLeft className="w-4 h-4" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[var(--page)] rounded-2xl border border-dashed border-[var(--line)]">
              <BookOpen className="w-16 h-16 text-[#49c48c] mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-[var(--ink)] mb-2">مفيش نتائج مطابقة</h3>
              <p className="text-[var(--muted-ink)]">جرّب كلمة تانية أو اختار تصنيف مختلف.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-[var(--page)]">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">التصنيفات</Badge>
            <h2 className="text-3xl font-bold text-[var(--ink)] mb-4">تصفح المقالات حسب التصنيف</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {articleCategories.slice(1).map((cat) => (
              <button key={cat.value} onClick={() => setSelectedCategory(cat.value)} className="text-right">
                <Card className="card-hover border-[var(--line)] h-full">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="w-8 h-8 text-[#49c48c] mx-auto mb-3" />
                    <h3 className="font-semibold text-[var(--ink)]">{cat.label}</h3>
                    <p className="text-sm text-[#49c48c] mt-2">
                      {articles.filter((a) => a.category === cat.value).length} مقال
                    </p>
                  </CardContent>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
