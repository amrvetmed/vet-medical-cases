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
  gender: 'male' | 'female';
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
  title: string;
  titleEn: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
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
