import { useSyncExternalStore } from 'react';

// كل حاجة هنا محلية على الجهاز: مفضلة ومكان الوقوف في الكورس. مفيش حساب
// ومفيش سيرفر، والقراءة والكتابة كلها في localStorage.

export type SavedItem = {
  type: 'case' | 'lesson';
  id: string;
  title: string;
  href: string;
  meta?: string;
};

export type ResumePoint = {
  lessonSlug: string;
  title: string;
  href: string;
  at: number;
};

const SAVED_KEY = 'vetmed:saved:v1';
const RESUME_KEY = 'vetmed:resume:v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* التخزين ممكن يكون مقفول؛ الصفحة بتكمل عادي */
  }
}

let saved: SavedItem[] = readJson<SavedItem[]>(SAVED_KEY, []);
let resume: Record<string, ResumePoint> = readJson<Record<string, ResumePoint>>(RESUME_KEY, {});

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

const getSavedSnapshot = () => saved;
const getResumeSnapshot = () => resume;

export function useSaved(): SavedItem[] {
  return useSyncExternalStore(subscribe, getSavedSnapshot, getSavedSnapshot);
}

export function useResumeMap(): Record<string, ResumePoint> {
  return useSyncExternalStore(subscribe, getResumeSnapshot, getResumeSnapshot);
}

export function isSaved(type: SavedItem['type'], id: string): boolean {
  return saved.some((s) => s.type === type && s.id === id);
}

export function useIsSaved(type: SavedItem['type'], id: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isSaved(type, id),
    () => false,
  );
}

export function toggleSaved(item: SavedItem): boolean {
  const exists = isSaved(item.type, item.id);
  saved = exists ? saved.filter((s) => !(s.type === item.type && s.id === item.id)) : [item, ...saved];
  writeJson(SAVED_KEY, saved);
  emit();
  return !exists;
}

export function removeSaved(type: SavedItem['type'], id: string) {
  saved = saved.filter((s) => !(s.type === type && s.id === id));
  writeJson(SAVED_KEY, saved);
  emit();
}

export function setResume(courseSlug: string, point: ResumePoint) {
  const current = resume[courseSlug];
  if (current && current.lessonSlug === point.lessonSlug && Date.now() - current.at < 60_000) return;
  resume = { ...resume, [courseSlug]: point };
  writeJson(RESUME_KEY, resume);
  emit();
}

const PROGRESS_KEY = 'vetmed:progress:v1';

let progress: Record<string, string[]> = readJson<Record<string, string[]>>(PROGRESS_KEY, {});

const getProgressSnapshot = () => progress;

export function useProgressMap(): Record<string, string[]> {
  return useSyncExternalStore(subscribe, getProgressSnapshot, getProgressSnapshot);
}

export function isLessonDone(courseSlug: string, lessonSlug: string): boolean {
  return (progress[courseSlug] ?? []).includes(lessonSlug);
}

export function setLessonDone(courseSlug: string, lessonSlug: string, done: boolean) {
  const current = new Set(progress[courseSlug] ?? []);
  if (done) current.add(lessonSlug);
  else current.delete(lessonSlug);
  progress = { ...progress, [courseSlug]: [...current] };
  writeJson(PROGRESS_KEY, progress);
  emit();
}
