import { useEffect, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { RUBIKA_URL, STUDIO_MEDIA, type PageRoute } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface AppShellProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  children: ReactNode;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'صفحه اصلی' },
  { route: 'portfolio', label: 'نمونه‌کارها' },
  { route: 'stores', label: 'فروشگاه‌ها و برندها' },
  { route: 'awards', label: 'برند فعال سال' },
  { route: 'about', label: 'درباره ما و تماس' },
];

export function AppShell({ currentRoute, onNavigate, children }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [currentRoute]);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(route, hash);
  };

  const isRubikaAction = currentRoute === 'stores' || currentRoute === 'awards';

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased flex flex-col">
      {/* Subtle Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 inset-x-0 h-[2px] z-50 bg-light-primary/70 pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Compact Floating Pill Navigation */}
      <header className="sticky top-3 md:top-4 z-40 px-gutter-md md:px-gutter-lg max-w-7xl w-full mx-auto">
        <nav
          aria-label="ناوبری اصلی"
          className="flex items-center justify-between gap-gutter-sm md:gap-gutter-md px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full pl-gutter-sm shrink-0 text-right"
          >
            <div className="w-12 h-10 md:w-14 md:h-11 rounded-lg bg-studio-dark overflow-hidden flex items-center justify-center shrink-0">
              <StudioImage
                src={STUDIO_MEDIA.brandMark}
                alt="لوگوی استودیو معین"
                loading="eager"
                className="w-full h-full object-contain p-1"
                fallbackLabel="SM"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md md:text-title-lg text-light-on-surface leading-none whitespace-nowrap">
                استودیو معین
              </span>
              <span
                className="font-mono text-label-sm text-light-on-surface-variant leading-none mt-1 whitespace-nowrap"
                dir="ltr"
              >
                STUDIO MOEIN
              </span>
            </div>
          </button>

          <ul className="hidden lg:flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`px-gutter-md py-gutter-xs rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      active
                        ? 'bg-light-surface-container text-light-on-surface font-semibold'
                        : 'hover:bg-light-surface-container-low hover:text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-gutter-xs md:gap-gutter-sm shrink-0">
            {isRubikaAction ? (
              <a
                href={RUBIKA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm md:text-label-lg shadow-md transition-transform duration-200 hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="hidden sm:inline">تیکت عضویت در روبیکا</span>
                <span className="sm:hidden">عضویت روبیکا</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  currentRoute === 'about'
                    ? handleNavClick('about', 'contact-form')
                    : handleNavClick('home', 'order')
                }
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm md:text-label-lg shadow-md transition-transform duration-200 hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <span className="hidden sm:inline">ثبت سفارش پروژه</span>
                <span className="sm:hidden">ثبت سفارش</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
              className="lg:hidden w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Collapsible Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-gutter-sm p-gutter-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl flex flex-col gap-gutter-xs font-label text-label-lg">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-right px-gutter-md py-gutter-sm rounded-full transition-colors ${
                    active
                      ? 'bg-light-surface-container text-light-on-surface font-semibold'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('intro')}
              className="w-full text-right px-gutter-md py-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low"
            >
              صفحه خوش‌آمدگویی
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin pt-gutter-lg md:pt-gutter-xl pb-gutter-xl md:pb-section">
        <div
          key={currentRoute}
          className="page-transition flex flex-col gap-gutter-xl md:gap-section"
        >
          {children}
        </div>
      </main>

      {/* Rounded Dark Studio Footer */}
      <footer className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin pb-gutter-lg md:pb-gutter-xl">
        <div className="rounded-xl bg-studio-dark text-on-studio-dark p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => handleNavClick('intro')}
              title="بازگشت به صفحه معرفی"
              className="w-12 h-12 md:w-16 md:h-16 rounded-lg overflow-hidden bg-studio-dark border border-dark-outline-variant shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <StudioImage
                src={STUDIO_MEDIA.brandMark}
                alt="لوگوی رسمی استودیو معین"
                className="w-full h-full object-contain p-1"
                fallbackLabel="SM"
              />
            </button>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg md:text-headline-md text-on-studio-dark">
                استودیو معین
              </span>
              <span className="font-body text-label-sm md:text-body-md text-dark-on-surface-variant">
                طراحی گرافیک، صدا، موسیقی اختصاصی، تیزر و وب‌سایت سه‌بعدی
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm font-label text-label-sm md:text-label-lg">
            {NAV_ITEMS.filter((item) => item.route !== currentRoute).map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container md:bg-transparent hover:bg-dark-surface-container transition-colors whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
            {isRubikaAction ? (
              <a
                href={RUBIKA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-gutter-xs rounded-full bg-dark-primary text-dark-on-primary whitespace-nowrap"
              >
                عضویت در روبیکا
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('home', 'order')}
                className="px-gutter-md py-gutter-xs rounded-full bg-dark-primary text-dark-on-primary whitespace-nowrap"
              >
                شروع پروژه
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
