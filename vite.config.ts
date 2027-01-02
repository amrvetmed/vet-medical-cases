import path from "path"
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'
import { veterinaryCases } from "./src/data/cases"
import { articles } from "./src/data/articles"
import { companies } from "./src/data/companies"
import { fieldTips } from "./src/data/tips"
import { animals, courses, lessons } from "./src/data/courses"
import { addedIndex } from "./src/data/added-index"

// The site address lives in site.config.json, so renaming the repo or moving to
// a custom domain means editing that one file instead of several.
const site = JSON.parse(readFileSync(new URL("./site.config.json", import.meta.url), "utf-8"))
const SITE_URL = String(site.siteUrl).replace(/\/+$/, "")
const BASE = String(site.base).endsWith("/") ? String(site.base) : String(site.base) + "/"

// Every fixed route the router has, with the <head> text that route should carry.
// Case pages are not listed by hand: they come from src/data/cases.ts below, so a
// new case gets its own page, title and sitemap entry on the next build.
const ROUTES: { path: string; title: string; description: string }[] = [
  {
    path: "about",
    title: "عن الموقع | VetMed – منصة التعليم البيطري",
    description:
      "تعرّف على VetMed: منصة تعليمية بيطرية للطلاب والخريجين، حالات سريرية حقيقية منشورة مع مصدرها، وشرح تشخيصي وعلاجي لكل حالة.",
  },
  {
    path: "cases",
    title: "الحالات البيطرية | VetMed",
    description:
      "حالات بيطرية سريرية منشورة ومصدرها موثّق: التاريخ المرضي والأعراض والتشخيص والعلاج والنتيجة، مصنّفة حسب الحيوان والجهاز.",
  },
  {
    path: "courses",
    title: "الكورسات | VetMed",
    description:
      "ملخصات محاضرات مرتبة حيوان ← كورس ← درس: أمراض الخيل وأمراض الأغنام والماعز، كل درس بعلاماته وتشخيصه وعلاجه ونقاط الامتحان.",
  },
  {
    path: "exam",
    title: "امتحن نفسك | VetMed",
    description:
      "بنك أسئلة الكورسات وتحدي الحالة في صفحة واحدة: اختار النوع والجهاز وجاوب، أو خد حالة من غير تشخيص وقول التشخيص.",
  },
  {
    path: "categories",
    title: "التصنيفات | VetMed",
    description:
      "تصنيفات الحالات البيطرية حسب الجهاز والحيوان، اختار التصنيف اللي يهمك ووصل للحالات المنشورة فيه.",
  },
  {
    path: "articles",
    title: "المقالات | VetMed",
    description: "مقالات تعليمية في الطب البيطري للطلاب والخريجين، بتتضاف تدريجياً.",
  },
  {
    path: "tips",
    title: "نصائح من الفيلد | VetMed",
    description:
      "نصائح عملية من طبيب بيطري شغال في العيادة: حاجات بتفرق في الشغل اليومي، مكتوبة زي ما هي من الفيلد.",
  },
  {
    path: "search",
    title: "بحث سريع | VetMed",
    description:
      "ابحث في كل حالات الموقع والمقالات ودروس الكورسات من مكان واحد، بالعربي أو بالإنجليزي، من غير نت.",
  },
  {
    path: "signs",
    title: "ابحث بالعَرَض | VetMed",
    description:
      "اكتب العَرَض اللي شايفه على الحيوان والصفحة تجيب الحالات البيطرية اللي فيها نفس العَرَض، بالنص اللي الحالة قالته، مع فلتر لنوع الحيوان وعدد الحالات لكل عَرَض.",
  },
  {
    path: "drugs",
    title: "الأدوية البيطرية | VetMed",
    description:
      "ابحث باسم المنتج اللي على الرف أو بالمادة الفعالة، وتشوف المادة الفعالة بتركيزها والشكل الدوائي والشركة. الجرعة بتظهر بس لما يكون ليها مصدر منشور.",
  },
  {
    path: "dose",
    title: "حاسبة الجرعة | VetMed",
    description:
      "اكتب الوزن والجرعة بالمجم لكل كجم والتركيز، وتطلعلك الكمية المطلوبة على طول. الحاسبة بتحسب على الأرقام اللي بتكتبها، مش بتقترح جرعة.",
  },
  {
    path: "bank",
    title: "بنك الأسئلة | VetMed",
    description:
      "أسئلة امتحانات بيطرية مقسّمة حسب الحيوان والجهاز، كل سؤال باختياراته وجوابه الصحيح وشرحه من الحالة أو المحاضرة اللي اتاخد منها.",
  },
  {
    path: "cards",
    title: "تحدي الحالة | VetMed",
    description:
      "حالة من غير تشخيص: اقرا التاريخ المرضي والأعراض وقول التشخيص، ولو مش عارف الصفحة تشرحلك خطوة خطوة، وبعدها ثلاثة أسئلة على نفس الحالة.",
  },
  {
    path: "values",
    title: "القيم الطبيعية | VetMed",
    description:
      "المدى الطبيعي لتحاليل الدم لكل نوع من مراجع منشورة ومصدرها مكتوب، مع محوّل للوحدات وحساب لمعدل السوائل.",
  },
  {
    path: "saved",
    title: "المحفوظات | VetMed",
    description:
      "الحالات والدروس اللي حفظتها على جهازك، في مكان واحد، ترجع لها في أي وقت.",
  },
  {
    path: "discussion",
    title: "النقاش العام | VetMed",
    description:
      "مساحة مناقشة حالات: افتح موضوع، اسأل عن حالة، أو شارك خبرتك. مفيش حساب مطلوب.",
  },
  {
    path: "companies",
    title: "شركات الأعلاف والأدوية | VetMed",
    description:
      "دليل شركات الأعلاف والأدوية والمستلزمات البيطرية، وكل شركة بصفحة فيها وصفها ومنتجاتها.",
  },
  {
    path: "jobs",
    title: "الوظائف البيطرية | VetMed",
    description:
      "وظائف بيطرية في العيادات والمستشفيات وشركات الأعلاف والأدوية، بتتراجع قبل النشر. وابعت تفاصيل وظيفتك من الفورم.",
  },
  {
    path: "support",
    title: "الدعم | VetMed",
    description: "ابعت سؤالك أو ملاحظتك لفريق VetMed من خلال فورم الدعم.",
  },
  {
    path: "contact",
    title: "تواصل معنا | VetMed",
    description: "طرق التواصل مع فريق VetMed للأسئلة والاقتراحات.",
  },
]

