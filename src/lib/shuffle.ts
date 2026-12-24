// ترتيب الاختيارات في الامتحان وفي بنك الأسئلة.
//
// الاختيار الصح كان دايمًا الأول في بيانات الامتحانات، فلو الصفحة عرضت
// الاختيارات بترتيبها يبقى الجواب ظاهر من غير ما حد يفكر. الترتيب هنا بيتحسب
// وقت العرض، مش مخزّن في البيانات: نفس السؤال يطلع بترتيب مختلف في محاولة
// تانية، والترتيب ثابت جوه المحاولة الواحدة عشان إجابات اللي بيجاوب
// ما تتلخبطش وهو في نص الامتحان.

// hash بسيط (fnv-1a) لتحويل نص لبذرة رقم.
function hash32(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// xorshift32: مولّد أرقام ثابت النتيجة لنفس البذرة.
function rng(seed: number): () => number {
  let x = seed || 1;
  return () => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 4294967296;
  };
}

// بيرجع ترتيب الاختيارات: العنصر i في الناتج هو رقم الاختيار الأصلي اللي
// بيتعرض في المكان i.
export function seededOrder(seed: string, key: string, count: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  const next = rng(hash32(`${seed}:${key}`));
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    const t = order[i];
    order[i] = order[j];
    order[j] = t;
  }
  return order;
}

export function newSeed(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
