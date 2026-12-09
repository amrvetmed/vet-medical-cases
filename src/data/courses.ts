// بيانات قسم الكورسات: حيوان ← كورس ← درس.
// المتن مستخرج من ملازم المحاضرات اللي بعتها أمر، والتحقق منها في src/data/validateCourses.ts
// (لو حقل ناقص أو رجع اسم محاضر أو طلع درس أقصر من اللازم، البناء بيفشل).
import type { AnimalGroup, Course, CourseLesson } from './course-types';
import { validateCourses } from './validateCourses';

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
];

const coursesRaw: Course[] = [
  {
    slug: "horse-diseases",
    animalSlug: "horses",
    titleAr: "أمراض الخيل",
    titleEn: "Equine Diseases",
    descriptionAr: "كورس أمراض الخيل: الأمراض البكتيرية زي خناق الخيل والرعام والكزاز، والفيروسية زي الأنفلونزا والـ EVA والـ EVR، والطفيلية زي السترونجيلس والجرب.",
    creditAr: "ملخص مذاكرة من ملاحظات المحاضرات",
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
          "مرض بكتيري شديد العدوى يصيب الخيل (equine)، بيتميز بـ inflammation قيحي في الـ upper respiratory tract، مع تضخم وتقيح في الـ regional lymph nodes (خاصة منطقة الزور)، وممكن يحصل فيه metastasis لأعضاء تانية. الاسم من Strangulation، لكن مش اختناق حقيقي: الورم في منطقة الـ lymph nodes بيخلي الحيوان يبان كأنه مختنق.",
        ],
      },
      {
        headingAr: "الأهمية",
        body: [
          "الحصان مهم كـ working animal، وكمان له esthetic value (سباقات و racing & showing industry)، و Strangles من أخطر الأمراض اللي تأثر على الاتنين.",
          "سمي «حضبة الخيل» لأن الحيوان اللي بيعدي عليه المرض مرة واحدة بياخد solid immunity لطول عمره، والمرض self-limiting.",
          "الـ 4 علامات الأساسية:",
          "① Coughing.",
          "② Nasal discharge.",
          "③ Difficulty in swallowing.",
          "④ Swelling in the throat region.",
          "Regurgitation of food & water in equine = علامة مميزة لـ severe pharyngitis.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "الميكروب هو Streptococcus equi subspecies equi، ولازم الاسم كامل. نفس الـ species فيه subspecies تانية زي S. zooepidemicus اللي بتعمل endometritis و mastitis في الفرس.",
          "الشكل: Gram +ve، cocci مرتبة في long chains (حوالي 6 cocci)، capsulated، والكبسولة virulence factor مهم.",
          "On blood agar: small colonies، β-hemolytic، looks like dew drops.",
          "Belongs to group C of Lancefield classification، وده اللي بيخلي اختيار الـ serology بيتم على مجموعة الـ Strept.",
          "Source of infection:",
          "1. Diseased animal = الـ major source، لأنه بيـ shed كميات كبيرة من الـ nasal discharge.",
          "2. Carrier animal = الـ most serious source؛ الحيوان اللي اتشفي بيفضل يفرز الميكروب بصفة دورية لفترات متغيرة توصل لـ several months (hidden source).",
          "3. Contaminated environment: الميكروب بيقاوم environmental influences حوالي شهر، وأعلى نسبة عدوى بتبقى في الأماكن الرطبة (damp).",
          "Mode of transmission: mainly ingestion (أكل وشرب ملوث)؛ occasionally inhalation (aerosol)، والنسبة قليلة جدًا لأن الـ droplet والـ pus تقيلة، فمحتاجة قُرب شديد ووقت طويل face to face في الإسطبل الرطب.",
          "Incubation period: 1–2 أسبوع (2 wks).",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الميكروب بمساعدة الـ capsule بيتثبت وبيستعمر (colonize) الـ mucous membrane of nasopharynx ← severe inflammatory reaction ← acute rhinitis + severe pharyngitis، وبعد كده بيتصرف (drained) للـ regional lymph nodes: submandibular / retropharyngeal / parotid.",
          "Acute rhinitis ← nasal discharge: يبدأ serous ← mucoid ← purulent.",
          "Severe pharyngitis ← elevation of body temperature، difficulty in swallowing ← regurgitation و extension of head & neck (عشان يخفف الألم، وممكن يرفع رأسه لفوق فيرجع الأكل من الـ nostrils).",
          "Lymph nodes: swelling، redness، pain on touch، ثم abscessation (pyogenic in nature) ← ripening ← rupture و discharge of creamy yellowish pus.",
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
          "1. Rhinitis ← nasal discharge يبدأ serous ثم copious and purulent (وده الـ characteristic).",
          "2. Severe pharyngitis ← fever and depression، anorexia، dysphagia، extension of head & neck، و soft cough بيتحفز بالضغط على الـ pharynx.",
          "3. Drainage of local L.nodes ← swelling، pain with touch، hotness، abscessation، rupture، وطلوع thick yellow creamy pus (و sometimes الـ nasal discharge بيفضل موجود).",
          "4. علامات عامة: ألم شديد في منطقة الزور، وممكن الأكل والمية يرجعوا من الـ nostrils.",
        ],
      },
      {
        headingAr: "المضاعفات",
        body: [
          "الميكروب من الـ upper respiratory tract بينتشر لأعضاء حيوية نتيجة التعرّض لـ stress condition.",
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
          "Species: Horses، Donkeys، Mules.",
          "Age: كل الأعمار ممكن تتأثر، خاصة 6 شهور – 5 سنين.",
          "Morbidity: 10%، وترتفع إلى 30–40% في صغار العمر foals وفي الظروف غير الملائمة adverse conditions.",
          "Mortality: 1.5–3%. Course: 2–3 أسابيع. I.P.: 1–2 أسبوع.",
          "P.M: visceral abscessation ← (Bastard form) لو الحيوان مات.",
        ],
      },
      {
        headingAr: "العينات",
        body: [
          "1. Deep nasal swab: أنبوبة تدخل جوه الـ nostrils وتلفها على الغشاء المخاطي في منطقة الـ nasopharynx (target tissue)؛ لأن الـ nasal discharge ممكن يكون مش موجود.",
          "2. Aspiration من الـ swollen L.n.: clipping ثم disinfectant ثم sterile syringe وسحب محتوى الغدة.",
          "3. Swab من الـ pyogenic membrane لو الخراج اتفتح.",
        ],
      },
      {
        headingAr: "الاختبارات",
        body: [
          "1. Direct microscopy: مسحة على شريحة + Gram stain (flaming، washing، oil immersion) ← G+ve cocci in chains ← Suspect Streptococcus equi subsp. equi.",
          "2. Isolation & identification: culture على blood agar (small colony، β-hemolysis، dew drops) ثم biochemical reactions و Lancefield classification للتأكيد.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "1. Nursing (لو حيوان بأعراض Strangles دخل العيادة): Isolation في stress-free stall + complete rest؛ Easily swallowed food (بسبب purulent secretions)؛ Washing the nostrils بـ sodium bicarbonate solution بتذوب الـ purulent discharge؛ Medicated steam بـ camphor oil.",
          "2. Specific treatment: Penicillin كان الـ drug of choice لفترة طويلة، لكن بسبب الـ resistance ظهرت semisynthetic، والأفضل عمل antimicrobial sensitivity test. Sulphatrimethoprime الأفضل لأنه ممكن يحقن IV، والحقن في الوريد أفضل لأن المادة irritant على مكان الحقن.",
          "ليه نستخدم antibiotics أصلاً؟",
          "- الميكروب بياخد الـ cycle بتاعه وبيعمل التهابات.",
          "- لو الحيوان اتعرض لـ stress ممكن يحصل metastasis.",
          "ملاحظة من المراجعة: ممكن نستخدم Tylosin، Doxycycline، Oxytetracycline (مع ملاحظة إن ليها مشاكل).",
          "3. Supportive: Glucose + Multivitamins.",
          "4. Surgical: لو حصل abscessation ← تدخل جراحي/تصريف؛ والـ metastasis ممكن يحصل وقت الـ ripening.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "1. Isolation of newly introduced horses (quarantine) للمدة اللي بتكفي لظهور المرض.",
          "2. Isolation of diseased horses.",
          "3. Detection of the convalescent carrier by isolation أو PCR، ولازم 2 successive negative results؛ والـ PCR أدق وأسرع من الـ culture لكشف الـ carrier.",
          "4. Cleaning & disinfection of the stall (thorough disinfection) للحيوان اللي ظهرت عليه الأعراض.",
          "5. Prophylactic treatment: long acting preparation of antibiotics للحيوانات المعرّضة.",
          "6. Vaccination.",
          "Outbreak management: تقسيم الحيوانات إلى 3 مجموعات.",
        ],
      },
    ],
    examPoints: [
      "1. Clinical signs اللي تخليك تشك في strangles: mainly nasal discharge و، extension of head & neck، regurgitation of food & water، swelling in throat، nostrils.",
      "2. صفات الـ nasal discharge: copious and purulent.",
      "3. Etiological agent: S. equi subsp. equi — G+ve، cocci، long chains، capsulated؛ وصفاته على blood agar: small colony + β-hemolysis. Capsulated.",
      "4. M.O.T: mainly ingestion، occasionally inhalation.",
      "5. Clinical outcomes: typical / atypical / bastard بعد التعرّض لـ foal susceptible، والعامل الحاسم وجود الكبسولة من عدمه، والتعرّض لـ stress.",
      "6. اشرح: diseased animal = major source (shedding بكميات كبيرة)، carrier = most serious source (hidden source).",
      "7. Samples & tests: deep nasal swab + aspirate of intact swollen L.n. + swab من الـ pyogenic لو اتفتح؛ direct microscopy + isolation & identification.",
      "8. Treatment: nursing في العيادة لو فيه، ثم specific، ثم supportive، ثم surgical؛ و period و frequency.",
      "9. Outbreak management: 3 مجموعات (diseased / exposed / clean)، مع الإجراءات ومنع الـ nose-to-nose contact والأوعية المشتركة.",
      "10. التفريق بين carrier و vaccinated: certificate للتاريخ التحصيني، وإعادة فحص غير المحصنين لكشف الـ carrier state.",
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
          "مرض بكتيري شديد العدوى يصيب الخيل (equine)، acute أو chronic، بيتميز بـ nodular lesions في الـ skin والـ nasal mucous membrane. المرض zoonotic و Highly fatal.",
          "الملزمة: صفحات 25–36، ومعاه جداول التفريق بين Glanders و Epizootic lymphangitis و Ulcerative lymphangitis و Sporotrichosis.",
          "المرض مش موجود في معظم دول العالم، لكن بيتدرس لأنه استُخدم في الحروب البيولوجية (الحرب العالمية الأولى والثانية)، وأصاب الإنسان مع الخيول.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "الميكروب: Burkholderia mallei (الاسم الجديد)، وله أسماء قديمة Pseudomonas mallei أو Actinobacillus mallei.",
          "Gram negative bacillus، موجود أساسًا في الـ infected host (diseased أو carrier).",
          "يقاوم الجفاف 2–3 أسابيع، وبيتُقتل بالشمس والحرارة العالية.",
          "Source & Transmission:",
          "S.O.I: infected host ← diseased أو carrier animal.",
          "M.O.T إلى الحيوان: Ingestion = الـ major route؛ Inhalation = less likely؛ Direct contact = minor route، وبيزيد مع مشاركة أوعية الأكل والشرب.",
          "Host range: يصيب solipeds — الحمير والبغال acute form، والخيول chronic form. وكمان Carnivores، humans، goats susceptible، و Swine and cattle resistant.",
          "At risk: أي حد بيتعامل مع الحيوانات أو في المجزر — Veterinarians، Grooms، Horsemen، Butchers، Lab workers.",
          "History كما ورد في الملزمة: وصفه أرسطو في القرن 3 ق.م؛ 1664 التعرف على طبيعته المعدية؛ 1830 الاشتباه في طبيعته zoonotic؛ 1891 mallein test؛ 1900 برامج تحكم. الحرب العالمية الأولى: استخدامه كعامل بيولوجي ضد خيول وبغال روسيا، وأعداد كبيرة من الإصابات البشرية في روسيا. الحرب العالمية الثانية: اليابان أصابت خيول ومدنيين، وأمريكا وروسيا بحثوا استخدامه كسلاح بيولوجي. 1934 التخلص منه في الحيوانات في أمريكا؛ 1945 6 إصابات بشرية في المعمل (Camp Detrick)؛ 2000 إصابة بشرية. يعني العدوى ممكن تحصل من المعامل اللي بتتعامل مع الميكروب (USAMRIID).",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Acute form: العدوى أساسًا by ingestion ← الميكروب في الـ alimentary tract ثم الدم bacteremia ← أو septicemia حسب كثافة الميكروب. الـ septicemia بتعمل Fever، cough، dyspnea، thick nasal discharge، ulcers، lymph node and vessel involvement، والموت.",
          "Chronic form في الخيول: بعد الـ bacteremia، الميكروب بيتوضع (localization) في Lung أو Nasal mucosa أو Skin، والـ bacteremia في الـ chronic بتستمر لشهور.",
          "تفصيل مهم: الإصابة الجلدية بتبدأ في القوائم الأربعة خاصة الخلفية، وتمتد أحيانًا للـ flank. والـ nodules في الـ lung بتعمل rupture وتعمل ulcer تشبه الـ T.B، وبتعمل epistaxis.",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "Fever؛ weight loss، malaise، coughing؛ nasal discharge؛ frequent epistaxis؛ labored respiration (Pulmonary).",
          "Nodules قطرها 1–2 cm في الـ nasal mucosa ← ulceration ← blood-stained nasal discharge (Nasal).",
          "تفريق سريع: Strangles ← copious purulent nasal discharge؛ Glanders ← bloody nasal discharge.",
        ],
      },
      {
        headingAr: "الصفة التشريحية",
        body: [
          "Gross lesions / Necropsy: Ulcers و nodules في الـ upper respiratory tract؛ pneumonia؛ firm rounded miliary nodules؛ stellate scar؛ swollen lymph nodes and vessels.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Mallein test intradermal: حقن الـ mallein intra-dermally في الـ intra-palpebral (بين الـ medial canthus والـ lateral canthus)، ونسيبه يوم أو يومين؛ لو الحيوان اتعرض قبل كده للمرض هيحصل reaction في العين. الاسم: Intra-dermo-palpebral mallein test، ولازم نتأكد إن الحقن اتعمل صح.",
          "Serology: complement fixation و ELISA، وأكتر الاختبارات موثوقية في الخيول.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "Antibiotics effective، لكن treatment controversial، وممكن ينتج asymptomatic carriers.",
          "بما إن المرض zoonotic، الحيوان اللي ما بيستجيبش للعلاج بيبقى carrier و source of infection، ولازم التخلص منه.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "quarantine with disinfection ← early detection ← destroying، في الخيول.",
          "Reportable to the state veterinarian.",
          "لا يوجد vaccine، لا للإنسان ولا للحيوان.",
          "ملاحظة: لا يوجد sharp line بين الـ forms، وأحيانًا يحصل تداخل بينها.",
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
          "تكملة المحاضرة 2: الأمراض الشبيهة بالرعام — Epizootic lymphangitis و Ulcerative lymphangitis و Sporotrichosis.",
          "① Epizootic Lymphangitis (Pseudoglanders): أسماء أخرى Equine histoplasmosis و African glanders. مرض فطري وليس بكتيري.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "Epizootic lymphangitis: الفطر Cryptococcus farciminosum / Histoplasma capsulatum var. farciminosum، yeast-like، double wall.",
          "S.O.I: diseased animals و contaminated inanimate objects (grooming utensils، bedding، blankets).",
          "M.O.I: skin abrasions (لازم abrasion حتى لو microscopic)، والـ flies ممكن يكون لها دور: تنقل الميكروب من حيوان مصاب وتقف على حيوان تاني والـ bite تدخّله من الـ skin abrasion.",
          "② Ulcerative Lymphangitis: الميكروب Corynebacterium ovis (C. ovis).",
          "③ Sporotrichosis: الفطر Sporothrix (Sporotrichum) schenkii.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Epizootic lymphangitis: الفطر بيهاجم الـ cutaneous tissues ويعمل local granuloma على طول الـ lymphatic vessels، وبعدها ulceration وتنزيل pus. وبسبب كثرة الـ abrasions في الـ lower limbs، الإصابات أكثر شيوعًا في المناطق دي.",
          "عند مدخل العدوى (portal of entry): Indolent ulcer. والـ lymph vessels الخارجة من القرحة بتتخن وبتتكون عليها nodules ← الـ nodules بتـ rupture وتنزل thick creamy pus.",
          "الـ local lymph node بتتضخم وممكن تفتح، مع thickening of the skin فوق المنطقة و swelling of the whole limb (رجل الفيل).",
          "أحيانًا lesions على الـ nasal mucosa بسبب nibbling الـ lesions، وممكن تكون في الـ septum nasi وبتشبه الـ lesions.",
          "عامةً الـ lesions painless (لأن السبب فطري؛ لكن لو مع بكتيريا بيبقى فيه ألم شديد).",
          "Course طويل: 3–12 شهر، فبيأثر على قيمة الحيوان في العمل وقيمته الجمالية، ولذلك المرض مؤذي جدًا.",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "Epizootic lymphangitis: قرحة عند مدخل العدوى، lymph vessels متخنة وعليها nodules بتنزل thick creamy pus، lymph node متضخم، وتسمك جلد الرجل وتورمها.",
          "Ulcerative lymphangitis: initial wound infection ← swelling، pain و lameness؛ lymph nodes ممكن تفتح وتنزل creamy green pus، لكن lymph vessels NOT involved؛ الشفاء خلال أسبوعين.",
          "Sporotrichosis: multiple nodular lesions في الـ lower limbs، بتنزل كمية قليلة scanty serous discharge؛ lymph nodes NOT involved؛ الشفاء خلال 4 أسابيع.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Epizootic lymphangitis: clinical signs، direct microscopy، culture on special media، FAT (fluorescent antibody test).",
          "Ulcerative lymphangitis: clinical signs، direct microscopy، isolation of the M.O.",
          "Sporotrichosis: clinical signs، direct microscopy، culture of pus، intra-dermal inoculation in rats.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "Epizootic lymphangitis: في المنطقة الخالية (free area) ← الإعدام. وفي المنطقة المتوطنة (enzootic area): الحالات الشديدة ← الإعدام، والحالات الأقل شدة ← عزل وعلاج. وكل الـ bedding والـ utensils الملوثة ← تطهير قوي (vigorous disinfection). Treatment: surgical excision ثم touch بـ silver nitrate أو tincture iodine، و parenteral iodides، وثبت أنها effective.",
          "Ulcerative lymphangitis: local dressing + parenteral antibiotic.",
          "Sporotrichosis: local dressing with iodine + systemic iodides.",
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
          "Epizootic lymphangitis: الإعدام في المنطقة الخالية، والعزل والعلاج في المنطقة المتوطنة، وتطهير الـ bedding والـ utensils.",
          "Ulcerative lymphangitis: good hygiene in stables + disinfection of abrasions.",
          "Sporotrichosis: dressing of abrasions، disinfection of bedding، isolation and treatment of clinical cases.",
          "قاعدة عامة في الملزمة: أي حاجة بتحصل في الجلد وتعمل جرح ← أي جرح جديد بيبقى portal of entry. وأي إصابة جلدية ممكن يكون فيها:",
          "- Exudate",
          "- Involvement of lymph vessel",
          "- Involvement of lymph node",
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
      "الفطر: single vs double wall، cigar vs yeast — والتفريق بالـ discharge و healing time و lymph vessel/node (جداول المحاضرة).",
      "Epizootic lymphangitis: الإعدام في المنطقة الخالية، والعزل والعلاج للحالات الخفيفة في المنطقة المتوطنة.",
      "Ulcerative lymphangitis: lymph node not involved والشفاء أسبوعان — وده الفرق عن الـ pseudoglanders.",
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
          "Tetanus is an afebrile, infectious disease affecting animals and man. It is caused by exotoxins of C. tetani. It is characterized by exaggerated muscular response to trivial stimuli.",
          "afebrile = غير مصحوبة بارتفاع في درجة الحرارة.",
          "Infectious not contagious: مفيش انتقال من حيوان لحيوان.",
          "أي stimulus بسيط، حتى لمسة، الحيوان بيرد عليه برد فعل عضلي مبالغ فيه.",
          "Tetanus بيدخل في مجموعة الأمراض اللي بتنتقل عن طريق الجلد:",
          "① Glander.",
          "② Epizootic lymphangitis.",
          "③ Tetanus.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "Clostridium tetani: Gram +ve، anaerobic، rod shape with rounded ends، spore former at its drum-stick، وده بيديها شكل subterminal أو terminal end.",
          "الـ spore بتفضل في التربة سنوات، والـ Tr. iodine والـ H2O2 بيقتلوا الـ spores في خلال ساعات قليلة.",
          "الميكروب بيفرز exotoxins نوعين:",
          "① Tetanolysin: hemolysis of RBCs in vitro، والـ pathogenesis بتاعها مش مهم.",
          "② Tetanospasmin: neurotoxin، وهو المسؤول عن كل الأعراض.",
          "ليه بنستخدم Tr. iodine و H2O2؟ لأن النوع ده anaerobic مش بينمو في وجود O2، والـ O2 بيمنع الـ vegetation.",
          "Host range & Risk factors — Horse & donkeys: shoeing، wound of saddle، halter، والسرة umbilicus. Cattle: abrasions of birth canal at time of parturition. Sheep: castration، docking، shearing، وجرح الـ scrotum و healing بياخد وقت، و dehorning ليه الـ spores بتتواجد طبيعيًا. ولهذا أي جرح لازم يكون مغطى أو معالج.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Cycle: Soil (spores) ← deep lacerated wound ← susceptible animal. الجرح لازم يكون غائر ومتهتك وفيه necrotic tissue ← anaerobic microenvironment ← فرصة للـ spores إنها vegetate and multiply.",
          "مكونات الـ Anaerobic microenvironment (سؤال متكرر): Wound is deep و lacerated؛ Necrotic tissues + effused blood؛ Foreign body (مثال: مسمار الـ shoeing أو الـ halter)؛ Infected with pyogenic M.O.؛ وكل ده بيوصل لـ ischemia ← lower O2 tension.",
          "Mechanism & cause of death: Tetanospasmin بيروح على synaptic junction of the motor neurons ويعطّل الـ inhibitory pathway، فأي stimulus بعده بيحصل contraction بدون uncontrolled activity.",
          "Cause of death = respiratory failure الناتج عن spasm في muscles of respiration (intercostal muscles) اللي بتفقد القدرة على الانقباض والانبساط.",
          "Fatality عالية جدًا: equine 70–90%، وأكثر من 90% في الـ sheep.",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "1. Stiff gait: العضلات في انقباض مستمر، والحيوان واقف بـ abduction للـ fore and hind limbs.",
          "2. Difficulty in backing or turning: أي swift movement متأثر جدًا أو مفقود.",
          "3. Erected ears: spasm.",
          "4. Tail is held out، مرفوع لأعلى.",
          "5. Retraction of eyelids + Protrusion of the 3rd eyelid.",
          "6. Dilated nostrils.",
          "7. Lock jaws: severe spasm في الـ masticatory muscles.",
          "8. Constipation (spasm of sphincter ani) و urine retention.",
          "9. Bloat (tympany) in ruminants.",
          "10. لو الحيوان وقع، يستحيل يقوم تاني.",
          "علامات مميزة على راس الحصان: Erected ears + Protrusion of 3rd eyelid.",
          "Course: Ruminant 3–5 أيام؛ Equine أسبوعان.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Clinical signs.",
          "① idiopathic tetanus: ساعات الحالة بتبقى tetanus ومفيش جرح ظاهر، وممكن الجرح يكون في internal organ، أو حصل healing للجرح خلال الـ incubation period.",
          "② History.",
          "Incubation period: 20–40 يوم. والـ incubation الطويلة بتدل على prognosis أحسن، ولو مكان الجرح قريب من الـ CNS ← incubation قصيرة ← bad prognosis.",
          "Prognosis bad في: Lock jaws، Short incubation period، Rise of body temperature (fever).",
          "هل بنعمل Isolation & Identification؟ لا. لأن الميكروب non-invasive وموجود بس في الـ anaerobic microenvironment بتاع الجرح، والـ multiplication بتحصل في الـ portal of entry، واللي بيوصل هو tetanospasmin.",
          "Zoonotic ✓ لكن مش بالمعنى العملي: لو الحصان مريض ووقفت جنبه مش هتاخد العدوى. والـ spores بتنتقل بالتلوث من التربة، مش بعدوى مباشرة، ولذلك مش contagious.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "الأهداف الثلاثة:",
          "① Elimination للميكروب في الجرح.",
          "② Neutralization للـ toxin.",
          "③ Muscle relaxant، لأن الـ tetanospasmin بيعمل spasm.",
          "ومعه: IV or stomach tube feeding، rectal enema، back raking، catheterization، و dark place — نمنع الضجة والضوء.",
          "① Elimination of the cause (M.O.): Trimming of the wound وتنظيف الجرح وشيل الـ necrotic tissue اللي فيه الـ toxin، عشان الـ toxin ما توصلش للـ nerve ending. ثم Tr. iodine و H2O2. ثم Antibiotic ← Penicillin (Drug of Choice)، وله wide safety margin.",
          "ليه بناخد جرعة كبيرة أو overdose؟ لأن الميكروب في منطقة ischemic والـ O2 tension ضعيف ← poor blood supply، فالدوا بيوصل بصعوبة، فبناخد جرعة كبيرة أو نحقن حوالين الجرح (infiltrate penicillin around the wound).",
          "② Neutralization of the toxin: Anti-tetanic serum، والـ therapeutic dose 100 IU/kg BW، والجرعة العلاجية تختلف عن الوقائية. الـ serum بيعادل الـ tetanospasmin المنتج حديثًا، ولذلك أقوى حماية لوقف المرض هي infiltration of antitoxin around the wound قبل وصول الـ toxin للـ nerve.",
          "③ Muscle relaxant: Chlorpromazine 1 mg/kg b.w.، والحيوان يبدأ يتحرك. فترة العلاج حوالي أسبوع (تنظيف الجرح، تغذية، حركة)، ويرجع لحالته الطبيعية.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "1. Dressing of the wound: الجرح لازم يفضل مغطى، ومهما حصل يفضل احتمال وجود الـ spores.",
          "2. Immunization: Anti-tetanic serum (Passive immunity): 1500–3000 IU للحصان، و 150–300 IU للـ lamb. وأي حيوان بيتجرح بياخد الجرعة في المنطقة الـ endemic.",
          "Toxoid (Active immunity): بنجيب الـ toxin ونعمل الـ toxoid بالـ formaline، والأجسام بتتكون ضد الـ toxin، لكن الـ active immunity بياخد وقت أطول لبناء الحماية (15–20 يوم)، وبعدها يتعطى للحيوانات في المناطق.",
          "Preparation of anti-tetanic serum: حقن الحيوان بـ C. tetani toxoid ثم تجميع الـ serum واستخدامه في الحيوانات المعرّضة.",
          "Time 0 مع الـ exposure: لازم الحقن بسرعة ما يمكن، وكل ما كان الحقن في الـ 24 ساعة الأولى كانت الحماية أكمل. لو اتأخر يوم ← وقاية بسيطة + متابعة.",
        ],
      },
    ],
    examPoints: [
      "1. Def بكلماتها: afebrile، infectious not contagious، exotoxins of C. tetani، exaggerated muscular response to trivial stimuli.",
      "2. الـ drum-stick / terminal spore، و Tr. iodine و H2O2 بيقتلوا الـ spores.",
      "3. Tetanolysin (hemolysis in vitro) غير مهم، مقابل Tetanospasmin (neurotoxin) = الأعراض.",
      "4. الـ anaerobic microenvironment بعناصرها الخمسة: deep، lacerated، necrotic tissue + effused blood، foreign body، pyogenic M.O. ← ischemia ← ↓O2.",
      "5. Mechanism: تعطيل الـ inhibitory pathway عند الـ synaptic junction ← spasm؛ والموت = respiratory failure.",
      "6. Risk factors لكل حيوان: للحصان shoeing/saddle/halter، للأبقار birth canal، للأغنام castration/shearing/docking.",
      "7. ليه مفيش isolation & identification؟ (non-invasive + toxin-mediated).",
      "8. ليه penicillin بجرعة كبيرة أو infiltration حوالين الجرح؟ (ischemia و poor blood supply).",
      "9. Anti-tetanic serum بيعادل الـ recently produced فقط، واللي ارتبط بالـ nerve لا يعادل.",
      "10. الجرعات: serum وقائي 1500–3000 IU للحصان و 150–300 IU للـ lamb؛ therapeutic 100 IU/kg؛ الـ toxoid 15–20 يوم.",
      "11. Prognosis bad في: lock jaws، short I.P.، fever، ruminants.",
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
          "Shigellosis — Sleepy foal disease. مرض acute، highly fatal، septicemic، بيصيب الـ foals حديثة الولادة في أول 3 أيام من العمر، والـ foals اللي بتعيش كام يوم بتظهر عليها علامات localization في أعضاء مختلفة.",
          "الـ Etiology: Shigella equirulis، والاسم القديم بتاعها Actinobacillus equuli.",
          "الـ Importance: بتمثل حوالي 25% من الـ neonatal infections، والـ fatality rate 100%.",
        ],
      },
      {
        headingAr: "طرق العدوى",
        body: [
          "المرض أساسًا enteric: الميكروب في الـ intestine ← severe hemorrhagic enteritis + dysentery.",
          "1. Ingestion: العدوى بالفم.",
          "2. Umbilicus (السرة): المولود حديث الولادة ممكن يتعدى من السرة.",
          "3. Transplacental: من الأم. مفيش دليل على عزل الميكروب من الـ cervical swab، لكن الأم ممكن تكون حاملة والميكروب موجود على الـ placenta والـ birth canal، والـ foal بياخد العدوى من كده.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الحيوان ممكن يموت خلال الـ 3 أيام الأولى نتيجة العدوى بالـ Shigella، وإلا الميكروب بيفضل confined على مكان زي الـ renal cortex أو الـ joints ← septicemia ← toxins في الدم ← والحيوان يموت.",
          "ولو حصل localization: septicemia في الـ joints ← lameness، وفي الـ renal cortex ← والموت خلال 2–7 أيام.",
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
          "PM lesions:",
          "- enteritis",
          "- visceral congestion",
          "- petechial hemorrhage",
          "- arthritis with small abscesses في renal cortex",
          "- turbid synovia",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Clinical signs + susceptible age (3–5 أيام من العمر).",
          "Lab: bacterial isolation.",
          "Samples:",
          "- feces",
          "- blood",
          "- purulent material",
          "- turbid synovia",
          "- cervical swab من الأم",
          "- من الـ renal cortex لو الحيوان مات",
          "Culture on blood agar ← mucoid colonies with β-hemolysis.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "Fluid therapy + antimicrobial orally and systemically.",
        ],
      },
    ],
    examPoints: [
      "Shigellosis: الـ etiology هو Actinobacillus equuli، والـ fatality rate 100%، ويمثل حوالي 25% من الـ neonatal infections، وله 3 طرق للعدوى، والـ localization في الـ joint والـ renal cortex.",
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
          "Def: مرض infectious، highly fatal، بيصيب الـ horses والـ mules والـ donkeys. سببه عدد من الـ strains من الـ viscerotropic virus، وبيتنقل بالحشرات (insects).",
          "Homeland: Africa، ومنها الاسم AHS.",
          "مش contagious: مش بيتنقل من حصان لحصان، لأن العدوى بتتنقل بالـ Culicoides.",
          "فيه برنامج تحصين ضد AHS في الدول الموبوءة، لكن الـ vaccine مش مسموح بيه في مصر/شمال أفريقيا لأنه live attenuated vaccine، وبيعتبار خطر إنه ينتقل للحيوانات ويسبب المرض (خصوصًا قرب حدود السودان).",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "Viscerotropic virus، arbovirus — Family: Reoviridae، Genus: Orbivirus، Species: AHSV — 9 serotypes و2 sub-strains.",
          "بينمو على T.C (tissue culture)، و ECE (embryonated chicken egg)، و brain of mice. Ether resistant و acid labile.",
          "9 serotypes ← no antigenic cross protection ← لازم polyvalent vaccine.",
          "Arbovirus = arthropod borne virus (Culicoides). على الـ T.C بيدي CPE، وممكن يُحقن intra-cranially في baby mice، وعلى الـ ECE بيعمل death of embryo، وده يُستخدم في الـ identification للـ strains.",
          "Serotyping: عندنا reference strains، وبنعمل serotyping ← matching (neutralization) ← antisera.",
        ],
      },
      {
        headingAr: "History (كما ورد في الملزمة)",
        body: [
          "Endemic in sub-Saharan Africa، وحصلت epizootics في جنوب أفريقيا، والشرق الأوسط، والمغرب والجزائر وإسبانيا والبرتغال، والزردة المستوردة بتعمل reservoir.",
        ],
      },
      {
        headingAr: "Host range & Cycle of infection",
        body: [
          "Horses: acute form (شديدة). Donkeys & mules: mild أو subacute form.",
          "Reservoir hosts: Zebra، Elephants، Dogs — الزردة بتعمل reservoir للفيروس (والكلاب بتظهر عندها العدوى لكن مش بتلعب دور مهم في النقل).",
          "Cycle: Reservoir host (Zebra/Elephant/Dogs) → Culicoides → Horses، Donkeys، Mules.",
          "الـ Culicoides (الهاموش) بياخد blood meal معاه الفيروس، ثم بيقرص حيوان تاني فبتتنقل العدوى.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "AHS is a disease of the vascular endothelium in different organs resulting in different forms of illness: pulmonary (acute)، cardiac (subacute)، و mild.",
          "الفيروس بيصيب الـ living endothelium ويعمل minor damage (بيختلف حسب ضراوة السلالة)، ودرجة الإصابة بتحدد الـ form: لو في الـ lung → pulmonary/acute، ولو في الـ heart → cardiac/subacute، وفيه form بسيط mild.",
        ],
      },
      {
        headingAr: "الأشكال الثلاثة (Forms 3)",
        body: [
          "الـ 3 أشكال بتعتمد على immunity status of the herd: في منطقة موبوءة chronically بتتعرض لسنوات طويلة فبيبقى عندها partial immunity ← subacute، ولو دخلت منطقة جديدة خالص ← acute. والـ mild form ماهي إلا post vaccinal reaction، أو حيوانات مناعتها عالية جدًا فمش بيظهر غير ارتفاع طفيف في درجة الحرارة ليوم أو اتنين.",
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
          "High fever (يسبب viremia).",
          "Non-purulent conjunctivitis.",
          "Dyspnea: الفيروس بيدخل على الـ endothelium على level الـ capillaries ويعمل damage between alveoli والدم ← الدم بيخرج ويتملى الـ lung بالـ fluid ← pulmonary edema ← dyspnea.",
          "Severe coughing.",
          "Nasal discharge profuse and foamy (رغوة من air bubbles في سائل بروتيني، ونازلة من الـ alveoli).",
          "Profuse sweating مصاحب للـ pyrexia، ويدل على حالة سيئة.",
          "Stagger gait terminated by recumbence (الحيوان بيفقد توازنه ومش قادر يقف).",
          "Fatality rate 90%.",
          "تفريق الـ nasal discharge (سؤال متكرر): Strangles ← copious, purulent | Glander (nasal form) ← tinged with blood (blood stained) | AHS ← foamy, profuse.",
        ],
      },
      {
        headingAr: "② Sub-acute / Cardiac form (Dikkopf)",
        body: [
          "شائع في الـ endemic areas، وبعد incubation period طويلة (7–21 يوم).",
          "Fever بتتطور ببطء وتستمر 8–18 يوم.",
          "Edema في منطقة الرأس: supraorbital fossa (بتتفضل مليانة gelatinous material)، والـ eyelids والـ lips، وممكن تمتد للـ shoulder والـ chest.",
          "Oral mucosa becomes bluish (خاصة الـ lower aspect of the tongue) — Blue tongue of horse، نتيجة minor blood vessel damage للـ endothelium.",
          "Mild abdominal pain — مصدره الـ edema في الـ intestine.",
          "Hydropericardium — بتتسمع صوت muffling، وبتتفوق على الـ traumatic pericarditis (اللي بيعمل pericardial friction sounds وبيحصل في الأبقار).",
          "Fatality rate 50% بعد course أسبوعين.",
          "الشرح: الـ minor b.vs of heart هي اللي بتعمل الـ illness، ووظيفة القلب بتضعف ← edema في الأماكن الـ peripheral (supra-orbital fossa، lips، eyelids)، والـ edema هو العرض المميز للـ cardiac form.",
        ],
      },
      {
        headingAr: "③ Horse sickness fever (Mild form)",
        body: [
          "Mild fever lasting 3 أيام؛ Reduced appetite؛ Moderate dyspnea؛ Non-purulent conjunctivitis.",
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
          "Epidemiological features: المرض بيظهر في الصيف مع الـ Culicoides، وبيتكرر في آخر الصيف والخريف.",
          "Clinical picture، Lab diagnosis.",
          "Washed RBCs هو أفضل عينة لعزل الفيروس في T.C أو IC في baby mice، والـ CPE أو الموت متوقع خلال 2–7 أيام في الحالة الموجبة.",
          "الفيروس المعزول يتعرف serologically بـ VN، AGID، IFA، CFT.",
          "طريقة تحضير الـ Washed RBCs (خطوة بخطوة):",
          "1. الفيروس بيتعلق بالـ RBCs، فبنجمع washed RBCs.",
          "2. دم + anticoagulant ← centrifuge ← الـ plasma فوق، ثم الـ Buffy coat، ثم الـ RBCs.",
          "3. نشيل الـ plasma ونعمل غسيل بالـ phosphate buffer saline، ويتكرر 3 مرات للتخلص من الـ plasma.",
          "4. أخيرًا نحل الـ washed RBCs في saline.",
          "لو الدم اتحفظ فترة طويلة الفيروس بيتهد/بيتحلل. ولو زرعنا الفيروس في الـ ECE ← بيقتل الجنين خلال 5–7 أيام (وده أسرع)؛ وأحيانًا الـ IC في baby mice ← بيموت خلال 5–7 أيام.",
          "Identification: عندنا reference antisera من 1 إلى 9؛ بنحضن الفيروس مع الـ antisera ← لو الـ CPE اتوقف يبقى ده الـ specific type. أو بالـ ECE (الجنين بيتوقف عن الحركة) أو brain of mice.",
          "الاختبارات: CFT — IFA — AGID — VN (Virus neutralization).",
        ],
      },
      {
        headingAr: "Treatment",
        body: [
          "دا فيروس مفيش علاج. لكن careful nursing، management، و symptomatic TT مش بدون قيمة (فيتامينات ودعم للحفاظ على الحيوان)، والـ prognosis bad.",
        ],
      },
      {
        headingAr: "Control",
        body: [
          "1. Quarantine — ومنع الـ reservoir host من أي حاجة بره.",
          "2. Insect control — مكافحة الـ Culicoides بأي طريقة ممكنة.",
          "3. Vaccination — للمناطق الحدودية (الحيوانات فيها immunized)، والفيروس بيقل في فترة معينة، لحفظ البلد من دخول الفيروس. Polyvalent vaccine لأن فيه 9 serotypes ومفيش cross protection. Age 3–4 شهور ثم annual revaccination.",
        ],
      },
    ],
    examPoints: [
      "1. AHS: viscerotropic virus، different serotypes، transmission by Culicoides، وبيأثر على endothelial lining of minor b.vs.",
      "2. الـ 3 أشكال وأسماءها الألمانية في الـ horse: Dunkopf (pulmonary/acute)، Dikkopf (cardiac/subacute)، horse sickness fever (mild).",
      "3. الـ FR: acute 90% — subacute 50% — mild بسيط.",
      "4. تفريق الـ nasal discharge: AHS foamy profuse، Strangles copious purulent، Glander blood stained.",
      "5. Supraorbital fossa edema = علامة مميزة للـ cardiac form؛ و blue tongue of horse من نقص الأكسجين/تلف الأوعية.",
      "6. Washed RBCs = أفضل عينة للعزل، وطريقة تحضيرها بالتفصيل.",
      "7. اختبارات التعريف: CFT، IFA، AGID، VN؛ وأهمية الـ ECE والـ IC في baby mice.",
      "8. ليه الـ vaccine polyvalent؟ (9 serotypes بلا cross protection).",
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
          "Def: مرض acute highly contagious، بيصيب الـ horses والـ mules والـ donkeys. سببه virus، وبيتميز بـ mild fever و severe persistent cough.",
          "بينتشر بسرعة عالية جدًا بين الخيول والحمير، وباقي الأنواع قليلة.",
          "اتسجل في مصر سنة 1987، وأعداد كبيرة من الإصابات في المزارع، والـ outbreak بيعمل خسائر اقتصادية كبيرة. والمرض بيوقف الحياة الرياضية، وممكن يتنقل لخيول/ماشية تانية.",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "Orthomyxovirus — Type A، وفيه نوعان antigenically distinct:",
          "1. A equi 1 ← H7N7.",
          "2. A equi 2 ← H3N8 (H = Haemagglutinin، N = Neuraminidase).",
          "التسمية حسب منظمة الصحة العالمية بالترتيب: type / host / رقم العزلة / البلد / السنة / نوع الـ antigenic. مثال: A/equi/1/Prague/1956 و A/equi/2/Miami/1963.",
          "الفيروس بينمو على ECE، وممكن يتأقلم على T.C.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "Occurrence: world wide distribution؛ major outbreaks في أوروبا 1961، وإنجلترا وأمريكا 1963.",
          "انتشار المرض مرتبط بـ movement of horses بين الدول في الـ racing والـ showing.",
          "مفيش Carrier في الـ EI — الانتشار سببه حركة الحيوانات.",
          "Source & M.O.I: من الحيوان المصاب بـ aerosol infection. الفيروس في الـ aerosol بيعيش 24–36 ساعة، والحيوان المصاب يفضل infective 3–8 أيام (خصوصًا في الـ dampy stable).",
          "Age: كل الأعمار ممكن تتأثر، لكن معظم الحالات أقل من سنتين، والصورة أخطر في الأعمار أقل من 6 شهور.",
          "Seasonality: معظم الحالات في الصيف — بسبب زيادة حركة الخيل والعروض والـ racing.",
          "Economic importance: المرض نفسه مش خطير، لكنه بيتعارض مع training programs والـ racing industry. الـ FR قليلة جدًا ومحصورة في الأعمار الصغيرة، والـ serotype equi 2 بيعمل viral pneumonia.",
          "المعادلة: no training ← no racing and no showing = economic losses.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "1. الفيروس بيتنشق (inhaled) وبيتضاعف في epithelium of upper respiratory tract ← erythema، edema، و focal removal of cilia.",
          "2. الفيروس بيدخل الخلية (attachment على receptors) وبيتضاعف، والخلية بتتكسر ← erythema + edema + nasal discharge.",
          "3. Mild short viremia ← ارتفاع درجة الحرارة.",
          "4. 2nd bacterial infection ممكن تحصل وبتعقد الصورة (زيادة شدتها).",
          "5. كل الحالات بتشفى في خلال 3 أيام (mild cases) ما عدا اللي فيها secondary infection.",
        ],
      },
      {
        headingAr: "Clinical signs",
        body: [
          "Fever بعد I.P. 2–3 أيام.",
          "Cough: dry في الأول (بسبب erythema و edema في الـ upper resp. t) ثم moist؛ بيبدأ بعد الـ pyrexia ويستمر 3 أسابيع؛ وممكن يتحفز بـ compression على الـ upper respiratory tract.",
          "Nasal discharge — serous.",
          "Anorexia and depression.",
          "مع التعرض لـ stress ← severe bronchitis و pneumonia مع edema of the legs.",
        ],
      },
      {
        headingAr: "Diagnosis",
        body: [
          "Epidemiological features + Clinical picture + Lab diagnosis.",
          "Deep nasal swab هو أفضل عينة لعزل الفيروس في الـ allantoic cavity، ثم التعريف بـ HI test (Haemagglutinin inhibition) مع reference antisera.",
          "Serological test: لأن الحيوان ما بيموتش في الـ EI فمش بنعتمد على الـ isolation فقط؛ بنقيس الـ antibody ونعمل seroconversion: عينة دم في الـ convalescent period مع fold increase 4 على الأقل في الـ titre مقارنة بالعينة الأولى. (ولو الحيوان محصن ← الفرق بيبقى بسيط.)",
          "أهمية الـ Incubation Period في التشخيص: EI ← 2–3 أيام، Strangles ← أسبوعان. وده اللي بيدي الـ diagnostic value وبيخلي اكتشاف الـ index case سريع، والحيوانات اللي اتحركت من مكان لمكان بتبقى مصدر العدوى.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "1. Isolation of the infected animals — بمسافة لا تقل عن 25 متر عن الحيوانات السليمة (الفيروس ما بيمشيش مع الـ aerosol مسافة كبيرة).",
          "2. Disinfection of the vehicles اللي بتتداول الخيل، وكذلك قبل دخول الخيول للمزرعة.",
          "3. Quarantine للحيوانات الجديدة قبل الاختلاط.",
          "4. Vaccination: Bivalent inactivated vaccine — bivalent لأن فيه 2 types غير مرتبطين antigenically.",
          "جدول التحصين: Age of vaccination 6 شهور (البرنامج في الـ foal بيعتمد على الـ maternal immunity من اللبأ/السرسوب).",
          "2 doses بفاصل 21 يوم ← Booster بعد 6 شهور ← ثم جرعة سنوية.",
          "لو الجدول اتكسر/اتأخر ← لازم يبدأ من الأول (initial + booster + 6m + annual).",
          "ليه الـ inactivated + booster؟ لأن أثر المناعة محدود؛ الـ initial + booster dose بيخلّي عندنا memory cells، ولو الحيوان اتعرض للـ Ag تاني بتفرز كمية كبيرة من الـ Ab تكفي لتحييد الفيروس. وكل اللقاحات الـ inactivated بتحتاج booster.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "1. Complete rest — أساسي زي في الـ strangles، وبيمنع حدوث مضاعفات.",
          "2. Stress-free stall — لأن الإجهاد بيزود شدة المرض.",
          "3. Vit-C — antioxidant effect، ويحافظ على الأغشية سليمة (form integrity).",
          "4. Broad spectrum antibiotics — لمنع الـ 2nd bacterial infection.",
          "5. Analgesic / antipyretic — لخفض الحرارة.",
        ],
      },
    ],
    examPoints: [
      "التعريف: acute highly contagious، virus، mild fever + severe persistent cough.",
      "الـ 2 serotypes: A equi 1 (H7N7) و A equi 2 (H3N8)، وتفسير التسمية A/equi/1/Prague/1956.",
      "الـ I.P. 2–3 أيام مقابل Strangles أسبوعان.",
      "تفريق الـ nasal discharge: EI serous | Strangles copious purulent | Glander blood stained | AHS foamy profuse.",
      "ليه مفيش Carrier في الـ EI؟ لأن الانتشار aerosol.",
      "أفضل عينة: deep nasal swab ← allantoic cavity ← HI test؛ والـ seroconversion 4-fold.",
      "التحصين: bivalent inactivated، 6 شهور، جرعتان بفاصل 21 يوم، booster بعد 6 شهور، سنوي، ولو الجدول اتكسر يبدأ من الأول.",
      "العزل بمسافة 25 متر؛ والـ management (rest، stress-free، Vit-C، antibiotics، antipyretic).",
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
          "Def: مرض infectious بيصيب الـ equine، سببه virus، وبيتميز بـ resp. signs و abortion — والـ abortion نتيجة specific lesions في الـ small arteries.",
          "الفيروس بيعمل lesions في الـ small arteries ← edema، وأعراض تنفسية، وفي الـ pregnant mare بيحصل abortion.",
        ],
      },
      {
        headingAr: "The organism",
        body: [
          "Etiology: Arterivirus — Family: Togaviridae. الفيروس لا ينمو على ECE ولا في حيوانات التجارب، لكن يمكن attenuation على T.C.",
          "يقاوم الـ Freezing ولا يقاوم الـ heat، وفيه antigenic type واحد.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "S.O.I: Infected horses + Carrier stallions. الـ carrier state في الـ seminal vesicle والـ venereal transmission هي اللي بتعمل انتقال العدوى، وفيها بيحصل abortion.",
          "M.O.I: Respiratory route و Venereal route.",
          "Morbidity rate: 70–90%. Fatality rate منخفض جدًا ما عدا في الـ young foals. Abortion rate: 50%. I.P: 3–14 يوم.",
          "حساب الخسارة: لو عندك 100 pregnant mares وحيوان مصاب ← 50% abortion = 50 جنين = خسائر اقتصادية كبيرة.",
        ],
      },
      {
        headingAr: "Shedding & Transmission",
        body: [
          "الـ Infected animal بي shed الفيروس في:",
          "- Nasal discharge",
          "- Vaginal secretion",
          "- Urine",
          "- Aborted material",
          "والانتقال عن طريق الـ Inhalation.",
        ],
      },
      {
        headingAr: "Pathogenesis",
        body: [
          "Infection ← inhalation ← invasion of pulmonary macrophage ← Bronchial L.n. ← Viremia / viral septicemia ← specific lesions in small arteries.",
          "والـ lesions بتختلف حسب العضو المصاب:",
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
          "Fever، depression and anorexia.",
          "Conjunctivitis with watery ocular discharge ← Infectious Cellulitis / Pink eye.",
          "Rhinitis with watery nasal discharge.",
          "Edema: peri-orbital، في الأرجل، في الـ ventral abdominal wall، في الـ lung (← resp. distress)، وفي الـ intestine (← colic with diarrhea).",
          "Abortion بنسبة 50%، وبيحصل بعد الأعراض التنفسية.",
        ],
      },
      {
        headingAr: "P.M",
        body: [
          "Degeneration of small arteries in all organs؛ Congestion of visceral organs and L.n؛ S/C edema؛ والـ Thoracic and abdominal cavities قد تحتوي على سوائل (gross + histopathology).",
        ],
      },
      {
        headingAr: "Diagnosis",
        body: [
          "Lab: Virus isolation على T.C، Serology، Histopathology + Clinical picture.",
          "أهم حاجة في الـ histopathology: تشوف الـ damage في الـ small arteries، ولازم preservation للأعضاء المصابة بـ Formalin.",
          "Samples — Alive: citrated blood، nasal swabs، ocular swabs. Dead: L.n والـ respiratory tract، والـ aborted material ← inoculation في T.C ثم التعريف بـ VNT.",
          "Serology: Paired serum samples ← seroconversion — زيادة 4-fold في الـ titre دليل infection؛ والزيادة البسيطة بسبب الـ vaccination.",
        ],
      },
      {
        headingAr: "Treatment",
        body: [
          "No specific TT، لكن يُعطى antibiotic لمنع الـ 2nd infection.",
          "- Isolation of the infected animals",
          "- Laxative food",
          "- كمية ثابتة من مياه الشرب",
          "- Complete rest",
          "- Supportive TT (Vit. A / Vit. C)",
        ],
      },
      {
        headingAr: "Prevention",
        body: [
          "1. Isolation of the infected animals + Quarantine.",
          "2. كل الـ stallions في أول موسم يجب فحصها للـ carrier state.",
          "3. Carrier stallions تتزاوج فقط مع أفراس sero-positive (عندها مناعة أو محصّنة).",
          "4. Vaccination: attenuated T.C vaccine — العمر: 6 شهور (foals من أمهات محصّنة) و6 أسابيع (foals من أمهات غير محصّنة)؛ re-vaccination سنويًا؛ contra-indicated في الـ pregnant mares والـ foals أقل من 6 أسابيع.",
          "ليه ممنوع في الحوامل؟ لأن اللقاح ممكن يعمل abortion؛ ولأن الـ mortalities عالية في الـ foals الصغيرة.",
        ],
      },
    ],
    examPoints: [
      "Def + إن الأساس هو lesions في الـ small arteries (وده اللي بيميز الـ EVA).",
      "Arterivirus / Togaviridae؛ لا ينمو على ECE؛ antigenic type واحد؛ resist freezing not heat.",
      "الـ 2 طرق للعدوى: respiratory و venereal (carrier stallion / seminal vesicle).",
      "الأرقام: I.P. 3–14 يوم، abortion 50%، morbidity 70–90%، والـ FR منخفض ما عدا young foals.",
      "Pathogenesis: inhalation ← pulmonary macrophage ← bronchial L.n. ← viremia ← small arteries (intestine/lung/uterus).",
      "Pink eye + edema في peri-orbital و ventral abdominal wall.",
      "الـ 6: attenuated vaccination، 6 شهور / 6 أسابيع، سنوي، وممنوع في الحوامل.",
      "الفحل الـ carrier يتزاوج فقط مع أفراس sero-positive.",
    ],
  },
  {
    slug: "evr",
    courseSlug: "horse-diseases",
    order: 9,
    lectureAr: "المحاضرة 7",
    titleAr: "التهاب الأنف والرئة الفيروسي في الخيل",
    titleEn: "Equine Viral Rhinopneumonitis (EVR)",
    sourcePages: "صفحة 37",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "It is an acute febrile contagious disease affecting equine. Caused by virus. Characterized",
          "by: Resp. signs — Neonatal deaths — Abortion — Neurological signs.",
          "الأمراض التنفسية في الخيل (من الملزمة Strangles • Glanders • AHS • EI • EVA • EVR:) — وكلها بتأثر على ال training وال showing وال. racing",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "EHV-4. و EHV-1: — نوعان Equine herpes virus (EHV) الفيروس بينمو على ECE، T. C، و hamster (حيوان تجارب.)",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "في مزارع التربية:(breeding farms)الأعراض التنفسية محصورة في ال young foals، وال abortion في الأفراس.",
          "Ingestion. و S.O. I: diseased animals + carrier animals. M.O. I: Inhalation",
          "Abortion. rate: 90% أهم حاجة في الأمراض التنفسية Economic importance: interference with training programs abortion 90%، neonatal deaths.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "nasal discharge، uterine discharge، fetal membrane، aborted: في Diseased / Carrier → shedding mucous membrane of respiratory tract → Rhinitis → يوم feti → inhalation/ingestion → I.P. 2–20 :→ / Resp. signs → Viremia",
          "Clinical signs",
          "Respiratory form ①",
          "Fever؛ Conjunctivitis؛ Coughing؛ Serous nasal discharge؛. Slight enlargement of L. n. of throat",
          "Course 3–5 أيام (المرض نفسه بيقعد 3–1 أسابيع.)",
          "Abortion بدون premonitory signs (من غير علامات إنذارية) — وده اللي بيميزه عن ال. EVA",
          "Outbreak of abortion بنسبة%90، وبيحصل 4–1 شهور بعد الأعراض التنفسية.",
          "Neonatal septicemia ③ بعض ال foals المصابة in utero بتظهر عليها severe mental depression:، resp. signs، والموت خلال 3 أيام.",
          "Paralytic syndrome ④ ممكن يستمر عدة أسابيع course؛ وال Recumbence and death؛ Paresis؛ Slight to severe ataxia.",
          "Congestion. of respiratory tract and lungs",
          "Aborted fetus: severe pulmonary congestion، focal hepatic necrosis، intranuclear acidophilic ودي أهم حاجة في ال alveolar and bronchial epithelium في ال inclusion bodies (IB) histopathology.",
          "Encephalomyelopathy.",
        ],
        table: {
          head: ["المكان", "النتيجة"],
          rows: [
            ["Lung", "Resp. signs"],
            ["Nervous tissue", "Paralysis & neurological signs"],
            ["(placenta، in utero )عبر ال Feto-maternal junction", "Abortion / Still birth / Neonatal septicemia"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          ":aborted fetus + Lab في ال Clinical picture + P.M. lesions",
          "Virus. isolation on T. C",
          "Ab في ال fold-4 وزيادة، seroconversion →(بينهم أسبوعان paired serum samples 2)عينتان:Serology titre = infected.",
          "alveolar and bronchial epithelium في ال Histopathology: intranuclear acidophilic IB.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "ومياه شرب ثابتة؛ laxative food؛ isolation؛ 2nd infection لمنع ال antibiotic لكن، No specific TT supportive treatment؛ complete rest.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Vaccination.؛ Hygienic measures / disinfection؛ Quarantine؛ Isolation of the infected animals اللقاحات live (attenuated): و inactivated — الاتنين متوفرين.",
          "التحصين بيدي short term protection — لأن ال Herpes ما بيعملش long standing immunity (بيفضل كامن/معطل في الجسم.) ي عطى عند 4–3 شهور من العمر، ويتكرر كل 4–3 شهور.",
          "Inactivated. vaccine is recommended in pregnant mares جدول المقارنة EVA: مقابل EVR (من الملزمة — مهم)",
        ],
        table: {
          head: ["وجه المقارنة", "EVA", "EVR"],
          rows: [
            ["Abortion rate", "50%", "90%"],
            ["/ Onset التوقيت", "Abortion بعد الأعراض التنفسية", "Abortion بعد 3–2 شهور (و 4–1 شهور حسب الصفحة)"],
            ["علامات إنذارية قبل الإجهاض", "", "بدون premonitory signs"],
            ["الفيروس", "Arterivirus (Togaviridae)", "Herpes virus (EHV-1، EHV-4)"],
            ["النمو على ECE", "لا ينمو", "ينمو (وكذلك)hamster"],
          ],
        },
      },
    ],
    examPoints: [
      "resp. signs، neonatal deaths، abortion، neurological(مميزات Def: acute febrile contagious + 4.1 )signs.",
      "hamster و ECE و T. C؛ ينمو على EHV-4 و EHV-1.2.",
      "(نتائج 3)Pathogenesis: viremia → lung / nervous tissue / feto-maternal junction.3.",
      "respiratory، abortion، neonatal septicemia، paralytic syndrome: صور الإكلينيكية 4 ال.4.",
      "aborted fetus = العلامة المميزة في ال intranuclear acidophilic inclusion bodies ال.5.",
      "6 الفرق عن EVA: 90% مقابل%50، وال abortion بدون علامات إنذارية، وبيحصل 4–1 شهور بعد الأعراض..",
      "(long standing immunity مابيعملش Herpes)شهور؟ 4–3 وكل short term ليه التحصين.7.",
      "pregnant mares هو الموصى به في ال Inactivated vaccine.8.",
    ],
  },
  {
    slug: "equine-encephalomyelitis",
    courseSlug: "horse-diseases",
    order: 10,
    lectureAr: "المحاضرة 8",
    titleAr: "التهاب المخ والنخاع في الخيل",
    titleEn: "Equine Encephalomyelitis",
    sourcePages: "صفحة 41",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "Equine Infectious Anemia ③ Moldy corn disease",
          "Equine Encephalomyelitis (EEM) ①",
          "Def. It is an infectious disease affecting equine, caused by virus, transmitted by mosquitoes وبيتميز ب deranged consciousness، mild fever و locomotor disturbance تنتهي ب paralysis and death.",
          "المرض موجود في مصر وبيظهر في صورة حالات. West Nile كانت بتتسمى في الماضي moldy corn disease / mycotoxicosis — وال Fusarium بيعمل equine encephalomalacia (وده مرض تاني بيشتبه بيه — شوف آخر المحاضرة.)",
          "The organism 3 وله، EEV = Equine Encephalomyelitis Virus — Family: Togaviridae، Genus: Alpha virus",
          "serotypes: EEE (Eastern)، WEE (Western)، VEE (Venezuelan).",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "Occurrence: EEE → شرق نهر Mississippi؛ WEE → غربه وكندا؛ VEE → شمال أمريكا الجنوبية (أمريكا الوسطى والجنوبية.) cold blooded animals (Crocodile، snakes، amphibians) وبعض S.O. I: Swamp birds.",
          "الخيل مش مصدر العدوى: الفيروس ما بينتقلش من الخيل للخيل، والخيل بيتصاب by the way = Accidental (عرضي)؛ ال reservoir هو الطيور المائية والزواحف، والفيروس بيتضاعف في ال. swamp mosquitoes الناقل البيولوجي M.O. I: mainly by mosquitoes.",
          ":Morbidity حوالي%20 وتختلف حسب الظروف المناخية وعدد ال. mosquitoes",
          "WEE. = 20–30%؛ Fatality: EEE & VEE = 40–80%",
          "Zoonotic importance ✓ (العدوى ممكن تتنقل للإنسان والقردة.) دورة الانتقال (كمار سمت في الملزمة Swamp birds & cold blooded animals → mosquitoes → Man / Horses /:) لو دخلت البيئة mosquito وال، wildlife والدورة بتفضل قائمة في ال. Monkeys → other birds → swamp mosquitoes المستأنسة بتنقل الفيروس للخيل والإنسان والقردة بالصدفة.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Viremia →(أسابيع 1–3)incubation period خلال ال Infection → extensive proliferation in the blood →:",
          "① Fever، depression، anorexia.",
          "② CNS → damage of neurons → nervous signs.",
          "Clinical signs (viremia)بسبب ال Fever، depression and anorexia.",
          "transient excitement،،مع تشنجات Early nervous signs: hypersensitivity to touch and sound tremors in muscles of the shoulders، restlessness، walking blindly in a circle، severe mental depression.",
          "ثم. Stage of Paralysis",
          "حول infiltration of lymphocytes(brain: Perivascular cuffing لل No gross lesions. Histopathology أوعية ال)meninges، cerebral hemorrhage، liquefactive necrosis، damage of neurons — وكلها gross مش microscopic.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Serology: HI، CFT،؛ Clinical picture + Lab: virus isolation (blood، CSF، brain tissues) into mice",
          "VNT؛. Histopathology turning of و ample bedding(supportive TT و nursing و complete rest لكن، No specific treatment )the recumbent animal.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "وتتكرر سنوي ا؛، أيام 10 جرعتان بفاصل، Vaccination: inactivated vaccine؛ Quarantine؛ Insect control العمر 3: شهور لو الأم غير محص نة، و 6 شهور لو الأم محص نة.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "eia",
    courseSlug: "horse-diseases",
    order: 11,
    lectureAr: "المحاضرة 8",
    titleAr: "أنيميا الخيل المعدية",
    titleEn: "Equine Infectious Anemia (EIA)",
    sourcePages: "صفحة 43",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "اسم آخر Swamp fever: —س مي كده لأنه بيعمل أنيميا، وال swamp fever من الأماكن اللي فيها مياه ومستنقعات.",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It is an acute, subacute or chronic infectious disease affecting equine. Caused by virus and characterized by long relapsing illness.",
          "فيه. forms: Acute / Sub-acute / Chronic 3 و Infectious not contagious (محتاج وسيلة/عامل مساعد مش انتقال مباشر — زي ال AIDS اللي هو.)immunodeficiency بينمو على. HIV — قريب من The organism: Family Retroviridae، Genus Lentivirus، SPP: EIA",
          "TC، و capable of antigenic drift AIDS، والفيروس بيستمر لفترة طويلة 18 سنة.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "(أهم في نشر العدوى carrier)وال S.O. I: diseased animals + carrier animals.",
          "M.O. I.: Flies and mosquitoes، IU (intra-uterine)، milk to foals، instruments كل السلالات والأعمار susceptible، لكن underfed و parasitized أكثر عرضة.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Ag presenting(→ تحطيم الفيروس وعرض مكوناته Primary entry and infection of macrophages.1 )cell.",
          "circulation في ال Ag-Ab complexes → تكون antigenic ضد المكونات ال Production of antibodies.2.",
          "3 ال Ag-Ab reaction بتعمل fragility لل RBCs مع hemolysis → أنيميا — مع إن الفيروس نفسه مش جوه ال.",
          "RBCs، والأعراض مرتبطة بال. Ag-Ab complex جديد → ال antigenic drift → variant... لكن الفيروس بيعمل virus replication لل restraining بت Ab ال.4",
          "Ab القديمة مابقتش توقف الفيروس new cycle → و new clinical episode = النوبات المتكررة.",
          "5 ال Ag-Ab complex بتترسب على ال RBCs وال glomeruli وأماكن مختلفة..",
          "Clinical signs",
          "Petechiation. of mucosa؛ Severe anemia؛ Depression؛ Intermittent fever ال acute form بيستمر 5–3 أيام وينتهي بالموت أو يتحول ل subacute؛ وال relapse بيحصل بعد 2–1 أسبوع أو 2–1 شهر.",
          "+ thrombocytopenia: والنزيف مرتبط بالأنيميا. Liver، Spleen، Kidney في Petechial hemorrhage نقص. clotting factors",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Lab: hematology، virus isolation on TC، Serology: غير مميزة؛/ صعبة clinical picture ال:Diagnosis cELISA و AGID.",
          "blood transfusion & fluid؛ 2nd infection لمنع ال antibiotics لكن، TT: no specific treatment therapy؛. supportive TT antigenic drift بسبب ال vaccine؛ لا يوجد disinfection of needles؛ Prevention: Insect control.",
        ],
      },
    ],
    examPoints: [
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
          "Moldy. corn disease = Equine encephalomalacia → mycotoxicosis by Fusarium mycotoxin مع الأكل لامتصاص ال Charcoal:",
          "① Avoid feeding of corn meninges ال inflammation.",
          "② لو الذرة متعفنة Prevention.",
          "③ لتقليل Fluid therapy.",
          "④ Dexamethasone.",
          "الحيوان بيبقى واقف standing position ويمشي في دواير ويموت واقف",
        ],
      },
    ],
    examPoints: [
      "WEE 20– و FR: EEE&VEE 40–80% و، وتوزيعها الجغرافي EEM: 3 serotypes (EEE/WEE/VEE).1 30%.",
      "2 ليه الخيل accidental host« »؟ وال reservoir هو الطيور المائية والزواحف..",
      "Histopathology: perivascular cuffing، damage of neurons، liquefactive necrosis، cerebral.3 no gross lesions (و hemorrhage.",
      "على ال Ag-Ab complex والأنيميا سببها، سنة EIA = Retroviridae/Lentivirus، antigenic drift، 18.4",
      "RBCs.",
      "cELISA و AGID؛ والتشخيص antigenic drift بسبب ال vaccine مفيش:EIA.5.",
      "charcoal + dexamethasone والعلاج، Moldy corn = Fusarium → equine encephalomalacia.6.",
    ],
  },
  {
    slug: "strongylosis",
    courseSlug: "horse-diseases",
    order: 13,
    lectureAr: "المحاضرة 9 — Lec 10 part 1",
    titleAr: "السترونجيلس",
    titleEn: "Strongylosis",
    sourcePages: "صفحة 46",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "It's the most important parasitic disease of equine. It is caused by adult and larval stages of large and small Strongyles.",
          "ال Strongyles عائلة كبيرة فيها small & large، وخد بالك إن ال larva وال adult الاتنين بيعملوا المرض.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "S. edentatus، S. equinus، Triodontophorus spp.،،(larva)الأهم — ال Strongylus vulgaris",
          "Trichonema. spp",
          "Life cycle large intestine & colon → eggs in feces → Oral embryonated egg في ال Adult.1.",
          "Molt.: L1 → L2 → L3 (infective stage on grasses) → ingestion → large intestine.2 بتخترق الجدار L3؛ وال iliac artery و، وفروعه Cranial mesenteric artery في Migration.3.",
          "4 ال larva بتقعد في الشريان حوالي شهرين 2m وتتكون بؤرة/جيب، ثم تتغذى وتتحول..",
          "L4. → serous mm. of intestine → nodules → lumen of large intestine.5 (وبعدها بترجع لل Migration of S. equinus: portal circulation → liver → large intestine → hepatorenal ligament ). L. I وال:. P. M ال larvae موجودة في ال. ligament.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "ال: لاحظ. بتاعه origin عند ال verminous aneurysm في ال partial occlusion بسبب ال:Parasitic colic large في ال adult وال، iliac artery أو mesenteric في ال larva لكن ال، fecal matter في ال eggs intestine.",
          "Clinical signs ؛ rectal exam بال Verminous aneurysm؛ Anemia (ريحة كريهة جد ا)؛ Diarrhea with offensive odor",
          "Atrophy of؛ Lameness؛ Reduced appetite؛ Colic؛ Rough coat؛ Poor condition / emaciated thighs.",
        ],
        table: {
          head: ["الآلية", "الشرح والنتيجة"],
          rows: [
            ["Thromboarteritis ①", "ال larva قعدت في الشريان 2m وعملت thrombus، وبهجرتها بتعمل damage of tunica intima"],
            ["Verminous aneurysm ②", "تمزق ال larva للجدار thrombus + بيقلل قطر الشريان dilatation = aneurysm →؛ وبيتحس ك pulsating swelling في ال rectal exam"],
            ["Embolism with ③", "ال thrombus بيبقى emboli بتتنقل لشرايين صغيرة infarction → في الأوعية اللي بتغذي"],
            ["infarction", "جدار الأمعاء Severe colic →"],
            ["Partial occlusion of ④", "occlusion جزئي Verminous lameness → في الأرجل الخلفية: العضلة بتشتغل over"],
            ["iliac artery", "( )بيمشي وبعدين يتعب muscle fatigue → lameness → بيقل O2 وال working"],
            ["Blood sucking ⑤", "ال adult بيمتص الدم Anemia →"],
            ["Enteritis ⑥", "نتيجة تغذية وتكسير ال Strongylus"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "Rectal. exam → verminous aneurysm؛ Parasitological exam → eggs؛ Clinical picture ملاحظة: ال eggs بتتشابه بين الأنواع، وال adult في ال. large intestine",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "Mebendazole. 5–10 mg/kg oral؛ Thiabendazole 66 mg/kg oral؛ Ivermectin 0.2 mg/kg oral",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "As. in parasitic gastroenteritis",
          "Case (من الملزمة foal:) عمره 18 شهر دخل العيادة بحالة عامة سيئة و fits of colic، والفحص بي ن lameness بيزيد شدته مع المجهود. التشخيص المتوقع؟. Strongylosis →",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "habronemiasis",
    courseSlug: "horse-diseases",
    order: 14,
    lectureAr: "تكملة المحاضرة 9",
    titleAr: "الهابرونيميازس والديدان المعوية والبوتس والدورين",
    titleEn: "Habronemiasis, Horse bots, Dourine",
    sourcePages: "صفحة 48",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "Bots ④ Dourine",
          "Habronemiasis — Summer Sore ②",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's an infectious disease affecting equine. Caused by Habronema spp.، characterized by granulomatous lesions in the skin و mild gastritis.",
          "Etiology.: H. musca، H. microstoma، H. megastoma",
          "Life. cycle of the fly: egg → larvae → pupa → fly flies (ال Life cycle of Habronema: Adult in stomach → eggs hatch in intestine → L1 → feces بتتغذى عليها larva of fly (L1) → adult fly carrying L3 in mouth parts → deposition →) على eye / wound / mouth.",
          "إزاي بتتحول ل Summer Sore؟",
          "لو ال adult fly حطت ال L3 حول الفم/الشفتين Gastric habronemiasis → (الدورة الطبيعية للطفيلي بتكمل poor condition:، colic،.)nematode → stomach → catarrhal gastritis → inappetance لكن لو ال deposition حصل على wound exudate أو ocular discharge → Cutaneous أو Ophthalmic",
          "Habronemiasis؛ وال L3 بتفضل تعمل irritation في الجلد/العين، والدورة ما بتكملش في ال. stomach في العين medial canthus → severe inflammatory granuloma — no tendency to heal:، ولو اتشالت بترجع تاني بسبب استمرار deposition ال L3 → وده اللي بيخليها. Summer Sore",
          "L3. لل fly → deposition → بيجذب ال limb → exudate في ال Wound",
          "Clinical signs",
        ],
        table: {
          head: ["النوع", "الأعراض"],
          rows: [
            ["Gastric", "Poor condition، Rough coat، Colic، Reduced appetite"],
            ["Cutaneous", "withers — no tendency to heal و leg، head في ال Granulomatous lesions"],
            ["Conjunctival", "watery ocular discharge — not responding to ophthalmic مع Conjunctivitis"],
            ["(Ophthalmic)", "therapy"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "Diagnosis.: clinical picture، seasonal incidence، skin biopsy surgical interference، Trichlorphon 40 mg/kg، Treatment: Ivermectin 0.2 mg/kg (Equivil) granulomatous lesion لتقليل ال local antibiotic + corticosteroid.",
          "(fly)لتقليل ال Prevention: control of flies، treatment of wounds، disposal of manure.",
          "Horse Bots — Gastrophilus larvae infestation ③",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's a parasitic disease of equine caused by Gastrophilus larvae، characterized by poor frequent attacks of colic و condition.",
          "Etiology.: G. nasalis، G. haemorrhoidalis، G. intestinalis :Cycle of infection ال fly الكبيرة بتقعد حوالي 5 أسابيع ك fly وبتطير، وبتضع ال eggs على forearm بتاع الحيوان licking → enhancement of hatching → (و egg → hatch → larvae → →)m. m. stomatitis stomach (wall spinated segmented).",
          "ال larvae بتقعد حوالي 10 شهور في ال perforation of، severe gastritis، stomach → irritation stomach، severe peritonitis.",
          "ال larva بتنزل مع ال feces، لونها أحمر/بني، segmented، حوالي cm 2، وأوقات بتنزل من البوز/مع ال vomiting.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "كتير larvae (وجود Pathogenesis: Stomatitis • Gastritis • Perforation • Interference with digestion بيقلل ال digestion ميكانيكي ا.) ؛ وممكن Cl. findings: Poor condition، Poor appetite، Mild colic، Decrease in the ability of work stomach ال perforation بسبب death.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Presence. of eggs on hair (shoulder / forearm).1",
          "Presence. of larvae in feces.2",
          "Presence. of larvae in the stomach during P. M.3 تنبيه من الملزمة (غلط شائع:) ال Bot مش cestoda ولا trematoda — هي larva of fly بتقعد في ال stomach.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "→ غير مناسب للخيول Treatment: Ivermectin 0.2 mg/kg oral (Equivil). NB: injectable Ivomec",
          "periodical؛ faecal control؛ control of larvae by treatment؛ Control: control of flies by repellent medication.",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's a venereal disease of equine. Caused by Trypanosoma equiperdum. Characterized by:",
          "genital edema — dermal plaques — terminal paralysis.",
          "free و T. evansi — undulating membrane مشابه ل/ مش متميز Morphology: T. equiperdum flagellum.",
          "ال T. equiperdum مش بيفضل في الدم، إنما في. tissue fluid",
          "Dourine. و EVA: في الخيل venereal الأمراض ال:N. B :Occurrence اتشال من أوروبا وأمريكا الشمالية، لكن لسه موجود في بعض مناطق أفريقيا وآسيا وأمريكا الجنوبية. Transmission: by coitus.",
          "Clinical signs في الأنثى والذكر Mucoid vaginal and urethral discharge.",
          "Recurrent. fever scrotum في edema (♀)؛ و abdominal wall — وممكن يمتد لل udder و Edema in the genitalia، vulva و prepuce — وممكن يمتد لل.(♂)abdominal wall flank في منطقة ال ulcerative plaques و Ulceration of the genital mucosa.",
          "(terminal paralysis)ال Invasion to CNS → nervous signs: incoordination، ataxia، paralysis.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "لكن blood film (ممكن في detection of the protozoan difficult؛ Diagnosis: clinical picture، CFT صعب يظهر.) anaphylaxis — مع الحرص من ال Diminazene aceturate و Treatment: Quinapyramine sulphate in equines.",
          "control of؛ elimination of mares و castration of stallion؛ Control: detection of infected animal breeding.",
        ],
      },
    ],
    examPoints: [
      "thromboarteritis → aneurysm →(بالترتيب pathogenesis آليات لل 6 ال:Strongylosis.1 )embolism/infarction → partial occlusion iliac → bl. sucking → enteritis.",
      "(عند المجهود partial occlusion + muscle fatigue)بتحصل؟ verminous lameness ليه ال.2.",
      "pulsating swelling ك rectal exam بتتحس بال verminous aneurysm ال.3.",
      "Ivermectin. 0.2 mg/kg، Thiabendazole 66 mg/kg، Mebendazole 5–10 mg/kg: الجرعات.4 » وال no tendency to heal«(وعلامة gastric / cutaneous / conjunctival)صور 3 ال:Habronema.5 medial canthus.",
      "Bots. (eggs on hair، larvae in feces، larvae in stomach at PM) طرق لتشخيص ال 3 ال.6 والعلاج مع خطر ال، علامات المميزة 3 ال، tissue fluid في Dourine: venereal، T. equiperdum.7 anaphylaxis.",
    ],
  },
  {
    slug: "mange-oxyuris",
    courseSlug: "horse-diseases",
    order: 15,
    lectureAr: "المحاضرة 10",
    titleAr: "الجرب والأوكسيورس",
    titleEn: "Mange and Oxyuris",
    sourcePages: "صفحة 52",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          ":ةمزلملا تاحفص 148–141 رتفد »Done,",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's a highly contagious disease affecting equine. It is caused by different genera of mites.",
          "It is characterized by skin lesions in the form of irregular area of erythema، alopecia، crusts and itchy reaction.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "Sarcoptic. — Psoroptic — Chorioptic — Demodex — Otodex بصيلات الشعر Demodex: hair follicle.الأذن Otodex: ear.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Adult M or F → Adult (Female) → descend eggs → hatch → Larvae → molt → nymph → molt →",
          "طريقة عمل ال mites ال mite بتخترق جسم الحيوان وتمارس نشاطها عن طريق deep burrowing = تخترق جدار ال epidermis وتعمل. tunnels مثال. Sarcoptic → severe irritation:",
          "وفي حالة:superficial بتشتغل على سطح الشعر/ال superficial layer → irritation → مثال Psoroptic:",
          "و. Chorioptic :Psoroptic in sheep خطير جدا لدرجة إنه notifiable disease في العالم ، لأنه مباشر بيصيب الحيوانات+ بيموت بسرعة في الشمس.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "epidermis تحت الجلد فلازم تقتل ال tunnels بتعمل mite لأن ال Deep burrowing → severe irritation.1.",
          "Tunnel. formation means destruction of cells → release of histamine → severe itchy reaction.2 exudation of serous fluid → once exposure to air it does dryness → crust → مع استمرار الحكة.3 formation.",
          "4 الشعر+ تكرار الحكة hyperkeratosis → → زيادة في سمك الجلد thickness وشكل الجلد يبقى wrinkled.",
          "وأحيان ا covered with chalky like material",
          "Hosts & Species dogs، equine، camels، human، cattle: بتصيب Sarcoptic.",
          "Cattle →؛ host: Camel → var. camellia حسب ال different variants — وله G: Sarcoptic scabiei dogs → var. canis؛ equine → var. equi؛ var. bovis.",
          "كل variant بيعمل. specific effect to exert its effect / lesion on its host",
          "Cross infection من mange بين الإنسان والحيوان موجود، لكن في الإنسان بتبقى— transient dermatitis مش بتكمل، فمش خطيرة على الإنسان (ولو أصاب الإنسان بيصيب مجموعة بسيطة من الشعر وممكن يعمل التهاب وإحمرار حوالين المنطقة.)",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "Irritation.، tunnels، destruction of cells، release of histamine، itching، behavioral disorders",
          "Gross lesion: erythema؛ انقباض الجلد مع الحكة الشديدة يخلي الجلد يتجعد؛ والحيوان بيحتك في أي حاجة فيعمل جروح، وأحيانا يبقى wrinkled والجلد. miserable أشكال ال mange في الخيل وعلاقتها بالتشخيص (مهم)",
          "Sarcoptic.؛ والباقي في الحيوان هو dogs → Otodex / Demodex / Sarcoptic",
          "Life cycle & Mode of transmission أسابيع Life cycle of mites take 3–4.",
          "الاختلاط بالحيوان والراعي اللي بيلمس الحيوان inanimate object → → الحيوان يفرك جسمه في الجدار فيترك mites في المكان.(different stages) هل كل ال stages infective؟ لأ — فيه stage معينة فقط سائدة. Larva / nymph / Adult:",
          "ال stages تعيش on wall أو saddle أو brush أو ropes of animal لمدة تصل إلى أسبوعين.",
          "(The problem of mange: recurrency سؤال مهم) الإصابة → hatching بتفضل بعد العلاج وبتفقس بعدين → eggs ليه المرض بيرجع تاني؟:",
          "① ملايين من ال /الأدوات/الأبواب/موجودة على الجدار nymph و larva و Adult ال:may reinfected again.",
          "② ترجع تنتقل لواحد تاني → grooming/الفرشة.",
          "علاج (Frequent application of medication:",
          "① الحل mange اللي حواليه) → وكده تقدر تتخلص تماما من ال +الحيوان.",
          "② Care about the surrounding area.",
        ],
        table: {
          head: ["Form", "المكان", "الميكروب المتوقع في ال skin scraping"],
          rows: [
            ["Head mange ①", "منطقة الرأس", "Sarcoptic scabiei var. equi"],
            ["Body mange ②", "منطقة البطن", "Psoroptic"],
            ["Leg or tail mange ③", "ال leg / tail", "Chorioptic"],
          ],
        },
      },
      {
        headingAr: "العلاج",
        body: [
          ":Topical كل ال — acaricides مثال. Diazinon، Pyrethrin:ال crust بتتشقق وال acaricide يوصل جوه emollient effect on skin + rapid repair of the skin؛ وكمان بيعمل mite ويموت ال.",
          "يوم للمنطقة المصابة لو است خدم أكتر من دورة حياة كاملة 21 العلاج بيعمل مفعوله خلال.",
          "Systemic: Ivermectin مرة كل 14 يوم،مرتين.",
          "soaking the instruments and أو acaricide spray:اضرب عين على البيئة المحيطة بالحيوان:البيئة + disinfect.",
          "mite منظار الأذن(— تشوف ال)otoscope وبتتكشف بال Otodex، العلامة المميزة وجود:dog mange في mites للتخلص من ال ear drops بتتحرك جوه تجويف الأذن؛ وبنقط.",
          "② Oxyuris قصير male سم (طويلة) وال 8 حوالي Adult female؛ ال large intestine بتعيش في ال nematode نوع من.",
          "وعشان fecal matter، في ال eggs وبتخرج ال، الأم لا تسلك في التغذية. hatch larva وت eggs بتحط female ال ؛ ومعاها anal opening من ال eggs كده مش بتعمل علامات وجودها في الأمعاء ولا في البراز — بتطلع تدفع ال anal opening → Oxyuris فوق وبيخليها تلزق في المنطقة اللي حوالين ال eggs بيربط ال cement material.",
          "(. Treatment: Piperazine)can get rid of it وأثر، في المنطقة اللي حواليها dermatitis وبيمثل anal opening irritation → itch reaction:، الأعراض الحكة بيعمل حاجات .",
          "تلاقي البيض موجود؛ وأحيانا → perineum ارفع الذيل وامسح شريط لزق واضح على منطقة ال:Diagnosis",
          "Oxyuris. وتشوف ال anal opening شريط اللزق بيدخل على ال",
        ],
      },
    ],
    examPoints: [
      "(erythema، alopecia، crusts، itchy reaction)بعناصره الأربعة mange ال Def.1.",
      "(Otodex ear، Demodex hair follicle)مكان كل واحد+ mites أجناس من ال 5 ال.2.",
      "superficial (Psoroptic/Chorioptic) مقابل deep burrowing (Sarcoptic).3.",
      "scraping (head → Sarcoptic var. equi، body → Psoroptic، في الخيل وعلاقتها بال forms 3 ال.4 leg/tail → Chorioptic).",
      "5 ال life cycle 3–4 أسابيع، وال stages تعيش على الأدوات أسبوعين، وال infective stages.",
      "(larva/nymph/adult).",
      "frequent medication + surrounding area: بتحصل؟ والحل recurrency ليه ال.6.",
      "يوم 21 وال،(يوم مرتين 14 مرة كل Ivermectin)Topical (Diazinon، Pyrethrin) + systemic.7.",
      "perineum والتشخيص بشريط اللزق على ال، cement material، anal irritation، سم Oxyuris: female 8.8.",
    ],
  },
];

export const { animals, courses, lessons } = validateCourses(animalsRaw, coursesRaw, lessonsRaw);
