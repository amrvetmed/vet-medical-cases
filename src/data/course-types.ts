// أنواع قسم الكورسات: حيوان ← كورس ← درس.
// البيانات نفسها في src/data/courses.ts، والتحقق منها في src/data/validateCourses.ts

export interface AnimalGroup {
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
}

export interface CourseLessonTable {
  head: string[];
  rows: string[][];
}

export interface CourseLessonSection {
  headingAr: string;
  headingEn?: string;
  body: string[];
  table?: CourseLessonTable;
}

export interface CourseLesson {
  slug: string;
  courseSlug: string;
  order: number;
  lectureAr: string;
  titleAr: string;
  titleEn?: string;
  summaryAr?: string;
  sections: CourseLessonSection[];
  examPoints?: string[];
  sourcePages?: string;
}

export interface Course {
  slug: string;
  animalSlug: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  creditAr: string;
  lessonsCount?: number;
}

export const NEUTRAL_CREDIT = 'ملخص مذاكرة من ملاحظات المحاضرات';
