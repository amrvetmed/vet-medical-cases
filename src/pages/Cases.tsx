import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, ChevronLeft, Stethoscope, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { NewBadge } from '@/components/NewBadge';
import { isNew } from '@/lib/new-content';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { veterinaryCases, difficultyLevels, bodySystems } from '@/data/cases';
import { animalTypes } from '@/lib/animals';
import { SIGN_CAVEAT, caseById, groupedTerms, termById, termCount } from '@/lib/signs';

export function Cases() {
  // الفلاتر عايشة في العنوان نفسه (‎?animal=cattle&system=...‎) مش في حالة
  // الصفحة بس: كده الرجوع من حالة لدول تاني بيرجّع نفس القايمة المفلترة.
  const [params, setParams] = useSearchParams();
  const searchQuery = params.get('q') ?? '';
  const selectedAnimal = params.get('animal') ?? 'all';
  const selectedDifficulty = params.get('level') ?? 'all';
  const selectedSystem = params.get('system') ?? 'all';
  const selectedSign = params.get('sign') ?? '';
  const signTerm = selectedSign ? termById(selectedSign) : undefined;
  const signGroups = useMemo(() => groupedTerms(), []);
  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const setSearchQuery = (value: string) => setFilter('q', value);
  const setSelectedAnimal = (value: string) => setFilter('animal', value);
  const setSelectedDifficulty = (value: string) => setFilter('level', value);
  const setSelectedSystem = (value: string) => setFilter('system', value);
  const setSelectedSign = (value: string) => setFilter('sign', value);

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

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const filteredCases = useMemo(() => {
    let filtered = veterinaryCases;

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      // Search everything a visitor can see on the card. Body fields are optional
      // (Arabic ones may be absent), so nothing here may be assumed present.
      filtered = filtered.filter((caseItem) =>
        [
          caseItem.title,
          caseItem.titleEn,
          caseItem.diagnosis,
          caseItem.diagnosisEn,
          caseItem.category,
          caseItem.categoryEn,
          caseItem.system,
          caseItem.systemEn,
          caseItem.animalTypeAr,
          caseItem.breed,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(q))
      );
    }

    if (selectedAnimal !== 'all') {
      filtered = filtered.filter((caseItem) => caseItem.animalType === selectedAnimal);
    }

    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter((caseItem) => caseItem.difficulty === selectedDifficulty);
    }

    if (selectedSystem !== 'all') {
      filtered = filtered.filter((caseItem) => caseItem.systemEn === selectedSystem);
    }

    if (selectedSign) {
      // فلتر العَرَض: الحالات اللي نصها بيسجّل العَرَض ده بس، واللي بدأت بيه
      // فوق اللي ذكرته في الآخر.
      const weight = (id: string) => {
        const c = caseById(id);
        const i = c ? c.signs.findIndex((line) => line.k.includes(selectedSign)) : -1;
        return i < 0 ? 0 : i === 0 ? 3 : i < 3 ? 2 : 1;
      };
      filtered = filtered.filter((caseItem) => weight(caseItem.id) > 0);
      filtered = [...filtered].sort((a, b) => weight(b.id) - weight(a.id));
    }

    return filtered;
  }, [searchQuery, selectedAnimal, selectedDifficulty, selectedSystem, selectedSign]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'مبتدئ';
      case 'intermediate':
        return 'متوسط';
      case 'advanced':
        return 'متقدم';
      default:
        return difficulty;
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto reveal">
            <Badge className="bg-[var(--surface)]/10 text-white mb-4">الحالات البيطرية</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              استكشف الحالات السريرية
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              مجموعة من الحالات البيطرية الحقيقية مع تفاصيل التشخيص والعلاج كما وردت في المصادر الأصلية،
              مصممة للطلاب والخريجين
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-ink)]" />
              <Input
                placeholder="البحث في الحالات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 border-[var(--line)] focus:border-[#49c48c] focus:ring-[#49c48c]"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <Select value={selectedAnimal} onValueChange={setSelectedAnimal}>
                <SelectTrigger className="w-full sm:w-[140px] border-[var(--line)]">
                  <Filter className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="نوع الحيوان" />
                </SelectTrigger>
                <SelectContent>
                  {animalTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedSystem} onValueChange={setSelectedSystem}>
                <SelectTrigger className="w-full sm:w-[160px] border-[var(--line)]">
                  <Stethoscope className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="الجهاز" />
                </SelectTrigger>
                <SelectContent>
                  {bodySystems.map((system) => (
                    <SelectItem key={system.value} value={system.value}>
                      {system.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={selectedSign || 'all'}
                onValueChange={(value) => setSelectedSign(value === 'all' ? '' : value)}
              >
                <SelectTrigger className="w-full sm:w-[170px] border-[var(--line)]">
                  <Stethoscope className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="العَرَض" />
                </SelectTrigger>
                <SelectContent className="max-h-[60vh]">
                  <SelectItem value="all">كل الأعراض</SelectItem>
                  {signGroups.map(({ group, terms }) => (
                    <SelectGroup key={group.id}>
                      <SelectLabel>{group.ar}</SelectLabel>
                      {terms.map((t) => (
                        <SelectItem key={t.id} value={t.id}>
                          {t.ar} ({termCount(t.id)})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="w-full sm:w-[140px] border-[var(--line)]">
                  <SelectValue placeholder="المستوى" />
                </SelectTrigger>
                <SelectContent>
                  {difficultyLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {(searchQuery ||
                selectedAnimal !== 'all' ||
                selectedDifficulty !== 'all' ||
                selectedSystem !== 'all' ||
                selectedSign) && (
                <Button
                  variant="outline"
                  onClick={() => setParams(new URLSearchParams(), { replace: true })}
                  className="border-[var(--line)] text-[var(--muted-ink)]"
                >
                  إعادة ضبط
                </Button>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[var(--muted-ink)]">
            {signTerm ? (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tint)] px-3 py-1 font-medium text-[var(--ink)]">
                  العَرَض: {signTerm.ar}
                  <button
                    type="button"
                    onClick={() => setSelectedSign('')}
                    aria-label="امسح فلتر العَرَض"
                    className="text-[var(--muted-ink)] hover:text-[var(--ink)]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
                <span>{filteredCases.length} حالة فيها العَرَض ده</span>
              </>
            ) : (
              <span>تم العثور على {filteredCases.length} حالة</span>
            )}
          </div>
          {signTerm && (
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--accent-ink)]">{SIGN_CAVEAT}</p>
          )}
        </div>
      </section>

      {/* Cases Grid */}
      <section className="section-padding bg-[var(--page)]">
        <div className="container-custom mx-auto">
          {filteredCases.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCases.map((caseItem, index) => (
                <Link
                  to={`/cases/${caseItem.id}`}
                  aria-label={caseItem.title}
                  className="block h-full rounded-xl transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49c48c]"
                >
                <Card
                  key={caseItem.id}
                  className="card-hover overflow-hidden border-0 shadow-lg bg-[var(--surface)]"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {caseItem.images.length > 0 && (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={caseItem.images[0]}
                        alt={caseItem.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      {isNew('case', caseItem.id) && <NewBadge />}
                      <Badge className="bg-[var(--brand)] text-white">
                        {caseItem.animalTypeAr}
                      </Badge>
                      <Badge className={getDifficultyColor(caseItem.difficulty)}>
                        {getDifficultyLabel(caseItem.difficulty)}
                      </Badge>
                      <Badge variant="outline" className="text-[#49c48c] border-[#49c48c]">
                        {caseItem.category}
                      </Badge>
                      <Badge variant="outline" className="text-[var(--ink)] border-[#06474a]">
                        {caseItem.system}
                      </Badge>
                      {caseItem.origin && (
                        <Badge variant="outline" className="text-[var(--muted-ink)] border-[var(--line)]">
                          {caseItem.origin === 'egypt' ? 'مصر' : 'دولي'}
                          {caseItem.sourceYear ? ` · ${caseItem.sourceYear}` : ''}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--ink)] mb-1 line-clamp-2">
                      {caseItem.title}
                    </h3>
                    <p className="text-sm text-[var(--muted-ink)] mb-2 line-clamp-2 text-right" dir="ltr">
                      {caseItem.titleEn}
                    </p>
                    <p className="text-[var(--muted-ink)] text-sm mb-2 text-left" dir="ltr">
                      {caseItem.diagnosisEn ?? caseItem.diagnosis}
                    </p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--line)]">
                      <div className="text-sm text-[var(--muted-ink)]">
                        <p>{caseItem.veterinarian}</p>
                        <p className="text-xs" dir="ltr">{caseItem.date}</p>
                      </div>
                      <span className="text-[#49c48c] text-sm font-medium inline-flex items-center gap-1">
                        عرض التفاصيل
                        <ChevronLeft className="w-4 h-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 rounded-full bg-[var(--tint)] flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-[#49c48c]" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--ink)] mb-2">
                {signTerm ? 'مفيش حالة بالعَرَض ده مع الفلاتر دي' : 'لا توجد نتائج'}
              </h3>
              <p className="text-[var(--muted-ink)]">
                {signTerm
                  ? `مفيش حالة منشورة نصها بيسجّل «${signTerm.ar}» مع باقي الفلاتر. جرّب تمسح باقي الفلاتر، أو تشوف عَرَض تاني.`
                  : 'لم نجد أي حالات تطابق معايير البحث. جرب تعديل الفلاتر.'}
              </p>
              {signTerm && (
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const next = new URLSearchParams();
                      next.set('sign', selectedSign);
                      setParams(next, { replace: true });
                    }}
                    className="border-[var(--line)]"
                  >
                    امسح باقي الفلاتر
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setParams(new URLSearchParams(), { replace: true })}
                    className="text-[var(--muted-ink)]"
                  >
                    امسح العَرَض
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
