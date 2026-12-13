import type { ContentImage } from '@/types';

// صورة الحالة أو المقال. المقاس بيتكتب في الصفحة عشان المتصفح يحجز مكانها
// من الأول ومايحصلش قفزة في التصميم، والتحميل بيتأجل لحد ما تنزل لها.
// تحت الصورة: وصفها، ومين صاحبها، وبأي ترخيص، ومنين — كل ده في شرائح منفصلة
// عشان الأسماء اللاتينية ما تختلطش بترتيب السطر العربي.
const chip = 'inline-flex items-center rounded border border-[var(--line)] bg-[var(--surface-2)] px-1.5 py-0.5';

export function ContentFigure({ image }: { image: ContentImage }) {
  const src = `${import.meta.env.BASE_URL}${image.src.replace(/^\/+/, '')}`;
  const isPhoto = image.kind === 'photo';
  return (
    <figure className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-sm">
      <img
        src={src}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        alt={image.alt}
        className="w-full h-auto"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      />
      <figcaption className="px-3 py-2.5 text-xs text-[var(--muted-ink)]" dir="rtl" style={{ textAlign: 'start' }}>
        <div className="flex flex-wrap items-center gap-1.5" style={{ marginBottom: '0.375rem' }}>
          <span className="rounded bg-[var(--tint)] px-1.5 py-0.5 text-[#3f9c74]">
            {isPhoto ? 'صورة' : 'رسم توضيحي'}
          </span>
          {isPhoto && image.credit ? (
            <span className={chip}>
              <span dir="ltr">{image.credit}</span>
            </span>
          ) : null}
          {isPhoto && image.licence ? (
            image.licenceUrl ? (
              <a
                href={image.licenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${chip} text-[#49c48c] hover:underline`}
              >
                <span dir="ltr">{image.licence}</span>
              </a>
            ) : (
              <span className={chip}>
                <span dir="ltr">{image.licence}</span>
              </span>
            )
          ) : null}
          {isPhoto && image.sourceUrl ? (
            <a
              href={image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${chip} text-[#49c48c] hover:underline`}
            >
              المصدر
            </a>
          ) : null}
          {!isPhoto ? <span className={chip}>إعداد فريق VetMed</span> : null}
        </div>
        <p style={{ margin: 0, textAlign: 'start' }}>{image.caption}</p>
      </figcaption>
    </figure>
  );
}
