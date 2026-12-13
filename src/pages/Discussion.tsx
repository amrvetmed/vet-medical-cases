import { Badge } from '@/components/ui/badge';
import { DiscussionBoard } from '@/components/DiscussionBoard';

export function Discussion() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-10 md:py-14 bg-[var(--brand)] text-white">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="bg-white/10 text-white mb-3">النقاش العام</Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">مناقشة الحالات</h1>
            <p className="text-white/80 leading-relaxed">
              افتح موضوع، اسأل عن حالة، أو شارك خبرتك مع زمايلك. مفيش حساب مطلوب.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-[var(--page)]">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <DiscussionBoard />
          </div>
        </div>
      </section>
    </div>
  );
}
