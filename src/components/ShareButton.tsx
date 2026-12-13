import { useEffect, useState } from 'react';
import { Check, Share2 } from 'lucide-react';

// زرار المشاركة: بيستخدم مشاركة الموبايل الأصلية (Web Share API) لو موجودة،
// ولو مش موجودة بينسخ الرابط. الرابط نفسه هو اللي بيتشارك، والمعاينة في واتساب
// بتيجي من وسوم Open Graph اللي في الـ HTML بتاع كل صفحة.
type Props = {
  title: string;
  text?: string;
  // المسار من غير الـ base، مثال: cases/12
  path: string;
  tone?: 'light' | 'dark';
};

export function ShareButton({ title, text, path, tone = 'light' }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const share = async () => {
    const base = `${window.location.origin}${import.meta.env.BASE_URL}`.replace(/\/+$/, '/');
    const url = `${base}${path.replace(/^\/+/, '')}/`;
    const payload = { title, text: text ?? title, url };
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch {
        // المستخدم قفل نافذة المشاركة: مفيش حاجة تتعمل
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('انسخ الرابط وابعته', url);
    }
  };

  const light = tone === 'light';
  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
        light
          ? 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[#49c48c]'
          : 'border-white/25 text-white hover:bg-white/15'
      }`}
    >
      {copied ? <Check className="h-4 w-4 text-[#49c48c]" /> : <Share2 className="h-4 w-4" />}
      {copied ? 'الرابط اتنسخ' : 'شارك'}
    </button>
  );
}
