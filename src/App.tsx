import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SatelliteMapSection } from './components/SatelliteMapSection';
import { RoutePath } from './data/storeData';
import { AccessoriesPage } from './pages/AccessoriesPage';
import { ContactPage } from './pages/ContactPage';
import { GeneralStorePage } from './pages/GeneralStorePage';
import { HomePage } from './pages/HomePage';
import { MobilesPage } from './pages/MobilesPage';

const THEME_STORAGE_KEY = 'alam-telecom-theme';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/mobiles',
  '/accessories',
  '/general-store',
  '/contact',
];

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': 'Alam Telecom & General Store | Chirki, Giridih',
  '/mobiles': 'Mobile & Telecom Store | Alam Telecom, Chirki',
  '/accessories': 'Accessories & Repair | Alam Telecom, Chirki',
  '/general-store': 'General Store | Alam Telecom & General Store, Chirki',
  '/contact': 'Contact & Location | Alam Telecom & General Store, Chirki',
};

function resolveRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    resolveRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [isDark]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath];
  }, [currentPath]);

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/mobiles':
        return <MobilesPage />;
      case '/accessories':
        return <AccessoriesPage />;
      case '/general-store':
        return <GeneralStorePage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main key={currentPath} className="flex-1">
        {renderPage()}
      </main>

      {/* Embedded Satellite View Google Map on every non-contact page (Contact displays the full-width map above) */}
      {currentPath !== '/contact' ? <SatelliteMapSection variant="strip" /> : null}

      <Footer onNavigate={navigate} />
    </div>
  );
}
