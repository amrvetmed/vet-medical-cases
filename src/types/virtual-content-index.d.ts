// النسخة الصغيرة من المحتوى اللي بتتبني وقت البناء (vite.config.ts) وبتستخدمها
// الصفحة الرئيسية. نفس الأرقام اللي في الملفات الحقيقية، من غير ما الصفحة
// تحمّل كل نص الحالات ودروس الكورسات.
declare module 'virtual:content-index' {
  export type ContentIndexCase = {
    id: string;
    title: string;
    titleEn: string;
    animalTypeAr: string;
    system: string;
    sourceYear: string;
    origin: string;
  };

  export type ContentIndexArticle = {
    id: string;
    title: string;
    titleEn: string;
    category: string;
    excerpt: string;
  };

  export type ContentIndexAnimal = {
    slug: string;
    nameAr: string;
    descriptionAr: string;
    courses: number;
    lessons: number;
  };

  export type ContentIndex = {
    counts: { cases: number; articles: number; lessons: number };
    latestCases: ContentIndexCase[];
    latestArticles: ContentIndexArticle[];
    animals: ContentIndexAnimal[];
  };

  export const contentIndex: ContentIndex;
  export default contentIndex;
}
