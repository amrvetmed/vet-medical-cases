# تشغيل التعليقات على الموقع

التعليقات تحت كل حالة بتشتغل بحساب Firebase بتاعك (خدمة من جوجل، مجانية على خطة Spark، ومش محتاجة كارت).
كل اللي هتعمله مرة واحدة، وبعد كده مفيش حاجة تتغير.

**مهم:** لحد ما الخطوات تخلص والإعدادات تتحط، التعليقات مش هتظهر خالص على الموقع. مفيش أي حاجة بايظة في الصفحات.

---

## الخطوات (مرة واحدة)

1. افتح `console.firebase.google.com` واختار **Create a project**.
   - الاسم: `vetmed-comments`
   - اقفل **Google Analytics** لو ظهر (مش محتاجينه).
   - اضغط **Create project** واستنى ثانية.

2. من القايمة الشمال: **Build → Authentication** → **Get started**.
   - افتح تبويب **Sign-in method**.
   - اختار **Anonymous** → **Enable** → **Save**. (دي اللي بتخلي أي زائر يكتب من غير حساب.)
   - ولو عايز تدخل إنت بحساب جوجل: اختار **Google** → **Enable** → اختار إيميل الدعم → **Save**.

3. في نفس صفحة Authentication: تبويب **Settings** → **Authorized domains** → **Add domain**.
   - اكتب: `amrvetmed.github.io`
   - **Add**.

4. من القايمة الشمال: **Build → Firestore Database** → **Create database**.
   - اختار **Production mode**.
   - اختار أقرب مكان ليك (مثلاً `europe-west`).
   - **Create**.

5. في Firestore: تبويب **Rules**.
   - امسح كل اللي مكتوب، والصق محتوى ملف `firestore.rules` اللي في المشروع.
   - **Publish**.

6. من إعدادات المشروع (الترس جنب Project Overview) → **Your apps** → أيقونة الويب `</>`.
   - الاسم: `vetmed` → **Register app**.
   - هتلاقي كود فيه `firebaseConfig = { ... }`.
   - **ابعتلي الكائن ده زي ما هو** (مش سر، عادي يتحط في الكود).

7. بعد ما التعليقات تتنشر على الموقع: الإدارة محتاجة هوية ثابتة، فافتح أي حالة وضيف `?admin` في آخر اللينك، وبعدين اضغط زرار الدخول بحساب جوجل اللي هيظهر في خانة النقاش.
   - من **Firebase → Authentication → Users** خد الـ **UID** بتاع الحساب اللي دخلت بيه.
   - **ابعتلي الـ UID** ده.

8. في Firestore: **Start collection** باسم `admins`.
   - **Document ID**: نفس الـ UID بتاعك بالحرف.
   - أضف أي حقل، مثلاً `name` وقيمته اسمك.
   - **Save**.

خلاص. من اللحظة دي انت المشرف.

---

## اللي هتقدر تعمله كمشرف

- **حذف أي تعليق أو رد** من أي حالة، من زر الإدارة اللي جوه صفحة الحالة.
- **حظر أي شخص** من التعليق تاني (الحظر بالحساب، مش بالجهاز).
- **إلغاء الحظر** في أي وقت.
- كل التعليقات والردود على كل الحالات في مكان واحد جوه زر **الإدارة**، والردود معلّم عليها "رد".

## اللي محتاجينه منك في الآخر

1. كائن `firebaseConfig` (من الخطوة 6).
2. الـ `UID` بتاع حسابك (من الخطوة 7).

بعدهم الإعدادات بتتحط في `site.config.json` والموقع بيتنشر، وبس.

## ملاحظات

- الزائر بيكتب اسمه بنفسه من غير حساب، فالاسم مش موثّق بحساب جوجل. اللي بيمنع التجاوز هو الحظر: كل متصفح له هوية مؤقتة في فايربيز، والإدارة بتحظر الهوية دي فيتوقف عن الكتابة.
- أي حد يكتب اسمه يقدر يقرا ويكتب تعليق، ما عدا المحظورين.
- صاحب التعليق يقدر يحذف تعليقه هو، والمشرف يقدر يحذف أي تعليق.
- الردود مستوى واحد: أي حد داخل يقدر يرد على تعليق، والرد بيظهر تحت التعليق الأصلي.
- تعليق عليه ردود مايتحذفش قبل الردود: لازم تمسح الردود الأول، عشان مفيش ردود تفضل معلقة لوحدها.
- القيم اللي بتتبعت (apiKey وappId وغيرهم) مش أسرار، ومصممة إنها تتحط في كود الموقع. الحماية الحقيقية في ملف `firestore.rules`.

