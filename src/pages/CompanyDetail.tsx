import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Building2, ExternalLink, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { companies } from '@/data/companies';

export function CompanyDetail() {
  const { id } = useParams();
  const company = companies.find((item) => item.id === id);

  if (!company) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container-custom mx-auto px-4 text-center">
          <Building2 className="w-16 h-16 text-[#49c48c] mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-[var(--ink)] mb-3">الشركة غير موجودة</h1>
          <p className="text-[var(--muted-ink)] mb-6">يمكن اللينك قديم أو الشركة اتشالت.</p>
          <Link to="/companies" className="text-[#49c48c] font-medium hover:text-[#3db37d]">
            رجوع لكل الشركات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-[var(--brand)] text-white py-12 md:py-16">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/companies"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6"
          >
            <ArrowRight className="w-4 h-4" />
            كل الشركات
          </Link>
          <div className="flex items-center gap-4 mb-4">
            {company.logo ? (
              <img
                src={company.logo}
                alt={company.name}
                className="w-16 h-16 rounded-xl object-contain bg-[var(--surface)] p-1"
              />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-2xl font-bold">
                {company.name.trim().charAt(0)}
              </div>
            )}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{company.name}</h1>
              <p className="text-white/80" dir="ltr">
                {company.nameEn}
              </p>
            </div>
          </div>
          <Badge className="bg-white/10 text-white">{company.typeAr}</Badge>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-[var(--surface)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-[var(--ink)] mb-4">المنتجات</h2>
              {company.products.length > 0 ? (
                <div className="space-y-4">
                  {company.products.map((product, index) => (
                    <Card key={`${product.name}-${index}`} className="border-[var(--line)]">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3">
                          <Package className="w-5 h-5 text-[#49c48c] mt-1 shrink-0" />
                          <div>
                            <h3 className="font-semibold text-[var(--ink)]">{product.name}</h3>
                            {product.nameEn ? (
                              <p className="text-xs text-[var(--muted-ink)] mb-1" dir="ltr">
                                {product.nameEn}
                              </p>
                            ) : null}
                            <p className="text-sm text-[var(--muted-ink)] leading-relaxed">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--page)] p-8 text-center text-[var(--muted-ink)]">
                  مفيش منتجات مضافة للشركة دي لحد الآن.
                </div>
              )}
            </div>

            <aside>
              <Card className="border-[var(--line)] bg-[var(--page)]">
                <CardContent className="p-6">
                  <h2 className="font-bold text-[var(--ink)] mb-3">عن الشركة</h2>
                  <p className="text-sm text-[var(--muted-ink)] leading-relaxed mb-4">{company.description}</p>
                  {company.descriptionEn ? (
                    <p className="text-sm text-[var(--muted-ink)] leading-relaxed mb-4" dir="ltr">
                      {company.descriptionEn}
                    </p>
                  ) : null}
                  {company.website ? (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#49c48c] hover:text-[#3db37d] font-medium text-sm mb-3"
                    >
                      موقع الشركة
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : null}
                  {company.contact ? (
                    <p className="text-sm text-[var(--muted-ink)] mt-2">للتواصل: {company.contact}</p>
                  ) : null}
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
