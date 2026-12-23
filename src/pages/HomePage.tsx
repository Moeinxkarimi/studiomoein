import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  AtSign,
  Box,
  CheckCircle2,
  Film,
  Mic,
  Music,
  Palette,
  Play,
  PlayCircle,
  Sparkles,
  Store,
  Trophy,
  Video,
  X,
} from 'lucide-react';
import {
  HOME_AUDIO_TRACKS,
  HOME_PORTFOLIO_CARDS,
  ORDER_SERVICES,
  STUDIO_MEDIA,
  type PageRoute,
} from '../data/studioData';
import { AudioStudioDeck } from '../components/AudioStudioDeck';
import { StudioImage } from '../components/StudioImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type AudienceFilter = 'all' | 'creators' | 'brands';

interface SavedOrder {
  id: string;
  name: string;
  contact: string;
  services: string[];
  createdAt: string;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Brief form state
  const [selectedServices, setSelectedServices] = useState<string[]>([ORDER_SERVICES[0]]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastOrder, setLastOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    if (!showreelOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowreelOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showreelOpen]);

  const filteredTracks = HOME_AUDIO_TRACKS.filter(
    (track) => audience === 'all' || track.audience === audience
  );

  const filteredCards = HOME_PORTFOLIO_CARDS.filter(
    (card) => audience === 'all' || card.audience === audience
  );

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.length > 1
          ? prev.filter((s) => s !== service)
          : prev
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    const order: SavedOrder = {
      id: `SM-${Date.now().toString().slice(-5)}`,
      name: name.trim(),
      contact: contact.trim(),
      services: selectedServices,
      createdAt: new Date().toLocaleDateString('fa-IR'),
    };

    try {
      const parsed = JSON.parse(window.localStorage.getItem('studio_moein_orders') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      window.localStorage.setItem('studio_moein_orders', JSON.stringify([order, ...existing]));
    } catch {
      // ignore storage quota errors
    }

    setLastOrder(order);
    setSubmitted(true);
    setName('');
    setContact('');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero & Full-Bleed Rounded Showreel Stage */}
      <section className="flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-md max-w-4xl mx-auto pt-gutter-sm md:pt-gutter-md">
          <div className="reveal-blur inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-sm">تولید محتوای دیجیتال و هویت برند</span>
          </div>

          <h1 className="reveal-blur delay-1 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            طراحی، صداگذاری و توسعه وب سه‌بعدی در یک استودیوی متمرکز
          </h1>

          <p className="reveal-blur delay-2 font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            از طراحی بنر و تامنیل با نرخ کلیک بالا تا ضبط نریشن، آهنگ‌سازی اختصاصی، تیزرهای تبلیغاتی و پیاده‌سازی وب‌سایت‌های سه‌بعدی؛ هر خروجی با جزئیات دقیق و بدون قالب‌های آماده اجرا می‌شود.
          </p>

          <div className="reveal-scale delay-3 flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => scrollToSection('portfolio')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg md:px-gutter-xl py-gutter-sm md:py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-200 hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
            >
              <PlayCircle className="w-5 h-5" aria-hidden="true" />
              <span>تماشا و شنیدن نمونه‌کارها</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('order')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg md:px-gutter-xl py-gutter-sm md:py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-transform duration-200 hover:bg-light-surface-container-low hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
            >
              <span>مشاوره و برآورد هزینه</span>
            </button>
          </div>
        </div>