---

## لو محرر القواعد مش بيفتح على الموبايل

محرر القواعد في Firebase Console مش بيفتح على بعض متصفحات الموبايل (بيفضل يحمّل ومش بيخلص). البديل إنك تنشر الملف من **Google Cloud Shell** (`shell.cloud.google.com`) بحسابك، من غير أي مفتاح خاص.

الأسهل: من Cloud Shell شغّل سطر واحد، وهو بيعمل كل حاجة:

```bash
curl -sL https://raw.githubusercontent.com/amrvetmed/vet-medical-cases/main/scripts/deploy-rules.sh | bash
```

ولو حبيت تعملها بإيدك، دي الخطوتين اللي شغالين فعلاً.

الأولى: اعمل نسخة قواعد جديدة (`body.json` فيه `{"source": {"files": [{"name": "firestore.rules", "content": "..."}]}}` والمحتوى هو نص `firestore.rules`):

```bash
TOKEN="$(gcloud auth print-access-token)"
curl -s -X POST "https://firebaserules.googleapis.com/v1/projects/vetmed-comments/rulesets" \
  -H "Authorization: Bearer $TOKEN" \
  -H "x-goog-user-project: vetmed-comments" \
  -H "Content-Type: application/json" \
  -d @body.json
```

الثانية: اربط القواعد دي بإصدار Firestore (`rulesetName` هو الاسم اللي رجع من الخطوة الأولى):

```bash
curl -s -X POST "https://firebaserules.googleapis.com/v1/projects/vetmed-comments/releases" \
  -H "Authorization: Bearer $TOKEN" \
  -H "x-goog-user-project: vetmed-comments" \
  -H "Content-Type: application/json" \
  -d '{"name":"projects/vetmed-comments/releases/cloud.firestore","rulesetName":"projects/vetmed-comments/rulesets/..."}'
```

**مهم:** هيدر `x-goog-user-project: vetmed-comments` لازم في كل نداء لما تكون بتستخدم توكن حسابك (مش حساب خدمة). من غيره السيرفر بيرد `400 INVALID_ARGUMENT` من غير أي تفاصيل، وده بيضيّع وقت كبير في تخمين السبب.

---

## تفعيل الكتابة من غير حساب (Anonymous)

الزائر بيكتب اسمه وتعليقه على طول، من غير حساب جوجل. في الخلفية الموقع بيعمل له هوية مؤقتة (Anonymous) في فايربيز، والهوية دي بتفضل محفوظة في متصفحه، وبيها يقدر يمسح تعليقه، والإدارة تقدر تحظره.

**لازم المزوّد ده يكون مفعّل في المشروع**، ولو مش مفعّل، خانة التعليق بتقول "خانة التعليق مش جاهزة دلوقتي" ومحدش يقدر يكتب.

من Cloud Shell، سطر واحد:

```bash
P=vetmed-comments; T=$(gcloud auth print-access-token)
curl -sS -X PATCH "https://identitytoolkit.googleapis.com/admin/v2/projects/$P/config?updateMask=signIn.anonymous.enabled" \
  -H "Authorization: Bearer $T" -H "x-goog-user-project: $P" -H "Content-Type: application/json" \
  -d '{"signIn":{"anonymous":{"enabled":true}}}'
```

الرد بيبقى JSON فيه `"anonymous": {"enabled": true}`. ونفس الحاجة من الكونسول: **Authentication → Sign-in method → Anonymous → Enable**.

هيدر `x-goog-user-project` لازم هنا كمان، زي نشر القواعد، لأن النداء بيتعمل بتوكن حسابك.

**قواعد Firestore ما بتحتاجش أي تغيير:** هوية الزائر المؤقتة بتدّي `request.auth.uid` زي أي حساب تاني، فالشروط الحالية (`request.auth != null` و `uid == request.auth.uid`) بتتحقق عادي.

### دخول الإدارة بحساب جوجل

لو صاحب الموقع عايز يدخل بحساب جوجل عشان الـ UID يبقى ثابت، يفتح أي صفحة حالة ويزوّد `?admin` في آخر اللينك، مثلاً:

`https://amrvetmed.github.io/vet-medical-cases/cases/1/?admin`

هيظهر زرار دخول صغير في خانة النقاش. وبعد الدخول بيظهر زرار "الإدارة" لو الـ UID متسجل في `site.config.json` وفي مستند `admins/<uid>`.
