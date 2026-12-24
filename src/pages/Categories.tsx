import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Stethoscope, Bone, Sparkles, Activity, Zap, Ear, Heart, Brain, Eye, Dog, Cat, Bird, Rabbit, Squirrel, PawPrint, Footprints, Droplets, Droplet, Baby, Wind, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

// استورد بياناتك هنا
import { veterinaryCases, bodySystems, categories, difficultyLevels } from '@/data/cases';
import { animalTypes } from '@/lib/animals';


const countBy = (pick: (c: (typeof veterinaryCases)[number]) => boolean) => veterinaryCases.filter(pick).length;

// أيقونات من نفس مجموعة الأيقونات اللي الموقع بيستخدمها، بنفس الحجم والوزن.
// المجموعة فيها أيقونات لكلب وقطة وطير وأرنب وسنجاب، ومفيش أيقونة مخصوصة للحيوانات
// الكبيرة (بقر، جاموس، أغنام، ماعز، جمال)، فبتاخد علامة حوافر، والحصان بصمة حوافر.
const animalIcons: Record<string, LucideIcon> = {
  dog: Dog,
  cat: Cat,
  cattle: PawPrint,
  buffalo: PawPrint,
  sheep: PawPrint,
  goat: PawPrint,
  horse: Footprints,
  camel: PawPrint,
  bird: Bird,
  rabbit: Rabbit,
  exotic: Squirrel,
  other: PawPrint,
};

const systemIcons: Record<string, LucideIcon> = {
  'Urinary System': Droplets,
  'Musculoskeletal System': Bone,
  'Integumentary System': Sparkles,
  'Digestive System': Stethoscope,
  'Endocrine System': Zap,
  'Auditory System': Ear,
  'Reproductive System': Baby,
  'Respiratory System': Wind,
  'Cardiovascular System': Heart,
  'Nervous System': Brain,
  'Ocular System': Eye,
  'Haemopoietic System': Droplet,
};

const systemDescriptions: Record<string, string> = {
  'Urinary System': 'أمراض الكلى والمثانة والمسالك البولية',
  'Musculoskeletal System': 'عظام، مفاصل، عضلات، وأربطة',
  'Integumentary System': 'جلد، فراء، ومشاكل الأظافر',
  'Digestive System': 'معدة، أمعاء، كبد، وبنكرياس',
  'Endocrine System': 'غدد صماء وهرمونات',
  'Auditory System': 'أذن، أنف، وحنجرة',
  'Reproductive System': 'تكاثر، حمل، وولادة',
  'Respiratory System': 'رئة ومجاري تنفسية',
  'Cardiovascular System': 'قلب وأوعية دموية',
  'Nervous System': 'دماغ، نخاع شوكي، وأعصاب',
  'Ocular System': 'عيون ومشاكل الرؤية',
  'Haemopoietic System': 'دم، طحال، وعقد لمفاوية',
};

const levelMeta: Record<string, { description: string; color: string }> = {
  beginner: { description: 'حالات مناسبة للطلاب في بداية التدريب', color: 'bg-green-100 text-green-700' },
  intermediate: { description: 'حالات تتطلب بعض الخبرة السريرية', color: 'bg-yellow-100 text-yellow-700' },
  advanced: { description: 'حالات معقدة للأطباء ذوي الخبرة', color: 'bg-red-100 text-red-700' },
};

// كل الأرقام هنا محسوبة من الحالات نفسها، فبتزيد وتنقص لوحدها
const animalCards = animalTypes
  .filter((a) => a.value !== 'all')
  .map((a) => ({
    name: a.label,
    nameEn: a.labelEn,
    icon: animalIcons[a.value] ?? PawPrint,
    count: countBy((c) => c.animalType === a.value),
  }));

const systemCategories = bodySystems
  .filter((s) => s.value !== 'all')
  .map((s, index) => ({
    id: String(index + 1),
    name: s.label,
    nameEn: s.labelEn,
    description: systemDescriptions[s.value] ?? '',
    icon: systemIcons[s.value] ?? Stethoscope,
    count: countBy((c) => c.system === s.value),
  }));

const diseaseCategories = categories.map((c) => ({
  id: c.id,
  name: c.name,
  nameEn: c.nameEn,
  description: c.description,
  count: countBy((v) => v.category === c.name),
}));

