import { useState } from 'react';
import { ArrowLeft, AudioWaveform } from 'lucide-react';
import { STUDIO_MEDIA, type PageRoute } from '../data/studioData';
import { StudioImage } from '../components/StudioImage';

interface IntroPageProps {
  onEnter: (route: PageRoute) => void;
}

const CAPABILITIES = [
  'بنر، پوستر و تامنیل',
  'تولید صدا و نریشن',
  'آهنگ با متن دلخواه',
  'تیزر و انیمیشن کوتاه',
  'طراحی سایت سه‌بعدی',
];

export function IntroPage({ onEnter }: IntroPageProps) {
  const [entering, setEntering] = useState(false);

  const handleEnter = (target: PageRoute) => {
    if (entering) return;
    setEntering(true);
    window.setTimeout(() => {
      onEnter(target);
    }, 520);
  };

  return (
    <div
      className={`min-h-screen bg-studio-dark text-on-studio-dark font-body antialiased relative overflow-hidden flex flex-col justify-between ${
        entering ? 'is-entering' : ''
      }`}
    >
      {/* Subtle Architectural Orbit Rings */}
      <div aria-hidden="true" className="orbit-enter pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orbit-ring-1 absolute top-1/2 left-1/2 w-[520px] h-[520px] md:w-[780px] md:h-[780px] rounded-full border border-dark-outline-variant/25" />
        <div className="orbit-ring-2 absolute top-1/2 left-1/2 w-[360px] h-[360px] md:w-[540px] md:h-[540px] rounded-full border border-dark-outline-variant/40" />
      </div>

      {/* Portal Transition Curtain Overlay */}
      <div
        aria-hidden="true"
        className="portal-curtain fixed inset-0 z-50 bg-light-surface flex items-center justify-center"
      >
        <div className="flex flex-col items-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
            <AudioWaveform className="w-7 h-7" />
          </div>
          <span className="font-headline text-headline-md text-light-on-surface">
            در حال ورود به استودیو معین...
          </span>
        </div>
      </div>

      {/* Top Minimal Studio Bar */}
      <header className="stage-transition relative z-10 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin pt-gutter-lg md:pt-gutter-xl flex items-center justify-between gap-gutter-md">
        <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant">
          <span className="font-label text-label-sm text-on-studio-dark whitespace-nowrap">
            آماده پذیرش پروژه‌های جدید
          </span>
        </div>

        <span
          className="hidden sm:inline-flex px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap"
          dir="ltr"
        >
          VISUAL • AUDIO • MUSIC • 3D WEB
        </span>
      </header>

      {/* Main Centerpiece Hero Lockup */}
      <main className="stage-transition relative z-10 max-w-4xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
        {/* Seamless Logo Mark */}
        <div className="intro-aperture w-full max-w-[420px] aspect-square rounded-2xl overflow-hidden bg-studio-dark border border-dark-outline-variant/60 shadow-2xl">
          <StudioImage
            src={STUDIO_MEDIA.logo}
            alt="لوگوی رسمی استودیو معین"
            loading="eager"
            className="w-full h-full object-contain"
            fallbackLabel="Studio Moein"
          />
        </div>

        {/* International Latin Brand Title */}
        <div className="flex flex-col items-center gap-gutter-xs">
          <h1
            className="intro-mask delay-1 font-wordmark text-[42px] leading-[48px] md:text-latin-display text-on-studio-dark tracking-tight"
            dir="ltr"
          >
            Studio Moein
          </h1>
          <span className="intro-stagger delay-2 font-label text-label-lg text-dark-tertiary">
            استودیو تخصصی تصویر، صدا، موسیقی و وب سه‌بعدی
          </span>
        </div>

        {/* Persian Description in Vazirmatn */}
        <p className="intro-stagger delay-2 font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
          تولید یکپارچه بنر و تامنیل، نریشن استودیویی، آهنگ‌سازی با ترانه اختصاصی، تیزرهای تبلیغاتی و وب‌سایت‌های تعاملی سه‌بعدی — با استاندارد مهندسی و هویت بصری منسجم.
        </p>

        {/* 5 Compact Capability Tags */}
        <div className="intro-stagger delay-3 flex flex-wrap items-center justify-center gap-gutter-sm max-w-2xl">
          {CAPABILITIES.map((cap) => (
            <span
              key={cap}
              className="px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-on-studio-dark whitespace-nowrap"
            >
              {cap}
            </span>
          ))}
        </div>

        {/* Primary Get Started CTA + Secondary Links */}
        <div className="intro-stagger delay-4 flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
          <button
            type="button"
            onClick={() => handleEnter('home')}
            className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-2xl transition-transform duration-200 hover:bg-on-studio-dark hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary whitespace-nowrap"
          >
            <span>شروع کنید و وارد استودیو شوید</span>
            <ArrowLeft
              className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => handleEnter('portfolio')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-dark-surface-container text-on-studio-dark border border-dark-outline-variant font-label text-label-lg transition-transform duration-200 hover:bg-dark-surface-container-high hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary whitespace-nowrap"
          >
            مشاهده نمونه‌کارها
          </button>
        </div>
      </main>

      {/* Subtle Bottom Note */}
      <footer className="stage-transition relative z-10 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin pb-gutter-lg md:pb-gutter-xl flex items-center justify-center text-center">
        <span className="font-label text-label-sm text-dark-on-surface-variant">
          نمونه‌کارهای صوتی، تصویری و سه‌بعدی استودیو در صفحه اصلی در دسترس است
        </span>
      </footer>
    </div>
  );
}
