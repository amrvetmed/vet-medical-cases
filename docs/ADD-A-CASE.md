# إزاي تضيف حالة جديدة على الموقع

كل الحالات موجودة في ملف واحد بس:

```
src/data/cases.json
```

مش محتاج تلمس أي كود. عدّل الملف ده، احفظه (Commit)، والموقع هيتحدّث لوحده بعد دقيقتين تقريباً.

---

## الطريقة من الموبايل (GitHub)

1. افتح الموقع على GitHub وادخل على الريبو `vet-medical-cases`.
2. افتح المجلد `src` ثم `data` ثم اضغط على `cases.json`.
3. اضغط علامة القلم ✏️ (Edit this file).
4. انزل لآخر الملف، قبل القوس `]` الأخير.
5. بعد آخر حالة، ضيف فاصلة `,` وبعدها حالة جديدة كاملة (انسخ القالب اللي تحت).
6. اضغط **Commit changes** في آخر الصفحة، واكتب في الوصف مثلاً: `add case: camel respiratory`.
7. استنى دقيقتين، والموقع هيتحدّث لوحده.

---

## القالب

في ملف جاهز للنسخ:

```
src/data/case-template.json
```

انسخ اللي بين القوسين `{ }` وحطه في `cases.json` مكان آخر حالة، وغيّر القيم.

```json
{
  "id": "25",
  "title": "العنوان بالعربي",
  "titleEn": "The title in English",
  "animalType": "camel",
  "animalTypeAr": "جمال",
  "breed": "Dromedary",
  "age": "5 years",
  "gender": "female",
  "historyEn": "التاريخ المرضي بالإنجليزي...",
  "clinicalSignsEn": ["العلامة الأولى", "العلامة الثانية"],
  "diagnosisEn": "التشخيص...",
  "differentialDiagnosisEn": ["تشخيص تفريقي 1", "تشخيص تفريقي 2"],
  "treatmentProtocolEn": "العلاج...",
  "outcomeEn": "النتيجة...",
  "practicalTipsEn": "نصيحة عملية للطبيب...",
  "educationalNotesEn": "ملاحظات تعليمية...",
  "images": [],
  "category": "أمراض الجهاز التنفسي",
  "categoryEn": "Respiratory disorders",
  "system": "Respiratory System",
  "systemEn": "Respiratory System",
  "date": "2025",
  "veterinarian": "الجامعة أو المستشفى",
  "difficulty": "intermediate",
  "origin": "egypt",
  "sourceTitle": "عنوان البحث المنشور زي ما هو",
  "sourceAuthors": "اسم المؤلف الأول, الثاني, الثالث",
  "sourceJournal": "اسم المجلة",
  "sourceYear": "2025",
  "sourceDoi": "10.xxxx/xxxxx",
  "sourceUrl": "https://..."
}
```

---

## قواعد لازم تلتزم بيها

- **مفيش حالة من تأليفك.** كل حالة لازم تكون ملخص لحالة منشورة، ولينك المصدر شغال.
- **متنسخش نص البحث.** اكتب الملخص بأسلوبك انت.
- **متكتبش حاجة مش موجودة في المصدر.** لو المصدر مش قال حاجة، سيبها برة.
- **العنوان عربي وإنجليزي، والمتن كله إنجليزي.**

---

## الحقول المطلوبة (لو واحدة منهم فاضية، البناء هيفشل)

| الحقل | يعني إيه |
| --- | --- |
| `id` | رقم الحالة، لازم يكون مختلف عن كل الحالات التانية |
| `title` | العنوان بالعربي |
| `titleEn` | العنوان بالإنجليزي |
| `animalType` | نوع الحيوان، من القيم المسموحة تحت |
| `animalTypeAr` | نوع الحيوان بالعربي |
| `breed` | السلالة |
| `age` | العمر |
| `historyEn` | التاريخ المرضي |
| `clinicalSignsEn` | العلامات السريرية (قائمة) |
| `diagnosisEn` | التشخيص |
| `treatmentProtocolEn` | خطة العلاج |
| `outcomeEn` | النتيجة |
| `category` / `categoryEn` | التصنيف بالعربي والإنجليزي |
| `system` | الجهاز، من القيم المسموحة تحت |
| `systemEn` | نفس الجهاز بالإنجليزي |
| `date` | سنة النشر، مثال `2025` أو تاريخ كامل `2025-04-01` |
| `difficulty` | `beginner` أو `intermediate` أو `advanced` |
| `sourceTitle` | عنوان البحث |
| `sourceJournal` | المجلة |
| `sourceYear` | سنة النشر |
| `sourceUrl` | لينك المصدر، لازم يبدأ بـ `https://` |

حقول اختيارية: `gender` (`male` / `female` / `unknown`)، `differentialDiagnosisEn`، `practicalTipsEn`، `educationalNotesEn`، `veterinarian`، `origin` (`egypt` أو `international`)، `sourceAuthors`، `sourceDoi`، `images`.

## القيم المسموحة

**animalType:** `dog`, `cat`, `cattle`, `buffalo`, `sheep`, `goat`, `horse`, `camel`, `bird`, `rabbit`, `exotic`, `other`

**system:** `Urinary System`, `Musculoskeletal System`, `Integumentary System`, `Digestive System`, `Endocrine System`, `Auditory System`, `Reproductive System`, `Respiratory System`, `Cardiovascular System`, `Nervous System`, `Ocular System`, `Haemopoietic System`

---

## لو البناء فشل

ده مقصود. الموقع **مش** هينشر صفحة ناقصة. رسالة الخطأ بتقولك أنهي حالة وأنهي حقل:

```
❌ فيه 1 مشكلة في src/data/cases.json ومحتاجة تتصلح قبل النشر:
  1) cases.json — الحالة "25": الحقل "sourceUrl" مطلوب وفاضي.
```

لو نسيت فاصلة `,` بين حالتين أو قوس، الرسالة هتقولك رقم السطر في `cases.json`. صلّحه واحفظ تاني.

عشان تتأكد إن كل حاجة تمام قبل ما تحفظ: في GitHub اضغط على تبويب **Actions** بعد الحفظ، ولو العلامة بقت خضراء يبقى الموقع اتنشر. لو حمراء، افتحها وهتلاقي نفس الرسالة.