        {/* Full-Bleed Rounded Showreel Stage */}
        <div className="reveal-mask delay-4 relative rounded-xl overflow-hidden bg-studio-dark shadow-2xl border border-light-outline-variant">
          <StudioImage
            src={STUDIO_MEDIA.showreelStage}
            alt="میز تولید محتوای استودیو معین با میکروفون استودیویی و مانیتور طراحی سه‌بعدی"
            loading="eager"
            className="mask-inner-media w-full h-[300px] sm:h-[380px] md:h-[460px] object-cover opacity-85"
            fallbackLabel="شورریل ۲۰۲۵ استودیو معین"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-studio-dark via-studio-dark/45 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg text-on-studio-dark">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <span className="inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container text-on-studio-dark border border-dark-outline-variant font-label text-label-sm">
                شورریل ۲۰۲۵ استودیو معین
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-studio-dark">
                ترکیب تصویر، صدا و کدنویسی سه‌بعدی در یک استودیو
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <div className="px-gutter-md md:px-gutter-lg py-gutter-sm md:py-gutter-md rounded-lg bg-studio-dark/85 border border-light-outline/30 flex items-center gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg md:text-headline-md text-on-studio-dark tabular-nums">
                    +۲۴۰
                  </span>
                  <span className="font-label text-label-sm text-light-surface-variant">
                    پروژه تحویل‌شده
                  </span>
                </div>
                <div className="w-px h-8 bg-light-outline/30" />
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg md:text-headline-md text-on-studio-dark tabular-nums">
                    ۴۸ ساعت
                  </span>
                  <span className="font-label text-label-sm text-light-surface-variant">
                    تحویل سریع
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                aria-label="پخش تیزر معرفی استودیو معین"
                className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-light-primary text-light-on-primary border border-dark-outline-variant/60 flex items-center justify-center shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
              >
                <Play className="w-7 h-7 fill-current -mr-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Audio & Visual Sample Player + Dual-Audience Toggle */}
      <section id="portfolio" className="flex flex-col gap-gutter-xl">
        <div className="reveal-blur flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
              آرشیو نمونه‌کارهای صوتی و تصویری
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl">
              خروجی‌های استودیو را بر اساس نوع پروژه فیلتر کنید و کیفیت میکس صدا، رندر سه‌بعدی و طراحی را مستقیم بررسی کنید.
            </p>
          </div>

