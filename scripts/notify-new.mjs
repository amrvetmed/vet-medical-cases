// يقارن فهرسين مولّدين من scripts/added-index.mjs ويطلع نص إشعار واحد.
// مفاتيح جديدة بس هي اللي بتتحسب؛ تعديل عنصر قديم أو كوميت بلا محتوى = مفيش إشعار.
import { readFileSync, writeFileSync } from 'node:fs';

const [oldPath, newPath] = process.argv.slice(2);
if (!oldPath || !newPath) {
  console.error('usage: node scripts/notify-new.mjs <old-index.ts> <new-index.ts>');
  process.exit(2);
}

function readIndex(file) {
  const text = readFileSync(file, 'utf8');
  const out = new Map();
  for (const m of text.matchAll(/^\s*"([^"]+)":\s*"([^"]+)",?\s*$/gm)) out.set(m[1], m[2]);
  return out;
}

const before = readIndex(oldPath);
const after = readIndex(newPath);
let added = [...after.keys()].filter((key) => !before.has(key));

// الأقدم الأول: الدفعة الكبيرة بتتوزّع على تشغيلات بدل ما تيجي ورا بعضها.
added.sort((a, b) => {
  const da = after.get(a) || '';
  const db = after.get(b) || '';
  if (da !== db) return da < db ? -1 : 1;
  return a < b ? -1 : 1;
});

// سقف الدفعة: أقصى عدد عناصر في الإشعار الواحد، والباقي بيفضل مستني
// للتشغيل اللي بعده (بنكتبه في ملف الحالة، فمش بيضيع ومش بيتكرر).
const capAt = process.argv.indexOf('--cap');
const CAP = capAt > -1 ? Math.max(1, Number(process.argv[capAt + 1]) || 3) : 3;
const pending = added.slice(CAP);
added = added.slice(0, CAP);

const BASE = 'https://amrvetmed.github.io/vet-medical-cases/';

function caseWord(n) {
  return n === 1 ? 'حالة جديدة' : n === 2 ? 'حالتين جديدتين' : n <= 10 ? `${n} حالات جديدة` : `${n} حالة جديدة`;
}
function articleWord(n) {
  return n === 1 ? 'مقال جديد' : n === 2 ? 'مقالين جداد' : n <= 10 ? `${n} مقالات جديدة` : `${n} مقال جديد`;
}
function lessonWord(n) {
  return n === 1 ? 'درس جديد' : n === 2 ? 'درسين جداد' : n <= 10 ? `${n} دروس جديدة` : `${n} درس جديد`;
}

// عنوان العنصر لو كان واحد بس، عشان الإشعار يبقى مفيد مش رقم.
function titles() {
  const map = new Map();
  try {
    for (const c of JSON.parse(readFileSync('src/data/cases.json', 'utf8'))) {
      if (c && c.id != null && c.title) map.set('case:' + String(c.id), String(c.title));
    }
  } catch {
    /* لو الملف اتغيّر شكله، بنكمل بالعدد */
  }
  try {
    const text = readFileSync('src/data/articles.ts', 'utf8');
    const re = /id:\s*['"]([^'"]+)['"][\s\S]{0,400}?title:\s*['"]([^'"]+)['"]/g;
    let m;
    while ((m = re.exec(text))) map.set('article:' + m[1], m[2]);
  } catch {
    /* نفس الحكاية */
  }
  return map;
}

const counts = { case: 0, article: 0, lesson: 0 };
for (const key of added) {
  const kind = key.split(':')[0];
  if (kind in counts) counts[kind] += 1;
}

const parts = [
  counts.case ? caseWord(counts.case) : '',
  counts.article ? articleWord(counts.article) : '',
  counts.lesson ? lessonWord(counts.lesson) : '',
].filter(Boolean);

let body = parts.join(' · ');
let url = BASE;
if (added.length === 1) {
  const title = titles().get(added[0]);
  if (title) body = `${parts[0]}: ${title.length > 80 ? title.slice(0, 79) + '…' : title}`;
  const kind = added[0].split(':')[0];
  url = BASE + (kind === 'case' ? 'cases' : kind === 'article' ? 'articles' : 'courses');
}

const payload = {
  count: added.length,
  title: 'جديد على VetMed',
  body,
  url,
  tag: 'vetmed-new-content',
  added,
  pending: pending.length,
};

// ملف الحالة: كل اللي في الفهرس الجديد ما عدا اللي لسه مستني، فالتشغيل اللي
// بعده بيعتبره اتشاف ويبعت اللي فاضل بس.
const stateAt = process.argv.indexOf('--state');
if (stateAt > -1 && process.argv[stateAt + 1]) {
  const waiting = new Set(pending);
  const rows = [...after.keys()]
    .filter((key) => !waiting.has(key))
    .map((key) => `  "${key}": "${after.get(key) || ''}",`);
  writeFileSync(
    process.argv[stateAt + 1],
    `export const addedIndex: Record<string, string> = {\n${rows.join('\n')}\n};\n`
  );
}

console.log(JSON.stringify(payload, null, 2));
