import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ChevronLeft, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { companies, companyTypes } from '@/data/companies';

export function Companies() {
  const [activeType, setActiveType] = useState<'all' | (typeof companyTypes)[number]['value']>('all');

  const filtered =
    activeType === 'all' ? companies : companies.filter((company) => company.type === activeType);

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-white/10 text-white mb-4">دليل الشركات</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">شركات الأعلاف والأدوية</h1>
            <p className="text-lg text-white/80 leading-relaxed">
              دليل شركات الأعلاف والأدوية والمستلزمات البيطرية، وكل شركة بصفحة فيها منتجاتها.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveType('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeType === 'all'
                  ? 'bg-[var(--brand)] text-white'
                  : 'bg-[var(--tint)] text-[var(--ink)] hover:bg-[#e0f2e8]'
              }`}
            >
              الكل ({companies.length})
            </button>
            {companyTypes.map((type) => {
              const count = companies.filter((company) => company.type === type.value).length;
              return (
                <button
                  key={type.value}
                  onClick={() => setActiveType(type.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeType === type.value
                      ? 'bg-[var(--brand)] text-white'
                      : 'bg-[var(--tint)] text-[var(--ink)] hover:bg-[#e0f2e8]'
                  }`}
                >
                  {type.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--surface)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((company) => (
                <Card key={company.id} className="card-hover border-[var(--line)] h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {company.logo ? (
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="w-12 h-12 rounded-lg object-contain bg-[var(--page)]"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-[var(--tint)] text-[var(--ink)] flex items-center justify-center font-bold">
                          {company.name.trim().charAt(0)}
                        </div>
                      )}
                      <div>
                        <h2 className="font-bold text-[var(--ink)]">{company.name}</h2>
                        <p className="text-xs text-[var(--muted-ink)]" dir="ltr">
                          {company.nameEn}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[#49c48c] border-[#49c48c] mb-3">
                      {company.typeAr}
                    </Badge>
                    <p className="text-sm text-[var(--muted-ink)] mb-4 line-clamp-3">{company.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[var(--muted-ink)] inline-flex items-center gap-1">
                        <Package className="w-4 h-4" />
                        {company.products.length} منتج
                      </span>
                      <Link
                        to={`/companies/${company.id}`}
                        className="text-[#49c48c] hover:text-[#3db37d] text-sm font-medium inline-flex items-center gap-1"
                      >
                        تفاصيل
                        <ChevronLeft className="w-4 h-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[var(--page)] rounded-2xl border border-dashed border-[var(--line)]">
              <Building2 className="w-16 h-16 text-[#49c48c] mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-[var(--ink)] mb-2">
                {activeType === 'all' ? 'القسم بيتجهز' : 'مفيش شركات في النوع ده'}
              </h3>
              <p className="text-[var(--muted-ink)] max-w-xl mx-auto leading-relaxed">
                {activeType === 'all'
                  ? 'مفيش شركات مضافة لحد الآن. أول ما تتضاف شركة حقيقية ببياناتها ومنتجاتها هتظهر هنا.'
                  : 'جرّب نوع تاني، أو اختار «الكل».'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
