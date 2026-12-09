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
          "مرض بكتيري شديد العدوى يصيب الخيل(equine)، بيتميز بـ inflammation قيحي في الـ upper respiratory tract مع تضخم وتقيح في الـ regional lymph nodes (خاصة منطقة الزور)، وممكن يحصل فيه metastasis لأعضاء تانية. الاسم من Strangulation لكن مش اختناق حقيقي: الورم في منطقة الـ lymph nodes بيخلي الحيوان يبان كأنه مختنق.",
        ],
      },
      {
        headingAr: "الأهمية",
        body: [
          "الحصان مهم كـ working animal وكمان له esthetic value (سباقات و.)racing & showing industry و Strangles من أخطر الأمراض اللي تأثر على الاتنين.",
          "سمي «حضبة الخيل» لأن الحيوان اللي بيعدي عليه المرض مرة واحدة بياخد solid immunity لطول عمره والمرض. self-limiting الـ 4 علامات الأساسية:",
          "① Coughing.",
          "② Nasal discharge.",
          "③ Difficulty in swallowing.",
          "④ Swelling in the throat region.",
          "the throat region.",
          "severe pharyngitis = علامة مميزة لـ Regurgitation of food & water in equine.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "S. تانية زي subspecies فيه species (نفس الـ. — لازم الاسم كامل Streptococcus equi subspecies equi ) في الفرس mastitis و endometritis اللي بتعمل zooepidemicus.",
          "الشكل cocci:، Gram +ve، مرتبة في long chains (حوالي)cocci 6، capsulated — والكبسولة virulence مهم factor.",
          "On. blood agar: small colonies، β-hemolytic، looks like dew drops بيتم على serology — وده اللي بيخلي اختيار الـ Belongs to group C of Lancefield classification مجموعة الـ. Strept وطرق العدوى Source of infection (S.O. I) nasal discharge كميات كبيرة من الـ shed لأنه بيـ، major source = الـ Diseased animal.1.",
          "Carrier animal.2 = الـ most serious source؛ الحيوان اللي اتشفي بيفضل يفرز الميكروب بصفة دورية لفترات متغيرة توصل. several months (hidden source) وأعلى نسبة، حوالي شهر environmental influences — الميكروب بيقاوم Contaminated environment.3 عدوى بتبقى في الأماكن الرطبة.(damp) occasionally inhalation (aerosol) (أكل وشرب ملوث)؛ Mode of transmission: mainly ingestion والنسبة قليلة جدا لأن الـ droplet والـ pus تقيلة، فمحتاجةق رب شديد ووقت طويل face to face(في الإسطبل الرطب.) (wks 2)أسبوع Incubation period: 1–2.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الميكروب بمساعدة capsule بيتثبت وبيستعمر colonize الـ mucous membrane of nasopharynx → severe regional(للـ drained)وبعد كده بيتصرف، inflammatory reaction → acute rhinitis + severe pharyngitis lymph nodes: submandibular / retropharyngeal / parotid.",
          "serous ← mucoid ← purulent يبدأ:Acute rhinitis → nasal discharge.",
          "Severe pharyngitis → elevation of body temperature، difficulty in swallowing → regurgitation و extension of head & neck (عشان يخفف الألم، وممكن يرفع رأسه لفوق فيرجع الأكل من الـ.)nostrils abscessation (pyogenic in nature) ← ripening ثم، Lymph nodes: swelling، redness، pain on touch discharge of creamy yellowish pus ← و rupture.",
        ],
      },
      {
        headingAr: "أشكال المرض",
        body: [
        ],
        table: {
          head: ["الشكل", "السبب", "الصورة الإكلينيكية"],
          rows: [
            ["Typical", "strains capsulated", "وفتح. rhinitis + severe pharyngitis + abscessation of L. n الخراج وطلوع pus كريمي أصفر = الصورة الكلاسيكية"],
            ["Atypical", "strains unencapsulated", "بسيط في، mild fever + mild inflammation of lymph nodes الحجم، no abscessation، وأعراض تنفسية خفيفة"],
            ["Bastard", "exposure to stress →", "انتشار الميكروب لأعضاء حيوية (شوف جدول المضاعفات) وارتفاع"],
            ["(complicated)", "metastasis", "النفوق"],
          ],
        },
      },
      {
        headingAr: "الأعراض",
        body: [
          "(characteristic)وده الـ copious and purulent ثم serous يبدأ Rhinitis → nasal discharge.1.",
          "soft و، Severe pharyngitis → fever and depression، anorexia، dysphagia، extension of head & neck.2 cough بيتحفز بالضغط على الـ. pharynx وطلوع Drainage of local L. nodes → swelling، pain with touch، hotness، abscessation، rupture.3 (بيفضل موجود nasal discharge الـ sometimes)و thick yellow creamy pus.",
          "4 علامات عامة: ألم شديد في منطقة الزور، وممكن الأكل والمية يرجعوا من الـ. nostrils.",
        ],
      },
      {
        headingAr: "المضاعفات",
        body: [
          "الميكروب من الـ upper respiratory tract بينتشر لأعضاء حيوية نتيجة التعرض لـ:stress condition",
          "خدوا بالكم من. Purpura Haemorrhagica / septic polyarthritis / empyema of guttural pouch:",
        ],
        table: {
          head: ["العضو/ المكان", "المضاعفة"],
          rows: [
            ["Lung", "purulent pneumonia / lung abscess"],
            ["Liver., Spleen & internal (visceral) L. n", "internal abscess"],
            ["Meninges", "nervous signs مع meningitis / meningeal form"],
            ["Guttural pouch", "empyema of retropharyngeal L. n."],
            ["Recurrent laryngeal nerve", "snoring →( )ضغط الورم على العصب laryngeal hemiplegia sound"],
            ["Joints", "septic polyarthritis"],
            ["Heart", "post-strangles myocarditis"],
            ["Subcutaneous tissue", "purulent cellulitis"],
            ["Allergic reaction against streptococcal protein", "( وورم في الوجه والجسم edema)Purpura Haemorrhagica"],
          ],
        },
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "Species.: Horses، Donkeys، Mules :Age كل الأعمار ممكن تتأثر، خاصة 6 شهور 5 – سنين.",
          "Morbidity: 10% (وترتفع إلى%40–30 في صغار العمر foals وفي الظروف غير الملائمة adverse )conditions.",
          "Bastard. form بتزيد في الـ/ ومحصورة، Mortality: 1.5–3%",
          "Course: 2–3 أسابيع I.P.: 1–2. أسبوع.",
          "visceral abscessation →(Bastard form)لو الحيوان مات:. P.M.",
        ],
      },
      {
        headingAr: "العينات",
        body: [
          "Deep nasal swab.1 — أنبوبة تدخل جوه الـ nostrils وتلف ها على الغشاء المخاطي في منطقة الـ target tissue nasopharynx؛ لأن الـ nasal discharge ممكن يكون مش موجود.",
          "وسحب محتوى الغدة sterile syringe ثم disinfectant ثم swollen L. n. — clipping من الـ Aspiration.2.",
          "لو الخراج اتفتح pyogenic membrane من الـ Swab.3.",
        ],
      },
      {
        headingAr: "الاختبارات",
        body: [
          "Gram stain (flaming، washing، oil immersion) → G+ve + مسحة على شريحة:Direct microscopy.1 cocci in chains → Suspect Streptococcus equi subsp. equi.",
          "ثم blood agar (small colony، β-hemolysis، dew drops) على Isolation & identification: culture.2 للتأكيد Lancefield classification و biochemical reactions.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "Nursing ① (لو حيوان بأعراض Strangles دخل العيادة) stress-free stall + complete rest في Isolation.",
          "Easily. swallowed food (purulent secretions)بتذوب الـ sodium bicarbonate solution بـ Washing the nostrils.",
          "purulent discharge أو حاجة بتتبخر(— بتفيد مع الـ camphor oil)Medicated steam inhalation.",
          "Specific treatment ② semisynthetic (ظهرت مع الـ resistance لكن بسبب الـ، لفترة طويلة drug of choice كان الـ Penicillin antimicrobial sensitivity test) الأفضل عمل penicillin.",
          "من البدائل اللي ظهرت في الـ sensitivity test: Sulphatrimethoprime / Doxycycline (large inhibition zone)؛ والـ Penicillin و Amoxicillin بمنطقة تثبيط أصغر.",
          "بيفض ل Sulphatrimethoprime لأنه ممكني حقن IV — والحقن في الوريد أفضل لأن العينة irritant على مكان الحقن.",
          "ليه نستخدم antibiotics أصل ا؟:",
          "① الميكروب بياخد الـ cycle بتاعه وبيعمل التهابات.",
          "② لو الحيوان اتعرض لـ metastasis ممكن يحصل stress.",
          "ملاحظة من المراجعة: ممكني ستخدم Tylosin, Doxycycline, Oxytetracycline",
          "Supportive ③",
          "Glucose. + Multivitamins",
          "Surgical ④ لو حصل abscessation → تدخل جراحي/ تصريف؛ والـ metastasis ممكن يحصل وقت الـ. ripening",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "(للمدة اللي بتكفي لظهور المرض quarantine)Isolation of newly introduced horses.1.",
          "Isolation. of diseased horses.2 ؛ successive negative results 2 — لازم PCR أو Detection of the convalescent carrier by isolation.3 والـ PCR أدق وأسرع من الـ culture لكشف الـ. carrier (للحيوان اللي ظهرت عليه الأعراض thorough disinfection)Cleaning & disinfection of the stall.4.",
          "long acting preparation of antibiotics: للحيوانات المعر ضة Prophylactic treatment.5.",
          "Vaccination..6 إدارة التفشي Outbreak — تقسيم الحيوانات إلى 3 مجموعات",
          "ولاي سمح بـ nose-to-nose contact ولا الاشتراك في أوعية الماء والأكل بين المجموعات.",
          "Vaccines",
          "① (Killed vaccine من)young cultures لأنها بتحتوي على البروتين (young cultures من Streptococcus equi للـ careful killing:التحضير بيقل فيها) immunogen الـ old culture والكبسولة؛ الـ.",
          "ثم جرعة سنوية، أسبوع من العمر 12 تبدأ عند، يوم 14–10 بفاصل injections 3:الجرعات.",
          "ولا تعطي حماية، وشدة المرض فقط incidence؛ بتقلل الـ diffuse edema at the site of injection:العيوب كاملة.",
          "② Live attenuated intranasal vaccine ولذلكي منع إعطاء أي(contamination of the surroundings، تلوث البيئة المحيطة):لكن عيوبها، حماية أعلى carrier أدوية بالحقن حول مكان التحصين؛ وممكن تتعارض مع برنامج كشف الـ.",
          "coughing,موضعي (IgA ويحفز nasopharynx محدود في الـ infection؟ لأن الميكروب الحي الضعيف بيعمل nasal drops ليه والحيوانات المخالطة لازم تتحصن)sneezing،.",
        ],
        table: {
          head: ["المجموعة", "الإجراء"],
          rows: [
            ["Diseased (infected) ①", "عزل thorough disinfection + antibiotic + (بعد)sensitivity test"],
            ["( )المخالطة Exposed / neighbouring ②", "( ممكن لسه ما ظهرش incubation period )لأن الـ Prophylactic treatment"],
            ["Clean ③ (غير معر ضة)", "الحد من انتقال العدوى+ Vaccine + good sanitation + biosecurity"],
          ],
        },
      },
    ],
    examPoints: [
      "strangles: extension of head & neck، regurgitation of food & اللي تخليك تشك في Clinical signs.1 mainly nasal discharge و، nostrils، swelling in throat region، coughing من الـ water.",
      "nasal discharge: copious and purulent صفات الـ.2.",
      "(وبعض الـ S. equi subsp. equi — G+ve، cocci، long chains، capsulated: وصفاته Etiological agent.3 ؛ blood agar: small colony + β-hemolysis. Capsulated → typical،)strains unencapsulated unencapsulated → atypical.",
      "M.O. T.: mainly ingestion، occasionally inhalation.4 : — والعامل الحاسم foal susceptible: typical / atypical / bastard بعد تعر ض Clinical outcomes.5 وجود الكبسولة من عدمه، والتعرض لـ. stress carrier = most serious source،(بكميات كبيرة shedding)diseased animal = major source: اشرح.6 (hidden source).",
      "pyogenic من الـ Samples & tests: deep nasal swab + aspirate of intact swollen L. n. + swab.7 direct microscopy + isolation & identification: لو اتفتح؛ والاختبارات membrane.",
      "specific treatment ثم nursing (Na-bicarb + medicated steam + easily digested food): في العيادة.8 لو فيه surgical ثم، supportive(ثم period و frequency و route ثم اختيار المضاد و sensitivity test) abscess.",
      "nose-to- ومنع الـ،(مع الإجراءات diseased / exposed / clean)مجموعات Outbreak management: 3.9 nose contact والأوعية المشتركة.",
      "10 التفريق vaccinated: مقابل carrier — certificate للتاريخ التحصيني، وإعادة فحص غير المحص نين لكشف.",
      "الـ. carrier state",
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
          "جداول + Glanders + Epizootic lymphangitis + Ulcerative lymphangitis + Sporotrichosis — 36–25 صفحات:الملزمة التفريق nodular lesions بيتميز بـ chronic، أو(equine، acute مرض بكتيري شديد العدوى يصيب الخيل). Def zoonotic وله skin. Highly fatal والـ nasal mucous membrane والـ lungs في الـ ulcers بتتحلل وتعمل importance.",
          "لكن بيتدرس لأنه است خدم في الحروب، ومش موجود في معظم دول العالم، المرض له طبيعة تنفسية وجلدية البيولوجية (الحرب العالمية الأولى والثانية) وأصاب الإنسان مع الخيول.",
          "The organism (Burkholderia mallei الاسم الجديد) — وأسماء قديمة Pseudomonas mallei:أو. Actinobacillus mallei",
          "Gram. negative bacillus (carrier أو diseased)infected host موجود أساسا في الـ.",
          "وبي قتل بالشمس والحرارة العالية، أسابيع 3–2 يقاوم الجفاف.",
          "Source & Transmission",
          "S.O. I: infected host → diseased أو. carrier animal",
          "M.O. T إلى الحيوان = Ingestion:الـ major route؛ Inhalation = less likely؛ Direct contact = minor وبيزيد مع مشاركة أوعية الأكل والشربroute.",
          "كما ورد في الملزمةHistory تطوير:zoonotic. 1891 الاشتباه في طبيعته الـ:1830.التعرف على طبيعته المعدية:1664.وصفه أرسطو:م.ق 3 القرن :mallein test. 1900 برامج تحكم.",
          "وأعداد كبيرة من الإصابات البشرية في روسيا، استخدامه كعامل بيولوجي ضد خيول وبغال روسيا:الحرب العالمية الأولى.",
          "اليابان أصابت خيول ومدنيين؛ أمريكا وروسيا بحثوا استخدامه كسلاح بيولوجي:الحرب العالمية الثانية.",
          "إصابة بشرية:2000.(Camp Detrick إصابات بشرية في المعمل)6:1945.التخلص منه في الحيوانات في أمريكا:1934",
          "USAMRIID. لعامل معمل في العدوى ممكن تحصل من المعامل اللي بتتعامل مع الميكروب:يعني.",
          "من المعرض للخطر؟ & Host range يصيب:solipeds الحمير والبغال acute form →؛ الخيول. chronic form →",
          "Carnivores.، humans، goats susceptible. Swine and cattle resistant (أي حد بيتعامل مع الحيوانات أو At risk: Veterinarians، Grooms، Horsemen، Butchers، Lab workers في المجزر.)",
          "Acute form والموت، Fever، cough، dyspnea، thick nasal discharge، ulcers، lymph node and vessel involvement بسبب. septicemia العدوى أساس ا by ingestion → الميكروب في الـ alimentary tract ثم الدم bacteremia → أو septicemia حسب كثافة الميكروب. الـ septicemia بتعمل الـ acute form والحيوان بيموت بسرعة (خلال يوم أو اثنين.) الـ lymph vessels بيظهر عليها nodules شبه cord-like، مع nodules صغيرة والتهاب swelling → وتنزيل dark honey.",
          "في الخيول Chronic form بعد الـ bacteremia، الميكروب بيتوضع localization في Lung: أو Nasal mucosa أو. Skin والـ bacteremia في الـ chronic بتستمر لشهور.",
          "تفصيل مهم: الإصابة الجلدية بتبدأ في القوائم الأربعة خاصة الخلفية وتمتد أحيانا للـ. flank والـ nodules في الـ epistaxis وبتعمل. T. B تشبه الـ ulcer وتعمل rupture بتـ lung.",
          "تفريق سريع Strangles → copious purulent nasal discharge:؛. Glanders → bloody nasal discharge",
          "Gross lesions / Necropsy firm rounded miliary؛ pneumonia؛ upper respiratory tract في الـ stellate scar و nodules و Ulcers nodules؛. swollen lymph nodes and vessels",
        ],
        table: {
          head: ["الشكل", "الأعراض والعلامات"],
          rows: [
            ["Pulmonary", "Fever؛ weight loss، malaise، coughing؛ nasal discharge؛ frequent epistaxis؛. labored respiration (منطقة الـ lung فيها exudates و nodules و ulceration ونزيف)"],
            ["Nasal", "nasal mucosa ← ulceration ← blood-stained nasal discharge في الـ cm 2–1 قطرها Nodules ( )ندبة غير منتظمة star-like scar → ←؛ وعند الشفاء enlargement of submaxillary lymph node"],
            ["Skin", "dark honey بشكل ulceration discharging pus ←(cm 5 )وتوصل Subcutaneous nodules 2–3 cm"],
            ["(Farcy)", "lymph vessels and nodes involved ←؛ الشكل المزمن ممكن يستمر شهور وينتهي بالموت أو carrier state"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "والـ medial canthus (بين الـ intra-palpebral في الـ mallein intra-dermally حقن الـ:Mallein test intradermal لازم نتأكد إن الحقن. Intra-dermo-palpebral mallein test:) — الاسم lateral canthus ونسيبه يوم أو يومين؛ لو الحيوان اتعرض قبل كده للمرض هيحصل reaction في العين conjunctivitis(أو swelling) ورد فعل موضعي في مكان الحقنة.",
          "أكثر الاختبارات موثوقية في الخيول ELISA و Serology: complement fixation.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "asymptomatic carriers وممكن ينتج، treatment controversial لكن، Antibiotics effective.",
          "بما إن المرض:zoonotic الحيوان اللي ما بيستجيبش للعلاج بيبقى carrier و source of infection، ولازم التخلص منه.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "في الخيول. early detection ← destroying ← quarantine with disinfection:",
          "Reportable. to the state veterinarian لا يوجد vaccine لا للإنسان ولا للحيوان.",
          "ملاحظة: لا يوجد sharp line بين الـ forms، وأحيانا يحصل تداخل بينها.",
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
          "Epizootic lymphangitis — Ulcerative lymphangitis — Sporotrichosis",
          "Epizootic Lymphangitis (Pseudoglanders) ① أسماء أخرى. Equine histoplasmosis — African glanders: مرض فطري وليس بكتيري.",
          "فطر Etiology: Cryptococcus farciminosum / Histoplasma capsulatum var. farciminosum yeast-like، double wall.",
          "contaminated inanimate objects (grooming utensils، bedding، blankets)؛ S.O. I: diseased animals.",
          "M.O. I: skin abrasions (لازم abrasion حتى لو microscopic)؛ والـ flies ممكن يكون لها دور: تنقل الميكروب من حيوان مصاب وتقف على حيوان تاني والـ bite تدخ له من الـ. skin abrasion",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الفطر بيهاجم الـ cutaneous tissues ويعمل local granuloma على طول الـ lymphatic vessels، وبعدها ulceration وتنزيل. pus وبسبب كثرة الـ abrasions في الـ lower limbs، الإصابات أكثر شيوعا في المناطق دي.",
          "Clinical findings (portal of entry)عند مدخل العدوى Indolent ulcer.",
          "الـ lymph vessels الخارجة من القرحة بتتخن وبتتكون عليها nodules ← الـ nodules بتـ rupture وتنزل thick creamy pus.",
          "الـ local lymph node بتتضخم وممكن تفتح. مع thickening of the skin فوق المنطقة و swelling of the رجل الفيل whole limb.",
          "أحيان ا lesions على الـ nasal mucosa بسبب nibbling الـ lesions — وممكن تكون في الـ septum nasi وبتشبه",
          "Glander.",
          "عامة الـ lesions painless (لأن السبب فطري؛ لكن لو مع بكتيريا بيبقى فيه ألم شديد.)",
          "Course طويل 12–3: شهر — فبيأثر على قيمة الحيوان في العمل وقيمته الجمالية، ولذلك المرض مؤذي جد ا.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Clinical. signs، direct microscopy، culture on special media، FAT (fluorescent antibody test)",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "في منطقة خالية من المرض:(free area)الـ infected animal ي عدم.(destroyed) في منطقة متوطنة:(enzootic area)الحالات الشديدةت عدم، والحالات الأقل شدةت عزل وت عالج.",
          "كل الـ bedding والـ utensils الملوثةت طهر بقوة.(vigorous disinfection) parenteral iodides؛ و silver nitrate أو tincture iodine بـ touch ثم Treatment: surgical excision ثبت أنها. effective",
          "Ulcerative Lymphangitis ②",
          "Etiology.: Corynebacterium ovis (C. ovis) في الـ nodular lesions؛ lameness و pain و Clinical signs: initial wound infection ← swelling lymph nodes لكن lymph vessels involved؛ creamy green pus ممكن تفتح وتنزل fetlock و pastern",
          "NOT involved؛ الشفاء خلال أسبوعين.",
          "Diagnosis.: clinical signs، direct microscopy، isolation of the M. O",
          "Treatment.: local dressing + parenteral antibiotic",
          "Control.: good hygiene in stables + disinfection of abrasions",
          "Sporotrichosis ③",
          "Sporothrix. (Sporotrichum) schenkii فطر:Etiology من scanty بتنزل كمية قليلة nodules؛ الـ lower limbs في الـ Clinical signs: multiple nodular lesions lymph nodes NOT involved و lymph vessels أسابيع؛ 4؛ الشفاء خلال serous discharge.",
          "Diagnosis.: clinical signs، direct microscopy، culture of pus، intra-dermal inoculation in rats بيستجيب للعلاج Treatment: local dressing with iodine + systemic iodides.",
          "Control.: dressing of abrasions، disinfection of bedding، isolation and treatment of clinical cases قاعدة عامة في الملزمة: أي حاجة بتحصل في الجلد وتعمل جرح → أي جرح جديد بيبقى. portal of entry وأي إصابة جلدية ممكن يكون فيها:",
          "① exudate.",
          "② involvement of lymph vessel.",
          "③ involvement of lymph node وعلى.",
          "التلاتة دي بنفرق بين الأمراض..",
          "جداول التفريق (من الملزمة — مهمة جدا للامتحان) جدول Sporotrichosis vs Epizootic lymphangitis:1",
          "جدول Healing time:2",
          "جدول 3 (الأهم:) التفريق بالـ discharge والـ lymph vessel والـ lymph node",
        ],
        table: {
          head: ["المرض", "Discharge", "Lymph vessel", "Lymph node"],
          rows: [
            ["Glanders", "Dark honey", "✓", "✓"],
            ["Pseudoglanders", "Thick creamy pus", "✓", "✓"],
            ["Ulcerative lymphangitis", "Creamy green pus", "✓", "✗"],
            ["Sporotrichosis", "Scanty serous discharge", "✗", "✗"],
          ],
        },
      },
    ],
    examPoints: [
      "carriers لأنه بيعمل controversial والعلاج، vaccine لا يوجد، Glanders: zoonotic، reportable.1.",
      "أكثر الاختبارات موثوقية في الخيول ELISA؛ و Mallein test = intra-dermo-palpebral.2.",
      "3 الحمير والبغال acute →؛ الخيول chronic →؛ والخنازير والأبقار. resistant.",
      "4 الـ 3 أشكال المزمنة pulmonary / nasal / skin (Farcy): — وكل شكل بعلامته..",
      "lung في الـ miliary nodules والـ، nasal form في الـ Star-like scar.5.",
      "discharge + lymph و، healing time و،(single vs double wall، cigar vs yeast)الفطر: جداول 3 الـ.6 vessel/node.",
      "7 في الـ:Epizootic lymphangitis الإعدام في المنطقة الخالية، والعزل والعلاج للحالات الخفيفة في المنطقة.",
      "المتوطنة.",
      "والشفاء أسبوعان — وده الفرق عن الـ L.N. not involved الـ:Ulcerative lymphangitis.8 pseudoglanders.",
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
          "The organism",
          "Clostridium tetani — Gram +ve، anaerobic، rod shape with rounded ends، spore former at its drum-stick(وده بيديها شكل subterminal أو terminal)terminal end.",
          "الـ spore بتفضل في التربة سنوات؛ و Tr. iodine و H2O2 بيقتلوا الـ spores في خلال ساعات قليلة.",
          "الميكروب بيفرز exotoxins نوعين Tetanolysin — hemolysis of RBCs in vitro:",
          "① والـ pathogenesis بتاعها مش مهم Tetanospasmin — neurotoxin.",
          "② وهو المسؤول عن كل الأعراض.",
          "ليه بنستخدم Tr. iodine و H2O2؟ لأن النوع ده anaerobic مش بينمو في وجود O2، والـ O2 بيمنع الـ vegetation.",
          "Host range & Risk factors",
          "السرة umbilicus والـ، halter و Risk factors — Horse & donkeys: shoeing، wound of saddle.",
          "Cattle.: abrasions of birth canal at time of parturition shearing(و healing بياخد وقت في الـ scrotum — جرح الـ lamb)خصوصا الـ Sheep: castration و docking و. dehorning ليه الـ spores بتتواجد طبيعيا في الـ intestinal tract؟ لأن الحيوان بياخد الـ spore مع الغذاء (البرسيم) والأمعاء بيئة لا هوائية no O2 فبتساعد الـ vegetation؛ ثم مع الـ droppings بتخرج للتربة وتفضل سنوات.",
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
          "Cycle.: Soil (spores) → deep lacerated wound → susceptible animal الجرح لازم يكون غائر ومتهتك وفيه necrotic tissue → anaerobic microenvironment → فرصة للـ spores إنها تـ vegetate and multiply وتفرز toxin (exotoxin) → tetanospasmin → CNS → exaggerated muscular response to trivial stimuli.",
          "مكونات الـ Anaerobic microenvironment (سؤال متكرر) lacerated و Wound is deep.",
          "Necrotic. tissues + effused blood (halter الـ exudate أو، shoeing مسمار الـ:)مثال Foreign body.",
          "Infected. with pyogenic M. O كل ده. ischemia → lower O2 tension →",
          "Mechanism & cause of death inhibitory يعيق الـ/ ويعط ل synaptic junction of the motor neurons بيروح على Tetanospasmin بدون contraction بيحصل بعده stimulus → أي pathway → uncontrolled activity of reflexes relaxation → spasm في العضلات الهيكلية.",
          "intercostal(muscles of respiration في spasm الناتج عن Cause of death = respiratory failure muscles بتفقد القدرة على الانقباض والانبساط.) %90 أكثر من sheep؛ equine 70–90%: عالية جد ا Fatality rate.",
          "Clinical signs",
          "Stiff gait.1 — العضلات في انقباض مستمر، والحيوان واقف بـ abduction للـ. fore and hind limbs متأثر جد ا/ مفقود swift movement — أي Difficulty in backing or turning.2.",
          "Erected ears.3 (وفي العجول/البقر ممكن تبقى pendulous لاختلاف الـ.)spasm مرفوع لأعلى Tail is held out.4.",
          "Retraction. of eyelids + Protrusion of the 3rd eyelid.5",
          "Dilated. nostrils.6 masticatory muscles في الـ Lock jaws — severe spasm.7.",
          "urine retention و Constipation (spasm of sphincter ani).8.",
          "Bloat. (tympany) in ruminants.9 10 لو الحيوان وقع، يستحيل يقوم تاني..",
          "علامات مميزة على راس الحصان Erected ears + Protrusion of 3rd eyelid. Course: Ruminant 3–5: أيام؛ Equine أسبوعان.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Clinical. signs:",
          "① ساعات بتبقى الحالة tetanus ومفيش جرح ظاهر:idiopathic tetanus → ممكن الجرح في internal organ، أو حصل healing للجرح خلال الـ. incubation period.",
          "② History.",
          "Incubation period: 20–40 يوم؛ والـ incubation الطويلة بتدل على prognosis أحسن، ولو مكان الجرح قريب من الـ CNS → incubation قصيرة. bad prognosis →",
          "Lock jaws، Short incubation period، Rise of body temperature (fever)،: في Prognosis bad",
          "Ruminants.",
          "هل بنعمل Isolation & Identification؟ لا. لأن الميكروب non-invasive وموجود بس في الـ portal of هو tetanospasmin والـ، anaerobic microenvironment بتحصل في الـ multiplication والـ،الجرح entry اللي بيروح للـ. synaptic junction",
          "Zoonotic ✓ لكن مش بالمعنى العملي: لو الحصان مريض ووقفت جنبه مش هتاخد العدوى. والـ spores بتنتقل بالتلوث من التربة، مش بعدوى مباشرة — ولذلك مش. contagious",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "الأهداف الثلاثة Elimination:",
          "① للميكروب في الجرح Neutralization.",
          "② للـ toxin.",
          "③ Muscle relaxant (لأن.",
          "IV or stomach tube feeding، rectal enema، back raking،: ومعه.)spasm بيعمل tetanospasmin catheterization، و dark place — نمنع الضجة والضوء.",
          "Elimination of the cause (M.O.) ① ما toxin عشان الـ، toxin اللي فيه الـ necrotic tissue (تنظيف الجرح وشيل الـ Trimming of the wound توصلش للـ.)nerve ending",
          "Tr.. iodine و H2O2 wide safety margin — وليه؟ لأن له Antibiotic → Penicillin (Drug of Choice).",
          "ليه بناخد Overdose؟ لأن الميكروب في منطقة ischemic والـ O2 tension ضعيف و→ poor blood supply الدوا بيوصل بصعوبة، فبناخد جرعة كبيرة أو نحقن حوالين الجرح.(infiltrate penicillin around the wound) أيام Course of antibiotic: 3–5.",
          "Neutralization of the toxin ②",
          "Therapeutic dose 100 IU/kg BW: — والجرعة العلاجية تختلف عن الوقائية Anti-tetanic serum الـ serum بيعادل الـ tetanospasmin الم نتج حديثا فقط؛ واللي وصل للـ synaptic junction لا يمكن تعادله.",
          "ولذلك أقوى حماية لوقف المرض هي infiltration of antitoxin around the wound (حقن موضعي حوالين الجرح) قبل وصول الـ toxin للـ. nerve",
          "Muscle relaxant ③",
          "Chlorpromazine. 1 mg/kg b. w → والحيوان يبدأ يتحرك. فترة العلاج حوالي أسبوع (تنظيف الجرح، تغذية حركة) ويرجع لحالته الطبيعية.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Dressing of the wound.1 — الجرح لازم يفضل مغطى، ومهما حصل يفضل احتمال وجود الـ. spores :Immunization.2 lamb للـ IU 300–150 و، للحصان Anti-tetanic serum (Passive immunity): 1500–3000 IU (بتحط IU 150 عند الـ castration، والحصان بياخد الجرعة عند الـ shoeing أو عند الجرح.) الـ passive immunity بيحمي مباشرة ويستمر 15 يوم فقط؛ فلو الجرح حصل تاني بعد مدة أطول الحماية السابقة مش بتمنع العدوى.",
          "في المنطقة الـ:endemic أي حيوان بيتجرح بياخد الجرعة.",
          "→ الأجسام بتتكون ضد formaline بالـ toxoid ونعمل الـ toxin بنجيب الـ:Toxoid (Active immunity) الـ. toxin بياخد وقت أطول لبناء الحماية 20–15(يوم) وبعدها. active immunity ي عطى للحيوانات في المناطق الـ endemic وللي بيتعرض لحادث. tetanus = Toxoid.(يوم 15)= حماية فورية لكن قصيرة Anti-tetanic serum: في سطرين Passive vs Active حماية تحتاج 20–15 يوم لتكوينها لكنها active ومستمرة.",
          "واستخدامه serum ثم تجميع الـ C. tetani toxoid حقن الحيوان بـ:Preparation of anti-tetanic serum في الحيوانات المعر ضة.",
          "الـ 24 ساعة الأولى: لازم الحقن بسرعة ما يمكن؛ كلما كان الحقن في Time 0 مع الـ exposure كانت الحماية أكمل. لو اتأخر يوم → وقاية بسيطة+ متابعة.",
        ],
      },
    ],
    examPoints: [
      "afebrile، infectious not contagious، exotoxins of C. tetani، exaggerated muscular: بكلماتها Def.1 response to trivial stimuli.",
      "spores بيقتلوا الـ H2O2 و Tr. iodine و، drum-stick / terminal spore الـ.2.",
      "(= الأعراض neurotoxin)Tetanospasmin غير مهم(مقابل، hemolysis in vitro)Tetanolysin.3.",
      "deep، lacerated، necrotic tissue + effused(بعناصرها الخمسة anaerobic microenvironment الـ.4 )blood، foreign body، pyogenic M.O. → ischemia → ↓O2.",
      "=؛ والموت synaptic junction → spasm عند الـ inhibitory pathway تعطيل الـ:Mechanism.5 respiratory failure.",
      "للأبقار birth canal، للحصان shoeing/saddle/halter(لكل حيوان Risk factors الـ.6 ) للأغنام castration/shearing/docking.",
      "(non-invasive + toxin-mediated)؟ isolation & identification ليه مفيش.7.",
      "(poor blood supply و ischemia)حوالين الجرح؟ infiltration بجرعة كبيرة أو penicillin ليه.8.",
      "لاي عادل nerve واللي ارتبط بالـ، فقط recently produced بيعادل الـ Anti-tetanic serum.9.",
      "؛ therapeutic 100 IU/kg؛ الـ lamb للـ IU 300–150 للحصان و IU 3000–1500 وقائي serum: الجرعات.10 الـ toxoid 15–20 يوم.",
      "lock jaws، short I.P.، fever، ruminants: في prognosis bad الـ.11.",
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
          "Shigellosis — Sleepy foal disease ① 3 بيحصل خلال الـ. Def. It is an acute, highly fatal septicemic disease affecting newly born foals أيام الأولى من العمر، والـ foals اللي بتعيش كام يوم بتظهر عليها علامات localization في أعضاء مختلفة.",
          "Shigella. equirulis = Actinobacillus equuli الاسم القديم:Etiology neonatal infections من الـ%25 ويمثل حوالي، Importance: Fatality rate 100%.",
          "المرض أساس ا:enteric الميكروب في الـ. intestine → severe hemorrhagic enteritis + dysentery طرق العدوى(M.O. I) بالفم Ingestion.1.",
          "Umbilicus.2 (السرة) — لأن المولود حديث الولادة ممكن يتعدى من السرة.",
          "Transplacental.3 — من الأم: مفيش دليل على عزل الميكروب من الـ cervical swab، لكن الأم ممكن تكون حاملة والميكروب موجود على الـ placenta والـ birth canal، والـ foal بياخد العدوى من كده.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الحيوان ممكن يموت خلال الـ 3 أيام الأولى نتيجة العدوى بالـ. shigella وإلا، الميكروب بيفضل confined على الـ renal أو joint في مكان زي الـ localization → بعدها septicemia → في الدم toxins وبيوزع الـ intestine cortex، ويفضل موجود والحيوان يموت.",
          "Clinical signs",
          "Sudden. onset fever.1",
          "Diarrhea. + dysentery.2",
          "Rapid. respiration.3",
          "Cessation. of suckling.4",
          "Coma.5 والموت خلال 24 ساعة (ومن هنا اسم Sleepy foal — البلادة/الـ.)coma أيام 7–2 والموت خلال renal cortex → lameness والـ joints في الـ septicemia → localization لو حصل.6.",
          "P.M.",
          "Enteritis؛ Visceral congestion (بسبب الـ septicemia)؛ Petechial hemorrhage؛ Arthritis with small abscesses in renal cortex؛ turbid synovia.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "(أيام من العمر 5–3)أول Clinical signs + susceptible age.",
          "renal أو من الـ turbid synovia(Lab: bacterial isolation. Samples: feces، blood، purulent material cervical swab from the dam و،) لو الحيوان مات cortex.",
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
          "AHS. — ومنها الاسم Homeland: Africa مش:contagious مش بيتنقل من حصان لحصان، لأن العدوى بتتنقل بالـ. Culicoides فيه برنامج تحصين ضد AHS في الدول الموبوءة، لكن الـ vaccine مش مسموح بيه في مصر/شمال أفريقيا لأنه live attenuated vaccine وبيعتبر خطر إنه ينتقل للحيوانات ويسبب المرض (خصوصا قرب حدود السودان.)",
          "The organism",
          "Viscerotropic virus، arbovirus — Family: Reoviridae، Genus: Orbivirus، Species: AHSV — 9 sub-strains 2 و serotypes.",
          "بينمو على T. C (tissue culture) و ECE (embryonated chicken egg) و brain of mice. Ether resistant و. acid labile vaccine polyvalent → لازم serotypes → no antigenic cross protection 9.",
          "intra-؛ وممكني حقن CPE بيدي TC على الـ. Arbovirus = arthropod borne virus (Culicoides) الـ identification (ودهي ستخدم في death of embryo بيعمل ECE؛ وعلى الـ baby mice في cranially )strains.",
          "antisera → matching (neutralization) → serotyping و reference strains عندنا:Serotyping.",
          "History (كما ورد في الملزمة) 66–1965 الشرق الأوسط؛ 61–1959؛ Endemic in sub-Saharan Africa(؛ epizootics 7)جنوب أفريقيا 1918–1780 المغرب والجزائر وإسبانيا؛ 91–1987 إسبانيا والبرتغال؛ 91–1989 الجزائر والمغرب؛ و. Imported zebra reservoirs",
          "Host range & Cycle of infection (وفي ملاحظة أسفل الصفحة غير subacute form أو Donkeys & mules: mild.) (شديدة Horses: acute form واضحة تمام ا chronic: في acute، horses في.)mules/donkeys للفيروس (والكلاب بتظهر عندها reservoir — الزردة بتعمل Reservoir hosts: Zebra، Elephants، Dogs العدوى لكن مش بتلعب دور مهم في النقل.) الـ. Cycle: Reservoir host (Zebra/Elephant/Dogs) → Culicoides → Horses، Donkeys، Mules",
          "Culicoides (الهاموش) بياخد blood meal معاه الفيروس ثم بيقرص حيوان تاني فبتتنقل العدوى.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "AHS is a disease of the vascular endothelium in different organs resulting in different forms of ويعمل living endothelium الفيروس بيصيب الـ. mild و، illness: pulmonary (acute)، cardiac (subacute) minor damage (بيختلف حسب ضراوة السلالة)، ودرجة الإصابة بتحدد الـ:form لو في الـ lung → pulmonary/acute؛ ولو في الـ heart → cardiac/subacute؛ وفيه form بسيط. mild الأشكال الثلاثة(Forms 3)",
          "الـ 3 أشكال بتعتمد على:immunity status of the herd في منطقة موبوءة chronically بتتعرض لسنوات طويلة فبيبقى عندها partial immunity → subacute؛ ولو دخلت منطقة جديدة خالص. acute → والـ mild form ماهي إلا post vaccinal reaction، أو حيوانات مناعتها عالية جدا فمش بيظهر غير ارتفاع طفيف في درجة الحرارة ليوم أو اتنين.",
          "Acute / Pulmonary form (Dunkopf) ① (viremia)بسبب High fever.",
          "Non-purulent. conjunctivitis damage between ويعمل capillaries الـ level على endothelium — الفيروس بيدخل على الـ Dyspnea fluid → pulmonary edema → dyspnea بالـ lung والدم → الدم بيخرج ويتملى الـ alveoli.",
          "Severe. coughing (alveoli ونازلة من الـ، في سائل بروتيني air bubbles)رغوة من Nasal discharge profuse and foamy.",
          "Profuse sweating (مصاحب للـ pyrexia وبيدل على حالة سيئة.) الحيوان بيفقد توازنه ومش قادر يقف Stagger gait terminated by recumbence.",
          "Fatality. rate 90% تفريق الـ nasal discharge (سؤال متكرر Strangles → copious, purulent | Glander (nasal form) →:) tinged with blood blood stained) | AHS → foamy, profuse.",
          "Sub-acute / Cardiac form (Dikkopf) ② شائع في الـ endemic areas، وبعد incubation period طويلة 21–7(يوم.)",
          "Fever بتتطور ببطء وتستمر 18–8 يوم.",
          "وممكن، lips و eyelids،(gelatinous material)بتبقى مليانة supraorbital fossa: في منطقة الرأس Edema تمتد للـ shoulder و. chest",
          "Blue tongue of horse →(lower aspect of the tongue)خاصة الـ Oral mucosa becomes bluish نتيجة minor blood vessel damage للـ. endothelium intestine في الـ edema — مصدره الـ Mild abdominal pain.",
          "(اللي بيعمل traumatic pericarditis وبتتفوق على الـ، muffling — بتسمع صوت Hydropericardium ) وبيحصل في الأبقار pericardial friction sounds.",
          "أسبوعين course بعد Fatality rate 50%.",
          "الشرح: الـ minor b. vs of heart هي اللي بتعمل الـ illness، ووظيفة القلب بتضعف edema → في الأماكن الـ peripheral (supra cardiac form هو العرض المميز للـ edema فـ الـ. orbital fossa، lips، eyelids).",
          "Horse sickness fever (Mild form) ③",
          "Reduced. appetite؛ Moderate dyspnea؛ Non-purulent conjunctivitis أيام؛ Mild fever lasting 3",
          "P.M. lesions",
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
          "وبيتكرر في آخر الصيف والخريف(Culicoides، المرض بيظهر في الصيف مع الـ)Epidemiological features",
          "Clinical. picture، Lab diagnosis أو الموت متوقع خلال CPE و. baby mice في IC أو T. C هو أفضل عينة لعزل الفيروس في Washed RBCs أيام في الحالة الموجبة 7–2.",
          "CFT، IFA، AGID،. VN بـ serologically الفيروس المعزولي عرف خطوة بخطوةWashed RBCs طريقة تحضير الـ washed RBCs فبنجمع RBCs، الفيروس بيتعلق بالـ.1.",
          "2 دم → anticoagulant → centrifuge +الـ plasma فوق،ثم الـ، Buffy coat ثم الـ. RBCs.",
          "plasma مرات للتخلص من الـ 3 ويتكرر — phosphate buffer saline ونعمل غسيل بالـ plasma نشيل الـ.3.",
          "4 أخيرا نحل الـ washed RBCs في. saline.",
          "أيام (وده أسرع)؛ 7–5 بيقتل الجنين خلال → ECE ولو زرعنا الفيروس في الـ.بيتحلل/لو الدم اتحفظ فترة طويلة الفيروس بيتهد أيام 7–5 بيموت خلال → baby mice في IC وأحيانا الـ.",
          "Identification اتوقف يبقى ده الـ CPE لو الـ → antisera؛ بنحضن الفيروس مع الـ 9 إلى 1 من reference antisera عندنا brain of mice الجنين بيتوقف عن الحركة(أو)ECE أو بالـ.ده type للـ specific.",
          "VN. (Virus neutralization) — AGID — IFA — CFT:الاختبارات",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "مش بدون قيمة symptomatic TT و management، careful nursing لكن.دا فيروس مفيش علاج prognosis bad والـ.(فيتامينات ودعم للحفاظ على الحيوان).",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Quarantine.1 ومنع الـ reservoir host من أي حاجة بره.",
          "Insect control.2 مكافحة الـ Culicoides بأي طريقة ممكنة.",
          "لحفظ البلد، والفيروس بيقل في فترة معينة immunized، للمناطق الحدودية (الحيوانات فيها — Vaccination.3 شهور cross protection. Age 3–4 ومفيش serotypes 9 لأن فيه Polyvalent vaccine.من دخول الفيروس) annual revaccination ثم.",
        ],
      },
    ],
    examPoints: [
      "وبيأثر على، AHS: viscerotropic virus، different serotypes، transmission by Culicoides.1 endothelial lining of minor b. vs.",
      "Dunkopf (pulmonary/acute)، Dikkopf (cardiac/subacute)، horse: أشكال وأسماءها الألمانية 3 الـ.2 sickness fever (mild).",
      "بسيط mild — والـ FR: acute 90% — subacute 50%.3.",
      "nasal discharge: AHS foamy profuse، Strangles copious purulent، Glander blood تفريق الـ.4 stained.",
      "من نقص blue tongue of horse؛ و cardiac form = علامة مميزة للـ Supraorbital fossa edema.5 الأكسجين/تلف الأوعية.",
      "6 أفضل عينة للعزل washed RBCs =، وطريقة تحضيرها بالتفصيل..",
      "7 اختبارات التعريف CFT:، IFA، AGID، VN؛ وأهمية الـ ECE والـ IC في. baby mice.",
      "(cross protection بلا serotypes 9)؟ vaccine polyvalent ليه الـ.8.",
      "طرق للعدوى 3 والـ، neonatal infections من الـ Shigellosis: Actinobacillus equuli، FR 100%، 25%.9 و localization في joint و. renal cortex",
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
          "بيعمل خسائر اقتصادية outbreak والـ، وأعداد كبيرة من الإصابات في المزارع 1987، اتسجل في مصر سنة والمرض بيوقف الحياة الرياضية، ماشية تانية/وممكن يتنقل لخيول، كبيرة.",
          "The organism",
          "Orthomyxovirus — Type A وفيه نوعان:antigenically distinct",
          "① (. A equi 1 → H7N7.",
          "② A equi 2 → H3N8)H = Haemagglutinin، N = Neuraminidase :مثال. antigenic نوع الـ /السنة /البلد /رقم العزلة / type / host:التسمية حسب منظمة الصحة العالمية بالترتيب.",
          "A/equi/1/Prague/1956 و. A/equi/2/Miami/1963",
          "T.C. وممكن يتأقلم على ECE الفيروس بينمو على",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "Occurrence: world wide distribution؛ major outbreaks في أوروبا، 1961 وإنجلترا وأمريكا.1963 showing والـ racing بين الدول في الـ movement of horses انتشار المرض مرتبط بـ.",
          "الانتشار سببه حركة الحيوانات — EI في الـ Carrier مفيش.",
          "36–24 بيعيش aerosol الفيروس في الـ. aerosol infection من الحيوان المصاب بـ:Source & M.O. I (dampy stable أيام)خصوصا في الـ infective 3–8 والحيوان المصاب يفضل، ساعة.",
          "شهور 6 والصورة أخطر في الأعمار أقل من، لكن معظم الحالات أقل من سنتين، كل الأعمار ممكن تتأثر:Age.",
          "racing معظم الحالات في الصيف — بسبب زيادة حركة الخيل والعروض والـ:Seasonality.",
          ":Economic importance المرض نفسه مش خطير،لكنه بيتعارض مع training programs والـ racing viral pneumonia بيعمل serotype equi 2 والـ، قليلة جدا ومحصورة في الأعمار الصغيرة FR الـ. industry.",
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
          "pyrexia؛ بيبدأ بعد الـ moist(ثم. upper resp. t في الـ erythema و edema في الأول)بسبب Cough: dry ويستمر 3 أسابيع؛ وممكن يتحفز بـ compression على الـ. upper respiratory tract",
          "Nasal. discharge — serous",
          "Anorexia. and depression مع التعرض لـ stress → severe bronchitis و pneumonia مع. edema of the legs أهمية الـ Incubation Period في التشخيص EI → 2–3: أيام، Strangles → أسبوعان. وده اللي بيدي الـ diagnostic value وبيخلي اكتشاف الـ index case سريع، والحيوانات اللي اتحركت من مكان لمكان بتبقى مصدر العدوى.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Epidemiological. features + Clinical picture + Lab diagnosis",
          "Deep nasal swab هو أفضل عينة لعزل الفيروس في الـ allantoic cavity ثم التعريف بـ HI test reference antisera (مع Haemagglutinin inhibition).",
          ":Serological test لأن الحيوان ما بيموتش في الـ EI فمش بنعتمد على الـ isolation فقط؛ بنقيس الـ antibody ونعمل:seroconversion عينة دم في الـ convalescent period مع fold increase-4 في titre على الأقل مقارنة بالعينة الأولى. (ولو الحيوان محصن → الفرق بيبقى بسيط.)",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "متر عن الحيوانات السليمة (الفيروس ما 25 بمسافة لا تقل عن — Isolation of the infected animals.1 مسافة كبيرة) aerosol بيمشيش مع الـ.",
          "وكذلك قبل دخول الخيول للمزرعة، اللي بتتداول الخيل Disinfection of the vehicles.2.",
          "للحيوانات الجديدة قبل الاختلاط Quarantine.3.",
          "Vaccination: Bivalent inactivated vaccine — bivalent.4 لأن فيه types 2 غير مرتبطين. antigenically جدول التحصين السرسوب(/من اللبأ maternal immunity بيعتمد على الـ foal شهور)البرنامج في الـ Age of vaccination: 6.",
          "شهور ← ثم جرعة سنوية 6 بعد Booster يوم ← 21 بفاصل doses 2.",
          "(initial + booster + 6m + annual اتأخر → لازم يبدأ من الأول)/لو الجدول اتكسر.",
          "ولو الحيوان اتعرض للـ memory cells، بيكون initial + booster dose؟ لأن أثر المناعة محدود؛ الـ inactivated + booster ليه الـ booster بتحتاج inactivated وكل اللقاحات الـ.تكفي لتحييد الفيروس Ab تاني بتفرز كمية كبيرة من الـ Ag.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "وبيمنع حدوث مضاعفات strangles، أساسي زي في الـ — Complete rest.1.",
          "لأن الإجهاد بيزود شدة المرض — Stress-free stall.2.",
          "Vit-C — antioxidant effect.3 ويحافظ على الأغشية (.)form integrity",
          "Broad spectrum antibiotics.4 لمنع الـ.2nd bacterial infection",
          "Analgesic / antipyretic.5 لخفض الحرارة.",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          ": acute highly contagious، virus، mild fever + severe persistent cough.1",
          "A./equi/1/Prague/1956 وتفسير التسمية، A equi 2 (H3N8) و serotypes: A equi 1 (H7N7) 2 الـ.2",
          "I.P. 2–3.3 أيام مقابل Strangles أسبوعان.",
          "nasal discharge: EI serous | Strangles copious purulent | Glander blood stained | AHS تفريق الـ.4 foamy profuse.",
          "5 ليه مفيش Carrier في الـ EI؟ (الانتشار بحركة الخيول والـ.)aerosol.",
          "seroconversion 4-fold؛ والـ deep nasal swab → allantoic cavity → HI test: أفضل عينة.6.",
          "7 التحصين 6:، bivalent inactivated شهور، جرعتان بفاصل 21 يوم، booster 6 شهور، سنوي، ولو الجدول.",
          "اتكسر يبدأ من الأول.",
          "management (rest، stress-free، Vit-C، antibiotics، antipyretic) متر؛ والـ 25 العزل بمسافة.8.",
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
          "الفيروس بيعمل lesions في الـ small arteries → edema، وأعراض تنفسية، وفي الـ pregnant mare بيحصل abortion.",
          "ولا في حيوانات التجارب ECE الفيروس لا ينمو على. Etiology: Arterivirus — Family: Togaviridae لكن يمكن attenuation على. T. C يقاوم الـ Freezing ولا يقاوم الـ. heat وفيه antigenic type واحد.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "venereal والـ، seminal vesicle في الـ carrier state الـ. S.O. I: Infected horses + Carrier stallions transmission هي اللي بتعمل انتقال العدوى وفيها بيحصل. abortion",
          "Venereal. route و M.O. I: Respiratory route young foals منخفض جدا ما عدا في الـ:Morbidity rate: 70–90%. Fatality rate.",
          "Abortion. rate: 50%. يوم I. P: 3–14 حساب الخسارة (من الملزمة:) لو عندك pregnant mares 100 وحيوان مصاب abortion = 50%50 → جنين = خسائر اقتصادية كبيرة.",
          "Shedding & Transmission",
          "Nasal discharge، Vaginal secretion، Urine، Aborted: الفيروس في shed بيـ Infected animal",
          "Inhalation. → والانتقال بـ material",
          "Carrier stallion بيـ shed في Semen → والانتقال بـ Venereal (mating)؛ والفحل بيفضل حامل الفيروس في الـ seminal vesicle لفترة طويلة بدون أعراض، وبينقل العدوى للأفراس.",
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
          "P.M.",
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
          "T.C.، Serology، Histopathology على Clinical picture + Lab: Virus isolation أهم حاجة في الـ:histopathology تشوف الـ damage في الـ. small arteries ولازم preservation للأعضاء المصابة بـ. Formalin respiratory المرتبطة بالـ. Samples — Alive: citrated blood، nasal swabs، ocular swabs. Dead: L. n tract، والـ aborted material → inoculation في T. C ثم التعريف بـ. VNT ؛ الزيادة infection دليل titre في fold-4 — زيادة seroconversion لـ Serology: Paired serum samples البسيطة بسبب الـ. vaccination",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "2nd infection لمنع الـ antibiotic لكني عطى، No specific TT.",
          "؛ complete rest وكمية ثابتة من مياه الشرب؛ laxative food؛ Isolation of the infected animals supportive TT (Vit. A / Vit. C).",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Isolation. of the infected animals + Quarantine.1 2 كل الـ stallions في أول موسم يجب فحصها للـ. carrier state.",
          "Carrier stallions.3 تتزاوج فقط مع أفراس sero-positive (عندها مناعة أو محص نة.) من foals(أسابيع 6 من أمهات محص نة) و foals(شهور 6: — العمر Vaccination: attenuated T. C vaccine.4 أمهات غير محص نة)؛ re-vaccination سنوي ا؛ contra-indicated في الـ pregnant mares والـ foals أقل من 6 أسابيع.",
          "ليه ممنوع في الحوامل؟ لأن اللقاح ممكن يعمل abortion؛ ولأن الـ mortalities عالية في الـ foals الصغيرة.",
        ],
      },
    ],
    examPoints: [
      "+ Def.1 إن الأساس هو lesions في الـ small arteries (وده اللي بيميز الـ.)EVA resist freezing not heat واحد؛ antigenic type؛ ECE؛ لا ينمو على Arterivirus / Togaviridae.2.",
      "venereal (carrier stallion / seminal vesicle) و respiratory: طرق للعدوى 2 الـ.3.",
      "young foals منخفض ما عدا FR، يوم morbidity 70–90%، abortion 50%، I.P. 3–14: الأرقام.4.",
      "Pathogenesis: inhalation → pulmonary macrophage → bronchial L. n. → viremia → small.5 arteries (intestine/lung/uterus).",
      "ventral abdominal wall و peri-orbital في Pink eye + edema.6.",
      "7 الـ 6، vaccination: attenuated شهور 6 / أسابيع، سنوي، وممنوع في الحوامل..",
      "8 الفحل الـ carrier يتزاوج فقط مع أفراس. sero-positive.",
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
          "(EVR)",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It is an acute febrile contagious disease affecting equine. Caused by virus. Characterized",
          "by: Resp. signs — Neonatal deaths — Abortion — Neurological signs.",
          "الأمراض التنفسية في الخيل (من الملزمة Strangles • Glanders • AHS • EI • EVA • EVR:) — وكلها بتأثر على الـ training والـ showing والـ. racing",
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
          "في مزارع التربية:(breeding farms)الأعراض التنفسية محصورة في الـ young foals، والـ abortion في الأفراس.",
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
          "Abortion ②",
          "Abortion بدون premonitory signs (من غير علامات إنذارية) — وده اللي بيميزه عن الـ. EVA",
          "Outbreak of abortion بنسبة%90، وبيحصل 4–1 شهور بعد الأعراض التنفسية.",
          "Neonatal septicemia ③ بعض الـ foals المصابة in utero بتظهر عليها severe mental depression:، resp. signs، والموت خلال 3 أيام.",
          "Paralytic syndrome ④ ممكن يستمر عدة أسابيع course؛ والـ Recumbence and death؛ Paresis؛ Slight to severe ataxia.",
          "P.M.",
          "Congestion. of respiratory tract and lungs",
          "Aborted fetus: severe pulmonary congestion، focal hepatic necrosis، intranuclear acidophilic ودي أهم حاجة في الـ alveolar and bronchial epithelium في الـ inclusion bodies (IB) histopathology.",
          "Encephalomyelopathy.",
        ],
        table: {
          head: ["المكان", "النتيجة"],
          rows: [
            ["Lung", "Resp. signs"],
            ["Nervous tissue", "Paralysis & neurological signs"],
            ["(placenta، in utero )عبر الـ Feto-maternal junction", "Abortion / Still birth / Neonatal septicemia"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          ":aborted fetus + Lab في الـ Clinical picture + P.M. lesions",
          "Virus. isolation on T. C",
          "Ab في الـ fold-4 وزيادة، seroconversion →(بينهم أسبوعان paired serum samples 2)عينتان:Serology titre = infected.",
          "alveolar and bronchial epithelium في الـ Histopathology: intranuclear acidophilic IB.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "ومياه شرب ثابتة؛ laxative food؛ isolation؛ 2nd infection لمنع الـ antibiotic لكن، No specific TT supportive treatment؛ complete rest.",
        ],
      },
      {
        headingAr: "التحكم والوقاية",
        body: [
          "Vaccination.؛ Hygienic measures / disinfection؛ Quarantine؛ Isolation of the infected animals اللقاحات live (attenuated): و inactivated — الاتنين متوفرين.",
          "التحصين بيدي short term protection — لأن الـ Herpes ما بيعملش long standing immunity (بيفضل كامن/معطل في الجسم.) ي عطى عند 4–3 شهور من العمر، ويتكرر كل 4–3 شهور.",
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
      "respiratory، abortion، neonatal septicemia، paralytic syndrome: صور الإكلينيكية 4 الـ.4.",
      "aborted fetus = العلامة المميزة في الـ intranuclear acidophilic inclusion bodies الـ.5.",
      "6 الفرق عن EVA: 90% مقابل%50، والـ abortion بدون علامات إنذارية، وبيحصل 4–1 شهور بعد الأعراض..",
      "(long standing immunity مابيعملش Herpes)شهور؟ 4–3 وكل short term ليه التحصين.7.",
      "pregnant mares هو الموصى به في الـ Inactivated vaccine.8.",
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
          "Def. It is an infectious disease affecting equine, caused by virus, transmitted by mosquitoes وبيتميز بـ deranged consciousness، mild fever و locomotor disturbance تنتهي بـ paralysis and death.",
          "المرض موجود في مصر وبيظهر في صورة حالات. West Nile كانت بتتسمى في الماضي moldy corn disease / mycotoxicosis — والـ Fusarium بيعمل equine encephalomalacia (وده مرض تاني بيشتبه بيه — شوف آخر المحاضرة.)",
          "The organism 3 وله، EEV = Equine Encephalomyelitis Virus — Family: Togaviridae، Genus: Alpha virus",
          "serotypes: EEE (Eastern)، WEE (Western)، VEE (Venezuelan).",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "Occurrence: EEE → شرق نهر Mississippi؛ WEE → غربه وكندا؛ VEE → شمال أمريكا الجنوبية (أمريكا الوسطى والجنوبية.) cold blooded animals (Crocodile، snakes، amphibians) وبعض S.O. I: Swamp birds.",
          "الخيل مش مصدر العدوى: الفيروس ما بينتقلش من الخيل للخيل، والخيل بيتصاب by the way = Accidental (عرضي)؛ الـ reservoir هو الطيور المائية والزواحف، والفيروس بيتضاعف في الـ. swamp mosquitoes الناقل البيولوجي M.O. I: mainly by mosquitoes.",
          ":Morbidity حوالي%20 وتختلف حسب الظروف المناخية وعدد الـ. mosquitoes",
          "WEE. = 20–30%؛ Fatality: EEE & VEE = 40–80%",
          "Zoonotic importance ✓ (العدوى ممكن تتنقل للإنسان والقردة.) دورة الانتقال (كمار سمت في الملزمة Swamp birds & cold blooded animals → mosquitoes → Man / Horses /:) لو دخلت البيئة mosquito والـ، wildlife والدورة بتفضل قائمة في الـ. Monkeys → other birds → swamp mosquitoes المستأنسة بتنقل الفيروس للخيل والإنسان والقردة بالصدفة.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Viremia →(أسابيع 1–3)incubation period خلال الـ Infection → extensive proliferation in the blood →:",
          "① Fever، depression، anorexia.",
          "② CNS → damage of neurons → nervous signs.",
          "Clinical signs (viremia)بسبب الـ Fever، depression and anorexia.",
          "transient excitement،،مع تشنجات Early nervous signs: hypersensitivity to touch and sound tremors in muscles of the shoulders، restlessness، walking blindly in a circle، severe mental depression.",
          "ثم. Stage of Paralysis",
          "P.M.",
          "حول infiltration of lymphocytes(brain: Perivascular cuffing للـ No gross lesions. Histopathology أوعية الـ)meninges، cerebral hemorrhage، liquefactive necrosis، damage of neurons — وكلها gross مش microscopic.",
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
          "اسم آخر Swamp fever: —س مي كده لأنه بيعمل أنيميا، والـ swamp fever من الأماكن اللي فيها مياه ومستنقعات.",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It is an acute, subacute or chronic infectious disease affecting equine. Caused by virus and characterized by long relapsing illness.",
          "فيه. forms: Acute / Sub-acute / Chronic 3 و Infectious not contagious (محتاج وسيلة/عامل مساعد مش انتقال مباشر — زي الـ AIDS اللي هو.)immunodeficiency بينمو على. HIV — قريب من The organism: Family Retroviridae، Genus Lentivirus، SPP: EIA",
          "TC، و capable of antigenic drift (زي الـ)AIDS، والفيروس بيستمر لفترة طويلة 18 سنة.",
        ],
      },
      {
        headingAr: "الصورة الوبائية",
        body: [
          "(أهم في نشر العدوى carrier)والـ S.O. I: diseased animals + carrier animals.",
          "M.O. I.: Flies and mosquitoes، IU (intra-uterine)، milk to foals، instruments كل السلالات والأعمار susceptible، لكن underfed و parasitized أكثر عرضة.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "Ag presenting(→ تحطيم الفيروس وعرض مكوناته Primary entry and infection of macrophages.1 )cell.",
          "circulation في الـ Ag-Ab complexes → تكون antigenic ضد المكونات الـ Production of antibodies.2.",
          "3 الـ Ag-Ab reaction بتعمل fragility للـ RBCs مع hemolysis → أنيميا — مع إن الفيروس نفسه مش جوه الـ.",
          "RBCs، والأعراض مرتبطة بالـ. Ag-Ab complex جديد → الـ antigenic drift → variant... لكن الفيروس بيعمل virus replication للـ restraining بت Ab الـ.4",
          "Ab القديمة مابقتش توقف الفيروس new cycle → و new clinical episode = النوبات المتكررة.",
          "5 الـ Ag-Ab complex بتترسب على الـ RBCs والـ glomeruli وأماكن مختلفة..",
          "Clinical signs",
          "Petechiation. of mucosa؛ Severe anemia؛ Depression؛ Intermittent fever الـ acute form بيستمر 5–3 أيام وينتهي بالموت أو يتحول لـ subacute؛ والـ relapse بيحصل بعد 2–1 أسبوع أو 2–1 شهر.",
          "P.M.",
          "+ thrombocytopenia: والنزيف مرتبط بالأنيميا. Liver، Spleen، Kidney في Petechial hemorrhage نقص. clotting factors",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Lab: hematology، virus isolation on TC، Serology: غير مميزة؛/ صعبة clinical picture الـ:Diagnosis cELISA و AGID.",
          "blood transfusion & fluid؛ 2nd infection لمنع الـ antibiotics لكن، TT: no specific treatment therapy؛. supportive TT antigenic drift بسبب الـ vaccine؛ لا يوجد disinfection of needles؛ Prevention: Insect control.",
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
          "Moldy. corn disease = Equine encephalomalacia → mycotoxicosis by Fusarium mycotoxin مع الأكل لامتصاص الـ Charcoal:",
          "① Avoid feeding of corn meninges الـ inflammation.",
          "② لو الذرة متعفنة Prevention.",
          "③ لتقليل Fluid therapy.",
          "④ Dexamethasone.",
          "الحيوان بيبقى واقف standing position ويمشي في دواير ويموت واقف",
        ],
      },
    ],
    examPoints: [
      "WEE 20– و FR: EEE&VEE 40–80% و، وتوزيعها الجغرافي EEM: 3 serotypes (EEE/WEE/VEE).1 30%.",
      "2 ليه الخيل accidental host« »؟ والـ reservoir هو الطيور المائية والزواحف..",
      "Histopathology: perivascular cuffing، damage of neurons، liquefactive necrosis، cerebral.3 no gross lesions (و hemorrhage.",
      "على الـ Ag-Ab complex والأنيميا سببها، سنة EIA = Retroviridae/Lentivirus، antigenic drift، 18.4",
      "RBCs.",
      "cELISA و AGID؛ والتشخيص antigenic drift بسبب الـ vaccine مفيش:EIA.5.",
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
          "الـ Strongyles عائلة كبيرة فيها small & large، وخد بالك إن الـ larva والـ adult الاتنين بيعملوا المرض.",
        ],
      },
      {
        headingAr: "السبب",
        body: [
          "S. edentatus، S. equinus، Triodontophorus spp.،،(larva)الأهم — الـ Strongylus vulgaris",
          "Trichonema. spp",
          "Life cycle large intestine & colon → eggs in feces → Oral embryonated egg في الـ Adult.1.",
          "Molt.: L1 → L2 → L3 (infective stage on grasses) → ingestion → large intestine.2 بتخترق الجدار L3؛ والـ iliac artery و، وفروعه Cranial mesenteric artery في Migration.3.",
          "4 الـ larva بتقعد في الشريان حوالي شهرين 2m وتتكون بؤرة/جيب، ثم تتغذى وتتحول..",
          "L4. → serous mm. of intestine → nodules → lumen of large intestine.5 (وبعدها بترجع للـ Migration of S. equinus: portal circulation → liver → large intestine → hepatorenal ligament ). L. I والـ:. P. M الـ larvae موجودة في الـ. ligament.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "الـ: لاحظ. بتاعه origin عند الـ verminous aneurysm في الـ partial occlusion بسبب الـ:Parasitic colic large في الـ adult والـ، iliac artery أو mesenteric في الـ larva لكن الـ، fecal matter في الـ eggs intestine.",
          "Clinical signs ؛ rectal exam بالـ Verminous aneurysm؛ Anemia (ريحة كريهة جد ا)؛ Diarrhea with offensive odor",
          "Atrophy of؛ Lameness؛ Reduced appetite؛ Colic؛ Rough coat؛ Poor condition / emaciated thighs.",
        ],
        table: {
          head: ["الآلية", "الشرح والنتيجة"],
          rows: [
            ["Thromboarteritis ①", "الـ larva قعدت في الشريان 2m وعملت thrombus، وبهجرتها بتعمل damage of tunica intima"],
            ["Verminous aneurysm ②", "تمزق الـ larva للجدار thrombus + بيقلل قطر الشريان dilatation = aneurysm →؛ وبيتحس كـ pulsating swelling في الـ rectal exam"],
            ["Embolism with ③", "الـ thrombus بيبقى emboli بتتنقل لشرايين صغيرة infarction → في الأوعية اللي بتغذي"],
            ["infarction", "جدار الأمعاء Severe colic →"],
            ["Partial occlusion of ④", "occlusion جزئي Verminous lameness → في الأرجل الخلفية: العضلة بتشتغل over"],
            ["iliac artery", "( )بيمشي وبعدين يتعب muscle fatigue → lameness → بيقل O2 والـ working"],
            ["Blood sucking ⑤", "الـ adult بيمتص الدم Anemia →"],
            ["Enteritis ⑥", "نتيجة تغذية وتكسير الـ Strongylus"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "Rectal. exam → verminous aneurysm؛ Parasitological exam → eggs؛ Clinical picture ملاحظة: الـ eggs بتتشابه بين الأنواع، والـ adult في الـ. large intestine",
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
          "Life. cycle of the fly: egg → larvae → pupa → fly flies (الـ Life cycle of Habronema: Adult in stomach → eggs hatch in intestine → L1 → feces بتتغذى عليها larva of fly (L1) → adult fly carrying L3 in mouth parts → deposition →) على eye / wound / mouth.",
          "إزاي بتتحول لـ Summer Sore؟",
          "لو الـ adult fly حطت الـ L3 حول الفم/الشفتين Gastric habronemiasis → (الدورة الطبيعية للطفيلي بتكمل poor condition:، colic،.)nematode → stomach → catarrhal gastritis → inappetance لكن لو الـ deposition حصل على wound exudate أو ocular discharge → Cutaneous أو Ophthalmic",
          "Habronemiasis؛ والـ L3 بتفضل تعمل irritation في الجلد/العين، والدورة ما بتكملش في الـ. stomach في العين medial canthus → severe inflammatory granuloma — no tendency to heal:، ولو اتشالت بترجع تاني بسبب استمرار deposition الـ L3 → وده اللي بيخليها. Summer Sore",
          "L3. للـ fly → deposition → بيجذب الـ limb → exudate في الـ Wound",
          "Clinical signs",
        ],
        table: {
          head: ["النوع", "الأعراض"],
          rows: [
            ["Gastric", "Poor condition، Rough coat، Colic، Reduced appetite"],
            ["Cutaneous", "withers — no tendency to heal و leg، head في الـ Granulomatous lesions"],
            ["Conjunctival", "watery ocular discharge — not responding to ophthalmic مع Conjunctivitis"],
            ["(Ophthalmic)", "therapy"],
          ],
        },
      },
      {
        headingAr: "التشخيص",
        body: [
          "Diagnosis.: clinical picture، seasonal incidence، skin biopsy surgical interference، Trichlorphon 40 mg/kg، Treatment: Ivermectin 0.2 mg/kg (Equivil) granulomatous lesion لتقليل الـ local antibiotic + corticosteroid.",
          "(fly)لتقليل الـ Prevention: control of flies، treatment of wounds، disposal of manure.",
          "Horse Bots — Gastrophilus larvae infestation ③",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's a parasitic disease of equine caused by Gastrophilus larvae، characterized by poor frequent attacks of colic و condition.",
          "Etiology.: G. nasalis، G. haemorrhoidalis، G. intestinalis :Cycle of infection الـ fly الكبيرة بتقعد حوالي 5 أسابيع كـ fly وبتطير، وبتضع الـ eggs على forearm بتاع الحيوان licking → enhancement of hatching → (و egg → hatch → larvae → →)m. m. stomatitis stomach (wall spinated segmented).",
          "الـ larvae بتقعد حوالي 10 شهور في الـ perforation of، severe gastritis، stomach → irritation stomach، severe peritonitis.",
          "الـ larva بتنزل مع الـ feces، لونها أحمر/بني، segmented، حوالي cm 2، وأوقات بتنزل من البوز/مع الـ vomiting.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "كتير larvae (وجود Pathogenesis: Stomatitis • Gastritis • Perforation • Interference with digestion بيقلل الـ digestion ميكانيكي ا.) ؛ وممكن Cl. findings: Poor condition، Poor appetite، Mild colic، Decrease in the ability of work stomach الـ perforation بسبب death.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "Presence. of eggs on hair (shoulder / forearm).1",
          "Presence. of larvae in feces.2",
          "Presence. of larvae in the stomach during P. M.3 تنبيه من الملزمة (غلط شائع:) الـ Bot مش cestoda ولا trematoda — هي larva of fly بتقعد في الـ stomach.",
        ],
      },
      {
        headingAr: "العلاج",
        body: [
          "→ غير مناسب للخيول Treatment: Ivermectin 0.2 mg/kg oral (Equivil). NB: injectable Ivomec",
          "Macrolides.",
          "periodical؛ faecal control؛ control of larvae by treatment؛ Control: control of flies by repellent medication.",
          "Dourine ④",
        ],
      },
      {
        headingAr: "التعريف",
        body: [
          "It's a venereal disease of equine. Caused by Trypanosoma equiperdum. Characterized by:",
          "genital edema — dermal plaques — terminal paralysis.",
          "free و T. evansi — undulating membrane مشابه لـ/ مش متميز Morphology: T. equiperdum flagellum.",
          "الـ T. equiperdum مش بيفضل في الدم، إنما في. tissue fluid",
          "Dourine. و EVA: في الخيل venereal الأمراض الـ:N. B :Occurrence اتشال من أوروبا وأمريكا الشمالية، لكن لسه موجود في بعض مناطق أفريقيا وآسيا وأمريكا الجنوبية. Transmission: by coitus.",
          "Clinical signs في الأنثى والذكر Mucoid vaginal and urethral discharge.",
          "Recurrent. fever scrotum في edema (♀)؛ و abdominal wall — وممكن يمتد للـ udder و Edema in the genitalia، vulva و prepuce — وممكن يمتد للـ.(♂)abdominal wall flank في منطقة الـ ulcerative plaques و Ulceration of the genital mucosa.",
          "(terminal paralysis)الـ Invasion to CNS → nervous signs: incoordination، ataxia، paralysis.",
        ],
      },
      {
        headingAr: "التشخيص",
        body: [
          "لكن blood film (ممكن في detection of the protozoan difficult؛ Diagnosis: clinical picture، CFT صعب يظهر.) anaphylaxis — مع الحرص من الـ Diminazene aceturate و Treatment: Quinapyramine sulphate in equines.",
          "control of؛ elimination of mares و castration of stallion؛ Control: detection of infected animal breeding.",
        ],
      },
    ],
    examPoints: [
      "thromboarteritis → aneurysm →(بالترتيب pathogenesis آليات للـ 6 الـ:Strongylosis.1 )embolism/infarction → partial occlusion iliac → bl. sucking → enteritis.",
      "(عند المجهود partial occlusion + muscle fatigue)بتحصل؟ verminous lameness ليه الـ.2.",
      "pulsating swelling كـ rectal exam بتتحس بالـ verminous aneurysm الـ.3.",
      "Ivermectin. 0.2 mg/kg، Thiabendazole 66 mg/kg، Mebendazole 5–10 mg/kg: الجرعات.4 » والـ no tendency to heal«(وعلامة gastric / cutaneous / conjunctival)صور 3 الـ:Habronema.5 medial canthus.",
      "Bots. (eggs on hair، larvae in feces، larvae in stomach at PM) طرق لتشخيص الـ 3 الـ.6 والعلاج مع خطر الـ، علامات المميزة 3 الـ، tissue fluid في Dourine: venereal، T. equiperdum.7 anaphylaxis.",
    ],
  },
  {
    slug: "mange-oxyuris",
    courseSlug: "horse-diseases",
    order: 15,
    lectureAr: "المحاضرة 10",
    titleAr: "الجرب والأوكسيورس",
    titleEn: "Mange and Oxyuris",
    sourcePages: "صفحات 148–141 (دفتر ص 8–1، وينتهي بـ)»Done, Shams«",
    sections: [
      {
        headingAr: "التعريف",
        body: [
          "Mange ①",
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
          "Adult.",
          "طريقة عمل الـ mites الـ mite بتخترق جسم الحيوان وتمارس نشاطها عن طريق deep burrowing = تخترق جدار الـ epidermis وتعمل. tunnels مثال. Sarcoptic → severe irritation:",
          "وفي حالة:superficial بتشتغل على سطح الشعر/الـ superficial layer → irritation → مثال Psoroptic:",
          "و. Chorioptic :Psoroptic in sheep خطير جدا لدرجة إنه notifiable disease في العالم ، لأنه مباشر بيصيب الحيوانات+ بيموت بسرعة في الشمس.",
        ],
      },
      {
        headingAr: "طريقة الحدوث",
        body: [
          "epidermis تحت الجلد فلازم تقتل الـ tunnels بتعمل mite لأن الـ Deep burrowing → severe irritation.1.",
          "Tunnel. formation means destruction of cells → release of histamine → severe itchy reaction.2 exudation of serous fluid → once exposure to air it does dryness → crust → مع استمرار الحكة.3 formation.",
          "4 الشعر+ تكرار الحكة hyperkeratosis → → زيادة في سمك الجلد thickness وشكل الجلد يبقى wrinkled.",
          "وأحيان ا covered with chalky like material",
          "Hosts & Species dogs، equine، camels، human، cattle: بتصيب Sarcoptic.",
          "Cattle →؛ host: Camel → var. camellia حسب الـ different variants — وله G: Sarcoptic scabiei dogs → var. canis؛ equine → var. equi؛ var. bovis.",
          "كل variant بيعمل. specific effect to exert its effect / lesion on its host",
          "Cross infection من mange بين الإنسان والحيوان موجود، لكن في الإنسان بتبقى— transient dermatitis مش بتكمل، فمش خطيرة على الإنسان (ولو أصاب الإنسان بيصيب مجموعة بسيطة من الشعر وممكن يعمل التهاب وإحمرار حوالين المنطقة.)",
        ],
      },
      {
        headingAr: "الأعراض",
        body: [
          "Irritation.، tunnels، destruction of cells، release of histamine، itching، behavioral disorders",
          "Gross lesion: erythema؛ انقباض الجلد مع الحكة الشديدة يخلي الجلد يتجعد؛ والحيوان بيحتك في أي حاجة فيعمل جروح، وأحيانا يبقى wrinkled والجلد. miserable أشكال الـ mange في الخيل وعلاقتها بالتشخيص (مهم)",
          "Sarcoptic.؛ والباقي في الحيوان هو dogs → Otodex / Demodex / Sarcoptic",
          "Life cycle & Mode of transmission أسابيع Life cycle of mites take 3–4.",
          "الاختلاط بالحيوان والراعي اللي بيلمس الحيوان inanimate object → → الحيوان يفرك جسمه في الجدار فيترك mites في المكان.(different stages) هل كل الـ stages infective؟ لأ — فيه stage معينة فقط سائدة. Larva / nymph / Adult:",
          "الـ stages تعيش on wall أو saddle أو brush أو ropes of animal لمدة تصل إلى أسبوعين.",
          "(The problem of mange: recurrency سؤال مهم) الإصابة → hatching بتفضل بعد العلاج وبتفقس بعدين → eggs ليه المرض بيرجع تاني؟:",
          "① ملايين من الـ /الأدوات/الأبواب/موجودة على الجدار nymph و larva و Adult الـ:may reinfected again.",
          "② ترجع تنتقل لواحد تاني → grooming/الفرشة.",
          "علاج (Frequent application of medication:",
          "① الحل mange اللي حواليه) → وكده تقدر تتخلص تماما من الـ +الحيوان.",
          "② Care about the surrounding area.",
        ],
        table: {
          head: ["Form", "المكان", "الميكروب المتوقع في الـ skin scraping"],
          rows: [
            ["Head mange ①", "منطقة الرأس", "Sarcoptic scabiei var. equi"],
            ["Body mange ②", "منطقة البطن", "Psoroptic"],
            ["Leg or tail mange ③", "الـ leg / tail", "Chorioptic"],
          ],
        },
      },
      {
        headingAr: "العلاج",
        body: [
          ":Topical كل الـ — acaricides مثال. Diazinon، Pyrethrin:الـ crust بتتشقق والـ acaricide يوصل جوه emollient effect on skin + rapid repair of the skin؛ وكمان بيعمل mite ويموت الـ.",
          "يوم للمنطقة المصابة لو است خدم أكتر من دورة حياة كاملة 21 العلاج بيعمل مفعوله خلال.",
          "Systemic: Ivermectin مرة كل 14 يوم،مرتين.",
          "soaking the instruments and أو acaricide spray:اضرب عين على البيئة المحيطة بالحيوان:البيئة + disinfect.",
          "mite منظار الأذن(— تشوف الـ)otoscope وبتتكشف بالـ Otodex، العلامة المميزة وجود:dog mange في mites للتخلص من الـ ear drops بتتحرك جوه تجويف الأذن؛ وبنقط.",
          "② Oxyuris قصير male سم (طويلة) والـ 8 حوالي Adult female؛ الـ large intestine بتعيش في الـ nematode نوع من.",
          "وعشان fecal matter، في الـ eggs وبتخرج الـ، الأم لا تسلك في التغذية. hatch larva وتـ eggs بتحط female الـ ؛ ومعاها anal opening من الـ eggs كده مش بتعمل علامات وجودها في الأمعاء ولا في البراز — بتطلع تدفع الـ anal opening → Oxyuris فوق وبيخليها تلزق في المنطقة اللي حوالين الـ eggs بيربط الـ cement material.",
          "(. Treatment: Piperazine)can get rid of it وأثر، في المنطقة اللي حواليها dermatitis وبيمثل anal opening irritation → itch reaction:، الأعراض الحكة بيعمل حاجات .",
          "تلاقي البيض موجود؛ وأحيانا → perineum ارفع الذيل وامسح شريط لزق واضح على منطقة الـ:Diagnosis",
          "Oxyuris. وتشوف الـ anal opening شريط اللزق بيدخل على الـ",
        ],
      },
    ],
    examPoints: [
      "(erythema، alopecia، crusts، itchy reaction)بعناصره الأربعة mange الـ Def.1.",
      "(Otodex ear، Demodex hair follicle)مكان كل واحد+ mites أجناس من الـ 5 الـ.2.",
      "superficial (Psoroptic/Chorioptic) مقابل deep burrowing (Sarcoptic).3.",
      "scraping (head → Sarcoptic var. equi، body → Psoroptic، في الخيل وعلاقتها بالـ forms 3 الـ.4 leg/tail → Chorioptic).",
      "5 الـ life cycle 3–4 أسابيع، والـ stages تعيش على الأدوات أسبوعين، والـ infective stages.",
      "(larva/nymph/adult).",
      "frequent medication + surrounding area: بتحصل؟ والحل recurrency ليه الـ.6.",
      "يوم 21 والـ،(يوم مرتين 14 مرة كل Ivermectin)Topical (Diazinon، Pyrethrin) + systemic.7.",
      "perineum والتشخيص بشريط اللزق على الـ، cement material، anal irritation، سم Oxyuris: female 8.8.",
    ],
  },
];

export const { animals, courses, lessons } = validateCourses(animalsRaw, coursesRaw, lessonsRaw);
