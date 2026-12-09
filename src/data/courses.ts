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
    sourcePages: "صفحات 24–1 (المحاضرة+ أسئلة المراجعة)",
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
          "Nursing ① (لو حيوان بأعراض Strangles دخل العيادة): Isolation في stress-free stall + complete rest؛ Easily swallowed food (بسبب purulent secretions)؛ Washing the nostrils بـ sodium bicarbonate solution بتذوب الـ purulent discharge؛ Medicated steam بـ camphor oil.",
          "Specific treatment ②: Penicillin كان الـ drug of choice لفترة طويلة، لكن بسبب الـ resistance ظهرت semisynthetic، والأفضل عمل antimicrobial sensitivity test. Sulphatrimethoprime الأفضل لأنه ممكن يحقن IV، والحقن في الوريد أفضل لأن المادة irritant على مكان الحقن.",
          "ليه نستخدم antibiotics أصلاً؟ ① الميكروب بياخد الـ cycle بتاعه وبيعمل التهابات. ② لو الحيوان اتعرض لـ stress ممكن يحصل metastasis. ملاحظة من المراجعة: ممكن نستخدم Tylosin، Doxycycline، Oxytetracycline (مع ملاحظة إن ليها مشاكل).",
          "Supportive ③: Glucose + Multivitamins.",
          "Surgical ④: لو حصل abscessation ← تدخل جراحي/تصريف؛ والـ metastasis ممكن يحصل وقت الـ ripening.",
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
          "قاعدة عامة في الملزمة: أي حاجة بتحصل في الجلد وتعمل جرح ← أي جرح جديد بيبقى portal of entry. وأي إصابة جلدية ممكن يكون فيها: ① exudate. ② involvement of lymph vessel. ③ involvement of lymph node. والتلاتة دي بنفرق بين الأمراض.",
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
    sourcePages: "صفحات 53–37 (دفتر)Tetanus 1–23",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "Tetanus is an afebrile, infectious disease affecting animals and man. It is caused by exotoxins of C. tetani. It is characterized by exaggerated muscular response to trivial stimuli.",
          "afebrile = غير مصحوبة بارتفاع في درجة الحرارة.",
          "Infectious not contagious — مفيش انتقال من حيوان لحيوان.",
          "أي stimulus بسيط (حتى لمسة) الحيوان بيرد عليه برد فعل عضلي مبالغ فيه.",
          "Tetanus بيدخل في مجموعة الأمراض اللي بتنتقل عن طريق الجلد:",
          "① Glander.",
          "② Epizootic lymphangitis.",
          "③ Tetanus.",
          "Clostridium tetani — Gram +ve، anaerobic، rod shape with rounded ends، spore former at its drum-stick(وده بيديها شكل subterminal أو terminal)terminal end.",
          "ال spore بتفضل في التربة سنوات؛ و Tr. iodine و H2O2 بيقتلوا ال spores في خلال ساعات قليلة.",
          "الميكروب بيفرز exotoxins نوعين Tetanolysin — hemolysis of RBCs in vitro:",
          "① وال pathogenesis بتاعها مش مهم Tetanospasmin — neurotoxin.",
          "② وهو المسؤول عن كل الأعراض.",
          "ليه بنستخدم Tr. iodine و H2O2؟ لأن النوع ده anaerobic مش بينمو في وجود O2، وال O2 بيمنع ال vegetation.",
          "Host range & Risk factors",
          "السرة umbilicus وال، halter و Risk factors — Horse & donkeys: shoeing، wound of saddle.",
          "Cattle.: abrasions of birth canal at time of parturition shearing(و healing بياخد وقت في ال scrotum — جرح ال lamb)خصوصا ال Sheep: castration و docking و. dehorning ليه ال spores بتتواجد طبيعيا في ال intestinal tract؟ لأن الحيوان بياخد ال spore مع الغذاء (البرسيم) والأمعاء بيئة لا هوائية no O2 فبتساعد ال vegetation؛ ثم مع ال droppings بتخرج للتربة وتفضل سنوات.",
          "ولهذا أي جرح لازم يكون مغطى/معالج.",
        ],
        table: {
          head: ["الحيوان", "الحساسية/ الملاحظة"],
          rows: [
            ["Horses", "الأكثر حساسية(most susceptible)"],
            ["Cattle / buffalo / camels", "الأقل حساسية(the least)"],
            ["Sheep / goats", "حساسة لكن bad prognosis"],
            ["Birds", "لا تتأثر أبد ا(never affected)"],
            ["Dogs", "experimentally"],
          ],
        },
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Cycle.: Soil (spores) → deep lacerated wound → susceptible animal الجرح لازم يكون غائر ومتهتك وفيه necrotic tissue → anaerobic microenvironment → فرصة لل spores إنها ت vegetate and multiply وتفرز toxin (exotoxin) → tetanospasmin → CNS → exaggerated muscular response to trivial stimuli.",
          "مكونات ال Anaerobic microenvironment (سؤال متكرر) lacerated و Wound is deep.",
          "Necrotic. tissues + effused blood (halter ال exudate أو، shoeing مسمار ال:)مثال Foreign body.",
          "Infected. with pyogenic M. O كل ده. ischemia → lower O2 tension →",
          "Mechanism & cause of death inhibitory يعيق ال/ ويعط ل synaptic junction of the motor neurons بيروح على Tetanospasmin بدون contraction بيحصل بعده stimulus → أي pathway → uncontrolled activity of reflexes relaxation → spasm في العضلات الهيكلية.",
          "intercostal(muscles of respiration في spasm الناتج عن Cause of death = respiratory failure muscles بتفقد القدرة على الانقباض والانبساط.) %90 أكثر من sheep؛ equine 70–90%: عالية جد ا Fatality rate.",
          "Clinical signs",
          "Stiff gait.1 — العضلات في انقباض مستمر، والحيوان واقف ب abduction لل. fore and hind limbs متأثر جد ا/ مفقود swift movement — أي Difficulty in backing or turning.2.",
          "3 ears Erected يفو spasm.",
          "مرفوع لأعلى Tail is held out.4.",
          "Retraction. of eyelids + Protrusion of the 3rd eyelid.5",
          "Dilated. nostrils.6 masticatory muscles في ال Lock jaws — severe spasm.7.",
          "urine retention و Constipation (spasm of sphincter ani).8.",
          "Bloat. (tympany) in ruminants.9 10 لو الحيوان وقع، يستحيل يقوم تاني..",
          "علامات مميزة على راس الحصان Erected ears + Protrusion of 3rd eyelid. Course: Ruminant 3–5: أيام؛ Equine أسبوعان.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Clinical. signs:",
          "① ساعات بتبقى الحالة tetanus ومفيش جرح ظاهر:idiopathic tetanus → ممكن الجرح في internal organ، أو حصل healing للجرح خلال ال. incubation period.",
          "② History.",
          "Incubation period: 20–40 يوم؛ وال incubation الطويلة بتدل على prognosis أحسن، ولو مكان الجرح قريب من ال CNS → incubation قصيرة. bad prognosis →",
          "Lock jaws، Short incubation period، Rise of body temperature (fever)،: في Prognosis bad",
          "هل بنعمل Isolation & Identification؟ لا. لأن الميكروب non-invasive وموجود بس في ال portal of هو tetanospasmin وال، anaerobic microenvironment بتحصل في ال multiplication وال،الجرح entry اللي بيروح لل. synaptic junction",
          "Zoonotic ✓ لكن مش بالمعنى العملي: لو الحصان مريض ووقفت جنبه مش هتاخد العدوى. وال spores بتنتقل بالتلوث من التربة، مش بعدوى مباشرة — ولذلك مش. contagious",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "الأهداف الثلاثة Elimination:",
          "① للميكروب في الجرح Neutralization.",
          "② لل toxin.",
          "③ Muscle relaxant (لأن.",
          "IV or stomach tube feeding، rectal enema، back raking،: ومعه.)spasm بيعمل tetanospasmin catheterization، و dark place — نمنع الضجة والضوء.",
          "Elimination of the cause (M.O.) ① ما toxin عشان ال، toxin اللي فيه ال necrotic tissue (تنظيف الجرح وشيل ال Trimming of the wound توصلش لل.)nerve ending",
          "Tr.. iodine و H2O2 wide safety margin — وليه؟ لأن له Antibiotic → Penicillin (Drug of Choice).",
          "ليه بناخد Overdose؟ لأن الميكروب في منطقة ischemic وال O2 tension ضعيف و→ poor blood supply الدوا بيوصل بصعوبة، فبناخد جرعة كبيرة أو نحقن حوالين الجرح.(infiltrate penicillin around the wound) أيام Course of antibiotic: 3–5.",
          "Neutralization of the toxin ②",
          "Therapeutic dose 100 IU/kg BW: — والجرعة العلاجية تختلف عن الوقائية Anti-tetanic serum ال serum بيعادل ال tetanospasmin الم نتج حديثا فقط؛ واللي وصل لل synaptic junction لا يمكن تعادله.",
          "ولذلك أقوى حماية لوقف المرض هي infiltration of antitoxin around the wound (حقن موضعي حوالين الجرح) قبل وصول ال toxin لل. nerve",
          "Muscle relaxant ③",
          "Chlorpromazine. 1 mg/kg b. w → والحيوان يبدأ يتحرك. فترة العلاج حوالي أسبوع (تنظيف الجرح، تغذية حركة) ويرجع لحالته الطبيعية.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Dressing of the wound.1 — الجرح لازم يفضل مغطى، ومهما حصل يفضل احتمال وجود ال. spores :Immunization.2 lamb لل IU 300–150 و، للحصان Anti-tetanic serum (Passive immunity): 1500–3000 IU طحتب حرجلا ال passive immunity بيحمي مباشرة ويستمر 15 يوم فقط؛ فلو الجرح حصل تاني بعد مدة أطول الحماية السابقة مش بتمنع العدوى.",
          "في المنطقة ال:endemic أي حيوان بيتجرح بياخد الجرعة.",
          "→ الأجسام بتتكون ضد formaline بال toxoid ونعمل ال toxin بنجيب ال:Toxoid (Active immunity) ال. toxin بياخد وقت أطول لبناء الحماية 20–15(يوم) وبعدها. active immunity ي عطى للحيوانات في المناطق ال endemic وللي بيتعرض لحادث. tetanus = Toxoid.(يوم 15)= حماية فورية لكن قصيرة Anti-tetanic serum: في سطرين Passive vs Active حماية تحتاج 20–15 يوم لتكوينها لكنها active ومستمرة.",
          "واستخدامه serum ثم تجميع ال C. tetani toxoid حقن الحيوان ب:Preparation of anti-tetanic serum في الحيوانات المعر ضة.",
          "ال 24 ساعة الأولى: لازم الحقن بسرعة ما يمكن؛ كلما كان الحقن في Time 0 مع ال exposure كانت الحماية أكمل. لو اتأخر يوم → وقاية بسيطة+ متابعة.",
        ],
      },
    ],
    examPoints: [
      "afebrile، infectious not contagious، exotoxins of C. tetani، exaggerated muscular: بكلماتها Def.1 response to trivial stimuli.",
      "spores بيقتلوا ال H2O2 و Tr. iodine و، drum-stick / terminal spore ال.2.",
      "(= الأعراض neurotoxin)Tetanospasmin غير مهم(مقابل، hemolysis in vitro)Tetanolysin.3.",
      "deep، lacerated، necrotic tissue + effused(بعناصرها الخمسة anaerobic microenvironment ال.4 )blood، foreign body، pyogenic M.O. → ischemia → ↓O2.",
      "=؛ والموت synaptic junction → spasm عند ال inhibitory pathway تعطيل ال:Mechanism.5 respiratory failure.",
      "للأبقار birth canal، للحصان shoeing/saddle/halter(لكل حيوان Risk factors ال.6 ) للأغنام castration/shearing/docking.",
      "(non-invasive + toxin-mediated)؟ isolation & identification ليه مفيش.7.",
      "(poor blood supply و ischemia)حوالين الجرح؟ infiltration بجرعة كبيرة أو penicillin ليه.8.",
      "لاي عادل nerve واللي ارتبط بال، فقط recently produced بيعادل ال Anti-tetanic serum.9.",
      "؛ therapeutic 100 IU/kg؛ ال lamb لل IU 300–150 للحصان و IU 3000–1500 وقائي serum: الجرعات.10 ال toxoid 15–20 يوم.",
      "lock jaws، short I.P.، fever، ruminants: في prognosis bad ال.11.",
    ],
  },
  {
    slug: "shigellosis",
    courseSlug: "horse-diseases",
    order: 5,
    lectureAr: "المحاضرة 4",
    titleAr: "الزحار (Sleepy foal disease)",
    titleEn: "Shigellosis",
    sourcePages: "صفحات 71–54 (دفتر)18–1",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "disease) ② African Horse Sickness",
          "Shigellosis — Sleepy foal disease ① 3 بيحصل خلال ال. Def. It is an acute, highly fatal septicemic disease affecting newly born foals أيام الأولى من العمر، وال foals اللي بتعيش كام يوم بتظهر عليها علامات localization في أعضاء مختلفة.",
          "Shigella. equirulis = Actinobacillus equuli الاسم القديم:Etiology neonatal infections من ال%25 ويمثل حوالي، Importance: Fatality rate 100%.",
          "المرض أساس ا:enteric الميكروب في ال. intestine → severe hemorrhagic enteritis + dysentery طرق العدوى(M.O. I) بالفم Ingestion.1.",
          "Umbilicus.2 (السرة) — لأن المولود حديث الولادة ممكن يتعدى من السرة.",
          "Transplacental.3 — من الأم: مفيش دليل على عزل الميكروب من ال cervical swab، لكن الأم ممكن تكون حاملة والميكروب موجود على ال placenta وال birth canal، وال foal بياخد العدوى من كده.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الحيوان ممكن يموت خلال ال 3 أيام الأولى نتيجة العدوى بال. shigella وإلا، الميكروب بيفضل confined على ال renal أو joint في مكان زي ال localization → بعدها septicemia → في الدم toxins وبيوزع ال intestine cortex، ويفضل موجود والحيوان يموت.",
          "Clinical signs",
          "Sudden. onset fever.1",
          "Diarrhea. + dysentery.2",
          "Rapid. respiration.3",
          "Cessation. of suckling.4 5 Coma توملاو لالخ 24 ةعاس نمو coma.",
          "أيام 7–2 والموت خلال renal cortex → lameness وال joints في ال septicemia → localization لو حصل.6.",
          "Enteritis؛ Visceral congestion؛ Petechial hemorrhage؛ Arthritis with small abscesses in renal cortex؛ turbid synovia.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "(أيام من العمر 5–3)أول Clinical signs + susceptible age.",
          "renal أو من ال turbid synovia(Lab: bacterial isolation. Samples: feces، blood، purulent material cervical swab from the dam و،) لو الحيوان مات cortex.",
          "Culture. on blood agar → mucoid colonies with β-hemolysis",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "Fluid. therapy + antimicrobial orally and systemically",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "african-horse-sickness",
    courseSlug: "horse-diseases",
    order: 6,
    lectureAr: "المحاضرة 4",
    titleAr: "حمى الخيل الأفريقية",
    titleEn: "African Horse Sickness (AHS)",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "أسماء أخرى: طاعون الخيول. Blue tongue of horse",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It is a highly fatal infectious disease affecting horses, mules and donkeys. It is caused by a number of strains of viscerotropic virus. It is transmitted by insects.",
          "AHS. — ومنها الاسم Homeland: Africa مش:contagious مش بيتنقل من حصان لحصان، لأن العدوى بتتنقل بال. Culicoides فيه برنامج تحصين ضد AHS في الدول الموبوءة، لكن ال vaccine مش مسموح بيه في مصر/شمال أفريقيا لأنه live attenuated vaccine وبيعتبر خطر إنه ينتقل للحيوانات ويسبب المرض (خصوصا قرب حدود السودان.)",
          "Viscerotropic virus، arbovirus — Family: Reoviridae، Genus: Orbivirus، Species: AHSV — 9 sub-strains 2 و serotypes.",
          "بينمو على T. C (tissue culture) و ECE (embryonated chicken egg) و brain of mice. Ether resistant و. acid labile vaccine polyvalent → لازم serotypes → no antigenic cross protection 9.",
          "intra-؛ وممكني حقن CPE بيدي TC على ال. Arbovirus = arthropod borne virus (Culicoides) ال identification (ودهي ستخدم في death of embryo بيعمل ECE؛ وعلى ال baby mice في cranially )strains.",
          "antisera → matching (neutralization) → serotyping و reference strains عندنا:Serotyping.",
          "History (كما ورد في الملزمة) 66–1965 الشرق الأوسط؛ 61–1959؛ Endemic in sub-Saharan Africa(؛ epizootics 7)جنوب أفريقيا 1918–1780 المغرب والجزائر وإسبانيا؛ 91–1987 إسبانيا والبرتغال؛ 91–1989 الجزائر والمغرب؛ و. Imported zebra reservoirs",
          "Host range & Cycle of infection (وفي ملاحظة أسفل الصفحة غير subacute form أو Donkeys & mules: mild.) (شديدة Horses: acute form واضحة تمام ا chronic: في acute، horses في.)mules/donkeys للفيروس (والكلاب بتظهر عندها reservoir — الزردة بتعمل Reservoir hosts: Zebra، Elephants، Dogs العدوى لكن مش بتلعب دور مهم في النقل.) ال. Cycle: Reservoir host (Zebra/Elephant/Dogs) → Culicoides → Horses، Donkeys، Mules",
          "Culicoides (الهاموش) بياخد blood meal معاه الفيروس ثم بيقرص حيوان تاني فبتتنقل العدوى.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "AHS is a disease of the vascular endothelium in different organs resulting in different forms of ويعمل living endothelium الفيروس بيصيب ال. mild و، illness: pulmonary (acute)، cardiac (subacute) minor damage (بيختلف حسب ضراوة السلالة)، ودرجة الإصابة بتحدد ال:form لو في ال lung → pulmonary/acute؛ ولو في ال heart → cardiac/subacute؛ وفيه form بسيط. mild الأشكال الثلاثة(Forms 3)",
          "ال 3 أشكال بتعتمد على:immunity status of the herd في منطقة موبوءة chronically بتتعرض لسنوات طويلة فبيبقى عندها partial immunity → subacute؛ ولو دخلت منطقة جديدة خالص. acute → وال mild form ماهي إلا post vaccinal reaction، أو حيوانات مناعتها عالية جدا فمش بيظهر غير ارتفاع طفيف في درجة الحرارة ليوم أو اتنين.",
          "Acute / Pulmonary form (Dunkopf) ① (viremia)بسبب High fever.",
          "Non-purulent. conjunctivitis damage between ويعمل capillaries ال level على endothelium — الفيروس بيدخل على ال Dyspnea fluid → pulmonary edema → dyspnea بال lung والدم → الدم بيخرج ويتملى ال alveoli.",
          "Severe. coughing (alveoli ونازلة من ال، في سائل بروتيني air bubbles)رغوة من Nasal discharge profuse and foamy.",
          "sweating Profuse بحاصم ةئيس الحيوان بيفقد توازنه ومش قادر يقف Stagger gait terminated by recumbence.",
          "Fatality. rate 90% تفريق ال nasal discharge (سؤال متكرر Strangles → copious, purulent | Glander (nasal form) →:) tinged with blood blood stained) | AHS → foamy, profuse.",
          "Sub-acute / Cardiac form (Dikkopf) ② شائع في ال endemic areas، وبعد incubation period طويلة 21–7(يوم.)",
          "Fever بتتطور ببطء وتستمر 18–8 يوم.",
          "وممكن، lips و eyelids،(gelatinous material)بتبقى مليانة supraorbital fossa: في منطقة الرأس Edema تمتد لل shoulder و. chest",
          "Blue tongue of horse →(lower aspect of the tongue)خاصة ال Oral mucosa becomes bluish نتيجة minor blood vessel damage لل. endothelium intestine في ال edema — مصدره ال Mild abdominal pain.",
          "(اللي بيعمل traumatic pericarditis وبتتفوق على ال، muffling — بتسمع صوت Hydropericardium ) وبيحصل في الأبقار pericardial friction sounds.",
          "أسبوعين course بعد Fatality rate 50%.",
          "الشرح: ال minor b. vs of heart هي اللي بتعمل ال illness، ووظيفة القلب بتضعف edema → في الأماكن ال peripheral (supra cardiac form هو العرض المميز لل edema ف ال. orbital fossa، lips، eyelids).",
          "Horse sickness fever (Mild form) ③",
          "Reduced. appetite؛ Moderate dyspnea؛ Non-purulent conjunctivitis أيام؛ Mild fever lasting 3",
        ],
        table: {
          head: ["Acute (Pulmonary) form", "Sub-acute (Cardiac) form"],
          rows: [
            ["Hydropericardium ② Endocardiac hemorrhage ① Severe hydrothorax ② Moderate ascites ③ Edema ①", ""],
            ["of the bowel wall ④ Liver is congested ⑤ Air", "③ خاصة Myocardial degeneration ④ Anasarca"],
            ["passages filled with serous frothy fluid", "supra-orbital fossa"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "وبيتكرر في آخر الصيف والخريف(Culicoides، المرض بيظهر في الصيف مع ال)Epidemiological features",
          "Clinical. picture، Lab diagnosis أو الموت متوقع خلال CPE و. baby mice في IC أو T. C هو أفضل عينة لعزل الفيروس في Washed RBCs أيام في الحالة الموجبة 7–2.",
          "CFT، IFA، AGID،. VN ب serologically الفيروس المعزولي عرف خطوة بخطوةWashed RBCs طريقة تحضير ال washed RBCs فبنجمع RBCs، الفيروس بيتعلق بال.1.",
          "2 دم → anticoagulant → centrifuge +ال plasma فوق،ثم ال، Buffy coat ثم ال. RBCs.",
          "plasma مرات للتخلص من ال 3 ويتكرر — phosphate buffer saline ونعمل غسيل بال plasma نشيل ال.3.",
          "4 أخيرا نحل ال washed RBCs في. saline.",
          "أيام (وده أسرع)؛ 7–5 بيقتل الجنين خلال → ECE ولو زرعنا الفيروس في ال.بيتحلل/لو الدم اتحفظ فترة طويلة الفيروس بيتهد أيام 7–5 بيموت خلال → baby mice في IC وأحيانا ال.",
          "Identification اتوقف يبقى ده ال CPE لو ال → antisera؛ بنحضن الفيروس مع ال 9 إلى 1 من reference antisera عندنا brain of mice الجنين بيتوقف عن الحركة(أو)ECE أو بال.ده type لل specific.",
          "VN. (Virus neutralization) — AGID — IFA — CFT:الاختبارات",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "مش بدون قيمة symptomatic TT و management، careful nursing لكن.دا فيروس مفيش علاج prognosis bad وال.(فيتامينات ودعم للحفاظ على الحيوان).",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Quarantine.1 ومنع ال reservoir host من أي حاجة بره.",
          "Insect control.2 مكافحة ال Culicoides بأي طريقة ممكنة.",
          "لحفظ البلد، والفيروس بيقل في فترة معينة immunized، للمناطق الحدودية (الحيوانات فيها — Vaccination.3 شهور cross protection. Age 3–4 ومفيش serotypes 9 لأن فيه Polyvalent vaccine.من دخول الفيروس) annual revaccination ثم.",
        ],
      },
    ],
    examPoints: [
      "وبيأثر على، AHS: viscerotropic virus، different serotypes، transmission by Culicoides.1 endothelial lining of minor b. vs.",
      "Dunkopf (pulmonary/acute)، Dikkopf (cardiac/subacute)، horse: أشكال وأسماءها الألمانية 3 ال.2 sickness fever (mild).",
      "بسيط mild — وال FR: acute 90% — subacute 50%.3.",
      "nasal discharge: AHS foamy profuse، Strangles copious purulent، Glander blood تفريق ال.4 stained.",
      "من نقص blue tongue of horse؛ و cardiac form = علامة مميزة لل Supraorbital fossa edema.5 الأكسجين/تلف الأوعية.",
      "6 أفضل عينة للعزل washed RBCs =، وطريقة تحضيرها بالتفصيل..",
      "7 اختبارات التعريف CFT:، IFA، AGID، VN؛ وأهمية ال ECE وال IC في. baby mice.",
      "(cross protection بلا serotypes 9)؟ vaccine polyvalent ليه ال.8.",
      "طرق للعدوى 3 وال، neonatal infections من ال Shigellosis: Actinobacillus equuli، FR 100%، 25%.9 و localization في joint و. renal cortex",
    ],
  },
  {
    slug: "equine-influenza",
    courseSlug: "horse-diseases",
    order: 7,
    lectureAr: "المحاضرة 5",
    titleAr: "أنفلونزا الخيل",
    titleEn: "Equine Influenza (EI)",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "Epidemic Cough —(12–1 دفتر)83–72 صفحات:الملزمة",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It is an acute highly contagious disease affecting horses, mules and donkeys. It is caused by virus and characterized by mild fever and severe persistent cough.",
          "أسابيع (الحيوان 3 وبتستمر بعد الشفاء حوالي، والعرض المميز هو الكحة — Epidemic Cough:الاسم الشائع أيام–أسبوع لكن الكحة تفضل) 2 بيتحسن في.",
          "وباقي الأنواع قليلة، بينتشر بسرعة عالية جدا بين الخيول والحمير.",
          "بيعمل خسائر اقتصادية outbreak وال، وأعداد كبيرة من الإصابات في المزارع 1987، اتسجل في مصر سنة والمرض بيوقف الحياة الرياضية، ماشية تانية/وممكن يتنقل لخيول، كبيرة.",
          "Orthomyxovirus — Type A وفيه نوعان:antigenically distinct",
          "① (. A equi 1 → H7N7.",
          "② A equi 2 → H3N8)H = Haemagglutinin، N = Neuraminidase :مثال. antigenic نوع ال /السنة /البلد /رقم العزلة / type / host:التسمية حسب منظمة الصحة العالمية بالترتيب.",
          "A/equi/1/Prague/1956 و. A/equi/2/Miami/1963",
          "T.C. وممكن يتأقلم على ECE الفيروس بينمو على",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "Occurrence: world wide distribution؛ major outbreaks في أوروبا، 1961 وإنجلترا وأمريكا.1963 showing وال racing بين الدول في ال movement of horses انتشار المرض مرتبط ب.",
          "الانتشار سببه حركة الحيوانات — EI في ال Carrier مفيش.",
          "36–24 بيعيش aerosol الفيروس في ال. aerosol infection من الحيوان المصاب ب:Source & M.O. I (dampy stable أيام)خصوصا في ال infective 3–8 والحيوان المصاب يفضل، ساعة.",
          "شهور 6 والصورة أخطر في الأعمار أقل من، لكن معظم الحالات أقل من سنتين، كل الأعمار ممكن تتأثر:Age.",
          "racing معظم الحالات في الصيف — بسبب زيادة حركة الخيل والعروض وال:Seasonality.",
          ":Economic importance المرض نفسه مش خطير،لكنه بيتعارض مع training programs وال racing viral pneumonia بيعمل serotype equi 2 وال، قليلة جدا ومحصورة في الأعمار الصغيرة FR ال. industry.",
          "no training → no racing and no showing = economic losses:المعادلة.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "epithelium of upper respiratory tract → erythema،(وبيتضاعف في inhaled)الفيروس بيتنشق.1 edema، و. focal removal of cilia 2 الفيروس بيدخل الخلية attachment(على receptors) وبيتضاعف، والخلية بتتكسر erythema + edema + →.",
          "nasal discharge.",
          "Mild short viremia.3 → ارتفاع درجة الحرارة.",
          "2nd bacterial infection.4 ممكن تحصل وبتعقد الصورة (زيادة شدتها.) 5 كل الحالات بتشفى في خلال 3 أيام mild cases ما عدا اللي فيها. secondary infection.",
          "Clinical signs",
          "Fever بعد I.P. 2–3 أيام.",
          "pyrexia؛ بيبدأ بعد ال moist(ثم. upper resp. t في ال erythema و edema في الأول)بسبب Cough: dry ويستمر 3 أسابيع؛ وممكن يتحفز ب compression على ال. upper respiratory tract",
          "Nasal. discharge — serous",
          "Anorexia. and depression مع التعرض ل stress → severe bronchitis و pneumonia مع. edema of the legs أهمية ال Incubation Period في التشخيص EI → 2–3: أيام، Strangles → أسبوعان. وده اللي بيدي ال diagnostic value وبيخلي اكتشاف ال index case سريع، والحيوانات اللي اتحركت من مكان لمكان بتبقى مصدر العدوى.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Epidemiological. features + Clinical picture + Lab diagnosis",
          "Deep nasal swab هو أفضل عينة لعزل الفيروس في ال allantoic cavity ثم التعريف ب HI test reference antisera (مع Haemagglutinin inhibition).",
          ":Serological test لأن الحيوان ما بيموتش في ال EI فمش بنعتمد على ال isolation فقط؛ بنقيس ال antibody ونعمل:seroconversion عينة دم في ال convalescent period مع fold increase-4 في titre على الأقل مقارنة بالعينة الأولى. (ولو الحيوان محصن → الفرق بيبقى بسيط.)",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "متر عن الحيوانات السليمة (الفيروس ما 25 بمسافة لا تقل عن — Isolation of the infected animals.1 مسافة كبيرة) aerosol بيمشيش مع ال.",
          "وكذلك قبل دخول الخيول للمزرعة، اللي بتتداول الخيل Disinfection of the vehicles.2.",
          "للحيوانات الجديدة قبل الاختلاط Quarantine.3.",
          "Vaccination: Bivalent inactivated vaccine — bivalent.4 لأن فيه types 2 غير مرتبطين. antigenically جدول التحصين السرسوب(/من اللبأ maternal immunity بيعتمد على ال foal شهور)البرنامج في ال Age of vaccination: 6.",
          "شهور ← ثم جرعة سنوية 6 بعد Booster يوم ← 21 بفاصل doses 2.",
          "(initial + booster + 6m + annual اتأخر → لازم يبدأ من الأول)/لو الجدول اتكسر.",
          "ولو الحيوان اتعرض لل memory cells، بيكون initial + booster dose؟ لأن أثر المناعة محدود؛ ال inactivated + booster ليه ال booster بتحتاج inactivated وكل اللقاحات ال.تكفي لتحييد الفيروس Ab تاني بتفرز كمية كبيرة من ال Ag.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "وبيمنع حدوث مضاعفات strangles، أساسي زي في ال — Complete rest.1.",
          "لأن الإجهاد بيزود شدة المرض — Stress-free stall.2.",
          "Vit-C — antioxidant effect.3 ويحافظ على الأغشية (.)form integrity",
          "Broad spectrum antibiotics.4 لمنع ال.2nd bacterial infection",
          "Analgesic / antipyretic.5 لخفض الحرارة.",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          ": acute highly contagious، virus، mild fever + severe persistent cough.1",
          "A./equi/1/Prague/1956 وتفسير التسمية، A equi 2 (H3N8) و serotypes: A equi 1 (H7N7) 2 ال.2",
          "I.P. 2–3.3 أيام مقابل Strangles أسبوعان.",
          "nasal discharge: EI serous | Strangles copious purulent | Glander blood stained | AHS تفريق ال.4 foamy profuse.",
          "5 هيل شيفم Carrier يف لا؟ EI راشتنالا aerosol.",
          "seroconversion 4-fold؛ وال deep nasal swab → allantoic cavity → HI test: أفضل عينة.6.",
          "7 التحصين 6:، bivalent inactivated شهور، جرعتان بفاصل 21 يوم، booster 6 شهور، سنوي، ولو الجدول.",
          "اتكسر يبدأ من الأول.",
          "management (rest، stress-free، Vit-C، antibiotics، antipyretic) متر؛ وال 25 العزل بمسافة.8.",
        ],
      },
    ],
    examPoints: [
    ],
  },
  {
    slug: "eva",
    courseSlug: "horse-diseases",
    order: 8,
    lectureAr: "المحاضرة 6 — Lec 8 part 1",
    titleAr: "التهاب الشرايين الفيروسي في الخيل",
    titleEn: "Equine Viral Arteritis (EVA)",
    sourcePages: "صفحات 91–84 (دفتر Infectious Cellulitis / Pink eye —)8–1",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "Arteritis (EVA)",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's an infectious disease affecting equine. Caused by virus. Characterized by: Resp. signs",
          "Abortion — as a result of specific lesions in small arteries.",
          "الفيروس بيعمل lesions في ال small arteries → edema، وأعراض تنفسية، وفي ال pregnant mare بيحصل abortion.",
          "ولا في حيوانات التجارب ECE الفيروس لا ينمو على. Etiology: Arterivirus — Family: Togaviridae لكن يمكن attenuation على. T. C يقاوم ال Freezing ولا يقاوم ال. heat وفيه antigenic type واحد.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "venereal وال، seminal vesicle في ال carrier state ال. S.O. I: Infected horses + Carrier stallions transmission هي اللي بتعمل انتقال العدوى وفيها بيحصل. abortion",
          "Venereal. route و M.O. I: Respiratory route young foals منخفض جدا ما عدا في ال:Morbidity rate: 70–90%. Fatality rate.",
          "Abortion. rate: 50%. يوم I. P: 3–14 حساب الخسارة (من الملزمة:) لو عندك pregnant mares 100 وحيوان مصاب abortion = 50%50 → جنين = خسائر اقتصادية كبيرة.",
          "Shedding & Transmission",
          "Nasal discharge، Vaginal secretion، Urine، Aborted: الفيروس في shed بي Infected animal",
          "Inhalation. → والانتقال ب material",
          "Carrier stallion بي shed في Semen → والانتقال ب Venereal (mating)؛ والفحل بيفضل حامل الفيروس في ال seminal vesicle لفترة طويلة بدون أعراض، وبينقل العدوى للأفراس.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Infection → inhalation → invasion of pulmonary macrophage → Bronchial L. n. → Viremia / :viral septicemia → specific lesions in small arteries",
          "Clinical signs",
          "Fever.، depression and anorexia",
          "Conjunctivitis. with watery ocular discharge → Infectious Cellulitis / Pink eye",
          "Rhinitis. with watery nasal discharge",
          "Edema: peri-orbital / in legs / in ventral abdominal wall / lung (→ resp. distress) / intestine (→ colic with diarrhea).",
          "Abortion بنسبة%50 وبيحصل بعد الأعراض التنفسية.",
          "Degeneration of small arteries in all organs؛. Congestion of visceral organs and L. n؛ S/C edema قد تحتوي على سوائل Thoracic and abdominal cavities (؛ gross + histopathology).",
        ],
        table: {
          head: ["العضو", "النتيجة"],
          rows: [
            ["Intestine", "(colic )وقد يحصل Hemorrhagic enteritis → Diarrhea"],
            ["Lung", "Edema → Respiratory signs / resp. distress"],
            ["Uterus", "Necrotic myometritis → Abortion"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "T.C.، Serology، Histopathology على Clinical picture + Lab: Virus isolation أهم حاجة في ال:histopathology تشوف ال damage في ال. small arteries ولازم preservation للأعضاء المصابة ب. Formalin respiratory المرتبطة بال. Samples — Alive: citrated blood، nasal swabs، ocular swabs. Dead: L. n tract، وال aborted material → inoculation في T. C ثم التعريف ب. VNT ؛ الزيادة infection دليل titre في fold-4 — زيادة seroconversion ل Serology: Paired serum samples البسيطة بسبب ال. vaccination",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "2nd infection لمنع ال antibiotic لكني عطى، No specific TT.",
          "؛ complete rest وكمية ثابتة من مياه الشرب؛ laxative food؛ Isolation of the infected animals supportive TT (Vit. A / Vit. C).",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Isolation. of the infected animals + Quarantine.1 2 كل ال stallions في أول موسم يجب فحصها لل. carrier state.",
          "Carrier stallions.3 تتزاوج فقط مع أفراس sero-positive (عندها مناعة أو محص نة.) من foals(أسابيع 6 من أمهات محص نة) و foals(شهور 6: — العمر Vaccination: attenuated T. C vaccine.4 أمهات غير محص نة)؛ re-vaccination سنوي ا؛ contra-indicated في ال pregnant mares وال foals أقل من 6 أسابيع.",
          "ليه ممنوع في الحوامل؟ لأن اللقاح ممكن يعمل abortion؛ ولأن ال mortalities عالية في ال foals الصغيرة.",
        ],
      },
    ],
    examPoints: [
      "1 Def + نإ ساسألا وه lesions يف لا arteries small هدو EVA.",
      "resist freezing not heat واحد؛ antigenic type؛ ECE؛ لا ينمو على Arterivirus / Togaviridae.2.",
      "venereal (carrier stallion / seminal vesicle) و respiratory: طرق للعدوى 2 ال.3.",
      "young foals منخفض ما عدا FR، يوم morbidity 70–90%، abortion 50%، I.P. 3–14: الأرقام.4.",
      "Pathogenesis: inhalation → pulmonary macrophage → bronchial L. n. → viremia → small.5 arteries (intestine/lung/uterus).",
      "ventral abdominal wall و peri-orbital في Pink eye + edema.6.",
      "7 ال 6، vaccination: attenuated شهور 6 / أسابيع، سنوي، وممنوع في الحوامل..",
      "8 الفحل ال carrier يتزاوج فقط مع أفراس. sero-positive.",
    ],
  },
  {
    slug: "evr",
    courseSlug: "horse-diseases",
    order: 9,
    lectureAr: "المحاضرة 7",
    titleAr: "التهاب الأنف والرئة الفيروسي في الخيل",
    titleEn: "Equine Viral Rhinopneumonitis (EVR)",
    sourcePages: "صفحات 98–92 (دفتر)15–9",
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
    sourcePages: "صفحات 115–99 (منها 115–110 مكررة)",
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
    sourcePages: "صفحات 121–116 (دفتر جديد، ص)6–1",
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
