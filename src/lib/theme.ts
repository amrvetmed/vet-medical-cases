// الوضع الليلي: بيتبع إعداد الموبايل افتراضيًا، وفيه سويتش يدوي بيتحفظ.
// الاختيار بيتخزن في localStorage تحت المفتاح ده، والـ HTML بيقراه قبل أول رسم
// (سكريبت صغير في index.html) عشان الصفحة ما ترمش أبيض قبل ما تدكن.
import { useCallback, useEffect, useState } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'vetmed-theme';
const CHANGE_EVENT = 'vetmed-theme-change';
const DARK_BG = '#0c1f21';
const LIGHT_BG = '#06474a';

const isChoice = (v: unknown): v is ThemeChoice => v === 'light' || v === 'dark' || v === 'system';

export function prefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function readChoice(): ThemeChoice {
  if (typeof window === 'undefined') return 'system';
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return isChoice(v) ? v : 'system';
  } catch {
    return 'system';
  }
}

export function resolveTheme(choice: ThemeChoice): ResolvedTheme {
  if (choice === 'system') return prefersDark() ? 'dark' : 'light';
  return choice;
}

function paint(theme: ResolvedTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  // لون شريط الحالة في الموبايل يتبع الثيم كمان
  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) meta.setAttribute('content', theme === 'dark' ? DARK_BG : LIGHT_BG);
}

export function applyTheme(choice: ThemeChoice) {
  const theme = resolveTheme(choice);
  paint(theme);
  if (typeof document !== 'undefined') document.documentElement.dataset.themeChoice = choice;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { choice, theme } }));
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* التخزين مقفول في المتصفح: الثيم بيفضل شغال للزيارة الحالية بس */
  }
  return theme;
}

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => readChoice());
  const [theme, setTheme] = useState<ResolvedTheme>(() => resolveTheme(readChoice()));

  // كل سويتش على الصفحة بيسمع التغيير، فالأيقونة والقائمة بيتحركوا مع بعض
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ choice: ThemeChoice; theme: ResolvedTheme }>).detail;
      if (!detail) return;
      setChoice(detail.choice);
      setTheme(detail.theme);
    };
    window.addEventListener(CHANGE_EVENT, onCustom);
    return () => window.removeEventListener(CHANGE_EVENT, onCustom);
  }, []);

  // لو الاختيار "زي الموبايل"، بنتابع تغيير إعداد الموبايل وهو مفتوح
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (readChoice() !== 'system') return;
      const next: ResolvedTheme = mq.matches ? 'dark' : 'light';
      paint(next);
      setTheme(next);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const choose = useCallback((next: ThemeChoice) => {
    setChoice(next);
    setTheme(applyTheme(next));
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: ThemeChoice = current === 'dark' ? 'light' : 'dark';
      setChoice(next);
      applyTheme(next);
      return next;
    });
  }, []);

  return { choice, theme, choose, toggle };
}
