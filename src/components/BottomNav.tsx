import { Link, useLocation } from 'react-router-dom';
import { Home, Stethoscope, GraduationCap, Search, Bookmark } from 'lucide-react';

const tabs = [
  { path: '/', label: 'الرئيسية', Icon: Home, match: (p: string) => p === '/' },
  { path: '/cases', label: 'الحالات', Icon: Stethoscope, match: (p: string) => p.startsWith('/cases') || p.startsWith('/categories') },
  { path: '/courses', label: 'الكورسات', Icon: GraduationCap, match: (p: string) => p.startsWith('/courses') },
  { path: '/search', label: 'بحث', Icon: Search, match: (p: string) => p.startsWith('/search') },
  { path: '/saved', label: 'المحفوظات', Icon: Bookmark, match: (p: string) => p.startsWith('/saved') },
];

// شريط سفلي بشكل تطبيق، على الموبايل بس.
export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="التنقل السريع"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[var(--line)] bg-[var(--surface-glass)] backdrop-blur-md"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="flex items-stretch">
        {tabs.map(({ path, label, Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={path} className="flex-1">
              <Link
                to={path}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center gap-0.5 pt-1.5 pb-2.5 text-[11px] font-medium ${
                  active ? 'text-[var(--ink)]' : 'text-[var(--muted-ink)]'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-[#49c48c]' : ''}`} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
