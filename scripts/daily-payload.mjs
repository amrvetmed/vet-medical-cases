// حمولة إشعار اليوم: حالة واحدة، بتتغير كل يوم بشكل ثابت.
//
// الاختيار مش عشوائي كل مرة: بيتحسب من تاريخ اليوم (بتوقيت القاهرة)، فلو
// التشغيل اتعاد في نفس اليوم يطلع نفس العنصر، ومحدش بياخد إشعارين مختلفين
// في يوم واحد. الاختيار من الحالات المصرية بس، في الأبقار والجاموس والخيول
// والدواجن، وبالترتيب ده. مفيش حالة أجنبية في التحدي اليومي خالص: لو الحالات
// المصرية خلصت بيتعاد منها بدل ما ينزل لحالة من بره. الفهرس بيتحرك مع التاريخ
// يوم بيوم عشان الدورة تمشي على الكل قبل ما ترجع للأول.
//
// بيتكتب في /tmp/payload.json وscripts/send-push.mjs هي اللي بتبعتها.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const BASE = 'https://amrvetmed.github.io/vet-medical-cases/';
const SPECIES_AR = { cattle: 'الأبقار والجاموس', horses: 'الخيول', 'sheep-goats': 'الأغنام والماعز', pets: 'الكلاب والقطط' };

// تاريخ القاهرة، الشكل YYYY-MM-DD.
function cairoDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

// الأنواع اللي بيتاخد منها التحدي اليومي، بالترتيب.
const PRIORITY_SPECIES = ['cattle', 'buffalo', 'horse', 'bird'];

function speciesRank(animalType) {
  const i = PRIORITY_SPECIES.indexOf(animalType);
  return i === -1 ? PRIORITY_SPECIES.length : i;
}

// الحالات المصرية في الأنواع دي بس، مرتبة: أبقار، جاموس، خيول، دواجن، وبعدين بالرقم.
function dailyCases(cases) {
  return cases
    .filter((c) => c.origin === 'egypt' && PRIORITY_SPECIES.includes(c.animalType))
    .sort((a, b) => speciesRank(a.animalType) - speciesRank(b.animalType) || Number(a.id) - Number(b.id));
}

// عدد الأيام من بداية السنة: بيدور مع التقويم ويثبت طول اليوم.
function dayNumber(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function loadChallenges() {
  const dir = join(ROOT, 'public', 'data', 'challenges');
  const out = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    for (const ch of data.challenges) {
      out.push({ ...ch, speciesAr: data.speciesAr });
    }
  }
  out.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return out;
}

function loadCases() {
  const cases = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'cases.json'), 'utf8'));
  return cases.slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

function main() {
  // --date و--kind للاختبار المحلي بس: النشرة المجدولة ما بتبعتهمش.
  const args = Object.fromEntries(
    process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.replace(/^--/, '').split('=')),
  );
  const date = args.date || cairoDate();
  const n = dayNumber(date);
  // إشعار اليوم بيفتح تحدي حالة: الحالة من غير تشخيص، واللي بيقرأ يقول
  // التشخيص، وبعدها الشرح خطوة خطوة وأسئلة على نفس الحالة.
  const challenges = loadChallenges();
  if (!challenges.length) {
    console.log(JSON.stringify({ date, count: 0 }, null, 2));
    return;
  }
  const byIdChallenge = new Map(challenges.map((ch) => [String(ch.id), ch]));
  const pool = dailyCases(loadCases())
    .map((c) => byIdChallenge.get(String(c.id)))
    .filter(Boolean);
  if (!pool.length) {
    // مفيش حالة مصرية في الأنواع دي: بنفشل بصوت عالي بدل ما ننزّل حالة أجنبية.
    console.error('no Egyptian case with a challenge in cattle/buffalo/horse/poultry');
    process.exit(1);
  }
  const ch = pool[((n % pool.length) + pool.length) % pool.length];
  const payload = {
    count: 1,
    title: 'تحدي حالة اليوم',
    body: `${ch.titleAr} — ${ch.speciesAr}. التشخيص إيه؟`,
    url: `${BASE}cards/?species=${encodeURIComponent(ch.species)}&case=${encodeURIComponent(ch.id)}`,
    tag: 'vetmed-daily-case',
  };

  console.log(JSON.stringify({ date, ...payload }, null, 2));
}

main();
