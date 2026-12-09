import { Fragment, type ReactNode } from 'react';

/**
 * Presentation helpers for lesson bodies.
 *
 * The lecture files are dense clinical Arabic with Latin terms dropped inside the
 * sentences, and numbered series written with circled glyphs (①②③) or "1." at the
 * start of a line. This module turns that raw text into readable blocks: real
 * ordered lists with browser-laid-out numbers, and Latin terms set apart from the
 * Arabic around them. It changes layout only, never the words.
 */

const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮';
const circledNumber = (glyph: string) => CIRCLED.indexOf(glyph) + 1;

const ARABIC = /[\u0600-\u06FF]/g;
const LATIN = /[A-Za-z]/g;

const count = (text: string, re: RegExp) => (text.match(re) || []).length;

/** A paragraph is "mixed" when Arabic dominates and Latin terms sit inside it. */
const isMixed = (text: string) => count(text, ARABIC) > count(text, LATIN);

/** Runs of Latin words, so a term like "pulmonary edema" stays one unit. */
const TERM = /\(?[A-Za-z][A-Za-z0-9.+\-/'’]*(?:[ \t]+(?:[&/][ \t]+)?[A-Za-z][A-Za-z0-9.+\-/'’]*)*\)?/g;

/**
 * Numeric ranges ("3–12", "1-2") inside an RTL sentence. The dash is a neutral
 * character, so bidi swaps the two numbers unless the run is marked LTR.
 */
const RANGE = /\d+(?:\s*[–—-]\s*\d+)+/g;

/**
 * A whole bracketed run with no Arabic inside it, e.g. "(oral ulcer: tongue, gum,
 * hard palate)". Punctuation such as "," and ":" breaks the word runs below, so
 * without this the bracket and its contents get scattered across the line.
 */
const BRACKET = /\([^()\u0600-\u06FF]*[A-Za-z][^()\u0600-\u06FF]*\)/g;

const COMBINED = new RegExp(`(${BRACKET.source})|(${RANGE.source})|(${TERM.source})`, 'g');

/** Set the Latin terms apart and keep numeric ranges in reading order. */
export function withTerms(text: string): ReactNode {
  const mixed = isMixed(text);
  if (!mixed && !RANGE.test(text)) return text;
  RANGE.lastIndex = 0;
  const parts: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(COMBINED)) {
    const run = match[0];
    const start = match.index ?? 0;
    if (match[1] !== undefined || match[2] !== undefined) {
      if (start > last) parts.push(<Fragment key={`t${key++}`}>{text.slice(last, start)}</Fragment>);
      parts.push(
        <bdi key={`r${key++}`} dir="ltr">
          {run}
        </bdi>,
      );
      last = start + run.length;
      continue;
    }
    if (!mixed) continue;
    const words = run.trim().split(/\s+/).length;
    if (words > 8 || run.length > 45) continue;
    if (start > last) parts.push(<Fragment key={`t${key++}`}>{text.slice(last, start)}</Fragment>);
    parts.push(
      <bdi key={`l${key++}`} dir="ltr" className="lesson-term">
        {run}
      </bdi>,
    );
    last = start + run.length;
  }
  if (last === 0) return text;
  if (last < text.length) parts.push(<Fragment key={`t${key++}`}>{text.slice(last)}</Fragment>);
  return parts;
}

type Item =
  | { kind: 'p'; text: string }
  | { kind: 'li'; number: number; text: string }
  | { kind: 'ul'; text: string };

const circledItem = (text: string) => {
  const m = text.match(/^\s*([①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮])\s*(.+)$/);
  if (!m) return null;
  return { number: circledNumber(m[1]), text: m[2] };
};

const numberedItem = (text: string) => {
  const m = text.match(/^\s*(\d{1,2})[.)]\s+(.+)$/);
  if (!m) return null;
  return { number: Number(m[1]), text: m[2] };
};

