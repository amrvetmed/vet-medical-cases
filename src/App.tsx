import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/BottomNav';
import { ScrollToTop } from '@/components/ScrollToTop';
import { DeepLinkHistory } from '@/components/DeepLinkHistory';
import { VisitCounter } from '@/components/VisitCounter';
import { ChunkErrorBoundary } from '@/components/ChunkErrorBoundary';

// كل صفحة في ملف لوحدها وبتتحمّل وقت ما تفتحها بس. ده بيخلّي أول فتحة على
// الموبايل أخف بكتير: زائر الصفحة الرئيسية مش بينزّل نص كل الحالات ولا دروس
// الكورسات، وبينزّل اللي محتاجه بس. الـ service worker بيكاش كل الملفات بعد
// أول زيارة، فالموقع بيفضل شغال من غير نت زي ما هو.
const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const Cases = lazy(() => import('@/pages/Cases').then((m) => ({ default: m.Cases })));
const CaseDetail = lazy(() => import('@/pages/CaseDetail').then((m) => ({ default: m.CaseDetail })));
const Categories = lazy(() => import('@/pages/Categories').then((m) => ({ default: m.Categories })));
const Articles = lazy(() => import('@/pages/Articles').then((m) => ({ default: m.Articles })));
const ArticleDetail = lazy(() => import('@/pages/ArticleDetail').then((m) => ({ default: m.ArticleDetail })));
const Companies = lazy(() => import('@/pages/Companies').then((m) => ({ default: m.Companies })));
const CompanyDetail = lazy(() => import('@/pages/CompanyDetail').then((m) => ({ default: m.CompanyDetail })));
const Support = lazy(() => import('@/pages/Support').then((m) => ({ default: m.Support })));
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })));
const Jobs = lazy(() => import('@/pages/Jobs').then((m) => ({ default: m.Jobs })));
const Discussion = lazy(() => import('@/pages/Discussion').then((m) => ({ default: m.Discussion })));
const Search = lazy(() => import('@/pages/Search').then((m) => ({ default: m.Search })));
const Signs = lazy(() => import('@/pages/Signs').then((m) => ({ default: m.Signs })));
const Dose = lazy(() => import('@/pages/Dose').then((m) => ({ default: m.Dose })));
const NormalValues = lazy(() => import('@/pages/NormalValues').then((m) => ({ default: m.NormalValues })));
const QuestionBank = lazy(() => import('@/pages/QuestionBank').then((m) => ({ default: m.QuestionBank })));
const ReviewCards = lazy(() => import('@/pages/ReviewCards').then((m) => ({ default: m.ReviewCards })));
const Drugs = lazy(() => import('@/pages/Drugs').then((m) => ({ default: m.Drugs })));
const DrugDetail = lazy(() => import('@/pages/DrugDetail').then((m) => ({ default: m.DrugDetail })));
const DrugCompany = lazy(() => import('@/pages/DrugCompany').then((m) => ({ default: m.DrugCompany })));
const Saved = lazy(() => import('@/pages/Saved').then((m) => ({ default: m.Saved })));
const Courses = lazy(() => import('@/pages/Courses').then((m) => ({ default: m.Courses })));
const ExamYourself = lazy(() => import('@/pages/ExamYourself').then((m) => ({ default: m.ExamYourself })));
const AnimalCourses = lazy(() => import('@/pages/AnimalCourses').then((m) => ({ default: m.AnimalCourses })));
const CourseLessons = lazy(() => import('@/pages/CourseLessons').then((m) => ({ default: m.CourseLessons })));
const LessonDetail = lazy(() => import('@/pages/LessonDetail').then((m) => ({ default: m.LessonDetail })));
const CourseExam = lazy(() => import('@/pages/CourseExam').then((m) => ({ default: m.CourseExam })));
const Tips = lazy(() => import('@/pages/Tips').then((m) => ({ default: m.Tips })));
const TipDetail = lazy(() => import('@/pages/TipDetail').then((m) => ({ default: m.TipDetail })));

// شاشة الانتظار دي بتظهر لحظة تحميل صفحة جديدة على نت بطيء، عشان الشاشة
// متبقاش فاضية من غير أي إشارة إن فيه حاجة بتحصل.
function PageLoading() {
  return (
    <div
      className="min-h-[70vh] flex flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
    >
      <span className="w-8 h-8 rounded-full border-[3px] border-[var(--brand)]/15 border-t-[#49c48c] animate-spin" />
      <span className="text-sm text-[var(--muted-ink)]">جارٍ التحميل…</span>
    </div>
  );
}

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <DeepLinkHistory />
      <ScrollToTop />
      <VisitCounter />
      <div className="min-h-screen bg-[var(--surface)] flex flex-col">
        <Navigation />
        <main className="flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
          <ChunkErrorBoundary>
            <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/cases" element={<Cases />} />
              {/* الحالة 49 كانت نسخة مكررة من 30: المسار القديم بيحوّل عليه. */}
              <Route path="/cases/49" element={<Navigate to="/cases/30" replace />} />
              <Route path="/cases/:id" element={<CaseDetail />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/exam" element={<ExamYourself />} />
              <Route path="/bank" element={<QuestionBank />} />
              <Route path="/cards" element={<ReviewCards />} />
              <Route path="/courses/:animal" element={<AnimalCourses />} />
              <Route path="/courses/:animal/:course" element={<CourseLessons />} />
              <Route path="/courses/:animal/:course/:lesson" element={<LessonDetail />} />
              <Route path="/courses/:animal/:course/exam" element={<CourseExam />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/articles/:id" element={<ArticleDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/companies/:id" element={<CompanyDetail />} />
              <Route path="/support" element={<Support />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/discussion" element={<Discussion />} />
              <Route path="/search" element={<Search />} />
              <Route path="/signs" element={<Signs />} />
              <Route path="/dose" element={<Dose />} />
              <Route path="/values" element={<NormalValues />} />
              <Route path="/drugs" element={<Drugs />} />
              <Route path="/drugs/company/:key" element={<DrugCompany />} />
              <Route path="/drugs/:id" element={<DrugDetail />} />
              <Route path="/saved" element={<Saved />} />
              <Route path="/tips" element={<Tips />} />
              <Route path="/tips/:slug" element={<TipDetail />} />
            </Routes>
            </Suspense>
          </ChunkErrorBoundary>
        </main>
        <Footer />
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