const levelCards = difficultyLevels
  .filter((l) => l.value !== 'all')
  .map((l) => ({
    level: l.label,
    levelEn: l.labelEn,
    description: levelMeta[l.value]?.description ?? '',
    color: levelMeta[l.value]?.color ?? 'bg-gray-100 text-gray-700',
    count: countBy((c) => c.difficulty === l.value),
  }));



export function Categories() {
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

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto reveal">
            <Badge className="bg-white/10 text-white mb-4">التصنيفات</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              تصفح الحالات حسب التصنيف
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              استكشف الحالات البيطرية من خلال التصنيفات المختلفة: نوع الحيوان،
              الجهاز العضوي، أو نوع المرض
            </p>
          </div>
        </div>
      </section>

      {/* Animal Types */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto">
          <div className="mb-12 reveal">
            <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">نوع الحيوان</Badge>
            <h2 className="text-3xl font-bold text-[var(--ink)]">
              تصفح حسب نوع الحيوان
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {animalCards.map((animal, index) => (
              <Link
                key={index}
                to="/cases"
                className="reveal group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Card className="card-hover border-[var(--line)] h-full">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-3">
                      <animal.icon className="w-8 h-8 text-[#49c48c]" />
                    </div>
                    <h3 className="font-semibold text-[var(--ink)] mb-1">{animal.name}</h3>
                    <p className="text-xs text-[var(--muted-ink)]">{animal.nameEn}</p>
                    <p className="text-sm text-[#49c48c] mt-2">{animal.count} حالة</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Body Systems */}
      <section className="section-padding bg-[var(--page)]">
        <div className="container-custom mx-auto">
          <div className="mb-12 reveal">
            <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">الأجهزة العضوية</Badge>
            <h2 className="text-3xl font-bold text-[var(--ink)]">
              تصفح حسب الجهاز العضوي
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {systemCategories.map((system, index) => (
              <Link
                key={system.id}
                to="/cases"
                className="reveal group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Card className="card-hover border-[var(--line)] h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[var(--tint)] flex items-center justify-center flex-shrink-0">
                        <system.icon className="w-7 h-7 text-[#49c48c]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-[var(--ink)] mb-1">
                          {system.name}
                        </h3>
                        <p className="text-xs text-[var(--muted-ink)] mb-2">
                          {system.nameEn}
                        </p>
                        <p className="text-sm text-[var(--muted-ink)]">
                          {system.description}
                        </p>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-sm text-[#49c48c]">
                            {system.count} حالة
                          </span>
                          <ChevronLeft className="w-5 h-5 text-[#49c48c] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Disease Categories */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto">
          <div className="mb-12 reveal">
            <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">نوع المرض</Badge>
            <h2 className="text-3xl font-bold text-[var(--ink)]">
              تصفح حسب نوع المرض
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diseaseCategories.map((disease, index) => (
              <Link
                key={disease.id}
                to="/cases"
                className="reveal group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Card className="card-hover border-[var(--line)] h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-[var(--ink)]">
                        {disease.name}
                      </h3>
                      <Badge variant="outline" className="text-[#49c48c] border-[#49c48c]">
                        {disease.count}
                      </Badge>
                    </div>
                    <p className="text-xs text-[var(--muted-ink)] mb-2">{disease.nameEn}</p>
                    <p className="text-sm text-[var(--muted-ink)]">{disease.description}</p>
                    <div className="flex items-center gap-2 mt-4 text-[#49c48c]">
                      <span className="text-sm">عرض الحالات</span>
                      <ChevronLeft className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Difficulty Levels */}
      <section className="section-padding bg-[var(--page)]">
        <div className="container-custom mx-auto">
          <div className="mb-12 reveal">
            <Badge className="bg-[var(--tint)] text-[var(--ink)] mb-4">مستوى الصعوبة</Badge>
            <h2 className="text-3xl font-bold text-[var(--ink)]">
              تصفح حسب مستوى الصعوبة
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {levelCards.map((item, index) => (
              <Link
                key={index}
                to="/cases"
                className="reveal group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card className="card-hover border-[var(--line)] h-full">
                  <CardContent className="p-6 text-center">
                    <Badge className={`${item.color} mb-4 text-lg px-4 py-1`}>
                      {item.level}
                    </Badge>
                    <p className="text-xs text-[var(--muted-ink)] mb-4">{item.levelEn}</p>
                    <p className="text-[var(--ink)] mb-4">{item.description}</p>
                    <p className="text-2xl font-bold text-[#49c48c]">{item.count}</p>
                    <p className="text-sm text-[var(--muted-ink)]">حالة</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
