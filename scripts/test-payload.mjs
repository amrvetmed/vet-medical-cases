// حمولة إشعار تجريبي، عشان نتأكد إن التسليم شغال من غير ما نستنى نشر محتوى جديد.
// بتتكتب في /tmp/payload.json وscripts/send-push.mjs هي اللي بتبعتها.
const payload = {
  count: 1,
  title: 'جديد على VetMed',
  body: 'ده إشعار تجريبي — لو وصلك يبقى الإشعارات شغالة',
  url: 'https://amrvetmed.github.io/vet-medical-cases/',
  tag: 'vetmed-test',
};

console.log(JSON.stringify(payload, null, 2));
