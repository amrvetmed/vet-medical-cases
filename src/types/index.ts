// صورة الحالة أو المقال. القاعدة: الصورة لازم تكون لنفس نوع الحيوان ونفس
// الجهاز أو الإصابة اللي الموضوع بيتكلم عنها، وترخيصها متأكد من صفحة مصدرها.
export type ContentImage = {
  // مسار جوه مجلد public، من غير سلاح في الأول ومن غير دومين:
  // images/cases/1/bovine-scrotum-schematic.svg
  src: string;
  // photo = صورة منشورة، diagram = رسم توضيحي معمول للموقع
  kind: 'photo' | 'diagram';
  // المقاس الأصلي بالبكسل
  width: number;
  height: number;
  // وصف الصورة لقارئ الشاشة
  alt: string;
  // سطر واحد بيظهر تحت الصورة
  caption: string;
  // لازم يطابق animalType بتاع الحالة
  depictsSpecies: string;
  // لازم يطابق system بتاع الحالة
  depictsSystem: string;
  // للصور المنشورة بس
  credit?: string;
  licence?: string;
  licenceUrl?: string;
  sourceUrl?: string;
};

export interface VeterinaryCase {
  id: string;
  title: string;
  titleEn: string;
  animalType:
    | 'dog'
    | 'cat'
    | 'cattle'
    | 'buffalo'
    | 'sheep'
    | 'goat'
    | 'horse'
    | 'camel'
    | 'bird'
    | 'rabbit'
    | 'exotic'
    | 'other';
  animalTypeAr: string;
  breed: string;
  age: string;
  gender: 'male' | 'female' | 'unknown';
  // Case bodies are written in English. The Arabic body fields stay optional so a
  // case can be written in Arabic later without changing the model.
  history?: string;
  historyEn?: string;
  clinicalSigns?: string[];
  clinicalSignsEn?: string[];
  diagnosis?: string;
  diagnosisEn?: string;
  differentialDiagnosis?: string[];
  differentialDiagnosisEn?: string[];
  treatmentProtocol?: string;
  treatmentProtocolEn?: string;
  outcomeEn?: string;
  practicalTips?: string;
  practicalTipsEn?: string;
  educationalNotes?: string;
  educationalNotesEn?: string;
  images: string[];
  // الصورة اللي بتظهر جوه صفحة الحالة، اختيارية.
  heroImage?: ContentImage;
  category: string;
  categoryEn: string;
  system: string;
  systemEn: string;
  date: string;
  veterinarian: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  // Every case on this site summarises a published report. These fields carry
  // its citation so the page can show where the case comes from.
  origin?: 'egypt' | 'international';
  sourceTitle?: string;
  sourceAuthors?: string;
  sourceJournal?: string;
  sourceYear?: string;
  sourceDoi?: string;
  sourceUrl?: string;
}

export interface Article {
  id: string;
  // Arabic title, with the English title beside it on the page. The body is English.
  title: string;
  titleEn: string;
  excerpt: string;
  content: string;
  category: string;
  categoryEn: string;
  system?: string;
  systemEn?: string;
  animalType?: string;
  // The published authors, as printed on the article.
  author: string;
  date: string;
  image: string;
  // الصورة اللي بتظهر جوه صفحة المقال، اختيارية.
  heroImage?: ContentImage;
  tags: string[];
  readMinutes?: number;
  // Citation of the published article this page summarises.
  sourceTitle: string;
  sourceAuthors?: string;
  sourceJournal: string;
  sourceYear: string;
  sourceDoi?: string;
  sourceUrl: string;
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

// شركات الأعلاف والأدوية. القسم بيقرأ من src/data/companies.ts
export type CompanyType = 'feed' | 'pharma' | 'supplies' | 'other';

export interface CompanyProduct {
  name: string;
  nameEn?: string;
  description: string;
}

export interface Company {
  id: string;
  name: string;
  nameEn: string;
  type: CompanyType;
  typeAr: string;
  description: string;
  descriptionEn?: string;
  // مسار اللوجو أو لينكه. سيبها '' لو مفيش لوجو، والصفحة هتعرض أول حرف من الاسم.
  logo: string;
  website?: string;
  contact?: string;
  products: CompanyProduct[];
}

// الوظائف: كل وظيفة بتتنشر بعد المراجعة، والبيانات دي هي اللي بتظهر في صفحة /jobs/
export type JobType = 'full-time' | 'part-time' | 'locum' | 'internship';

export interface Job {
  id: string;
  // عنوان الوظيفة
  title: string;
  // جهة العمل: عيادة، مستشفى، شركة
  employer: string;
  city: string;
  type: JobType;
  typeAr: string;
  description: string;
  // طريقة التواصل اللي صاحب الوظيفة كتبها
  contact: string;
  postedDate: string;
}
