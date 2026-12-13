import type { ExamQuestion } from './exam-types';
import { lessons } from './courses';
import { validateExam } from './validateExam';

/**
 * The calf diseases course exam: fourteen questions, two per lesson, English only.
 * The correct option is stored as a SHA-256 hash and the explanation as base64.
 */
export const CALF_EXAM_SALT = 'vetmed-calf-exam';

export const CALF_EXAM: ExamQuestion[] = [
  {
    id: "cfq1",
    lesson: "ascariasis",
    lessonTitleAr: "الإسكارس في العجول (Ascariasis)",
    prompt: "The ascarid of cattle is:",
    options: ["Toxocara (Neoascaris) vitulorum", "Parascaris equorum", "Ascaris suum", "Toxocara canis"],
    answerHash: "0ae2574b137806afd9c79228467c828b95ca45e2961e94b4eb35226bcd00b742",
    explanationB64: "VG94b2NhcmEgKE5lb2FzY2FyaXMpIHZpdHVsb3J1bSBpcyB0aGUgY2F0dGxlIGFzY2FyaWQ7IFBhcmFzY2FyaXMgZXF1b3J1bSBpcyB0aGUgZXF1aW5lIG9uZSBhbmQgQXNjYXJpcyBzdXVtIGlzIHRoZSBwaWcgb25lLg==",
  },
  {
    id: "cfq2",
    lesson: "ascariasis",
    lessonTitleAr: "الإسكارس في العجول (Ascariasis)",
    prompt: "Which dose of piperazine salts is used for ascariasis?",
    options: ["220 mg/kg orally", "10 mg/kg orally", "66 mg/kg orally", "2.5 ml/kg"],
    answerHash: "a0233b3399e65b15490a9fb0910b6497dc3aa3bb0f87120a11b655c321c7f7e7",
    explanationB64: "UGlwZXJhemluZSBzYWx0cyBhcmUgZ2l2ZW4gYXQgMjIwIG1nL2tnIG9yYWxseTsgbGV2YW1pem9sIGlzIDEgbWwvMTAga2cgU0MgYW5kIGl2ZXJtZWN0aW4gMSBtbC81MCBrZyBTQy4=",
  },
  {
    id: "cfq3",
    lesson: "coccidiosis",
    lessonTitleAr: "الكوكسيديا (Coccidiosis)",
    prompt: "Coccidiosis of calves is caused by:",
    options: ["Eimeria spp.", "Isospora only", "Cryptosporidium only", "Toxocara"],
    answerHash: "1cf2533f5e924e583a70d658bcfccc2e217f8159b8af79df2a9f7f5365b7ea88",
    explanationB64: "VGhlIGRpc2Vhc2UgaXMgY2F1c2VkIGJ5IEVpbWVyaWEgc3BwLiwgYW5kIHRoZXJlIGlzIG5vIGNyb3NzIHByb3RlY3Rpb24gYmV0d2VlbiB0aGUgc3BlY2llcy4=",
  },
  {
    id: "cfq4",
    lesson: "coccidiosis",
    lessonTitleAr: "الكوكسيديا (Coccidiosis)",
    prompt: "Which drug is given at 10 mg/kg for 10 days?",
    options: ["Amprolium", "Sulphadimidine", "Ivermectin", "Levamizol"],
    answerHash: "6142515d39cab3f0f71205a6ffe21d3716cfd806adc2857b7953c2ebb9467c11",
    explanationB64: "QW1wcm9saXVtIGlzIDEwIG1nL2tnIGZvciB0ZW4gZGF5cywgd2hpbGUgc3VscGhhZGltaWRpbmUgaXMgMC4yIGcva2cgZm9yIHRocmVlIHRvIGZpdmUgZGF5cy4=",
  },
  {
    id: "cfq5",
    lesson: "infectious-diarrhea-calves",
    lessonTitleAr: "الإسهال المعدي في العجول",
    prompt: "The STa enterotoxin of ETEC binds its receptor in calves aged:",
    options: ["12 hours to 6 days", "Two weeks to one month", "One to three months", "Any age"],
    answerHash: "89a9e2e9e191f1be6f74cce36582a9d49bcd14b8265d1213e634e81d20ea1fd6",
    explanationB64: "VGhlIHJlY2VwdG9yIGZvciBTVGEgaXMgcHJlc2VudCBvbmx5IGluIGNhbHZlcyBmcm9tIDEyIGhvdXJzIHRvIDYgZGF5cyBvZiBhZ2UsIHdoaWNoIGlzIHdoeSB0aGUgZGlzZWFzZSBpcyBhZ2UgZGVwZW5kZW50Lg==",
  },
  {
    id: "cfq6",
    lesson: "infectious-diarrhea-calves",
    lessonTitleAr: "الإسهال المعدي في العجول",
    prompt: "Which vaccine is given to pregnant cows against calf scours?",
    options: ["Scour Guard 3", "Cattle master 4", "BCG", "Anthrax spore vaccine"],
    answerHash: "431e1de2c6d08709f66e90ab65736eba649e262ee6ec6e8d9045fb1a7a4d5742",
    explanationB64: "U2NvdXIgR3VhcmQgMyBpcyBnaXZlbiB0byBwcmVnbmFudCBjb3dzIGluIHR3byBpbml0aWFsIGRvc2VzIHR3byB3ZWVrcyBhcGFydCwgdGhlbiBvbmUgZG9zZSBpbiBsYXRlciBwcmVnbmFuY2llcy4=",
  },
  {
    id: "cfq7",
    lesson: "brd",
    lessonTitleAr: "مرض الجهاز التنفسي البقري (BRD)",
    prompt: "Which of these is a bacterial cause of bovine respiratory disease?",
    options: ["Mannheimia haemolytica", "BRSV", "PI-3", "BVDV"],
    answerHash: "13673f2955bf9d07e55aa5fc3dc36ccb9b1d2c72e58b08b4f1d1e119c97c402d",
    explanationB64: "TWFubmhlaW1pYSBoYWVtb2x5dGljYSwgUGFzdGV1cmVsbGEgbXVsdG9jaWRhLCBIYWVtb3BoaWx1cyBzb21udXMgYW5kIE15Y29wbGFzbWEgYXJlIHRoZSBiYWN0ZXJpYWwgY2F1c2VzOyBCUlNWLCBQSS0zLCBJQlIgYW5kIEJWRFYgYXJlIHZpcmFsLg==",
  },
  {
    id: "cfq8",
    lesson: "brd",
    lessonTitleAr: "مرض الجهاز التنفسي البقري (BRD)",
    prompt: "Clinical signs with bacterial causes of BRD include:",
    options: ["Severe bronchopneumonia, high fever and toxaemia", "Mild fever with dry cough only", "Recovery within 10 days without treatment", "No fever at all"],
    answerHash: "1444d176ed4fece0d09a375ff2f3b56134151768532fc9575e4eb5125dc8636d",
    explanationB64: "VGhlIHZpcmFsIGNhdXNlcyBnaXZlIG1pbGQgZmV2ZXIgYW5kIGEgZHJ5IGNvdWdoLCB3aGlsZSB0aGUgYmFjdGVyaWFsIGNhdXNlcyBnaXZlIHNldmVyZSBicm9uY2hvcG5ldW1vbmlhLCBoaWdoIHRlbXBlcmF0dXJlIGFuZCB0b3hhZW1pYS4=",
  },
  {
    id: "cfq9",
    lesson: "oral-necrobacillosis",
    lessonTitleAr: "التنخر الفموي (Oral necrobacillosis)",
    prompt: "Oral necrobacillosis is caused by:",
    options: ["Fusiformis necrophorum", "Trueperella pyogenes", "Corynebacterium pyogenes", "E. coli"],
    answerHash: "ae110d573ad6c0f747e9eaef1c625619bf93ce3bd7f95191511790e3822e32a2",
    explanationB64: "RnVzaWZvcm1pcyBuZWNyb3Bob3J1bSBpcyBhIEdyYW0gbmVnYXRpdmUgYW5hZXJvYmljIGJhY2lsbHVzOyBwb29yIGNvbmRpdGlvbnMgYW5kIG9yYWwgYWJyYXNpb25zIGluZHVjZSB0aGUgbGVzaW9ucy4=",
  },
  {
    id: "cfq10",
    lesson: "oral-necrobacillosis",
    lessonTitleAr: "التنخر الفموي (Oral necrobacillosis)",
    prompt: "Calf diphtheria differs from necrotic stomatitis because:",
    options: ["The lesions extend to the pharynx and larynx and occur in calves older than 3 months", "It affects only the tongue", "It occurs in calves under one month", "It never causes swelling"],
    answerHash: "43d54bfe21f2dbf3c6ad8779da5cfbd8f57ec05688e1e1772db3f554cd2f7998",
    explanationB64: "TmVjcm90aWMgc3RvbWF0aXRpcyBpcyBjb25maW5lZCB0byB0aGUgb3JhbCBjYXZpdHkgaW4gY2FsdmVzIG9mIG9uZSB0byB0aHJlZSBtb250aHM7IGNhbGYgZGlwaHRoZXJpYSBleHRlbmRzIHRvIHRoZSBwaGFyeW54IGFuZCBsYXJ5bnggaW4gb2xkZXIgY2FsdmVzLg==",
  },
  {
    id: "cfq11",
    lesson: "navel-ill",
    lessonTitleAr: "التهاب السرة (Navel-ill)",
    prompt: "Navel-ill is prevented by:",
    options: ["Touching the umbilicus with tincture of iodine", "Giving antibiotics to the dam", "Vaccinating the calf", "Feeding more colostrum"],
    answerHash: "326218cadf6c5785fb02a94574defc1500b6fb9d63104a84da47c7840f67915f",
    explanationB64: "U2FuaXRhdGlvbiBvZiB0aGUgbWF0ZXJuaXR5IHBlbiBhbmQgZHJlc3NpbmcgdGhlIHVtYmlsaWN1cyB3aXRoIHRpbmN0dXJlIG9mIGlvZGluZSB1bnRpbCBoZWFsaW5nIGFyZSB0aGUgcHJldmVudGlvbi4=",
  },
  {
    id: "cfq12",
    lesson: "navel-ill",
    lessonTitleAr: "التهاب السرة (Navel-ill)",
    prompt: "Which organism is listed as a cause of navel-ill?",
    options: ["Corynebacterium pyogenes", "Fusiformis necrophorum", "Mannheimia haemolytica", "Eimeria bovis"],
    answerHash: "e96a32e179e6b35f4cf1b5b92e375c91d89c162c0b5c352afbb8f27a7d00c450",
    explanationB64: "RS4gY29saSwgQ29yeW5lYmFjdGVyaXVtIHB5b2dlbmVzLCBTdHJlcHRvY29jY3VzIGFuZCBTdGFwaHlsb2NvY2N1cyBhcmUgdGhlIGxpc3RlZCBjYXVzZXMu",
  },
  {
    id: "cfq13",
    lesson: "joint-ill",
    lessonTitleAr: "التهاب المفاصل الصديدي في العجول (Joint ill)",
    prompt: "The infection in joint ill reaches the joints:",
    options: ["By the haematogenous route", "By direct trauma", "By spread from the skin", "By ingestion"],
    answerHash: "52a6ef4ad9909888072789aed89f40cea2e6f894ed1b1a7603f104297940beaf",
    explanationB64: "Sm9pbnQgaWxsIGlzIGEgc2VwdGljIGFydGhyaXRpYyBkaXNvcmRlciBhbmQgdGhlIGluZmVjdGlvbiBpcyBoYWVtYXRvZ2Vub3VzIGluIG9yaWdpbi4=",
  },
  {
    id: "cfq14",
    lesson: "joint-ill",
    lessonTitleAr: "التهاب المفاصل الصديدي في العجول (Joint ill)",
    prompt: "Treatment of joint ill includes:",
    options: ["Systemic antimicrobial, non steroidal anti inflammatory and joint rest", "Only cold compresses", "Surgery in every case", "No treatment"],
    answerHash: "cdbb34595fb8b9381039e75867958792d701c2fe2e7fc351dde10a2d635f3458",
    explanationB64: "VGhlIHRyZWF0bWVudCBpcyBhIHN5c3RlbWljIGFudGltaWNyb2JpYWwgYWdlbnQsIGEgbm9uIHN0ZXJvaWRhbCBhbnRpIGluZmxhbW1hdG9yeSBkcnVnIGFuZCByZXN0IG9mIHRoZSBqb2ludC4=",
  },
];

validateExam(CALF_EXAM, lessons.filter((l) => l.courseSlug === 'calf-diseases').map((l) => l.slug), { expectedQuestions: 14, minLessons: 7 });
