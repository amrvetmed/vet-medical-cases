import { animals, courses, lessons } from './courses';
import type { AnimalGroup, Course, CourseLesson } from './course-types';

export function getAnimal(slug?: string): AnimalGroup | undefined {
  return animals.find((a) => a.slug === slug);
}

export function coursesOfAnimal(animalSlug?: string): Course[] {
  return courses.filter((c) => c.animalSlug === animalSlug);
}

export function getCourse(slug?: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function lessonsOfCourse(courseSlug?: string): CourseLesson[] {
  return lessons.filter((l) => l.courseSlug === courseSlug).sort((a, b) => a.order - b.order);
}

export function getLesson(courseSlug?: string, slug?: string): CourseLesson | undefined {
  return lessons.find((l) => l.courseSlug === courseSlug && l.slug === slug);
}

export function lessonNeighbours(courseSlug: string, slug: string) {
  const list = lessonsOfCourse(courseSlug);
  const i = list.findIndex((l) => l.slug === slug);
  return {
    position: i + 1,
    total: list.length,
    prev: i > 0 ? list[i - 1] : undefined,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined,
  };
}

export function lessonsCountOfCourse(courseSlug: string): number {
  return lessons.filter((l) => l.courseSlug === courseSlug).length;
}

export function lessonsCountOfAnimal(animalSlug: string): number {
  const slugs = new Set(courses.filter((c) => c.animalSlug === animalSlug).map((c) => c.slug));
  return lessons.filter((l) => slugs.has(l.courseSlug)).length;
}
