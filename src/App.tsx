import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Cases } from '@/pages/Cases';
import { CaseDetail } from '@/pages/CaseDetail';
import { Categories } from '@/pages/Categories';
import { Articles } from '@/pages/Articles';
import { ArticleDetail } from '@/pages/ArticleDetail';
import { Companies } from '@/pages/Companies';
import { CompanyDetail } from '@/pages/CompanyDetail';
import { Support } from '@/pages/Support';
import { Contact } from '@/pages/Contact';
import { Jobs } from '@/pages/Jobs';
import { Discussion } from '@/pages/Discussion';
import { Search } from '@/pages/Search';
import { Saved } from '@/pages/Saved';
import { BottomNav } from '@/components/BottomNav';
import { Courses } from '@/pages/Courses';
import { AnimalCourses } from '@/pages/AnimalCourses';
import { CourseLessons } from '@/pages/CourseLessons';
import { LessonDetail } from '@/pages/LessonDetail';
import { CourseExam } from '@/pages/CourseExam';
import { ScrollToTop } from '@/components/ScrollToTop';
import { VisitCounter } from '@/components/VisitCounter';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <ScrollToTop />
      <VisitCounter />
      <div className="min-h-screen bg-white flex flex-col">
        <Navigation />
        <main className="flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/:id" element={<CaseDetail />} />
            <Route path="/courses" element={<Courses />} />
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
            <Route path="/saved" element={<Saved />} />
          </Routes>
        </main>
        <Footer />
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