// مسارات قديمة لازم تفضل شغالة: كل واحد بيتكتب كصفحة فيها canonical للصفحة
// الصح وتحويل فوري، ومش بتتحط في الـ sitemap.
const CASE_REDIRECTS: Record<string, string> = {
  "49": "30", // نسخة مكررة من نفس الحالة المنشورة
  "40": "78", // نفس سلسلة عجول الجاموس الـ77، والصفحة 78 هي الأكمل
}

// نسخة صغيرة من المحتوى للصفحة الرئيسية: الأرقام وأحدث ٣ حالات وأحدث ٣
// مقالات وقائمة الحيوانات. الصفحة الرئيسية مش محتاجة تحمّل كل دروس الكورسات
// وكل نص الحالات عشان تعرض الأرقام، والفرق كبير على النت البطيء.
// الأرقام بتتحسب من نفس الملفات الحقيقية وقت البناء، فمفيش أي نسخة تانية تتأخر
// عن المحتوى.
function contentIndex(): Plugin {
  const VIRTUAL = "virtual:content-index"
  const RESOLVED = "\0" + VIRTUAL
  return {
    name: "vetmed-content-index",
    resolveId(id) {
      if (id === VIRTUAL) return RESOLVED
      return null
    },
    load(id) {
      if (id !== RESOLVED) return null
      const index = {
        counts: {
          cases: veterinaryCases.length,
          articles: articles.length,
          lessons: lessons.length,
        },
        latestCases: [...veterinaryCases]
          .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
          .slice(0, 3)
          .map((c) => ({
            id: c.id,
            title: c.title,
            titleEn: c.titleEn,
            animalTypeAr: c.animalTypeAr,
            system: c.system,
            sourceYear: c.sourceYear ?? "",
            origin: c.origin ?? "",
          })),
        latestArticles: articles.slice(0, 3).map((a) => ({
          id: a.id,
          title: a.title,
          titleEn: a.titleEn,
          category: a.category,
          excerpt: a.excerpt,
        })),
        animals: animals
          .map((a) => {
            const mine = courses.filter((c) => c.animalSlug === a.slug)
            return {
              slug: a.slug,
              nameAr: a.nameAr,
              descriptionAr: a.descriptionAr,
              courses: mine.length,
              lessons: lessons.filter((l) => mine.some((c) => c.slug === l.courseSlug)).length,
            }
          })
          .filter((a) => a.lessons > 0),
        // فهرس البحث: نفس الحقول اللي صفحة البحث بتبني منها نتايجها، بس من غير
        // نص الدروس الكامل. الصفحة كانت بتحمّل كل الكورسات (181 كيلوبايت) عشان
        // تدوّر في العناوين، ودلوقتي بتاخد الفهرسه دي بس.
        searchHits: [
          ...veterinaryCases.map((c) => ({
            type: "case",
            id: c.id,
            title: c.title,
            meta: `${c.animalTypeAr} · ${c.category}`,
            href: `/cases/${c.id}`,
            hay: `${c.title} ${c.titleEn} ${c.animalTypeAr} ${c.category} ${c.diagnosisEn ?? ""}`,
          })),
          ...articles.map((a) => ({
            type: "article",
            id: a.id,
            title: a.title,
            meta: `${a.category} · مقال`,
            href: `/articles/${a.id}`,
            hay: `${a.title} ${a.titleEn} ${a.excerpt} ${a.category}`,
          })),
          ...lessons.map((l) => {
            const course = courses.find((c) => c.slug === l.courseSlug)
            const animal = animals.find((a) => a.slug === course?.animalSlug)
            return {
              type: "lesson",
              id: `${l.courseSlug}/${l.slug}`,
              title: l.titleAr,
              meta: `${animal?.nameAr ?? ""} · ${course?.titleAr ?? ""} · ${l.lectureAr}`,
              href: `/courses/${animal?.slug}/${l.courseSlug}/${l.slug}`,
              hay: `${l.titleAr} ${l.titleEn ?? ""} ${l.summaryAr ?? ""} ${course?.titleAr ?? ""} ${animal?.nameAr ?? ""}`,
            }
          }),
        ],
      }
      return `export const contentIndex = ${JSON.stringify(index)};\nexport default contentIndex;\n`
    },
  }
}