/** Split a body into paragraphs and ordered-list runs, keeping his order. */
function toBlocks(body: string[]): Item[] {
  const out: Item[] = [];
  for (const raw of body) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('- ')) {
      out.push({ kind: 'ul', text: line.slice(2).trim() });
      continue;
    }
    const item = circledItem(line) || numberedItem(line);
    if (item) out.push({ kind: 'li', number: item.number, text: item.text });
    else out.push({ kind: 'p', text: line });
  }
  return out;
}

/** A numbered series with the number laid out as text, not as a font glyph. */
export function LessonList({ items }: { items: { number: number; text: string }[] }) {
  return (
    <ol className="lesson-list" dir="rtl">
      {items.map((item, i) => (
        <li key={i} dir="rtl">
          <span className="lesson-list-num" dir="ltr">
            {item.number}.
          </span>
          <span className="lesson-list-text">{withTerms(item.text)}</span>
        </li>
      ))}
    </ol>
  );
}

export function LessonParagraphs({ body }: { body: string[] }) {
  const blocks = toBlocks(body);
  const rendered: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < blocks.length) {
    const block = blocks[i];
    if (block.kind === 'p') {
      rendered.push(
        <p key={`p${key++}`} dir="auto" className="lesson-paragraph">
          {withTerms(block.text)}
        </p>,
      );
      i += 1;
      continue;
    }
    if (block.kind === 'ul') {
      const bullets: string[] = [];
      while (i < blocks.length && blocks[i].kind === 'ul') {
        bullets.push((blocks[i] as Extract<Item, { kind: 'ul' }>).text);
        i += 1;
      }
      rendered.push(
        <ul key={`ul${key++}`} className="lesson-bullets">
          {bullets.map((text, j) => (
            <li key={j}>{withTerms(text)}</li>
          ))}
        </ul>,
      );
      continue;
    }
    const run: Extract<Item, { kind: 'li' }>[] = [];
    while (i < blocks.length && blocks[i].kind === 'li') {
      run.push(blocks[i] as Extract<Item, { kind: 'li' }>);
      i += 1;
    }
    rendered.push(
      <LessonList key={`ol${key++}`} items={run.map((li) => ({ number: li.number, text: li.text }))} />,
    );
  }

  return <div className="lesson-body">{rendered}</div>;
}

/** Table cells: circled series become separate lines so each point reads on its own. */
/** Circled glyphs become plain numbers so they do not depend on the font. */
const plainNumber = (text: string) =>
  text.replace(/([①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮])/g, (glyph) => `${circledNumber(glyph)}.`);

/**
 * A cell that opens with a numeric range and then explains it in Arabic
 * ("1–2 يوم acute ← chronic ← شهور"). On one line the range and the Arabic fight
 * for direction and the parts land out of order, so the number gets its own line.
 */
const RANGE_LEAD = /^([\d\u0660-\u0669][\d\u0660-\u0669\s.,%/]*[–—-][\d\u0660-\u0669\s.,%/–—-]*)\s*(?=[\u0600-\u06FF])/;

export function LessonCell({ text }: { text: string }) {
  const rangeLead = text.match(RANGE_LEAD);
  if (rangeLead) {
    const num = rangeLead[1].trim();
    const rest = text.slice(rangeLead[0].length).trim();
    if (rest) {
      return (
        <span className="cell-stack">
          <bdi dir="ltr" className="cell-num">{num}</bdi>
          <span className="cell-rest">{withTerms(plainNumber(rest))}</span>
        </span>
      );
    }
  }
  const pieces = text.split(/\s*(?=[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮])/).filter((p) => p.trim());
  if (pieces.length > 1) {
    return (
      <span className="block space-y-[0.45rem]">
        {pieces.map((piece, i) => (
          <span key={i} className="block">
            {withTerms(plainNumber(piece.trim()))}
          </span>
        ))}
      </span>
    );
  }
  return <>{withTerms(plainNumber(text))}</>;
}

export function LessonHeading({ heading }: { heading: { ar: string; en: string | null } }) {
  return (
    <h2 className="lesson-heading">
      <span className="lesson-heading-ar">{heading.ar}</span>
      {heading.en && <span className="lesson-heading-en">{heading.en}</span>}
    </h2>
  );
}
