"""Builds the case challenges from the cases already published on the site.

Each challenge carries the case's own history and signs, a diagnosis question with
the correct label and three alternatives, the step-by-step reveal built from the
case's own sections, and the authored questions from scripts/challenge-spec.json.

Nothing here invents clinical content: the case text is copied from
src/data/cases.json, and every question's answer is stated in that case.

Run: python3 scripts/build_challenges.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CASES = os.path.join(ROOT, 'src/data/cases.json')
SPEC = os.path.join(ROOT, 'scripts/challenge-spec.json')
OUT_DIR = os.path.join(ROOT, 'public/data/challenges')

# أنواع الحالات على الموقع بتتجمع في أربع مجموعات للاختيار.
SPECIES_OF_TYPE = {
    'cattle': 'cattle',
    'buffalo': 'cattle',
    'horse': 'horses',
    'sheep': 'sheep-goats',
    'goat': 'sheep-goats',
    'dog': 'pets',
    'cat': 'pets',
    'camel': 'camels',
    'bird': 'poultry',
    'rabbit': 'rabbits',
    'exotic': 'wildlife',
    'other': 'donkeys',
}

SPECIES_AR = {
    'cattle': 'الأبقار والجاموس',
    'horses': 'الخيول',
    'sheep-goats': 'الأغنام والماعز',
    'pets': 'الكلاب والقطط',
    'camels': 'الجمال',
    'poultry': 'الدواجن',
    'rabbits': 'الأرانب',
    'wildlife': 'الحياة البرية',
    'donkeys': 'الحمير',
}


# حالات مكررة: نفس الحالة اتنشرت مرتين على الموقع، فبتتغطى مرة واحدة.
# فاضية دلوقتي: الحالة 49 (تكرار للحالة 30) اتشالت من cases.json وبقى مسارها
# بيحوّل على 30.
DUPLICATE_CASES = {}


def sentences(text, limit=4, max_chars=260):
    """أول جمل الحالة، زي ما هي، من غير أي تعديل على الكلام."""
    if not text:
        return []
    if isinstance(text, list):
        text = ' '.join(str(x) for x in text)
    parts = re.split(r'(?<=[.!?])\s+', re.sub(r'\s+', ' ', text).strip())
    out, used = [], 0
    for part in parts:
        if not part:
            continue
        if used >= max_chars or len(out) >= limit:
            break
        out.append(part)
        used += len(part)
    return out


def steps_of(case):
    """الخطوات من أقسام الحالة نفسها، بترتيبها، واللي مش موجود مش بيتعمل."""
    steps = []
    # التاريخ والأعراض ظاهرين فوق في الكارت نفسه، فالخطوات بتبدأ من اللي
    # بعدهم: الأعراض اللي بتوجّه التشخيص، وبعدها التشخيص والتفريق والعلاج.
    # الأعراض كمان ظاهرة فوق، فالخطوات بتبدأ من التشخيص نفسه ومن ليه
    # الأعراض بتوصّله، وبعدها التفريق والعلاج والنتيجة. أي قسم مش موجود في
    # الحالة مش بيتعمل له خطوة، مش عنوان فاضي.
    if case.get('diagnosisEn'):
        steps.append({'key': 'diagnosis', 'title': 'التشخيص، وليه الأعراض بتوصّله', 'lines': sentences(case['diagnosisEn'], limit=4, max_chars=600)})
    if case.get('differentialDiagnosisEn'):
        steps.append({'key': 'differential', 'title': 'التشخيص التفريقي', 'lines': sentences(case['differentialDiagnosisEn'], limit=3, max_chars=400)})
    if case.get('treatmentProtocolEn'):
        steps.append({'key': 'treatment', 'title': 'العلاج', 'lines': sentences(case['treatmentProtocolEn'], limit=4, max_chars=500)})
    if case.get('outcomeEn'):
        steps.append({'key': 'outcome', 'title': 'النتيجة', 'lines': sentences(case['outcomeEn'], limit=3, max_chars=400)})
    return steps


def main():
    cases = {c['id']: c for c in json.load(open(CASES, encoding='utf-8'))}
    spec = json.load(open(SPEC, encoding='utf-8'))
    by_species = {}
    for entry in spec['cases']:
        case = cases.get(entry['id'])
        if not case:
            print('case missing, skipped:', entry['id'])
            continue
        species = SPECIES_OF_TYPE.get(case.get('animalType') or '')
        if not species:
            print('species not mapped, skipped:', entry['id'], case.get('animalType'))
            continue
        questions = []
        for q in entry['questions']:
            assert len(q['options']) == 4, q['prompt']
            assert 0 <= q['answer'] < 4, q['prompt']
            questions.append(q)
        challenge = {
            'id': case['id'],
            'species': species,
            'titleAr': case['title'],
            'titleEn': case.get('titleEn') or '',
            'animalAr': case.get('animalTypeAr') or '',
            'history': sentences(case.get('historyEn') or '', limit=4),
            'signs': (case.get('clinicalSignsEn') or [])[:5],
            'diagnosis': entry['diagnosis'],
            'options': [entry['diagnosis']] + entry['distractors'],
            'steps': steps_of(case),
            'questions': questions,
            'source': {
                'title': case.get('sourceTitle') or '',
                'journal': case.get('sourceJournal') or '',
                'year': case.get('sourceYear') or '',
                'url': case.get('sourceUrl') or '',
            },
            'caseHref': f"/cases/{case['id']}/",
        }
        by_species.setdefault(species, []).append(challenge)

    os.makedirs(OUT_DIR, exist_ok=True)
    total = 0
    for species, items in by_species.items():
        items.sort(key=lambda c: int(c['id']) if c['id'].isdigit() else 0)
        payload = {
            'species': species,
            'speciesAr': SPECIES_AR[species],
            'updated': '2026-12-24',
            'challenges': items,
        }
        raw = json.dumps(payload, ensure_ascii=False, separators=(',', ':')).encode()
        open(os.path.join(OUT_DIR, species + '.json'), 'wb').write(raw)
        total += len(items)
        print('%-12s %2d challenges, %6d bytes' % (species, len(items), len(raw)))

    # كل حالة منشورة على الموقع لازم يكون لها تحدي. السطور اللي تحت بتطبع
    # الحالات اللي لسه من غير تحدي، عشان أي دفعة جديدة تبان على طول.
    have = {c['id'] for c in spec['cases']}
    missing = [c for c in cases.values() if str(c['id']) not in have and str(c['id']) not in DUPLICATE_CASES]
    dupes = [c for c in cases.values() if str(c['id']) in DUPLICATE_CASES]
    if dupes:
        print('duplicates of an already covered case, skipped: %s' % ', '.join(
            '%s (same as %s)' % (c['id'], DUPLICATE_CASES[str(c['id'])]) for c in dupes))
    if missing:
        print('cases without a challenge (%d):' % len(missing))
        for c in missing:
            print('  %s  %s  %s' % (c['id'], c.get('animalType'), (c.get('titleEn') or '')[:70]))
    else:
        print('cases without a challenge: none')
    print('total challenges', total)


if __name__ == '__main__':
    main()