type Link = { url: string; label: string }
type Page = {
  dir: string
  url: string
  title: string
  description: string
  body?: string
  links?: Link[]
  jsonLd?: Record<string, unknown>
}

// Builds robots.txt, sitemap.xml, the canonical / social tags in <head>, and one
// real index.html per route, so every address answers 200 instead of the GitHub
// Pages 404 fallback. All of it from SITE_URL + BASE, so the /vet-medical-cases
// path is never missed.
// المانيفست والـ service worker وصفحة الأوفلاين: بيتولدوا وقت البناء، عشان
// أسماء الملفات المتغيرة (assets) تدخل في الكاش وكل نشر يبقى نسخة جديدة.
function pwaFiles(): Plugin {
  return {
    name: "vetmed-pwa",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist")
      let shell: string
      try {
        shell = readFileSync(path.join(dist, "index.html"), "utf-8")
      } catch {
        return
      }
      const assetRefs = [...shell.matchAll(/(?:src|href)="([^"]*assets\/[^"]+)"/g)].map((m) => m[1])
      const assetFiles = existsSync(path.join(dist, "assets"))
        ? readdirSync(path.join(dist, "assets")).map((f) => `assets/${f}`)
        : []
      const iconFiles = existsSync(path.join(dist, "icons"))
        ? readdirSync(path.join(dist, "icons")).filter((f) => f.endsWith(".png")).map((f) => `icons/${f}`)
        : []
      // التثبيت بيكاشف القشرة بس: صفحة البداية والملفات اللي بتشغلها (entry +
      // react + icons + CSS) وصفحة الأوفلاين والمانيفست والأيقونات. صفحات
      // المحتوى بتتكاشف أول ما حد يفتحها، مش كلها مع التثبيت.
      const precache = [
        BASE,
        `${BASE}index.html`,
        `${BASE}offline.html`,
        `${BASE}manifest.webmanifest`,
        ...new Set(assetRefs.map((a) => (a.startsWith("/") ? a : `${BASE}${a.replace(/^\.\//, "")}`))),
        ...iconFiles.map((f) => `${BASE}${f}`),
      ]
      // النسخة بتتغير لو أي ملف في الكاش اتغير حجمه، مش بس اسم الـ bundle.
      const bytes = precache.reduce((sum, u) => {
        try {
          return sum + statSync(path.join(dist, u.replace(BASE, ""))).size
        } catch {
          return sum
        }
      }, 0)
      const version = (
        (assetFiles.find((f) => f.endsWith(".js")) ?? "v1").replace(/[^A-Za-z0-9]/g, "").slice(-10) +
        "-" +
        String(bytes)
      ).toLowerCase()

      // data-build بيتغيّر مع كل نشر، عشان شريط الخطأ اللي في index.html يقول
      // أي نسخة الجهاز شغّال عليها لما حد يبعت صورة المشكلة.
      writeFileSync(
        path.join(dist, "index.html"),
        shell.replace('data-build="pwa-build-marker"', `data-build="${version}"`),
        "utf-8",
      )

      const manifest = {
        name: "VetMed — التعليم البيطري",
        short_name: "VetMed",
        description:
          "حالات بيطرية سريرية ومقالات وكورسات مرتبة، تفتح من الشاشة الرئيسية وتشتغل من غير نت.",
        lang: "ar",
        dir: "rtl",
        start_url: BASE,
        scope: BASE,
        display: "standalone",
        orientation: "portrait",
        background_color: "#ffffff",
        theme_color: "#06474a",
        icons: [
          { src: `${BASE}icons/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
          { src: `${BASE}icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
          { src: `${BASE}icons/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      }
      writeFileSync(path.join(dist, "manifest.webmanifest"), JSON.stringify(manifest, null, 2), "utf-8")

      const template = readFileSync(path.resolve(__dirname, "pwa", "sw-template.js"), "utf-8")
      const sw = template
        .replace("__VERSION__", version)
        .replace("__PRECACHE__", JSON.stringify(precache, null, 2))
        .replace("__SHELL__", `${BASE}index.html`)
        .replace("__OFFLINE__", `${BASE}offline.html`)
      writeFileSync(path.join(dist, "sw.js"), sw, "utf-8")

      const offline = readFileSync(path.resolve(__dirname, "pwa", "offline.html"), "utf-8")
      writeFileSync(path.join(dist, "offline.html"), offline, "utf-8")
    },
  }
}

function seoFiles(): Plugin {
  const abs = (p = "") => `${SITE_URL}${BASE}${p}`
  // Routes are served from a folder with its own index.html, so the live address
  // ends with a slash. Canonical, og:url and the sitemap all use that form.
  const routeUrl = (p: string) => `${SITE_URL}${BASE}${p ? p + "/" : ""}`
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

  // كل صفحة لازم يكون في الـ HTML بتاعها نص حقيقي ولينكات داخلية. الموقع
  // Single Page App، فمن غير ده الـ body بيطلع فاضي لأي زائر أو بوت مش بيشغّل
  // جافاسكريبت، واللينكات الداخلية كلها بتختفي. النص ده React بيشيله أول ما يشتغل.
  const withLinks = (list: Page[]): Page[] => {
    const mainLinks: Link[] = [
      { url: routeUrl("cases"), label: "الحالات السريرية" },
      { url: routeUrl("courses"), label: "الكورسات" },
      { url: routeUrl("articles"), label: "المقالات" },
      { url: routeUrl("categories"), label: "التصنيفات" },
      { url: routeUrl("discussion"), label: "النقاش العام" },
    ]
    const caseLinks: Link[] = veterinaryCases.map((c) => ({
      url: routeUrl(`cases/${c.id}`),
      label: c.title,
    }))
    const articleLinks: Link[] = articles.map((a) => ({
      url: routeUrl(`articles/${a.id}`),
      label: a.title,
    }))
    const courseLinks: Link[] = courses.map((c) => ({
      url: routeUrl(`courses/${c.animalSlug}/${c.slug}`),
      label: c.titleAr,
    }))
    const animalLinks: Link[] = animals.map((a) => ({
      url: routeUrl(`courses/${a.slug}`),
      label: a.nameAr,
    }))
    const lessonsOf = (courseSlug: string): Link[] =>
      lessons
        .filter((l) => l.courseSlug === courseSlug)
        .sort((a, b) => a.order - b.order)
        .map((l) => ({
          url: routeUrl(
            `courses/${courses.find((c) => c.slug === courseSlug)?.animalSlug}/${l.courseSlug}/${l.slug}`,
          ),
          label: `${l.lectureAr} — ${l.titleAr}`,
        }))
    const clean = (links: Link[], self: string, n: number): Link[] => {
      const seen = new Set<string>()
      return links
        .filter((l) => l.url !== self && !seen.has(l.url) && seen.add(l.url))
        .slice(0, n)
    }
    return list.map((page) => {
      const seg = page.dir.split("/")
      let links: Link[] = mainLinks
      if (seg[0] === "cases" && seg[1]) {
        const c = veterinaryCases.find((x) => x.id === seg[1])
        const sameCategory = veterinaryCases
          .filter((x) => x.category === c?.category && x.id !== seg[1])
          .map((x) => ({ url: routeUrl(`cases/${x.id}`), label: x.title }))
        links = clean(
          [{ url: routeUrl("cases"), label: "كل الحالات السريرية" }, ...sameCategory, ...caseLinks],
          page.url,
          8,
        )
      } else if (seg[0] === "articles" && seg[1]) {
        links = clean(
          [{ url: routeUrl("articles"), label: "كل المقالات" }, ...articleLinks],
          page.url,
          8,
        )
      } else if (seg[0] === "courses" && seg.length === 2) {
        const mine = courses.filter((c) => c.animalSlug === seg[1]).map((c) => ({
          url: routeUrl(`courses/${c.animalSlug}/${c.slug}`),
          label: c.titleAr,
        }))
        links = clean([{ url: routeUrl("courses"), label: "كل الكورسات" }, ...mine, ...animalLinks], page.url, 8)
      } else if (seg[0] === "courses" && seg.length >= 4) {
        const courseSlug = seg[2]
        const course = courses.find((c) => c.slug === courseSlug)
        const courseUrl = routeUrl(`courses/${course?.animalSlug}/${courseSlug}`)
        links = clean(
          [
            { url: courseUrl, label: `كل دروس ${course?.titleAr ?? "الكورس"}` },
            { url: routeUrl(`courses/${course?.animalSlug}/${courseSlug}/exam`), label: "امتحان الكورس" },
            ...lessonsOf(courseSlug),
          ],
          page.url,
          10,
        )
      } else if (seg[0] === "courses" && seg.length === 3) {
        const course = courses.find((c) => c.slug === seg[2])
        links = clean(
          [
            { url: routeUrl(`courses/${seg[1]}`), label: animals.find((a) => a.slug === seg[1])?.nameAr ?? "الكورسات" },
            { url: routeUrl(`courses/${seg[1]}/${seg[2]}/exam`), label: `امتحان ${course?.titleAr ?? "الكورس"}` },
            ...lessonsOf(seg[2]),
          ],
          page.url,
          12,
        )
      } else if (seg[0] === "companies" && seg[1]) {
        links = clean(
          [
            { url: routeUrl("companies"), label: "كل الشركات" },
            ...companies.map((c) => ({ url: routeUrl(`companies/${c.id}`), label: c.name })),
          ],
          page.url,
          8,
        )
      }
      // Article + BreadcrumbList لكل صفحة حالة أو مقال أو درس. مش بيانات
      // مخترعة: العنوان والوصف والصورة والمصدر كلهم من نفس الملفات اللي
      // الصفحة بتتبني منها.
      const SITE = routeUrl("")
      const org = { "@type": "Organization", name: "VetMed", url: SITE }
      const crumbs = (trail: { name: string; url: string }[]) => ({
        "@type": "BreadcrumbList",
        itemListElement: trail.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: t.name,
          item: t.url,
        })),
      })
      const imageOf = (img?: { src?: string }) => (img?.src ? [abs(img.src)] : undefined)
      let jsonLd: Record<string, unknown> | undefined
      if (seg[0] === "cases" && seg[1]) {
        const c = veterinaryCases.find((x) => x.id === seg[1])
        if (c) {
          const article: Record<string, unknown> = {
            "@type": "Article",
            headline: c.title,
            description: page.description,
            inLanguage: "ar",
            mainEntityOfPage: { "@type": "WebPage", "@id": page.url },
            publisher: org,
            author: org,
            ...(c.date && /^\d{4}-\d{2}-\d{2}$/.test(c.date) ? { datePublished: c.date } : {}),
            ...(c.titleEn ? { alternativeHeadline: c.titleEn } : {}),
            ...(imageOf(c.heroImage) ? { image: imageOf(c.heroImage) } : {}),
            ...(c.sourceUrl ? { isBasedOn: c.sourceUrl } : {}),
          }
          jsonLd = {
            "@context": "https://schema.org",
            "@graph": [
              article,
              crumbs([
                { name: "VetMed", url: SITE },
                { name: "الحالات السريرية", url: routeUrl("cases") },
                { name: c.title, url: page.url },
              ]),
            ],
          }
        }
      } else if (seg[0] === "articles" && seg[1]) {
        const a = articles.find((x) => x.id === seg[1])
        if (a) {
          const article: Record<string, unknown> = {
            "@type": "Article",
            headline: a.title,
            description: page.description,
            inLanguage: "ar",
            mainEntityOfPage: { "@type": "WebPage", "@id": page.url },
            publisher: org,
            author: org,
            ...(a.titleEn ? { alternativeHeadline: a.titleEn } : {}),
            ...(imageOf(a.heroImage) ? { image: imageOf(a.heroImage) } : {}),
            ...(a.sourceUrl ? { isBasedOn: a.sourceUrl } : {}),
          }
          jsonLd = {
            "@context": "https://schema.org",
            "@graph": [
              article,
              crumbs([
                { name: "VetMed", url: SITE },
                { name: "المقالات", url: routeUrl("articles") },
                { name: a.title, url: page.url },
              ]),
            ],
          }
        }
      } else if (seg[0] === "courses" && seg.length === 4 && seg[3] !== "exam") {
        const course = courses.find((c) => c.slug === seg[2])
        const animal = animals.find((a) => a.slug === seg[1])
        const lesson = lessons.find((l) => l.slug === seg[3] && l.courseSlug === seg[2])
        if (course && lesson) {
          const article: Record<string, unknown> = {
            "@type": "Article",
            headline: lesson.titleAr,
            description: page.description,
            inLanguage: "ar",
            mainEntityOfPage: { "@type": "WebPage", "@id": page.url },
            publisher: org,
            author: org,
            isPartOf: {
              "@type": "Course",
              name: course.titleAr,
              url: routeUrl(`courses/${course.animalSlug}/${course.slug}`),
              provider: org,
            },
            ...(lesson.titleEn ? { alternativeHeadline: lesson.titleEn } : {}),
          }
          jsonLd = {
            "@context": "https://schema.org",
            "@graph": [
              article,
              crumbs([
                { name: "VetMed", url: SITE },
                { name: "الكورسات", url: routeUrl("courses") },
                { name: animal?.nameAr ?? "الكورسات", url: routeUrl(`courses/${seg[1]}`) },
                { name: course.titleAr, url: routeUrl(`courses/${course.animalSlug}/${course.slug}`) },
                { name: lesson.titleAr, url: page.url },
              ]),
            ],
          }
        }
      }
      return { ...page, body: page.body ?? page.description, links, jsonLd }
    })
  }

  const pages = (): Page[] => withLinks([
    ...ROUTES.map((r) => ({
      dir: r.path,
      url: routeUrl(r.path),
      title: r.title,
      description: r.description,
    })),
    ...companies.map((company) => ({
      dir: `companies/${company.id}`,
      url: routeUrl(`companies/${company.id}`),
      title: `${company.name} | VetMed`,
      description: `${company.name} (${company.nameEn}) — ${company.typeAr}: ${company.description}`,
    })),
    ...articles.map((a) => ({
      dir: `articles/${a.id}`,
      url: routeUrl(`articles/${a.id}`),
      title: `${a.title} | VetMed`,
      description: `${a.excerpt} — ملخص تعليمي من ${a.sourceJournal} (${a.sourceYear}) مع لينك المصدر.`,
    })),
    ...animals.map((a) => ({
      dir: `courses/${a.slug}`,
      url: routeUrl(`courses/${a.slug}`),
      title: `${a.nameAr} | كورسات VetMed`,
      description: `${a.descriptionAr} الكورسات المتاحة: ${courses
        .filter((c) => c.animalSlug === a.slug)
        .map((c) => c.titleAr)
        .join("، ")}.`,
    })),
    ...courses.map((c) => ({
      dir: `courses/${c.animalSlug}/${c.slug}`,
      url: routeUrl(`courses/${c.animalSlug}/${c.slug}`),
      title: `${c.titleAr} | كورسات VetMed`,
      description: `${c.descriptionAr} ${lessons.filter((l) => l.courseSlug === c.slug).length} درس بالترتيب.`,
    })),
    ...lessons.map((l) => {
      const c = courses.find((x) => x.slug === l.courseSlug)
      return {
        dir: `courses/${c?.animalSlug}/${l.courseSlug}/${l.slug}`,
        url: routeUrl(`courses/${c?.animalSlug}/${l.courseSlug}/${l.slug}`),
        title: `${l.titleAr} | ${c?.titleAr} | VetMed`,
        description: `${l.titleAr}${l.titleEn ? ` (${l.titleEn})` : ""} — ${l.lectureAr} من كورس ${c?.titleAr}: التعريف والأسباب والأعراض والتشخيص والعلاج والوقاية ونقاط الامتحان.`,
      }
    }),
    // كل كورس ليه امتحان في آخر القسم. من غير الصفح دي الرابط بيرجع 404 من
    // GitHub Pages (الصفحة كانت بتشتغل جوه المتصفح بس لأن الـ SPA كان بيقوم بالدور).
    ...courses.map((c) => ({
      dir: `courses/${c.animalSlug}/${c.slug}/exam`,
      url: routeUrl(`courses/${c.animalSlug}/${c.slug}/exam`),
      title: `امتحان كورس ${c.titleAr} | VetMed`,
      description: `امتحان كورس ${c.titleAr}: ${lessons.filter((l) => l.courseSlug === c.slug).length} درس، و20 سؤال اختيار من متعدد بالإنجليزي، كل سؤال مربوط بدرسه وشرح بيرجّعك لصفحته.`,
    })),
    ...fieldTips.map((t) => ({
      dir: `tips/${t.slug}`,
      url: routeUrl(`tips/${t.slug}`),
      title: `${t.title} | نصائح من الفيلد | VetMed`,
      description: `${t.title} — نصيحة من الفيلد${t.author ? ` من ${t.author}` : ""}: ${t.body.slice(0, 140)}`,
    })),
    ...veterinaryCases.map((c) => ({
      dir: `cases/${c.id}`,
      url: routeUrl(`cases/${c.id}`),
      title: `${c.title} | VetMed`,
      description: `حالة سريرية منشورة: ${c.title} — ${c.animalTypeAr}، ${c.category}. ملخص تعليمي بالتاريخ المرضي والأعراض والتشخيص والعلاج والنتيجة، مع مصدرها المنشور.`,
    })),
  ])

  // نص ثابت جوه #root: بيتشال أول ما React يشتغل، وبيفضل موجود في الـ HTML
  // لأي حد بيقرأ الصفحة من غير جافاسكريبت.
  const fallback = (page: Page): string => {
    const items = (page.links ?? [])
      .map((l) => `<li style="margin:4px 0"><a href="${l.url}" style="color:#2f7d63">${esc(l.label)}</a></li>`)
      .join("")
    return (
      `<div style="max-width:760px;margin:0 auto;padding:28px 20px;font-family:system-ui,'Segoe UI',sans-serif;line-height:1.8;color:#1f2937" dir="rtl">` +
      `<h1 style="color:#06474a;font-size:26px;margin:0 0 12px">${esc(page.title.split(" | ")[0])}</h1>` +
      `<p style="margin:0 0 18px">${esc(page.body ?? page.description)}</p>` +
      (items ? `<ul style="padding-inline-start:22px;margin:0 0 18px">${items}</ul>` : "") +
      `<p style="margin:0"><a href="${routeUrl("")}" style="color:#06474a;font-weight:700">VetMed — التعليم البيطري</a></p>` +
      `</div>`
    )
  }

  const withMeta = (html: string, page: Page) => {
    const { url, title, description } = page
    const t = esc(title)
    const d = esc(description)
    const swap = (source: string, pattern: RegExp, value: string) =>
      source.replace(pattern, (_m, a: string, b: string) => a + value + b)
    let out = html.replace(/<title>[^<]*<\/title>/, () => `<title>${t}</title>`)
    out = swap(out, /(<meta name="description" content=")[^"]*(")/, d)
    out = swap(out, /(<link rel="canonical" href=")[^"]*(")/, url)
    out = swap(out, /(<meta property="og:url" content=")[^"]*(")/, url)
    out = swap(out, /(<meta property="og:title" content=")[^"]*(")/, t)
    out = swap(out, /(<meta property="og:description" content=")[^"]*(")/, d)
    out = swap(out, /(<meta name="twitter:title" content=")[^"]*(")/, t)
    out = swap(out, /(<meta name="twitter:description" content=")[^"]*(")/, d)
    if (page.jsonLd) {
      const json = JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")
      out = out.replace("</head>", () => `  <script type="application/ld+json">${json}</script>\n  </head>`)
    }
    out = out
      .replace(/(<div id="root">)<!--seo-->[\s\S]*?<!--\/seo-->(<\/div>)/, (_m, a, b) => `${a}${fallback(page)}${b}`)
      .replace('<div id="root"></div>', () => `<div id="root">${fallback(page)}</div>`)
    return out
  }

  return {
    name: "vetmed-seo",
    apply: "build",
    transformIndexHtml(html) {
      const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "VetMed"
      const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? ""
      const image = abs("hero-vet.jpg")
      const tags = [
        `<link rel="canonical" href="${abs()}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="VetMed" />`,
        `<meta property="og:url" content="${abs()}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${desc}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta property="og:locale" content="ar_AR" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${title}" />`,
        `<meta name="twitter:description" content="${desc}" />`,
        `<meta name="twitter:image" content="${image}" />`,
      ].join("\n    ")
      const home: Page = {
        dir: "",
        url: routeUrl(""),
        title,
        description: desc,
        body: desc,
        links: [
          { url: routeUrl("cases"), label: "الحالات السريرية" },
          { url: routeUrl("courses"), label: "الكورسات" },
          { url: routeUrl("articles"), label: "المقالات" },
          { url: routeUrl("categories"), label: "التصنيفات" },
          ...veterinaryCases.slice(0, 6).map((c) => ({ url: routeUrl(`cases/${c.id}`), label: c.title })),
        ],
      }
      const withHome = html
        .replace("</head>", `  ${tags}\n  </head>`)
        .replace('<div id="root"></div>', () => `<div id="root"><!--seo-->${fallback(home)}<!--/seo--></div>`)
      return { html: withHome, tags: [] }
    },
    generateBundle() {
      // كل صورة مذكورة في heroImage لازم تكون موجودة في public فعلاً، وإلا
      // البناء يفشل بدل ما الصفحة تنشر بصورة مكسورة.
      const publicDir = path.resolve(__dirname, "public")
      const missing: string[] = []
      const checkImage = (label: string, image?: { src?: string }) => {
        if (!image || !image.src) return
        if (!existsSync(path.join(publicDir, image.src))) missing.push(`${label} -> public/${image.src}`)
      }
      for (const c of veterinaryCases) checkImage(`case ${c.id}`, c.heroImage)
      for (const a of articles) checkImage(`article ${a.id}`, a.heroImage)
      if (missing.length > 0) {
        throw new Error(`\n\n❌ صور مذكورة في المحتوى ومش موجودة في مجلد public:\n  ${missing.join("\n  ")}\n`)
      }
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${abs("sitemap.xml")}\n`,
      })
      // lastmod حقيقي: تاريخ أول ظهور للمحتوى من فهرس added-index، مش تاريخ البناء.
      // ده اللي بيقول لمحركات البحث إن الصفحة اتغيرت فعلاً.
      const newest = (keys: string[]) => {
        const list = keys.map((k) => addedIndex[k]).filter(Boolean) as string[]
        return list.length ? list.sort().slice(-1)[0].slice(0, 10) : undefined
      }
      const caseKeys = Object.keys(addedIndex).filter((k) => k.startsWith("case:"))
      const articleKeys = Object.keys(addedIndex).filter((k) => k.startsWith("article:"))
      const lessonKeys = Object.keys(addedIndex).filter((k) => k.startsWith("lesson:"))
      const lastmodFor = (url: string): string | undefined => {
        const p2 = url.replace(routeUrl(""), "").replace(/\/$/, "")
        const seg = p2.split("/")
        if (p2 === "") return newest(Object.keys(addedIndex))
        if (seg[0] === "cases" && seg.length === 2) return addedIndex[`case:${seg[1]}`]?.slice(0, 10)
        if (seg[0] === "articles" && seg.length === 2) return addedIndex[`article:${seg[1]}`]?.slice(0, 10)
        if (seg[0] === "courses" && seg.length === 3) return addedIndex[`lesson:${seg[1]}/${seg[2]}`]?.slice(0, 10)
        if (seg[0] === "cases") return newest(caseKeys)
        if (seg[0] === "articles") return newest(articleKeys)
        if (seg[0] === "courses") return newest(lessonKeys)
        if (seg[0] === "categories") return newest([...caseKeys, ...articleKeys, ...lessonKeys])
        return undefined
      }
      const urls = [routeUrl(""), ...pages().map((p) => p.url)]
        .map((u) => {
          const lastmod = lastmodFor(u)
          return lastmod
            ? `  <url><loc>${u}</loc><lastmod>${lastmod}</lastmod></url>`
            : `  <url><loc>${u}</loc></url>`
        })
        .join("\n")
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
    // Runs after dist/index.html is written, so each route gets a real file with
    // its own <head>. The 404.html fallback the workflow adds still covers typos.
    closeBundle() {
      const dist = path.resolve(__dirname, "dist")
      let template: string
      try {
        template = readFileSync(path.join(dist, "index.html"), "utf-8")
      } catch {
        return
      }
      for (const page of pages()) {
        const dir = path.join(dist, page.dir)
        mkdirSync(dir, { recursive: true })
        writeFileSync(
          path.join(dir, "index.html"),
          withMeta(template, page),
          "utf-8",
        )
      }
      // صفحات التحويل: نفس القشرة، بس عنوانها وتلقائيها بيودّي على الصفحة الصح.
      for (const [from, to] of Object.entries(CASE_REDIRECTS)) {
        const target = veterinaryCases.find((c) => String(c.id) === to)
        const targetUrl = routeUrl(`cases/${to}`)
        const page: Page = {
          dir: `cases/${from}`,
          url: targetUrl,
          title: target ? `${target.title} | VetMed` : `VetMed`,
          description: target
            ? `حالة سريرية منشورة: ${target.title} — ${target.animalTypeAr}، ${target.category}.`
            : "VetMed — التعليم البيطري",
          body: "الصفحة دي اتشالت لأنها كانت نسخة مكررة. بنوديك على الحالة الأصلية.",
          links: target ? [{ url: targetUrl, label: target.title }] : [],
        }
        const html = withMeta(template, page).replace(
          "</head>",
          `  <meta http-equiv="refresh" content="0; url=${targetUrl}" />\n  </head>`,
        )
        const dir = path.join(dist, page.dir)
        mkdirSync(dir, { recursive: true })
        writeFileSync(path.join(dir, "index.html"), html, "utf-8")
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [inspectAttr(), react(), pwaFiles(), seoFiles(), contentIndex()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // متصفحات أندرويد القديمة ما تعرفش الصيغ الأحدث (??= و ?. و async الحديثة)،
    // ولو الكود طلع بصيغة ما تفهمهاش الصفحة بتبقى بيضا. es2018 أرضية آمنة.
    target: "es2018",
    rollupOptions: {
      output: {
        // الملفات الكبيرة بتتقسم لقطع منفصلة، كل صفحة بتنزّل اللي محتاجاه بس:
        // نص الحالات لوحده، ونص دروس الكورسات لوحده، ومكتبات React لوحدها.
        // كده زائر الصفحة الرئيسية مش بينزّل كل دروس الكورسات، والكاش بيفضل
        // صح لما المحتوى يتغير من غير ما يتغير الكود.
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (/[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return "vendor-react"
            if (id.includes("lucide-react")) return "vendor-icons"
            // firebase مش بيتحط في قطعة مشتركة عن قصد: لو بقى قطعة لوحده، أي قطعة
            // تانية (زي select) بقت بتحتاجه، فكان بينزل مع صفحات مش محتاجاه.
            // سايبه مع القطعة اللي بتعمله import وقت الحاجة بس.
            // باقي المكتبات بتتقسم لوحدها مع الصفحات اللي بتستخدمها، مش كلها في
            // ملف واحد بينزل مع أي صفحة.
          }
          const data = id.replace(/\\/g, "/").split("/src/data/")[1]
          if (!data) return
          if (/^(courses|courses-index|course-|course\.|cattle-|calf|sheep|pets|exam)/.test(data)) return "content-courses"
          if (/^(cases|articles|validateCases)/.test(data)) return "content-cases"
          return
        },
      },
    },
  },
});