          {/* Dual-Audience Switcher */}
          <div
            role="tablist"
            aria-label="فیلتر مخاطب هدف"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-light-surface-container w-fit"
          >
            <button
              role="tab"
              type="button"
              aria-selected={audience === 'all'}
              onClick={() => setAudience('all')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md md:px-gutter-lg py-gutter-sm rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-200 whitespace-nowrap ${
                audience === 'all'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              همه نمونه‌ها
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={audience === 'creators'}
              onClick={() => setAudience('creators')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md md:px-gutter-lg py-gutter-sm rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-200 whitespace-nowrap ${
                audience === 'creators'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Video className="w-4 h-4" aria-hidden="true" />
              <span>تولیدکنندگان محتوا</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={audience === 'brands'}
              onClick={() => setAudience('brands')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md md:px-gutter-lg py-gutter-sm rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-200 whitespace-nowrap ${
                audience === 'brands'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Store className="w-4 h-4" aria-hidden="true" />
              <span>برندها و کسب‌وکارها</span>
            </button>
          </div>
        </div>

        {/* Audio Studio Interactive Deck */}
        <AudioStudioDeck
          title="میز پخش صدا و موسیقی اختصاصی"
          subtitle="برای شنیدن کیفیت نریشن و آهنگ‌سازی با متن سفارشی، روی دکمه پخش کلیک کنید."
          badgeText="ضبط و میکس 24-bit Studio"
          tracks={filteredTracks}
          variant="home"
        />

        {/* Visual, Teaser & 3D Web Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredCards.map((card, i) => (
            <article
              key={card.id}
              onClick={() => onNavigate('portfolio')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('portfolio');
                }
              }}
              className={`cursor-pointer reveal-up delay-${i + 1} flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="rounded-md overflow-hidden bg-light-surface-container-low">
                  <StudioImage
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-52 object-cover"
                    fallbackLabel={card.title}
                  />
                </div>
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span
                    className={`px-gutter-md py-gutter-xs rounded-full bg-light-surface-container font-label text-label-sm ${
                      card.isTertiary ? 'text-light-tertiary' : 'text-light-primary'
                    }`}
                  >
                    {card.categoryLabel}
                  </span>
                  <span
                    className={`text-light-on-surface-variant ${
                      card.metaIsMono
                        ? 'font-mono text-mono-sm tabular-nums'
                        : 'font-label text-label-sm'
                    }`}
                    dir={card.metaIsMono ? 'ltr' : undefined}
                  >
                    {card.meta}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">{card.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2+3 Bento Services Grid (All 5 Core Services) */}
      <section id="services" className="flex flex-col gap-gutter-xl">
        <div className="reveal-blur flex flex-col gap-gutter-xs max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
            ۵ خط تولید تخصصی در استودیو معین
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            تمامی مراحل طراحی گرافیک، ضبط صدا، آهنگ‌سازی، موشن‌گرافیک و توسعه وب با یک تیم هماهنگ و استاندارد فنی یکسان اجرا می‌شود.
          </p>
        </div>

        {/* Top Row: 2 Wide Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="reveal-right delay-1 flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center">
                <Palette className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                ۱. طراحی بنر، پوستر، تامنیل و پروفایل
              </h3>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                طراحی بنر، پوستر، پروفایل و کاورهای یوتیوب با ترکیب‌بندی دقیق، تایپوگرافی خوانا و کنتراست هدفمند برای افزایش نرخ کلیک.
              </p>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
                تامنیل پربازدید
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
                پوستر و بنر
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
                هویت بصری کانال
              </span>
            </div>
          </article>

          <article className="reveal-left delay-2 flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-light-surface-container text-light-tertiary flex items-center justify-center">
                <Box className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                ۵. طراحی سایت‌های عادی، تعاملی و سه‌بعدی
              </h3>
              <p className="font-body text-body-lg text-light-on-surface-variant text-balance">
                ساخت وب‌سایت‌های شرکتی، شخصی و فروشگاهی یا تجربه‌های خلاقانه سه‌بعدی (3D Web) با تایپوگرافی فارسی استاندارد و انیمیشن‌های ظاهر شدن مدرن.
              </p>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
                سایت سه‌بعدی 3D
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
                لندینگ مدرن
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
                ریسپانسیو و سریع
              </span>
            </div>
          </article>
        </div>

        {/* Bottom Row: 3 Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="reveal-scale delay-1 flex flex-col justify-between gap-gutter-md p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-primary flex items-center justify-center">
                <Mic className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                ۲. تولید صدا و نریشن حرفه‌ای
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                گویندگی گرم، شفاف و بدون نویز روی متن‌های شما؛ ایده‌آل برای ویدیوهای یوتیوب، ریلز، مستند و پادکست.
              </p>
            </div>
          </article>

          <article className="reveal-scale delay-2 flex flex-col justify-between gap-gutter-md p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-tertiary flex items-center justify-center">
                <Music className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                ۳. تولید آهنگ با متن دلخواه شما
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                متن یا ترانه خودتان را بدهید تا با سبک و حس‌وحال مورد نظرتان، یک قطعه موسیقی کامل و میکس‌شده تحویل بگیرید.
              </p>
            </div>
          </article>

          <article className="reveal-scale delay-3 flex flex-col justify-between gap-gutter-md p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant transition-transform duration-300 hover:-translate-y-1">
            <div className="flex flex-col gap-gutter-sm">
              <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-primary flex items-center justify-center">
                <Film className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                ۴. تیزر تبلیغاتی و انیمیشن کوتاه
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                ساخت تیزرهای معرفی محصول، لوگو موشن و انیمیشن‌های کوتاه جذاب دقیقاً مطابق سلیقه و هویت برند شما.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Quick Navigation Cards to Stores & Annual Award */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('stores')}
          className="reveal-right delay-1 text-right p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md transition-transform duration-200 hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-gutter-md">
            <Store className="w-6 h-6 text-light-primary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface">
                دایرکتوری فروشگاه‌ها و برندها
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                جستجوی مشاغل و کدهای تخفیف متقابل
              </span>
            </div>
          </div>
          <ArrowLeft className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('awards')}
          className="reveal-left delay-2 text-right p-gutter-lg rounded-xl bg-studio-dark text-on-studio-dark border border-dark-outline-variant flex items-center justify-between gap-gutter-md transition-transform duration-200 hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-gutter-md">
            <Trophy className="w-6 h-6 text-dark-tertiary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-studio-dark">
                برند فعال سال و جایزه ویژه
              </span>
              <span className="font-label text-label-sm text-dark-on-surface-variant">
                جدول امتیازات و پکیج جایزه پایان سال
              </span>
            </div>
          </div>
          <ArrowLeft className="w-5 h-5 text-dark-tertiary shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Client Results Strip (Creators + Brands) */}
      <section id="results" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <div className="reveal-right delay-1 p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
              تجربه تولیدکننده محتوا
            </span>
            <span className="font-headline text-headline-md text-light-primary tabular-nums">
              +۲۴۰٪ رشد CTR
            </span>
          </div>
          <p className="font-body text-body-lg text-light-on-surface text-pretty">
            «بعد از بازطراحی تامنیل‌ها و ساخت موسیقی تیتراژ اختصاصی در استودیو معین، انسجام بصری کانال کاملاً تغییر کرد و نرخ کلیک ویدیوها رشد محسوسی داشت.»
          </p>
          <span className="font-label text-label-lg text-light-on-surface-variant">
            سهراب نادری — تولیدکننده محتوای تکنولوژی (۳۸۰ هزار سابسکرایبر)
          </span>
        </div>

        <div className="reveal-left delay-2 p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-tertiary font-label text-label-sm">
              تجربه برند و کسب‌وکار
            </span>
            <span className="font-headline text-headline-md text-light-tertiary tabular-nums">
              ۳.۱ برابر تعامل
            </span>
          </div>
          <p className="font-body text-body-lg text-light-on-surface text-pretty">
            «تیزر سه‌بعدی معرفی محصول و وب‌سایت جدید، دقیقاً با زبان طراحی برند ما هماهنگ شد. یکپارچگی صداگذاری و انیمیشن‌های صفحه دقت بالایی داشت.»
          </p>
          <span className="font-label text-label-lg text-light-on-surface-variant">
            مهسا رحیمی — مدیر بازاریابی گروه آریا
          </span>
        </div>
      </section>

      {/* Quick Project Brief & Order Form */}
      <section
        id="order"
        className="reveal-scale rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        <div className="reveal-right delay-1 lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="w-fit px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
            شروع همکاری سریع
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
            پروژه بعدی‌تان را همین‌جا ثبت کنید
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            نوع خدمت مورد نیازتان را انتخاب کنید و اطلاعات تماس را بنویسید؛ تیم استودیو معین با نمونه‌های مرتبط و زمان‌بندی دقیق با شما تماس می‌گیرد.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal-left delay-2 lg:col-span-7 flex flex-col gap-gutter-lg bg-light-surface p-gutter-lg md:p-gutter-xl rounded-xl border border-light-outline-variant"
        >
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-light-on-surface">
              کدام خدمت را نیاز دارید؟
            </span>
            <div className="flex flex-wrap gap-gutter-sm">
              {ORDER_SERVICES.map((service) => {
                const active = selectedServices.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(service)}
                    className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-sm transition-colors duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                نام شما یا نام برند
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً: کیانوش / استودیو آوا"
                className="w-full px-gutter-md py-gutter-md rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                شماره تماس یا آیدی تلگرام
              </span>
              <div className="relative flex items-center">
                <AtSign
                  aria-hidden="true"
                  className="w-5 h-5 absolute right-4 text-light-on-surface-variant"
                />
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="0912... یا @username"
                  className="w-full pr-12 pl-gutter-md py-gutter-md rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-200 hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              <span>ارسال درخواست و دریافت مشاوره</span>
            </button>

            {submitted && lastOrder && (
              <div
                role="status"
                className="inline-flex items-center gap-2 font-label text-label-sm md:text-label-lg text-light-primary"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  درخواست شما ثبت شد! (کد پیگیری: {lastOrder.id})
                </span>
              </div>
            )}
          </div>
        </form>
      </section>

      {/* Showreel Interactive Preview Modal */}
      {showreelOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="پیش‌نمایش شورریل ۲۰۲۵ استودیو معین"
          className="fixed inset-0 z-50 bg-studio-dark/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            className="modal-enter w-full max-w-3xl rounded-xl bg-studio-dark text-on-studio-dark border border-dark-outline-variant overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-gutter-lg border-b border-dark-outline-variant">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-dark-tertiary">
                  شورریل ۲۰۲۵ استودیو معین
                </span>
                <h3 className="font-headline text-title-lg text-on-studio-dark">
                  منتخب پروژه‌های تصویر، صدا، تیزر و وب سه‌بعدی
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowreelOpen(false)}
                aria-label="بستن پیش‌نمایش"
                className="w-10 h-10 rounded-full bg-dark-surface-container text-on-studio-dark flex items-center justify-center hover:bg-dark-surface-container-high"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <StudioImage
                src={STUDIO_MEDIA.portfolioTeaser}
                alt="پیش‌نمایش شورریل استودیو معین"
                className="w-full h-[280px] md:h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-studio-dark/90 via-transparent to-transparent flex flex-col justify-end p-gutter-lg gap-gutter-sm">
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  برای بررسی کامل نمونه‌های گرافیکی، مقایسه قبل و بعد تامنیل‌ها و آرشیو صوتی به صفحه نمونه‌کارها مراجعه کنید.
                </p>
                <div className="flex flex-wrap gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setShowreelOpen(false);
                      onNavigate('portfolio');
                    }}
                    className="inline-flex items-center gap-2 px-gutter-lg py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg"
                  >
                    <span>مشاهده آرشیو کامل نمونه‌کارها</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowreelOpen(false);
                      scrollToSection('order');
                    }}
                    className="px-gutter-lg py-gutter-sm rounded-full bg-dark-surface-container text-on-studio-dark border border-dark-outline-variant font-label text-label-lg"
                  >
                    ثبت سفارش مشابه
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
