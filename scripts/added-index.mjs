// يبني فهرس «إمتى المحتوى ده ظهر على الموقع» من تاريخ git نفسه.
// البيانات اللي الموقع بيشحنها فيها تاريخ الدراسة أو سنة المقال، مش تاريخ النشر،
// فبناخد أول كوميت ظهر فيه العنصر بدل ما نخمّن.
// المخرَج: src/data/added-index.ts  (مفتاح العنصر ← تاريخ ISO)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const OUT = path.join(root, 'src/data/added-index.ts');

function git(args, opts = {}) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, ...opts });
}

// نسخة shallow معناها إننا شايفين كوميت واحد بس، وده هيدّي تواريخ غلط لكل حاجة.
// في الحالة دي بنسيب الملف المولّد اللي في الريبو زي ما هو بدل ما نكتب بيانات مغلوطة.
try {
  if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') {
    console.log('added-index: shallow clone, keeping the committed index as is');
    process.exit(0);
  }
} catch (err) {
  console.log('added-index: git not available, keeping the committed index as is');
  process.exit(0);
}

const casesFile = 'src/data/cases.json';
const articlesFile = 'src/data/articles.ts';
const dataDir = path.join(root, 'src/data');
const lessonFiles = readdirSync(dataDir)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => 'src/data/' + f)
  .filter((f) => {
    try {
      return readFileSync(path.join(root, f), 'utf8').includes('courseSlug');
    } catch {
      return false;
    }
  })
  .sort();

// استخراج مفاتيح العناصر من نص أي نسخة من الملف (الحالية أو القديمة)
function keysFrom(file, text) {
  const out = [];
  if (file === casesFile) {
    try {
      const parsed = JSON.parse(text);
      for (const c of parsed) if (c && c.id != null) out.push(['case:' + String(c.id), String(c.id)]);
    } catch {
      return [];
    }
    return out;
  }
  if (file === articlesFile) {
    const re = /\bid:\s*['"]([^'"]+)['"]/g;
    let m;
    while ((m = re.exec(text))) out.push(['article:' + m[1], m[1]]);
    return out;
  }
  if (lessonFiles.includes(file)) {
    const pairs = new Map();
    // slug قبل courseSlug، من غير ما نعدّي قوس إغلاق (عشان ما نخلطش كورس بدرس)
    const r1 = /slug:\s*["']([^"']+)["'][^}]{0,160}?courseSlug:\s*["']([^"']+)["']/g;
    const r2 = /courseSlug:\s*["']([^"']+)["'][^}]{0,160}?slug:\s*["']([^"']+)["']/g;
    let m;
    while ((m = r1.exec(text))) pairs.set(m[1] + '|' + m[2], ['lesson:' + m[2] + '/' + m[1], m[1]]);
    while ((m = r2.exec(text))) pairs.set(m[2] + '|' + m[1], ['lesson:' + m[1] + '/' + m[2], m[2]]);
    for (const v of pairs.values()) out.push(v);
    return out;
  }
  return [];
}

// 1) العناصر الموجودة دلوقتي، مع تأكيد إننا لقيناها كلها
const current = new Map(); // key -> { file, literal }
for (const file of [casesFile, articlesFile, ...lessonFiles]) {
  const text = readFileSync(path.join(root, file), 'utf8');
  for (const [key, literal] of keysFrom(file, text)) current.set(key, { file, literal });
}

const declaredLessons = [...readFileSync(path.join(root, 'src/data/courses.ts'), 'utf8').matchAll(/lessonsCount:\s*(\d+)/g)].reduce(
  (sum, m) => sum + Number(m[1]),
  0,
);
const foundLessons = [...current.keys()].filter((k) => k.startsWith('lesson:')).length;
if (foundLessons !== declaredLessons) {
  throw new Error(`added-index: expected ${declaredLessons} lessons from lessonsCount, found ${foundLessons} lesson keys`);
}
const foundCases = [...current.keys()].filter((k) => k.startsWith('case:')).length;
const jsonCases = JSON.parse(readFileSync(path.join(root, casesFile), 'utf8')).length;
if (foundCases !== jsonCases) throw new Error(`added-index: ${foundCases} case keys vs ${jsonCases} cases`);

// 2) أول كوميت ظهر فيه كل عنصر
const dates = new Map();
const files = [...new Set([...current.values()].map((v) => v.file))];
for (const file of files) {
  const wanted = [...current.entries()].filter(([, v]) => v.file === file).map(([k]) => k);
  const log = git(['log', '--reverse', '--format=%H%x09%aI', '--', file]).trim().split('\n').filter(Boolean);
  for (const line of log) {
    if (wanted.every((k) => dates.has(k))) break;
    const [sha, iso] = line.split('\t');
    let text;
    try {
      text = git(['show', `${sha}:${file}`]);
    } catch {
      continue;
    }
    for (const [key] of keysFrom(file, text)) {
      if (current.has(key) && !dates.has(key)) dates.set(key, iso);
    }
  }
}

const missing = [...current.keys()].filter((k) => !dates.has(k));
const lines = ['// ملف مولّد من scripts/added-index.mjs، ما تتعدلش بإيد.',
  '// مفتاح العنصر ← أول تاريخ ظهر فيه على الموقع (من تاريخ git).',
  'export const addedIndex: Record<string, string> = {'];
for (const key of [...dates.keys()].sort()) lines.push(`  ${JSON.stringify(key)}: ${JSON.stringify(dates.get(key))},`);
lines.push('};', '');
writeFileSync(OUT, lines.join('\n'), 'utf8');

const byKind = {};
for (const key of dates.keys()) byKind[key.split(':')[0]] = (byKind[key.split(':')[0]] ?? 0) + 1;
console.log('wrote', path.relative(root, OUT), JSON.stringify(byKind), 'missing:', missing.length);
if (missing.length) console.log('missing keys:', missing.slice(0, 10).join(', '));
