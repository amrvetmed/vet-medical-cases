import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle, ThemeRow } from '@/components/ThemeToggle';
import { BackButton } from '@/components/BackButton';

const navLinks = [
  { path: '/', label: 'الرئيسية' },
  { path: '/about', label: 'عن الموقع' },
  { path: '/cases', label: 'الحالات البيطرية' },
  { path: '/signs', label: 'الأعراض' },
  { path: '/articles', label: 'المقالات' },
  { path: '/courses', label: 'الكورسات' },
  { path: '/tips', label: 'نصائح من الفيلد' },
  { path: '/categories', label: 'التصنيفات' },
  { path: '/discussion', label: 'النقاش العام' },
  { path: '/companies', label: 'الشركات' },
  { path: '/jobs', label: 'الوظائف' },
  { path: '/contact', label: 'تواصل معنا' },
  { path: '/support', label: 'الدعم' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  // صفحات الكورس والدرس بتبدأ بهيرو غامق، فالهيدر بيفضل شفاف ونصه أبيض فوقه،
  // وبعد أول تمرير بيرجع أبيض بنص غامق زي باقي الموقع.
  // صفحات الكورس والدرس والنصائح بس هي اللي ليها هيدر غامق؛ صفحة الامتحان ملهاش هيدر غامق
  const heroPath = location.pathname.replace(/\/+$/, '');
  const overDarkHero =
    /^\/tips(\/|$)/.test(heroPath) ||
    (/^\/courses\/[^/]+\/[^/]+(\/[^/]+)?$/.test(heroPath) && !/\/exam$/.test(heroPath));
  const onDark = overDarkHero && !isScrolled && !isOpen;
  // زرار الرجوع بيظهر في كل صفحة ما عدا الرئيسية
  const showBack = location.pathname !== '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // والقائمة مفتوحة، الصفحة اللي وراها ما تتسكرولش.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen
          ? 'bg-[var(--surface-glass)] backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* الرجوع + اللوجو */}
          <div className="flex min-w-0 items-center gap-2">
            {showBack && <BackButton onDark={onDark} />}
            <Link to="/" className="flex min-w-0 items-center gap-2 group">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${onDark ? 'bg-white/15 group-hover:bg-white/25' : 'bg-[var(--brand)] group-hover:bg-[#49c48c]'}`}>
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={`text-lg font-bold leading-tight ${onDark ? 'text-white' : 'text-[var(--ink)]'}`}>
                VetMed
              </span>
              <span className={`text-xs ${onDark ? 'text-white/70' : 'text-[var(--muted-ink)]'}`}>التعليم البيطري</span>
            </div>
          </Link>

          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-[var(--ink)] bg-[var(--tint)]'
                    : 'text-[var(--muted-ink)] hover:text-[var(--ink)] hover:bg-[var(--tint)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden xl:block">
            <Button
              asChild
              className="bg-[#49c48c] hover:bg-[#3db37d] text-white font-medium px-6"
            >
              <Link to="/cases">استكشف الحالات</Link>
            </Button>
          </div>

          {/* سويتش الوضع الليلي + زرار قائمة الموبايل */}
          <div className="flex items-center gap-2">
            <ThemeToggle onDark={onDark} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className={`p-2 rounded-lg transition-colors xl:hidden ${onDark ? 'text-white hover:bg-white/15' : 'text-[var(--ink)] hover:bg-[var(--tint)]'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

      </nav>

    </header>

      {/* قائمة الموبايل: لوحة بتغطي الشاشة كلها تحت الهيدر، عشان صفحة اللي
          وراها ما تبانش وما تتلمسش وهي مفتوحة. */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-[var(--surface)] xl:hidden md:top-20">
          <div className="space-y-1 px-4 pb-8 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-[var(--ink)] bg-[var(--tint)] border-r-4 border-[#49c48c]'
                    : 'text-[var(--muted-ink)] hover:text-[var(--ink)] hover:bg-[var(--page)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <Button
                asChild
                className="w-full bg-[#49c48c] hover:bg-[#3db37d] text-white"
              >
                <Link to="/cases">استكشف الحالات</Link>
              </Button>
            </div>
            <div className="pt-1">
              <ThemeRow />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
