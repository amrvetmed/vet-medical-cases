// بيانات قسم الكورسات: حيوان ← كورس ← درس.
// المتن مستخرج من ملازم المحاضرات اللي بعتها أمر، والتحقق منها في src/data/validateCourses.ts
// (لو حقل ناقص أو رجع اسم محاضر أو طلع درس أقصر من اللازم، البناء بيفشل).
import type { AnimalGroup, Course, CourseLesson } from './course-types';
import { validateCourses } from './validateCourses';
import { cattleBacterialLessons } from './cattle-bacterial';
import { cattleViralLessons } from './cattle-viral';
import { cattleParasiticLessons } from './cattle-parasitic';
import { calfLessons } from './calf';

const animalsRaw: AnimalGroup[] = [
  {
    slug: "horses",
    nameAr: "الخيول",
    nameEn: "Horses",
    descriptionAr: "أمراض الخيل، ملخصات محاضرات مرتبة درس ورا درس.",
  },
  {
    slug: "sheep-goats",
    nameAr: "الأغنام والماعز",
    nameEn: "Sheep & Goats",
    descriptionAr: "أمراض الأغنام والماعز، ملخصات محاضرات مرتبة درس ورا درس.",
  },
  {
    slug: "pets",
    nameAr: "الكلاب والقطط",
    nameEn: "Dogs & Cats",
    descriptionAr: "أمراض الكلاب والقطط، ملخصات محاضرات مرتبة درس ورا درس.",
  },
  {
    slug: "cattle",
    nameAr: "الأبقار",
    nameEn: "Cattle",
    descriptionAr: "أمراض الأبقار، ملخصات محاضرات مرتبة درس ورا درس.",
  },
];

const coursesRaw: Course[] = [
  {
    slug: "horse-diseases",
    animalSlug: "horses",
    titleAr: "أمراض الخيل",
    titleEn: "Equine Diseases",
    descriptionAr: "كورس أمراض الخيل: الأمراض البكتيرية زي خناق الخيل والرعام والكزاز، والفيروسية زي الأنفلونزا و EVA & EVR، والطفيلية زي السترونجيلس والجرب.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 15,
  },
  {
    slug: "sheep-diseases",
    animalSlug: "sheep-goats",
    titleAr: "أمراض الأغنام والماعز",
    titleEn: "Sheep & Goat Diseases",
    descriptionAr: "كورس أمراض الأغنام والماعز: الفيروسية زي Border disease & RVF & PPR & Blue tongue، والبكتيرية زي CLA والبروسيلا والتلاميديا، والطفيلية زي Coenurosis & Oestrus ovis.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 20,
  },
  {
    slug: "pets-diseases",
    animalSlug: "pets",
    titleAr: "أمراض الكلاب والقطط",
    titleEn: "Canine & Feline Diseases",
    descriptionAr: "كورس أمراض الكلاب والقطط: الفيروسية زي Parvovirus & Distemper & Rabies، والبكتيرية زي Leptospirosis & Kennel cough، والفطرية، وأمراض القطط زي Panleukopenia & FIP & FeLV، والطفيليات الخارجية والداخلية والأمراض المنقولة بالقراد.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 31,
  },
  {
    slug: "cattle-bacterial",
    animalSlug: "cattle",
    titleAr: "أمراض الأبقار البكتيرية",
    titleEn: "Bacterial Diseases of Cattle",
    descriptionAr: "كورس أمراض الأبقار البكتيرية: أمراض الجلد زي ESD & IBK & Lumpy Jaw & Wooden Tongue، والكلوستريديا زي Blackleg & Bacillary Hemoglobinuria، والضرع والتناسلية زي Mastitis & Brucella & TB & Johne's disease، والتنفسية زي Hemorrhagic septicemia & CBPP & Shipping fever، وكمان Leptospirosis & Anthrax.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 15,
  },
  {
    slug: "cattle-viral",
    animalSlug: "cattle",
    titleAr: "أمراض الأبقار الفيروسية",
    titleEn: "Viral Diseases of Cattle",
    descriptionAr: "كورس أمراض الأبقار الفيروسية: الحمى القلاعية والتهاب الفم الحويصلي، والإسهال الفيروسي والمرض المخاطي، والـ Malignant Catarrh والـ IBR & IPV، والحمى الظرفية، والجلد العقدي، والأشكال الجلدية للـ BHV-2، وجدي البقر والجاموس، والثآليل، وسرطان الدم اللمفاوي، وأكاباني، والـ BSE، والتهاب الجلد الصديدي والتهاب الحلمة.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 16,
  },
  {
    slug: "cattle-parasitic",
    animalSlug: "cattle",
    titleAr: "أمراض الأبقار الطفيلية",
    titleEn: "Parasitic Diseases of Cattle",
    descriptionAr: "كورس أمراض الأبقار الطفيلية: الفاشيولا والديدان المخروطية، والتهاب المعدة والأمعاء الطفيلي والتهاب الشعب الدودي، ومقدمة عن القراد ونقل طفيليات الدم، والبابيزيا والتيليريا والأنابلازما.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 8,
  },
  {
    slug: "calf-diseases",
    animalSlug: "cattle",
    titleAr: "أمراض العجول",
    titleEn: "Infectious Diseases of Calves",
    descriptionAr: "كورس أمراض العجول: الإسكارس والكوكسيديا، والإسهال المعدي بأسبابه المختلفة، ومرض الجهاز التنفسي البقري، والتنخر الفموي والخناق في العجول، والتهاب السرة والتهاب المفاصل الصديدي.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    lessonsCount: 7,
  },
];

const lessonsRaw: CourseLesson[] = [
  {
    slug: "strangles",
    courseSlug: "horse-diseases",
    order: 1,
    lectureAr: "المحاضرة 1",
    titleAr: "خناق الخيل",
    titleEn: "Strangles",
    sourcePages: "صفحة 4",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "مرض بكتيري شديد العدوى يصيب الخيل (equine)، بيتميز بـ inflammation قيحي في upper respiratory tract، مع تضخم وتقيح في regional lymph nodes (خاصة منطقة الزور)، وممكن يحصل فيه metastasis لأعضاء تانية. الاسم من Strangulation، لكن مش اختناق حقيقي: الورم في منطقة lymph nodes بيخلي الحيوان يبان كأنه مختنق.",
        ],
      },
      {
        headingAr: "الأهمية",
        body: [
          "الحصان مهم كـ working animal، وكمان له esthetic value (سباقات و racing & showing industry)، & Strangles من أخطر الأمراض اللي تأثر على الاتنين.",
          "سمي «حضبة الخيل» لأن الحيوان اللي بيعدي عليه المرض مرة واحدة بياخد solid immunity لطول عمره، والمرض self-limiting.",
          "العلامات الأربعة الأساسية:",
          "① Coughing.",
          "② Nasal discharge.",
          "③ Difficulty in swallowing.",
          "④ Swelling in the throat region.",
          "ارتجاع الأكل والمية في الخيل (regurgitation of food & water) علامة مميزة لالتهاب البلعوم الشديد (severe pharyngitis).",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "الميكروب هو Streptococcus equi subspecies equi، ولازم الاسم كامل. نفس species فيه subspecies تانية زي S. zooepidemicus اللي بتعمل endometritis & mastitis في الفرس.",
          "الشكل: Gram +ve، cocci مرتبة في long chains (حوالي 6 cocci)، capsulated، والكبسولة virulence factor مهم.",
          "على أجار الدم (blood agar): small colonies، β-hemolytic، looks like dew drops.",
          "الميكروب بيتبع المجموعة C في تصنيف Lancefield، وده اللي بيخلي اختيار السيرولوجي بيتم على مجموعة Strept.",
          "مصدر العدوى:",
          "1. Diseased animal = major source، لأنه بيـ shed كميات كبيرة من nasal discharge.",
          "2. Carrier animal = most serious source؛ الحيوان اللي اتشفي بيفضل يفرز الميكروب بصفة دورية لفترات متغيرة توصل لـ several months (hidden source).",
          "3. Contaminated environment: الميكروب بيقاوم environmental influences حوالي شهر، وأعلى نسبة عدوى بتبقى في الأماكن الرطبة (damp).",
          "طريقة الانتقال (Mode of transmission): mainly ingestion (أكل وشرب ملوث)؛ occasionally inhalation (aerosol)، والنسبة قليلة جدًا لأن droplet & pus تقيلة، فمحتاجة قُرب شديد ووقت طويل face to face في الإسطبل الرطب.",
          "فترة الحضانة (incubation period): 1–2 أسبوع (2 wks).",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الميكروب بمساعدة capsule بيتثبت وبيستعمر (colonize) mucous membrane of nasopharynx ← severe inflammatory reaction ← acute rhinitis + severe pharyngitis، وبعد كده بيتصرف (drained) لـ regional lymph nodes: submandibular / retropharyngeal / parotid.",
          "التهاب الأنف الحاد (acute rhinitis) بيعمل إفرازات أنفية: تبدأ مائية (serous) ← مخاطية (mucoid) ← صديدية (purulent).",
          "التهاب البلعوم الشديد (severe pharyngitis) بيسبب ارتفاع في درجة الحرارة وصعوبة في البلع، وبعدها ارتجاع الأكل ومد الرقبة (عشان يخفف الألم، وممكن يرفع رأسه لفوق فيرجع الأكل من nostrils).",
          "الغدد الليمفاوية (lymph nodes): swelling، redness، pain on touch، ثم abscessation (pyogenic in nature) ← ripening ← rupture & discharge of creamy yellowish pus.",
        ],
      },
      {
        headingAr: "أشكال المرض",
        body: [
        ],
        table: {
          head: ["الشكل", "السبب", "الصورة الإكلينيكية"],
          rows: [
            ["Typical", "strains capsulated", "rhinitis + severe pharyngitis + abscessation of L.n، وفتح الخراج وطلوع pus كريمي أصفر = الصورة الكلاسيكية"],
            ["Atypical", "strains unencapsulated", "mild fever + mild inflammation of lymph nodes، بسيط في الحجم، no abscessation، وأعراض تنفسية خفيفة"],
            ["Bastard (complicated)", "exposure to stress ← metastasis", "انتشار الميكروب لأعضاء حيوية (شوف جدول المضاعفات) وارتفاع النفوق"],
          ],
        },
      },
      {
        headingAr: "الأعراض",
        body: [
          "1. Rhinitis ← nasal discharge يبدأ serous ثم copious and purulent (وده characteristic).",
          "2. Severe pharyngitis ← fever and depression، anorexia، dysphagia، extension of head & neck، & soft cough بيتحفز بالضغط على pharynx.",
          "3. Drainage of local L.nodes ← swelling، pain with touch، hotness، abscessation، rupture، وطلوع thick yellow creamy pus (و sometimes nasal discharge بيفضل موجود).",
          "4. علامات عامة: ألم شديد في منطقة الزور، وممكن الأكل والمية يرجعوا من nostrils.",
        ],
      },
      {
        headingAr: "المضاعفات",
        body: [
          "الميكروب من upper respiratory tract بينتشر لأعضاء حيوية نتيجة التعرّض لـ stress condition.",
          "خدوا بالكم من: Purpura Haemorrhagica / septic polyarthritis / empyema of guttural pouch.",
        ],
        table: {
          head: ["العضو/ المكان", "المضاعفة"],
          rows: [
            ["Lung", "purulent pneumonia / lung abscess"],
            ["Liver, Spleen & internal (visceral) L.n.", "internal abscess"],
            ["Meninges", "nervous signs مع meningitis / meningeal form"],
            ["Guttural pouch", "empyema of retropharyngeal L.n."],
            ["Recurrent laryngeal nerve", "snoring ← laryngeal hemiplegia (ضغط الورم على العصب) sound"],
            ["Joints", "septic polyarthritis"],
            ["Heart", "post-strangles myocarditis"],
            ["Subcutaneous tissue", "purulent cellulitis"],
            ["Allergic reaction against streptococcal protein", "Purpura Haemorrhagica (وورم في الوجه والجسم edema)"],
          ],
        },
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "الأنواع (Species): Horses، Donkeys، Mules.",
          "العمر (Age): كل الأعمار ممكن تتأثر، خاصة 6 شهور – 5 سنين.",
          "نسبة الإصابة (Morbidity): 10%، وترتفع إلى 30–40% في صغار العمر foals وفي الظروف غير الملائمة adverse conditions.",
          "نسبة النفوق (Mortality): 1.5–3%. Course: 2–3 أسابيع. I.P.: 1–2 أسبوع.",
          "الصفة التشريحية (P.M): visceral abscessation ← (Bastard form) لو الحيوان مات.",
        ],
      },
      {
        headingAr: "العينات",
        body: [
          "1. Deep nasal swab: أنبوبة تدخل جوه nostrils وتلفها على الغشاء المخاطي في منطقة nasopharynx (target tissue)؛ لأن nasal discharge ممكن يكون مش موجود.",
          "2. Aspiration من swollen L.n.: clipping ثم disinfectant ثم sterile syringe وسحب محتوى الغدة.",
          "3. Swab من pyogenic membrane لو الخراج اتفتح.",
        ],
      },
      {
        headingAr: "الاختبارات",
        body: [
          "1. Direct microscopy: مسحة على شريحة + Gram stain (flaming، washing، oil immersion) ← G+ve cocci in chains ← Suspect Streptococcus equi subsp. equi.",
          "2. Isolation & identification: culture على blood agar (small colony، β-hemolysis، dew drops) ثم biochemical reactions & Lancefield classification للتأكيد.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "1. Nursing: لو دخل العيادة حيوان عنده أعراض Strangles",
          "- عزل الحيوان في مكان هادي من غير stress (isolation in a stress-free stall)",
          "- راحة تامة (complete rest)",
          "- أكل سهل البلع (easily swallowed food) بسبب الإفرازات الصديدية (purulent secretions)",
          "- غسيل المنخرين بمحلول بيكربونات الصوديوم (sodium bicarbonate solution) لأنه بيذوّب الإفراز الصديدي (purulent discharge)",
          "- بخار بدوا (medicated steam) بزيت الكافور (camphor oil)",
          "2. Specific treatment:",
          "- البنسلين (Penicillin) كان الدوا المفضل (drug of choice) لفترة طويلة",
          "- لكن بسبب resistance ظهرت semisynthetic",
          "- والأفضل عمل antimicrobial sensitivity test",
          "- سلفاتريميثوبريم (Sulphatrimethoprime) أفضل لأنه ممكن يتحقن وريد (IV)",
          "- والحقن في الوريد أفضل لأن المادة irritant على مكان الحقن",
          "ليه نستخدم antibiotics أصلاً؟",
          "- الميكروب بياخد cycle بتاعه وبيعمل التهابات.",
          "- لو الحيوان اتعرض لـ stress ممكن يحصل metastasis.",
          "ملاحظة من المراجعة: ممكن نستخدم Tylosin، Doxycycline، Oxytetracycline (مع ملاحظة إن ليها مشاكل).",
          "3. Supportive: Glucose + Multivitamins.",
          "4. Surgical: لو حصل abscessation ← تدخل جراحي/تصريف؛ و metastasis ممكن يحصل وقت ripening.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "1. Isolation of newly introduced horses (quarantine) للمدة اللي بتكفي لظهور المرض.",
          "2. Isolation of diseased horses.",
          "3. Detection of the convalescent carrier by isolation أو PCR، ولازم 2 successive negative results؛ و PCR أدق وأسرع من culture لكشف carrier.",
          "4. Cleaning & disinfection of the stall (thorough disinfection) للحيوان اللي ظهرت عليه الأعراض.",
          "5. Prophylactic treatment: long acting preparation of antibiotics للحيوانات المعرّضة.",
          "6. Vaccination.",
          "إدارة التفشي (Outbreak management): تقسيم الحيوانات إلى 3 مجموعات.",
        ],
      },
    ],
    examPoints: [
      "1. Clinical signs اللي تخليك تشك في strangles: mainly nasal discharge و، extension of head & neck، regurgitation of food & water، swelling in throat، nostrils.",
      "2. صفات nasal discharge: copious and purulent.",
      "3. Etiological agent: S. equi subsp. equi — G+ve، cocci، long chains، capsulated؛ وصفاته على blood agar: small colony + β-hemolysis. Capsulated.",
      "4. M.O.T: mainly ingestion، occasionally inhalation.",
      "5. Clinical outcomes: typical / atypical / bastard بعد التعرّض لـ foal susceptible، والعامل الحاسم وجود الكبسولة من عدمه، والتعرّض لـ stress.",
      "6. اشرح: diseased animal = major source (shedding بكميات كبيرة)، carrier = most serious source (hidden source).",
      "7. Samples & tests: deep nasal swab + aspirate of intact swollen L.n. + swab من pyogenic لو اتفتح؛ direct microscopy + isolation & identification.",
      "8. Treatment: nursing في العيادة لو فيه، ثم specific، ثم supportive، ثم surgical؛ و period & frequency.",
      "9. Outbreak management: تقسيم 3 مجموعات (diseased / exposed / clean)، مع الإجراءات ومنع nose-to-nose contact والأوعية المشتركة.",
      "10. التفريق بين carrier & vaccinated: certificate للتاريخ التحصيني، وإعادة فحص غير المحصنين لكشف carrier state.",
    ],
  },
  {
    slug: "glanders",
    courseSlug: "horse-diseases",
    order: 2,
    lectureAr: "المحاضرة 2",
    titleAr: "الرعام",
    titleEn: "Glanders (Farcy)",
    sourcePages: "صفحة 11",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "مرض بكتيري شديد العدوى يصيب الخيل (equine)، acute أو chronic، بيتميز بـ nodular lesions في skin & nasal mucous membrane. المرض zoonotic & Highly fatal.",
          "الملزمة: صفحات 25–36، ومعاه جداول التفريق بين Glanders & Epizootic lymphangitis & Ulcerative lymphangitis & Sporotrichosis.",
          "المرض مش موجود في معظم دول العالم، لكن بيتدرس لأنه استُخدم في الحروب البيولوجية (الحرب العالمية الأولى والثانية)، وأصاب الإنسان مع الخيول.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "الميكروب: Burkholderia mallei (الاسم الجديد)، وله أسماء قديمة Pseudomonas mallei أو Actinobacillus mallei.",
          "الميكروب عصوية سالبة الجرام (gram negative bacillus)، موجود أساسًا في العائل المصاب، سواء كان مريض أو حامل للميكروب (carrier).",
          "يقاوم الجفاف 2–3 أسابيع، وبيتُقتل بالشمس والحرارة العالية.",
          "المصدر وطرق الانتقال:",
          "مصادر العدوى (S.O.I): infected host ← diseased أو carrier animal.",
          "طرق الانتقال للحيوان: البلع (ingestion) هو الطريق الأساسي؛ الاستنشاق (inhalation) أقل احتمالًا؛ الاتصال المباشر (direct contact) طريق بسيط، وبيزيد مع مشاركة أوعية الأكل والشرب.",
          "مدى العوائل (Host range): يصيب solipeds — الحمير والبغال acute form، والخيول chronic form. وكمان Carnivores، humans، goats susceptible، & Swine and cattle resistant.",
          "الأكثر عرضة (At risk): أي حد بيتعامل مع الحيوانات أو في المجزر — Veterinarians، Grooms، Horsemen، Butchers، Lab workers.",
          "التاريخ كما ورد في الملزمة: وصفه أرسطو في القرن 3 ق.م؛ سنة 1664 اتعرّف على طبيعته المعدية؛ 1830 الاشتباه في إنه بينتقل للإنسان (zoonotic)؛ 1891 اختبار المالين (mallein test)؛ 1900 برامج تحكم. وفي الحرب العالمية الأولى استُخدم كعامل بيولوجي ضد خيول وبغال روسيا، وأعداد كبيرة من الإصابات البشرية في روسيا. وفي الحرب العالمية الثانية اليابان أصابت خيول ومدنيين، وأمريكا وروسيا بحثوا استخدامه كسلاح بيولوجي. 1934 التخلص منه في الحيوانات في أمريكا؛ 1945 ست إصابات بشرية في المعمل (Camp Detrick)؛ 2000 إصابة بشرية. يعني العدوى ممكن تحصل من المعامل اللي بتتعامل مع الميكروب (USAMRIID).",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الصورة الحادة (Acute form): العدوى أساسًا by ingestion ← الميكروب في alimentary tract ثم الدم bacteremia ← أو septicemia حسب كثافة الميكروب. septicemia بتعمل Fever، cough، dyspnea، thick nasal discharge، ulcers، lymph node and vessel involvement، والموت.",
          "الصورة المزمنة في الخيول: بعد التسمم الدموي (bacteremia)، الميكروب بيتوضع (localization) في الرئة أو الغشاء المخاطي الأنفي أو الجلد، والتسمم الدموي في الصورة المزمنة بيستمر لشهور.",
          "تفصيل مهم: الإصابة الجلدية بتبدأ في القوائم الأربعة خاصة الخلفية، وتمتد أحيانًا لـ flank. و nodules في lung بتعمل rupture وتعمل ulcer تشبه T.B، وبتعمل epistaxis.",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "حمى؛ فقدان وزن وتوعك وكحة؛ إفرازات أنفية؛ نزيف من الأنف متكرر (epistaxis)؛ صعوبة في التنفس في الصورة الرئوية.",
          "عقد (nodules) قطرها من 1 لـ 2 سم في الغشاء المخاطي الأنفي ← تقرح ← إفرازات أنفية ملطخة بالدم، ودي الصورة الأنفية.",
          "تفريق سريع: Strangles ← copious purulent nasal discharge؛ Glanders ← bloody nasal discharge.",
        ],
      },
      {
        headingAr: "الصفة التشريحية",
        body: [
          "الآفات العيانية (Gross lesions / Necropsy): Ulcers & nodules في upper respiratory tract؛ pneumonia؛ firm rounded miliary nodules؛ stellate scar؛ swollen lymph nodes and vessels.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "اختبار المالين داخل الجلد (Mallein test intradermal): حقن mallein intra-dermally في intra-palpebral (بين medial canthus & lateral canthus)، ونسيبه يوم أو يومين؛ لو الحيوان اتعرض قبل كده للمرض هيحصل reaction في العين. الاسم: Intra-dermo-palpebral mallein test، ولازم نتأكد إن الحقن اتعمل صح.",
          "السيرولوجي (Serology): complement fixation & ELISA، وأكتر الاختبارات موثوقية في الخيول.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "المضادات الحيوية فعالة، لكن العلاج عليه خلاف، وممكن ينتج حاملين بدون أعراض (asymptomatic carriers).",
          "بما إن المرض zoonotic، الحيوان اللي ما بيستجيبش للعلاج بيبقى carrier & source of infection، ولازم التخلص منه.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "الحجر مع التطهير ← الاكتشاف المبكر ← الإعدام، وده في الخيول.",
          "المرض لازم يتبلغ عنه للطبيب البيطري الحكومي (reportable).",
          "لا يوجد vaccine، لا للإنسان ولا للحيوان.",
          "ملاحظة: لا يوجد sharp line بين forms، وأحيانًا يحصل تداخل بينها.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "glanders-like-diseases",
    courseSlug: "horse-diseases",
    order: 3,
    lectureAr: "تكملة المحاضرة 2",
    titleAr: "الأمراض الشبيهة بالرعام",
    titleEn: "Epizootic and ulcerative lymphangitis, sporotrichosis",
    sourcePages: "صفحة 14",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "تكملة المحاضرة 2: الأمراض الشبيهة بالرعام — Epizootic lymphangitis & Ulcerative lymphangitis & Sporotrichosis.",
          "① Epizootic Lymphangitis (Pseudoglanders): أسماء أخرى Equine histoplasmosis & African glanders. مرض فطري وليس بكتيري.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): الفطر Cryptococcus farciminosum / Histoplasma capsulatum var. farciminosum، yeast-like، double wall.",
          "مصادر العدوى (S.O.I): diseased animals & contaminated inanimate objects (grooming utensils، bedding، blankets).",
          "طرق العدوى (M.O.I): skin abrasions (لازم abrasion حتى لو microscopic)، & flies ممكن يكون لها دور: تنقل الميكروب من حيوان مصاب وتقف على حيوان تاني و bite تدخّله من skin abrasion.",
          "② Ulcerative Lymphangitis: الميكروب Corynebacterium ovis (C. ovis).",
          "③ Sporotrichosis: الفطر Sporothrix (Sporotrichum) schenkii.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): الفطر بيهاجم cutaneous tissues ويعمل local granuloma على طول lymphatic vessels، وبعدها ulceration وتنزيل pus. وبسبب كثرة abrasions في lower limbs، الإصابات أكثر شيوعًا في المناطق دي.",
          "عند مدخل العدوى (portal of entry): Indolent ulcer. و lymph vessels الخارجة من القرحة بتتخن وبتتكون عليها nodules ← nodules بتـ rupture وتنزل thick creamy pus.",
          "الغدة الليمفاوية الموضعية بتتضخم وممكن تفتح، مع تسمك في الجلد فوق المنطقة وتورم في الرجل كلها (رجل الفيل).",
          "أحيانًا lesions على nasal mucosa بسبب nibbling lesions، وممكن تكون في septum nasi وبتشبه lesions.",
          "عامةً lesions painless (لأن السبب فطري؛ لكن لو مع بكتيريا بيبقى فيه ألم شديد).",
          "مسار المرض طويل: من 3 لـ 12 شهر، فبيأثر على قيمة الحيوان في العمل وقيمته الجمالية، ولذلك المرض مؤذي جدًا.",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): قرحة عند مدخل العدوى، lymph vessels متخنة وعليها nodules بتنزل thick creamy pus، lymph node متضخم، وتسمك جلد الرجل وتورمها.",
          "الالتهاب الوعائي الليمفي التقرحي (Ulcerative lymphangitis): initial wound infection ← swelling، pain & lameness؛ lymph nodes ممكن تفتح وتنزل creamy green pus، لكن lymph vessels NOT involved؛ الشفاء خلال أسبوعين.",
          "السبوروتراكوز (Sporotrichosis): multiple nodular lesions في lower limbs، بتنزل كمية قليلة scanty serous discharge؛ lymph nodes NOT involved؛ الشفاء خلال 4 أسابيع.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): clinical signs، direct microscopy، culture on special media، FAT (fluorescent antibody test).",
          "الالتهاب الوعائي الليمفي التقرحي (Ulcerative lymphangitis): clinical signs، direct microscopy، isolation of the M.O.",
          "السبوروتراكوز (Sporotrichosis): clinical signs، direct microscopy، culture of pus، intra-dermal inoculation in rats.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): في المنطقة الخالية (free area) ← الإعدام. وفي المنطقة المتوطنة (enzootic area): الحالات الشديدة ← الإعدام، والحالات الأقل شدة ← عزل وعلاج. وكل bedding & utensils الملوثة ← تطهير قوي (vigorous disinfection). Treatment: surgical excision ثم touch بـ silver nitrate أو tincture iodine، & parenteral iodides، وثبت أنها effective.",
          "الالتهاب الوعائي الليمفي التقرحي (Ulcerative lymphangitis): local dressing + parenteral antibiotic.",
          "السبوروتراكوز (Sporotrichosis): local dressing with iodine + systemic iodides.",
        ],
        table: {
          head: ["المرض", "Lymph node", "Lymph vessel", "Discharge"],
          rows: [
            ["Glanders", "✓", "✓", "Dark honey"],
            ["Pseudoglanders", "✓", "✓", "Thick creamy pus"],
            ["Ulcerative lymphangitis", "✗", "✓", "Creamy green pus"],
            ["Sporotrichosis", "✗", "✗", "Scanty serous discharge"],
          ],
        },
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): الإعدام في المنطقة الخالية، والعزل والعلاج في المنطقة المتوطنة، وتطهير bedding & utensils.",
          "الالتهاب الوعائي الليمفي التقرحي (Ulcerative lymphangitis): good hygiene in stables + disinfection of abrasions.",
          "السبوروتراكوز (Sporotrichosis): dressing of abrasions، disinfection of bedding، isolation and treatment of clinical cases.",
          "قاعدة عامة في الملزمة: أي حاجة بتحصل في الجلد وتعمل جرح ← أي جرح جديد بيبقى portal of entry. وأي إصابة جلدية ممكن يكون فيها:",
          "- إفراز (exudate)",
          "- إصابة الأوعية اللمفاوية (involvement of lymph vessel)",
          "- إصابة العقد اللمفاوية (involvement of lymph node)",
          "والتلاتة دي بنفرق بين الأمراض.",
        ],
      },
      {
        headingAr: "جدول 1: Sporotrichosis vs Epizootic lymphangitis",
        body: [
        ],
        table: {
          head: ["وجه المقارنة", "Sporotrichosis", "Epizootic lymphangitis"],
          rows: [
            ["الميكروب", "Sporotrichum schenkii", "Cryptococcus farciminosum"],
            ["الجدار (تحت الميكروسكوب)", "Single wall", "Double wall"],
            ["الشكل", "Cigar shape", "Yeast like"],
            ["Skin abrasion", "✓", "✓"],
          ],
        },
      },
      {
        headingAr: "جدول 2: Healing time",
        body: [
        ],
        table: {
          head: ["المرض", "مدة الشفاء"],
          rows: [
            ["Glanders", "1–2 يوم acute ← chronic ← شهور"],
            ["Pseudoglanders (Epizootic lymphangitis)", "3–12 شهر"],
            ["Ulcerative lymphangitis", "أسبوعان"],
            ["Sporotrichosis", "4 أسابيع"],
          ],
        },
      },
    ],
    examPoints: [
      "الفطر: single vs double wall، cigar vs yeast — والتفريق بـ discharge & healing time & lymph vessel/node (جداول المحاضرة)",
      "الالتهاب الوعائي الليمفي الوبائي (Epizootic lymphangitis): الإعدام في المنطقة الخالية، والعزل والعلاج للحالات الخفيفة في المنطقة المتوطنة",
      "الالتهاب الوعائي الليمفي التقرحي (Ulcerative lymphangitis): lymph node not involved والشفاء أسبوعان — وده الفرق عن pseudoglanders",
    ],
  },
  {
    slug: "tetanus",
    courseSlug: "horse-diseases",
    order: 4,
    lectureAr: "المحاضرة 3",
    titleAr: "الكزاز",
    titleEn: "Tetanus",
    sourcePages: "صفحة 18",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "التيتانوس مرض معدٍ بيصيب الحيوان والإنسان، وبيتميز باستجابة عضلية مبالغ فيها لأي مؤثر بسيط. سببه السموم الخارجية (exotoxins) بتاعة C. tetani، ومش مصحوب بارتفاع في درجة الحرارة (afebrile).",
          "ومعنى afebrile إنه غير مصحوب بارتفاع في درجة الحرارة.",
          "معدٍ بين الأنواع لكن مش بين الأفراد (infectious not contagious): مفيش انتقال من حيوان لحيوان.",
          "أي stimulus بسيط، حتى لمسة، الحيوان بيرد عليه برد فعل عضلي مبالغ فيه.",
          "التيتانوس بيدخل في مجموعة الأمراض اللي بتنتقل عن طريق الجلد:",
          "① Glander.",
          "② Epizootic lymphangitis.",
          "③ Tetanus.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "بكتيريا Clostridium tetani: جرام موجب (gram +ve)، لاهوائية (anaerobic)، عصوية بأطراف مدورة، وبتكوّن حويصلة في طرفها زي عصاية الطبل، وده بيديها شكل حويصلة طرفية أو شبه طرفية (terminal أو subterminal).",
          "الحويصلة بتفضل في التربة سنوات، وصبغة اليود (Tr. iodine) وفوق أكسيد الهيدروجين (H2O2) بيقتلوا الحويصلات في خلال ساعات قليلة.",
          "الميكروب بيفرز exotoxins نوعين:",
          "① Tetanolysin: hemolysis of RBCs in vitro، & pathogenesis بتاعها مش مهم.",
          "② Tetanospasmin: neurotoxin، وهو المسؤول عن كل الأعراض.",
          "ليه بنستخدم Tr. iodine & H2O2؟ لأن النوع ده anaerobic مش بينمو في وجود O2، & O2 بيمنع vegetation.",
          "مدى العوائل وعوامل الخطر: الخيل والحمير — التسمير (shoeing)، جروح السرج، وجروح الرباط (halter)، والسرة (umbilicus). الأبقار: خدوش في قناة الولادة وقت الولادة. الأغنام: الخصي وتقطيع الديل والجز، وجرح كيس الصفن (scrotum) والتئامه بياخد وقت، وكمان dehorning، لأن الحويصلات موجودة طبيعيًا في التربة. ولهذا أي جرح لازم يكون مغطى أو معالج.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الدورة (Cycle): Soil (spores) ← deep lacerated wound ← susceptible animal. الجرح لازم يكون غائر ومتهتك وفيه necrotic tissue ← anaerobic microenvironment ← فرصة لـ spores إنها vegetate and multiply.",
          "مكونات Anaerobic microenvironment (سؤال متكرر): Wound is deep & lacerated؛ Necrotic tissues + effused blood؛ Foreign body (مثال: مسمار shoeing أو halter)؛ Infected with pyogenic M.O.؛ وكل ده بيوصل لـ ischemia ← lower O2 tension.",
          "الميكانيزم وسبب الموت (Mechanism & cause of death): Tetanospasmin بيروح على synaptic junction of the motor neurons ويعطّل inhibitory pathway، فأي stimulus بعده بيحصل contraction بدون uncontrolled activity.",
          "سبب الموت هو فشل تنفسي (respiratory failure) ناتج عن تشنج في عضلات التنفس (intercostal muscles) اللي بتفقد القدرة على الانقباض والانبساط.",
          "نسبة النفوق عالية جدًا: من 70 لـ 90% في الخيل، وأكتر من 90% في الأغنام.",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "1. Stiff gait: العضلات في انقباض مستمر، والحيوان واقف بـ abduction لـ fore and hind limbs.",
          "2. Difficulty in backing or turning: أي swift movement متأثر جدًا أو مفقود.",
          "3. Erected ears: spasm.",
          "4. Tail is held out، مرفوع لأعلى.",
          "5. Retraction of eyelids + Protrusion of the 3rd eyelid.",
          "6. Dilated nostrils.",
          "7. Lock jaws: severe spasm في masticatory muscles.",
          "8. Constipation (spasm of sphincter ani) & urine retention.",
          "9. Bloat (tympany) in ruminants.",
          "10. لو الحيوان وقع، يستحيل يقوم تاني.",
          "علامات مميزة على راس الحصان: Erected ears + Protrusion of 3rd eyelid.",
          "مسار المرض (Course): Ruminant 3–5 أيام؛ Equine أسبوعان.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "العلامات الإكلينيكية (clinical signs).",
          "① idiopathic tetanus: ساعات الحالة بتبقى tetanus ومفيش جرح ظاهر، وممكن الجرح يكون في internal organ، أو حصل healing للجرح خلال incubation period.",
          "② History.",
          "فترة الحضانة (incubation period): 20–40 يوم. و incubation الطويلة بتدل على prognosis أحسن، ولو مكان الجرح قريب من CNS ← incubation قصيرة ← bad prognosis.",
          "الإنذار وحش (prognosis bad) في: قفل الفك (lock jaws)، فترة حضانة قصيرة، وارتفاع في درجة الحرارة (حمى).",
          "هل بنعمل Isolation & Identification؟ لا. لأن الميكروب non-invasive وموجود بس في anaerobic microenvironment بتاع الجرح، & multiplication بتحصل في portal of entry، واللي بيوصل هو tetanospasmin.",
          "بينتقل للإنسان نظريًا، لكن مش بالمعنى العملي: لو الحصان مريض ووقفت جنبه مش هتاخد العدوى. والحويصلات بتنتقل بالتلوث من التربة، مش بعدوى مباشرة، ولذلك مش معدٍ.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "الأهداف الثلاثة:",
          "① Elimination للميكروب في الجرح.",
          "② Neutralization لـ toxin.",
          "③ Muscle relaxant، لأن tetanospasmin بيعمل spasm.",
          "ومعه: IV or stomach tube feeding، rectal enema، back raking، catheterization، & dark place — نمنع الضجة والضوء.",
          "1. Elimination of the cause (M.O.):",
          "- قص حواف الجرح (trimming of the wound)",
          "- تنظيف الجرح وشيل necrotic tissue اللي فيه toxin، عشان toxin ما توصلش لـ nerve ending",
          "- ثم Tr. iodine & H2O2",
          "- ثم Antibiotic ← Penicillin (Drug of Choice)، وله wide safety margin",
          "ليه بناخد جرعة كبيرة أو overdose؟ لأن الميكروب في منطقة ischemic & O2 tension ضعيف ← poor blood supply، فالدوا بيوصل بصعوبة، فبناخد جرعة كبيرة أو نحقن حوالين الجرح (infiltrate penicillin around the wound).",
          "2. Neutralization of the toxin:",
          "- سيرم مضاد التيتانوس (anti-tetanic serum)",
          "- الجرعة العلاجية (therapeutic dose) 100 IU/kg BW، وبتختلف عن الجرعة الوقائية",
          "- السيرم بيعادل التيتانوسبازمين (tetanospasmin) اللي لسه بيتكوّن حديثًا",
          "- أقوى حماية لوقف المرض هي infiltration of antitoxin around the wound قبل وصول toxin لـ nerve",
          "③ Muscle relaxant: Chlorpromazine 1 mg/kg b.w.، والحيوان يبدأ يتحرك. فترة العلاج حوالي أسبوع (تنظيف الجرح، تغذية، حركة)، ويرجع لحالته الطبيعية.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "1. Dressing of the wound: الجرح لازم يفضل مغطى، ومهما حصل يفضل احتمال وجود spores.",
          "2. Immunization: Anti-tetanic serum (Passive immunity): 1500–3000 IU للحصان، و 150–300 IU لـ lamb. وأي حيوان بيتجرح بياخد الجرعة في المنطقة endemic.",
          "التوكسويد والمناعة النشطة (Toxoid / Active immunity): بنجيب toxin ونعمل toxoid بـ formaline، والأجسام بتتكون ضد toxin، لكن active immunity بياخد وقت أطول لبناء الحماية (15–20 يوم)، وبعدها يتعطى للحيوانات في المناطق.",
          "تحضير السيرم المضاد للتيتانوس (Preparation of anti-tetanic serum): حقن الحيوان بـ C. tetani toxoid ثم تجميع serum واستخدامه في الحيوانات المعرّضة.",
          "من لحظة التعرض (time 0): لازم الحقن بأسرع ما يمكن، وكل ما كان الحقن في أول 24 ساعة كانت الحماية أكمل. ولو اتأخر يوم ← وقاية بسيطة مع متابعة.",
        ],
      },
    ],
    examPoints: [
      "1. Def بكلماتها: afebrile، infectious not contagious، exotoxins of C. tetani، exaggerated muscular response to trivial stimuli",
      "2. drum-stick / terminal spore، & Tr. iodine & H2O2 بيقتلوا spores",
      "3. Tetanolysin (hemolysis in vitro) غير مهم، مقابل Tetanospasmin (neurotoxin) = الأعراض",
      "4. anaerobic microenvironment بعناصرها الخمسة: deep، lacerated، necrotic tissue + effused blood، foreign body، pyogenic M.O. ← ischemia ← ↓O2",
      "5. Mechanism: تعطيل inhibitory pathway عند synaptic junction ← spasm؛ والموت = respiratory failure",
      "6. Risk factors لكل حيوان: للحصان shoeing/saddle/halter، للأبقار birth canal، للأغنام castration/shearing/docking",
      "7. ليه مفيش isolation & identification؟ (non-invasive + toxin-mediated)",
      "8. ليه penicillin بجرعة كبيرة أو infiltration حوالين الجرح؟ (ischemia & poor blood supply)",
      "9. Anti-tetanic serum بيعادل recently produced فقط، واللي ارتبط بـ nerve لا يعادل",
      "10. الجرعات: serum وقائي 1500–3000 IU للحصان و 150–300 IU لـ lamb؛ therapeutic 100 IU/kg؛ toxoid 15–20 يوم",
      "11. Prognosis bad في: lock jaws، short I.P.، fever، ruminants",
    ],
  },
  {
    slug: "shigellosis",
    courseSlug: "horse-diseases",
    order: 5,
    lectureAr: "المحاضرة 4",
    titleAr: "الزحار (Sleepy foal disease)",
    titleEn: "Shigellosis",
    sourcePages: "صفحة 23",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "مرض النزلة العصوية (shigellosis) ومعروف كمان بمرض المهر النعسان (sleepy foal disease). مرض حاد وعالي النفوق وتسممي دموي (septicemic)، بيصيب المهر حديث الولادة في أول 3 أيام من العمر، والمهور اللي بتعيش كام يوم بتظهر عليها علامات توضع (localization) في أعضاء مختلفة.",
          "المسبب (Etiology): Shigella equirulis، والاسم القديم بتاعها Actinobacillus equuli.",
          "الأهمية (Importance): بتمثل حوالي 25% من neonatal infections، & fatality rate 100%.",
        ],
      },
      {
        headingAr: "طرق العدوى",
        body: [
          "المرض أساسًا enteric: الميكروب في intestine ← severe hemorrhagic enteritis + dysentery.",
          "1. Ingestion: العدوى بالفم.",
          "2. Umbilicus (السرة): المولود حديث الولادة ممكن يتعدى من السرة.",
          "3. Transplacental: من الأم. مفيش دليل على عزل الميكروب من cervical swab، لكن الأم ممكن تكون حاملة والميكروب موجود على placenta & birth canal، & foal بياخد العدوى من كده.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الحيوان ممكن يموت خلال أول 3 أيام نتيجة العدوى بـ Shigella، وإلا الميكروب بيفضل confined على مكان زي renal cortex أو joints ← septicemia ← toxins في الدم ← والحيوان يموت.",
          "ولو حصل localization: septicemia في joints ← lameness، وفي renal cortex ← والموت خلال 2–7 أيام.",
        ],
      },
      {
        headingAr: "Clinical signs",
        body: [
          "1. Sudden onset fever.",
          "2. Diarrhea + dysentery.",
          "3. Rapid respiration.",
          "4. Cessation of suckling.",
          "5. Coma.",
          "آفات التشريح (PM lesions):",
          "- التهاب معوي (enteritis)",
          "- احتقان الأحشاء (visceral congestion)",
          "- نزيف نقطي (petechial hemorrhage)",
          "- التهاب مفاصل (arthritis) مع خراريج صغيرة في قشرة الكلية (renal cortex)",
          "- سائل مفصلي عكر (turbid synovia)",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "العلامات الإكلينيكية + العمر القابل للإصابة (من 3 لـ 5 أيام من العمر).",
          "المعملي (Lab): bacterial isolation.",
          "العينات (samples):",
          "- براز (feces)",
          "- دم (blood)",
          "- مادة صديدية (purulent material)",
          "- سائل مفصلي عكر (turbid synovia)",
          "- مسحة من عنق الرحم (cervical swab) من الأم",
          "- من renal cortex لو الحيوان مات",
          "الزرع على أجار الدم (blood agar) ← مستعمرات مخاطية (mucoid colonies) مع تحلل دم من نوع بيتا (β-hemolysis).",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "سوائل بالوريد (fluid therapy) + مضاد ميكروبي بالفم وبالجهاز (systemically).",
        ],
      },
    ],
    examPoints: [
      "Shigellosis: etiology هو Actinobacillus equuli، & fatality rate 100%، ويمثل حوالي 25% من neonatal infections، وله 3 طرق للعدوى، & localization في joint & renal cortex",
    ],
  },
  {
    slug: "african-horse-sickness",
    courseSlug: "horse-diseases",
    order: 6,
    lectureAr: "المحاضرة 4",
    titleAr: "حمى الخيل الأفريقية",
    titleEn: "African Horse Sickness (AHS)",
    sourcePages: "صفحة 25",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "أسماء أخرى: طاعون الخيول — Blue tongue of horse.",
          "التعريف (Def): مرض infectious، highly fatal، بيصيب horses & mules & donkeys. سببه عدد من strains من viscerotropic virus، وبيتنقل بالحشرات (insects).",
          "الموطن (Homeland): Africa، ومنها الاسم AHS.",
          "مش contagious: مش بيتنقل من حصان لحصان، لأن العدوى بتتنقل بـ Culicoides.",
          "فيه برنامج تحصين ضد AHS في الدول الموبوءة، لكن vaccine مش مسموح بيه في مصر/شمال أفريقيا لأنه live attenuated vaccine، وبيعتبار خطر إنه ينتقل للحيوانات ويسبب المرض (خصوصًا قرب حدود السودان).",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "فيروس بيصيب الأحشاء (viscerotropic) ومنقول بالمفصليات (arbovirus) — العائلة Reoviridae، الجنس Orbivirus، النوع AHSV — وله 9 أنواع سيرولوجية و2 سلالة فرعية.",
          "بينمو على T.C (tissue culture)، & ECE (embryonated chicken egg)، & brain of mice. Ether resistant & acid labile.",
          "9 serotypes ← no antigenic cross protection ← لازم polyvalent vaccine.",
          "معنى arbovirus إنه فيروس بينتقل بالمفصليات (Culicoides). بينمو على مزارع الأنسجة وبيدي تأثير خلوي (CPE)، وممكن يُحقن داخل المخ في الفئران الصغيرة، وعلى الأجنة المحتضنة في البيض (ECE) بيعمل موت للجنين، وده بيتستخدم في تعريف السلالات.",
          "التصنيف السيرولوجي (Serotyping): عندنا reference strains، وبنعمل serotyping ← matching (neutralization) ← antisera.",
        ],
      },
      {
        headingAr: "History (كما ورد في الملزمة)",
        body: [
          "المرض متوطن في أفريقيا جنوب الصحراء، وحصلت أوبئة حيوانية (epizootics) في جنوب أفريقيا والشرق الأوسط والمغرب والجزائر وإسبانيا والبرتغال، والحيوانات المستوردة بتعمل خازن للمرض (reservoir).",
        ],
      },
      {
        headingAr: "Host range & Cycle of infection",
        body: [
          "في الخيل: الصورة الحادة (شديدة). وفي الحمير والبغال: صورة بسيطة أو تحت حادة.",
          "العوائل الخازنة (Reservoir hosts): Zebra، Elephants، Dogs — الزردة بتعمل reservoir للفيروس (والكلاب بتظهر عندها العدوى لكن مش بتلعب دور مهم في النقل).",
          "الدورة (Cycle): Reservoir host (Zebra/Elephant/Dogs) → Culicoides → Horses، Donkeys، Mules.",
          "الهاموش (Culicoides) بياخد وجبة دم فيها الفيروس، وبعدين بيقرص حيوان تاني فبتتنقل العدوى.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "المرض بيصيب بطانة الأوعية الدموية (vascular endothelium) في أعضاء مختلفة، وده اللي بيدي صور المرض المختلفة: رئوية (حادة)، قلبية (تحت حادة)، وبسيطة.",
          "الفيروس بيصيب living endothelium ويعمل minor damage (بيختلف حسب ضراوة السلالة)، ودرجة الإصابة بتحدد form: لو في lung → pulmonary/acute، ولو في heart → cardiac/subacute، وفيه form بسيط mild.",
        ],
      },
      {
        headingAr: "الأشكال الثلاثة (Forms 3)",
        body: [
          "الأشكال الثلاثة بتعتمد على immunity status of the herd: في منطقة موبوءة chronically بتتعرض لسنوات طويلة فبيبقى عندها partial immunity ← subacute، ولو دخلت منطقة جديدة خالص ← acute. و mild form ماهي إلا post vaccinal reaction، أو حيوانات مناعتها عالية جدًا فمش بيظهر غير ارتفاع طفيف في درجة الحرارة ليوم أو اتنين.",
        ],
        table: {
          head: ["الشكل", "الاسم", "المكان المصاب"],
          rows: [
            ["① Acute horse sickness", "Pulmonary form / DUNKOPF", "minor blood vessels of lung tissue (bl. capillaries)"],
            ["② Sub-acute horse sickness", "Cardiac form / DIKKOPF", "minor b.vs of the heart"],
            ["③ Horse sickness fever", "Mild form", "—"],
          ],
        },
      },
      {
        headingAr: "① Acute / Pulmonary form (Dunkopf)",
        body: [
          "حمى عالية (بتسبب وجود الفيروس في الدم viremia).",
          "التهاب ملتحمة غير صديدي (non-purulent conjunctivitis).",
          "صعوبة التنفس (dyspnea): الفيروس بيدخل على بطانة الأوعية على مستوى الشعيرات (capillaries) ويعمل تلف بين الحويصلات الهوائية والدم ← الدم بيخرج والرئة تتملى سائل ← ورم رئوي (pulmonary edema) ← صعوبة تنفس.",
          "كحة شديدة.",
          "إفرازات أنفية غزيرة ورغوية (رغوة من فقاعات هوا في سائل بروتيني، ونازلة من الحويصلات الهوائية).",
          "عرق غزير مصاحب لارتفاع الحرارة (pyrexia)، ويدل على حالة سيئة.",
          "مشية متعثرة (stagger gait) بتنتهي إن الحيوان يضطجع (recumbence)، يعني بيفقد توازنه ومش قادر يقف.",
          "نسبة النفوق 90%.",
          "تفريق nasal discharge (سؤال متكرر): Strangles ← copious, purulent | Glander (nasal form) ← tinged with blood (blood stained) | AHS ← foamy, profuse.",
        ],
      },
      {
        headingAr: "② Sub-acute / Cardiac form (Dikkopf)",
        body: [
          "شائع في endemic areas، وبعد incubation period طويلة (7–21 يوم).",
          "الحمى بتتطور ببطء وتستمر من 8 لـ 18 يوم.",
          "تورم في منطقة الراس: الحفرة فوق الحجاج (supraorbital fossa) بتفضل مليانة مادة جيلاتينية، وكمان الجفون والشفايف، وممكن يمتد للكتف والصدر.",
          "الغشاء المخاطي في الفم بيبقى مائل للأزرق (خصوصًا السطح السفلي للسان) — وده اللي بنسميه اللسان الأزرق في الخيل — نتيجة تلف بسيط في الأوعية الدموية للبطانة.",
          "ألم بطني بسيط، ومصدره تورم في الأمعاء.",
          "سائل حول القلب (hydropericardium) — بتتسمع أصوات قلب مكتومة (muffling)، وده بيفرقها عن التهاب التامور الرضي (traumatic pericarditis) اللي بيعمل أصوات احتكاك تاموري وبيحصل في الأبقار.",
          "نسبة النفوق 50% بعد مسار أسبوعين.",
          "الشرح: minor b.vs of heart هي اللي بتعمل illness، ووظيفة القلب بتضعف ← edema في الأماكن peripheral (supra-orbital fossa، lips، eyelids)، & edema هو العرض المميز لـ cardiac form.",
        ],
      },
      {
        headingAr: "③ Horse sickness fever (Mild form)",
        body: [
          "حمى بسيطة بتستمر 3 أيام؛ قلة شهية؛ صعوبة تنفس متوسطة؛ التهاب ملتحمة غير صديدي.",
        ],
      },
      {
        headingAr: "P.M. lesions",
        body: [
        ],
        table: {
          head: ["Acute (Pulmonary) form", "Sub-acute (Cardiac) form"],
          rows: [
            ["① Edema ② Moderate ascites ③ Severe hydrothorax ④ Liver is congested ⑤ Air passages filled with serous frothy fluid", "① Endocardiac hemorrhage ② Hydropericardium ③ Myocardial degeneration ④ Anasarca خاصة supra-orbital fossa"],
          ],
        },
      },
      {
        headingAr: "Diagnosis",
        body: [
          "السمات الوبائية: المرض بيظهر في الصيف مع الهاموش (Culicoides)، وبيتكرر في آخر الصيف والخريف.",
          "الصورة الإكلينيكية والتشخيص المعملي.",
          "كريات الدم الحمرا المغسولة (washed RBCs) هي أفضل عينة لعزل الفيروس على مزارع الأنسجة أو بالحقن داخل المخ في الفئران الصغيرة، والتأثير الخلوي أو الموت متوقع خلال 2 لـ 7 أيام في الحالة الموجبة.",
          "الفيروس المعزول يتعرف serologically بـ VN، AGID، IFA، CFT.",
          "طريقة تحضير Washed RBCs (خطوة بخطوة):",
          "1. الفيروس بيتعلق بـ RBCs، فبنجمع washed RBCs.",
          "2. دم + anticoagulant ← centrifuge ← plasma فوق، ثم Buffy coat، ثم RBCs.",
          "3. نشيل plasma ونعمل غسيل بـ phosphate buffer saline، ويتكرر 3 مرات للتخلص من plasma.",
          "4. أخيرًا نحل washed RBCs في saline.",
          "لو الدم اتحفظ فترة طويلة الفيروس بيتهد/بيتحلل. ولو زرعنا الفيروس في ECE ← بيقتل الجنين خلال 5–7 أيام (وده أسرع)؛ وأحيانًا IC في baby mice ← بيموت خلال 5–7 أيام.",
          "التعريف: عندنا أمصال مرجعية (reference antisera) من 1 لـ 9؛ بنحضن الفيروس مع الأمصال ← لو التأثير الخلوي اتوقف يبقى ده النوع المتخصص. أو بالأجنة المحتضنة في البيض (والجنين بيتوقف عن الحركة) أو بمخ الفئران.",
          "الاختبارات: CFT — IFA — AGID — VN (Virus neutralization).",
        ],
      },
      {
        headingAr: "Treatment",
        body: [
          "دا فيروس مفيش علاج. لكن careful nursing، management، & symptomatic TT مش بدون قيمة (فيتامينات ودعم للحفاظ على الحيوان)، & prognosis bad.",
        ],
      },
      {
        headingAr: "Control",
        body: [
          "1. Quarantine — ومنع reservoir host من أي حاجة بره.",
          "2. Insect control — مكافحة Culicoides بأي طريقة ممكنة.",
          "3. Vaccination — للمناطق الحدودية (الحيوانات فيها immunized)، والفيروس بيقل في فترة معينة، لحفظ البلد من دخول الفيروس. Polyvalent vaccine لأن فيه 9 serotypes ومفيش cross protection. Age 3–4 شهور ثم annual revaccination.",
        ],
      },
    ],
    examPoints: [
      "1. AHS: viscerotropic virus، different serotypes، transmission by Culicoides، وبيأثر على endothelial lining of minor b.vs",
      "2. الأشكال الثلاثة وأسماؤها الألمانية في horse: Dunkopf (pulmonary/acute)، Dikkopf (cardiac/subacute)، horse sickness fever (mild)",
      "3. FR: acute 90% — subacute 50% — mild بسيط",
      "4. تفريق nasal discharge: AHS foamy profuse، Strangles copious purulent، Glander blood stained",
      "5. Supraorbital fossa edema = علامة مميزة لـ cardiac form؛ و blue tongue of horse من نقص الأكسجين/تلف الأوعية",
      "6. Washed RBCs = أفضل عينة للعزل، وطريقة تحضيرها بالتفصيل",
      "7. اختبارات التعريف: CFT، IFA، AGID، VN؛ وأهمية ECE & IC في baby mice",
      "8. ليه vaccine polyvalent؟ (9 serotypes بلا cross protection)",
    ],
  },
  {
    slug: "equine-influenza",
    courseSlug: "horse-diseases",
    order: 7,
    lectureAr: "المحاضرة 5",
    titleAr: "أنفلونزا الخيل",
    titleEn: "Equine Influenza (EI)",
    sourcePages: "صفحة 30",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "الاسم الشائع: Epidemic Cough، والعرض المميز هو الكحة، وبتستمر بعد الشفاء حوالي 3 أسابيع (الحيوان بيتحسن في 2 أيام–أسبوع لكن الكحة تفضل).",
          "التعريف (Def): مرض acute highly contagious، بيصيب horses & mules & donkeys. سببه virus، وبيتميز بـ mild fever & severe persistent cough.",
          "بينتشر بسرعة عالية جدًا بين الخيول والحمير، وباقي الأنواع قليلة.",
          "اتسجل في مصر سنة 1987، وأعداد كبيرة من الإصابات في المزارع، & outbreak بيعمل خسائر اقتصادية كبيرة. والمرض بيوقف الحياة الرياضية، وممكن يتنقل لخيول/ماشية تانية.",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "فيروس أورثوميكسو (Orthomyxovirus) من النوع A، وفيه نوعان مختلفان في المستضدات (antigenically distinct):",
          "1. A equi 1 ← H7N7.",
          "2. A equi 2 ← H3N8 (H = Haemagglutinin، N = Neuraminidase).",
          "التسمية حسب منظمة الصحة العالمية بالترتيب: type / host / رقم العزلة / البلد / السنة / نوع antigenic. مثال: A/equi/1/Prague/1956 & A/equi/2/Miami/1963.",
          "الفيروس بينمو على ECE، وممكن يتأقلم على T.C.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "الانتشار (Occurrence): world wide distribution؛ major outbreaks في أوروبا 1961، وإنجلترا وأمريكا 1963.",
          "انتشار المرض مرتبط بـ movement of horses بين الدول في racing & showing.",
          "مفيش Carrier في EI — الانتشار سببه حركة الحيوانات.",
          "المصدر وطريقة العدوى: من الحيوان المصاب عن طريق الرذاذ (aerosol infection). الفيروس في الرذاذ بيعيش 24–36 ساعة، والحيوان المصاب يفضل معدٍ من 3 لـ 8 أيام (خصوصًا في الإسطبل الرطب).",
          "العمر (Age): كل الأعمار ممكن تتأثر، لكن معظم الحالات أقل من سنتين، والصورة أخطر في الأعمار أقل من 6 شهور.",
          "الموسمية: معظم الحالات في الصيف، بسبب زيادة حركة الخيل والعروض والسباقات (racing).",
          "الأهمية الاقتصادية (Economic importance): المرض نفسه مش خطير، لكنه بيتعارض مع training programs & racing industry. FR قليلة جدًا ومحصورة في الأعمار الصغيرة، & serotype equi 2 بيعمل viral pneumonia.",
          "المعادلة: no training ← no racing and no showing = economic losses.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "1. الفيروس بيتنشق (inhaled) وبيتضاعف في epithelium of upper respiratory tract ← erythema، edema، & focal removal of cilia.",
          "2. الفيروس بيدخل الخلية (attachment على receptors) وبيتضاعف، والخلية بتتكسر ← erythema + edema + nasal discharge.",
          "3. Mild short viremia ← ارتفاع درجة الحرارة.",
          "4. 2nd bacterial infection ممكن تحصل وبتعقد الصورة (زيادة شدتها).",
          "5. كل الحالات بتشفى في خلال 3 أيام (mild cases) ما عدا اللي فيها secondary infection.",
        ],
      },
      {
        headingAr: "Clinical signs",
        body: [
          "حمى بعد فترة الحضانة (I.P.) من 2 لـ 3 أيام.",
          "الكحة: جافة في الأول (بسبب احتقان وتورم في الجهاز التنفسي العلوي) وبعدين تبقى رطبة؛ بتبدأ بعد الحمى وتستمر 3 أسابيع؛ وممكن تتحفز بالضغط على الجهاز التنفسي العلوي.",
          "إفرازات أنفية مائية (serous).",
          "فقدان شهية وانخفاض في الحالة (depression).",
          "مع التعرض لـ stress ← severe bronchitis & pneumonia مع edema of the legs.",
        ],
      },
      {
        headingAr: "Diagnosis",
        body: [
          "السمات الوبائية + الصورة الإكلينيكية + التشخيص المعملي.",
          "المسحة الأنفية العميقة (deep nasal swab) هي أفضل عينة لعزل الفيروس في التجويف الألانتويسي (allantoic cavity)، وبعدها التعريف باختبار تثبيط التلزن الدموي (HI test) مع أمصال مرجعية.",
          "الاختبار السيرولوجي: لأن الحيوان مش بيموت في أنفلونزا الخيل فمش بنعتمد على العزل لوحده؛ بنقيس الأجسام المضادة ونشوف التحول السيرولوجي (seroconversion): عينة دم في فترة النقاهة (convalescent period) مع زيادة 4 أضعاف على الأقل في العيار (titre) مقارنة بالعينة الأولى. ولو الحيوان محصن فالفرق بيبقى بسيط.",
          "أهمية Incubation Period في التشخيص: EI ← 2–3 أيام، Strangles ← أسبوعان. وده اللي بيدي diagnostic value وبيخلي اكتشاف index case سريع، والحيوانات اللي اتحركت من مكان لمكان بتبقى مصدر العدوى.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "1. Isolation of the infected animals — بمسافة لا تقل عن 25 متر عن الحيوانات السليمة (الفيروس ما بيمشيش مع aerosol مسافة كبيرة).",
          "2. Disinfection of the vehicles اللي بتتداول الخيل، وكذلك قبل دخول الخيول للمزرعة.",
          "3. Quarantine للحيوانات الجديدة قبل الاختلاط.",
          "4. Vaccination: Bivalent inactivated vaccine — bivalent لأن فيه 2 types غير مرتبطين antigenically.",
          "جدول التحصين: Age of vaccination 6 شهور (البرنامج في foal بيعتمد على maternal immunity من اللبأ/السرسوب).",
          "2 doses بفاصل 21 يوم ← Booster بعد 6 شهور ← ثم جرعة سنوية.",
          "لو الجدول اتكسر/اتأخر ← لازم يبدأ من الأول (initial + booster + 6m + annual).",
          "ليه inactivated + booster؟ لأن أثر المناعة محدود؛ initial + booster dose بيخلّي عندنا memory cells، ولو الحيوان اتعرض لـ Ag تاني بتفرز كمية كبيرة من Ab تكفي لتحييد الفيروس. وكل اللقاحات inactivated بتحتاج booster.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "1. Complete rest — أساسي زي في strangles، وبيمنع حدوث مضاعفات.",
          "2. Stress-free stall — لأن الإجهاد بيزود شدة المرض.",
          "3. Vit-C — antioxidant effect، ويحافظ على الأغشية سليمة (form integrity).",
          "4. Broad spectrum antibiotics — لمنع 2nd bacterial infection.",
          "5. Analgesic / antipyretic — لخفض الحرارة.",
        ],
      },
    ],
    examPoints: [
      "التعريف: acute highly contagious، virus، mild fever + severe persistent cough",
      "2 serotypes: A equi 1 (H7N7) & A equi 2 (H3N8)، وتفسير التسمية A/equi/1/Prague/1956",
      "I.P. 2–3 أيام مقابل Strangles أسبوعان",
      "تفريق nasal discharge: EI serous | Strangles copious purulent | Glander blood stained | AHS foamy profuse",
      "ليه مفيش Carrier في EI؟ لأن الانتشار aerosol",
      "أفضل عينة: deep nasal swab ← allantoic cavity ← HI test؛ و seroconversion 4-fold",
      "التحصين: bivalent inactivated، 6 شهور، جرعتان بفاصل 21 يوم، booster بعد 6 شهور، سنوي، ولو الجدول اتكسر يبدأ من الأول",
      "العزل بمسافة 25 متر؛ و management (rest، stress-free، Vit-C، antibiotics، antipyretic)",
    ],
  },
  {
    slug: "eva",
    courseSlug: "horse-diseases",
    order: 8,
    lectureAr: "المحاضرة 6 — Lec 8 part 1",
    titleAr: "التهاب الشرايين الفيروسي في الخيل",
    titleEn: "Equine Viral Arteritis (EVA)",
    sourcePages: "صفحة 34",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "أسماء أخرى: Infectious Cellulitis / Pink eye.",
          "التعريف (Def): مرض infectious بيصيب equine، سببه virus، وبيتميز بـ resp. signs & abortion — و abortion نتيجة specific lesions في small arteries.",
          "الفيروس بيعمل lesions في small arteries ← edema، وأعراض تنفسية، وفي pregnant mare بيحصل abortion.",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "المسبب (Etiology): Arterivirus — Family: Togaviridae. الفيروس لا ينمو على ECE ولا في حيوانات التجارب، لكن يمكن attenuation على T.C.",
          "يقاوم Freezing ولا يقاوم heat، وفيه antigenic type واحد.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "مصادر العدوى (S.O.I): Infected horses + Carrier stallions. carrier state في seminal vesicle & venereal transmission هي اللي بتعمل انتقال العدوى، وفيها بيحصل abortion.",
          "طرق العدوى (M.O.I): Respiratory route & Venereal route.",
          "نسبة الإصابة: من 70 لـ 90%. نسبة النفوق منخفضة جدًا ما عدا في المهور الصغيرة. نسبة الإجهاض: 50%. فترة الحضانة: من 3 لـ 14 يوم.",
          "حساب الخسارة: لو عندك 100 pregnant mares وحيوان مصاب ← 50% abortion = 50 جنين = خسائر اقتصادية كبيرة.",
        ],
      },
      {
        headingAr: "Shedding & Transmission",
        body: [
          "الحيوان المصاب بيفرز الفيروس في:",
          "- إفراز أنفي (nasal discharge)",
          "- إفراز مهبلي (vaginal secretion)",
          "- بول (urine)",
          "- مواد الإجهاض (aborted material)",
          "والانتقال عن طريق Inhalation.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "العدوى ← الاستنشاق ← غزو الخلايا البلعمية الرئوية ← الغدة الليمفاوية الشعبية ← وجود الفيروس في الدم ← آفات محددة في الشرايين الصغيرة.",
          "و lesions بتختلف حسب العضو المصاب:",
        ],
      },
      {
        headingAr: "الأعضاء المصابة",
        body: [
        ],
        table: {
          head: ["العضو", "النتيجة"],
          rows: [
            ["Intestine", "Diarrhea ← Hemorrhagic enteritis (وقد يحصل colic)"],
            ["Lung", "Edema ← Respiratory signs / resp. distress"],
            ["Uterus", "Necrotic myometritis ← Abortion"],
          ],
        },
      },
      {
        headingAr: "Clinical signs",
        body: [
          "حمى، وانخفاض في الحالة، وفقدان شهية.",
          "التهاب ملتحمة مع إفراز مائي من العين ← التهاب خلوي معدٍ المعروف بالعين الوردية (pink eye).",
          "التهاب أنف مع إفرازات أنفية مائية.",
          "تورم: حول العين، وفي الأرجل، وفي جدار البطن السفلي، وفي الرئة (ويعمل ضيق تنفس)، وفي الأمعاء (ويعمل مغص مع إسهال).",
          "الإجهاض بيحصل بنسبة 50%، وبعد الأعراض التنفسية.",
        ],
      },
      {
        headingAr: "P.M",
        body: [
          "تدهور في الشرايين الصغيرة في كل الأعضاء؛ احتقان في الأعضاء الداخلية والغدد الليمفاوية؛ تورم تحت الجلد؛ والتجويفان الصدري والبطنى قد يحتويان على سوائل. (عياني + أنسجة)",
        ],
      },
      {
        headingAr: "Diagnosis",
        body: [
          "المعملي (Lab): Virus isolation على T.C، Serology، Histopathology + Clinical picture.",
          "أهم حاجة في histopathology: تشوف damage في small arteries، ولازم preservation للأعضاء المصابة بـ Formalin.",
          "العينات: في الحيوان الحي — دم على سترات، ومسحات أنفية، ومسحات من العين. وفي النافق — الغدد الليمفاوية والجهاز التنفسي، ومواد الإجهاض ← الحقن في مزارع الأنسجة ثم التعريف باختبار تعادل الفيروس (VNT).",
          "السيرولوجي (Serology): Paired serum samples ← seroconversion — زيادة 4-fold في titre دليل infection؛ والزيادة البسيطة بسبب vaccination.",
        ],
      },
      {
        headingAr: "Treatment",
        body: [
          "مفيش علاج نوعي، لكن بيتدي مضاد حيوي لمنع العدوى الثانوية.",
          "- عزل الحيوانات المصابة (isolation of the infected animals)",
          "- علف ملين (laxative food)",
          "- كمية ثابتة من مياه الشرب",
          "- راحة تامة (complete rest)",
          "- علاج داعم (supportive treatment) بفيتامين A وفيتامين C",
        ],
      },
      {
        headingAr: "Prevention",
        body: [
          "1. Isolation of the infected animals + Quarantine.",
          "2. كل stallions في أول موسم يجب فحصها لـ carrier state.",
          "3. Carrier stallions تتزاوج فقط مع أفراس sero-positive (عندها مناعة أو محصّنة).",
          "4. Vaccination: attenuated T.C vaccine — العمر: 6 شهور (foals من أمهات محصّنة) و6 أسابيع (foals من أمهات غير محصّنة)؛ re-vaccination سنويًا؛ contra-indicated في pregnant mares & foals أقل من 6 أسابيع.",
          "ليه ممنوع في الحوامل؟ لأن اللقاح ممكن يعمل abortion؛ ولأن mortalities عالية في foals الصغيرة.",
        ],
      },
    ],
    examPoints: [
      "Def + إن الأساس هو lesions في small arteries (وده اللي بيميز EVA)",
      "Arterivirus / Togaviridae؛ لا ينمو على ECE؛ antigenic type واحد؛ resist freezing not heat",
      "2 طرق للعدوى: respiratory & venereal (carrier stallion / seminal vesicle)",
      "الأرقام: I.P. 3–14 يوم، abortion 50%، morbidity 70–90%، & FR منخفض ما عدا young foals",
      "Pathogenesis: inhalation ← pulmonary macrophage ← bronchial L.n. ← viremia ← small arteries (intestine/lung/uterus)",
      "Pink eye + edema في peri-orbital & ventral abdominal wall",
      "6: attenuated vaccination، 6 شهور / 6 أسابيع، سنوي، وممنوع في الحوامل",
      "الفحل carrier يتزاوج فقط مع أفراس sero-positive",
    ],
  },
  {
    slug: "evr",
    courseSlug: "horse-diseases",
    order: 9,
    lectureAr: "المحاضرة 7",
    titleAr: "التهاب الأنف والرئة الفيروسي في الخيل",
    titleEn: "Equine Viral Rhinopneumonitis (EVR)",
    sourcePages: "صفحات 37–40",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "مرض حاد بالحمى ومعدٍ بيصيب الخيل، سببه فيروس. وأهم ما يميزه:",
          "- علامات تنفسية (respiratory signs)",
          "- وفيات المواليد (neonatal deaths)",
          "- إجهاض (abortion)",
          "- علامات عصبية (neurological signs)",
          "وهو واحد من الأمراض التنفسية في الخيل (مع Strangles & Glanders & AHS & EI & EVA)، وكلها بتأثر على training & showing & racing.",
        ],
      },
      {
        headingAr: "Etiology",
        body: [
          "فيروس الهربس في الخيل (EHV) — نوعان: EHV-1 و EHV-4.",
          "الفيروس بينمو على T.C & ECE & hamster (حيوان تجارب).",
        ],
      },
      {
        headingAr: "Epidemiology",
        body: [
          "في مزارع التربية (breeding farms): الأعراض التنفسية محصورة في young foals، & abortion في الأفراس.",
          "مصادر العدوى (S.O.I): diseased animals + carrier animals. M.O.I: Inhalation & Ingestion.",
          "نسبة الإجهاض: 90%.",
          "الأهمية الاقتصادية (Economic importance): interference with training programs (وده أهم حاجة في الأمراض التنفسية)، & neonatal deaths، & abortion بنسبة 90%.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "الحيوان المريض أو الحامل للميكروب بيفرز الفيروس في: الإفرازات الأنفية، وإفرازات الرحم، والأغشية الجنينية، والأجنة المجهضة ← استنشاق أو بلع ← فترة حضانة من 2 لـ 20 يوم ← التهاب أنف في الغشاء المخاطي للجهاز التنفسي ← وجود الفيروس في الدم ← أعراض تنفسية.",
        ],
        table: {
          head: ["المكان", "النتيجة"],
          rows: [
            ["Lung", "Resp. signs"],
            ["Nervous tissue", "Paralysis & neurological signs"],
            ["Feto-maternal junction (عبر placenta، in utero)", "Abortion / Still birth / Neonatal septicemia"],
          ],
        },
      },
      {
        headingAr: "Clinical signs",
        body: [
          "الصورة التنفسية:",
          "- حمى (fever)",
          "- التهاب ملتحمة (conjunctivitis)",
          "- كحة (coughing)",
          "- إفراز أنفي مصلي (serous nasal discharge)",
          "- تضخم بسيط في العقد اللمفاوية بتاعة الزور (slight enlargement of L.n. of throat)",
          "و course 3–5 أيام (المرض نفسه بيقعد 1–3 أسابيع).",
          "الإجهاض:",
          "- إجهاض (abortion) من غير علامات إنذارية (premonitory signs) — وده اللي بيميزه عن EVA.",
          "- تفشي إجهاض (outbreak of abortion) بنسبة 90%، وبيحصل 1–4 شهور بعد الأعراض التنفسية.",
          "التسمم الدموي في المولود:",
          "- بعض foals المصابة in utero بتظهر عليها resp. signs & severe mental depression، والموت خلال 3 أيام.",
          "متلازمة الشلل:",
          "- ترنح من بسيط لشديد (slight to severe ataxia)",
          "- شلل جزئي (paresis)",
          "- رقاد ثم موت (recumbence and death)",
          "- و course ممكن يستمر عدة أسابيع.",
        ],
      },
      {
        headingAr: "P.M",
        body: [
          "احتقان في الجهاز التنفسي والرئتين.",
          "الجنين المجهض: احتقان رئوي شديد، ونخر بؤري في الكبد، وأجسام احتواء نووية محبة للحمض (IB) في الخلايا المبطنة للحويصلات والشعب — ودي أهم حاجة في فحص الأنسجة.",
          "اعتلال المخ والحبل الشوكي (encephalomyelopathy).",
        ],
      },
      {
        headingAr: "Diagnosis",
        body: [
          "الصورة الإكلينيكية + آفات التشريح في الجنين المجهض + التشخيص المعملي:",
          "- عزل الفيروس على مزرعة خلايا نسيجية (virus isolation on tissue culture, T.C)",
          "- السيرولوجي (serology): عينتين سيرم (paired serum samples) بينهم أسبوعان → تحول مصلي (seroconversion) وزيادة 4 أضعاف (fold-4) في عيار الأجسام المضادة (Ab titre) = إصابة.",
          "- الباثولوجي النسيجي (histopathology): أجسام إحتواعية حمضية داخل النواة (intranuclear acidophilic IB) في ظهارة الحويصلات والشعب (alveolar and bronchial epithelium).",
        ],
      },
      {
        headingAr: "Treatment",
        body: [
          "مفيش علاج نوعي، لكن بيتدي مضاد حيوي لمنع العدوى الثانوية.",
          "- عزل (isolation)",
          "- علف ملين (laxative food)",
          "- مياه شرب ثابتة",
          "- راحة تامة (complete rest)",
          "- علاج داعم (supportive treatment)",
        ],
      },
      {
        headingAr: "Prevention & Vaccination",
        body: [
          "- عزل الحيوانات المصابة (isolation of the infected animals)",
          "- حجر بيطري (quarantine)",
          "- إجراءات نظافة (hygienic measures) وتطهير (disinfection)",
          "- تحصين (vaccination)",
          "اللقاحات: live (attenuated) & inactivated — الاتنين متوفرين.",
          "التحصين بيدي short term protection — لأن Herpes ما بيعملش long standing immunity (بيفضل كامن/معطل في الجسم).",
          "بيتعطى عند 3–4 شهور من العمر، ويتكرر كل 3–4 شهور.",
          "اللقاح المثبط (inactivated vaccine) هو الموصى بيه في الأفراس الحامل.",
        ],
      },
      {
        headingAr: "جدول المقارنة: EVA مقابل EVR (من الملزمة — مهم)",
        body: [
        ],
        table: {
          head: ["وجه المقارنة", "EVA", "EVR"],
          rows: [
            ["Abortion rate", "50%", "90%"],
            ["Onset / التوقيت", "Abortion بعد 2–3 شهور", "Abortion بعد الأعراض التنفسية 1–4 شهور (و3–4 شهور حسب الصفحة)"],
            ["علامات إنذارية قبل الإجهاض", "—", "بدون premonitory signs"],
            ["الفيروس", "Arterivirus (Togaviridae)", "Herpes virus (EHV-1، EHV-4)"],
            ["النمو على ECE", "لا ينمو", "ينمو (وكذلك hamster)"],
          ],
        },
      },
    ],
    examPoints: [
      "التعريف (Def): acute febrile contagious + 4 مميزات (resp. signs، neonatal deaths، abortion، neurological signs)",
      "EHV-1 & EHV-4؛ ينمو على T.C & ECE & hamster",
      "Pathogenesis: viremia → lung / nervous tissue / feto-maternal junction (3 نتائج)",
      "الصور الإكلينيكية الأربعة: respiratory، abortion، neonatal septicemia، paralytic syndrome",
      "intranuclear acidophilic inclusion bodies = العلامة المميزة في aborted fetus",
      "الفرق عن EVA: 90% مقابل 50%، & abortion بدون علامات إنذارية، وبيحصل 1–4 شهور بعد الأعراض",
      "ليه التحصين short term وكل 3–4 شهور؟ (Herpes مابيعملش long standing immunity)",
      "Inactivated vaccine هو الموصى به في pregnant mares",
    ],
  },
  {
    slug: "equine-encephalomyelitis",
    courseSlug: "horse-diseases",
    order: 10,
    lectureAr: "المحاضرة 8",
    titleAr: "التهاب المخ والنخاع في الخيل",
    titleEn: "Equine Encephalomyelitis",
    sourcePages: "صفحات 41–42",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "مرض معدٍ بيصيب الخيل، سببه فيروس، وبينتقل بالبعوض.",
          "وبيتميز بـ:",
          "- حمى بسيطة (mild fever)",
          "- اضطراب الوعي (deranged consciousness)",
          "- اضطراب في الحركة (locomotor disturbance)",
          "والنهاية: paralysis and death.",
          "المرض موجود في مصر وبيظهر في صورة حالات West Nile.",
          "ملاحظة من الملزمة: كان بيسمى في الماضي moldy corn disease / mycotoxicosis، & Fusarium بيعمل equine encephalomalacia — وده مرض تاني بيشتبه بيه (آخر المحاضرة).",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "فيروس التهاب المخ والحبل الشوكي في الخيل (EEV) — العائلة Togaviridae، الجنس Alpha virus، وله 3 أنواع سيرولوجية:",
          "- الشرقي (EEE, Eastern)",
          "- الغربي (WEE, Western)",
          "- الفنزويلي (VEE, Venezuelan)",
        ],
      },
      {
        headingAr: "Epidemiology",
        body: [
          "الانتشار:",
          "- الشرقي (EEE) → شرق نهر المسيسيبي (Mississippi)",
          "- الغربي (WEE) → غربه وكندا",
          "- الفنزويلي (VEE) → شمال أمريكا الجنوبية (أمريكا الوسطى والجنوبية)",
          "مصادر العدوى (S.O.I): Swamp birds وبعض cold blooded animals (Crocodile، snakes، amphibians).",
          "الخيل مش مصدر العدوى: الفيروس ما بينتقلش من الخيل للخيل، والخيل بيتصاب by the way = Accidental (عرضي)؛ reservoir هو الطيور المائية والزواحف، والفيروس بيتضاعف في swamp mosquitoes.",
          "طرق العدوى (M.O.I): mainly by mosquitoes — الناقل البيولوجي.",
          "نسبة الإصابة (Morbidity): حوالي 20% وتختلف حسب الظروف المناخية وعدد mosquitoes.",
          "نسبة النفوق: في EEE و VEE من 40 لـ 80%؛ وفي WEE من 20 لـ 30%.",
          "بينتقل للإنسان (zoonotic) — العدوى ممكن تتنقل للإنسان والقردة.",
          "دورة الانتقال (كما رُسمت في الملزمة): Swamp birds & cold blooded animals → mosquitoes → Man / Horses / Monkeys → other birds → swamp mosquitoes. والدورة بتفضل قائمة في wildlife، & mosquito لو دخلت البيئة المستأنسة بتنقل الفيروس للخيل والإنسان والقردة بالصدفة.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "العدوى ← تكاثر واسع في الدم خلال فترة الحضانة (من 1 لـ 3 أسابيع) ← وجود الفيروس في الدم ←:",
          "- حمى، اكتئاب، فقدان شهية (fever, depression, anorexia)",
          "- الجهاز العصبي المركزي (CNS) → تلف الخلايا العصبية (damage of neurons) → علامات عصبية (nervous signs)",
        ],
      },
      {
        headingAr: "Clinical signs",
        body: [
          "حمى وانخفاض في الحالة وفقدان شهية (بسبب وجود الفيروس في الدم).",
          "العلامات العصبية المبكرة: فرط حساسية للمس والصوت (مع تشنجات)، هياج مؤقت، رعشة في عضلات الكتف، عدم ارتياح، مشي أعمى في دايرة، وانخفاض شديد في الحالة النفسية.",
          "ثم Stage of Paralysis.",
        ],
      },
      {
        headingAr: "P.M",
        body: [
          "مفيش آفات عيانية (no gross lesions).",
          "فحص الأنسجة في المخ: تجمع خلايا لمفاوية حول الأوعية (perivascular cuffing) في أغشية المخ، وتلف في الخلايا العصبية، ونخر مسيل (liquefactive necrosis)، ونزيف مخي — وكلها تغييرات ميكروسكوبية مش عيانية.",
        ],
      },
      {
        headingAr: "Diagnosis & Treatment",
        body: [
          "الصورة الإكلينيكية + التشخيص المعملي:",
          "- عزل الفيروس (virus isolation) من الدم والسائل النخاعي (CSF) وأنسجة المخ، ويُحقن في الفئران",
          "- السيرولوجي (serology): HI & CFT & VNT",
          "- الباثولوجي النسيجي (histopathology)",
          "مفيش علاج نوعي، لكن راحة كاملة وتمريض وعلاج داعم (فرشة كويسة وتقليب الحيوان المضطجع).",
        ],
      },
      {
        headingAr: "Prevention",
        body: [
          "- مكافحة الحشرات (insect control)",
          "- حجر بيطري (quarantine)",
          "- تحصين (vaccination) بلقاح مقتول (inactivated vaccine)، جرعتان بفاصل 10 أيام، وتتكرر سنويًا",
          "العمر: 3 شهور لو الأم غير محصّنة، و 6 شهور لو الأم محصّنة.",
        ],
      },
    ],
    examPoints: [
      "EEM: 3 serotypes (EEE/WEE/VEE) وتوزيعها الجغرافي، & FR: EEE & VEE 40–80% & WEE 20–30%",
      "ليه الخيل accidental host؟ لأن الطيور المائية والزواحف بتعمل reservoir",
      "Histopathology: perivascular cuffing، damage of neurons، liquefactive necrosis، cerebral hemorrhage (و no gross lesions)",
    ],
  },
  {
    slug: "eia",
    courseSlug: "horse-diseases",
    order: 11,
    lectureAr: "المحاضرة 8",
    titleAr: "أنيميا الخيل المعدية",
    titleEn: "Equine Infectious Anemia (EIA)",
    sourcePages: "صفحات 43–44",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "اسم آخر: Swamp fever — سُمي كده لأنه بيعمل أنيميا، & swamp fever من الأماكن اللي فيها مياه ومستنقعات.",
          "التعريف (Def): It is an acute, subacute or chronic infectious disease affecting equine. Caused by virus، وبيتميز بـ long relapsing illness.",
          "فيه 3 forms: Acute / Sub-acute / Chronic.",
          "معدٍ بين الأنواع وليس بين الأفراد (infectious not contagious)، ومحتاج وسيلة أو عامل مساعد — مش انتقال مباشر، زي الإيدز اللي هو نقص مناعة.",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "العائلة (Family): Retroviridae، Genus: Lentivirus، SPP: EIA — قريب من HIV.",
          "بينمو على TC.",
          "الفيروس بيستمر لفترة طويلة (18 سنة)، & capable of antigenic drift زي AIDS.",
        ],
      },
      {
        headingAr: "Epidemiology",
        body: [
          "مصادر العدوى (S.O.I): diseased animals & carrier animals.",
          "وأهم مصدر للعدوى هو الحيوان الحامل (carrier).",
          "طرق العدوى (M.O.I): Flies and mosquitoes، IU (intra-uterine)، milk to foals، instruments.",
          "كل السلالات والأعمار susceptible، لكن underfed & parasitized أكثر عرضة.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "1. Primary entry and infection of macrophages → تحطيم الفيروس وعرض مكوناته (Ag presenting cell).",
          "2. Production of antibodies ضد المكونات antigenic → تكون Ag-Ab complexes في circulation.",
          "3. Ag-Ab reaction بتعمل fragility لـ RBCs مع hemolysis → أنيميا — مع إن الفيروس نفسه مش جوه RBCs، والأعراض مرتبطة بـ Ag-Ab complex.",
          "4. Ab بت restraining لـ virus replication… لكن الفيروس بيعمل antigenic drift → variant جديد → Ab القديمة مابقتش توقف الفيروس → new cycle & new clinical episode = النوبات المتكررة.",
          "5. Ag-Ab complex بتترسب على RBCs & glomeruli وأماكن مختلفة.",
        ],
      },
      {
        headingAr: "Clinical signs",
        body: [
          "حمى متقطعة؛ انخفاض في الحالة؛ أنيميا شديدة؛ نقط نزفية في الأغشية المخاطية (petechiation).",
          "الصورة الحادة بتستمر من 3 لـ 5 أيام وتنتهي بالموت أو تتحول لصورة تحت حادة؛ والانتكاسة (relapse) بتحصل بعد أسبوع أو اتنين أو بعد شهر أو اتنين.",
        ],
      },
      {
        headingAr: "P.M",
        body: [
          "نزيف نقطي في الكلى والطحال والكبد.",
          "والنزيف مرتبط بالأنيميا + thrombocytopenia: نقص clotting factors.",
        ],
      },
      {
        headingAr: "Diagnosis & Treatment & Prevention",
        body: [
          "التشخيص (Diagnosis): clinical picture صعبة / غير مميزة؛ Lab: hematology، virus isolation on TC، Serology: AGID & cELISA.",
          "العلاج: مفيش علاج نوعي، لكن مضادات حيوية لمنع العدوى الثانوية؛ نقل دم وسوائل بالوريد؛ وعلاج داعم.",
          "الوقاية (Prevention): Insect control؛ disinfection of needles؛ لا يوجد vaccine بسبب antigenic drift.",
        ],
      },
    ],
    examPoints: [
      "EIA = Retroviridae/Lentivirus، antigenic drift، 18 سنة، والأنيميا سببها Ag-Ab complex على RBCs",
      "EIA: مفيش vaccine بسبب antigenic drift؛ والتشخيص AGID & cELISA",
    ],
  },
  {
    slug: "moldy-corn-disease",
    courseSlug: "horse-diseases",
    order: 12,
    lectureAr: "المحاضرة 8",
    titleAr: "تسمم الذرة العفنة",
    titleEn: "Moldy corn disease (equine encephalomalacia)",
    sourcePages: "صفحة 45",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "مرض الذرة المتعفنة (moldy corn disease) = تلين المخ في الخيل (equine encephalomalacia) → تسمم فطري (mycotoxicosis) بسبب فطر Fusarium.",
        ],
      },
      {
        headingAr: "الوقاية والعلاج",
        body: [
          "1. Avoid feeding of corn (لو الذرة متعفنة)",
          "2. Charcoal مع الأكل لامتصاص mycotoxin",
          "3. Fluid therapy",
          "4. Dexamethasone لتقليل inflammation meninges",
        ],
      },
      {
        headingAr: "ملاحظة إكلينيكية",
        body: [
          "الحيوان بيبقى واقف (standing position)، ويمشي في دواير، ويموت واقف.",
        ],
      },
    ],
    examPoints: [
      "Moldy corn = Fusarium → equine encephalomalacia، والعلاج charcoal & dexamethasone",
    ],
  },
  {
    slug: "strongylosis",
    courseSlug: "horse-diseases",
    order: 13,
    lectureAr: "المحاضرة 9 — Lec 10 part 1",
    titleAr: "السترونجيلس",
    titleEn: "Strongylosis",
    sourcePages: "صفحات 46–47",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "أهم مرض طفيلي في الخيل، سببه الطور البالغ والطور اليرقي من الديدان القوية الكبيرة والصغيرة.",
          "الديدان القوية عائلة كبيرة فيها صغير وكبير، وخد بالك إن اليرقة والطور البالغ الاتنين بيعملوا المرض.",
        ],
      },
      {
        headingAr: "Etiology",
        body: [
          "الأنواع: Strongylus vulgaris (الأهم، واليرقة هي الخطيرة)، و S. edentatus، و S. equinus، و Triodontophorus spp.، و Trichonema spp.",
        ],
      },
      {
        headingAr: "Life cycle",
        body: [
          "1. Adult في large intestine & colon → eggs in feces → Oral embryonated egg",
          "2. Molt: L1 → L2 → L3 (infective stage on grasses) → ingestion → large intestine",
          "3. Migration في Cranial mesenteric artery وفروعه، & iliac artery؛ و L3 بتخترق الجدار",
          "4. larva بتقعد في الشريان حوالي شهرين (2m) وتتكون بؤرة/جيب، ثم تتغذى وتتحول",
          "5. L4 → serous mm. of intestine → nodules → lumen of large intestine",
          "هجرة S. equinus: الدورة البابية ← الكبد ← الأمعاء الغليظة ← الرباط الكبدي الكلوي (وبعدها بترجع للأمعاء الغليظة). وفي التشريح: اليرقات موجودة في الرباط.",
        ],
      },
      {
        headingAr: "Pathogenesis (6 نقاط من الملزمة)",
        body: [
        ],
        table: {
          head: ["الآلية", "الشرح والنتيجة"],
          rows: [
            ["① Thromboarteritis", "larva قعدت في الشريان 2m وعملت thrombus، وبهجرتها بتعمل damage of tunica intima."],
            ["② Verminous aneurysm", "تمزق larva للجدار + thrombus بيقلل قطر الشريان = dilatation → aneurysm، وبيتحس كـ pulsating swelling في rectal exam."],
            ["③ Embolism with infarction", "thrombus بيبقى emboli بتتنقل لشرايين صغيرة في الأوعية اللي بتغذي جدار الأمعاء → infarction → Severe colic."],
            ["④ Partial occlusion of iliac artery", "occlusion جزئي → Verminous lameness في الأرجل الخلفية: العضلة بتشتغل over working & O2 بيقل → muscle fatigue → lameness (بيمشي وبعدين يتعب)."],
            ["⑤ Blood sucking", "adult بيمتص الدم → Anemia."],
            ["⑥ Enteritis", "نتيجة تغذية وتكسير Strongylus."],
          ],
        },
      },
      {
        headingAr: "Parasitic colic",
        body: [
          "لاحظ: partial occlusion بسبب verminous aneurysm عند origin بتاعه؛ لكن larva في mesenteric أو iliac artery، & adult في large intestine، & eggs في fecal matter.",
        ],
      },
      {
        headingAr: "Clinical signs",
        body: [
          "إسهال بريحة كريهة جدًا؛ أنيميا؛ تمدد شرياني دودي (verminous aneurysm) بيتحس بالفحص الشرجي؛ مغص؛ قلة شهية؛ شعر خشن؛ حالة جسمانية سيئة أو هزال؛ عرج؛ ضمور في عضلات الفخذ.",
        ],
      },
      {
        headingAr: "Diagnosis",
        body: [
          "الصورة الإكلينيكية؛ الفحص الطفيلي ← بيض؛ الفحص الشرجي ← التمدد الشرياني الدودي.",
          "ملاحظة: eggs بتتشابه بين الأنواع، & adult في large intestine.",
        ],
      },
      {
        headingAr: "Treatment",
        body: [
          "- إيفرمكتين (Ivermectin) 0.2 mg/kg عن طريق الفم (oral)",
          "- ثيابندازول (Thiabendazole) 66 mg/kg عن طريق الفم (oral)",
          "- ميبندازول (Mebendazole) 5–10 mg/kg عن طريق الفم (oral)",
        ],
      },
      {
        headingAr: "Prevention",
        body: [
          "زي ما في التهاب المعدة والأمعاء الطفيلي.",
        ],
      },
      {
        headingAr: "Case (من الملزمة)",
        body: [
          "حالة: مهر عمره 18 شهر دخل العيادة بحالة عامة سيئة ونوبات مغص، والفحص بيّن عرج بيزيد شدته مع المجهود. التشخيص المتوقع؟ داء الديدان القوية.",
        ],
      },
    ],
    examPoints: [
      "6 آليات لـ pathogenesis بالترتيب: thromboarteritis → aneurysm → embolism/infarction → partial occlusion iliac → bl. sucking → enteritis",
      "ليه verminous lameness بتحصل؟ (partial occlusion + muscle fatigue عند المجهود)",
      "verminous aneurysm بتتحس بـ rectal exam كـ pulsating swelling",
      "الجرعات: Ivermectin 0.2 mg/kg، Thiabendazole 66 mg/kg، Mebendazole 5–10 mg/kg",
    ],
  },
  {
    slug: "habronemiasis",
    courseSlug: "horse-diseases",
    order: 14,
    lectureAr: "تكملة المحاضرة 9",
    titleAr: "الهابرونيميازس والديدان المعوية والبوتس والدورين",
    titleEn: "Habronemiasis, Horse bots, Dourine",
    sourcePages: "صفحات 48–50",
    sections: [
      {
        headingAr: "Habronemiasis (Summer Sore) — التعريف",
        body: [
          "مرض معدٍ بيصيب الخيل، سببه Habronema spp.، وبيتميز بآفات حبيبية في الجلد والتهاب معدة بسيط.",
          "المسبب (Etiology): H. musca, H. microstoma, H. megastoma.",
        ],
      },
      {
        headingAr: "Habronemiasis — Life cycle",
        body: [
          "دورة حياة الذبابة: بيضة ← يرقة ← عذراء ← ذبابة.",
          "دورة حياة Habronema: الطور البالغ في المعدة ← البيض بيفقس في الأمعاء ← L1 ← في البراز (والذباب بيتغذى عليه) ← يرقة الذبابة ← الذبابة البالغة وهي شايلة L3 في أجزاء فمها ← ترسيبها على العين أو الجرح أو الفم.",
        ],
      },
      {
        headingAr: "Habronemiasis — إزاي بتتحول لـ Summer Sore؟",
        body: [
          "لو adult fly حطت L3 حول الفم / الشفتين → Gastric habronemiasis (الدورة الطبيعية للطفيلي بتكمل): nematode → stomach → catarrhal gastritis → inappetance، colic، poor condition.",
          "لكن لو deposition حصل على wound exudate أو ocular discharge → Cutaneous أو Ophthalmic Habronemiasis؛ و L3 بتفضل تعمل irritation في الجلد / العين، والدورة ما بتكملش في stomach.",
          "في العين: medial canthus → severe inflammatory granuloma — no tendency to heal؛ ولو اتشالت بترجع تاني بسبب استمرار deposition L3 → وده اللي بيخليها Summer Sore.",
          "جرح في الرجل ← الإفرازات بتجذب الذبابة ← ترسيب اليرقة L3.",
        ],
      },
      {
        headingAr: "Habronemiasis — Clinical signs",
        body: [
        ],
        table: {
          head: ["النوع", "الأعراض"],
          rows: [
            ["Gastric", "Poor condition، Rough coat، Colic، Reduced appetite"],
            ["Cutaneous", "Granulomatous lesions في head، leg، & withers — no tendency to heal"],
            ["Conjunctival (Ophthalmic)", "Conjunctivitis مع watery ocular discharge — not responding to ophthalmic therapy"],
          ],
        },
      },
      {
        headingAr: "Habronemiasis — Diagnosis & Treatment & Prevention",
        body: [
          "التشخيص (Diagnosis): clinical picture, seasonal incidence, skin biopsy.",
          "العلاج (Treatment): Ivermectin 0.2 mg/kg (Equivil); Trichlorphon 40 mg/kg; surgical interference; local antibiotic + corticosteroid to reduce the granulomatous lesion.",
          "الوقاية (Prevention): control of flies, treatment of wounds, disposal of manure.",
        ],
      },
      {
        headingAr: "Horse Bots — Gastrophilus larvae infestation — التعريف",
        body: [
          "مرض طفيلي في الخيل سببه يرقات Gastrophilus، وبيتميز بحالة جسمانية سيئة ونوبات مغص متكررة.",
          "المسبب (Etiology): G. nasalis, G. haemorrhoidalis, G. intestinalis.",
        ],
      },
      {
        headingAr: "Horse Bots — Cycle of infection",
        body: [
          "الذبابة الكبيرة بتقعد حوالي 5 أسابيع كذبابة طايرة، وبتضع البيض على forearm بتاع الحيوان.",
          "اللحس بيحفز الفقس ← البيضة تفقس ← يرقات ← التهاب فم في الغشاء المخاطي، واليرقة في جدار المعدة بتظهر عليها أشواك ومقسمة.",
          "اليرقات بتقعد حوالي 10 شهور في المعدة ← تهيج، والتهاب معدة شديد، وثقب في المعدة، والتهاب بريتوني شديد.",
          "اليرقة بتنزل مع البراز، لونها أحمر أو بني، مقسمة، حوالي 2 سم، وأوقات بتنزل من الأنف أو مع القيء.",
        ],
      },
      {
        headingAr: "Horse Bots — Pathogenesis & Clinical findings",
        body: [
          "الباثوجينيسيس: التهاب فم · التهاب معدة · ثقب · تعطيل الهضم (وجود يرقات كتير بيقلل الهضم الميكانيكي).",
          "العلامات الإكلينيكية: حالة جسمانية سيئة، قلة شهية، مغص بسيط، وانخفاض القدرة على العمل.",
          "وممكن يحصل death بسبب perforation في stomach.",
        ],
      },
      {
        headingAr: "Horse Bots — Diagnosis",
        body: [
          "1. Presence of eggs on hair (shoulder / forearm)",
          "2. Presence of larvae in feces",
          "3. Presence of larvae in stomach during P.M",
          "تنبيه من الملزمة (غلط شائع): Bot مش cestoda ولا trematoda — هي larva of fly بتقعد في stomach.",
        ],
      },
      {
        headingAr: "Horse Bots — Treatment & Control",
        body: [
          "العلاج (Treatment): Ivermectin 0.2 mg/kg oral (Equivil).",
          "ملاحظة: الإيفوميك بالحقن غير مناسب للخيول لأنه من Macrolides.",
          "السيطرة (Control): control of flies by repellent; control of larvae by treatment; faecal control; periodical medication.",
        ],
      },
      {
        headingAr: "Dourine — التعريف",
        body: [
          "مرض تناسلي في الخيل، سببه Trypanosoma equiperdum، وبيتميز بـ:",
          "- تورم في الأعضاء التناسلية (genital edema)",
          "- ألواح جلدية (dermal plaques)",
          "- شلل نهائي (terminal paralysis)",
          "الشكل: T. equiperdum مش مميز، وشبه T. evansi: غشاء متموج (undulating membrane) وسوط حر.",
          "الطفيل مش بيفضل في الدم، إنما في سوائل الأنسجة.",
          "ملاحظة: الأمراض المنقولة جنسيًا في الخيل هي EVA و Dourine.",
        ],
      },
      {
        headingAr: "Dourine — Occurrence & Transmission",
        body: [
          "الانتشار (Occurrence): اتشال من أوروبا وأمريكا الشمالية، لكن لسه موجود في بعض مناطق أفريقيا وآسيا وأمريكا الجنوبية.",
          "الانتقال: بالجماع (coitus).",
        ],
      },
      {
        headingAr: "Dourine — Clinical signs",
        body: [
          "- إفراز مخاطي من المهبل والإحليل (mucoid vaginal and urethral discharge) في الأنثى والذكر",
          "- حمى متكررة (recurrent fever)",
          "في الأنثى: edema في genitalia & vulva & udder، وممكن يمتد لـ abdominal wall.",
          "في الذكر: edema في scrotum & prepuce، وممكن يمتد لـ abdominal wall.",
          "- تقرح الغشاء المخاطي التناسلي (ulceration of the genital mucosa) & ألواح متقرحة (ulcerative plaques) في منطقة الخاصرة (flank)",
          "- غزو الجهاز العصبي المركزي (invasion to CNS) → علامات عصبية (nervous signs): عدم توازن (incoordination) & ترنح (ataxia) & شلل (paralysis, terminal paralysis)",
        ],
      },
      {
        headingAr: "Dourine — Diagnosis & Treatment & Control",
        body: [
          "التشخيص (Diagnosis): clinical picture, CFT؛ detection of the protozoan is difficult.",
          "ممكن يظهر في blood film لكن صعب.",
          "العلاج (Treatment): Quinapyramine sulphate & Diminazene aceturate.",
          "مع الحرص من خطر anaphylaxis.",
          "السيطرة (Control): detection of infected animal; castration of stallion & elimination of mares; control of breeding.",
        ],
      },
    ],
    examPoints: [
      "3 صور (gastric / cutaneous / conjunctival) وعلامة «no tendency to heal» و medial canthus",
      "3 طرق لتشخيص Bots (eggs on hair، larvae in feces، larvae in stomach at PM)",
      "Dourine: venereal، T. equiperdum في tissue fluid، 3 علامات المميزة، والعلاج مع خطر anaphylaxis",
    ],
  },
  {
    slug: "mange-oxyuris",
    courseSlug: "horse-diseases",
    order: 15,
    lectureAr: "المحاضرة 10",
    titleAr: "الجرب والأوكسيورس",
    titleEn: "Mange and Oxyuris",
    sourcePages: "صفحات 52–55",
    sections: [
      {
        headingAr: "Mange — التعريف",
        body: [
          "مرض شديد العدوى بيصيب الخيل، سببه أجناس مختلفة من الحلم (mites)، وبيتميز بآفات جلدية في صورة مناطق غير منتظمة من الاحمرار وتساقط الشعر (alopecia) وقشور وحكة.",
        ],
      },
      {
        headingAr: "Mange — Etiology (Mites)",
        body: [
          "الأنواع: Sarcoptic و Psoroptic و Chorioptic و Demodex و Otodex.",
          "الحلم Demodex بيعيش في بصيلات الشعر، والحلم Otodex في الأذن.",
        ],
      },
      {
        headingAr: "Mange — Cycle of infection",
        body: [
          "الطور البالغ ذكر أو أنثى ← الأنثى البالغة بتنزل البيض ← الفقس ← يرقات ← انسلاخ ← حورية (nymph) ← انسلاخ ← طور بالغ.",
        ],
      },
      {
        headingAr: "Mange — طريقة عمل mites",
        body: [
          "الحلم بيخترق جسم الحيوان وبيعمل نشاطه بالحفر العميق، يعني بيخترق جدار epidermis ويعمل أنفاق (tunnels).",
          "مثال: Sarcoptic → severe irritation.",
          "وفي حالة superficial: بتشتغل على سطح الشعر / superficial layer → irritation؛ مثال: Psoroptic & Chorioptic.",
          "نوع Psoroptic في الأغنام خطير جدًا لدرجة إنه مرض لازم يتبلغ عنه (notifiable disease)، لأنه بينتقل مباشرة وبيصيب الحيوانات وبيوت بسرعة في الشمس.",
        ],
      },
      {
        headingAr: "Mange — Pathogenesis (Sarcoptic) بالتفصيل",
        body: [
          "1. Deep burrowing → severe irritation، لأن mite بتعمل tunnels تحت الجلد فلازم تقتل epidermis.",
          "2. Tunnel formation means destruction of cells → release of histamine → severe itchy reaction.",
          "3. مع استمرار الحكة: exudation of serous fluid → once exposure to air it does dryness → crust formation.",
          "4. + تكرار الحكة → hyperkeratosis → زيادة في سمك الجلد (thickness) وشكل الجلد يبقى wrinkled، وأحيانًا covered with chalky like material.",
        ],
      },
      {
        headingAr: "Mange — Hosts & Species",
        body: [
          "النوع Sarcoptic بيصيب: الكلاب والخيل والجمال والإنسان والأبقار.",
          "الجنس Sarcoptes scabiei وله سلالات مختلفة حسب العائل: الجمال var. camellia؛ الخيل var. equi؛ الأبقار var. bovis؛ الكلاب var. canis.",
          "كل variant بيعمل specific effect to exert its effect / lesion on its host.",
          "العدوى المتبادلة من الجرب بين الإنسان والحيوان موجودة، لكن في الإنسان بتبقى التهاب جلدي مؤقت مش بيكمل، فمش خطيرة على الإنسان (ولو أصاب الإنسان بيصيب مجموعة بسيطة من الشعر وممكن يعمل التهاب وإحمرار حوالين المنطقة).",
        ],
      },
      {
        headingAr: "Mange — الأعراض والآفات الظاهرة",
        body: [
          "تهيج، وأنفاق، وتدمير للخلايا، وإفراز هستامين، وحكة، واضطرابات سلوكية.",
          "الآفة العيانية: احمرار؛ وانقباض الجلد مع الحكة الشديدة بيخلي الجلد يتجعد؛ والحيوان بيحتك في أي حاجة فيعمل جروح؛ وأحيانًا يبقى مجعد والجلد حالته سيئة.",
        ],
      },
      {
        headingAr: "Mange — أشكال المرض في الخيل وعلاقتها بالتشخيص (مهم)",
        body: [
        ],
        table: {
          head: ["Form", "المكان", "الميكروب المتوقع في skin scraping"],
          rows: [
            ["① Head mange", "منطقة الرأس", "Sarcoptic scabiei var. equi"],
            ["② Body mange", "منطقة البطن", "Psoroptic"],
            ["③ Leg or tail mange", "leg / tail", "Chorioptic"],
          ],
        },
      },
      {
        headingAr: "Mange — Life cycle & Mode of transmission",
        body: [
          "دورة حياة الحلم بتاخد من 3 لـ 4 أسابيع.",
          "الاختلاط بالحيوان والراعي اللي بيلمس الحيوان → inanimate object → الحيوان يفرك جسمه في الجدار فيترك mites في المكان (different stages).",
          "هل كل stages infective؟ لأ — فيه stage معينة فقط سائدة: Larva / nymph / Adult.",
          "الأطوار بتعيش على الحيطان أو السرج أو الفرشة أو حبال الحيوان لمدة تصل لأسبوعين.",
        ],
      },
      {
        headingAr: "Mange — The problem of mange: recurrency (سؤال مهم)",
        body: [
          "ليه المرض بيرجع تاني؟",
          "- ① ملايين من eggs بتفضل بعد العلاج وبتفقس بعدين → hatching → الإصابة ترجع",
          "- ② Adult & larva & nymph موجودة على الجدار / الأبواب / الأدوات / الفرشة → تنتقل لواحد تاني لو grooming / may reinfected again",
          "الحل: ① Care about the surrounding area (الحيوان + اللي حواليه) ② Frequent application of medication → وكده تقدر تتخلص تمامًا من mange.",
        ],
      },
      {
        headingAr: "Mange — Treatment",
        body: [
          "العلاج الموضعي: كل مضادات الحلم — زي Diazinon و Pyrethrin: المبيد بيوصل جوه القشرة (بعد ما تتشقق) ويموت الحلم؛ وكمان بيعمل تأثير ملطف للجلد (emollient) وسرعة في إصلاح الجلد.",
          "العلاج بيعمل مفعوله خلال 21 يوم للمنطقة المصابة لو استُخدم أكتر من دورة حياة كاملة.",
          "العلاج الجهازي: Ivermectin مرتين، مرة كل 14 يوم.",
          "البيئة: اضرب عين على البيئة المحيطة بالحيوان — acaricide spray أو soaking the instruments & disinfect.",
          "في dog mange: العلامة المميزة وجود Otodex، وبتتكشف بـ otoscope (منظار الأذن) — تشوف mite بتتحرك جوه تجويف الأذن؛ وبنقط ear drops للتخلص من mites.",
        ],
      },
      {
        headingAr: "Oxyuris",
        body: [
          "نوع من nematode بتعيش في large intestine؛ Adult female حوالي 8 سم (طويلة) & male قصير.",
          "الأنثى بتحط بيض وبيفقس يرقات. والأنثى مش بتتغذى، وبتطلع البيض مع الفضلات، وعشان كده مش بتعمل علامات وجودها في الأمعاء ولا في البراز — بتطلع تدفع البيض من فتحة الشرج؛ ومعاها مادة أسمنتية بتربط البيض وبتخليه يلزق في المنطقة اللي حوالين فتحة الشرج → ودي دودة الأوكسيورس.",
          "العلاج (Treatment): Piperazine (can get rid of it).",
          "الأعراض: anal opening irritation → itch reaction، وبيمثل dermatitis في المنطقة اللي حواليها، وأثر الحكة بيعمل حاجات.",
          "التشخيص (Diagnosis): ارفع الذيل وامسح شريط لزق واضح على منطقة perineum → تلاقي البيض موجود؛ وأحيانًا شريط اللزق بيدخل على anal opening وتشوف Oxyuris.",
        ],
      },
    ],
    examPoints: [
      "Def mange بعناصره الأربعة (erythema، alopecia، crusts، itchy reaction)",
      "5 أجناس من mites + مكان كل واحد (Otodex ear، Demodex hair follicle)",
      "deep burrowing (Sarcoptic) مقابل superficial (Psoroptic / Chorioptic)",
      "3 forms في الخيل وعلاقتها بـ scraping (head → Sarcoptic var. equi، body → Psoroptic، leg/tail → Chorioptic)",
      "life cycle 3–4 أسابيع، & stages تعيش على الأدوات أسبوعين، & infective stages (larva / nymph / adult)",
      "ليه recurrency بتحصل؟ والحل: frequent medication + surrounding area",
      "Topical (Diazinon، Pyrethrin) + systemic (Ivermectin مرة كل 14 يوم مرتين)، و 21 يوم",
      "Oxyuris: female 8 سم، anal irritation، cement material، والتشخيص بشريط اللزق على perineum",
    ],
  },
  {
    slug: "border-disease",
    courseSlug: "sheep-diseases",
    order: 1,
    lectureAr: "المحاضرة 1",
    titleAr: "مرض الحدود (Border disease)",
    titleEn: "Border disease (BD) / Hairy Shaker",
    sourcePages: "صفحات 3–4",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض الحدود (Border disease) مرض فيروسي خلقي في الأغنام، بيتميز بإجهاض وولادة أجنة ميتة (abortion & stillbirth) وولادة حملان صغيرة وضعيفة، ونسبة متغيرة منهم بيظهر عليها رعشة (tremor) وتشوه في شكل الجسم (abnormal body conformation) وصوف شعري (hairy fleece)، ودي اللي بنسميها «hairy shaker» أو «fuzzy lambs».",
          "- ليه الاسم؟ اكتشفوا المرض على حدود بريطانيا فسموه Border disease، والحمل بيتولد بـ hairy fleece (شعر مش صوف)، وعنده tremors in head مستمرة كأن راسه هزاز، فبقى Hairy Shaker.",
          "- المرض زمان كان معروف إنه بيعمل congenital anomalies & abortion في calf، لكن في الأغنام congenital anomalies قليلة، ومعاه BD واحد منها، ومعاه Akabane.",
        ],
      },
      {
        headingAr: "السبب Etiology",
        body: [
          "- المسبب فيروس Border disease (BDV)، وهو من نوع pestivirus في عائلة togaviridae.",
          "- قريب جدًا من فيروس hog cholera وفيروس bovine viral diarrhea (BVD).",
        ],
      },
      {
        headingAr: "طريقة الحدوث Pathogenesis",
        body: [
          "- مدة الحمل في الأغنام 5 شهور (150 يوم)، ومقسومة 3 مراحل: من 0 لـ 60، ومن 60 لـ 85، ومن 85 لـ 150 (وقت الولادة). وحسب ما العدوى تحصل في أنهي مرحلة، النتيجة بتختلف تمامًا.",
        ],
        table: {
          head: ["مرحلة العدوى", "حالة جهاز المناعة للجنين", "النتيجة"],
          rows: [
            ["0 – 60 يوم", "الجنين لسه من غير جهاز مناعي (مناعة لسه ما اتكوّنش)", "Early embryonic death · poor conception · repeat breeder؛ ولو الجنين اتكوّن خالص بعد fertilization: fetal death / fetal resorption / fetal mummification / abortion. وأهم نتيجة: PI (Persistently Infected) lamb"],
            ["60 – 85 يوم", "الجهاز المناعي ابتدى يتكوّن بس لسه مش كامل", "Small weak lamb, unthrifty · congenital tremors + camel long legs + domed head · hairy fleece deeply pigmented · ويموت خلال أسبوع · وممكن fetal mummification"],
            ["بعد 85 يوم", "المناعة اتعملت خلاص", "Lambing immunocompetent lambs containing Ab، الحمل بيتولد طبيعي من غير أي مشاكل"],
          ],
        },
      },
      {
        headingAr: "أهم نقطة: الحمل المصاب PI",
        body: [
          "- الحمل المصاب بشكل مستمر (PI = persistently infected = immune-tolerant lamb = persistent viremic lamb): بيتولد عادي من غير إجهاض، بس شايل الفيروس طول عمره.",
          "- أول بيحصل امتى؟ لو العدوى حصلت في أول 60 يوم والجنين لسه معندوش مناعة، الفيروس بيدخل والجهاز المناعي بيعتبره جزء من الجسم، فمش بيعمل Ab ضده، عشان كده بنقول عليه immune-tolerant.",
          "- يعني إيه persistent viremic؟ يعني الفيروس موجود في الدم على طول، فالحيوان ده مصدر عدوى لباقي القطيع.",
          "- العدوى الفوقية (super infection): لو الحيوان كان immune tolerant واتعرض لعدوى تانية، بيبقى زي mucosal disease، وبيظهر عليه تقرحات في الفم وحمى وإسهال.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- التشخيص بيعتمد على العلامات الإكلينيكية (clinical signs)، ولو فيه صفة تشريحية (PM).",
          "- و confirmation: virus isolation أو detection of Ab.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- العلاج أعراضي بس (symptomatic treatment).",
        ],
      },
      {
        headingAr: "التحكم والوقاية Control and prevention",
        body: [
          "- مفيش تحصين (no vaccine).",
          "- تحصين BVD بتاع البقر مش مستخدم في الغنم: الاتنين من نفس العائلة (pestivirus) بس أنواع مختلفة، ولازم نفرق عشان محدش يتلخبط.",
        ],
      },
    ],
    examPoints: [
      "العدوى في أول 60 يوم = persistent viremic / immune-tolerant lamb، وده مصدر العدوى للقطيع، و BD بيعمل abortion + congenital anomalies",
      "RVF بيعمل abortion بس من غير anomalies",
    ],
  },
  {
    slug: "rift-valley-fever",
    courseSlug: "sheep-diseases",
    order: 2,
    lectureAr: "المحاضرة 1",
    titleAr: "حمى الوادي المتصدع (RVF)",
    titleEn: "Rift Valley Fever (RVF) / Infectious Enzootic Hepatitis",
    sourcePages: "صفحات 4–6",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض فيروسي حاد بينتقل بالحشرات: hepatitis وموت عالي في الصغار، وإجهاض في الحوامل، ومرض شبيه بالإنفلونزا في الإنسان.",
          "- مرض فيروسي حاد بالحمى وينتقل بالمفصليات (acute febrile arthropod-borne viral disease)، بيصيب الأغنام والماعز والأبقار والإنسان وأنواع حيوانية تانية.",
          "- بيتميز بـ hepatitis & high mortality في الصغار، ومعاه abortion في الحيوانات الحامل، وفي الإنسان influenza-like disease.",
          "- مش موجود أصلًا في مصر. اسمه من منطقة Rift Valley في كينيا اللي اكتشفوه فيها. ودخل مصر سنة 1977 وكان بيعمل مشاكل كبيرة في «البني آدم» مش الحيوانات: حوالي 600 شخص حصلهم عمى لأن المرض بيعمل retinal hemorrhage.",
          "- سنة 1993 استخدموا التحصين الحي في مصر فحصل abortion في الحيوانات الحوامل.",
          "- وسنة 2000 المرض طلع من أفريقيا لليمن وجنوب السعودية.",
        ],
      },
      {
        headingAr: "السبب Etiology",
        body: [
          "- المسبب فيروس RVF، وهو phlebovirus من عائلة Bunyaviridae، وفيروس RNA أحادي الشريط (single stranded).",
          "- بيفضل ثابت برا جسم العائل (stable outside the host): محتفظ بقدرته على العدوى في الظروف البيئية القاسية.",
          "- بيتعطل بـ strong solutions of sodium or calcium hypochlorite.",
        ],
      },
      {
        headingAr: "الحيوانات اللي بتصاب",
        body: [
          "- المرض الإكلينيكي اتشاف بس في: الأغنام والماعز والأبقار والجاموس والجمال والإنسان (sheep, goats, cattle, buffalo, camel, man).",
          "- فيه age-related innate resistance واضحة: نسبة الوفاة في الحملان أقل من أسبوع تعدي 90%، لكن في الحملان أكبر من أسبوع تنزل لـ 20%.",
          "- غير abortion، العدوى في الحيوانات البالغة subacute.",
        ],
      },
      {
        headingAr: "الانتقال Transmission",
        body: [
          "- الأوبئة (epidemics) بتبدأ بعضة بعوض مصاب، غالبًا من جنس Aedes.",
          "- مرض RVF بينتقل بالحشرات (insect-borne)، فهو معدٍ بين الأنواع (infectious) وليس بين الأفراد (contagious) بالنسبة للحيوانات. لكن في الإنسان بيتنقل بالاتصال المباشر (direct contact).",
        ],
      },
      {
        headingAr: "طريقة الحدوث Pathogenesis",
        body: [
          "- الانتقال عبر المبيض (trans-ovarian transmission) في بعوضة Aedes: البعوضة تاخد دم فيه الفيروس، وتحط الفيروس في egg بتاعها؛ ولو الجو مناسب يحصل فقس (hatching) فالبيض ينزل مصاب، ولو الجو مش مناسب تفضل eggs موجودة سنة أو سنتين من غير ما تفقس.",
          "- عشان كده المرض دايًما مرتبط بـ severe climatic conditions: أمطار شديدة، انهيار سدود، فيضان، وكل مياه راكدة (حصل قبل كده في السنغال). وده اللي يخلي water management مهم في control.",
          "- الفيروس بيدخل بالقرصة: liver → spleen → replication → viremia → يرجع تاني على الكبد.",
          "- في الحيوان الصغير: كمية الفيروس كبيرة → massive hepatic necrosis → death.",
          "- في الحيوان الكبير وصحته كويسة: كمية الفيروس قليلة → focal hepatic necrosis → jaundice → من غير موت. وطالما فيه infection في الكبد، لازم يبقى فيه jaundice associated.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الإجهاض ممكن يحصل في أي مرحلة من مراحل الحمل.",
          "- الجنين المجهض autolyzed (متحلل) ومنفوخ leathery، على عكس Brucella.",
        ],
        table: {
          head: ["الصورة", "الأعراض"],
          rows: [
            ["Per acute — Newborn أقل من أسبوع", "Fever · Stops suckling · Abdominal pain · Incoordination ثم Death"],
            ["Acute — Calves / lambs أكبر من أسبوع (عمر 3–4 شهور)", "Fever · Abdominal pain · Diarrhea (ممكن bloody) · وممكن stomatitis & erosion & ulcer في الفم (مش دايًما، يعني مش عرض ثابت)"],
            ["Sub acute — Adult", "Abortion · Jaundice · Drop of milk yield · Mild anorexia"],
          ],
        },
      },
      {
        headingAr: "الصفة التشريحية Necropsy",
        body: [
          "- لو شكيت في حيوان عنده RVF متعملش تشريح، لأن المرض بينتقل للإنسان بـ direct contact وبـ inhalation. والدفن هنا مهم جدًا عشان مناخدش العدوى.",
          "- الميكروسكوبي: بؤر محددة (well defined primary foci) من نخر تجلطي شديد (severe coagulative necrosis) مع أجسام احتواء سيتوبلازمية محبة للحمض (acidophilic intracytoplasmic inclusion bodies) في خلايا الكبد.",
          "- الآفات الأساسية: نخر كبدي واسع (extensive hepatic necrosis)؛ والكبد أصفر فاتح وعليه نزيف تحت المحفظة (sub-capsular hemorrhage)؛ ونزيف في معظم الأعضاء والأنسجة.",
          "- بالعين: الكبد enlarged & friable (لو مسكته يتقطع)، وفيه necrotic area لونها أبيض.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تاريخ الحالة والصفة التشريحية (case history & PM).",
          "- التأكيد: عزل الفيروس (virus isolation) أو كشف Ag / Ab. وكشف Ag شغال حتى لو الحيوان ميت.",
        ],
      },
      {
        headingAr: "الوقاية والسيطرة Control and prevention",
        body: [
          "- مرض خطير، فهو notifiable disease (زي Glanders) & notification مهم.",
          "- مكافحة الحشرات (insect control)، وممنوع نطلع الحيوانات برا بالليل بعد المغرب لأن دي فترة نشاط الحشرات.",
          "- الطوارد (repellents) زي الليمون.",
          "- إدارة المياه (water management): الأمطار الشديدة، البرك، المستنقعات، وأي مياه راكدة.",
          "- التحصين: الأفضل الميت وليس الحي. عيوب الحي: ممكن يعمل عدوى، ولو حقنته لحيوان حامل يعمل إجهاض، وميزته إنه بيقعد 3 سنين من غير ما نحصّن. أما الميت فأخطر عيوبه إنه مش بيقعد فترة طويلة، والفترة بين التحصين والتاني قليلة.",
        ],
      },
    ],
    examPoints: [
      "RVF highly zoonotic، متشرحش. والفرق بينه وبين Infectious Necrotic Hepatitis: التسمية متشابهة بس واحد Enzootic والتاني Necrotic، والاتنين بيأثروا على الكبد",
    ],
  },
  {
    slug: "ppr-stomatitis",
    courseSlug: "sheep-diseases",
    order: 3,
    lectureAr: "المحاضرة 2",
    titleAr: "طاعون المجترات الصغيرة (PPR)",
    titleEn: "Pest des Petits Ruminants (PPR) / Stomatitis",
    sourcePages: "صفحات 6–7",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- طاعون المجترات الصغيرة: مرض فيروسي شديد العدوى، بيصيب الماعز والأغنام (Highly contagious viral disease).",
          "- أهم أعراضه التلاتة:",
          "1. Fever",
          "2. Diarrhea",
          "3. Stomatitis",
          "- أسماء تانية: Goat plague، وطاعون المجترات الصغيرة. أول ما تسمع PPR اعرف إن فيه stomatitis، يعني هفتح بق الحيوان هالقي erosion & ulcer، والأونر بيقول «الغنم البق بقى مطبوخ».",
          "- الماعز أولًا ثم الأغنام. مش موجود في فرنسا، لكن اتعرف في المستعمرات الفرنسية بالمغرب، وهو من أهم أمراض الماعز.",
        ],
      },
      {
        headingAr: "السبب Etiology",
        body: [
          "- العائلة (Family): paramyxoviridae، Genus: morbillivirus.",
          "- نفس genus فيه: PPR · Phocine Distemper (داء الفقمة) · Measles · Canine Distemper.",
          "- وأهمية الكلام ده: لو استخدمت تحصين Measles (بتاع الإنسان) وحصنت بيه الغنم، هل يدي مناعة؟ أيوه ممكن، لأنهم كلهم نفس genus.",
        ],
      },
      {
        headingAr: "الوبائية Epidemiology",
        body: [
          "- بينتقل بالاتصال المباشر بس، مفيش أي علاقة بالحشرات.",
          "- نسبة النفوق عالية: من 90 لـ 100% في الماعز، و80% في الأغنام، ومنتشر جدًا في الخليج.",
          "- الفيروس highly fragile: بينتقل في مسافة لا تزيد عن 12 متر، عشان كده في control بناخد الحيوانات السليمة ونبعدها عن المريضة بمسافة لا تقل عن 12 متر (على عكس FMD اللي بيعدي 300 كيلو).",
          "- فترة الحضانة (incubation period): 4-10 أيام، ومش أكتر من 10 أيام.",
          "- الأنواع اللي بتصاب: clinical disease في الماعز والأغنام وبعض المجترات الصغيرة البرية الأسيرة.",
          "- الأبقار والجاموس والجمال والخنازير بيعملوا inapparent infection من غير shedding للفيروس، يعني dead-end host.",
          "- الماعز الأول وبعدين الأغنام، وكل ما حجم الحيوان يصغر severity تزيد، والحيوانات الصغيرة (5 شهور أو أقل) أكثر عرضة.",
          "- المرض موجود في مصر ودخل سنة 1987 أو 1989 عن طريق غزالة في حديقة الحيوان، وعشان كده control بيعتمد على تحصين الغزلان كمان مش بس الحيوانات بتاعتنا.",
        ],
      },
      {
        headingAr: "طريقة الحدوث Pathogenesis",
        body: [
          "- المرض cell associated virus، بيهاجم leukocytes وتحديدًا lymphocytes → panleukopenia → immunosuppression.",
          "- عشان كده لو حد عمل CBC هيلاقي عدد قليل من leukocytes وتحديدًا lymphocytes (lymphopenia).",
          "- أحسن مكان لعزل الفيروس: buffy coat، بناخد عينة دم ونعملها centrifugation فبتتقسم 3 طبقات، والطبقة اللي فيها WBCs هي buffy coat.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- يوم 1: Fever (حرارة عالية) والحيوان مش بياكل.",
          "- يوم 2: Erosion في الفم (oral lesion / stomatitis)، لسه مفيش diarrhea.",
          "- يوم 4: الحرارة تنزل ويبدأ diarrhea (وممكن يبقى bloody).",
          "- في الفترة الأولى: lacrimation & salivation & nasal discharge (وممكن يبقى mucopurulent).",
          "- الجفاف بسبب الإسهال، ودي اللي بتقتل الحيوان.",
          "- التهاب رئوي كصورة تنفسية، والحيوان بيعطس.",
          "- وممكن يحصل abortion، والاسم القديم للمرض Stomatitis–Pneumo–Enteritis Syndrome.",
          "- نسبة الوفاة تصل 100% في الماعز.",
          "- أهم توقيت لعزل الفيروس: في الأول ممكن نعزله من buffy coat أو من nasal discharge أو ocular discharge. المهم نعزل في اليوم 4 أو 5، قبل ما mucopurulent البكتيريا تدخل والبيئة تبقى غير مناسبة لنمو الفيروس.",
        ],
      },
      {
        headingAr: "الصفة التشريحية Postmortem",
        body: [
          "- من بعيد: منطقة anus حواليها fecal matter (كان فيه diarrhea) & emaciation.",
          "- تفتح الفم: oral lesions.",
          "- الأمعاء: zebra striping & abomasum: area of congestion.",
          "- احتقان في كل الجهاز الهضمي والجهاز التنفسي، ومعاه التهاب رئوي في الرئة (لأنه بيعمل تسمم دموي septicemia).",
          "- الخطوط الحمرا والبيضا في الأمعاء (zebra striping) مش علامة قاطعة (pathognomonic)، موجودة كمان في BD، ونادرًا في بعض الأمراض التانية.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis & differential",
        body: [
          "- العلامات الإكلينيكية · صورة الدم (CBC) · الوبائية · نسبة إصابة ونفوق عالية · تاريخ الحالة.",
          "- لو عايز تعمل تأكيد: virus isolation أو antibody detection، ويفضل Agar Gel Immunodiffusion (AGID).",
          "- التفريق (Differential diagnosis): FMD (بيعمل oral lesions) · HS (بيعمل pneumonia) · RVF (ساعات بيعمل stomatitis & diarrhea) · POX · ORF.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- مفيش علاج نوعي، والعلاج أعراضي بس: 1. سبراي مضاد حيوي للتقرحات في الفم 2. مضاد التهاب 3. سوائل بالوريد (fluid therapy)، لأن الحيوان بيموت من الجفاف.",
        ],
      },
      {
        headingAr: "التحصين والسيطرة Vaccination & control",
        body: [
          "- التحصين بيكرر كل سنة. لو الأم محصنة، colostrum بيحمي الصغير لحد 4 شهور.",
          "- التحصين ضد PPR مينفعش قبل 4 شهور؛ والصح إنه يتاخد بعد 6 شهور ويتكرر كل سنة، وده فعال.",
          "- لو حصل outbreak: 1. العزل (quarantine) ومنع الدخول والخروج · 2. قياس الحرارات، الحرارة الطبيعية معناها إما سليم أو لسه في incubation period · 3. Emergency vaccination للحيوانات السليمة، والتحصين هنا بيشتغل من اليوم التالت.",
        ],
      },
    ],
    examPoints: [
      "PPR = stomatitis + diarrhea + fever & panleukopenia، وعزل من buffy coat",
      "cattle / buffalo / camel / pig = dead-end host (inapparent infection من غير shedding)",
    ],
  },
  {
    slug: "blue-tongue",
    courseSlug: "sheep-diseases",
    order: 4,
    lectureAr: "المحاضرة 2",
    titleAr: "اللسان الأزرق (Blue tongue)",
    titleEn: "Blue tongue disease (BT) / PseudoFMD",
    sourcePages: "صفحات 8–9",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض فيروسي بينتقل بالحشرات: تقرحات في الفم، ومعاها coronitis وعرج، وإجهاض وتشوهات جنينية، وأشهر علامة فيه نزيف عند قاعدة الشريان الرئوي.",
          "- مرض فيروسي بينتقل بالحشرات، معدٍ بين الأنواع وليس بين الأفراد (infectious non-contagious insect borne)، بيصيب أساسًا الأغنام وأحيانًا الأبقار والماعز، وبيتميز بـ:",
          "1. Erosion and ulcers in the mouth",
          "2. Coronitis and lameness",
          "3. Abortion and congenital abnormalities",
          "- ليه الاسم؟ blue tongue = cyanosis في اللسان، بس مش شرط تلاقيها. وعلامة تانية إنه بيعمل edema في منطقة head فتلقى الراس منفوخة، وده اللي يخلي حد يخلط بينه وبين big head disease؛ وحد تاني يقول الحيوان بياكل عادي فمفيش مشكلة، وحد تالت يقول كان فيه تعبانين في المنطقة والحيوان اتقرص.",
        ],
      },
      {
        headingAr: "السبب Etiology",
        body: [
          "- العائلة (Family): Reoviridae، Genus: Orbivirus.",
          "- الفيروس RNA ومقسم لـ 10 segments، ولما يحصل multiplication لأكتر من نوع في نفس الوقت بيحصل reassortment بين segments فيطلع serotype جديد.",
          "- عدد serotypes وصل 28، وكل سنة بيطلع نوع جديد بسبب reassortment. عشان كده مش بنلاقي vaccine شامل: الهند بتحصن ضد 5 serotypes، وفي مصر مفيش vaccine.",
          "- للمقارنة: FMD كان 7 serotypes، لكن BT بيكوّن 28 serotype.",
        ],
      },
      {
        headingAr: "الوبائية والنقل Epidemiology & transmission",
        body: [
          "- معدٍ بين الأنواع وليس بين الأفراد (infectious وليس contagious)، مفيش اتصال مباشر، وبينتشر في فصول الحشرات.",
          "- النقل مش بالبعوض Aedes، لكن بـ Culicoides (الهاموش)، وهو نفس اللي كان ناقل Akabane.",
          "- الانتقال البيولوجي (biological transmission): Culicoides تعض الحيوان وتاخد العدوى، لكن مش قادرة تنقل الفيروس للحيوان اللي جنبها إلا بعد ما تقعد جواها فترة تكاثر (propagation) من 10 لـ 12 يوم. والبعوض بينقل ميكانيكيًا (mechanically) في 10-14 يوم.",
          "- الانتقال عبر المشيمة (trans-placental): أيوه، عشان كده بيعمل إجهاض وتشوهات خلقية، وممكن كمان ينتقل بالتناسل (venereal).",
        ],
      },
      {
        headingAr: "الأنواع والمراضة Species & morbidity",
        body: [
          "- الأغنام هي اللي بتظهر عليها أعراض شديدة (severe signs).",
          "- الماعز والأبقار والجاموس والجمال: sub-clinical disease. والماعز بتاخد المرض من الأبقار لأن مناعتها قليلة، ولو ظهر عليها بيكون بشكل ضعيف وممكن متموتش.",
          "- نسبة النفوق عالية قد تصل 50%، أما نسبة الإصابة فبتعتمد على وجود الحشرات: فيه حشرات = نسبة إصابة عالية، مفيش حشرات = قليلة. والاتنين عاليين في الأغنام.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "1. Fever",
          "2. Facial edema",
          "3. Fetus abortion",
          "4. Fetus congenital anomalies",
          "5. Foot lameness بسبب Coronitis (severe hyperemic coronary pad)",
          "- وممكن blue tongue / cyanosis / ulcer / congestion في face، بس في حالات كتير (حوالي 90%) ممكن متتلاقيهاش.",
          "- وممكن Oral area of necrosis & salivation.",
          "- تورم الراس (edema) ممكن في الراس كله، وممكن في منطقة الشفايف.",
          "- التهاب التاج (coronitis) بيتشاف كتير مع الأغنام البيضا (مارينو): منطقة الحافر كلها محمرة وفيها عرج شديد.",
        ],
      },
      {
        headingAr: "الصفة التشريحية Postmortem",
        body: [
          "- أشهر وأهم حاجة: hemorrhage at the base of the pulmonary artery. تفتح فتحة في بداية الشريان الرئوي عند دخوله مع القلب، تلاقي 4 أو 5 نقط حمرا كأن حد ضرب المكان ده، ودي pathognomonic lesion.",
          "- احتقان في كل الأعضاء.",
          "- المرض بيأثر على vascular endothelium & endothelial cells بتاعة الأوعية هي target organs.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis & differential",
        body: [
          "1. Case history & PM lesion",
          "2. Clinical signs",
          "3. epidemiology",
          "- التفريق (Differential diagnosis): FMD · PPR · Contagious pustular dermatitis · ORF · Foot rot.",
          "- وكذلك SE deficiency: المواليد الصغيرة بتقف كأنها واقفة على جمر، ومش قادرة تقف على رجلها (laminitis)، وده اللي ممكن حد يشخصه غلط، وعشان كده مينفعش تشخص من صورة؛ لازم تروح بنفسك وتفحص الحيوان.",
        ],
      },
      {
        headingAr: "العلاج والسيطرة Treatment & control",
        body: [
          "- مفيش علاج نوعي، والعلاج أعراضي بس.",
          "- التحصين بيتعمل على حسب serotype (28 serotype = مش بنلاقي تغطية كاملة).",
          "- مكافحة الحشرات: مبيدات · إيواء (housing) · طارد (repellant)، لأنه بينتقل بالحشرات.",
        ],
      },
    ],
    examPoints: [
      "BT = hemorrhage at the base of the pulmonary artery (pathognomonic)",
      "النقل بـ Culicoides biological transmission، 10-12 يوم بعد",
      "serotype 28 · infectious not contagious",
    ],
  },
  {
    slug: "sheep-goat-pox",
    courseSlug: "sheep-diseases",
    order: 5,
    lectureAr: "المحاضرة 3",
    titleAr: "جُدري الأغنام والماعز (POX)",
    titleEn: "Sheep & Goat POX",
    sourcePages: "صفحات 9–10",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض جلدي حاد شديد العدوى: lesions بتمر بـ 5 مراحل، وفي الصغار بيدخل الأعضاء الداخلية ونسبة الوفاة عالية.",
          "- مرض جلدي حاد وشديد العدوى (acute highly contagious skin disease)، بيتميز بآفات جدري نموذجية (typical POX lesions) على الشفايف والوش أو أي جزء من الجلد.",
          "- وساعات ممكن يقتل (sometimes it can cause death)، لأن lesion مش بس على الجلد: في الصورة الشديدة بيدخل internal organs ويعمل pneumonia في الرئة و enteritis في GIT.",
        ],
      },
      {
        headingAr: "السبب Etiology",
        body: [
          "- العائلة (Family): Poxviridae، Genus: Capripoxvirus (قريب من LSD = Lumpy skin disease).",
          "- المسبب فيروس DNA، وبيعمل أجسام احتواء سيتوبلازمية محبة للحمض (intracytoplasmic inclusion bodies).",
          "- مقاوم: قادر يعيش في البيئة لمدة قد تصل لسنة، فبالتالي هو فيروس كبير (large virus) ومقاوم.",
          "- ومن عائلة Poxviridae: Orthopoxvirus (Cow pox / Buffalo pox / Bovine papular dermatitis) & Parapoxvirus (ORF / Pseudocowpox) & Capripoxvirus (Sheep & Goat pox / LSD).",
        ],
      },
      {
        headingAr: "الوبائية وطرق العدوى Epidemiology & transmission",
        body: [
          "- بينتقل بالاتصال المباشر وغير المباشر عن طريق:",
          "1. skin abrasions",
          "2. Insect",
          "3. Inhalation",
          "- إزاي ينتقل بـ inhalation؟ lesion اللي على الجلد من برا موجود كمان جوا، فأول ما الحيوان يعطس الفيروس بيطلع في nasal discharge، ودي نقطة مهمة.",
        ],
      },
      {
        headingAr: "الأنواع اللي بتصاب Susceptible animals",
        body: [
          "- الأغنام والماعز والجاموس والبقر (ودي من الأساسيات). وكل الأعمار susceptible، بس على حسب العمر بياخد إما severe form أو mild form.",
          "- الأعمار الصغيرة (أغنام أو غيرها) highly susceptible وبتاخد enteric form، والمرض قاتل في العمر الصغير. أما adult sheep and goat فالمرض ممكن ميبقاش ملحوظ فيهم.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الصورة بتختلف بالعمر: في الحيوان الكبير بيبقى mild form، وفي الصغير severe form.",
        ],
        table: {
          head: ["الصورة", "العمر", "التفاصيل"],
          rows: [
            ["Mild form", "Adult", "Lesions في fatty tail & perineum & face، وممكن حوالين العين، وممكن جوه الفم، وممكن على الضرع. حرارة الحيوان طبيعية وبيأكل طبيعي"],
            ["Severe form", "Young", "Skin lesions + respiratory signs (pneumonia) + GIT (مش منتشر) ← systemic. نسبة الوفاة عالية قد تصل 90%"],
          ],
        },
      },
      {
        headingAr: "الباثوجينيسيس: مراحل تكوّن الآفة (lesion)",
        body: [
          "1. Macule (حتة حمرا، erythema)",
          "2. Papule (بترتفع شوية، elevated)",
          "3. Vesicle",
          "4. Pustule (فيها fluid)",
          "5. Scab ثم Scar، وبيدخلها neutrophils (pus)",
          "- فترة الحضانة (incubation period): 3-15 يوم.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- العلامات الإكلينيكية · آفة التشريح · عزل الفيروس · كشف الأجسام المضادة (Ab detection) · الوبائية.",
          "- آفات الأنسجة: أجسام احتواء سيتوبلازمية كبيرة محبة للحمض، وكمان الميكروسكوب الإلكتروني.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- الصورة البسيطة: علاج موضعي، مطهر موضعي + سبراي مضاد حيوي موضعي، وغسل الآفة بأي مياه فاترة أو دافية، وبعدين مطهر بسيط وبعده سبراي مضاد حيوي.",
          "- الصورة الشديدة: علاج جهازي، مضاد التهاب + مضاد حيوي + رافعات مناعة. ولو فيه كحة فاتأكد إن نسبة النفوق هتبقى عالية جدًا.",
        ],
      },
      {
        headingAr: "السيطرة والتحصين Control & vaccination",
        body: [
          "- الفيروس resistant وبيقعد فترة طويلة في التربة، فـ disinfection مهمة جدًا: sodium hypochlorite (NaOCl) & bleach.",
          "- التحصين: لقاح حي مستضعف، نفس اللي بنستخدمه في Lumpy (sheep and goat pox vaccine)، بيتاخد داخل الجلد (intra-dermal) في fatty tail، ومدته سنة.",
          "- التفريق (Differential diagnosis): أهم حاجة نفرقه عن ORF (التنين بيعملوا skin lesions).",
        ],
      },
    ],
    examPoints: [
      "POX = 5 مراحل لـ lesion: macule → papule → vesicle → pustule → scab/scar",
      "الصغير severe form = fatality تصل 90%، والكبير mild",
      "التحصين intra-dermal في fatty tail · وفرق العلاج بين mild & severe مهم جدًا لما تتسأل عن عالجات POX",
    ],
  },
  {
    slug: "orf",
    courseSlug: "sheep-diseases",
    order: 6,
    lectureAr: "المحاضرة 3",
    titleAr: "الأورف (ORF / Scabby mouth)",
    titleEn: "ORF / Contagious Pustular Dermatitis",
    sourcePages: "صفحات 10–11",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض جلدي فيروسي شديد العدوى و zoonotic، lesion مقصور على الشفايف، والصغير بيموت من الجوع مش من المرض نفسه.",
          "- مرض جلدي فيروسي شديد العدوى وبيتنقل للإنسان (highly contagious, zoonotic, viral skin disease)، بيصيب الأغنام والماعز والجمال، وبيتميز بآفات جلدية.",
          "- لو شفته مرة مش هتنساه: الغنمة بتيجي وحواف الفم (عند mouth junction) فيها scab شديد واصل لمرحلة كأن فيه papilloma، والحيوان بيموت من starvation.",
        ],
      },
      {
        headingAr: "السبب Etiology",
        body: [
          "- العائلة (Family): Poxviridae، Genus: Parapoxvirus.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الآفة بتبقى عند حواف الفم، وده اللي بيميزه.",
          "- ألم شديد، والحيوان مش قادر يرضع ← كل الوفيات بتكون في حيوانات صغيرة، ويموت من الجوع.",
          "- نسبة 95% من الحالات في الأعمار الصغيرة (mainly).",
          "- المرض في حد ذاته تافه ومش ليه قيمة، لكن لو جه للحملان الصغيرة هيموتها.",
        ],
      },
      {
        headingAr: "التفريق Differential diagnosis",
        body: [
          "- الفرق عن POX: آفة ORF مقصورة على منطقة الشفايف بس، لكن POX بيبقى في الجسم كله.",
          "- الفرق عن PPR: ORF مبيعملش إسهال، ودي أسهل حاجة تفرق بيهم.",
          "- ومن التشخيص التفريقي: البابيلوما (papilloma).",
          "- حالة نادرة: ممكن lesion يدخل جوه ويعمل حاجات شبه POX في الرئة و GIT، ودي حالات قليلة، عشان كده صعب أكلينيكيًا تفرق بين ORF & POX.",
          "- ومرض ORF مبيعملش مشاكل تحت الديل ولا في منطقة الشرج، على عكس POX.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- لازم تجيب softening cream أو oil أو glycerin أو أي حاجة تطري المنطقة دي، وبتحطها كذا مرة لحد ما المنطقة تطرى.",
          "- بعدين تشيل lesion على قد ما تقدر، وخلي بالك عشان مشيلش حتة من الشفايف معاه.",
          "- بعد ما تشيل lesion: antibiotic spray (local)، وكل ده عشان ميعملش secondary bacterial infection.",
        ],
      },
      {
        headingAr: "السيطرة Control",
        body: [
          "- التحصين موجود للأغنام بس: لقاح حي بيتاخد بـ Scabivax وكحت الجلد (skin scarification).",
          "- تحصين الأغنام مينفعش يستخدم للجمال.",
          "- التطهير مهم.",
          "- عنده zoonotic importance، على عكس sheep and goat pox اللي ملهاش zoonotic importance.",
        ],
      },
    ],
    examPoints: [
      "ORF = zoonotic + lesion restricted على الشفايف + مبيعملش diarrhea (فرق عن PPR) + Scabivax للأغنام بس + الوفاة بسبب starvation",
    ],
  },
  {
    slug: "scrapie",
    courseSlug: "sheep-diseases",
    order: 7,
    lectureAr: "المحاضرة 3",
    titleAr: "السكرابي (Scrapie)",
    titleEn: "Scrapie / TSE",
    sourcePages: "صفحات 11–12",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض الحكة: بريونات بتخلي الحيوان يحك في نفسه لحد ما صوفه يقع، ومفيش علاج ولا تحصين.",
        ],
      },
      {
        headingAr: "المعلومات الأساسية",
        body: [
          "- جنون البقر بس بتاع الأغنام والماعز.",
          "- سببه prions، وبيعمل nervous manifestation.",
          "- بينتقل بـ trans-placenta أو عن طريق ingestion of infected animal.",
          "- ملوش علاج وملوش vaccine، والحالات اللي بتصاب بـ Scrapie بتكون 100% ميتة.",
          "- بيتخلف عن جنون البقر في حاجة واحدة: بيسموه مرض الحكة، الحيوان بيحك في نفسه ويحك ضد أي حاجة صلبة (rubbing and itching against hard object)، فالصوف بيقع، ودي من أهم علامات المرض.",
          "- الكشف بيعتمد على حاجة واحدة بس: بعد ما الحيوان يموت، تاخد المخ وتشوف اعتلال الدماغ الإسفنجي (spongy form encephalopathy).",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "listeriosis",
    courseSlug: "sheep-diseases",
    order: 8,
    lectureAr: "المحاضرة 4",
    titleAr: "الليستيريا (Listeriosis)",
    titleEn: "Listeriosis / Circling disease",
    sourcePages: "صفحات 12–14",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض بكتيري مرتبط بالسيلاج الفاسد، وله 3 صور: septicemic & abortive & nervous (الحيوان بيلف في دايرة).",
          "- مرض معدٍ بيصيب الأغنام وغيرها من الثدييات بما فيها الإنسان، وبيتميز بـ:",
          "1. Encephalitis",
          "2. Abortion",
          "3. Septicemia",
          "- سببه Listeria monocytogenes.",
          "- ليه الاسم؟ كلمة monocytogenes لأنها لو حقنت في أي lab animal بتزوّد monocytes (monocytosis)، بس ده في lab animal فقط مش في الحيوان. و Circling disease لأن الحيوان المصاب بيقعد يلف في دايرة، والاسم ده بييجي في كل animal species وحتى الإنسان.",
          "- المهم تعرف 3 forms: septicemic & abortive & nervous (circling)، وأهمهم circling.",
        ],
      },
      {
        headingAr: "الوبائية Epidemiology",
        body: [
          "- مش contagious بالمعنى المباشر: بتصيب كل animal spp وحتى الإنسان، وبتعيش في كل حاجة.",
          "- موجودة في soil & fecal matter، والحيوان بيبقى طبيعي بس حامل البكتيريا في برازه (carrier).",
          "- لو عندي أكل contaminated وحطيته في التلاجة، دي أحسن حاجة لعزل Listeria: الصح إننا نحط العينة في التلاجة شوية قبل العزل (cold enrichment)، لأن كل الأجواء بتساعد على النمو.",
          "- في مصر: الحالات من أول ديسمبر لـ مايو، يعني الشتا والربيع، ومش هتلاقيها في الحر.",
          "- مرتبطة دايًما بـ silage (البرسيم المكمور) bad quality: pH بتاعه أكبر من 5 = بيئة مناسبة لنمو mycotic infection. و good silage لازم pH أقل من 4.5 (highly acidic).",
          "- طريقة العدوى: البلع أساسًا. والقوارض (rodents) هي الخازن الطبيعي.",
          "- الأنواع القابلة للإصابة: المجترات أساسًا، وأحيانًا الخيل والخنازير والكلاب والقطط والإنسان.",
          "- مسار المرض (Course): 10 أيام.",
          "- المرض sporadic، وده مش outbreak: مثال، قطيع 1000 غنمة مات منهم 450، هو حالات فردية.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الصور التلاتة بتختلف بالمين والعمر:",
        ],
        table: {
          head: ["الصورة", "مين بتجيله", "الأعراض"],
          rows: [
            ["Septicemic form", "الصغار و monogastric (dogs, cats, equine) والإنسان", "Gastroenteritis · Fever (في أول 5 أيام)"],
            ["Abortive form", "الحيوانات الحامل", "Late stage abortion (آخر شهرين من الحمل في الغنم) · Retained placenta · Uterine discharge · وفيه fever بس مش لفترة طويلة"],
            ["Nervous form (most common)", "الحيوانات الكبيرة / ruminants", "Circling in one direction · Unilateral facial paralysis · Dropping of one or both ears · Head deviation & head tilt · Drop of lower jaw · Lip paralysis · Blindness · Micro abscess in brain & opacity"],
          ],
        },
      },
      {
        headingAr: "تفاصيل الصورة العصبية",
        body: [
          "- في المراحل الأخيرة: الحيوان بيبقى recumbent ومش قادر يقوم لوحده، بس لسه قادر يحرك رجله، وفيه ataxia.",
          "- اللف (circling): خراج ميكروسكوبي في حتة معينة من المخ، فالجهة اللي فيها الخراج هو اللي بيلف حواليها، بيلف في نفس المحور زي البرجل.",
          "- الحرارة بتبقى مرتفعة في أول 5 أيام، وبعد كده ترجع طبيعي.",
          "- الشلل النصفي بيتشاف بالعين: عين متضررة من الإضاءة ومش عارف يفتحها والتانية طبيعية، ودن متدلية والتانية لأ، وراسه مايلة، ولما تعدلها ترجع تاني.",
        ],
      },
      {
        headingAr: "الصفة التشريحية Postmortem",
        body: [
          "- الصورة العصبية: خراج ميكروسكوبي في المخ، وده مش بيتشاف بالعين المجردة. لو الحيوان جاله Listeriosis ومات وجيت تشرحه، هتلاقي كله طبيعي حتى المخ، فمحتاج فحص أنسجة.",
          "- الصورة التسممية الدموية والإجهاضية: تدور على حاجتين، الكبد والطحال: بؤر نخرية في الكبد، وممكن تشوفها بالعين المجردة، وممكن في الطحال كمان.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis & differential",
        body: [
          "- تاريخ تغذية السيلاج · العلامات الإكلينيكية · آفة التشريح · آفات الأنسجة · عزل البكتيريا (وهو المعيار الذهبي).",
          "- فيه serological test اسمه Anton، مش مستخدم، بس ممكن يتسأل على اسمه في الشفوي.",
          "- التفريق (Differential diagnosis): Polioencephalomalacia (Vit B1 / Thiamine deficiency): الأغنام دماغها بتبقى لورا، وأول ما يلف دماغه لورا بيقوم مقلوب.",
          "- الفرق عن Oestrus Ovis: الطور اليرقي بيعيش في nasal sinus، وساعات يدخل cranial sinus ويعمل حركات زي اللف.",
          "- ومن التفريق كمان: Coenurus cerebralis.",
          "- وكل الأمراض اللي بتعمل abortion.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- الاختيار الأول هو Penicillin بجرعة عالية: 44 ألف IU/kg أول أسبوع، وبعدين 22 ألف IU/kg الأسبوع التاني. وفيه حالات ممكن تدي أسبوع واحد بس وبتدي نتيجة كويسة.",
          "- السلفوناميدات (Borgal): أبحاث قالت إنها كانت أحسن دوا، وبتعتبر أحسن من ناحية النفاذية للـ blood-brain barrier.",
          "- و Oxytetracycline هو الاختيار التالت.",
          "- ومضاد الالتهاب مهم جدًا.",
          "- معظم حالات Listeria، خصوصًا nervous، بتبقى hopeless، ونجاح العلاج بيعتمد على rapid intervention.",
        ],
      },
      {
        headingAr: "السيطرة Control",
        body: [
          "- أهم حاجة good quality silage (pH أقل من 4.5)، وممنوع ندي للحيوان حاجة فيها mold أو عفن.",
          "- فيه تحصين ميت، لكن مش متاح في معظم الدول.",
        ],
      },
    ],
    examPoints: [
      "Listeria = silage فاسد pH > 5 + circling + micro abscess (بس بـ histopathology) + Penicillin 44 ألف ثم 22 ألف + Anton test بالاسم",
    ],
  },
  {
    slug: "coenurosis",
    courseSlug: "sheep-diseases",
    order: 9,
    lectureAr: "المحاضرة 4",
    titleAr: "السينوريازس (Coenurosis)",
    titleEn: "Coenurosis",
    sourcePages: "صفحة 14",
    sections: [
      {
        headingAr: "التعريف والمسبب Definition & etiology",
        body: [
          "- كيس في المخ من مرحلة يرقية لدودة الكلب: circling & blindness من غير حرارة، والعلاج ممكن ميجيبش نتيجة.",
          "- غزو المخ والحبل الشوكي بالطور الوسطي بتاع Taenia multiceps (Coenurus cerebralis).",
          "- الطور الوسطي بتاع Taenia multiceps اسمه Coenurus cerebralis.",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathogenesis",
        body: [
          "- الكلب المصاب بينزل eggs مع fecal matter، والغنمة بتاكل البرسيم الملوث ده.",
          "- البيضة تدخل intestine وتتحرر منها Oncosphere اللي فيها Hexacanth embryo، وتدخل blood circulation وتوصل لـ brain & spinal cord.",
          "- مسار المرض هنا ممكن يبقى من 3 لـ 6 شهور، على عكس Listeria اللي كانت 10 أيام. ودي حاجة تساعدني أفرق بين المرضين، بالإضافة للحرارة: Listeria فيها حرارة، هنا لأ.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- مفيش حرارة، فيه circling & blindness.",
          "- الحيوان ممكن يقعد شهر كامل طبيعي، بيأكل وبيلف، وفي الآخر يا إما يتحسن (regression) يا إما يموت، وبنسبة كبيرة جدًا بيموت.",
          "- بيحصل متفرقًا (sporadic).",
        ],
      },
      {
        headingAr: "التشخيص والعلاج والسيطرة Diagnosis, treatment & control",
        body: [
          "- التشخيص (Diagnosis): Radiology.",
          "- العلاج (Treatment): Albendazole 25 mg/kg لمدة 6 أيام ورا بعض؛ وأحيانًا ممكن Fenbendazole أو Praziquantel (بتاع Cestode) ميجيبش أي نتيجة. وفي الإنسان ممكن يتعالج جراحيًا.",
          "- السيطرة (Control): 1. عالج الحيوان المصاب، لأنه ممكن يتدبح في المجازر ويرموه والكلب ياكله · 2. عالج الكلاب المصابة · 3. Hygienic disposal للحيوانات المصابة في المجازر · 4. منع تلوث العليقة ببراز الكلاب.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "oestrus-ovis",
    courseSlug: "sheep-diseases",
    order: 10,
    lectureAr: "المحاضرة 4",
    titleAr: "ذبابة الأنف (Oestrus Ovis)",
    titleEn: "Oestrus Ovis",
    sourcePages: "صفحات 14–15",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- ذبابة ترمي يرقاتها في المناخير: عطس وإفراز مخاطي من غير حرارة، والعلاج Ivermectin.",
        ],
      },
      {
        headingAr: "المسبب ودورة الحياة Etiology & life cycle",
        body: [
          "- الطفيل Oestrus Ovis حشرة (ذبابة) بتعمل تأثير مرضي في الحيوان أو حتى في الإنسان.",
          "- الحشرة البالغة بتطير حوالين الحيوان أو الإنسان وتقعد تزن، فالحيوان مبيأكلش كويس خالص.",
          "- الحشرة مش بتحط بيض مباشرة: اليرقة بتنزل وهي L1، ولما توصل للـ nasal sinus تتحول لـ L2، وبيبقى ليها مخالب وبتيبقى مقسمة، وتقعد تقطع في الغشاء المخاطي.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- التهاب أنف (rhinitis) · عطس · كحة · إفرازات مخاطية صديدية (mucopurulent discharge)، وممكن تدخل عدوى بكتيرية.",
          "- مفيش أي ارتفاع في درجة الحرارة.",
          "- اليرقة تقعد حوالي 5 أو 6 شهور في المنطقة دي، والحيوان يعطس فتنزل اليرقة في الأرض وتبقى مرئية؛ تقعد أسبوع في التربة وبعد كده يحصلها تعذر (pupation) وتتحول لحشرة بالغة، والحشرة البالغة تعيش أسبوع أو اتنين وبعدين تموت.",
          "- في بعض الحالات L2 تدخل cranial sinus وتعمل damage في brain.",
          "- على عكس Listeria، مفيش circling هنا خالص.",
        ],
      },
      {
        headingAr: "التشخيص والعلاج والسيطرة Diagnosis, treatment & control",
        body: [
          "- الصفة التشريحية هنا مهمة جدًا وتساعد في التشخيص.",
          "- العلاج (Treatment): Ivermectin 200 microgram/kg.",
          "- السيطرة (Control): insect control & repellant.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "caseous-lymphadenitis",
    courseSlug: "sheep-diseases",
    order: 11,
    lectureAr: "المحاضرة 5",
    titleAr: "الالتهاب العقدي الجبني (CLA)",
    titleEn: "Caseous lymphadenitis (CLA) / Pseudotuberculosis",
    sourcePages: "صفحات 15–17",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- خراريج في lymph nodes السطحية، صديدها أخضر وشبه الجبنة، ومرض مزمن صعب يخرج من القطيع.",
          "- مرض بكتيري مزمن (chronic infectious disease) بيصيب الأغنام والماعز والجمال، وبيتميز بتكوين خراريج (Abscess formation) أساسًا في واحد أو أكتر من superficial lymph nodes (Superficial form)، ونادرًا في visceral lymph nodes (Internal form) والأعضاء.",
          "- سببه Corynebacterium pseudotuberculosis biotype 1 (Ovine biotype).",
          "- والزم تفرقه عن اسمه كمان: السل الكاذب Pseudotuberculosis، والنوع التاني Ulcerative lymphangitis اللي سببه نفس البكتيريا لكن biotype 2، والنوع ده بيعمل كمان edematous skin disease في الجاموس.",
          "- الأونر بييجي يشتكي إن جسم الغنمة مليان خراريج، وتحديدًا في lymph nodes السطحية. وأشهر الخراريج الداخلية في Bronchial lymph node أو Hepatic lymph node.",
          "- مهم جدًا بسبب كترته: غنمة واحدة كفاية، خلال أسبوع أو اتنين يكون انتشر في القطيع كله.",
          "- الخراج بتبقى عامل زي الجبنة، وفي المراحل الأخيرة لونه أخضر شوية (greenish).",
        ],
      },
      {
        headingAr: "المسبب والتوكسين (Toxin)",
        body: [
          "- بكتيريا Corynebacterium دي جرام موجب (gram +ve)، وبتطلع سم خارجي (exotoxin) اسمه phospholipase D، وده المسؤول عن حدوث المرض (pathogenesis)، وموجود كمان في التحصين.",
        ],
      },
      {
        headingAr: "طرق العدوى Routes of infection",
        body: [
          "1. Skin wounds and abrasions: Shearing · Docking · Lambing · Surgical operations · Castration",
          "2. Ingestion and inhalation",
          "- ليه ينتقل بـ ingestion أو inhalation؟ لأن lymph nodes السطحية مش بس هي المتأثرة، بتأثر على الداخلية كمان، فممكن تلاقي خراريج في الرئة.",
          "- في بعض الحالات ممكن تدخل في internal tissue نفسه: مش بس hepatic lymph node، وكمان liver نفسه فيه كور، ولما تفتحها تلاقي صديد لونه أخضر، ونفس الكلام في lung.",
          "- فترة الحضانة (incubation period) طويلة، لحد 90 يوم.",
        ],
      },
      {
        headingAr: "الصور Forms",
        body: [
          "- ثلاث صور، والفرق بينهم في مكان localization:",
        ],
        table: {
          head: ["الصورة", "التفاصيل"],
          rows: [
            ["External forms", "Abscess في lymph node أو أكتر من superficial / external. No fever"],
            ["Internal / Visceral forms", "بتدخل internal lymph node والأعضاء الداخلية (lung, kidney, liver) → Pneumonia · Thin ewe syndrome"],
            ["Mixed form", "External + Internal"],
          ],
        },
      },
      {
        headingAr: "Pneumonia & Thin ewe syndrome",
        body: [
          "- الالتهاب الرئوي بيحصل لو المكان (localization) في bronchial lymph node أو الرئة، والانتقال ممكن يبقى بالاستنشاق (inhalation)، والحيوان حرارته بتروح وتيجي.",
          "- متلازمة النعجة النحيفة (thin ewe syndrome): النعجة تيجي كأنها سنة ما أكلتش، نحيفة جدًا، وده بيحصل لو المكان (localization) في hepatic lymph node.",
          "- ومن ضمن الحاجات اللي بتسبب thin ewe syndrome كمان: TB (الحقيقي) & ParaTB & CLA & Parasitic gastroenteritis.",
        ],
      },
      {
        headingAr: "الصفة التشريحية Postmortem",
        body: [
          "- الشكل البصلي (onion like appearance) في الأغنام (مش في الماعز)، والصديد لونه أخضر.",
          "- السبب: الميكروب بيتخانق مع خلايا neutrophils، والجسم بيعمل capsule، وبعدين جزء من الميكروب يطلع ويتخانق مع شوية تاني ويعمل capsule تاني، فتبقى طبقات زي البصلة.",
          "- في الحالات اللي بتموت: ممكن تلاقي panophthalmitis & nasal discharge وحاجات تانية غريبة. لكن الأساس إن الحالة كانت موجودة والحيوان كان عايش بيها زي الفل، يعني مش هي اللي موتته.",
          "- ومرض CLA مش بيموت أصلًا: مرض مزمن (chronic disease)، وفترة الحضانة طويلة ومساره طويل.",
          "- ويأكد تاني: المرض في 3 حيوانات sheep & goat & camel، لكن cattle مش بتحيلها CLA، والجاموس بيجيله Suppurative Lymphangitis، ولو هيّا هي، بيجيله Lumpy skin disease.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تاريخ الحالة (Case history) · العلامات الإكلينيكية (Clinical signs) · الصفة التشريحية (Necropsy findings) · السيرولوجي (Serology).",
          "- التأكيد بيعتمد على اختبار perforation بتاع Corynebacterium.",
          "- اختبار Strauss: لو عندي العينة اللي أنا جيبها وحقنتها في ذكر فار هندي (male guinea pig) داخل البريتون (intraperitoneal) → يحصل التهاب خصية بشكل الفراولة (strawberry orchitis)، يعني خصية حمرا عليها نقط تخليها شبه الفراولة.",
          "- ولو اتسألت في الشفوي: إيه الميكروبات اللي بتعمل Strauss reaction؟ → Corynebacterium · Brucella · Glanders.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- الاختيار الأول هو Penicillin، بس فيه مشكلة: في المعمل (in vitro) بتلاقيه حساس جدًا ويموت على طول، لكن في الحيوان نفسه الميكروب بيتخانق مع خلايا الجسم ويعمل محفظة (capsule)، فقوة الدخول بتاعته (penetration power) ضعيفة.",
          "- بكتيريا Corynebacterium pseudotuberculosis محاطة بمحفظة (capsule) ومادة جبنية (caseous material)، وده بيعمل حاجز بيمنع الدوا (Penicillin) يوصل للميكروب، فحتى لو الدوا قوي مش هيعرف يدخل للهدف.",
          "- فيه ناس قالت إن قوة دخول Erythromycin في الأنسجة أحسن من Penicillin، فممكن تديها معاه، لكن الأساس هو Penicillin.",
          "- العلاج = surgical + medicinal: تقعد تعمل surgical interference لحد ما abscess يستوي (ripening)، وبعد ما يفتح تنضفه وتعمل complete sterilization للمكان.",
          "- و control مش بس علاج: المرض ده صعب جدًا خروجه من القطيع. لو دخل قطيع هتلاقي كله مصاب، فلو عندك حالة واحدة في مزرعة free، الأحسن تروح تتخلص منها بسرعة (مش بتتدبح وتتاكل).",
        ],
      },
      {
        headingAr: "السيطرة والتحصين Control & vaccination",
        body: [
          "- تحصين فيه whole culture + phospholipase D، وفيه تحصين ثنائي بيجمع Clostridia & CLA، بس مش فعال كويس.",
          "- ترتيب الجز (shearing order): ابدأ دايًما بالحيوان الصغير، وبعدين الكبير، لأن الكبير غالبًا أخد العدوى أكتر من مرة. وكمان: الصغير ← السليم ← المصاب، عشان وإنت بتجز مش تقطع حتة من الغدة (lymph node) وتنقل العدوى لحيوان تاني.",
          "- الغطس (dipping) قبل الجز: ابدأ بالغسيل الأول بعدين الجز، لأن المبيدات الحشرية ومبيدات القراد (insecticide & acaricide) مش بتموت الميكروب (coryne)، فلو جزيت الأول وعملت جروح وبعدين غطست، تلطش الدنيا.",
          "- تبعد الصغيرين عن الكبار، وتعقم surgical tools.",
        ],
      },
    ],
    examPoints: [
      "CLA = onion like appearance (في الأغنام) + greenish pus + phospholipase D + Penicillin لكن penetration ضعيف + Strauss reaction (strawberry orchitis في guinea pig) + thin ewe syndrome لو hepatic lymph node",
    ],
  },
  {
    slug: "brucellosis",
    courseSlug: "sheep-diseases",
    order: 12,
    lectureAr: "المحاضرة 5",
    titleAr: "البروسيلا في الأغنام (Brucellosis)",
    titleEn: "Brucellosis in sheep",
    sourcePages: "صفحة 17",
    sections: [
      {
        headingAr: "الأنواع والمهم Species",
        body: [
          "- بكتيريا B. ovis بتعمل التهاب خصية من جانب واحد في الكباش (unilateral orchitis)، وهي غير معدية للإنسان (non zoonotic). وبكتيريا B. melitensis هي الخطيرة على الإنسان.",
          "- بكتيريا B. ovis في الغنم بتعمل التهاب بربخ الكبش (ram epididymitis)، يعني الكبش ييجي والخصية (testis) واحدة كبيرة، والمرض ده غير معدٍ للإنسان.",
          "- بكتيريا B. melitensis و B. abortus هما اللي بينتقلوا للإنسان (zoonotic).",
          "- هل ممكن الغنمة تصاب بـ B. melitensis أو B. abortus؟ أيوه، وممكن تعمل orchitis كمان.",
          "- بكتيريا B. melitensis هي المشهورة في الغنم والماعز، ورقم واحد، ودي زيها زي الأبقار (cattle): بتعمل التهاب خصية من جانب واحد، ومعاها إجهاض واحتباس المشيمة (retained placenta) وكل الحاجات اللي اتكلمنا عنها.",
          "- اللي بيزيد في Brucella بتاعة الغنم هو B. ovis (unilateral orchitis) & ram epididymitis، وقلنا إنها بتعمل abortion كتير، وإنها non zoonotic.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- لو جاتلك حالة غنم عندها unilateral orchitis، مش شرط إنها B. ovis 100%.",
          "- اختبار Rose Bengal (RBT) مش بيكشف B. ovis، لكنه بيكشف B. melitensis أو B. abortus. فلو عملت RBT وطلع إيجابي (+ve)، يبقى دي واحدة من التنين اللي قلنا إنهم بينتقلوا للإنسان، فالزم تتخلص منها.",
          "- أما لو طلعت -ve، يبقى B. ovis، ومع إنها non zoonotic، الأحسن برضه نتخلص من الحيوان، لأننا عارفين إن مفيش علاج لـ Brucella في العموم.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "chlamydiosis",
    courseSlug: "sheep-diseases",
    order: 13,
    lectureAr: "المحاضرة 5",
    titleAr: "الكلاميديا (Chlamydiosis)",
    titleEn: "Chlamydiosis / Enzootic abortion of ewes",
    sourcePages: "صفحات 17–18",
    sections: [
      {
        headingAr: "التعريف والمسبب Definition & etiology",
        body: [
          "- المرض معروف كمان باسم enzootic abortion of ewes، وبيتميز بإجهاض في آخر أسبوعين من الحمل، والحيوان نفسه طبيعي تمامًا، ومفيش retained placenta.",
          "- بكتيريا Chlamydia هي المسبب، والمرض بتاعها اسمه enzootic abortion of ewes.",
          "- المسبب بكتيريا Chlamydia abortus، وهي معدية (contagious)، وبتعمل abortion & still birth.",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathogenesis",
        body: [
          "- المرحلة المعدية (infective stage) اللي بتنتقل من حيوان لحيوان هي elementary body (EB). و EB بتدخل جسم الحيوان وتقعد تتكاثر وتتشعب وتعمل reticulate body (شبكية)، وده هو طريقة حدوث العدوى (mode of infection).",
        ],
      },
      {
        headingAr: "أهم فروق مقابل Brucella",
        body: [
          "- الاتنين بيعملوا abortion، والفرق بينهم في الجدول:",
        ],
        table: {
          head: ["Brucellosis", "Chlamydiosis"],
          rows: [
            ["بتعمل abortion في التلت الأخير من الحمل (بنسبة 95%)", "بتعمل abortion في آخر أسبوعين من الحمل"],
            ["مرتبطة بـ retained placenta", "(نادرًا) Not associated with retained placenta"],
            ["في Brucella retained placenta موجودة", "في Chlamydia الحيوان بيبقى طبيعي ومش باين عليه أي حاجة، بيعمل abortion وبعدين ياكل ويشرب عادي وكأن حاجة محصلتش؛ واللي بتنزل بس شوية vaginal secretions & fetus"],
          ],
        },
      },
      {
        headingAr: "الصفة التشريحية Postmortem lesions",
        body: [
          "- المشيمة (placenta): بقايا بنية (brownish debris).",
          "- الجنين (fetus): متورم (edematous) ومغطى ببقايا بنية.",
          "- يعني كل اللي هتلاقيه هو brownish exudate موجودة على placenta وعلى fetus.",
          "- للمقارنة: في RVF الجنين كان بنسبة كبيرة mummified.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis & differential",
        body: [
          "- العزل (Isolation) وهو المعيار الذهبي (gold standard) · السيرولوجي (Serology, ELISA) أحسن حاجة بس محتاج حد متخصص · اختبار التثبيت (Complete fixation test).",
          "- التفريق (Differential diagnosis): Brucella · Rift valley fever · Border disease · Listeriosis · Leptospirosis.",
        ],
      },
      {
        headingAr: "العلاج والسيطرة Treatment & control",
        body: [
          "- الاختيار الأول هو Oxytetracycline.",
          "- وفي control: لو عندي حالات اتشخصت Chlamydia، كل الأغنام التانية تيجي في الشهر التالت من الحمل وتاخد جرعتين Oxytetracycline، وده بيمنع subsequent abortion. يعني Oxytetracycline ممكن يستخدم كوقاية لـ pregnant animal.",
          "- وفيه تحصين.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "foot-rot",
    courseSlug: "sheep-diseases",
    order: 14,
    lectureAr: "المحاضرة 6",
    titleAr: "تعفن القدم (Foot rot)",
    titleEn: "Foot rot / Pododermatitis",
    sourcePages: "صفحات 18–20",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض شديد العدوى بين البينتين: بكتيريا التربة بتهيئ الجلد، والبكتيريا المعدية هي اللي بتعمل المرض الحقيقي، وأشهر علامة فيه ريحة كريهة جدًا.",
          "- مرض شديد العدوى (highly contagious) بيصيب الأغنام والماعز، وبيتميز بحاجتين: التهاب في sensitive laminae، والتهاب جلدي بين الأصابع (interdigital dermatitis) اللي بيعمل عرج (lameness) ونقص في الحالة والوزن (loss of condition).",
          "- دايمًا مرتبط بمنطقة interdigital space، وفيه ريحة كريهة جدًا (very offensive odor)، وممكن يبقى في رجل واحدة أو أكتر. والحيوان مش قادر يمشي على رجليه فبيحاول يمشي على knee.",
          "- ومن أسمائه التانية: pododermatitis.",
        ],
      },
      {
        headingAr: "المسبب: بكتيريتين مش واحدة Etiology",
        body: [
          "- بكتيريا Fusobacterium necrophorum: قريبة من عائلة Clostridia، وموجودة في التربة ككائن طبيعي (normal inhabitant)، ومفيش أي مشكلة فيها. يعني هي مش الأساس في المرض.",
          "- بكتيريا Dichelobacter nodosus (أو Bacteroides nodosus): دي معدية (contagious)، ومش سابروفيتية (saprophytic)، مش بتعيش في التربة، وأقصاها يومين-تلاتة في التربة وبعدين تتكسر. فالزم يكون فيه حيوان مصاب حامل (carrier).",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathogenesis",
        body: [
          "- رطوبة في التربة (dampness / moisture) → softening في الجلد → Fusobacterium necrophorum تدخل جوه → تعمل تورم (swelling) والتهاب بين الأصابع (interdigital dermatitis) والتهاب في المنطقة وعرج، ودي بنسميها Foot scald، ودي عدوى بسيطة (mild infection).",
          "- ولو Dichelobacter nodosus دخلت بعدها، بوظت الدنيا وزوّدت الشدة (severity) → Foot rot.",
          "- فكلمة Foot rot معناها إن الالتهاب والتورم مش بيحصلوا إلا لو البكتيريا التانية دخلت. والتنين مع بعض بيعملوا الريحة الكريهة في Foot rot.",
          "- وفيه benign & malignant Foot rot على حسب strain بتاع Dichelobacter nodosus.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الفرق بين الصورتين في الجدول:",
        ],
        table: {
          head: ["Benign Foot rot", "Malignant Foot rot"],
          rows: [
            ["التهاب بين الأصابع (Interdigital dermatitis)", "التهاب بين الأصابع (Interdigital dermatitis)"],
            ["عرج (Lameness)", "ريحة كريهة جدًا من بين الأصابع (Very bad offensive odor)"],
            ["انفصال جزئي في horny hoof & sole", "تساقط hoof (Sloughing of hoof)"],
          ],
        },
      },
      {
        headingAr: "ملاحظات على الصورتين",
        body: [
          "- الصورة البسيطة (benign) شبه تعفن ما بين الأصابع (foot scald) بس أصعب شوية، فيه انفصال جزئي (partial sloughing) للحافر (hoof) لكنه برضه بسيط.",
          "- الصورة الخبيثة (malignant) أهم حاجة فيها: ريحة كريهة جدًا بين المخلبين (2 claws)، ودي أهم حاجة لازم تتذكرها.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis",
        body: [
          "- تاريخ الحالة (Case history) · العلامات الإكلينيكية (Clinical signs) · العزل (Isolation) وهو التأكيد.",
          "- التفريق (Differential diagnosis): FMD · Laminitis · Blue tongue · ORF / CPD (Contagious pustular dermatitis)، بس ده بيعمل dermatitis مش عرج.",
        ],
      },
      {
        headingAr: "العلاج: 4 خطوات Treatment",
        body: [
          "1. تحط الحيوان في مكان جاف (dry place)، وده مهم جدًا قبل ما الحيوان ياخد العلاج.",
          "2. تقليم (Trimming) لـ dead tissue.",
          "3. علاج جهازي (Systemic treatment): Penicillin 70 ألف IU/kg + Streptomycin 70 mg لمدة 3 أيام، أو Oxytetracycline 20 mg/kg (long acting).",
          "4. علاج موضعي (Topical treatment) = مغسلة للرجل (foot bathing) نص ساعة بـ formalin 5% أو copper sulfate 10% أو zinc sulfate 10%، والمغسلة تغطي رجل الغنمة بس.",
          "- ملاحظة: ده bathing مش dipping.",
        ],
      },
      {
        headingAr: "السيطرة Control",
        body: [
          "- جفاف كامل (Complete dryness) للحيوان ونظافة (hygiene).",
          "- تحصين (Vaccination) بس مش شائع.",
        ],
      },
    ],
    examPoints: [
      "Foot rot = Fusobacterium necrophorum (بكتيريا التربة) & Dichelobacter nodosus (البكتيريا المعدية) · البكتيريا الأولية لوحدها = Foot scald · الريحة الكريهة = malignant · العلاج 4 خطوات: Penicillin 70 ألف IU/kg & Streptomycin 70 mg لمدة 3 أيام",
    ],
  },
  {
    slug: "dermatophilosis",
    courseSlug: "sheep-diseases",
    order: 15,
    lectureAr: "المحاضرة 6",
    titleAr: "الدرماتوفيلوسيس (Dermatophilosis)",
    titleEn: "Dermatophilosis / Lumpy wool",
    sourcePages: "صفحة 20",
    sections: [
      {
        headingAr: "التعريف والمسبب Definition & etiology",
        body: [
          "- التهاب جلدي إفرازي (exudative dermatitis): قشور وتحت القشرة قرحة حمرا، وشكل الميكروب في الصبغة زي السكة الحديد.",
          "- عدوى حادة أو مزمنة في طبقة epidermis (an acute or chronic infection of the epidermis) سببها Dermatophilus congolensis.",
          "- بكتيريا بتصيب skin، وشكلها في الصبغة زي السكة الحديد (Railroad appearance).",
          "- البكتيريا بتدخل في skin وتكسره، فيطلع إفراز (exudation) بكمية كبيرة فيعمل جفاف و scab أو crust، ولما تشيلهم هتلاقي تحتهم منطقة نازفة (hemorrhagic area).",
          "- وطالما فيه exudation، يبقى ده exudative dermatitis، وهو معدٍ (contagious)، ولو شلت القشرة دي بتسيب مكانها قرحة حمرا.",
          "- وفي الأغنام اسمه Lumpy wool (وعلى فكرة ده مش زي LSD اللي هو lumpy skin disease).",
          "- فرق مهم: ring worms اللي بنسميها dermatophytosis أو dermatomycosis حاجة تانية خالص، و dermatophilosis مش مرض فطري.",
        ],
      },
      {
        headingAr: "عوامل الخطر Risk factors",
        body: [
          "- الرطوبة (Moisture) بتعمل softening في skin وتدخل البكتيريا، زي Foot rot بالظبط.",
          "- القراد والطفيليات الخارجية (Ticks / external parasites) بتعمل abrasions في skin وتدخل البكتيريا.",
          "- يعني: رطوبة (Humidity) · خدوش في الجلد (Skin abrasions) · طراوة في الجلد (Softening of the skin).",
          "- والمهم: الميكروب مش بيدخل في intact skin، لازم يكون فيه abrasion أو softening.",
          "- والمرض ده واللي قبله بيمشوا على 3 مراحل: عوامل الخطر (abrasions & dampness) → التعرض للميكروب (exposure to pathogen) → العدوى (infection).",
        ],
      },
      {
        headingAr: "الأنواع اللي بتصاب والأعراض Species & signs",
        body: [
          "- الأنواع القابلة للإصابة (Susceptible host): الأغنام · الماعز · الخيل · الأبقار · الجاموس، وكل الأعمار، لكن الصغيرين أكثر عرضة (highly susceptible).",
          "- أشهر مكان في الأغنام: الضهر (the back)، ودي من الحاجات المميزة.",
          "- الصوف المتكتل (lumpy wool): بيحصل إفراز (exudation)، والصوف أو الشعر يتلم على بعضه ويعمل شكل فرشاة ملتوية (bent brush)، وبعدين قشرة (scab).",
          "- تعفن القدم بشكل الفراولة (strawberry foot rot): نفس الفكرة بالظبط، بس في منطقة الرسغ (fetlock)، من تحت، من أول coronet أو coronary band لحد الحافر (hoof)، حتة حمرا زي الفراولة، ناشفة، كوّنت قشرة، وسابت تحتها قرحة عميقة. والصورة دي مقصورة على منطقة الرسغ بس، ومش موجودة في أي جزء تاني من الجسم.",
          "- الصورة في الوش (Face form): ممكن تلاقيه في face، وفي 3 حاجات دي مفيش أي نوع من أنواع itching.",
          "- وفي الأبقار: نفس الكلام + جفاف واحتقان (dryness & hypremia) في skin & hair، وبعدين crust & wart like lesion؛ وساعات من كتر exudate بيبقى عامل زي papilloma الصغيرة.",
        ],
      },
      {
        headingAr: "التشخيص Histopathology",
        body: [
          "- لو عملت كحت من الجلد (skin scraping) وصبغت بـ Giemsa stain، هتلاقي شكل السكة الحديد (Railroad) اللي قلنا عليه.",
        ],
      },
      {
        headingAr: "العلاج والسيطرة Treatment & control",
        body: [
          "- العلاج: Penicillin و Streptomycin بجرعة 70 ألف IU/kg و 70 mg لمدة 3 أيام.",
          "- الحيوان في مكان جاف (dry place)، وكمان غسيل لـ skin (washing).",
          "- وفي نفس الصفحة: علاج موضعي بكبريتات الزنك 0.5% لغسيل الجلد (Skin washing by zinc sulfate 0.5%)، ودي تركيز مختلف عن اللي في Foot rot اللي كان 10%.",
          "- وممكن نستخدم الشبّة (Alum) كمادة قابضة (astringent).",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "ccpp",
    courseSlug: "sheep-diseases",
    order: 16,
    lectureAr: "المحاضرة 7",
    titleAr: "الالتهاب الرئوي والجنبي المعدي في الماعز (CCPP)",
    titleEn: "Contagious Caprine Pleuropneumonia (CCPP)",
    sourcePages: "صفحات 21–22",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض الماعز: التهاب رئوي وجنبي ليفيني، رئة واحدة بس، وموت في أيام قليلة.",
          "- مرض شديد العدوى وسريع (highly contagious peracute to acute) سببه Mycoplasma capricolum (var. capri pneumonia).",
          "- بيصيب الماعز أساسًا، والأغنام بشكل محدود.",
          "- الترم اللي فات خدنا CBPP (Contagious Bovine Pleuropneumonia)، ودلوقتي بناخد CCPP (Caprine).",
          "- لو عندنا مزرعة فيها مجموعة غنم ومجموعة ماعز، المرض ده بيموت كل الماعز اللي في المزرعة، وميأثرش في الأغنام نهائيًا. وده بيفكرنا بـ Blue tongue اللي كان بيموت الغنم والماعز أل، التنين عكس بعض.",
          "- وعلى عكس CBPP اللي كان مزمن (chronic)، CCPP بيدخل المزرعة وخلال أسبوع يموت كل الماعز في القطيع. فهو per-acute to acute.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- حمى عالية (High fever) · إفرازات أنفية (Nasal discharge) · التهاب رئوي وجنبي (Pneumonia and pleurisy).",
          "- ألم شديد عند الضغط على الصدر (severe pain on palpation of the thoracic cavity)، ومجرد ما تضغط على صدر الحيوان ممكن يموت من الألم.",
          "- الموت (Death) ممكن يحصل خلال أيام قليلة لأسبوع في الحالات الحادة.",
          "- وليه اسمه pleuropneumonia؟ لأن القفص الصدري فيه حاجتين عاملين زي البلونتين: parietal pleura & visceral pleura، وبيحصل فيهم تسمك شديد (severe thickening) وألم شديد في المنطقة.",
        ],
      },
      {
        headingAr: "الوبائية Epidemiology",
        body: [
          "- نسبة نفوق عالية في الماعز (High mortality rate).",
          "- الأغنام أقل عرضة (less susceptible)، وغالبًا بتفضل إصابة تحت إكلينيكية (subclinical): يا إما مش بتاخد المرض من أساسه، يا إما بتاخده بصورة بسيطة وخفيفة، ومفيش موت. (لكل قاعدة شواذ، لكن الأساس إنه مش بيعمل مشاكل كبيرة في الأغنام).",
          "- طريقة العدوى أساسًا بالاستنشاق (mainly by inhalation).",
        ],
      },
      {
        headingAr: "الصفة التشريحية Postmortem",
        body: [
          "- مجرد ما حد يقولك إن الماعز بس هي اللي بتموت والغنم أل، اشك في CCPP، لأنك لو فتحت abdomen مش هتلاقي مشاكل.",
          "- لو فتحت الرئة: ناحية سليمة والناحية التانية متضررة، وتحس كأنها مقسومة نصين؛ النص المتضرر مليان سائل (fluid) كأنه كتلة صديد أو كورة صديد مغمورة في سائل مصلي دموي (serosanguinous fluid)، والكمية ممكن توصل 5 لتر.",
          "- و fluid ده مليان خيوط من fibrin.",
          "- و pleura، اللي المفروض يكونوا منفصلين عن بعض، هتلاقي فيهم تسمك شديد: اللي برا الزق في القفص الصدري واللي جوا الزق في القلب والرئة.",
          "- وبيحصل التصاق (adhesion) بنسبة 99%، وفيه fluid & fibrin، وفي رئة واحدة بس (one lung).",
          "- وده على عكس Pasteurella (HS) اللي بتدمر الرئة كلها.",
        ],
      },
      {
        headingAr: "الآفات Lesions",
        body: [
          "- الآفات عادة محدودة في الجهاز التنفسي (التجويف الصدري) · التهاب رئوي وجنبي ليفيني (fibrinous pleuropneumonia) · عادة رئة واحدة بس هي المتأثرة · التجويف البلوري فيه سائل مصلي دموي مع خيوط fibrin · ترسيب fibrin ممكن يغطي الرئة و pleura · التصاقات (adhesions) بين pleura والرئة و pericardium، وأحيانًا thoracic wall.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis",
        body: [
          "- العزل (Isolation) · اختبار سريع (Rapid test) · السيرولوجي (Serology) · PCR.",
          "- الاختبار السريع شبه rose Bengal بتاع Brucella: نقطة من السيروم على نقطة من المستضد (Ag)، وبتعمل خلط (mixing)، والنتيجة بتبان في لحظتها، واسمه اختبار التلزن باللاتكس (latex agglutination test).",
          "- ولو عايز تعزل الميكروب: من الرئة المتضررة، أو من fluid اللي فيها.",
          "- التفريق (Differential diagnosis): HS · PPR، وهنفرق بينه وبين كل الأمراض اللي بتعمل respiratory manifestations.",
        ],
      },
      {
        headingAr: "العلاج والسيطرة Treatment & control",
        body: [
          "- الاختيار الأول هو Tylosin، ولو مش لقيته Oxytetracycline.",
          "- ومضاد التهاب (Anti-inflammatory) زي finadyne عشان pneumonia.",
          "- وممكن رافعات مناعة (immune stimulants)، وفيه vaccine.",
          "- السيطرة: لو ده أول مرة المرض يظهر في قطيع → برنامج استئصال (Stamping-out / Eradication Program): تعزل المصاب، تعمل حجر (quarantine)، تمنع الدخول والخروج، وتتخلص من الحيوانات المصابة وتعدمها، وده في منطقة خالية من المرض (disease free area).",
          "- لكن في المناطق endemic (زي بلاد الخليج) بتعالج. ومع إن الحالة بتبقى متضررة وتموت قدامك، فالمرض per acute فعلًا وبيحصل وفيات سريعة جدًا، لكن لما تيجي تشرح متلاقيش أي حاجة، لأن هنا المرض per acute وفي أمراض تانية per acute برضه بتعمل وفيات سريعة من غير ما تشوف حاجة.",
        ],
      },
    ],
    examPoints: [
      "CCPP = one lung (99%) & fibrinous pleuropneumonia & serosanguineous fluid with fibrin & Tylosin · بيموت الماعز والأغنام subclinical (عكس BT) · parietal & visceral pleura ملزوقين بـ adhesion",
    ],
  },
  {
    slug: "hemorrhagic-septicemia",
    courseSlug: "sheep-diseases",
    order: 17,
    lectureAr: "المحاضرة 7",
    titleAr: "الحمى النزفية (HS)",
    titleEn: "Hemorrhagic septicemia (HS) / Pasteurellosis",
    sourcePages: "صفحات 22–23",
    sections: [
      {
        headingAr: "المكان في التقسيم Classification",
        body: [
          "- مرض الباستيريلا (pasteurellosis) في الأغنام والماعز أساسه Mannheimia haemolytica، وساعات بتيجي يا التهاب رئوي يا تسمم دموي.",
          "- خدنا Pasteurellosis الترم الأول وقولنا إن فيها نوعين: يا pneumonic Pasteurellosis (تدخل تعمل pneumonia) يا Hemorrhagic septicemia (تدخل تعمل septicemia).",
          "- المرض ده في الأغنام والماعز بيختلف عن الأبقار: حمى النقل (shipping fever) في الأغنام والماعز أساسها Mannheimia haemolytica، والأبقار أساسها Pasteurella multocida & Pasteurella haemolytica اللي بنقول عليها Mannheimia وتحديدًا type A & type D.",
          "- مثال: حد عنده غنم جابهم من السودان أو الصومال، وبعد أسبوع حصلت علامات تنفسية (respiratory manifestation) وابتدوا يقعوا واحد ورا واحد، ده احتمال يبقى shipping fever.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- حد ممكن يقولك إنها pneumonic Pasteurellosis، يعني فيها التهاب رئوي بس.",
          "- وحد تاني يقولك إنها ممكن تعمل septicemia في الأغنام والماعز.",
          "- وأعراضها ممكن تعمل موت مفاجئ (sudden death) في الأغنام.",
          "- لكن الأساس اللي عامل كل ده هو Mannheimia haemolytica.",
        ],
      },
      {
        headingAr: "العلاج والوقاية Treatment & prevention",
        body: [
          "- أي حيوان جاي المزرعة (receiving) الزم يبقى في استقبال بدوا زي Draxxin & Tulathromycin اللي تبع Macrolides.",
          "- المادة دي اتعملت أساسًا للاستقبال مش للعلاج، لكنها شغالة كويس كعلاج برضه. بتدي وقاية لحد 70 يوم، فالمفروض أول ما الحيوانات توصل تديها.",
          "- العلاج: 1. Antibiotic 2. Anti-inflammatory 3. Oxytetracycline 4. Nuflor / Florfenicol 5. Sulfa Drugs 6. Immune stimulant.",
          "- في أي respiratory disease تدي معاه Sulfa Drugs، وعندك برضه Nuflor (Florfenicol) & mucoject & gentamycine لو كان خيول.",
          "- وفيه تحصين.",
          "- ملاحظة من العملي: خدنا إن Penicillin هو drug of choice في Listeriosis، لكن عمليًا الأفضل مع Listeria هي Sulfa Drugs.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "enterotoxaemia",
    courseSlug: "sheep-diseases",
    order: 18,
    lectureAr: "المحاضرة 8",
    titleAr: "التسمم المعوي (Enterotoxaemia)",
    titleEn: "Enterotoxaemia (Clostridium perfringens)",
    sourcePages: "صفحات 23–25",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مجموعة أمراض سببها سموم البكتيريا (toxins): lamb dysentery & Struck & Pulpy kidney، والتشخيص على toxin مش على الميكروب.",
          "- المصطلح معناه الأمراض اللي سببها toxins بتاعة Clostridium perfringens.",
          "- والكلمة نفسها: Entero (من intestine) + tox (من toxin) + emia (جاية من blood)، يعني toxin في الدم جاي من الأمعاء.",
          "- الحويصلات (spores) موجودة في التربة والحيوان بياخدها بالبلع (ingestion)، والمرض مش معدٍ.",
          "- من Clostridia: Clostridium perfringens · Clostridium tetani · Clostridium novyi.",
        ],
      },
      {
        headingAr: "الأنواع Types",
        body: [
          "- ليها 5 أنواع من A لـ E، وكل واحد بيطلع نوع مختلف من toxin، وكل واحد بيعمل مرض معين، ومهم أوي في الشفوي إنك تقول السبب هو toxin وأنهي نوع في 5.",
          "- النوعين A و E مش شائعين (not common) ومش بيعملوا مشاكل كبيرة في الطب البيطري.",
          "- اللي بيعمل مشاكل كبيرة: type B & type C & type D.",
        ],
        table: {
          head: ["Type", "المرض", "مين بيجيله"],
          rows: [
            ["Type B", "lamb dysentery", "الحملان والجديان (kids) أقل من 3 أسابيع"],
            ["Type C", "Struck", "الأغنام البالغة اللي حالتها كويسة (well-nourished)"],
            ["Type D", "Pulpy kidney", "الحملان سريعة النمو والأغنام اللي بتتغذى كويس"],
          ],
        },
      },
      {
        headingAr: "مين بيجيله Species",
        body: [
          "- الأمراض دي بتيجي للأغنام (sheep & lamb) وللماعز (goat & kids)، وبرضه بتيجي في الخيول والجمال والأبقار والجاموس، كل دول بيجيلهم Enterotoxaemia عادي، لكن مش بيصنفوها زي ما هنعمل دلوقتي مع sheep & goat.",
        ],
      },
      {
        headingAr: "1. Lamb dysentery (Type B)",
        body: [
          "- من أشهر الأمراض اللي لو حد بيشتغل في الغنم هتلاقيه بيقول إن الولادات دايمًا في الشتا وعاملين synchronization: 50 نعجة حامل مثلًا وكلهم ولدوا في 5 أو 6 أيام، تلاقي منهم 3 أو 4 ماتوا، فالراجل يقول إن 50 أو 70% من اللي اتولدوا ماتوا. وطالما أعمارهم صغيرة (يوم أو يومين لحد 3 أسابيع) دي أساسيات lamb dysentery.",
          "- نسبة 99% من الوفيات في أول 3 أسابيع من العمر، والحملان والجديان أقل من 3 أسابيع هي الأكثر إصابة.",
        ],
        table: {
          head: ["الصورة", "الأعراض"],
          rows: [
            ["Peracute", "الغنمة تكون لسه مولودة امبارح وتيجي الصبح تلاقيها ميتة من غير أي أعراض (sudden death)"],
            ["Acute", "إسهال لونه brownish أو blackish شوية · Recumbent · Abdominal pain · Off suckling، وبعدها تموت"],
            ["Subacute", "نفس الأعراض بس تطول لحد 3 أيام"],
          ],
        },
      },
      {
        headingAr: "ملاحظات على Lamb dysentery",
        body: [
          "- الحيوان المصاب بـ lamb dysentery هيموت سواء عالجته أو أل، عشان كده دايًما بيقولوا إن أي حاجة Clostridial الزم تحصّن، عشان dams متاخدش المرض و offsprings تاخده.",
          "- آفات ما بعد الموت: التهاب معوي تقرحي نزفي (ulcerative hemorrhagic enteritis) مع محتويات معوية دموية ورغوية (bloody frothy intestinal contents) · كلى متضخمة باهتة (enlarged pale kidneys) · كبد باهت متفتت (pale friable liver).",
        ],
      },
      {
        headingAr: "2. Struck (Type C)",
        body: [
          "- تسمم معوي حاد في الأغنام البالغة (وأحيانًا الماعز) بسبب التكاثر السريع لـ C. perfringens type C في الأمعاء، وبيسبب موت مفاجئ.",
          "- السم: بكتيريا C. perfringens type C بتطلع نوعين من السموم، Alpha و Beta.",
          "- الأكثر إصابة: الأغنام البالغة اللي حالتها كويسة.",
          "- العلامات: موت مفاجئ (أشهر حاجة) · ألم بطني (abdominal pain) · تشنجات (convulsions)، وعادة مفيش أي أعراض قبل الموت.",
          "- آفات ما بعد الموت: تقرح ونخر في الأمعاء (intestinal ulceration and necrosis) · التهاب بريتوني حاد (acute peritonitis) · سائل مصلي في التجويف البريتوني · التهاب شديد في الأمعاء مع احتقان وغرغرينا · العضلات الهيكلية تبان سودة لو التشريح اتأخر.",
        ],
      },
      {
        headingAr: "3. Pulpy kidney (Type D)",
        body: [
          "- المعروف بـ over eating disease: تسمم دموي حاد في الأغنام بسبب التكاثر السريع لـ C. perfringens type D في الأمعاء الدقيقة، مع إنتاج وامتصاص epsilon toxin.",
          "- الأكثر إصابة: الحملان سريعة النمو والأغنام اللي بتتغذى كويس، وممكن يحصل في أي عمر. وأشهر في: الحملان من 4 لـ 10 أسابيع، والأغنام اللي بتتسمّن (fattening sheep) من 6 شهور لسنة.",
          "- العوامل المهيئة (predisposing factors): أكل عالي الكربوهيدرات والمركزات · تغيير مفاجئ في العلف · حملان سريعة النمو حالتها كويسة.",
          "- العلامات: Peracute = موت مفاجئ من غير أي علامات إنذارية. Acute = لو الحيوان اتشاف قبل الموت: علامات عصبية في صورة رعشة (tremors) وتشنجات (convulsions) & grunting & salivation، وبعدها موت؛ وممكن يظهر إسهال (scour)، والحيوان الميت بيبقى في حالة كويسة جدًا.",
          "- آفات ما بعد الموت: كلية متضخمة وطرية وبتتحلل بسرعة · القشرة بتبقى طرية وزي العصيدة (pulpy kidney appearance) · سائل زيادة حول القلب لونه زي القش (straw-colored pericardial fluid) مع fibrin ونزيف.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- آفات التشريح (necropsy findings).",
          "- كشف toxin النوعي في رشيح الأمعاء (intestinal filtrate) باختبار التعادل بين toxin & antitoxin (toxin-antitoxin neutralization test) في الفئران أو guinea pigs.",
          "- الكشف على toxin هو المهم، مش الكشف على الميكروب نفسه، لأن الميكروب موجود طبيعي في intestine. و toxin اللي بيعمل المرض هو toxin.",
          "- اختبار الجلوكوز في البول (glucosuria test) بيرجّح pulpy kidney disease.",
        ],
      },
      {
        headingAr: "العلاج والسيطرة Treatment & control",
        body: [
          "- العلاج قيمته محدودة بسبب طبيعة المرض الحادة: Hyperimmune serum & Penicillin.",
          "- السيطرة والوقاية: تحصين · إدارة قطيع كويسة (good stock management) · إدخال تدريجي للعليقة عالية التغذية · تقليل العلف الغني بالكربوهيدرات وقت انتشار enterotoxemia.",
        ],
      },
    ],
    examPoints: [
      "B = lamb dysentery (أقل من 3 أسابيع) · C = Struck (adult well-nourished) · D = pulpy kidney (حملان 4-10 أسابيع) · التشخيص على toxin مش الميكروب · glucosuria بترجح pulpy kidney",
    ],
  },
  {
    slug: "clostridium-novyi",
    courseSlug: "sheep-diseases",
    order: 19,
    lectureAr: "المحاضرة 8",
    titleAr: "الكلوستريديوم نوفاي (Clostridium novyi)",
    titleEn: "Clostridium novyi / Big head & Black disease",
    sourcePages: "صفحات 25–26",
    sections: [
      {
        headingAr: "التقسيم Classification",
        body: [
          "- الاسم المشهور: راس منفوخة (big head). و Type B = black disease. و Type D = Bacillary hemoglobinuria المرتبطة بـ Fasciola.",
          "- بكتيريا Clostridium novyi ليها 3 أنواع: A و B و D.",
          "- النوع A بيعمل مرض الراس الكبيرة (big head disease) · النوع B بيعمل المرض الأسود (black disease) أو التهاب الكبد النخري المعدي (infectious necrotic hepatitis) · النوع D بيعمل الهيموغلوبينيوميا العصوية (bacillary hemoglobinuria)، وده خدناه في الترم الأول.",
        ],
      },
      {
        headingAr: "Big head disease (Type A)",
        body: [
          "- لو جاتلك غنمة و head بتاعتها كبيرة زي الصورة، حد يقولك ده Big head disease، وحد تاني يقولك أل ده Blue tongue، وحد تالت يقولك ده allergy لأكل برسيم فيه allergen، أو عضة تعبان (snake bite). كل الحاجات دي بتعمل تورم في head.",
          "- السبب: C. novyi type A toxin.",
          "- السم اللي بيعمل المرض هو السم نفسه، وعشان كده التحصين بتاعها بكتيرين (bacterin) وليس توكسويد (toxoid).",
          "- الأعراض: موت مفاجئ (sudden death) بسبب التسمم (toxemia)، وزيادة في حجم الراس (swollen head).",
          "- ولو دوّرت في جسم الحيوان هتلاقي جرح في منطقة الراس، وده شائع في الذكور بالتحديد لأنهم بينطحوا بعض (head butting) فبيعملوا جرح، والميكروب بيدخل الجرح من التربة، فالمرض أكثر في الذكور منه في الإناث بسبب السلوك، لكنه بييجي للإناث برضه.",
          "- العلاج: الأهم hyper immune serum لو متاح (وهو غالبًا مش متاح في البلاد العربية) & Penicillin هو drug of choice في antibiotics.",
          "- السيطرة: صعب تمنع head butting لأنه سلوك، فالأساس هو التحصين.",
        ],
      },
      {
        headingAr: "Black disease / Infectious necrotic hepatitis (Type B)",
        body: [
          "- اسمه Black disease لأن skin بتاع الأغنام يبقى لونه غامق شوية. وده نتيجة إن subcutaneous blood vessels بتبقى محتقنة ومتضخمة جدًا (highly congested & engorged)، فالدم ده هو اللي بيدي اللون الأسود، يعني ملوش علاقة بلون الجلد نفسه.",
          "- وممكن نسمي المرض infectious necrotic hepatitis، وده يخلينا نستنتج إنه هيأثر على liver. وخلي بالك من الاسم: RVF كنا بنسميه infectious enzootic hepatitis، فيه تشابه في التسمية.",
          "- السبب: C. novyi type B toxin.",
          "- الأعراض: موت مفاجئ، وكالعادة ألم بطني (abdominal pain)، ولو الحالة طالت شوية هتلاقي ألم، وأي ضغط على abdomen هيعمل مشكلة.",
          "- العلاقة بـ Fasciola: الحيوان ياكل encysted metacercaria → الفلوكة تفتح duodenum وتدخل liver، وهي أصلًا جاية من intestine المليان spores بتاعة Clostridia من التربة الملوثة. الفلوكة تشيل spores على ضهرها وتدخل بيهم liver وتكسر liver وتخلي environment anaerobic. فطالما فيه anaerobic condition، البكتيريا الموجودة تطلع toxin & Clostridia بتشتغل.",
          "- العلاج: hyper immune serum + Penicillin.",
          "- السيطرة: التحصين (vaccine) & control of Fascioliasis.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "braxy",
    courseSlug: "sheep-diseases",
    order: 20,
    lectureAr: "المحاضرة 8",
    titleAr: "البراكسي (Braxy)",
    titleEn: "Braxy / Clostridium septicum",
    sourcePages: "صفحة 26",
    sections: [
      {
        headingAr: "المعلومات الأساسية Basics",
        body: [
          "- التهاب في abomasum مع أكل عشب ساقعة عليه (frost) بسبب C. septicum، وبنفس lesion بتاع Enterotoxaemia.",
          "- المرض ده مش موجود عندنا هنا، لكنه موجود في أوروبا: في الشتا pastures بتبقى فيها تلج (snow).",
          "- الحيوان الصغير اللي عمره 6 شهور أو سنة، يعني لسه مفطوم ومعدته لسه مش قوية، لما ينزل المراعي لأول مرة وياكل grasses اللي عليها frost والتلج نازل على stomach، بتحصل التهاب معدة (gastritis) للحيوان.",
          "- السبب: C. septicum toxin. gastritis بيعمل تحسين لظروف النمو بتاع البكتيريا (enhancing)، فتطلع toxin وتعمل التهاب abomasum & lesion الموجود فيه.",
          "- ونفس lesion ده هو بالظبط اللي موجود في Enterotoxaemia: التهاب معوي نزفي (hemorrhagic enteritis)، هتلاقيه في lamb dysentery & Struck & Pulpy kidney.",
          "- ملاحظة: gastritis من أشهر الأمراض اللي بتيجي للقطط والكالب برضه، وسببها إن الأكل يبقى ساقع جدًا وطالع من التلاجة والحيوان ياكله.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "canine-parvovirus",
    courseSlug: "pets-diseases",
    order: 1,
    lectureAr: "المحاضرة 10",
    titleAr: "فيروس البارفو في الكلاب (Parvovirus enteritis)",
    titleEn: "Canine parvovirus enteritis",
    sourcePages: "صفحات 1–12",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض فيروسي شديد العدوى (highly contagious) بيصيب الكلاب، وأشهر مظاهره إسهال وترجيع شديد، وأكتر اللي بيتأثروا الجراء الصغيرة (puppies) من عمر 6 أسابيع لحد 6 شهور، وبرضه الكلاب الكبيرة اللي مش متحصنة.",
          "- من أخطر الأمراض اللي بتهدد حياة الكلب، وأول ما اترصد كان في الولايات المتحدة في آخر السبعينات واتعرف كمرض حديث، والنسبة الأكبر من الوفيات بتقع في الجراء غير المحصنة.",
          "- التفريق الأساسي كان مع فيروس feline panleukopenia بتاع القطط، وبعد تحور (drift) طلع منه Parvo-2، والـ Parvo-2 هو اللي بيصيب الكلاب.",
          "- بينتشر بسرعة بين الكلاب بطريقة مباشرة (direct) عن طريق الفم والبراز (fecal-oral route)، أو بطريقة غير مباشرة (indirect) عن طريق الأسطح والأدوات الملوثة (contaminated surfaces & utensils).",
          "- الفيروس بيتنشر مع الترجيع والإسهال (virus shedding with vomiting & diarrhea).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- الفيروس من عائلة Parvoviridae: صغير جدًا (small)، من غير غلاف (non-enveloped)، وكبسولته عشرونية الوجه (icosahedral capsid) بقطر حوالي 23–28 نانومتر.",
          "- المادة الوراثية DNA شريط واحد خطي (linear single-stranded DNA, ssDNA) بطول حوالي 5000 قاعدة (bases).",
          "- التطور (Parvovirus evolution): الفيروس ظهر في آخر السبعينات، وأغلب الظن إنه اشتق من فيروس شبيه بـ feline panleukopenia واكتسب تحورات (mutations) خليته يصيب الكلاب (canines).",
          "- بعد ظهوره فضل يتطور بسلالات جديدة وقدرة أحسن على الارتباط بـ canine transferrin receptor، والتطور السريع ده سببه معدل عالي من تبديل النيوكليوتيدات (high rate of nucleotide substitution).",
          "- فيه دليل إن سلالات معينة من CPV بتصيب القطط: CPV-2a & CPV-2b بيصيبوا القطط، وساعات أكتر من FPV في مجتمعات معينة.",
          "- في مصر: أول تسجيل كان سنة 1982 لما اتعزل من كلاب الشرطة العسكرية اللي كانت بتظهر عليها علامات CPV-2، ودراسات بعد كده سجلت وجود CPV-2a & CPV-2b & CPV-2c في مصر سنة 2000.",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathogenesis",
        body: [
          "- الفيروس بيستهدف الخلايا اللي بتقسم بسرعة (rapidly dividing cells) في تلات أماكن: خلايا الـ crypt في الاثني عشر والجيجونوم (crypt cells of distal duodenum & jejunum)، ونخاع العظم (bone marrow)، ونسيج عضلة القلب (myocardial tissue).",
          "- فترة الحضانة (incubation period) من 3 لـ 7 أيام.",
          "- العلامات الأولية مش نوعية (non-specific): فقدان شهية (anorexia) & اكتئاب (depression) & خمول (lethargy) & حمى (fever).",
          "- في خلال 24 لـ 48 ساعة بتبدأ الترجيع (vomiting) وبعدها إسهال في الأمعاء الدقيقة (small bowel diarrhea) ممكن يكون مخاطي (mucoid) لحد نزفي (hemorrhagic).",
          "- ومع الحالة: تسرع قلب (tachycardia) & أغشية مخاطية باهتة (pale mucous membranes) & ألم بطني (abdominal pain) & جفاف (dehydration).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- أعراض الجهاز الهضمي (gastrointestinal symptoms):",
          "- إسهال شديد وممكن يكون دموي (severe / bloody diarrhea)، ريحته كريهة جدًا (foul-smelling) وممكن يكون فيه مخاط (mucus).",
          "- ترجيع مستمر وشديد (persistent & severe vomiting) بيوصل للجفاف.",
          "- فقدان الشهية (loss of appetite / anorexia): الكلب ممكن يرفض ياكل أو يشرب.",
          "- ألم بطني (abdominal pain): الكلب بيبان مش مرتاح أو بيفرد ظهره (hunched posture).",
          "- جفاف (dehydration): عين غايرة (sunken eye) & لثة ناشفة (dry gums) & اختبار شد الجلد (skin tenting).",
          "- أعراض عامة (systemic symptoms): خمول (lethargy) & حمى أو انخفاض حرارة (fever or hypothermia)، والحمى بتكون عالية في الأول وبتنزل تحت الطبيعي كل ما المرض يتقدم (كل ما الإسهال يزيد الحرارة تنزل).",
          "- نقص وزن سريع (weight loss) بسبب الترجيع والإسهال وقلة الأكل.",
          "- أعراض القلب (cardiac symptoms) ونادرة (rare): التهاب عضلة القلب (myocarditis)، أشهر في الجراء الصغيرة جدًا، وممكن يسبب موت مفاجئ (sudden death).",
          "- أعراض متعلقة بالدم (blood related symptoms): نقص كرات الدم البيضاء (leukopenia)، انخفاض واضح في WBCs بيخلي الكلب عرضة لعدوى بكتيرية ثانوية (secondary infections).",
          "- أنيميا (anemia) بسبب فقد الدم من تلف الأمعاء (hemorrhagic enteritis).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- العلامات الإكلينيكية والعمر (clinical signs + age) من أقوى القرائن: خمول & فقدان شهية & ترجيع & إسهال غالبًا دموي & جفاف سريع & شدة الحالة في الجراء.",
          "- اختبار المستضد في البراز (fecal antigen ELISA): بيكشف مستضدات الفيروس في براز الكلب، وسهل وسريع، لكن ممكن يدّي نتيجة سالبة غلط (false negative) لو اتعمل متأخر في مسار المرض لما إفراز الفيروس (viral shedding) يقل. ولو مفيش براز، مسحة من المستقيم (rectal swab) أفضل.",
          "- الاختبار السريع (rapid test): شريحة كروماتوجرافي (slide chromatography)، بتحط العينة مع reference antisera، ولو فيه مستضد (Ag) خط بيظهر، والخط التاني خط تحكم (control)؛ ولو الخطين مش ظاهرين يبقى الاختبار باطل (invalid).",
          "- تفاعل البلمرة المتسلسل (PCR): بيكشف وجود DNA الفيروس في عينة البراز، وأكثر حساسية من ELISA وبيكشف كميات أقل من الفيروس، وبيستخدموه لما ELISA يطلع سالب والحالة إكلينيكيًا مشبوهة.",
          "- صورة الدم الكاملة (CBC): بتورّي نقص في كرات الدم البيضاء (leukopenia) وده شائع في العدوى، ومش تشخيص قاطع لوحده لكن بيدعم التشخيص مع العلامات ونتايج الاختبارات.",
          "- التشخيص المبكر والدقيق مهم جدًا لبدء العلاج وتحسين فرص الشفا.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- مفيش دواء مضاد للفيروس نفسه (no specific antiviral)، والعلاج داعم (supportive care)، ومكوناته:",
          "- تعويض السوائل (fluid therapy): الجفاف من الترجيع والإسهال أخطر حاجة، فبنعطي محاليل وريد (IV fluids) لاستعادة الترطيب وتصحيح اختلال الأملاح (electrolyte imbalance)، وممكن وريد + فم (IV + oral).",
          "- مضادات القيء (antiemetics): زي maropitant أو metoclopramide لتقليل الغثيان ومنع فقد سوائل أكتر؛ والجرعات اللي في الملزمة: Primperan أمبول 1 mg/kg، و Danset أمبول 2–4 mg للحيوان.",
          "- مضادات حيوية (antibiotics): تلف الأمعاء وضعف المناعة بيعرضوا الكلب لعدوى بكتيرية ثانوية، فبنستخدم مضاد حيوي واسع المجال (broad spectrum) زي Gentamicin & Epigent & Garamycin.",
          "- دعم تغذوي (nutritional support): لازم الحيوان ياكل، ولو مش قادر بنستخدم تغذية مساعدة (assisted feeding) زي أنابيب التغذية (feeding tubes) لضمان سعرات كافية.",
          "- تسكين الألم (pain management): مسكنات لتخفيف ألم البطن المصاحب للعدوى.",
          "- في الالتهاب: مضادات الالتهاب غير الستيرويدية (NSAIDs) لازم بحرص لأنها ممكن تعمل قرحة معدة (peptic ulcer)؛ والأنسب في الكلاب Declophen، والمضاد الانتقائي لـ COX-2 هو Meloxicam.",
          "- الحجز في العيادة (hospitalization) غالبًا ضروري للمتابعة والرعاية المركزة، وبيفضل كام يوم على حسب شدة الحالة.",
        ],
      },
      {
        headingAr: "الوقاية Prevention",
        body: [
          "- الوقاية = تحصين (vaccination) & نظافة (hygiene) & إدارة مسؤولة للحيوان (responsible pet management).",
          "- التحصين في الجراء (puppies): يبدأ عند 6–8 أسابيع، وبعدها جرعات تنشيطية (boosters) كل 3 أسابيع لحد 16 أسبوع، وجرعة تنشيطية زيادة بعد سنة.",
          "- الكلاب الكبيرة (adult dogs): لازم جرعات تنشيطية منتظمة.",
          "- تقليل التعرض (limit exposure): ابعد الجراء والكلاب غير المحصنة عن الأماكن العامة (public areas) زي الحدائق (parks) وأماكن الإيواء (kennels) لحد ما سلسلة التحصين تخلص.",
          "- النظافة (hygiene): نظف وطهّر الأماكن اللي الكلب بيقعد فيها بمحلول كلور مخفف 1:30 (bleach solution 1:30 dilution) أو مطهرات تجارية فعالة ضد CPV.",
          "- متابعة الحالة (monitoring health): خلي بالك من أي علامة زي الخمول & فقدان الشهية & الترجيع & الإسهال، ولو ظهرت روح للطبيب البيطري فورًا.",
          "- نصيحة لصاحب الحيوان (advise pet owner): منع التواصل بين الكلب والكلاب غير المحصنة أو الضالة (stray animals).",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "canine-distemper",
    courseSlug: "pets-diseases",
    order: 2,
    lectureAr: "المحاضرة 10",
    titleAr: "حُمى الكلاب (Canine distemper)",
    titleEn: "Canine distemper",
    sourcePages: "صفحات 13–19",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض فيروسي شديد العدوى وغالبًا قاتل (highly contagious & often fatal) بيصيب الكلاب وغيرها من الحيوانات زي الثعالب (foxes) والراكون (raccoons) والظربان (skunks).",
          "- المسبب فيروس حُمى الكلاب (Canine Distemper Virus, CDV) من جنس Morbillivirus، ونفس الجنس فيه فيروسات الحصبة (measles) & الطاعون البقري (RP) & طاعون المجترات الصغيرة (PPR).",
          "- بيصيب أكتر من جهاز في الجسم: التنفسي (respiratory) & الهضمي (gastrointestinal) & العصبي (nervous).",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathogenesis",
        body: [
          "- الدخول والتضاعف الأولي (entry & primary replication): الفيروس بيدخل من الجهاز التنفسي عن طريق استنشاق الرشاش (inhalation of droplets).",
          "- بيتضاعف أول حاجة في الأنسجة اللمفاوية (lymphoid tissues) زي اللوز (tonsils) والعقد اللمفاوية (lymph nodes)، وده بيعمل كبت مناعي (immunosuppression)، وبعدها بيحصل فيروس الدم (viremia).",
          "- فترة الحضانة (incubation period) من 3 لـ 7 أيام، وممكن تطول لحد أسبوعين.",
          "- الانتشار بالدم (viremia & systemic spread): الفيروس بيمشي بالدم للجهاز الهضمي & التنفسي & التناسلي & العصبي المركزي، وده اللي بيطلع الأعراض: حمى & كحة & ترجيع & إسهال & مشاكل عصبية.",
          "- المشاركة العصبية (neurological involvement) في الحالات الشديدة: الفيروس بيعدي حاجز الدم والمخ (blood-brain barrier) ويصيب الخلايا العصبية (neurons) والخلايا الدبقية (glial cells)، وده بيعمل تشنجات (seizures) & أورام & شلل (paralysis) & تغيرات في السلوك.",
          "- الكلاب اللي بتعيش ممكن يفضل عندها تلف عصبي دائم (permanent neurological damage).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- المرحلة الأولية (initial phase) من 3 لـ 7 أيام بعد العدوى، وأعراضها بسيطة أو غير نوعية:",
          "- حمى متذبذبة (biphasic fever): أول حمى بتوصل 39.5–41 درجة مئوية (103–106 فهرنهايت) بتحصل حوالي 3–6 أيام بعد العدوى، وبعدها موجة حمى تانية بعد ما الفيروس ينتشر في الجسم.",
          "- خمول واكتئاب (lethargy & depression) & فقدان شهية (anorexia).",
          "- إفراز عيني بسيط (mild ocular discharge) مائي أو سيروزي (serous or watery).",
          "- علامات تنفسية بسيطة (mild respiratory signs) زي احتقان الأنف (nasal congestion) والعطس (sneezing).",
          "- المرض متعدد الأجهزة (multisystemic disease) من أسبوع لـ 3 أسابيع بعد العدوى، وشدته بتعتمد على المناعة: لو الاستجابة المناعية ضعيفة الفيروس بينتشر للأنسجة الطلائية (epithelial tissues) في الرئة & الجهاز الهضمي & الجلد، وبعدها للجهاز العصبي.",
          "- الصورة التنفسية (resp. form): إفراز أنفي شديد (severe nasal discharge) مخاطي صديدي، تخين، أصفر-أخضر & كحة (coughing) & التهاب رئوي (pneumonia) & صعوبة تنفس (dyspnea) & عدوى بكتيرية ثانوية زي Bordetella bronchiseptica.",
          "- الصورة الهضمية (gastrointestinal form): ترجيع وإسهال (vomiting & diarrhea) من مائي لحد دموي & جفاف شديد (severe dehydration) & نقص وزن وضعف & عدوى بكتيرية ثانوية.",
          "- صور جلدية (dermatological manifestations): فرط تقرن في باطن القدم والأنف (hyperkeratosis of the footpad & nose) وده اسمه hard pad disease، وبيبان كأن الوسادة تخينة ومتشققة وناشفة، وهو علامة على الديستمبر المزمن.",
          "- التهاب جلد بثري (pustular dermatitis) وأقل شيوعًا: بثور أو حويصلات جلدية في الجراء الصغيرة.",
          "- صور عينية (ocular manifestations): التهاب ملتحمة (conjunctivitis) & قرحة قرنية (corneal ulcers) & التهاب قرنية وملتحمة جاف (keratoconjunctivitis / dry eye syndrome) & التهاب مشيمية وشبكية والتهاب عصب بصري (chorioretinitis & optic neuritis) اللي بيوصل للعمى.",
          "- المرحلة العصبية (neurological phase / encephalitis) من 2 لـ 6 أسابيع بعد العدوى: لو الفيروس دخل الجهاز العصبي المركزي بتظهر العلامات العصبية، والمرحلة دي غالبًا غير قابلة للرجوع (irreversible) ومآلها وحش (poor prognosis).",
          "- العلامات العصبية المبكرة (early neurological signs): ميل الرأس (head tilt) & ترنح (ataxia / loss of coordination) & ضعف في الأطراف (weakness in limbs) & رجفة عضلية (muscle tremors).",
          "- العلامات العصبية المتقدمة (advanced neurological signs): تشنجات (seizures) بتحصل فيها حركات مضغ بالفك (jaw champing movements) وتشنجات للجسم كله & شلل جزئي أو كامل (paresis or paralysis) & حركات لا إرادية (involuntary movements) & تغيرات سلوكية (behavioral changes) زي العدوانية أو الاكتئاب وزيادة الحساسية للمؤثرات (sensitivity to light & sound & touch) & غيبوبة وموت في الحالات الشديدة.",
        ],
      },
      {
        headingAr: "التشخيص والتفريق Diagnosis & differential",
        body: [
          "- التشخيص الإكلينيكي (clinical diagnosis) بيعتمد على الأعراض: إفراز عيني أو أنفي & التهاب رئوي & ترجيع & علامات عصبية.",
          "- المشاركة العصبية (تشنجات & رجفة & رمع عضلي myoclonus) بترجّح CDV بشدة في كلب غير محصن.",
          "- تنوع الأعراض (هضمي + جلدي + تنفسي) هو اللي بيخلي CDV هو الاحتمال الأقرب.",
          "- التفريق (differential diagnosis): CPV (canine parvo virus) وده إسهال دموي وترجيع وحمى؛ خناق الكلاب (kennel cough / Bordetella bronchiseptica) وده كحة وإفراز أنفي؛ وداء الكلب (rabies) وفيه أعراض عصبية وعدوانية وزيادة إفراز اللعاب (hypersalivation).",
          "- التشخيص المعملي (laboratory diagnosis): تفاعل البلمرة المتسلسل (PCR) & السيرولوجي (serology / antibody detection) والاختبار السريع (rapid test) & التألق المناعي (IFA) والباثولوجي (histopathology) & عزل الفيروس (virus isolation).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- مفيش دواء مضاد للفيروس (no antiviral cure)، والعلاج داعم (supportive care):",
          "- تعويض سوائل (fluid therapy).",
          "- مضادات حيوية (antibiotics) للعدوى البكتيرية الثانوية.",
          "- مضادات تشنجات (anticonvulsants) زي diazepam & phenobarbital للتحكم في التشنجات.",
          "- مضادات التهاب (anti-inflammatory) لتقليل الحمى والألم.",
          "- دعم تغذوي (nutritional support).",
        ],
      },
      {
        headingAr: "الوقاية Prevention",
        body: [
          "- التحصين (vaccination): CDV واحد من مكونات اللقاح الأساسي (core vaccine)، وبيتعطى عند 42 يوم و 60 يوم و 75 يوم، وتلات جرعات متتالية وبعدها سنويًا.",
          "- التحكم البيئي (environmental control): الفيروس ضعيف بره جسم الحيوان (fragile outside the host) لكنه بيعيش في الحرارة المنخفضة (cold temperatures)، فبنطهّر الأشياء الملوثة بالكلور بمحلول 1:30 (bleach 1:30 solution).",
          "- نتجنب حدائق الكلاب (dog parks) والملاجئ (shelters) وأماكن الإيواء (kennels) لو فيه شك في تفشي المرض.",
          "- خلاصة (final thoughts): الاكتشاف المبكر والتحصين هما المفتاح لمنع CDV، والحالات العصبية مآلها وحش، والمرض لسه خطر كبير في تجمعات الكلاب غير المحصنة.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "infectious-canine-hepatitis",
    courseSlug: "pets-diseases",
    order: 3,
    lectureAr: "المحاضرة 14 (جزء 1)",
    titleAr: "التهاب الكبد المعدي في الكلاب (Infectious canine hepatitis, ICH)",
    titleEn: "Infectious canine hepatitis (ICH)",
    sourcePages: "صفحات 21–28",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض فيروسي معدي (contagious viral disease) في الكلاب، والمسبب فيروس الأدينو الكلبي نوع 1 (Canine adenovirus type 1, CAV-1).",
          "- بيصيب أساسًا الكبد (liver) & الطحال (spleen) & الكلى (kidneys) & الرئتين (lungs) & العين (eyes).",
          "- التحصين (vaccination) خلّى المرض نادر (rare) في بلاد كتير، لكن الكلاب غير المحصنة (unvaccinated dogs) لسه معرضة للخطر.",
          "- مهم للتفريق: Adenovirus-1 بيعمل ICH، لكن Adenovirus-2 بيعمل خناق الكلاب (kennel cough).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- الفيروس Canine adenovirus type 1 (CAV-1).",
          "- فيروس غير مغلف (non-enveloped) وده اللي بيخليه مقاوم (resistant) للظروف البيئية والمطهرات (disinfectants).",
          "- المادة الوراثية DNA مزدوج الشريط (double stranded DNA).",
          "- التصنيف: عائلة (family) Adenoviridae & جنس (genus) Mastadenovirus.",
        ],
      },
      {
        headingAr: "صفات فيروس CAV-1 Characteristics",
        body: [
          "- مقاوم للظروف البيئية (resistant to environmental conditions): بيعيش أسابيع لشهور (weeks to months) في بيئة باردة ورطبة (cool & moist environment).",
          "- مستقر بره جسم العائل (stable outside the host) ومقاوم لكثير من المطهرات، واللي بيوقف مفعوله: هيبوكلوريت الصوديوم (Na hypochlorite / bleach) & الفورمالين (formalin).",
          "- الاتجاه النسيجي (tropism): بيستهدف أساسًا الكبد & الكلى & الطحال & الرئتين & العين.",
          "- التضاعف (replication): بيحصل جوه نواة الخلية المصابة (nuclei of infected cells) وده بيعمل تحلل الخلية (cell lysis) وتلف واسع في الأنسجة (widespread tissue damage).",
        ],
      },
      {
        headingAr: "الانتقال Transmission",
        body: [
          "- تلامس مباشر مع سوائل الجسم المصابة (direct contact with infected fluids): اللعاب (saliva) & البول (urine) & البراز (feces) & الدم (blood) & الإفراز الأنفي (nasal discharge).",
          "- الكلاب اللي بتشفي ممكن تفرز الفيروس في البول لشهور (shed the virus in urine for months)، وده اللي بيخلي الاستمرارية في البيئة سهلة.",
          "- أكل وشرب وفرشة وبيئة ملوثة (contaminated food, water, bedding or environment).",
          "- العدوى بتحصل عن طريق الفم أو الأنف (oral or nasal route) بالتعامل مع بول أو براز أو لعاب ملوث.",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathogenesis",
        body: [
          "- الدخول والتضاعف الأولي (entry & initial replication): الفيروس بيدخل عن طريق الفم أو الأنف، وغالبًا من بول أو براز أو لعاب ملوث.",
          "- بيصيب أول حاجة اللوز (tonsils) ورقعة باير (Peyer's patches) في الأمعاء، وهنا بيحصل التضاعف (multiplication).",
          "- فيروس الدم (viremia): في خلال 4–6 أيام الفيروس بينتشر بالدم ويوصل للكبد & الكلى & الرئتين & الطحال.",
          "- بيصيب الخلايا الطلائية المبطنة للأوعية الدموية (endothelial cells lining blood vessels) وخلايا الكبد (hepatocytes).",
          "- تلف الكبد (liver damage): موت خلايا الكبد (hepatocyte necrosis / cell death) بيعمل التهاب كبد (hepatitis) وفشل كبدي (liver failure).",
          "- نزيف واسع (widespread hemorrhages) بيحصل بسبب تلف البطانة الوعائية (damage to the vascular endothelium)، ومعاه نقص في الصفائح الدموية (thrombocytes) اللي بيزود النزيف.",
          "- خلل الكبد بيعمل يرقان (jaundice): اصفرار الجلد والعينين (yellowing of the skin & eyes).",
          "- مضاعفات الكلى والعين (kidney & eye complications): الفيروس بيتراكم في الكلى وبيعمل التهاب كلية (nephritis) وإفراز فيروسي مطوّل في البول (prolonged viral shedding in urine).",
          "- بعض الكلاب بيجيلها وذمة قرنية (corneal edema / blue eye) بسبب ترسب المركب المناعي (immune complex deposition) في العين.",
          "- الحالات الشديدة والموت (severe cases & death): في الجراء (puppies) أو الكلاب ضعيفة المناعة، التخثر المنتشر داخل الأوعية (disseminated intravascular coagulation, DIC) وفشل الأعضاء ممكن يوصلوا للموت المفاجئ (sudden death).",
        ],
      },
      {
        headingAr: "الوبائيات Epidemiology",
        body: [
          "- العوائل (hosts): الكلاب (dogs) & الثعالب (foxes) & الذئاب (wolves).",
          "- فترة الحضانة (IP): 4–9 أيام.",
          "- الانتشار الجغرافي (geographic distribution): عالمي (world wide).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الأعراض بتتراوح من بسيطة لشديدة (mild to severe) وممكن تكون قاتلة في الصغار (can be fatal in young).",
          "- الحالات البسيطة (mild cases): حمى (fever) & خمول (lethargy) & فقدان شهية (loss of appetite) & التهاب عين بسيط (mild eye inflammation) وده بيبان كعين معتمة أو زرقاء (cloudy or blue eye).",
          "- الحالات الشديدة (severe cases): حمى عالية 40 درجة مئوية & ترجيع وإسهال (vomiting & diarrhea) وأحيانًا مع دم زي البارفو & ألم في البطن (abdominal pain).",
          "- يرقان (jaundice / icteric) وده اصفرار الجلد والعينين.",
          "- تشنجات (seizures) لو المخ اتأثر.",
          "- موت مفاجئ في الحالات القصوى (sudden death in extreme cases).",
        ],
        table: {
          head: ["المرض", "العلامة المميزة"],
          rows: [
            ["البارفو (Parvo)", "ترجيع وإسهال دموي (vomiting & hemorrhagic diarrhea)"],
            ["التهاب الكبد المعدي (ICH)", "تلون أزرق في العين (bluish discoloration of the eye)"],
            ["حُمى الكلاب (Canine distemper)", "أعراض تنفسية وهضمية (resp. / digestive) & فرط تقرن في باطن القدم (hyperkeratosis in foot pad)"],
          ],
        },
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- بيعتمد على العلامات الإكلينيكية (clinical signs) وأشهرها العين الزرقاء (blue eye).",
          "- تحاليل الدم (blood tests): إنزيمات الكبد (liver enzymes) بتطلع عالية & كرات الدم البيضاء (white blood cells) بتتغير.",
          "- تفاعل البلمرة المتسلسل (PCR test) أو الإليزا (ELISA) للكشف عن CAV-1.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- مفيش علاج نوعي (no specific cure) للمرض، والعلاج داعم (supportive care):",
          "- محاليل وريدية (IV fluids) لمنع الجفاف (prevent dehydration).",
          "- نقل دم (blood transfusion) في الحالات الشديدة اللي فيها نزيف داخلي (internal bleeding).",
          "- أدوية (medications) للتحكم في الحمى والترجيع والألم (fever, vomiting & pain).",
          "- مضادات حيوية (antibiotics) لمنع العدوى البكتيرية الثانوية (secondary bacterial infections).",
        ],
      },
      {
        headingAr: "المآل والوقاية Prognosis & prevention",
        body: [
          "- الحالات البسيطة بتشفي في خلال أسبوع (recovery within 1 w).",
          "- الحالات الشديدة بتسيب تلف في الكبد والكلى (liver & kidney damage).",
          "- نسبة الوفاة عالية في الجراء (high fatality in puppies) وخصوصًا الكلاب غير المحصنة.",
          "- التحصين (vaccination): لقاح CAV-2 بيدي حماية متقاطعة (cross protection) ضد CAV-1 وفعاليته عالية جدًا.",
          "- النظافة الجيدة (good hygiene): تطهير وتنظيف منتظم (regular sanitation & disinfection).",
          "- تجنب التعرض (avoid exposure): نبعد الجراء والكلاب غير المحصنة عن الأماكن المصابة (infected areas).",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "leptospirosis",
    courseSlug: "pets-diseases",
    order: 4,
    lectureAr: "المحاضرة 12",
    titleAr: "اللبتوسبيرا في الكلاب (Canine leptospirosis)",
    titleEn: "Canine leptospirosis",
    sourcePages: "صفحات 29–35 + صفحة 41",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض بكتيري (bacterial disease) بيسببه اللبتوسبيرا (Leptospira spp.)، وبيصيب الكلاب وغيرها من الحيوانات بما فيها الإنسان.",
          "- اسمه كمان تايفس الكلاب (canine typhus)، وبيصيب كذلك الأغنام والماعز (sheep & goats).",
          "- مرض حيواني المنشأ (zoonotic disease) بينتقل من الحيوان للإنسان، وده اللي بيخليه مشكلة صحة عامة مهمة (significant public health concern).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- بكتيريا حلزونية (spirochete bacteria) اسمها Leptospira interrogans.",
          "- ليها سيروفارات كتير (various serovars / strains) بتصيب الكلاب، وأشهرها: L. canicola & L. icterohaemorrhagiae & L. grippotyphosa & L. pomona.",
          "- عدد السيروفارات حوالي 250 سيروفار.",
          "- البكتيريا بتحب البيئة القلوية الرطبة (alkaline moisture).",
        ],
      },
      {
        headingAr: "الوبائيات وطرق العدوى Epidemiology & transmission",
        body: [
          "- موجودة في العالم كله (worldwide) لكن أشيع في البيئات الدافئة الرطبة (warm & humid environments).",
          "- الكلاب بتتصاب عن طريق:",
          "- تلامس مباشر مع البول المصاب (direct contact with infected urine).",
          "- مياه أو تربة أو أكل ملوث (contaminated water, soil or food).",
          "- جروح عض (bite wounds) أو أكل أنسجة مصابة (ingestion of infected tissues).",
          "- انتقال مشيمي من الأم للجراء (placental transmission from mother to puppies).",
          "- الفئران هي الخازن والمصدر الأساسي للبتوسبيرا (rats are the main reservoir & carrier)، وده اللي بيخلي التحكم في القوارض جزء من الوقاية.",
        ],
      },
      {
        headingAr: "عوامل الخطر Risk factors",
        body: [
          "- التعرض للحياة البرية والقوارض (exposure to wildlife / rodents).",
          "- نمط حياة خارج البيت والسباحة في المياه الراكدة (outdoor lifestyle, swimming in stagnant water).",
          "- الأمطار الغزيرة أو الفيضان (heavy rainfall or flooding)، لأن المياه الراكدة بتحتفظ بالبكتيريا.",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathophysiology",
        body: [
          "- البكتيريا بتخترق الأغشية المخاطية أو الجلد المجروح (penetrate mucous membranes or broken skin).",
          "- بتنتشر بالدم (spread through the bloodstream / bacteremia).",
          "- الأعضاء المستهدفة (target organs): الكبد & الكلى & الجهاز العصبي المركزي & العين & الأعضاء التناسلية.",
          "- ممكن توصل لـ: إصابة كلوية حادة (acute kidney injury, AKI) & التهاب كبد (hepatitis) & التهاب أوعية (vasculitis / blood vessel inflammation) & متلازمة نزيف رئوي (pulmonary hemorrhage syndrome).",
          "- في الأنثى الحامل: إجهاض (abortion) وبول دموي (bloody urine).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الأعراض بتتراوح من بسيطة لشديدة وبتعتمد على العضو أو الجهاز المصاب (depend on the affected organ or system).",
          "- هزال (emaciation) & خمول (lethargy) & مشاكل في الأسنان (teeth problems) & نزيف من الأنف (epistaxis).",
          "- بول لونه من الليموني للبرتقالي الغامق (lemon to deep orange urine).",
          "- قلة البول أو انقطاعه (oliguria or anuria) وده بيوصل للفشل الكلوي (renal failure).",
          "- التهاب ملتحمة (conjunctivitis) & إسهال دموي وترجيع (bloody diarrhea & vomiting) & ألم بطني (abdominal pain) & يرقان (icterus) & عطش شديد (polydipsia).",
          "- العدوى الحادة الشديدة (acute / severe infection): حمى & خمول & فقدان شهية & ترجيع & إسهال & جفاف.",
          "- يرقان (jaundice) وده اصفرار اللثة والعينين والجلد.",
          "- زيادة العطش والتبول (↑ thirst and urination) مع فشل كلوي.",
          "- ألم عضلي وتيبس ورفض الحركة (muscle pain, stiffness, reluctance to move).",
          "- صعوبة تنفس (difficulty in breathing) لو الرئتين اتأثروا.",
          "- العدوى المزمنة (chronic infection): بعض الكلاب بتظهر عليها أعراض بسيطة أو مفيش أعراض خالص لكنها بتفضل تفرز البكتيريا (continue to shed bacteria) & وبتجيلها أمراض كلوية أو كبدية مزمنة (chronic kidney or liver disease).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- التاريخ المرضي والعلامات الإكلينيكية (history & clinical signs): تعرض خارج البيت & تلامس مع مياه & تعامل مع حياة برية.",
          "- صورة الدم (CBC): زيادة كرات الدم البيضاء (leukocytosis) & نقص الصفائح الدموية (thrombocytopenia)، وده بيفرقها عن البارفو والديستمبر اللي فيهم نقص كرات بيضاء (leukopenia).",
          "- كيمياء الدم (serum biochemistry): إنزيمات الكبد عالية (↑ liver enzymes) & زيادة اليوريا والكرياتينين في الدم (azotemia) مع الفشل الكلوي.",
          "- تحليل البول (urinalysis): بروتين في البول (proteinuria) & أسطوانات حبيبية (granular casts).",
          "- اختبارات اللبتوسبيرا النوعية (specific leptospira testing):",
          "- اختبار التلازن المجهري (microscopic agglutination test, MAT): بيكشف الأجسام المضادة (antibodies) وهو المعيار الذهبي (gold standard).",
          "- تفاعل البلمرة المتسلسل (PCR): بيكشف DNA البكتيريا في الدم والبول.",
          "- الإليزا (ELISA): بيكشف الأجسام المضادة.",
          "- ملحوظة عن الإليزا (ELISA) من الملزمة: طبق 96 بئر (96 well) مطلي بمولد الضد (Ag) بتاع اللبتوسبيرا، بنضيف السيرم (serum) ونحضنه في درجة حرارة الغرفة 30 دقيقة، فلو فيه أجسام مضادة في السيرم بترتبط بمولد الضد، وبعدها بنغسل (washing) علشان نشيل اللي مش مرتبط، وبنضيف جسم مضاد مرتبط بإنزيم (enzyme-conjugated Ab)، وبعدين المادة الأساسية (substrate) ولو الإنزيم موجود بيتكسر ويطلع لون (color) وده معناه نتيجة إيجابية (+ve).",
          "- والغسيل (washing) بيشيل الجسم المضاد اللي مش مرتبط، والقراءة بتتعمل بقارئ الإليزا (ELISA reader).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- المضاد الحيوي هو أساس العلاج (antibiotic therapy):",
          "- دوكسيسيكلين (doxycycline) بجرعة 5 مجم لكل كجم كل 12 ساعة، وده اللي بيقضي على حالة الحمل (carrier state).",
          "- أمبيسيلين (ampicillin) أو بنسلين (penicillin) للحالات الحادة، أو أموكسيسيلين (amoxicillin) بجرعة 22 مجم لكل كجم كل 12 ساعة.",
          "- دوكسيسيكلين (doxycycline) بجرعة 5 مجم لكل كجم بالفم كل 12 ساعة لمدة 3 أسابيع هو الدواء المفضل (drug of choice) لتنظيف البكتيريا من الأنسجة أو القضاء على حالة الحمل.",
          "- ملحوظة من الملزمة: أموكسيسيلين للحالة الحادة، ودوكسيسيكلين للحالة الحاملة (carrier state) لأنه بيمنع إفراز البكتيريا بعد كده.",
          "- رعاية داعمة (supportive care): محاليل وريدية (IV fluids) للجفاف ودعم الكلى.",
          "- مضادات قيء (anti-nausea medications) زي ondansetron & metoclopramide.",
          "- التحكم في الألم (pain management) بأفيونات (opioids) أو مضادات التهاب غير ستيرويدية (NSAIDs) بحذر (with caution).",
          "- علاج بالأكسجين (oxygen therapy) في أمراض الرئة الشديدة.",
          "- الحالات الشديدة ممكن تحتاج حجز بالمستشفى (hospitalization).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- التحصين (vaccination): لقاح اللبتوسبيرا بيحمي من أكتر من سيروفار (multiple serovars).",
          "- بينصح بيه للكلاب المعرضة للخطر (at-risk dogs) زي الكلاب اللي عايشة بره البيت (outdoor) وكلاب المزارع (farm) وكلاب الصيد (hunting).",
          "- الجرعات الأولى سلسلة من جرعتين (initial series of two doses) وبعدها جرعة سنوية (annual boosters).",
          "- ملحوظة من الملزمة عن اللقاح الأساسي (core vaccine) في مصر: بيحتوي على خمسة فيروسات وبكتيريا، والفيروسات هي CPV & CDV & أدينو فيروس التهاب الكبد (CAV-1) & أدينو فيروس خناق الكلاب (CAV-2)، ومعاهم 2 لبتوسبيرا، وبيتعطى جرعتين أو 3 وبعدها جرعة سنوية.",
          "- التحكم البيئي (environmental management): تجنب مصادر المياه الراكدة (avoid stagnant water sources) والتحكم في تعداد القوارض (control rodent populations).",
          "- احتياطات الحيوانية المنشأ (zoonotic precautions): لبس جوانتي (gloves) عند التعامل مع بول الكلب المصاب، وتطهير الأماكن الملوثة كويس بمحلول الكلور (bleach solution).",
          "- خلاصة (conclusion): اللبتوسبيرا مرض خطير وممكن يكون قاتل وبيصيب أكتر من جهاز، والتشخيص والعلاج المبكر بيرفعوا نسبة النجاة، والتحصين والتحكم البيئي أساس الوقاية، ولأنه مرض حيواني المنشأ فالمالكين والأطباء لازم ياخدوا حذرهم عند التعامل مع الكلب المصاب.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "kennel-cough-cirdc",
    courseSlug: "pets-diseases",
    order: 5,
    lectureAr: "المحاضرة 12 (تكملة)",
    titleAr: "خناق الكلاب ومجمع أمراض الجهاز التنفسي المعدية (Kennel cough / CIRDC)",
    titleEn: "Kennel cough (CIRDC)",
    sourcePages: "صفحات 36–40",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- خناق الكلاب (kennel cough) اسم شائع بيتقال لأي كحة معدية في الكلاب، والاسم العلمي مجمع أمراض الجهاز التنفسي المعدية في الكلاب (Canine Infectious Respiratory Disease Complex, CIRDC).",
          "- عدوى تنفسية شديدة العدوى (highly contagious respiratory infection) بتيجي للكلاب، وممكن تكون فيروسية أو بكتيرية أو الاتنين مع بعض.",
          "- موجود بكثرة في الأماكن اللي الكلاب فيها قريبة من بعض (close contact) زي أماكن الإيواء (kennels) والملاجئ (shelters) وحدائق الكلاب (dog parks).",
          "- غالبًا بيمشي لوحده وبيشفي (self-limiting)، لكن ممكن يعمل مضاعفات في الجراء (puppies) والكلاب الكبيرة في السن (older dogs) والكلاب ضعيفة المناعة (immunocompromised individuals).",
        ],
      },
      {
        headingAr: "المسببات Etiology",
        body: [
          "- المرض بيسببه أكتر من مسبب (multiple pathogens) مع بعض:",
          "- مسببات بكتيرية (bacterial causes): البورديتيلا (Bordetella bronchiseptica) وهي أشهر مسبب بكتيري (most common bacterial agent) & الميكوبلازما (Mycoplasma spp.).",
          "- مسببات فيروسية (viral causes): فيروس البارا إنفلونزا الكلبي (Canine parainfluenza virus) & أدينو فيروس الكلاب نوع 2 (Canine adenovirus type 2, CAV-2) & فيروس إنفلونزا الكلاب (Canine influenza virus) & فيروس الكورونا التنفسي (respiratory Coronavirus).",
        ],
      },
      {
        headingAr: "الوبائيات وطرق الانتشار Epidemiology & spread",
        body: [
          "- شديد العدوى (highly contagious) وبينتشر عن طريق:",
          "- التلامس المباشر (direct contact) زي التلامس من أنف لأنف (nose to nose interaction).",
          "- الرشاش المتطاير (aerosolized droplets) من الكحة والعطس (coughing, sneezing).",
          "- الأسطح الملوثة (contaminated surfaces) زي الأطباق (bowls) & الحبال (leashes) & الألعاب (toys) & الإيدين (hands) & الهدوم (clothing).",
        ],
      },
      {
        headingAr: "عوامل الخطر Risk factors",
        body: [
          "- تجمعات الكلاب الكثيفة (high-density dog populations) زي أماكن الإيواء (kennels) & أماكن الحجز (boarding facilities) & معارض الكلاب (dog shows).",
          "- الإجهاد وقلة التهوية (stress & poor ventilation).",
          "- ضعف المناعة (immunosuppression) زي الجراء والكلاب الكبيرة والكلاب المريضة (young, elderly or sick dogs).",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathophysiology",
        body: [
          "- البورديتيلا والفيروسات بتهاجم الجزء العلوي من الجهاز التنفسي (upper respiratory tract) وبتتلف الأهداب (cilia) في القصبة الهوائية والشعب (trachea & bronchi).",
          "- ده بيعمل التهاب (inflammation) وتجمع مخاط (mucus accumulation) وكحة جافة (dry cough).",
          "- في الحالات البسيطة الجهاز المناعي بيقضي على العدوى في خلال 1–3 أسابيع.",
          "- الحالات الشديدة ممكن توصل للالتهاب رئوي قصبي (bronchopneumonia) وخصوصًا في الجراء والكلاب ضعيفة المناعة.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الحالات البسيطة (mild cases) وهي الأشيع (most common):",
          "- كحة جافة بخشونة (dry, honking cough) وبتتوصف بصوت الأوزة (goose honk).",
          "- نوبات كحة بتتحفز بالإثارة أو بالضغط على الزور (coughing fits triggered by excitement or pressure on the throat).",
          "- عطس وإفراز أنفي (sneezing, nasal discharge).",
          "- خمول بسيط (mild lethargy) لكن الكلب غالبًا بيبقى منتبه ونشيط (alert and active).",
          "- الحالات الشديدة أو المصحوبة بمضاعفات (severe / complicated infections):",
          "- كحة منتجة ببلغم (productive cough with phlegm).",
          "- حمى وخمول وفقدان شهية (fever, lethargy, loss of appetite).",
          "- إفراز أنفي صديدي تخين أصفر أو أخضر (purulent thick yellow/green nasal discharge).",
          "- صعوبة تنفس (difficulty breathing / dyspnea).",
          "- ممكن يتطور لالتهاب رئوي في الكلاب عالية الخطورة (can progress to pneumonia in high-risk dogs).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- التاريخ المرضي والعلامات الإكلينيكية (history & clinical signs): تعرض حديث لكلاب تانية (kennels, boarding, dog parks) & كحة جافة مميزة.",
          "- الفحص الإكلينيكي (physical examination): جس القصبة الهوائية (tracheal palpation) ممكن يحفز الكحة & أصوات الرئة طبيعية في الحالات البسيطة وغير طبيعية في حالات الالتهاب الرئوي.",
          "- اختبارات تشخيصية في الحالات الشديدة أو المطولة (severe or prolonged cases): تفاعل البلمرة المتسلسل (PCR) لمسببات الجهاز التنفسي & مزرعة بكتيرية (bacterial culture) للكشف عن البورديتيلا & أشعة سينية على الصدر (chest X-rays) لاستبعاد الالتهاب الرئوي.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- أغلب الحالات بتشفي من غير علاج في خلال 7–14 يوم (resolve without treatment).",
          "- الحالات البسيطة علاجها داعم (supportive care): راحة وعزل (rest & isolation) لمنع انتشار العدوى والمضاعفات.",
          "- مهدئات كحة (cough suppressants) لو الكحة زيادة عن اللزوم، زي tusskan & All-vent.",
          "- مرطبات أو علاج بالبخار (humidifiers or steam therapy) لتهدئة الممرات الهوائية.",
          "- الحالات الشديدة (severe cases): مضادات حيوية (antibiotics) للعدوى البكتيرية زي doxycycline & amoxicillin-clavulanate.",
          "- مضادات التهاب (anti-inflammatory drugs) زي مضادات الالتهاب غير الستيرويدية (NSAIDs) لو فيه حمى، وبحذر لأنها ممكن تعمل قرحة بالمعدة (peptic ulcers).",
          "- علاج بالأكسجين (oxygen therapy) لو حصل التهاب رئوي.",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- التحصين (vaccination): لقاح البورديتيلا (Bordetella bronchiseptica vaccine) وبيتعطى بالفم (oral) أو بالأنف (intra nasal) أو بالحقن (injectable).",
          "- لقاحات البارا إنفلونزا والأدينو فيروس (Canine parainfluenza & adeno virus vaccines) وهي داخلة في اللقاحات الأساسية (included in core vaccines).",
          "- لقاح إنفلونزا الكلاب (Canine influenza vaccine) للكلاب عالية الخطورة (high-risk dogs).",
          "- التحكم البيئي (environmental management): تطهير الأماكن المشتركة (disinfect shared spaces) زي أماكن الإيواء والأطباق والألعاب & تحسين التهوية في الأماكن المغلقة (improve ventilation) & تقليل التزاحم في أماكن الكلاب (reduce overcrowding).",
          "- حجر الكلاب المصابة (quarantine infected dogs): عزل لمدة أسبوعين على الأقل (at least 2 weeks) & منع التلامس مع الجراء غير المحصنة أو الكلاب عالية الخطورة.",
          "- خلاصة (conclusion): خناق الكلاب شديد العدوى لكنه غالبًا بيمشي لوحده وبيشفي، والتحصين والنظافة والتحكم البيئي هما أساس الوقاية، وأغلب الحالات بتشفي لوحدها لكن العدوى الشديدة محتاجة تدخل طبي.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "rabies",
    courseSlug: "pets-diseases",
    order: 6,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "السعار (Rabies)",
    titleEn: "Rabies",
    sourcePages: "صفحات 42–53",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض قاتل جدًا لكن ممكن الوقاية منه (highly fatal yet preventable disease).",
          "- مرض فيروسي قاتل (fatal viral disease) بيصيب الجهاز العصبي المركزي (CNS) للثدييات (mammals) ومنها الكلاب والإنسان.",
          "- بيسببه فيروس السعار (Rabies lyssavirus)، وبينتقل أساسًا من خلال عضة الحيوان المصاب (bite of an infected animal).",
          "- مرض حيواني المنشأ (zoonotic disease) بينتقل من الحيوان للإنسان، وعشان كده الوقاية منه مهمة جدًا للطب البيطري والصحة العامة (veterinary & public health).",
          "- الدورة البرية (wild life cycle): الذئاب & الثعالب & الخفافيش (wolves & foxes & bats / vampire).",
        ],
      },
      {
        headingAr: "المسبب وطرق العدوى Etiology & transmission",
        body: [
          "- الفيروس من عائلة الرابدوفيريدي (Rhabdoviridae).",
          "- أشيع طريقة للعدوى هي العضة (bites)، وممكن كمان من الخربشة (scratches) أو من ملامسة الأغشية المخاطية (mucous membrane).",
          "- الفيروس بيتفرز في اللعاب (shedding in saliva).",
          "- الحيوان اللي مبيعضش بيكون عائل نهائي لا ينقل العدوى (dead-end host).",
          "- مدة الحضانة (incubation period, IP) في الكلاب من 2 لـ 8 أسابيع، وممكن تختلف من أيام لشهور (حتى 6 شهور).",
          "- العدوى بتتأثر بكمية الفيروس (infectious dose) ومكان العضة (site of biting).",
        ],
      },
      {
        headingAr: "الباثوجينيسيس Pathophysiology",
        body: [
          "- الفيروس بيدخل من العضة وبيمشي على الأعصاب لحد الجهاز العصبي المركزي (bite → nerves → CNS).",
          "- بيتكاثر في المخ (replication in brain) وبعدها بيروح للغدد اللعابية (salivary glands).",
          "- سرعة انتقاله على العصب حوالي بوصة في اليوم (1 inch/day).",
          "- العصب الخامس (trigeminal nerve) له علاقة بالعدوانية (aggression).",
          "- الفيروس بيدخل الجهاز العصبي وبيدمّر الخلايا العصبية في المخ (destroys neurons in the brain).",
          "- إفراز الفيروس بيكون متقطع (intermittent shedding).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- المرحلة الأولى: مرحلة البداية (prodromal stage) وبتستمر 2–3 أيام:",
          "- تغير في السلوك (behaviour change) & حمى (fever) & لحس مكان العضة (licking the bite site).",
          "- المرحلة التانية: المرحلة الهائجة (excitatory / furious stage) وبتستمر 1–7 أيام:",
          "- نشاط زايد (hyperactivity) & عض (biting) & نباح وعواء (barking / howling) & تشوش واضطراب في الاتجاه (disorientation) & تشنجات (seizures).",
          "- ودي اللي بتتسمى مرض الكلب المسعور (mad dog disease).",
          "- المرحلة التالتة: المرحلة الشللية (paralytic / dumb stage) وبتستمر 2–4 أيام:",
          "- ضعف (weakness) وشلل بيبدأ من مكان العضة (paralysis from the bite site) & سقوط الفك (dropped jaw) & عدم القدرة على البلع (inability to swallow).",
          "- لعاب زايد (excessive salivation).",
          "- فشل تنفسي (respiratory failure) وبعده الموت.",
          "- الحيوان المصاب ممكن يسافر لحد 30 كم.",
        ],
      },
      {
        headingAr: "إزاي الفيروس بيهرب من المناعة How rabies evades immunity",
        body: [
          "- انتشاره جوه الأعصاب (intraneuronal spread) بيخليه بعيد عن الجهاز المناعي.",
          "- بروتين بتاعه بيثبط الإنترفيرون ألفا وبيتا (interferon alpha & beta suppression by P protein).",
          "- الأجسام المضادة بتتكون ببطء (slow antibody response).",
        ],
      },
      {
        headingAr: "ليه السعار قاتل جدًا Why so deadly",
        body: [
          "- هروب الفيروس من المناعة (immune evasion).",
          "- انتشاره السريع في الخلايا العصبية (fast neuronal spread).",
          "- خلل قاتل في وظائف المخ (lethal brain dysfunction).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- مفيش اختبار يتعمل والحيوان عايش (no ante-mortem test).",
          "- بعد الموت: اختبار الأجسام المضادة المتألقة على نسيج المخ (fluorescent antibody test, FAT) وهو المعيار الذهبي (gold standard).",
          "- تفاعل البلمرة المتسلسل (PCR).",
          "- الفحص النسيجي (histopathology): بيظهر أجسام نيجري (Negri bodies).",
          "- السعار مرض لازم يتبلغ عنه (notifiable disease) زي السل (T.B.) والبروسيلا (Brucella).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- مفيش علاج لما الأعراض تظهر (no cure once symptoms appear).",
          "- المرض قاتل 100% لكن ممكن الوقاية منه (100% fatal but preventable).",
          "- بيوصى بالموت الرحيم (euthanasia).",
          "- العلاج بعد التعرض للإنسان بس (post-exposure prophylaxis, PEP for humans only).",
        ],
      },
      {
        headingAr: "الوقاية Prevention",
        body: [
          "- التحصين (vaccination) إجباري في أغلب الدول.",
          "- الجرعة الأولى من عمر 12–16 أسبوع.",
          "- جرعة منشطة بعد سنة (booster at 1 year) وبعدها كل 1–3 سنين حسب القانون المحلي (local law).",
        ],
      },
      {
        headingAr: "التعامل بعد التعرض في الكلاب Post-exposure management in dogs",
        body: [
          "- لو كلب محصن اتعض من حيوان مشتبه في إصابته بالسعار (vaccinated dog bitten by a suspected rabid animal):",
          "- بنديله جرعة منشطة فورًا (immediate booster vaccination).",
          "- بنراقبه 45 يوم لأي علامات سعار (monitored for 45 d).",
          "- لو كلب غير محصن اتعض (unvaccinated dog bitten):",
          "- بيوصى بحجر صارم 6 شهور (strict 6 m quarantine) أو الموت الرحيم (euthanasia).",
          "- الكلاب بتاخد وقاية قبل التعرض (pre-exposure)، والإنسان بياخد وقاية بعد التعرض (post-exposure).",
        ],
      },
      {
        headingAr: "الوقاية بعد التعرض للإنسان Post-exposure prophylaxis (PEP)",
        body: [
          "- لقاح السعار (rabies vaccine): بينشط الجهاز المناعي علشان يكون أجسام مضادة واقية (protective Ab).",
          "- الجلوبيولين المناعي للسعار (rabies immune globulin, RIG): بيدي مناعة سلبية فورية (immediate passive immunity) لحد ما اللقاح يبدأ يشتغل.",
          "- الجلوبيولين بيتعطى في حالات تعرض معينة بس (only given for certain exposures).",
          "- اللقاح + الجلوبيولين المناعي (vaccine + immunoglobulins) في حالات تعرض معينة.",
          "- بعد التحصين أو التعرض للعدوى، اللقاح بينشط المناعة المكتسبة (acquired immunity).",
          "- الأجسام المضادة اللي بتتكون بتمنع البروتين الغريب بتاع الفيروس (foreign protein)، بس محتاجة من أسبوع لـ 10 أيام، وده معناه إن المصاب يفضل في فترة خطر (IP) لحد ما المناعة تتكون.",
          "- برنامج التطعيم بعد التعرض (post-exposure vaccination program): الجرعة اللي بعد الأولى بتقوّي استجابة الجهاز المناعي للجرعات اللي بعدها (potentiation of immune response).",
          "- لو العضة أو الخربشة في الوش أو قريبة من الجهاز العصبي المركزي (face or CNS)، الجلوبيولين المناعي بيبقى مهم جدًا (Ig for rapid protection).",
          "- الجلوبيولين (Ig) بيدي حماية سريعة (rapid protection).",
          "- اللقاح (vaccine) بيدي حماية طويلة المدى (long acting protection).",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "fungal-diseases",
    courseSlug: "pets-diseases",
    order: 7,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الأمراض الفطرية في الكلاب والقطط (Fungal diseases in pets)",
    titleEn: "Fungal diseases in pets",
    sourcePages: "صفحات 63–66 + صفحة 1 من الجزء التاني",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- العدوى الفطرية في الكلاب والقطط ببتسبب فيها كائنات فطرية مختلفة موجودة في البيئة (fungal organisms present in the environment).",
          "- العدوى دي ممكن تصيب:",
          "- الجلد (skin).",
          "- الجهاز التنفسي (respiratory system).",
          "- الأعضاء الداخلية (internal organs).",
          "- مش كل الفطريات ممرضة، وده اللي بيتحدد على أساسه نوع العدوى.",
        ],
      },
      {
        headingAr: "الفطريات حسب القدرة على الإمراض Pathogenicity",
        body: [
          "- فطريات انتهازية (opportunistic): بتهاجم الحيوانات اللي مناعتها ضعيفة (weakened immune system).",
          "- فطريات ممرضة (pathogenic): بتيجي للحيوانات السليمة (affect healthy animals).",
          "- فطريات غير ممرضة (non-pathogenic).",
          "- من ناحية التصنيف البيولوجي (biologically) الفطريات نوعين: خمائر (yeast) وأعفان (mould).",
        ],
      },
      {
        headingAr: "أنواع الأمراض الفطرية Types of fungal disease",
        body: [
          "- الأمراض السطحية (superficial): بتصيب الشعر والأظافر والجلد (hair, nails, skin)، وهي الأشيع (most common).",
          "- الأمراض الجهازية (systemic): بتصيب الأعضاء الداخلية زي الجهاز التنفسي (respiratory) والجهاز الهضمي (enteric).",
          "- العدوى الفطرية السطحية بتصيب الجلد أساسًا، ومنها السعفة (dermatophytosis / ring worm).",
        ],
      },
      {
        headingAr: "السعفة Dermatophytosis (ring worm)",
        body: [
          "- المسبب (causative agent): فطر الميكروسبروم (Microsporum spp.) والتريكوفايتون (Trichophyton).",
          "- الأعراض (symptoms):",
          "- مساحة دائرية من فقدان الشعر (circular area of hair loss / alopecia).",
          "- جلد قشري ومتقشر (crusty, scaly skin).",
          "- حكة والتهاب (itching and inflammation).",
          "- شعر مكسور (broken hair).",
          "- ملحوظة من الملزمة: مش كل الحالات بتحس بحكة، فيه حالات بتيجي من غير حكة خالص (no itching).",
        ],
      },
      {
        headingAr: "انتقال العدوى Transmission",
        body: [
          "- تلامس مباشر مع الحيوان المصاب (direct contact with infected animals).",
          "- أدوات وأشياء ملوثة (contaminated objects).",
          "- تربة ملوثة (contaminated soil).",
          "- أحيانًا العدوى بتبقى غير ظاهرة (inapparent infection)، والقطة ممكن تبقى حاملة للفطر وتنقله لحيوانات تانية، وعشان كده الفحص الدوري (check up periodically) مهم.",
          "- الفحص الدوري بيهم كمان عشان يكتشف العدوى الفطرية والطفيليات الخارجية (ectoparasites)، لأنها مصدر عدوى للإنسان (source of infection for human being).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- مصباح وود (Wood's lamp).",
          "- مزرعة الفطر (fungal culture).",
          "- الفحص الميكروسكوبي (microscopic exam).",
          "- مصباح وود (Wood's lamp): بيتعمل في أوضة ضلمة (dark room) بضوء فوق بنفسجي (UV light)، والميكروسبروم (Microsporum) بيدي إضاءة فلورسنت إيجابية (+ve fluorescent) على الشعر المصاب.",
          "- كشط الجلد (skin scraping): بيتفحص مباشر بالميكروسكوب (direct microscopy) وبيبان فيه الهيفات (hyphae).",
          "- المزرعة على بيئة مخصصة (culture on specific media).",
        ],
      },
      {
        headingAr: "التهاب الجلد بالمالاسيزيا Malassezia dermatitis (عدوى خمائر)",
        body: [
          "- المسبب (causative agent): المالاسيزيا (Malassezia spp.)، وهي خميرة (yeast).",
          "- الأعراض (symptoms):",
          "- جلد دهني وريحته كريهة وسميك (greasy, smelly, thickened skin).",
          "- احمرار وتهيج (redness & irritation).",
          "- عدوى مزمنة في الأذن (chronic ear infection / otitis externa).",
          "- عوامل الخطر (risk factors): الحساسية (allergies) & كبت المناعة (immune suppression) & اختلال الهرمونات (hormonal imbalances).",
          "- التشخيص (diagnosis): مزرعة (culture).",
          "- العلاج (treatment):",
          "- شامبو مضاد للفطريات (anti-fungal shampoos).",
          "- مرهم موضعي (topical ointment).",
          "- مضادات فطريات بالفم (oral anti-fungal medications).",
          "- الأدوية المذكورة في الملزمة: Lamifen (ointment / tab) & Micohaz (ointment) & Daktarin (ointment / cream) & Fungisafe (cream) & Closol & Go-Blot & DifluCan (tab).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- الحفاظ على النظافة والعناية بالشعر (hygiene and proper grooming).",
          "- تجنب التعرض للتربة الملوثة (contaminated soil) وفضلات الطيور أو الخفافيش (bird or bat droppings).",
          "- فحص بيطري دوري للاكتشاف المبكر (regular vet check-ups for early detection).",
          "- حجر الكلاب المصابة (quarantine infected dogs) لمنع انتشار العدوى الفطرية المعدية (contagious fungal infections).",
        ],
      },
      {
        headingAr: "خلاصة Conclusion",
        body: [
          "- العدوى الفطرية في الكلاب والقطط بتتراوح من حالات جلدية بسيطة (mild skin conditions) لحد أمراض جهازية مهددة للحياة (life-threatening systemic diseases).",
          "- التشخيص والعلاج المبكر (early diagnosis & treatment) أساس نجاح التعامل مع الحالة.",
          "- أصحاب الحيوانات لازم يبقوا واخدين بالهم من المخاطر البيئية (environmental risks) ويحافظوا على النظافة لتقليل خطر العدوى (minimize infection risks).",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "feline-uri-fhv1",
    courseSlug: "pets-diseases",
    order: 8,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "عدوى الجهاز التنفسي العلوي في القطط وفيروس الهربس (FHV-1)",
    titleEn: "Feline upper respiratory infections and FHV-1",
    sourcePages: "صفحات 54–55",
    sections: [
      {
        headingAr: "مقدمة: عدوى الجهاز التنفسي العلوي في القطط Feline upper respiratory infections (URI)",
        body: [
          "- الأعراض الشائعة (common clinical signs) في عدوى الجهاز التنفسي العلوي في القطط:",
          "- العطس (sneezing).",
          "- إفرازات من الأنف (nasal discharge): مصلية (serous) أو مخاطية (mucoid) أو صديدية (purulent).",
          "- إفرازات من العين (ocular discharge).",
          "- الكحة (coughing)، وهي أقل شيوعًا (less common).",
          "- ضيق التنفس (dyspnea / difficulty breathing).",
          "- صوت تنفس عالي (stridor or stertor / noisy breathing).",
          "- الخمول (lethargy) & الحمى (fever) & فقدان الشهية (inappetence).",
          "- شدة الأعراض بتختلف حسب شدة العدوى: ممكن تكون بسيطة أو متوسطة أو شديدة.",
          "- المسبب (cause) فيروسي في الأساس (viral)، وأشهر فيروسين: فيروس الهربس في القطط (Feline Herpesvirus-1 / FHV-1) وفيروس الكاليسي (Feline Calicivirus / FCV).",
          "- العدوى دي بتميل إنها تتكرر (recurrence).",
        ],
      },
      {
        headingAr: "فيروس الهربس في القطط Feline Herpesvirus-1 (FHV-1)",
        body: [
          "- النوع (type): فيروس DNA محاط بغلاف (enveloped DNA virus).",
          "- العائلة (family): Herpesviridae.",
          "- الانتقال (transmission): تلامس مباشر مع الإفرازات (direct contact with secretions)، يعني اللعاب (saliva) وإفرازات الأنف (nasal) وإفرازات العين (ocular).",
          "- أدوات وأشياء ملوثة (fomites).",
        ],
      },
      {
        headingAr: "طريقة الإمراض Pathogenesis",
        body: [
          "- الفيروس بيدخل ويضاعف نفسه في خلايا (infects and replicates in) الغشاء المخاطي للأنف والعين والمسالك التنفسية العلوية (nasal, ocular and upper airway epithelium)، ومن هنا بييجي التأثير المرضي (pathogenic effect).",
          "- بيعمل كمون (establishes latency) في العقدة الثلاثية التوائم (trigeminal ganglia)، وده اللي بيخلي الـ herpes دايًما latent جوه الجسم.",
          "- بيتنشط تاني (reactivated) مع الإجهاد (stress) أو كبت المناعة (immunosuppression).",
        ],
      },
      {
        headingAr: "الأعراض الإكلينيكية Clinical signs",
        body: [
          "- عطس (sneezing).",
          "- إفراز أنفي من مصلي لمخاطي صديدي (serous to mucopurulent nasal discharge).",
          "- التهاب ملتحمة (conjunctivitis) & التهاب قرنية (keratitis) & تقرحات القرنية (corneal ulcers).",
          "- فقدان الشهية (anorexia) & حمى (fever).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "feline-calicivirus",
    courseSlug: "pets-diseases",
    order: 9,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "فيروس الكاليسي في القطط (Feline Calicivirus / FCV)",
    titleEn: "Feline Calicivirus",
    sourcePages: "صفحة 56 + أول صفحة 57",
    sections: [
      {
        headingAr: "النوع والانتقال Type & transmission",
        body: [
          "- النوع (type): فيروس RNA من غير غلاف (non-enveloped RNA virus).",
          "- العائلة (family): Caliciviridae.",
          "- الانتقال (transmission):",
          "- رذاذ (aerosols).",
          "- تلامس مباشر (direct contact).",
          "- أدوات وأشياء ملوثة (fomites).",
          "- الفيروس ده أكثر ثباتًا في البيئة من فيروس الهربس (more stable in environment than FHV-1).",
        ],
      },
      {
        headingAr: "طريقة الإمراض Pathogenesis",
        body: [
          "- بيصيب الخلايا الطلائية في الفم والأنف والملتحمة (infects oral, nasal and conjunctival epithelium).",
          "- بعض السلالات بتسبب مرض جهازي شديد الضراوة (some strains cause virulent systemic disease / VSD-FCV).",
        ],
      },
      {
        headingAr: "الأعراض الإكلينيكية Clinical signs",
        body: [
          "- تقرحات في الفم (oral ulcers) في اللسان والحنك الصلب (tongue, hard palate).",
          "- عطس وإفراز أنفي (sneezing, nasal discharge).",
          "- التهاب ملتحمة (conjunctivitis).",
          "- عرج (lameness)، وبيتسمى متلازمة القطط الصغيرة العرجاء (limping kitten syndrome).",
          "- في حالات المرض الجهازي الشديد (VSD-FCV): مرض جهازي (systemic illness) & تورم في الوجه (facial edema) & نسبة وفيات عالية (high mortality).",
        ],
      },
      {
        headingAr: "إصابة الفم الشديدة Severe oral involvement",
        body: [
          "- في الحالات الشديدة اللي بتوصل للفم، الإصابة ممكن توصل لتقرح (ulceration) واحتقان (congestion).",
          "- غرغرينا وتسلخ في اللسان واللثة (gangrene and sloughing of tongue & gum).",
          "- وقوع الأسنان (falling of teeth).",
          "- سيلان لعاب وريحة كريهة من الفم (saliva & bad smell).",
        ],
      },
      {
        headingAr: "العلاج والوقاية Treatment & prevention",
        body: [
          "- العلاج (treatment): علاج داعم (supportive care) & مضاد فيروسات (antiviral) & مضادات حيوية للعدوى البكتيرية الثانوية (antibiotics for secondary bacterial infection).",
          "- الوقاية (prevention): تحصين أساسي (core vaccination) & نظافة (hygiene).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "chlamydia-felis",
    courseSlug: "pets-diseases",
    order: 10,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الكلاميديا في القطط (Chlamydia felis)",
    titleEn: "Chlamydia felis",
    sourcePages: "صفحات 57–60 + جدول المقارنة صفحة 62",
    sections: [
      {
        headingAr: "التصنيف Classification",
        body: [
          "- المملكة (domain): بكتيريا (Bacteria).",
          "- الشعبة (phylum): Chlamydiae.",
          "- الجنس (genus): Chlamydia.",
          "- النوع (spp.): Chlamydia felis.",
        ],
      },
      {
        headingAr: "خصائص البكتيريا Characteristics",
        body: [
          "- بكتيريا إجبارية داخل الخلية (obligate intracellular bacterium)، يعني مش بتقدر تنمو برة خلايا العائل (cannot grow outside host cells).",
          "- سالبة الجرام (Gram-negative / G-ve)، بس مش بتتصبغ كويس بالصبغة التقليدية (doesn't stain well with traditional Gram staining).",
          "- ليها دورة حياة مميزة من مرحلتين (unique biphasic life cycle):",
          "- الجسم الابتدائي (elementary body / EB): الصورة المعدية (infectious)، وبيبقى خارج الخلية (extracellular).",
          "- الجسم الشبكي (reticulate body / RB): الصورة اللي بتتكاثر (replicative)، وبيبقى جوه الخلية (intracellular).",
        ],
      },
      {
        headingAr: "طريقة الإمراض Pathogenesis",
        body: [
          "- البكتيريا بتلتصق بخلايا الغشاء المخاطي للأنف والملتحمة (attached to nasal mucosa & conjunctiva epithelium) وبتدخلها.",
          "- جوه الخلية بتتحول للجسم الشبكي (reticulate body / RB) وبتتكاثر (replicate)، وده بيسبب تحلل الخلية (cell lysis).",
          "- تحلل الخلية بيودي لالتهاب (inflammation)، واللي بيبان على شكل التهاب ملتحمة (conjunctivitis) وإفراز من العين (ocular discharge).",
          "- العدوى ممكن تبقى مزمنة (chronic)، خصوصًا في القطة اللي مش بتتعالج (untreated cat).",
        ],
      },
      {
        headingAr: "الانتقال Transmission",
        body: [
          "- تلامس مباشر مع إفرازات العين والأنف والفم (direct contact with ocular, nasal, oral secretions).",
          "- شائعة في البيئات اللي فيها قطط كتير (multi-cat environments) زي الملاجئ (shelters) وبيوت التربية (catteries) ومزارع التربية (breeding facilities).",
          "- الحاملين (carriers) ممكن يفرزوا البكتيريا بشكل متقطع (shed bacteria intermittently).",
        ],
      },
      {
        headingAr: "الأعراض الإكلينيكية Clinical signs",
        body: [
          "- بتسبب التهاب ملتحمة في الأساس (primarily causes conjunctivitis)، وممكن ترتبط بأعراض تنفسية علوية بسيطة (mild upper respiratory signs).",
          "- أعراض العين (ocular signs) هي الأهم (main):",
          "- التهاب ملتحمة (conjunctivitis)، وغالبًا في عين واحدة الأول (often unilateral at first) وبعدين في الاتنين (then bilateral).",
          "- تورم الملتحمة (chemosis).",
          "- احتقان (hyperemia).",
          "- إفراز من العين من مايي لمخاطي صديدي (ocular discharge, watery to mucopurulent).",
          "- تشنج الجفن (blepharospasm / squinting).",
          "- إصابة بسيطة في القرنية (mild corneal involvement)، ونادرة (rare).",
          "- أعراض تنفسية (respiratory signs)، وهي أقل شيوعًا (less common): عطس (sneezing) وإفراز أنفي (nasal discharge) وحمى بسيطة (mild fever) وفقدان شهية (inappetence).",
          "- التهاب الملتحمة المزمن أو المتكرر (chronic or recurrent conjunctivitis) هو العلامة المميزة (hallmark).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- الدوكسيسيكلين (doxycycline) بجرعة من 5 لـ 10 مجم/كجم بالفم أو بالوريد (5–10 mg/kg PO or IV) مرة واحدة يوميًا (once daily).",
          "- مدة العلاج (duration): 3–4 أسابيع على الأقل، أو أسبوعين بعد اختفاء الأعراض (2 weeks beyond resolution of signs).",
          "- الدوكسيسيكلين فعّال ضد الشكل العيني والتنفسي (effective against both ocular & respiratory forms).",
          "- البديل (alternative): أزيثرومايسين (azithromycin).",
          "- الالتزام بمدة العلاج مهم جدًا، لأن العدوى بترجع تاني (recurrence) لو العلاج وقف بدري.",
          "- مضاد حيوي موضعي (topical antibiotic): مرهم تتراسيكلين (tetracycline ointment) ممكن يستخدم مع العلاج الجهازي (systemic treatment)، بس مش كفاية لوحده (not sufficient alone).",
          "- رعاية داعمة (supportive care): تنظيف العين بانتظام (clear eye regularly)، وتشجيع الشرب والتغذية (encourage hydration & feeding).",
          "- ملحوظة (note): عالج كل القطط المخالطة (treat all in-contact cats) لو ظهرت عليها أعراض.",
          "- رعاية تمريضية (nursing): القطط المريضة محتاجة رعاية، وتقليل الإجهاد بيشيل خطر انتشار العدوى (reduce stress to lower spread).",
        ],
      },
      {
        headingAr: "مقارنة بين الهربس والكاليسي والكلاميديا Comparison",
        body: [
          "- الجدول ده بيقارن أهم علامات كل مسبب من التلاتة، زي ما هو مرسوم في الملزمة.",
        ],
        table: {
          head: ["الهربس (FHV-1)", "الكاليسي (FCV)", "الكلاميديا (Chlamydia)"],
          rows: [
            [
              "التهاب ملتحمة & التهاب قرنية & تقرحات القرنية (conjunctivitis · keratitis · corneal ulcer)",
              "تقرح الفم في اللسان واللثة والحنك الصلب (oral ulcer: tongue, gum, hard palate) · تسلخ وغرغرينا في اللسان (sloughing & gangrene) · وقوع الأسنان في الحالات الشديدة (falling of teeth) + أعراض تنفسية (resp. signs)",
              "إصابة العين (eye) · عين واحدة الأول وبعدين الاتنين (unilateral then bilateral) · حامل ويفرز البكتيريا (carrier & shedding) · انتكاس (recurrence)",
            ],
          ],
        },
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "bordetella-bronchiseptica",
    courseSlug: "pets-diseases",
    order: 11,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "البورديتيلا في القطط (Bordetella bronchiseptica)",
    titleEn: "Bordetella bronchiseptica",
    sourcePages: "صفحة 60",
    sections: [
      {
        headingAr: "المسبب Cause",
        body: [
          "- المسبب بكتيريا (bacteria)، والعدوى شبه الكحة المعدية في الكلاب (similar to kennel cough in dogs).",
        ],
      },
      {
        headingAr: "الأعراض Signs",
        body: [
          "- كحة (coughing).",
          "- إفراز أنفي (nasal discharge).",
          "- حمى (fever).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- مزرعة (culture).",
          "- تفاعل البلمرة المتسلسل (PCR).",
        ],
      },
      {
        headingAr: "العلاج والوقاية Treatment & prevention",
        body: [
          "- العلاج (treatment): دوكسيسيكلين (doxycycline).",
          "- الوقاية (prevention): فيه لقاح متاح (vaccine available)، وهو من اللقاحات غير الأساسية (non-core).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "feline-mycoplasma",
    courseSlug: "pets-diseases",
    order: 12,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الميكوبلازما في القطط (Mycoplasma spp.)",
    titleEn: "Mycoplasma spp.",
    sourcePages: "صفحة 61",
    sections: [
      {
        headingAr: "المسبب Cause",
        body: [
          "- المسبب بكتيريا من غير جدار خلوي (bacteria without a cell wall).",
          "- بتصيب الجهاز التنفسي السفلي (lower respiratory tract).",
        ],
      },
      {
        headingAr: "الأعراض Signs",
        body: [
          "- التهاب رئوي من بسيط لشديد (mild to severe pneumonia).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تفاعل البلمرة المتسلسل (PCR).",
          "- مزرعة (culture).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- دوكسيسيكلين (doxycycline).",
        ],
      },
      {
        headingAr: "أسباب غير محددة Non-specific causes",
        body: [
          "- دي أسباب تانية بتدخل في تفريق أعراض الجهاز التنفسي، ومرسومة في الملزمة تحت عنوان غير محدد (non-specific):",
          "- أزمة شعبية (bronchial asthma).",
          "- حساسية (allergy).",
          "- التهاب رئوي بأي سبب (pneumonia, whatever cause).",
          "- أورام في طلائية الغشاء الأنفي (cancer in epithelium of nasal membrane).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "feline-panleukopenia",
    courseSlug: "pets-diseases",
    order: 13,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "التهاب الأمعاء الفيروسي في القطط (Feline Panleukopenia)",
    titleEn: "Feline Panleukopenia",
    sourcePages: "الجزء التاني، صفحتين 2–3",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض فيروسي قاتل ومعدي بيصيب القطط (fatal contagious disease affecting cats).",
          "- ومعروف كمان باسم نقص كريات الدم البيضاء المعدي.",
          "- بيتميز بـ (characterized by): حمى (fever) & قيء (vomiting) & إسهال (diarrhea) & إجهاض (abortion) & نقص في كريات الدم البيضاء (panleukopenia) & نسبة وفيات عالية (high fatality rate).",
          "- الفيروس قريب من فيروس البارفو في الكلاب، وفيه تشابه في الأعراض بين القطط والكلاب.",
          "- فيروس البارفو اللي بيصيب الكلاب حصل له تحور (mutation) وطلع منه فيروس البانليوكوبينيا في القطط (feline panleukopenia).",
        ],
      },
      {
        headingAr: "الصور الإكلينيكية Clinical forms",
        body: [
          "- الأعراض بتظهر في 3 صور (3 forms):",
          "- الصورة فوق الحادة (peracute): موت مفاجئ (sudden death)، والعضو المستهدف (target tissue) هو عضلة القلب (myocardium).",
          "- الصورة الحادة (acute) وهي الأشيع (most common): حمى (fever) & إسهال (diarrhea) & إجهاض (abortion) & قيء (vomiting) & جفاف (dehydration) & أعراض عصبية في القطط حديثة الولادة (nervous signs in neonates).",
          "- نسبة كبيرة من القطط حديثة الولادة بتموت (neonates).",
          "- الصورة تحت الإكلينيكية (subclinical): الأعراض بسيطة وبتستمر حوالي 3–4 أيام، وبعدها القطة بتعمل مناعة جزئية (partial immunity).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تاريخ الحالة (case history).",
          "- الأعراض (signs).",
          "- الباثولوجي الإكلينيكي (clinical pathology)، وبيبان فيه نقص كريات الدم البيضاء (panleukopenia).",
          "- عزل الفيروس (virus isolation).",
          "- السيرولوجي (serology).",
          "- تفاعل البلمرة المتسلسل (PCR).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- علاج بالسوائل (fluid therapy).",
          "- مضاد حيوي واسع المجال (broad spectrum antibiotic).",
          "- مضاد للقيء (anti-emetic) زي دانجت 4 مجم (Danget 4 mg).",
          "- فيتامينات (vitamins).",
          "- نقل دم (blood transfusion).",
          "- مصل مضاد (anti-serum).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- التحصين (vaccination).",
          "- عزل الحيوان المصاب (isolation of infected animal).",
          "- تطهير البيئة (environmental disinfection).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "feline-infectious-peritonitis",
    courseSlug: "pets-diseases",
    order: 14,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "التهاب البريتون المعدي في القطط (Feline Infectious Peritonitis / FIP)",
    titleEn: "Feline Infectious Peritonitis",
    sourcePages: "الجزء التاني، صفحات 4–6",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض خطير وغالبًا قاتل بيصيب القطط (serious and often fatal disease affecting cats).",
          "- المسبب (caused by): تحور في فيروس كورونا في القطط (mutation of feline coronavirus / FCoV).",
          "- أغلب القطط اللي بتاخد الفيروس مش بتتعب، أو بيظهر عليها أعراض هضمية بسيطة (mild gastrointestinal signs) بس.",
          "- بس في بعض القطط الفيروس بيعمل تحور (mutates) ويبقى صورة أخطر من الفيروس، والصورة دي هي اللي بتوصل لـ FIP.",
        ],
      },
      {
        headingAr: "الصورتين الأساسيتين Two main forms",
        body: [
          "- فيه صورتين أساسيتين للمرض (2 main forms):",
          "- الصورة الرطبة (effusive / wet FIP): بتبقى فيها زيادة في السوائل (fluid)، وسوائل بتتجمع في البطن أو الصدر (accumulation of fluid in the abdomen or chest)، وده بيودي لصعوبة تنفس (breathing difficulty) أو انتفاخ البطن (swollen abdomen).",
          "- الصورة الجافة (non-effusive / dry FIP): بتصيب أعضاء مختلفة (various organs) زي العين (eyes) والمخ (brain) والكلى (kidneys) والكبد (liver)، والأعراض بتختلف حسب الأعضاء اللي اتأثرت (signs vary depending on which organs are involved).",
          "- فيه كمان صورة مختلطة (mixed form).",
        ],
      },
      {
        headingAr: "مقارنة بين الصورتين Comparison of the two forms",
        body: [
          "- الجدول ده بيقارن الصورة الرطبة والجافة زي ما هما مرسومين في الملزمة.",
        ],
        table: {
          head: ["الصورة الرطبة (wet / effusive)", "الصورة الجافة (dry / non-effusive)"],
          rows: [
            ["مدة المرض: أسابيع (weeks)", "مدة المرض: شهور لسنة (months to a year)"],
            ["حمى مزمنة متكررة (chronic recurrent fever)", "زيادة استهلاك المياه (increased water consumption)"],
            ["تجميع سوائل في تجويف البطن (accumulation of fluid in abdominal cavity)", "جس البطن ممكن يكشف كتل (abdominal palpation may reveal masses)"],
            ["انتفاخ البطن وصوت رجرجة (abdominal distension and thrill sound)", "كتل في البطن (masses in abdomen)"],
            ["ضيق تنفس (dyspnea) وفقدان وزن (weight loss)", "مفيش سوائل (no exudate)"],
            ["سوائل بتخرج بالبزل (exudate) وانتفاخ البطن (distension of abdomen)", "الأعراض بتختلف حسب الأعضاء المصابة (signs vary depending on the organs involved)"],
          ],
        },
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تاريخ الحالة (history).",
          "- الأعراض (signs).",
          "- الصفة التشريحية (post mortem / PM).",
          "- تفاعل البلمرة المتسلسل (PCR).",
          "- الفحص الباثولوجي النسيجي (histopathological exam).",
          "- اختبار التألق المناعي (fluorescent antibody test / FAT).",
          "- الكيمياء المناعية النسيجية (immunohistochemistry).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- الحالة دي prognosisها سيئ (bad prognosis).",
          "- كورتيكوستيرويدات (corticosteroids).",
          "- فيتامينات (vitamins).",
          "- مضادات حيوية واسعة المجال (broad spectrum antibiotics).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- التحكم في سرطان الدم في القطط (feline leukemia) لأنه عامل مهيئ (predisposing cause).",
          "- تجنب الإجهاد (avoidance of stress)، لأن الإجهاد بيعمل تحور للفيروس (stress leads to mutation).",
          "- التحصين (vaccination).",
        ],
      },
      {
        headingAr: "الصفة التشريحية Post mortem (PM)",
        body: [
          "- تضخم في العقد اللمفاوية المساريقية (enlarged mesenteric lymph nodes) مع التهاب بريتون (peritonitis) ونزف نقطي (petechiation).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "feline-leukemia-virus",
    courseSlug: "pets-diseases",
    order: 15,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "سرطان الدم الفيروسي في القطط (Feline Leukemia Virus / FeLV)",
    titleEn: "Feline Leukemia Virus",
    sourcePages: "الجزء التاني، صفحات 7–8",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- فيروس ريترو معدي (contagious retrovirus / onco-virus) بيصيب القطط، وبيثبط جهاز المناعة بتاعها (suppressing their immune system).",
          "- التثبيط ده بيخلي القطة عرضة لمجموعة كبيرة من الأمراض (vulnerable to a variety of diseases)، ومنها السرطان (cancer) والأنيميا (anemia) والعدوى (infections).",
          "- وهو من أشهر أسباب المرض والموت المعدية في القطط على مستوى العالم (one of the most common infectious causes of illness and death in cats worldwide).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- فيروس سرطان الدم في القطط (Feline Leukemia Virus / FeLV).",
          "- العائلة (family): Retroviridae.",
          "- فيروس ورمي (onco-virus) بمجموعات A و B و C (group A, B, C).",
        ],
      },
      {
        headingAr: "الانتقال Transmission",
        body: [
          "- التلامس المباشر هو أشهر طريق للعدوى (direct contact, the most common route)، وبيحصل من خلال التنظيف المتبادل (grooming) وتبادل أطباق الأكل والشرب (sharing food and water bowls).",
          "- اللعاب وإفرازات الأنف والبول والبراز واللبن ممكن ينقلوا الفيروس (saliva, nasal secretions, urine, feces and milk can carry the virus).",
          "- القطط الصغيرة ممكن تتعدي وهي في الرحم (in utero) أو أثناء الرضاعة من أم مصابة (during nursing from an infected mother).",
          "- العض والتلامس القريب المطول (bites and close, prolonged contact)، وده أهم حاجة في البيوت اللي فيها قطط كتير (multi-cat households) أو الملاجئ (shelters).",
        ],
      },
      {
        headingAr: "الأعراض Signs",
        body: [
          "- ليمفوما (lymphoma)، وبتظهر في صور منها: ليمفوما الجهاز الهضمي (alimentary lymphoma) & ليمفوما التيموس (thymus) & ليمفوما الكلى (renal) & ليمفوما متعددة المراكز (multicentric).",
          "- الليمفوما بتتشاف بالأشعة التلفزيونية (sonography).",
          "- سرطان الدم (leukemia)، وبيبان في الباثولوجي الإكلينيكي (clinical pathology) على شكل زيادة في كريات الدم البيضاء (increase in WBCs).",
          "- أمراض غير سرطانية (non-cancerous diseases) بتحصل بسبب تثبيط المناعة (due to suppression of immunity).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تاريخ الحالة (case history).",
          "- الأعراض الإكلينيكية (clinical signs).",
          "- الصفة التشريحية (post mortem / PM).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- العلاج غير موصى به (not recommended).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- فحص كل القطط بمقايسة الامتصاص المناعي المرتبط بالإنزيم (ELISA)، والقطط الإيجابية بتتشال من التربية (positive cats are culled).",
          "- التطهير (disinfection).",
          "- التحصين (vaccination).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "fleas",
    courseSlug: "pets-diseases",
    order: 16,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "البراغيث في الكلاب والقطط (Fleas)",
    titleEn: "Fleas",
    sourcePages: "الجزء التاني، صفحات 15–20",
    sections: [
      {
        headingAr: "مقدمة: الطفيليات الخارجية Ectoparasites",
        body: [
          "- الطفيليات الخارجية (ectoparasites) كائنات بتعيش على السطح الخارجي للعائل (external surface of their host) وبتسبب مشاكل صحية في الكلاب.",
          "- مش بس بتعمل تهيج وتلف مباشر للجلد (direct irritation and damage to the skin)، لكن كمان بتعمل كنواقل (vectors) لمجموعة من المسببات المعدية.",
          "- القراد (ticks) بينقل البابيزيا (Babesia) والأنابلازما (Anaplasma).",
          "- البراغيث بتنقل الديدان الشريطية (Dipylidium / tape worm of dogs).",
          "- الناموس (mosquitoes) بينقل الدودة القلبية (Dirofilaria / heart worm of dogs).",
          "- الطور اللي بيضر العائل هو الطور البالغ الأنثى (the harmful stage on the host is the adult female).",
          "- الحشرات دي بتفرز مواد مسببة للحساسية (allergenic substances).",
        ],
      },
      {
        headingAr: "البراغيث: المبدأ Fleas",
        body: [
          "- حوالي 1% بس من البراغيث بتكون على الحيوان، و99% في البيئة المحيطة (environment) على شكل بيض (eggs) ويرقات (larvae) وعذارى (pupae).",
          "- عشان كده المكافحة محتاجة استعمال متكرر للمبيدات (frequent application of insecticides) ومعاها تحكم في البيئة (environmental control).",
          "- فيه مستحضرات فيها منظمات نمو الحشرات (insect growth regulators / IGR) زي Omni Guard و BARS، ودي بتعمل إزالة مؤقتة (temporary elimination) وبعدها رجوع تاني (recurrence) لو مفيش استمرار في العلاج.",
        ],
      },
      {
        headingAr: "دورة حياة براغيث الكلاب Life cycle of dog fleas",
        body: [
          "- الدورة فيها أربع أطوار (four stages): بيضة (egg) & يرقة (larva) & عذراء (pupa) & حشرة بالغة (adult).",
          "- الدورة كلها بتاخد من أسبوعين لعدة شهور (two weeks to several months) حسب الظروف البيئية زي درجة الحرارة والرطوبة (temperature and humidity).",
        ],
      },
      {
        headingAr: "طور البيضة Egg stage",
        body: [
          "- عمر البيضة (life span of eggs) من يوم لـ 10 أيام.",
          "- البرغوث الأنثى بيحط البيض على فرو الكلب بعد ما يتغذى على الدم (female fleas lay eggs on the dog's fur after feeding on blood).",
          "- البيض صغير وأبيض وشكله بيضاوي (tiny, white and oval shaped).",
          "- البيض بيقع من الكلب في البيئة (eggs fall off the dog into the environment) زي السجاد والفرش والأثاث أو المناطق الخارجية (carpets, bedding, furniture or outdoor areas).",
          "- في خلال 1–10 أيام البيض بيفقس ليرقات (eggs hatch into larvae) حسب درجة الحرارة والرطوبة.",
        ],
      },
      {
        headingAr: "طور اليرقة Larva stage",
        body: [
          "- اليرقات صغيرة ودودية الشكل ومن غير أرجل (tiny, worm-like and legless)، وجسمها أبيض شبه شفاف (white, semi-transparent) وراسها بني (brown head).",
          "- بتتجنب النور وتختبئ في ألياف السجاد أو الفرش أو التربة (avoid light and hide in carpet fibers, bedding, or soil).",
          "- بتتغذى على بقايا عضوية (organic debris) وفضلات البراغيث البالغة (flea dirt / adult flea feces) وقشور الجلد (skin flakes).",
          "- بعد 5–20 يوم اليرقة بتعمل شرنقة حرير (silk cocoon) وتتحول لعذراء (pupae).",
        ],
      },
      {
        headingAr: "طور العذراء Pupa stage",
        body: [
          "- العذراء جوه شرنقة لزجة (sticky cocoon) بتجذب التراب والبقايا للتمويه (camouflage).",
          "- العذراء ممكن تفضل ساكنة (dormant) أيام أو أسابيع أو شهور لحد ما الظروف المناسبة تيجي عشان تخرج (emerge).",
          "- الحرارة وثاني أكسيد الكربون (CO2) والاهتزازات من عائل محتمل (heat, CO2, vibrations from a potential host) هي اللي بتخلي البرغوث يخرج.",
        ],
      },
      {
        headingAr: "طور البرغوث البالغ Adult stage",
        body: [
          "- أول ما يخرج، البرغوث البالغ بيدور على عائل (dog, cat, or human) ويبدأ يتغذى في خلال ساعات.",
          "- محتاج دم عشان يعيش ويتكاثر (require blood to survive and reproduce).",
          "- البراغيث البالغة ممكن تعيش أسابيع لشهور على الكلب (several weeks to months)، وبتضع لحد 50 بيضة في اليوم (up to 50 eggs/day).",
          "- من غير عائل البرغوث البالغ بيموت في خلال أيام لأسبوعين (a few days to two weeks).",
        ],
      },
      {
        headingAr: "نقاط مفتاحية Key points",
        body: [
          "- درجة الحرارة المثالية (optimal temperature) من 21 لـ 29 درجة مئوية.",
          "- كسر دورة حياة البرغوث أساسي للتحكم (breaking the flea life cycle is essential for control)، وعلاج الحيوان والبيت والفناء (pet, home, and yard) ضروري عشان تتشال كل الأطوار.",
          "- البراغيث البالغة بتعمل 5% بس من إجمالي عدد البراغيث، والباقي بيض ويرقات وعذارى في البيئة.",
        ],
      },
      {
        headingAr: "الأعراض الإكلينيكية Clinical signs",
        body: [
          "- التهاب جلد (dermatitis) في الكلب بسبب البراغيث.",
          "- حكة شديدة (intense itching) وخربشة (scratching).",
          "- فقدان شعر (hair loss)، خصوصًا حول قاعدة الذيل (especially around tail base).",
          "- جلد أحمر ملتهب مع قشور (red inflamed skin + crust).",
          "- وجود فضلات البراغيث (presence of flea dirts) في شعر الكلب.",
          "- البراغيث ممكن تعمل التهاب جلد تحسسي (allergic dermatitis) والتهاب جلد بسبب وجودها على الحيوان.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- فحص بالعين (visual inspection) للبراغيث أو فضلات البراغيث (fleas or flea dirt).",
        ],
      },
      {
        headingAr: "العلاج والتحكم Treatment & control",
        body: [
          "- بما إن 95% من البراغيث في البيئة (بيض ويرقات وعذارى) و5% بس بالغة على الكلب، فمحتاج خطة متعددة الخطوات (multi-step approach) عشان تتشال خالص.",
          "- علاج موضعي (topical / spot-on) زي ريفوليوشن (Revolution).",
          "- شامبو البراغيث (flea shampoos): راحة مؤقتة (temporary relief) بس مش حل طويل المدى (not a long-term solution).",
          "- أطواق البراغيث (flea collars) زي كاريود (Kariode): بتعمل انتشار للمادة الفعالة على الجلد (dissemination) ووقاية لفترة.",
          "- مشط البراغيث (flea comb): أمشاط بأسنان دقيقة بتشيل البراغيث وفضلاتها من الفرو، وبتتغمس في ماء صابوني (soapy water) عشان البراغيث تغرق؛ والاستخدام المتكرر بيشيل البيض والبراغيث الكبيرة وبيساعد في تقليل أعدادها على الحيوان.",
          "- استحمام الكلب لو محتاج (bathe your dog if needed) بشامبو براغيث أو صابون لطيف (mild dish soap)، وتجنب الاستحمام الزيادة (avoid over-bathing) لأنه بينشف جلد الكلب.",
          "- تحكم بيئي (environmental control): تفريغ بالمكنسة (vacuuming) وغسيل فرش الحيوانات (washing pet bedding)، والتفريغ المتكرر بيشيل البيض واليرقات والعذارى من السجاد.",
          "- علاج كل الحيوانات في البيت (treating all pets in the household)، لأن الحيوانات التانية ممكن تكون مصدر عدوى مستمر.",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "toxoplasmosis",
    courseSlug: "pets-diseases",
    order: 17,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "داء المقوسات في القطط (Toxoplasmosis)",
    titleEn: "Toxoplasmosis",
    sourcePages: "الجزء التاني، صفحات 9–14",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض طفيلي (protozoal disease) سببه طفيل التوكسوبلازما (Toxoplasma gondii).",
          "- العائل النهائي (definitive host) هو القطط والقططيات (cats and other felids)، وفيهم بيتم التكاثر الجنسي (sexual reproduction).",
          "- العائل الوسيط (intermediate host) هو الإنسان والقوارض والطيور وأي حيوان من ذوات الدم الحار (humans, rodents, birds and other warm-blooded animals).",
          "- الطفيل مش متخصص في عائل واحد (no host specificity)، لكن التكاثر الجنسي بيتم جوه القطط بس.",
        ],
      },
      {
        headingAr: "دورة الحياة في القطط Life cycle in cats",
        body: [
          "- القطة بتتعدي لما تاكل حيوان مصاب فيه أكياس نسيجية (tissue cysts) فيها الـ bradyzoites، زي القوارض أو الطيور.",
          "- جوه ظهارة الأمعاء (intestinal epithelium) بيعمل تكاثر جنسي مكوّن الـ oocysts، عن طريق الأمشاج الأنثوية والذكرية (macrogametes & microgametes).",
          "- الـ oocysts بتخرج مع براز القطة (shed in the cat's feces) وبتلوث البيئة (contaminating the environment).",
          "- كل oocyst بيبقى معدي في البيئة خلال 1–5 أيام، وساعتها اسمه sporulated oocyst.",
        ],
      },
      {
        headingAr: "طور الـ oocyst في البيئة Oocyst stage",
        body: [
          "- الـ oocysts بتعيش في التربة والماء والأكل شهور (survive in soil, water and food for months).",
          "- العائل الوسيط، ومنهم الإنسان، بيتعدي بأكل أكل أو شرب ماء ملوث (ingesting contaminated food or water)، أو بالتلامس مع أسطح ملوثة (contact with contaminated surfaces).",
        ],
      },
      {
        headingAr: "الدورة اللاجنسية في العائل الوسيط Asexual cycle",
        body: [
          "- بعد البلع، الـ oocysts بتفرز الـ sporozoites اللي بتهاجم خلايا الأمعاء (invade intestinal cells) وتتحول لـ tachyzoites، وهي الأشكال سريعة الانقسام (rapidly dividing forms).",
          "- الـ tachyzoites بتنتشر في الجسم بالدم والليمف (via blood and lymph) وبتصيب أنسجة مختلفة زي العضلات والمخ والعينين (muscle, brain, eyes).",
          "- جهاز المناعة بيدفع الـ tachyzoites إنها تتحول لـ bradyzoites بطيئة الانقسام (slow-growing)، ودي بتعمل أكياس نسيجية (tissue cysts)، ودي المرحلة المزمنة (chronic stage of infection).",
          "- الدورة بتبدأ من جديد (cycle restart) لما القطة تاكل عائل وسيط فيه tissue cysts، فالطفيل يرجع للطور الجنسي في أمعاء القطة.",
        ],
      },
      {
        headingAr: "ملاحظة عن القطط الحوامل Note on pregnancy",
        body: [
          "- في القطط الحوامل، عمل معايرة للأجسام المضادة (titration of antibodies) مهم عشان نتجنب الإجهاض (to avoid abortion).",
        ],
      },
      {
        headingAr: "الأعراض Signs",
        body: [
          "- كتير من الحالات بدون أعراض (asymptomatic).",
          "- حرارة (fever)، والتهاب أمعاء (enteritis)، والتهاب مخ (encephalitis)، والتهاب عضلات (myositis).",
          "- اضطرابات تناسلية وخَلقية (reproductive and congenital disorders).",
          "- التهاب ملتحمة (conjunctivitis)، والتهاب رئة (pneumonia)، وصفراء (jaundice).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- الكشف عن الـ tachyzoites في سوائل الجسم (detection in body fluids).",
          "- فحص البراز (fecal exam) للكشف عن الـ oocysts غير المتجرثمة (unsporulated oocysts).",
          "- السيرولوجي (serology).",
          "- تفاعل البلمرة المتسلسل (PCR).",
          "- العدوى في حيوان معملي (lab animal inoculation).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- كليندامايسين (clindamycin).",
          "- سلفوناميدات (sulphonamides).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- مفيش تحصين متاح للقطط (no available vaccine for cats).",
          "- منع الصيد (prevent hunting).",
          "- التخلص الصحي من براز القطط (hygienic disposal of cat feces) مع التطهير (disinfect).",
          "- تجنب الأكل النيء أو غير المطبوخ كويس (avoid raw or undercooked food) لأنه ممكن يكون فيه bradyzoites.",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "ticks",
    courseSlug: "pets-diseases",
    order: 18,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "القراد (Ticks)",
    titleEn: "Ticks",
    sourcePages: "الجزء التاني، صفحات 20–21",
    sections: [
      {
        headingAr: "الأهمية Importance",
        body: [
          "- الأنيميا (anemia) لأن القراد بيمتص دم الحيوان.",
          "- الإثارة والتهيج (irritation) في مكان اللدغ.",
          "- تثبيط المناعة (immune depression).",
          "- نقل مسببات الأمراض (transmission of pathogens): داء البابيزيا (babesiosis) & داء الإيرليخيا (ehrlichiosis) & داء الأنابلازما (anaplasmosis) & داء الهيباتوزون (hepatozoonosis).",
        ],
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- الأنثى البالغة (adult female) بتحط بيض (lay egg).",
          "- البيض بيفقس (hatch) وتطلع يرقات بستة أرجل (six-leg larvae).",
          "- اليرقة بتنسلخ (molt) لطور الـ nymph.",
          "- الـ nymph بتتغذى على الدم، وبعد الوجبة الدموية بتنسلخ (molt after blood meal) لطور البالغ (adult).",
          "- الدورة كلها بتاخد حوالي شهر (about 1 month).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- قراد ظاهر ملتصق بالجلد (visible ticks attached to skin).",
          "- تورم واحمرار موضعي (localized swelling and redness).",
          "- أعراض عامة (systemic signs): حرارة & خمول & أنيميا (fever, lethargy, anemia).",
          "- أعراض عصبية في الحالات الشديدة (neurological symptoms in severe cases).",
          "- فيه حالة اسمها شلل القراد (tick paralysis) بتحصل بسبب سموم في لعاب الأنثى (toxins in the female's saliva) وبتعمل شلل.",
        ],
      },
      {
        headingAr: "الأمراض المنقولة Diseases transmitted",
        body: [
          "- داء لايم (Lyme disease) وسببه Borrelia burgdorferi.",
          "- داء الإيرليخيا (ehrlichiosis) وسببه Ehrlichia canis.",
          "- داء الأنابلازما (anaplasmosis) وسببه Anaplasma spp.",
          "- داء البابيزيا (babesiosis) وسببه Babesia spp.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تحاليل دم للأمراض المنقولة بالقراد (blood tests for tick-borne diseases).",
        ],
      },
      {
        headingAr: "التحكم Control",
        body: [
          "- إزالة القراد بالملقاط (tick removal using tweezers / forceps).",
          "- الوقاية (preventives) بالبيرميثرين (permethrin).",
          "- تحكم بيئي في القراد (environmental tick control) بمبيدات الأكاروس (acaricides)، سواء على الحيوان أو في البيت، وده مهم عشان نقلل أعداد القراد.",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "sarcoptic-mange",
    courseSlug: "pets-diseases",
    order: 19,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الجرب الساركوبتي (Sarcoptic Mange)",
    titleEn: "Sarcoptic Mange",
    sourcePages: "الجزء التاني، صفحات 22–23",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض جلدي سببه حَلَم (mite) اسمه Sarcoptes scabiei.",
          "- حالة شديدة العدوى (highly contagious).",
          "- وبتنتقل للإنسان، يعني مرض مشترك (zoonotic condition).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- حكة شديدة (intense itching) وفقدان شعر (hair loss).",
          "- جلد متسمك ومتقشر (thickened, crusted skin) في الأذنين والمرافق والبطن (ears, elbows, abdomen).",
          "- عدوى بكتيرية ثانوية (secondary bacterial infections).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- كشط الجلد (skin scrapings)، وغالبًا صعب نلاقي الحَلَم (often difficult to find the mite).",
          "- الاستجابة للعلاج بتتستخدم كأداة تشخيصية (response to treatment as a diagnostic tool).",
        ],
      },
      {
        headingAr: "التفريق عن الفطريات Differentiation from fungi",
        body: [
          "- لازم نفرق بين الجرب والفطريات (dermatophytes) اللي بتعمل القوباء الحلقية (ringworm).",
          "- القوباء الحلقية مش بتعمل تفاعل حكة (no itchy reaction).",
          "- الجرب بيعمل حكة شديدة (itchy reaction / severe itch).",
          "- والجرب معدي للإنسان (zoonotic) بخلاف الفطريات، وده فرق مهم.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- غمرات الأميتراز (amitraz dips).",
          "- الإيفرمكتين موضعيًا (ivermectin topically).",
          "- السيلامكتين (selamectin).",
          "- علاج كل الكلاب المخالطة (treating all in-contact dogs).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "demodectic-mange",
    courseSlug: "pets-diseases",
    order: 20,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الجرب الديموديكي (Demodectic Mange)",
    titleEn: "Demodectic Mange",
    sourcePages: "الجزء التاني، صفحة 23",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- مرض جلدي سببه حَلَم (mite) اسمه Demodex canis.",
          "- بيحصل بسبب تثبيط المناعة (immune suppression)، والحَلَم بيتكاثر في بصيلات الشعر (hair follicles) وده بيسبب تساقط الشعر.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الصورة الموضعية (localized): تساقط شعر في بقع (patchy hair loss) حول الوجه والأرجل (around the face & legs).",
          "- الصورة المعممة (generalized): تساقط شعر شديد (severe hair loss)، وعدوى ثانوية (secondary infections)، ورائحة كريهة (odor).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- كشط عميق للجلد (deep skin scraping).",
          "- التعرف على حَلَم الـ Demodex تحت الميكروسكوب (microscopic identification of Demodex mite).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- إيفرمكتين موضعي (topical ivermectin).",
          "- مضادات حيوية للعدوى الثانوية (antibiotics for secondary infections).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "ear-mite",
    courseSlug: "pets-diseases",
    order: 21,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "حَلَم الأذن (Ear Mite)",
    titleEn: "Ear Mite",
    sourcePages: "الجزء التاني، صفحة 24",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- حَلَم (mite) اسمه Otodectes cynotis بيعيش في قناة الأذن (ear canal).",
          "- بيتشاف بالمنظار (otoscope) وهو بيتحرك جوه الأذن.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- هز الرأس (head shaking) وحك الأذن (ear scratching).",
          "- إفرازات غامقة زي بقايا القهوة في الأذن (dark, coffee-ground debris in ears).",
          "- الحَلَم ممكن يعمل التهاب الأذن الخارجية (otitis externa)، ومشاكل توصل للأذن الوسطى (middle ear) والجيوب (sinus) ونقص السمع (deafness).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- فحص الأذن بالمنظار (otoscopic examination).",
          "- تحليل مسحة من الأذن تحت الميكروسكوب (microscopic ear swab analysis).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- مضادات الأكاروس موضعيًا (topical acaricides) أو قطرات BARS.",
          "- تنظيف الأذن قبل العلاج (cleaning ears before treatment).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "lice",
    courseSlug: "pets-diseases",
    order: 22,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "القمل في الكلاب (Lice)",
    titleEn: "Lice",
    sourcePages: "الجزء التاني، صفحات 25–28",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- القمل طفيليات عديمة الأجنحة (wingless) وجسمها مفلطح (flat-bodied)، وبتعيش على جلد الكلب وفروه.",
          "- عكس البراغيث، القمل مابينطش (do not jump) وبيعيش على عائل واحد طول حياته (stay on one host their entire life).",
          "- دورة الحياة بتتكون من 3 أطوار وبتاخد حوالي 3–4 أسابيع (about 3-4 weeks to complete).",
          "- الحَلَم بينط من حيوان للتاني، أما القمل فبيفضل على عائل واحد.",
        ],
      },
      {
        headingAr: "أنواع القمل Types of dog lice",
        body: [
          "- القمل العاض (chewing louse) واسمه Trichodectes canis، وبيتغذى على قشور الجلد (skin flakes) والحطام (debris) والشعر.",
          "- القمل الماص (sucking louse) واسمه Linognathus setosus، وبيتغذى على الدم (blood) وبيعمل أنيميا في الحالات الشديدة (anemia in severe cases).",
        ],
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- طور البيضة (egg stage) من 5 لـ 10 أيام: القمل بيحط بيض صغير أبيض (nits) على ساق الشعرة قريب من الجلد، والبيض ملزوق في الشعر (glued to the hair) ومابيقعش بسهولة، وبيفقس بعد 5–10 أيام لطور الـ nymphs.",
          "- طور الـ nymph من 2 لـ 3 أسابيع: شكله نسخة أصغر من القمل البالغ بس مابيتكاثرش (cannot reproduce)، وبيتنسلخ 3 مرات (molt three times) قبل ما يبقى بالغ.",
          "- طور البالغ (adult stage) لحد 30 يوم: طوله 1–2 مم، مفلطح، ولونه بني فاتح أو مصفر (light brown or yellowish)، وبيعيش حوالي 30 يوم بيحط بيض ويعيد الدورة.",
        ],
      },
      {
        headingAr: "طريقة الانتشار How lice spread",
        body: [
          "- التلامس المباشر مع كلب مصاب (direct contact with an infected dog)، لأن القمل مابينطش ولا بيطير.",
          "- مشاركة الفرش والفرشاة والأطواق (sharing bedding, brushes or collars) مع كلب مصاب.",
          "- القمل مابيعيشش كتير بعيد عن العائل (lice do not survive long off the host)، وده فرق عن البراغيث.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- حكة وخربشة (scratching) وفقدان شعر (hair loss).",
          "- وجود القمل أو البيض على ساق الشعرة (presence of lice or nits on hair shafts).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- التعرف بالعين أو تحت الميكروسكوب (visual identification under a microscope).",
        ],
      },
      {
        headingAr: "العلاج والتحكم Treatment & control",
        body: [
          "- مبيدات حشرية موضعية (topical insecticides).",
          "- تحكم بيئي (environmental control) بالغسيل والفرش والتمشيط (washing, bedding, grooming).",
          "- علاج معتمد من الطبيب البيطري (vet-approved lice treatment)، وتكرار العلاج ضروري عشان نقضي على الأطوار كلها (frequent application for complete elimination).",
          "- علاجات البراغيث والقراد الموضعية، وبعضها بيقتل القمل كمان، زي فرونت لاين (Frontline / fipronil) & أدفانتج (Advantage / imidacloprid) & ريفوليوشن (Revolution / selamectin).",
          "- شامبو أو غمرات القمل بالبيريثرين أو البيرميثرين (pyrethrin or permethrin)، وممنوع استخدام البيرميثرين في القطط (do not use permethrin on cats).",
          "- أدوية بالفم (oral medications) زي الإيفرمكتين والسيلامكتين، بعد استشارة الطبيب البيطري (consult your vet before using).",
        ],
      },
      {
        headingAr: "الاعتبارات المشتركة Zoonotic considerations",
        body: [
          "- بعض الطفيليات الخارجية ممكن تعض الإنسان أحيانًا (some ectoparasites can occasionally bite humans)، والقراد بينقل مسببات أمراض مشتركة (ticks can transmit zoonotic pathogens).",
          "- الخطر المباشر على صحة الإنسان قليل عمومًا لو فيه إجراءات تحكم مناسبة (risk is generally low when proper control measures are in place)، لكنه بيفضل اعتبار مهم للصحة العامة (important public health consideration).",
          "- توعية أصحاب الحيوانات بأهمية النظافة الشخصية (personal hygiene) وتشجيع الرعاية البيطرية (veterinary care) بيساعد في تقليل الخطر المشترك (minimize the zoonotic risk).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "babesiosis",
    courseSlug: "pets-diseases",
    order: 23,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "داء البابيزيا في الكلاب (Babesiosis)",
    titleEn: "Babesiosis",
    sourcePages: "الجزء التاني، صفحات 29–41",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- داء البابيزيا (babesiosis) مرض طفيلي بينقله القراد (tick-borne protozoal disease)، والطفيلي بيصيب كريات الدم الحمرا (RBCs).",
          "- المرض بيعمل أنيميا (anemia) وصفراء (jaundice) ومرض على مستوى الجسم كله (systemic illness).",
          "- شدة المرض بتختلف من حالات مابتبانش عليها أعراض خالص (subclinical) لحد حالات مهددة للحياة (life-threatening).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- المسبب طفيلي من جنس البابيزيا (Babesia)، وبيتبع شعبة الأبيكومبليكسا (phylum Apicomplexa).",
          "- الخلية اللي بيصيبها الطفيلي هي كرية الدم الحمرا (target cell: RBC).",
        ],
      },
      {
        headingAr: "الأنواع Species",
        body: [
          "- في نوعين أساسيين: الشكل الكبير (large form) والشكل الصغير (small form)، وكمان فيه أنواع أقل شيوعًا.",
          "- بابيزيا الكلاب (Babesia canis) هي الشكل الكبير، ومنتشرة في أوروبا وأفريقيا وآسيا والأمريكتين.",
          "- بابيزيا جيبسوني (Babesia gibsoni) هي الشكل الصغير، ومنتشرة في آسيا وأمريكا والشرق الأوسط.",
        ],
        table: {
          head: ["النوع (Species)", "الشكل (Form)", "القراد الناقل (Tick vector)"],
          rows: [
            [
              "بابيزيا الكلاب (Babesia canis)",
              "الشكل الكبير (large form)",
              "بتنتقل بقراد ديرماسينتور (Dermacentor reticulatus)",
            ],
            [
              "بابيزيا جيبسوني (Babesia gibsoni)",
              "الشكل الصغير (small form)",
              "بتنتقل بقراد هيموفيزاليس (Haemaphysalis bispinosa)",
            ],
            [
              "بابيزيا فوجيلي (Babesia vogeli)",
              "أقل شيوعًا (rare)",
              "بتنتقل بالقراد البني للكلاب (Rhipicephalus sanguineus)",
            ],
            [
              "بابيزيا روسي (Babesia rossi)",
              "أقل شيوعًا (rare)",
              "بتنتقل بالوراثة في القراد (transovarial transmission)",
            ],
          ],
        },
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- الطفيلي بيعيش جوه كريات الدم الحمرا (intraerythrocytic)، ودورة حياته بتتم في عائلين (two hosts): القراد الناقل (tick vector) والثدييات (mammal).",
          "- 1) القراد بيمتص كريات دم حمرا مصابة (tick ingests infected RBCs)، والتكاثر الجنسي (gametogony) بيحصل في أمعاء القراد.",
          "- الانتقال في القراد بيحصل بطريقتين: انتقال بين الأطوار (trans-stadial) زي ما بيحصل في (Babesia canis) من اليرقة (larva) للحورية (nymph) للبالغ (adult)، وانتقال بالوراثة (transovarial) زي ما بيحصل في (Babesia rossi & Babesia vogeli) من الأنثى المصابة لنسلها.",
          "- 2) الطور المعدي (infective stage): القراد بيعض الكلب، والسبوروزويت (sporozoites) بتوصل للدم مع اللعاب (via saliva) وتدخل كريات الدم الحمرا، والطور المعدي بيتكون في الغدة اللعابية للقراد (sporoblast in the salivary gland).",
          "- الطفيلي بيدخل الكرية بمركب قمي (apical complex) بيخترق بيه غشاء الكرية (penetration).",
          "- 3) التكاثر اللاجنسي جوه كريات الدم الحمرا (asexual reproduction = binary fission = merogony) بينتج ميروزويت (merozoites)، والكريات بتنفجر (RBCs rupture) وده اللي بيعمل الهيموجلوبين في البول (hemoglobinuria)، والدورة بتكمل.",
          "- الانتقال من كلب لكلب (host-to-host) بيحصل كمان بالعض (dog bites) زي ما بيحصل في (Babesia gibsoni & Babesia conradae)، وبالنقل بالدم (blood transfusion)، وبالانتقال من الأم للجراء (vertical transmission from mother to puppies).",
        ],
      },
      {
        headingAr: "إزاي المرض بيضر الكلب Pathogenesis",
        body: [
          "- شدة المرض بتعتمد على نوع الطفيلي (species) واستجابة المناعة (immune response) وحالة الكلب الصحية؛ الشكل الكبير (large form) أخطر، والجراء الصغيرة وضعف المناعة (immunocompromised) أخطر.",
          "- أ) دخول الطفيلي وإصابته للكرية: السبوروزويت بيلتصق بمستقبلات معينة (specific receptors)، وبيستهلك الهيموجلوبين والمواد الغذائية (Hb & nutrients)، والميروزويت بتفجّر الكريات.",
          "- ب) تكسير كريات الدم الحمرا (RBC destruction) بيعمل أنيميا انحلالية (hemolytic anemia)، والجهاز المناعي بيهاجم الكريات المصابة وده بيعمل أنيميا انحلالية مناعية (IMHA).",
          "- ج) استجابة التهابية على مستوى الجسم (systemic inflammatory response): الهيموجلوبين ووسطاء الالتهاب (inflammatory mediators) بيعملوا حرارة وضعف وخلل في الأعضاء.",
          "- د) تلف الأعضاء (organ damage): تضخم الطحال (splenomegaly) لأنه بيكسر الكريات المصابة، وتضخم الكبد (liver enlargement)، وتخثر منتشر جوه الأوعية (DIC) في الإصابات الشديدة لما التخثر يخرج عن السيطرة ويعمل خلل في الأعضاء.",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الحالات الشديدة (severe): حرارة (fever) وخمول وضعف (lethargy & weakness)، وأغشية مخاطية شاحبة (pale mucous membranes) بسبب الأنيميا، وصفراء في اللثة والعين (jaundice = icterus)، وبول غامق أحمر أو بني (hemoglobinuria)، وتضخم الطحال (enlarged spleen)، وقيء ونقص وزن (vomiting & weight loss)، وفشل أعضاء وصدمة وموت (organ failure, shock, death).",
          "- الحالات الخفيفة (mild): حرارة متقطعة (intermittent fever)، وأنيميا خفيفة (mild anemia)، وضعف شهية (poor appetite)، ونقص وزن، والكلب بيبان طبيعي بس بيضعف تحت الإجهاد (weak under stress).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- مسحة دم مصبوغة بصبغة جيمزا (Giemsa-stained blood smear) بالفحص بالميكروسكوب: البابيزيا بتتشاف جوه كريات الدم الحمرا.",
          "- اختبار الـ PCR: بيكشف حمض نووي للبابيزيا (Babesia DNA) وبيأكد النوع.",
          "- السيرولوجي (serology) باختبارات (IFA & ELISA): بيكشف الأجسام المضادة (antibodies) وبيبقى مفيد بعد العدوى.",
          "- صورة دم كاملة (CBC): أنيميا ونقص الصفائح (thrombocytopenia).",
          "- تحاليل كيمياء حيوية (biochemistry): زيادة البيليروبين (bilirubin) وإنزيمات الكبد (ALT & AST).",
          "- اختبار كومبس (Coomb's test) في حالات الأنيميا الانحلالية المناعية، عشان يأكد التكسير المناعي (immune-mediated hemolysis).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- إيميدوكارب ديبروبيونات (imidocarb dipropionate) بجرعة 6.6 مجم/كجم في العضل (IM) جرعة واحدة أو تتكرر بعد أسبوعين، وفعّال مع (Babesia canis).",
          "- أتوفاكيون (atovaquone) بجرعة 13.5 مجم/كجم من وزن الجسم كل 8 ساعات لمدة 10 أيام.",
          "- أزيثرومايسين (azithromycin) بجرعة 10 مجم/كجم كل 24 ساعة لمدة 10 أيام، وهو الأفضل مع (Babesia gibsoni).",
          "- رعاية داعمة (supportive care): محاليل بالوريد (IV fluids) لدعم الكلى، ونقل دم (blood transfusion) لو الأنيميا شديدة، وكورتيزون (corticosteroids) للتكسير المناعي والتفاعل الالتهابي، وتسكين الألم بمضادات الالتهاب غير الستيرويدية (NSAIDs)، ودعم تغذية بغذاء جيد (nutritional support).",
        ],
      },
      {
        headingAr: "الوقاية Prevention",
        body: [
          "- التحكم في القراد (tick control measures) ومبيدات القراد الموضعية (topical tick preventatives).",
          "- فحص الكلب للقراد بانتظام (regular tick checks) خصوصًا بعد الخروج والأنشطة الخارجية (after outdoor activity).",
          "- منع عراك الكلاب (avoid dog fights)، لأن (Babesia gibsoni) بتنتقل بالعض.",
          "- فحص الكلاب المتبرعة بالدم (screening of blood donors).",
        ],
      },
      {
        headingAr: "المآل والخلاصة Prognosis & conclusion",
        body: [
          "- المآل كويس في الحالات الخفيفة مع العلاج المبكر (good prognosis)، ومتحفظ لحد سيئ في الحالات الشديدة اللي فيها مضاعفات زي فشل الأعضاء (guarded to poor).",
          "- داء البابيزيا مرض خطير بس ممكن منعه؛ والتشخيص والعلاج المبكر بيحسّنوا فرص النجاة (improve survival).",
          "- إجراءات الوقاية زي التحكم في القراد وفحص الكلاب بتقلل انتشار المرض (reduce spread).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "hepatozoonosis",
    courseSlug: "pets-diseases",
    order: 24,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "داء الهيباتوزون في الكلاب (Hepatozoonosis)",
    titleEn: "Hepatozoonosis",
    sourcePages: "الجزء التاني، صفحات 41–46",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- داء الهيباتوزون (hepatozoonosis) مرض طفيلي بينقله القراد (tick-borne protozoal disease)، ومسببه طفيلي من جنس (Hepatozoon spp.).",
          "- الفرق المهم إن الكلب بياخد العدوى ببلع القراد المصاب (ingesting an infected tick) مش بلدغة القراد (not by being bitten).",
          "- المرض بيعمل حالة شديدة على مستوى الجسم: حرارة وألم عضلي وأنيميا وخلل في الأعضاء (fever, muscle pain, anemia, organ dysfunction).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- طفيلي الهيباتوزون الكلبي (Hepatozoon canis) وموجود في العالم كله: أوروبا وآسيا وأفريقيا وأمريكا الجنوبية.",
          "- طفيلي الهيباتوزون الأمريكي (Hepatozoon americanum) وبيعمل شكل أخطر، وموجود في الولايات المتحدة.",
          "- الطفيلي بيتبع شعبة الأبيكومبليكسا (Apicomplexa) زي البابيزيا، بس طريق العدوى وطريقة إحداث المرض مختلفين (unique transmission & pathogenesis).",
        ],
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- 1) بلع المفصليات المصابة (ingestion of the infected arthropod): العائل النهائي (definitive host) هو القراد، والانتقال بيحصل لما العائل الفقري (vertebrate host) يبلع القراد المصاب.",
          "- 2) تحرر السبوروزويت ودخولها للعائل الفقري (sporozoite release & infection of the intermediate host): السبوروزويت بتتحرر من القراد المبلوع جوه المعدة (stomach) وبتخترق جدار الأمعاء (gut wall)، وبعدين بتدخل الدم أو الجهاز الليمفاوي (blood stream or lymphatic system) وتهاجر لأنسجة مختلفة، وأهمها العضلات (muscle cells) والكبد (liver) والطحال (spleen) ونخاع العظم (bone marrow).",
          "- 3) التكاثر اللاجنسي (merogony): السبوروزويت بتتحول لميروزويت (merozoites) جوه خلايا العائل عن طريق الانشطار (schizogony).",
          "- 4) تكوين الجامونت (gametogony): بعض الميروزويت بتتحول لجامونت (gamonts) وبتدور في الدم جوه كريات الدم البيضا (leukocytes = WBCs)، والطور ده هو اللي بيضمن انتقال الطفيلي للعائل النهائي.",
          "- 5) الانتقال للقراد (transmission to the definitive host): القراد لما يتغذى على دم الكلب المصاب بيمتص كريات الدم البيضا اللي فيها الجامونت، وجوه أمعاء القراد الجامونت بتتحول لجاميتات (gametes) والتكاثر الجنسي بيعمل زيجوت (zygote).",
          "- 6) تكوين السبوروزويت (sporogony): الزيجوت بيعمل سبوروجوني جوه القراد وينتج سبوروزويت معدية بتتجمع في تجويف جسم القراد (hemocoel) أو الأكياس (oocysts)، وأول ما عائل فقري تاني يبلع القراد المصاب الدورة بتبدأ من جديد.",
        ],
      },
      {
        headingAr: "إحداث المرض والأعراض Pathogenesis & clinical signs",
        body: [
          "- الهيباتوزون الكلبي (Hepatozoon canis) في الكلاب الطبيعية المناعة (immunocompetent) غالبًا مابيعملش أعراض أو بيعمل أعراض خفيفة، وفي الحالات الشديدة بيعمل حرارة وأنيميا وخمول ونقص وزن.",
          "- الهيباتوزون الأمريكي (Hepatozoon americanum) بيعمل داء الهيباتوزون الكلبي الأمريكي (American canine hepatozoonosis = ACH)، وهو مرض شديد بيتميز بحرارة وألم عضلي ونقص وزن والتهاب مزمن (chronic inflammation).",
          "- الطفيلي بيصيب العضلات وكريات الدم البيضا، وده اللي بيعمل الحرارة وألم العضل والضعف (fever, muscle pain & weakness).",
        ],
      },
      {
        headingAr: "الخلاصة Conclusion",
        body: [
          "- داء الهيباتوزون مرض شديد بينقله القراد، وطريقة انتقاله فريدة لأنها ببلع القراد (ingestion of ticks).",
          "- التشخيص المبكر والعلاج الطويل (early diagnosis & long-term treatment) ضروريين لتحسين جودة حياة الكلب (quality of life).",
          "- أحسن حماية هي منع بلع القراد (preventing tick ingestion): تحكم دوري في القراد (periodic tick control) وفحص الحيوان بانتظام (regular check of the animal).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "ehrlichiosis",
    courseSlug: "pets-diseases",
    order: 25,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الإرليخيا في الكلاب (Ehrlichiosis)",
    titleEn: "Ehrlichiosis",
    sourcePages: "الجزء التاني، صفحات 47–51",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- الإرليخيا (ehrlichiosis) مرض بكتيري بينقله القراد (tick-borne bacterial disease)، ومسببه أنواع مختلفة من (Ehrlichia spp.).",
          "- بيصيب كريات الدم البيضا بالأساس (primarily affects WBCs)، وده بيودي لأنيميا واضطرابات نزفية وخلل في الأعضاء (bleeding disorders, organ dysfunction).",
          "- المرض منتشر في المناطق الاستوائية وشبه الاستوائية (tropical & subtropical regions).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- الإرليخيا بكتيريا سالبة الجرام (Gram-negative = G-ve) بتعيش جوه الخلايا (intracellular bacteria) وبتتبع عائلة الأنابلازما (family Anaplasmataceae).",
          "- النوع (Ehrlichia canis) بيعمل الإرليخيا الأحادية في الكلاب (canine monocytic ehrlichiosis = CME).",
        ],
      },
      {
        headingAr: "طريقة الانتقال Transmission",
        body: [
          "- بتنتقل أساسًا بالقراد الناقل (tick vectors).",
          "- ممكن تنتقل كمان بنقل الدم (blood transfusion) في الكلاب.",
        ],
      },
      {
        headingAr: "دورة الحياة وإحداث المرض Life cycle & pathogenesis",
        body: [
          "- 1) القراد بيعض كلب مصاب ويمتص كريات دم بيضا مصابة بالإرليخيا (ingests Ehrlichia-infected WBCs).",
          "- 2) البكتيريا بتتكاثر جوه القراد (multiply inside the tick)، وبتنتقل لعائل جديد لما القراد يتغذى تاني.",
          "- 3) البكتيريا بتدخل مجرى دم الكلب الجديد (blood stream) وبتصيب الخلايا الأحادية (monocytes).",
          "- 4) البكتيريا بتتكاثر جوه كريات الدم البيضا (replicate inside WBCs)، وده بيعمل كبت مناعي والتهاب (immune suppression & inflammation).",
          "- 5) العدوى بتنتشر للطحال والغدد الليمفاوية ونخاع العظم (spleen, lymph nodes, bone marrow)، وده بيودي لأنيميا ونقص الصفائح (thrombocytopenia) وإصابة أعضاء متعددة (multi-organ involvement).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الطور الحاد (acute phase) من أسبوع لـ 3 أسابيع بعد العدوى: حرارة وخمول وفقدان شهية وتضخم الغدد الليمفاوية (swollen lymph nodes) وأنيميا خفيفة، وميول نزفية خفيفة (mild bleeding tendencies) بسبب نقص الصفائح: نزيف من الأنف (nosebleeds) ونقط حمرا في الجلد (petechiae). والشفاء ممكن مع العلاج المبكر (recovery possible with early treatment).",
          "- الطور تحت الإكلينيكي (subclinical phase) من أسابيع لشهور: مافيش أعراض ظاهرة، والبكتيريا بتفضل عايشة في الطحال ونخاع العظم (persist in spleen & bone marrow).",
          "- بعض الكلاب بتتخلص من العدوى (clear the infection) والباقي بيكمل لمرض مزمن (progress to chronic disease).",
          "- الطور المزمن (chronic phase): أنيميا ونقص صفائح شديد (severe anemia & thrombocytopenia) بيودي لنزيف غير متحكم فيه (uncontrolled bleeding)، ولثة شاحبة (pale gums) وضعف ونقص وزن، وأعراض عصبية (neurological symptoms) زي عدم الاتزان (ataxia) والتشنجات (seizures)، وفشل أعضاء متعددة في الكلية والكبد ونخاع العظم (multiple organ failure)، ومعدل وفيات عالي لو ماتعالجش (high fatality rate if untreated).",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- صورة دم كاملة (CBC): أنيميا ونقص صفائح.",
          "- مسحة دم (blood smear): الإرليخيا بتتشاف جوه كريات الدم البيضا.",
          "- سيرولوجي (serology) باختبارات (IFA & ELISA): بيكشف الأجسام المضادة (antibodies).",
          "- اختبار الـ PCR: بيكشف حمض نووي للإرليخيا (Ehrlichia DNA) وبيبقى أكتر تحديدًا (specific).",
          "- سحب نخاع العظم (bone marrow aspiration) في الحالات المزمنة، عشان يأكد كبت نخاع العظم (bone marrow suppression)، وده فحص متقدم (advanced).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- دوكسيسيكلين (doxycycline) بجرعة 5 مجم/كجم بالفم (PO = per os) لمدة 28 يوم، وهو خط العلاج الأول (first line treatment).",
          "- إيميدوكارب ديبروبيونات (imidocarb dipropionate) في الحالات الشديدة.",
          "- رعاية داعمة (supportive care): محاليل بالوريد للجفاف (IV fluids for dehydration)، ونقل دم للأنيميا الشديدة (blood transfusion)، وكورتيزون للمضاعفات المناعية (corticosteroids for immune-mediated complications)، وتسكين الألم ودعم تغذية (pain management & nutritional support).",
        ],
      },
      {
        headingAr: "الوقاية والتحكم Prevention & control",
        body: [
          "- التحكم في القراد (tick control).",
          "- فحص القراد على الكلاب بانتظام (regular tick check on dogs).",
          "- منع عراك الكلاب (avoid dog fights).",
          "- فحص الكلاب المتبرعة بالدم (screening of blood donors).",
        ],
      },
      {
        headingAr: "المآل والخلاصة Prognosis & conclusion",
        body: [
          "- المآل كويس لو اتعالج بدري في الطور الحاد (good prognosis if treated early in the acute phase).",
          "- متحفظ في الحالات المزمنة بسبب المضاعفات الشديدة (guarded in chronic cases)، والانتكاس ممكن (relapses possible) وبيحتاج متابعة على المدى الطويل (long-term monitoring).",
          "- الإرليخيا مرض مهدد للحياة بينقله القراد وبيصيب كريات الدم البيضا وبيعمل مرض شديد على مستوى الجسم، والتشخيص المبكر وعلاج الدوكسيسيكلين أساسيين للشفاء، ومنع إصابة الكلب بالقراد أحسن طريقة لحمايته.",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "anaplasmosis",
    courseSlug: "pets-diseases",
    order: 26,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الأنابلازما في الكلاب (Anaplasmosis)",
    titleEn: "Anaplasmosis",
    sourcePages: "الجزء التاني، صفحات 52–54",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- الأنابلازما (anaplasmosis) مرض بكتيري بينقله القراد (tick-borne bacterial disease)، ومسببه أنواع الأنابلازما (Anaplasma spp.).",
          "- بيصيب كريات الدم البيضا أو الصفائح الدموية (WBCs or platelets)، وده بيودي لحرارة وألم في المفاصل وخمول واضطرابات نزفية (bleeding disorders).",
          "- المرض منتشر في أمريكا الشمالية وأوروبا وآسيا، وخصوصًا في المناطق اللي فيها أعداد قراد كبيرة (areas with a high tick population).",
        ],
      },
      {
        headingAr: "المسبب Etiology",
        body: [
          "- النوع (Anaplasma phagocytophilum) بيصيب الخلايا المتعادلة والخلايا الأحادية (neutrophils & monocytes).",
          "- النوع (Anaplasma platys) بيصيب الصفائح الدموية (platelets).",
        ],
      },
      {
        headingAr: "دورة الحياة وإحداث المرض Life cycle & pathogenesis",
        body: [
          "- القراد بيتغذى على كلب مصاب (infected dog)، والبكتيريا بتوصل للقراد وبتتكاثر في بطانة الأمعاء الوسطى (midgut epithelium).",
          "- البكتيريا بتتحول لطور معدٍ (infective stage) وبتتجمع في الغدة اللعابية (salivary gland).",
          "- العدوى بتنتقل للكلب الجديد مع لعاب القراد (saliva)، والبكتيريا بتدخل مجرى الدم (blood stream) وبتصيب الخلايا الأحادية (monocytes).",
          "- الكلب بيفضل حامل مزمن للعدوى (chronic carrier)، والبكتيريا بتفضل في الطحال والخلايا الأحادية بمستوى قليل (at low level)، والانتكاس ممكن (relapse).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- الطور الحاد (acute phase) من أسبوع لـ 3 أسابيع بعد العدوى: حرارة وفقدان شهية وتضخم الغدد الليمفاوية (swollen lymph nodes).",
          "- خمول ولثة شاحبة (pale gums) بسبب الأنيميا، وألم في المفاصل (joint pain).",
          "- نقط نزفية (petechiae): نقط صغيرة حمرا أو بنفسجية في الجلد بسبب النزيف.",
          "- الطور المزمن (chronic phase): الكلب بيفضل حامل للعدوى وممكن ترجع الأعراض تاني.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- تشخيص الأنابلازما في الكلاب محتاج مجموعة من الأعراض والتحاليل وتاريخ تعرض الكلب للقراد (tick exposure history).",
          "- مسحة دم (blood smear): كشف المورولا (morulae) وهي تجمعات البكتيريا جوه الخلايا الأحادية تحت الميكروسكوب، والطريقة دي سريعة بس حساسيتها مش عالية (quick but not very sensitive).",
          "- سيرولوجي (serology) باختبارات (IFA & ELISA): الأجسام المضادة بتدل على التعرض للعدوى بس مش بالضرورة عدوى نشطة (exposure but not necessarily an active infection).",
          "- اختبار الـ PCR: حساس ومحدد جدًا لكشف حمض نووي الأنابلازما في الدم (highly sensitive & specific).",
          "- صورة دم كاملة (CBC) وتحاليل كيمياء حيوية: نقص الصفائح (thrombocytopenia)، وأنيميا (low RBCs count)، وزيادة إنزيمات الكبد (elevated liver enzymes) لو حصلت إصابة للأعضاء.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- دوكسيسيكلين (doxycycline) بجرعة 5 مجم/كجم من وزن الجسم بالفم (PO = per os) لمدة 14–28 يوم، والتحسن بيبان في خلال 24–48 ساعة.",
          "- رعاية داعمة (supportive care): تسكين الألم بمضادات الالتهاب غير الستيرويدية (NSAIDs) زي ميلوكسيكام (meloxicam).",
          "- نقل دم (blood transfusion) في الأنيميا الشديدة أو النزيف.",
          "- محاليل بالوريد ودعم تغذية (IV fluids & nutritional support).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "roundworms",
    courseSlug: "pets-diseases",
    order: 27,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الديدان الأسطوانية في الكلاب (Roundworms)",
    titleEn: "Roundworms",
    sourcePages: "الجزء التاني، صفحات 55–61",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- الديدان الأسطوانية (roundworms) نوعين: دودة (Toxocara canis & Toxascaris leonina).",
          "- من أكتر الديدان شيوعًا في الكلاب، وخصوصًا في الجراء (puppies).",
        ],
      },
      {
        headingAr: "شكل البيضة Egg characteristics",
        body: [
          "- البيضة جدارها مزدوج (double wall eggshell).",
          "- جواها الجنين (ovum) اللي بيتطور لطور يرقى قبل ما البيضة تبقى معدية.",
        ],
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- الدودة البالغة (adult) بتعيش في الأمعاء الدقيقة (small intestine) وبتخرج بيض مع البراز.",
          "- جوه البيضة الجنين بيتطور (embryo development)، والبيضة اللي فيها الطور اليرقي الأول (L1) مابتفسش بره العائل (not hatch outside host).",
          "- البيضة بتتحول لبيضة فيها الطور اليرقي التاني (L2)، وهو الطور المعدي (infective stage).",
          "- الفقس بيحصل جوه العائل (hatching inside the host)، وبيتأثر بضغط الأكسجين وثاني أكسيد الكربون والأس الهيدروجيني (CO2 & O2 tension & pH).",
          "- الطريق التاني: البيضة بتتاكل من عائل ناقل (paratenic host) زي القوارض والطيور وديدان الأرض والبط والأرانب، والطور اليرقي التالت (L3) بيتخزن في أنسجة العائل الناقل.",
          "- لما الكلب ياكل العائل الناقل ده، اليرقات بتفقس جوه الكلب وتكمل لحد الدودة البالغة، وده بيكمل الدورة المباشرة (direct life cycle).",
        ],
      },
      {
        headingAr: "طور البيضة في البيئة Egg stage in the environment",
        body: [
          "- الأنثى البالغة جوه أمعاء الكلب المصاب بتحط آلاف البيض.",
          "- البيض بيتخرج في البراز وبيلوث التربة والمياه والأسطح (soil, water or surfaces).",
          "- البيض بيبقى معدي بعد 2–4 أسابيع في البيئة، بعد ما يتطور جواه الطور اليرقي التاني (L2 larval stage inside the egg).",
        ],
      },
      {
        headingAr: "طرق العدوى الأربعة Infection routes",
        body: [
          "- 1) بلع البيض المعدي مباشرة (direct ingestion of infective eggs)، وهو الأكثر شيوعًا في الجراء: الكلب بياكل البيض من تربة أو أكل أو أدوات ملوثة، واليرقات بتفقس في الأمعاء الدقيقة وتهاجر في الجسم.",
          "- 2) الانتقال عبر المشيمة (transplacental transmission) من الأم للجراء.",
          "- 3) الانتقال عبر اللبن (trans-mammary transmission): اليرقات بتدخل أمعاء الجرو مع لبن الأم وبتتطور لدودة بالغة.",
          "- 4) بلع العائل الناقل المصاب (ingestion of infected paratenic hosts) زي القوارض والطيور، ولما الكلب ياكل قارض أو طير مصاب اليرقات بتنضج في أمعائه.",
        ],
      },
      {
        headingAr: "هجرة اليرقات Larval migration",
        body: [
          "- بعد العدوى اليرقات بتسلك مسارات هجرة مختلفة حسب عمر الكلب وحالة مناعته (age & immune status).",
          "- المسار: الأمعاء ثم الكبد ثم القلب ثم الرئة، وفي الرئة بتتحول للطور اليرقي الرابع (L4).",
          "- الكلب بيكح ويبلع اليرقات (coughing up & swallowing)، وترجع تاني للأمعاء وتكمل لحد الدودة البالغة.",
          "- في الأنثى الحامل اليرقات بتعدي حاجز المشيمة (placental barrier) وبتوصل للجنين.",
        ],
      },
      {
        headingAr: "الأنثى الكامنة Latent bitch",
        body: [
          "- اليرقات بتتحوصل في أنسجة الأنثى على شكل أكياس نسيجية (tissue cysts) وبتفضل كامنة (latent).",
          "- مع الحمل بتتنشط وبتوصل للرحم الحامل (gravid uterus) وبتنتقل للجراء قبل الولادة.",
          "- وكمان بتتفرز في اللبن (colostrum & milk) عن طريق الغدة اللبنية (udder barrier)، وده بيعمل عدوى بعد الولادة (post natal infection).",
        ],
      },
      {
        headingAr: "ملاحظات مهمة Key factors",
        body: [
          "- الفترة قبل ظهور البيض في البراز (prepatent period) من 4 لـ 5 أسابيع من لحظة العدوى.",
          "- البيض بيعيش في البيئة لسنين في الظروف المناسبة (survive for years under favorable conditions).",
          "- العدوى شائعة في الجراء بسبب الانتقال عبر المشيمة وعبر اللبن (transplacental & trans-mammary transmission).",
        ],
      },
      {
        headingAr: "الأعراض Clinical signs",
        body: [
          "- دودة (Toxocara canis) من الديدان الشائعة اللي بتصيب الكلاب وخصوصًا الجراء، والأعراض بتختلف حسب شدة العدوى.",
          "- أعراض الجهاز الهضمي (GIT symptoms): قيء وأحيانًا بيكون فيه ديدان، وإسهال أو إمساك، وانتفاخ البطن (pot-belly)، ونقص وزن أو ضعف في زيادة الوزن.",
          "- أعراض تنفسية (respiratory symptoms) بسبب هجرة اليرقات للرئة: كحة وإفرازات من الأنف (nasal discharge)، والالتهاب الرئوي (pneumonia) في الحالات الشديدة.",
          "- أعراض عامة (general signs): شعر باهت (dull coat)، وخمول، وتأخر النمو (stunted growth) في الجراء الصغيرة.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- اختبار تعويم البراز (fecal flotation test) للكشف عن بيض الديدان في البراز.",
          "- رؤية الديدان بالعين في القيء أو البراز (direct visualization of worms).",
          "- تحاليل دم (blood tests): زيادة الحمضات (eosinophilia) ممكن تظهر في الحالات الشديدة.",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- أدوية الديدان (deworming medications) زي (EVATRI tab) بجرعة قرص لكل 10 كجم من وزن الجسم، و(Parazitabs)، و(Drontal).",
          "- المواد الفعالة فيها (febendazol & praziquantel & pyrantel)، وبتشتغل على الديدان الأسطوانية والديدان الشريطية (roundworm & tape worm).",
          "- رعاية داعمة (supportive care) للكلب الضعيف أو المصاب بأنيميا.",
        ],
      },
      {
        headingAr: "الوقاية Prevention",
        body: [
          "- تديديب دوري (routine deworming).",
          "- فحص براز منتظم (regular fecal exam).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "hookworms",
    courseSlug: "pets-diseases",
    order: 28,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الديدان الخطافية في الكلاب (Hookworms)",
    titleEn: "Hookworms",
    sourcePages: "الجزء التاني، صفحة 62",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- الديدان الخطافية (hookworms) ديدان أسطوانية (nematodes) صغيرة واسمها (Ancylostoma caninum).",
          "- ديدان بتتغذى على الدم (small blood-feeding parasites) وبتلتصق بجدار أمعاء الكلب (intestinal wall).",
        ],
      },
      {
        headingAr: "الضرر والأعراض Pathogenesis & clinical signs",
        body: [
          "- امتصاص الدم بيودي لأنيميا (anemia) ونقص وزن (weight loss) وإسهال (diarrhea).",
          "- خطيرة جدًا في الجراء، لأن النزيف الشديد ممكن يكون قاتل (severe blood loss can be fatal).",
        ],
      },
      {
        headingAr: "طريقة الدخول Route of infection",
        body: [
          "- الطور اليرقي التالت (L3) بيخترق جلد الكلب (penetrates the skin).",
          "- اليرقة بتمشي في الدورة الدموية (circulatory) وبتوصل للأمعاء.",
        ],
      },
      {
        headingAr: "التشخيص Diagnosis",
        body: [
          "- فحص البراز بالميكروسكوب للكشف عن البيض (fecal microscopic exam for eggs).",
        ],
      },
      {
        headingAr: "العلاج Treatment",
        body: [
          "- أدوية الديدان (dewormers).",
          "- دعم تغذية (nutritional support).",
          "- نقل دم (blood transfusion) في الأنيميا الشديدة.",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "dipylidium",
    courseSlug: "pets-diseases",
    order: 29,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الدودة الشريطية للبراغيث (Dipylidium caninum)",
    titleEn: "Dipylidium caninum",
    sourcePages: "الجزء التاني، صفحة 63",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- الديدان الشريطية (tape worms) من الديدان اللي بتصيب الكلاب، ومنها الدودة الشريطية للبراغيث (Dipylidium caninum).",
          "- الدودة دي معروفة باسم الدودة الشريطية للبراغيث (flea tape worm)، والاسم ده جاي من عائلها الوسيط.",
        ],
      },
      {
        headingAr: "العائل الوسيط وطريقة العدوى Intermediate host & transmission",
        body: [
          "- العائل الوسيط (intermediate host) هو البرغوث (flea).",
          "- العدوى بتبدأ بالبرغوث، لأنه بيحمل الطور اليرقي (larval stage) بتاع الدودة.",
          "- الكلب بياخد العدوى لما يبلع البرغوث الحامل للطور اليرقي.",
          "- الطور اليرقي بيكمل نموه (development) جوه الكلب لحد ما يبقى دودة بالغة في الأمعاء.",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "echinococcus",
    courseSlug: "pets-diseases",
    order: 30,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "الإكينوكوكس: الدودة الشريطية الكيسية (Echinococcus spp.)",
    titleEn: "Echinococcus spp.",
    sourcePages: "الجزء التاني، صفحات 64–65",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- الإكينوكوكس (Echinococcus spp.) دودة شريطية معروفة باسم الدودة الشريطية الكيسية (hydatid tape worm).",
          "- خطيرة جدًا على الإنسان، لأنها بتعمل مرض الكيس المائي (hydatid disease).",
        ],
      },
      {
        headingAr: "شكل الدودة في الكلب Adult in dogs",
        body: [
          "- الدودة البالغة بتعيش في الكلب وبتتكون من 3 حلقات (3 segments).",
          "- الرأس (head) ملتصق بجدار الأمعاء.",
        ],
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- الحلقات (segments) بتخرج مع البراز وبتلوث البيئة والنجيل (environment & grasses).",
          "- البيض مع النجيل (egg + grasses) بيتاخد من العائل الوسيط (IMH)، والإنسان واحد من العوائل الوسيطة دي.",
          "- جوه العائل الوسيط بيتكون الكيس المائي (hydatid cyst) في الأنسجة الرخوة (soft tissue) زي الرئة والكبد والمخ (lungs, liver, brain).",
          "- الدورة بتكمل لما الكلب ياكل حيوانات المزرعة (farm animals) المصابة بالأكياس دي.",
        ],
      },
      {
        headingAr: "الخطورة على الإنسان Risk to humans",
        body: [
          "- الإنسان بيمرض بداء الكيس المائي (hydatidosis) لما ياخد البيض من النجيل أو البيئة الملوثة.",
          "- الكيس بيتكون في الأنسجة الرخوة زي الرئة والكبد والمخ، وده اللي بيخلي الدودة دي من أخطر الديدان اللي بتصيب الكلاب.",
        ],
      },
      {
        headingAr: "العلاج والوقاية Treatment & prevention",
        body: [
          "- تديديب بالبرازيكوانتيل (praziquantel) كل 4–6 أسابيع في المناطق عالية الخطورة (high risk areas).",
          "- منع الكلاب من أكل اللحوم النيئة (raw meat).",
          "- نظافة جيدة وغسل الإيدين بعد التعامل مع الكلاب أو التربة (wash hands after handling dogs or soil).",
        ],
      },
    ],
    examPoints: [
    ],
  },

  {
    slug: "heartworm",
    courseSlug: "pets-diseases",
    order: 31,
    lectureAr: "ملخص مذاكرة من ملاحظات المحاضرات",
    titleAr: "دودة القلب في الكلاب (Heartworm Disease)",
    titleEn: "Heartworm Disease",
    sourcePages: "الجزء التاني، صفحة 65",
    sections: [
      {
        headingAr: "التعريف Definition",
        body: [
          "- دودة القلب (heartworm disease) حالة مرضية خطيرة وممكن تكون قاتلة (serious and potentially fatal condition).",
          "- المسبب دودة طفيلية اسمها (Dirofilaria immitis)، وهي من الديدان الأسطوانية (nematode).",
        ],
      },
      {
        headingAr: "طريقة الانتقال Transmission",
        body: [
          "- بتنتقل بالبعوض (mosquitoes).",
        ],
      },
      {
        headingAr: "الضرر Damage",
        body: [
          "- الدودة بتعيش في القلب والرئة والأوعية الدموية (heart, lungs & blood vessels).",
          "- وجودها في الأماكن دي بيعمل تلف شديد مع الوقت (severe damage over time).",
        ],
      },
      {
        headingAr: "دورة الحياة Life cycle",
        body: [
          "- الدودة البالغة (adult worm) بتعيش في القلب والرئة والأوعية الدموية الكبيرة (heart, lung & large blood vessels).",
          "- اليرقات بتتحول لميكروفيلاريا (microfilaria) بتدور في الدم (in circulation).",
          "- البعوضة بتاخد وجبة دم (blood meal) من الكلب المصاب وبتاخد الميكروفيلاريا معاها.",
          "- الميكروفيلاريا بتكمل تطورها (development) جوه البعوضة، وبتوصل لأجزاء فم البعوضة (mouth part) على شكل طور يرقى تالت (L3).",
          "- البعوضة بتعض كلب جديد وتنقل له الطور المعدي، والدورة بتبدأ من جديد.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  ...cattleBacterialLessons,
  ...cattleViralLessons,
  ...cattleParasiticLessons,
  ...calfLessons,
];

export const { animals, courses, lessons } = validateCourses(animalsRaw, coursesRaw, lessonsRaw);
