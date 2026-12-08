import type { VeterinaryCase, Article, Category, Testimonial } from '@/types';

// أضف حالاتك البيطرية هنا
export const veterinaryCases: VeterinaryCase[] = [
  {
    id: '1',
    title: 'التهاب الخصية والبربخ بالسالمونيلا في ثور هولشتاين',
    titleEn: 'Salmonella Typhimurium epididymo-orchitis in a Holstein bull',
    animalType: 'cattle',
    animalTypeAr: 'أبقار',
    breed: 'Holstein-Friesian',
    age: '1.5 years',
    gender: 'male',
    historyEn:
      'A 1.5-year-old Holstein-Friesian bull was brought to the Veterinary Hospital of Assiut University with anorexia and a persistent fever. The fever had not responded to oxytetracycline and flunixin meglumine given over the previous 15 days. On presentation the left scrotum was enlarged to about three times its normal size and felt hot, and the testis and epididymis were hard and painful on palpation.',
    clinicalSignsEn: [
      'Anorexia and persistent fever for about two weeks',
      'Fever that did not respond to oxytetracycline and flunixin meglumine',
      'Left scrotal enlargement to roughly three times its normal size',
      'Heat and induration of the left testis and epididymis',
      'Pain on external palpation of the scrotum',
    ],
    diagnosisEn:
      'Unilateral necrotising intratubular pyogranulomatous orchitis and epididymitis with severe peri-orchitis, caused by Salmonella enterica serovar Typhimurium, together with splenomegaly. Salmonella Typhimurium was recovered from the testis, epididymis and spleen, and the isolate carried the virulence genes stn, avrA and sopB.',
    differentialDiagnosisEn: [
      'Brucellosis (Brucella abortus or Brucella melitensis)',
      'Other bacterial orchitis, for example Trueperella pyogenes or Escherichia coli',
      'Orchitis following trauma to the scrotum',
      'Testicular neoplasia',
      'Hydrocele or scrotal hernia',
    ],
    treatmentProtocolEn:
      'The bull had already received oxytetracycline and flunixin meglumine for 15 days without response, and the report describes a diagnostic investigation rather than a treatment trial. After clinical examination the animal was slaughtered, and samples of the affected testis, epididymis and spleen were collected post-mortem for microbiological and histopathological examination. No treatment protocol was evaluated in this report.',
    outcomeEn:
      'The bull was slaughtered. Culture and histopathology of the affected tissues confirmed Salmonella Typhimurium infection with necrotising pyogranulomatous orchitis and epididymitis, and the spleen showed changes consistent with spread beyond the genital tract. Because a food-producing animal was involved, the authors stress the zoonotic and food-safety side of Salmonella in cattle.',
    practicalTipsEn:
      'This report is a reminder that a bull with a hot, painful, enlarged scrotum that does not answer to routine antibiotics needs a diagnosis, not another course of the same drug. Sampling the affected tissue gave the answer here. Salmonella belongs on the list of causes of orchitis in cattle, particularly where the farm has a history of enteric disease.',
    educationalNotesEn:
      'Useful for students learning how a clinical suspicion becomes a confirmed diagnosis: gross findings first, then culture and histopathology of the affected organ, then virulence gene detection to characterise the isolate. Note also that the genital tract can be colonised during systemic spread, which is why the spleen was examined as well.',
    images: [],
    category: 'أمراض تناسلية',
    categoryEn: 'Reproductive disorders',
    system: 'Reproductive System',
    systemEn: 'Reproductive System',
    date: '2020-04-24',
    veterinarian: 'مستشفى جامعة أسيوط البيطري',
    difficulty: 'advanced',
    origin: 'egypt',
    sourceTitle:
      'Salmonella Typhimurium Triggered Unilateral Epididymo-Orchitis and Splenomegaly in a Holstein Bull in Assiut, Egypt: A Case Report',
    sourceAuthors: 'Manal A. M. Mahmoud, Gaber Megahed, Mohamed S. Yousef, Fatma Abo Zakaib Ali, Rania S. Zaki, Hanan H. Abdelhafeez',
    sourceJournal: 'Pathogens',
    sourceYear: '2020',
    sourceDoi: '10.3390/pathogens9040314',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7238186/',
  },
  {
    id: '2',
    title: 'فتق المثانة والأمعاء بعد حادث طريق في قط',
    titleEn: 'Traumatic entero-cystocele in a cat, repaired surgically',
    animalType: 'cat',
    animalTypeAr: 'قطط',
    breed: 'Shirazi',
    age: '5 months',
    gender: 'male',
    historyEn:
      'A 5-month-old male Shirazi cat weighing 3 kg was referred to Mansoura Veterinary Teaching Hospital, Mansoura University, Egypt, five days after a road traffic accident. The owner had noticed a swelling in the caudal ventral abdomen on the day of the trauma, and persistent straining with an inability to urinate began the following day.',
    clinicalSignsEn: [
      'Soft ventral swelling in the caudal abdomen',
      'Persistent straining',
      'Inability to urinate from the day after the trauma',
      'Ultrasonography showed the urinary bladder and intestine outside the abdominal cavity',
    ],
    diagnosisEn:
      'Entero-cystocele: herniation of the urinary bladder and a loop of intestine through a 3 cm defect in the caudal abdominal wall, with both organs lying extra-abdominally in the left femoral area. The left inguinal ring could be palpated separately, so this was not an inguinal hernia.',
    differentialDiagnosisEn: [
      'Inguinal hernia',
      'Urethral obstruction or urolithiasis',
      'Rupture of the urinary bladder with uroabdomen',
      'Abdominal wall haematoma or seroma',
      'Peritonitis after trauma',
    ],
    treatmentProtocolEn:
      'Exploratory coeliotomy through a caudal ventral midline incision under general anaesthesia with intramuscular xylazine (1 mg/kg) and ketamine (10 mg/kg). After dissecting the subcutaneous fat, the herniated intestine and urinary bladder were found outside the abdomen. Both organs were judged viable and were reduced without complication. The 3 cm abdominal wall defect was closed by suturing the external rectus abdominal muscle with 3-0 PDS in a simple continuous pattern, and the subcutaneous tissue and skin were closed routinely.',
    outcomeEn:
      'Clinical signs resolved after surgery and the cat urinated and defecated normally. A telephone follow-up three months later found no problems with defecation or micturition.',
    practicalTipsEn:
      'A cat that cannot urinate after a road accident needs the urinary tract imaged before anything else, because a herniated bladder looks like a normal abdominal swelling from the outside. Here ultrasonography located the organs before surgery, and checking that the bladder and bowel were viable decided whether resection was needed.',
    educationalNotesEn:
      'A good example of why the anatomy matters: the defect sat just left of the midline while the inguinal ring was separate, which is what separates a traumatic abdominal wall hernia from an inguinal one. Students can also see how a short clinical history, imaging and a plain herniorrhaphy fit together.',
    images: [],
    category: 'جراحة الأنسجة الرخوة',
    categoryEn: 'Soft tissue surgery',
    system: 'Urinary System',
    systemEn: 'Urinary System',
    date: '2016',
    veterinarian: 'مستشفى منصورة الجامعي البيطري',
    difficulty: 'intermediate',
    origin: 'egypt',
    sourceTitle: 'Diagnosis and surgical repair of entero-cystocele in a cat',
    sourceJournal: 'Open Veterinary Journal',
    sourceYear: '2016',
    sourceDoi: '10.4314/ovj.v6i3.3',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5079425/',
  },
  {
    id: '3',
    title: 'علاج عيب جلدي واسع في قط بغشاء جنيني بقري',
    titleEn: 'A large feline skin defect managed with a xenogeneic bovine amniotic membrane',
    animalType: 'cat',
    animalTypeAr: 'قطط',
    breed: 'Domestic cat',
    age: '8 months',
    gender: 'female',
    historyEn:
      'An 8-month-old female domestic cat weighing 1.9 kg, unvaccinated, was presented to a clinic in Alexandria, Egypt, in June 2025 with severe purulent discharge from the subcutaneous tissue and extensive sloughing of the skin over the dorsolateral trunk. The lesion covered about 12 to 15 per cent of the body surface area and had appeared a few days after a large single dose of subcutaneous fluids given while the cat was treated for calicivirus infection.',
    clinicalSignsEn: [
      'Extensive skin sloughing over the dorsolateral trunk, about 12–15% of body surface area',
      'Purulent discharge from exposed subcutaneous tissue',
      'Wet, fragile and friable skin consistent with necrosis and secondary infection',
      'Lethargy, hyperthermia and markedly reduced appetite',
    ],
    diagnosisEn:
      'Extensive skin necrosis with secondary infection after subcutaneous fluid therapy, managed as a large open wound. Bovine amniotic membrane preserved in 1% propolis was used as a xenogeneic biological dressing.',
    differentialDiagnosisEn: [
      'Necrosis from pressure or from the volume of the fluid bolus',
      'Bacterial pyoderma with necrosis',
      'Burn or thermal injury',
      'Ischaemic skin necrosis',
      'Skin lesions associated with calicivirus infection',
    ],
    treatmentProtocolEn:
      'The cat was first stabilised and the infection brought under control: amoxicillin–clavulanic acid at 15 mg/kg every 12 hours for five days, wound cleaning twice daily with sterile saline and povidone-iodine, and amikacin spray applied over the exposed subcutaneous layer. After five to seven days the wound bed was dry and clean enough for grafting. Bovine amniotic membrane preserved in 1% propolis was applied under general anaesthesia with xylazine (0.5 mg/kg), ketamine (5 mg/kg) and propofol, after debridement. A second membrane application followed 30 days later.',
    outcomeEn:
      'The wound closed progressively, from 97.1 cm² at the start to complete epithelialisation by day 33, with full functional recovery and hair regrowth by day 74. No recurrence, infection or excessive scarring was reported.',
    practicalTipsEn:
      'Read the sequence, not just the dressing: the membrane went on only after several days of antibiotics and cleaning had turned a wet infected wound into a dry, clean bed. Skipping that preparation is the usual reason a biological dressing fails. The report also shows why a large skin defect in a cat is worth photographing and measuring at every visit.',
    educationalNotesEn:
      'A teaching case on wound bed preparation and on the difference between a graft and a dressing. Note the measured endpoints, surface area at the start and days to epithelialisation, which is how wound progress should be recorded rather than described vaguely.',
    images: [],
    category: 'أمراض الجلد',
    categoryEn: 'Dermatology',
    system: 'Integumentary System',
    systemEn: 'Integumentary System',
    date: '2026-03-25',
    veterinarian: 'عيادة بيطرية — الإسكندرية، مصر',
    difficulty: 'intermediate',
    origin: 'egypt',
    sourceTitle:
      'Successful management of a large feline skin defect using xenogeneic bovine amniotic membrane: a case report',
    sourceAuthors: 'Alaa Waleed, Howaida Abu-Ahmed, Mostafa Kassem, Hoda Elkhenany',
    sourceJournal: 'BMC Veterinary Research',
    sourceYear: '2026',
    sourceDoi: '10.1186/s12917-026-05389-9',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13064387/',
  },
  {
    id: '4',
    title: 'داء الديكتوفيم في كلبة: إصابة كلوية وخارج كلوية',
    titleEn: 'Dioctophymosis in a dog with renal and extra-renal colonization',
    animalType: 'dog',
    animalTypeAr: 'كلاب',
    breed: 'Mixed breed',
    age: 'about 2 years',
    gender: 'female',
    historyEn:
      'A mixed-breed female dog, about two years old, was rescued from a highway in a rural area of Bahia State, Brazil, on 1 January 2025 and taken to the city of Rio de Janeiro. She showed no clinical signs and was examined as a routine pre-operative screen before an ovariohysterectomy.',
    clinicalSignsEn: [
      'No clinical signs reported; the findings came from routine screening',
      'Abdominal ultrasonography showed loss of normal parenchyma in the right kidney with a hyperechoic capsule',
      'Tubular structures in the abdominal cavity suggestive of free nematodes',
    ],
    diagnosisEn:
      'Unilateral renal and extra-renal dioctophymosis: adult Dioctophyme renale in the right kidney with free nematodes in the abdominal cavity, found incidentally in an asymptomatic rescued dog.',
    differentialDiagnosisEn: [
      'Renal neoplasia',
      'Renal cyst or hydronephrosis',
      'Other renal parasites such as Capillaria plica',
      'Free abdominal fluid or haemorrhage',
      'Renal abscess',
    ],
    treatmentProtocolEn:
      'Right nephrectomy combined with ovariohysterectomy, carried out after clinical, laboratory and cardiological assessment. The procedure was uneventful.',
    outcomeEn:
      'Eight adult Dioctophyme renale were removed. The dog recovered well after surgery, with no complications reported in the paper.',
    practicalTipsEn:
      'An asymptomatic dog can still carry a serious parasite load. Here a routine pre-surgical ultrasound found the kidney lesion and the free worms, which changed the operation from a routine spay to a nephrectomy plus spay. Screening before elective surgery earns its cost in cases like this.',
    educationalNotesEn:
      'Good for students revising how a parasite is confirmed: ultrasonography raised the suspicion and surgery provided the specimens. Note that the dog came from an area where the parasite is endemic, which is the part of the history that makes the ultrasound findings believable.',
    images: [],
    category: 'أمراض الكلى',
    categoryEn: 'Nephrology',
    system: 'Urinary System',
    systemEn: 'Urinary System',
    date: '2026-03-04',
    veterinarian: 'Rio de Janeiro, Brazil (published case)',
    difficulty: 'intermediate',
    origin: 'international',
    sourceTitle: 'Dioctophymosis in a dog: renal and extra-renal colonization',
    sourceAuthors:
      'Mariana Santos Ribeiro, Bernardo Cesar Perrone, Jussara Peters Scheffer, Adriana Fróes Barbosa, Raquel Gómez Cavalcante, Alynne da Silva Barbosa',
    sourceJournal: 'Brazilian Journal of Veterinary Medicine',
    sourceYear: '2026',
    sourceDoi: '10.29374/2527-2179.bjvm007425',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12970566/',
  },
  {
    id: '5',
    title: 'التواء كامل للقولون الصاعد مع تشوهات مساريقية في حصان',
    titleEn: 'Complete volvulus of the ascending colon with mesenteric anomalies in a horse',
    animalType: 'horse',
    animalTypeAr: 'خيول',
    breed: 'Not reported',
    age: '17 years',
    gender: 'male',
    historyEn:
      'A 17-year-old gelding was referred to the Tehran University Veterinary Hospital in October 2012 for a metacarpal wound together with severe abdominal distension and acute colic. The wound was treated over about a month and biopsy showed clear healing. Before discharge the colic signs returned and the horse died suddenly.',
    clinicalSignsEn: [
      'Severe abdominal distension',
      'Acute colic',
      'Metacarpal wound that was healing well',
      'Dilated large intestine palpated per rectum',
    ],
    diagnosisEn:
      'Complete volvulus of the ascending colon with multiple mesenteric anomalies of unknown aetiology, with haemoperitoneum and perforation of the bowel wall found at post-mortem examination.',
    differentialDiagnosisEn: [
      'Left dorsal displacement of the large colon',
      'Other large colon displacement or impaction',
      'Strangulating small intestinal lesion',
      'Peritonitis',
      'Gastric rupture',
    ],
    treatmentProtocolEn:
      'The metacarpal wound was treated over about a month. When acute colic developed, a ventral midline exploratory laparotomy was performed and a complete volvulus of the ascending colon with multiple mesenteric abnormalities was identified. A post-mortem examination was carried out immediately after death.',
    outcomeEn:
      'The horse died. Post-mortem examination found a large volume of sanguineous, foul-smelling fluid with pus in the abdominal cavity from a perforated bowel wall. Death was attributed to complications of the volvulus, including neurogenic and hypovolaemic shock, intestinal perforation and peritonitis.',
    practicalTipsEn:
      'A horse being treated for something else can be brewing a surgical colic, and the two problems are easy to keep separate in your head. Sudden severe distension in a horse already hospitalised deserves a full colic work-up, not a wait-and-see. The report is also a reminder that some mesenteric anomalies are only found at surgery or post-mortem.',
    educationalNotesEn:
      'A useful case for discussing why colic signs can be misleading: the initial problem was orthopaedic, and the abdominal catastrophe came late. Compare the per rectum findings with the laparotomy and post-mortem findings to see how the diagnosis was reached.',
    images: [],
    category: 'أمراض الجهاز الهضمي',
    categoryEn: 'Gastrointestinal disorders',
    system: 'Digestive System',
    systemEn: 'Digestive System',
    date: '2013',
    veterinarian: 'طهران، إيران (حالة منشورة)',
    difficulty: 'advanced',
    origin: 'international',
    sourceTitle: 'A report of left dorsal displacement of the large colon in a tropical horse',
    sourceJournal: 'Asian Pacific Journal of Tropical Biomedicine',
    sourceYear: '2013',
    sourceDoi: '10.1016/S2221-1691(13)60072-6',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3634933/',
  },
  {
    id: '6',
    title: 'التهاب بقايا الرحم بعد علاج بالتاموكسيفين في كلبة مستأصلة الرحم',
    titleEn: 'Stump pyometra in a spayed dog treated with tamoxifen',
    animalType: 'dog',
    animalTypeAr: 'كلاب',
    breed: 'Poodle cross',
    age: '2 years',
    gender: 'female',
    historyEn:
      'A 2-year-old spayed female poodle cross weighing 23.7 kg was referred to the emergency service of the University of Florida veterinary teaching hospital for a cystic structure in the caudal abdomen, which the referring veterinarian had aspirated during an attempted cystocentesis. She had been spayed at 7 months of age, when marked abdominal adhesions and free abdominal fluid were found, and had been diagnosed a year earlier with sclerosing encapsulating peritonitis, for which she was receiving tamoxifen.',
    clinicalSignsEn: [
      'Cystic structure in the caudal abdomen',
      'Swollen vulva with vulvar discharge',
      'No other clinical signs reported; the dog had been well otherwise',
    ],
    diagnosisEn:
      'Stump pyometra in a spayed bitch without an ovarian remnant, developing during long-term tamoxifen treatment for sclerosing encapsulating peritonitis. Ultrasonography identified the fluid-filled uterine stump, and anti-Müllerian hormone, progesterone and oestradiol testing together with histopathology showed no ovarian tissue.',
    differentialDiagnosisEn: [
      'Ovarian remnant syndrome',
      'Abscess of the uterine stump or vagina',
      'Cystic bladder lesion or urachal remnant',
      'Neoplasia of the uterus or vagina',
      'Cystic structure related to the previous peritonitis',
    ],
    treatmentProtocolEn:
      'Exploratory laparotomy with removal of the uterine stump. Tamoxifen was discontinued. No ovarian remnant tissue was identified during surgery, and the hormonal testing and histopathology agreed with that finding.',
    outcomeEn:
      'The dog recovered uneventfully after surgery and tamoxifen was stopped. The report concludes that a stump pyometra can develop without ovarian remnant tissue in a dog receiving tamoxifen.',
    practicalTipsEn:
      'A spayed bitch with vulvar discharge is not automatically an ovarian remnant case. This report shows the exception, and it shows the work needed to prove it: surgery, hormone testing and histopathology together. If a patient on tamoxifen develops vulvar swelling or discharge, the drug belongs in the conversation.',
    educationalNotesEn:
      'A case for teaching how a diagnosis is excluded, not only how it is made. Each test here ruled out the common explanation rather than confirming the rare one, which is what makes the report worth reading.',
    images: [],
    category: 'أمراض تناسلية',
    categoryEn: 'Reproductive disorders',
    system: 'Reproductive System',
    systemEn: 'Reproductive System',
    date: '2022',
    veterinarian: 'University of Florida (USA)',
    difficulty: 'advanced',
    origin: 'international',
    sourceTitle: 'Stump pyometra in a spayed female dog secondary to tamoxifen',
    sourceAuthors: 'Caryn Ehrhardt, Adesola Odunayo, Kristina Pascutti, Jose Carvajal, Kathleen Ham, Autumn Nourse Harris',
    sourceJournal: 'Veterinary Medicine and Science',
    sourceYear: '2022',
    sourceDoi: '10.1002/vms3.1041',
    sourceUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9857122/',
  },
];

// أضف مقالاتك هنا
export const articles: Article[] = [
  // مثال على هيكل المقال:
  /*
  {
    id: '1',
    title: 'عنوان المقال',
    titleEn: 'Article Title',
    excerpt: 'ملخص المقال...',
    content: 'محتوى المقال الكامل...',
    category: 'التصنيف',
    author: 'اسم الكاتب',
    date: '2024-01-01',
    image: '/article-image.jpg',
    tags: ['وسم1', 'وسم2'],
  },
  */
];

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
