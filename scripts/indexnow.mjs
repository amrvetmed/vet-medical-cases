// يبلّغ IndexNow (Bing وياندكس) بكل لينكات الموقع بعد النشر.
// المفتاح لازم يكون متاح على الموقع نفسه في public/<key>.txt، عشان الخدمة تتأكد
// إن اللي بيبلّغ هو صاحب الموقع.
const KEY = 'bc7770328a38798b09964b55b0017f67';
const HOST = 'amrvetmed.github.io';
const KEY_LOCATION = `https://${HOST}/vet-medical-cases/${KEY}.txt`;
const SITEMAP = `https://${HOST}/vet-medical-cases/sitemap.xml`;

const xml = await (await fetch(SITEMAP)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter(Boolean);
if (urlList.length === 0) {
  console.error('sitemap is empty, nothing submitted');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});
const body = await res.text();
console.log(`submitted ${urlList.length} urls, status ${res.status}`, body.slice(0, 200));
if (!res.ok) process.exit(1);
