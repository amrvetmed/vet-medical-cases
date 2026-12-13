import { LifeBuoy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { SupportForm } from '@/components/SupportForm';

export function Support() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-10 md:py-14 bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="bg-white/10 text-white mb-3">الدعم</Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">كلّمنا</h1>
            <p className="text-white/80 leading-relaxed">
              سؤال عن حالة، ملاحظة على محتوى، أو اقتراح إضافة — اكتب رسالتك هنا.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-[var(--surface)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="border-[var(--line)]">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <LifeBuoy className="w-5 h-5 text-[#49c48c]" />
                  <h2 className="font-bold text-[var(--ink)]">رسالة للدعم</h2>
                </div>
                <SupportForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
