import type { Article, Category, Testimonial, VeterinaryCase } from '@/types';
import rawCases from './cases.json';
import { validateCases } from './validateCases';

// كل الحالات البيطرية في ملف واحد: src/data/cases.json
// عدّل الملف ده وبس، والبناء هيقرأه ويتحقق منه. لو فيه حقل ناقص البناء هيفشل ويقولك أنهي حالة وأنهي حقل.
export const veterinaryCases: VeterinaryCase[] = validateCases(rawCases);

// المقالات في ملف منفصل: src/data/articles.ts
export { articles } from './articles';

// أضف تصنيفاتك هنا
export const categories: Category[] = [
  {
    id: '1',
    name: 'أمراض الكلى',
    nameEn: 'Nephrology',
    description: 'حالات متعلقة بالجهاز البولي والكلى',
    icon: 'Kidney',
    count: 0,
  },
  {
    id: '2',
    name: 'جراحة العظام',
    nameEn: 'Orthopedic Surgery',
    description: 'إجراءات جراحية للعظام والمفاصل',
    icon: 'Bone',
    count: 0,
  },
  {
    id: '3',
    name: 'أمراض الجلد',
    nameEn: 'Dermatology',
    description: 'حالات الجلد والأمراض الجلدية',
    icon: 'Sparkles',
    count: 0,
  },
  {
    id: '4',
    name: 'الجهاز الهضمي',
    nameEn: 'Gastroenterology',
    description: 'أمراض المعدة والأمعاء والبنكرياس',
    icon: 'Activity',
    count: 0,
  },
  {
    id: '5',
    name: 'الغدد الصماء',
    nameEn: 'Endocrinology',
    description: 'اضطرابات الهرمونات والغدد',
    icon: 'Zap',
    count: 0,
  },
  {
    id: '6',
    name: 'أمراض الأذن',
    nameEn: 'Otolaryngology',
    description: 'حالات الأذن والأنف والحنجرة',
    icon: 'Ear',
    count: 0,
  },
];

// أضف آراء المستخدمين هنا
export const testimonials: Testimonial[] = [
  /*
  {
    id: '1',
    name: 'اسم المستخدم',
    role: 'طالب بيطري',
    content: 'رأي المستخدم...',
    image: '/user-image.jpg',
    rating: 5,
  },
  */
];

export const animalTypes = [
  { value: 'all', label: 'جميع الحيوانات', labelEn: 'All Animals' },
  { value: 'dog', label: 'كلاب', labelEn: 'Dogs' },
  { value: 'cat', label: 'قطط', labelEn: 'Cats' },
  { value: 'cattle', label: 'أبقار', labelEn: 'Cattle' },
  { value: 'buffalo', label: 'جاموس', labelEn: 'Buffalo' },
  { value: 'sheep', label: 'أغنام', labelEn: 'Sheep' },
  { value: 'goat', label: 'ماعز', labelEn: 'Goats' },
  { value: 'horse', label: 'خيول', labelEn: 'Horses' },
  { value: 'camel', label: 'جمال', labelEn: 'Camels' },
  { value: 'bird', label: 'طيور ودواجن', labelEn: 'Birds & Poultry' },
  { value: 'rabbit', label: 'أرانب', labelEn: 'Rabbits' },
  { value: 'exotic', label: 'حيوانات برية وغريبة', labelEn: 'Exotic & Zoo' },
  { value: 'other', label: 'أخرى', labelEn: 'Other' },
];

export const difficultyLevels = [
  { value: 'all', label: 'جميع المستويات', labelEn: 'All Levels' },
  { value: 'beginner', label: 'مبتدئ', labelEn: 'Beginner' },
  { value: 'intermediate', label: 'متوسط', labelEn: 'Intermediate' },
  { value: 'advanced', label: 'متقدم', labelEn: 'Advanced' },
];

export const bodySystems = [
  { value: 'all', label: 'جميع الأجهزة', labelEn: 'All Systems' },
  { value: 'Urinary System', label: 'الجهاز البولي', labelEn: 'Urinary System' },
  { value: 'Musculoskeletal System', label: 'الجهاز الحركي', labelEn: 'Musculoskeletal System' },
  { value: 'Integumentary System', label: 'الجهاز اللحافي', labelEn: 'Integumentary System' },
  { value: 'Digestive System', label: 'الجهاز الهضمي', labelEn: 'Digestive System' },
  { value: 'Endocrine System', label: 'الجهاز الصمائي', labelEn: 'Endocrine System' },
  { value: 'Auditory System', label: 'الجهاز السمعي', labelEn: 'Auditory System' },
  { value: 'Reproductive System', label: 'الجهاز التناسلي', labelEn: 'Reproductive System' },
  { value: 'Respiratory System', label: 'الجهاز التنفسي', labelEn: 'Respiratory System' },
  { value: 'Cardiovascular System', label: 'الجهاز القلبي الوعائي', labelEn: 'Cardiovascular System' },
  { value: 'Nervous System', label: 'الجهاز العصبي', labelEn: 'Nervous System' },
  { value: 'Ocular System', label: 'الجهاز البصري', labelEn: 'Ocular System' },
  { value: 'Haemopoietic System', label: 'جهاز الدم واللمف', labelEn: 'Haemopoietic / Lymphatic' },
];

// عدد الحالات في كل تصنيف، محسوب من الحالات نفسها بدل ما يكون رقم ثابت
categories.forEach((category) => {
  category.count = veterinaryCases.filter((c) => c.category === category.name).length;
});
