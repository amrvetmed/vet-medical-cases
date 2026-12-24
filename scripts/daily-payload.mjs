// حمولة إشعار اليوم: سؤال واحد أو حالة واحدة، بتتغير كل يوم بشكل ثابت.
//
// الاختيار مش عشوائي كل مرة: بيتحسب من تاريخ اليوم (بتوقيت القاهرة)، فلو
// التشغيل اتعاد في نفس اليوم يطلع نفس العنصر، ومحدش بياخد إشعارين مختلفين
// في يوم واحد. يوم سؤال ويوم حالة بالتبادل، والفهرس بيتحرك مع التاريخ عشان
// ما يتكررش نفس العنصر قبل ما الدورة تخلص.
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

function hash32(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// عدد الأيام من بداية السنة: بيدور مع التقويم ويثبت طول اليوم.
function dayNumber(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function loadQuestions() {
  const dir = join(ROOT, 'public', 'data', 'questions');
  const out = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    const data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    for (const system of data.systems) {
      for (const q of system.questions) {
        out.push({ ...q, species: data.species, speciesAr: data.speciesAr, systemKey: system.key, systemAr: system.ar });
      }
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
  const questions = loadQuestions();
  const cases = loadCases();
  // يوم سؤال ويوم حالة بالتبادل.
  const isQuestion = args.kind ? args.kind === 'question' : n % 2 === 0;

  let payload;
  if (isQuestion && questions.length) {
    const q = questions[(n * 7 + hash32(date)) % questions.length];
    payload = {
      count: 1,
      title: 'سؤال اليوم',
      body: `${q.prompt} — ${q.speciesAr} · ${q.systemAr}`,
      url: `${BASE}bank/?species=${encodeURIComponent(q.species)}&system=${encodeURIComponent(q.systemKey)}&q=${encodeURIComponent(q.id)}`,
      tag: 'vetmed-daily-question',
    };
  } else {
    const c = cases[(n * 5 + hash32(date)) % cases.length];
    payload = {
      count: 1,
      title: 'حالة اليوم',
      body: `${c.titleEn || c.title} — ${c.animalTypeAr || ''}`.trim(),
      url: `${BASE}cases/${c.id}/`,
      tag: 'vetmed-daily-case',
    };
  }

  console.log(JSON.stringify({ date, ...payload }, null, 2));
}

main();
