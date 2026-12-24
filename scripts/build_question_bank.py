"""Builds the question-bank files from the course exams that already ship on the site.

Every question keeps its lesson link, its answer hash and its explanation exactly as
the exam has it. The only thing added here is the grouping: species (from the course
the exam belongs to) and body system (a table below, one line per lesson).

Run: python3 scripts/build_question_bank.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'public', 'data', 'questions')

# exam file -> (species, courseSlug, salt constant)
EXAMS = [
    ('src/data/exam.ts', 'horses', 'horse-diseases', 'EXAM_SALT'),
    ('src/data/sheep-exam.ts', 'sheep-goats', 'sheep-diseases', 'SHEEP_EXAM_SALT'),
    ('src/data/pets-exam.ts', 'pets', 'pets-diseases', 'PETS_EXAM_SALT'),
    ('src/data/cattle-bacterial-exam.ts', 'cattle', 'cattle-bacterial', 'CATTLE_BACTERIAL_EXAM_SALT'),
    ('src/data/cattle-viral-exam.ts', 'cattle', 'cattle-viral', 'CATTLE_VIRAL_EXAM_SALT'),
    ('src/data/cattle-parasitic-exam.ts', 'cattle', 'cattle-parasitic', 'CATTLE_PARASITIC_EXAM_SALT'),
    ('src/data/calf-exam.ts', 'cattle', 'calf-diseases', 'CALF_EXAM_SALT'),
]

SPECIES_AR = {
    'horses': 'الخيول',
    'sheep-goats': 'الأغنام والماعز',
    'pets': 'الكلاب والقطط',
    'cattle': 'الأبقار والجاموس',
}

# جسم/جهاز لكل درس. الترتيب هنا هو ترتيب العرض في الصفحة.
SYSTEMS = [
    ('respiratory', 'الجهاز التنفسي'),
    ('digestive', 'الجهاز الهضمي'),
    ('skin', 'الجلد'),
    ('nervous', 'الجهاز العصبي'),
    ('reproductive', 'الجهاز التناسلي'),
    ('udder', 'الضرع'),
    ('urinary', 'الجهاز البولي'),
    ('musculoskeletal', 'العظام والمفاصل'),
    ('eye', 'العين'),
    ('blood', 'الدم والنواقل'),
    ('cardiovascular', 'القلب والأوعية'),
    ('neonatal', 'حديثي الولادة'),
    ('systemic', 'أمراض عامة'),
]
SYSTEM_AR = dict(SYSTEMS)

LESSON_SYSTEM = {
    # horses
    'strangles': 'respiratory',
    'glanders': 'respiratory',
    'glanders-like-diseases': 'skin',
    'tetanus': 'nervous',
    'african-horse-sickness': 'systemic',
    'equine-influenza': 'respiratory',
    'eva': 'reproductive',
    'evr': 'reproductive',
    'eia': 'blood',
    'equine-encephalomyelitis': 'nervous',
    'strongylosis': 'digestive',
    'habronemiasis': 'skin',
    'mange-oxyuris': 'skin',
    'heartworm': 'cardiovascular',
    # sheep and goats
    'blue-tongue': 'systemic',
    'border-disease': 'reproductive',
    'rift-valley-fever': 'systemic',
    'ppr-stomatitis': 'digestive',
    'sheep-goat-pox': 'skin',
    'orf': 'skin',
    'caseous-lymphadenitis': 'skin',
    'ccpp': 'respiratory',
    'foot-rot': 'skin',
    'listeriosis': 'nervous',
    'enterotoxaemia': 'digestive',
    'moldy-corn-disease': 'nervous',
    'coenurosis': 'nervous',
    'echinococcus': 'digestive',
    'fascioliasis': 'digestive',
    'paramphistomiasis': 'digestive',
    'roundworms': 'digestive',
    'verminous-bronchitis': 'respiratory',
    'pge': 'digestive',
    'scrapie': 'nervous',
    'oestrus-ovis': 'respiratory',
    'hemorrhagic-septicemia': 'systemic',
    'clostridium-novyi': 'systemic',
    'braxy': 'digestive',
    'bordetella-bronchiseptica': 'respiratory',
    'feline-mycoplasma': 'respiratory',
    'toxoplasmosis': 'systemic',
    'ticks': 'blood',
    'sarcoptic-mange': 'skin',
    'demodectic-mange': 'skin',
    'ear-mite': 'skin',
    'lice': 'skin',
    'hepatozoonosis': 'blood',
    'hookworms': 'digestive',
    'dipylidium': 'digestive',
    'shigellosis': 'digestive',
    # pets
    'canine-distemper': 'systemic',
    'canine-parvovirus': 'digestive',
    'infectious-canine-hepatitis': 'systemic',
    'kennel-cough-cirdc': 'respiratory',
    'rabies': 'nervous',
    'feline-panleukopenia': 'systemic',
    'feline-infectious-peritonitis': 'systemic',
    'feline-leukemia-virus': 'blood',
    'feline-calicivirus': 'respiratory',
    'feline-uri-fhv1': 'respiratory',
    'chlamydia-felis': 'eye',
    'fleas': 'skin',
    'ehrlichiosis': 'blood',
    'leptospirosis': 'systemic',
    'fungal-diseases': 'skin',
    # cattle, bacterial
    'actinobacillosis': 'digestive',
    'actinomycosis': 'digestive',
    'anthrax': 'systemic',
    'blackleg': 'musculoskeletal',
    'bacillary-hemoglobinuria': 'blood',
    'brucellosis': 'reproductive',
    'tuberculosis': 'respiratory',
    'paratuberculosis': 'digestive',
    'mastitis': 'udder',
    'cbpp': 'respiratory',
    'pneumonic-pasteurellosis': 'respiratory',
    'septicemic-pasteurellosis': 'systemic',
    'esd': 'skin',
    'ibk': 'eye',
    'dermatophilosis': 'skin',
    # cattle, viral
    'fmd': 'systemic',
    'vesicular-stomatitis': 'digestive',
    'bvd-md': 'systemic',
    'bef': 'systemic',
    'mcf': 'systemic',
    'ibr-ipv': 'respiratory',
    'akabane': 'reproductive',
    'chlamydiosis': 'reproductive',
    'lsd': 'skin',
    'bhv2': 'skin',
    'buffalo-pox': 'skin',
    'cowpox': 'skin',
    'pseudocowpox': 'skin',
    'papillomatosis': 'skin',
    'ebl': 'blood',
    'bse': 'nervous',
    # cattle, parasitic
    'ticks-blood-parasites': 'blood',
    'babesiosis': 'blood',
    'theileriosis': 'blood',
    'anaplasmosis': 'blood',
    # calves
    'ascariasis': 'digestive',
    'coccidiosis': 'digestive',
    'infectious-diarrhea-calves': 'digestive',
    'brd': 'respiratory',
    'oral-necrobacillosis': 'digestive',
    'navel-ill': 'neonatal',
    'joint-ill': 'neonatal',
}


def parse_exam(path, salt_name):
    src = open(os.path.join(ROOT, path), encoding='utf-8').read()
    salt = re.search(r"export const %s = '([^']+)'" % salt_name, src)
    salt = salt.group(1) if salt else ''
    out = []
    # each question object starts with id: "..." and ends before the next one
    for m in re.finditer(r'\{\s*id:\s*"([^"]+)",\s*lesson:\s*"([^"]+)",\s*lessonTitleAr:\s*"([^"]*)",\s*'
                         r'prompt:\s*"((?:[^"\\]|\\.)*)",\s*options:\s*\[(.*?)\],\s*'
                         r'answerHash:\s*[\'"]([a-f0-9]{64})[\'"],\s*explanationB64:\s*[\'"]([^\'"]*)[\'"],?\s*\}',
                         src, re.S):
        qid, lesson, title_ar, prompt, opts_raw, ahash, expl = m.groups()
        options = re.findall(r'"((?:[^"\\]|\\.)*)"', opts_raw)
        out.append({
            'id': qid,
            'lesson': lesson,
            'lessonTitleAr': title_ar,
            'prompt': prompt,
            'options': options,
            'answerHash': ahash,
            'explanationB64': expl,
            'salt': salt,
        })
    return out


import base64
import hashlib

AUTHORED = os.path.join(ROOT, 'scripts', 'authored-questions.json')
BANK_SALT = 'vetmed-bank'


def lesson_titles():
    src = open(os.path.join(ROOT, 'src/data/courses.ts'), encoding='utf-8').read()
    out = {}
    for m in re.finditer(r'slug:\s*"([a-z0-9-]+)",\s*courseSlug:\s*"([a-z0-9-]+)",\s*order:\s*\d+,\s*'
                         r'lectureAr:\s*"[^"]*",\s*titleAr:\s*"([^"]*)"', src):
        out[(m.group(2), m.group(1))] = m.group(3)
    return out


def authored_questions():
    if not os.path.exists(AUTHORED):
        return []
    data = json.load(open(AUTHORED, encoding='utf-8'))
    titles = lesson_titles()
    out = []
    for q in data:
        assert 0 <= q['answer'] < len(q['options']), q['id']
        assert len(q['options']) == 4, q['id']
        digest = hashlib.sha256(('%s%s%s' % (BANK_SALT, q['id'], q['answer'])).encode()).hexdigest()
        expl = base64.b64encode(q['explanation'].encode()).decode()
        out.append({
            'id': q['id'],
            'salt': BANK_SALT,
            'prompt': q['prompt'],
            'options': q['options'],
            'answerHash': digest,
            'explanationB64': expl,
            'lesson': q['lesson'],
            'lessonTitleAr': titles.get((q['course'], q['lesson']), q['lesson']),
            'course': q['course'],
            'species': q['species'],
            'system': q['system'],
        })
    return out


def main():
    by_species = {}
    missing = []
    for path, species, course, salt_name in EXAMS:
        qs = parse_exam(path, salt_name)
        for q in qs:
            system = LESSON_SYSTEM.get(q['lesson'])
            if not system:
                missing.append(q['lesson'])
                continue
            by_species.setdefault(species, {}).setdefault(system, []).append({
                'id': q['id'],
                'salt': q['salt'],
                'prompt': q['prompt'],
                'options': q['options'],
                'answerHash': q['answerHash'],
                'explanationB64': q['explanationB64'],
                'lesson': q['lesson'],
                'lessonTitleAr': q['lessonTitleAr'],
                'course': course,
            })
    authored = authored_questions()
    for q in authored:
        system = q['system'] or LESSON_SYSTEM.get(q['lesson'])
        by_species.setdefault(q['species'], {}).setdefault(system, []).append({
            k: q[k] for k in ('id', 'salt', 'prompt', 'options', 'answerHash', 'explanationB64',
                              'lesson', 'lessonTitleAr', 'course')
        })
    print('authored questions merged:', len(authored))
    if missing:
        print('lessons without a system:', sorted(set(missing)))
    os.makedirs(OUT_DIR, exist_ok=True)
    total = 0
    for species, systems in by_species.items():
        payload = {
            'species': species,
            'speciesAr': SPECIES_AR[species],
            'updated': '2026-12-24',
            'systems': [
                {'key': key, 'ar': SYSTEM_AR[key], 'questions': systems[key]}
                for key, _ in SYSTEMS if key in systems
            ],
        }
        raw = json.dumps(payload, ensure_ascii=False, separators=(',', ':')).encode()
        open(os.path.join(OUT_DIR, species + '.json'), 'wb').write(raw)
        n = sum(len(s['questions']) for s in payload['systems'])
        total += n
        print('%-12s %3d questions in %d systems, %d bytes' % (species, n, len(payload['systems']), len(raw)))
    print('total', total)


if __name__ == '__main__':
    main()
