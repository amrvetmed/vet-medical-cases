// تحدي اليوم: نفس الاختيار اللي بيتبعت في الإشعار، محسوب من تاريخ اليوم
// بتوقيت القاهرة بنفس الطريقة اللي في scripts/daily-payload.mjs، عشان
// اللي يفتح التطبيق يلاقي نفس الحالة اللي جاتله في الإشعار.

const SPECIES = ['cattle', 'horses', 'donkeys', 'sheep-goats', 'camels', 'pets', 'poultry', 'rabbits', 'wildlife'];
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const PLAYED_KEY = 'vetmed:played-day:v1';
const CACHE_KEY = 'vetmed:daily-challenge:v1';

export type DailyChallenge = {
  id: string;
  species: string;
  speciesAr: string;
  titleAr: string;
  animalAr: string;
  date: string;
};

export function cairoToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function hash32(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function dayNumber(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

type ChallengeFile = {
  speciesAr: string;
  challenges: { id: string; titleAr: string; animalAr: string }[];
};

// بيقرا ملفات التحديات كلها ويرتبها بنفس ترتيب السكربت (بالـ id كنص)،
// وبعدين يختار واحد بالمعادلة. النتيجة بتتحفظ على الجهاز عشان تشتغل من غير نت.
export async function loadDailyChallenge(date = cairoToday()): Promise<DailyChallenge | null> {
  try {
    const files = await Promise.all(
      SPECIES.map((s) =>
        fetch(`${BASE}data/challenges/${s}.json`, { cache: 'no-store' })
          .then((r) => (r.ok ? (r.json() as Promise<ChallengeFile>) : null))
          .catch(() => null),
      ),
    );
    const all: { id: string; species: string; speciesAr: string; titleAr: string; animalAr: string }[] = [];
    files.forEach((f, i) => {
      if (!f) return;
      for (const ch of f.challenges) {
        all.push({ id: ch.id, species: SPECIES[i], speciesAr: f.speciesAr, titleAr: ch.titleAr, animalAr: ch.animalAr });
      }
    });
    if (!all.length) throw new Error('no challenges');
    all.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const pick = all[(dayNumber(date) + hash32(date)) % all.length];
    const daily: DailyChallenge = { ...pick, date };
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(daily));
    } catch {
      /* التخزين ممكن يكون مقفول، بنكمل عادي */
    }
    return daily;
  } catch {
    // من غير نت: بنستخدم آخر تحدي محفوظ لو كان لنفس اليوم.
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const cached = JSON.parse(raw) as DailyChallenge;
      return cached.date === date ? cached : null;
    } catch {
      return null;
    }
  }
}

// «اتلعبت النهاردة»: تاريخ اليوم بس، مفيش إجابات ولا نتايج ولا سجل.
export function playedToday(date = cairoToday()): boolean {
  try {
    return window.localStorage.getItem(PLAYED_KEY) === date;
  } catch {
    return false;
  }
}

export function markPlayedToday(date = cairoToday()): void {
  try {
    window.localStorage.setItem(PLAYED_KEY, date);
  } catch {
    /* لو التخزين مقفول، الإشعار هيفضل ممكن ييجي، ومفيش ضرر */
  }
}
