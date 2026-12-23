import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Award,
  BarChart3,
  Film,
  Gift,
  Music,
  Ticket,
  Trophy,
} from 'lucide-react';
import {
  LEADERBOARD_ORDER,
  RUBIKA_URL,
  STORE_BRANDS,
  STUDIO_MEDIA,
  toPersianDigits,
  type PageRoute,
} from '../data/studioData';
import { StudioImage } from '../components/StudioImage';

interface AwardsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type AwardCategory = 'all' | 'retail' | 'design' | 'tech' | 'media';

const AWARD_TABS: { id: AwardCategory; label: string }[] = [
  { id: 'all', label: 'همه حوزه‌ها' },
  { id: 'retail', label: 'فروشگاه و محصول' },
  { id: 'design', label: 'طراحی و معماری' },
  { id: 'tech', label: 'تکنولوژی و وب' },
  { id: 'media', label: 'صدا و رسانه' },
];

export function AwardsPage({ onNavigate }: AwardsPageProps) {
  const [selectedCat, setSelectedCat] = useState<AwardCategory>('all');
  const [countdown, setCountdown] = useState({ days: 78, hours: 14, mins: 32 });

  // Gentle live minute tick so countdown feels alive
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59 };
        return { days: Math.max(0, prev.days - 1), hours: 23, mins: 59 };
      });
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const orderedBrands = LEADERBOARD_ORDER.map((id) =>
    STORE_BRANDS.find((b) => b.id === id)
  ).filter((b): b is NonNullable<typeof b> => Boolean(b));

  const visibleBrands = orderedBrands.filter(
    (b) => selectedCat === 'all' || b.category === selectedCat
  );

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Dark Studio Award Stage Hero */}
      <section
        id="award-stage"
        className="reveal-mask rounded-xl bg-studio-dark text-on-studio-dark overflow-hidden shadow-xl border border-dark-outline-variant grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        {/* Right: Award Narrative, Countdown & Actions */}
        <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant text-dark-tertiary">
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">
                جایزه سالانه شبکه کسب‌وکارهای استودیو معین
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-studio-dark text-balance">
              رقابت برند فعال سال و جایزه بزرگ پایان سال
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
              تمامی فروشگاه‌ها و برندهای حاضر در دایرکتوری استودیو معین در طول سال بر اساس همکاری متقابل، کدهای تخفیف فعال و رضایت مشتریان امتیاز می‌گیرند؛ برند رتبه اول در پایان سال پکیج کامل تولید محتوای استودیو معین و تندیس رسمی شبکه را دریافت می‌کند.
            </p>
          </div>

          {/* Live Countdown + Actions */}
          <div className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-3 gap-gutter-sm md:gap-gutter-md max-w-md">
              <div className="p-gutter-sm md:p-gutter-md rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col items-center text-center">
                <span className="font-headline text-headline-md md:text-headline-lg text-dark-tertiary tabular-nums">
                  {toPersianDigits(countdown.days)}
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  روز تا پایان فصل
                </span>
              </div>
              <div className="p-gutter-sm md:p-gutter-md rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col items-center text-center">
                <span className="font-headline text-headline-md md:text-headline-lg text-on-studio-dark tabular-nums">
                  {toPersianDigits(countdown.hours)}
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">ساعت</span>
              </div>
              <div className="p-gutter-sm md:p-gutter-md rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col items-center text-center">
                <span className="font-headline text-headline-md md:text-headline-lg text-on-studio-dark tabular-nums">
                  {toPersianDigits(countdown.mins)}
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  دقیقه
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => scrollToId('year-prize')}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg md:px-gutter-xl py-gutter-sm md:py-gutter-md rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
              >
                <span>مشاهده جایزه پایان سال</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('leaderboard')}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg md:px-gutter-xl py-gutter-sm md:py-gutter-md rounded-full bg-dark-surface-container text-on-studio-dark border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-high transition-colors whitespace-nowrap"
              >
                جدول رده‌بندی برندها
              </button>
            </div>
          </div>
        </div>

        {/* Left: Sculptural Studio Trophy Stage Image */}
        <div className="lg:col-span-5 relative min-h-72 md:min-h-80 bg-dark-surface-container flex items-center justify-center overflow-hidden">
          <StudioImage
            src={STUDIO_MEDIA.awardTrophyStage}
            alt="تندیس اختصاصی برند فعال سال استودیو معین"
            className="mask-inner-media w-full h-full object-cover"
          />
          <div className="absolute bottom-gutter-md md:bottom-gutter-lg right-gutter-md md:right-gutter-lg left-gutter-md md:left-gutter-lg p-gutter-md rounded-lg bg-studio-dark/90 border border-dark-outline-variant flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-dark-tertiary">صدر جدول فعلی</span>
              <span className="font-title text-title-md text-on-studio-dark">
                برشته‌کاری قهوه رویا
              </span>
            </div>
            <span
              className="px-gutter-md py-gutter-xs rounded-full bg-dark-primary text-dark-on-primary font-mono text-mono-sm tabular-nums whitespace-nowrap"
              dir="ltr"
            >
              940 PTS
            </span>
          </div>
        </div>
      </section>

      {/* Year-End Grand Prize Package */}
      <section id="year-prize" className="reveal-up flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">پکیج جایزه برند برتر سال</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
              برند فعال سال در پایان فصل چه جایزه‌ای می‌گیرد؟
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              به جای جوایز کلیشه‌ای، جایزه نهایی دقیقاً از جنس خدمات تخصصی استودیو معین است تا کسب‌وکار برنده سال جدید را با یک جهش تبلیغاتی واقعی شروع کند.
            </p>
          </div>

          <span className="w-fit px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-primary whitespace-nowrap">
            تحویل کامل در پایان سال ۱۴۰۵
          </span>
        </div>

        {/* 3 Prize Deliverable Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="reveal-scale delay-1 flex flex-col justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1.5">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-studio-dark text-on-studio-dark flex items-center justify-center">
                  <Film className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container font-label text-label-sm text-light-primary">
                  بخش اول جایزه
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                تولید تیزر تبلیغاتی اختصاصی
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                طراحی سناریو، موشن‌گرافیک سه‌بعدی یا تدوین ریتمیک محصول همراه با اصلاح رنگ و خروجی استاندارد برای شبکه‌های اجتماعی و سایت برند.
              </p>
            </div>
            <div className="pt-gutter-md border-t border-light-outline-variant/60 flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
              <span>تحویل پروژه کامل استودیو</span>
              <span className="text-light-primary font-medium">رایگان برای برند برتر</span>
            </div>
          </article>

          <article className="reveal-scale delay-2 flex flex-col justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1.5">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-studio-dark text-on-studio-dark flex items-center justify-center">
                  <Music className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container font-label text-label-sm text-light-primary">
                  بخش دوم جایزه
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                موسیقی و هویت صوتی برند
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                آهنگسازی اختصاصی، طراحی لوگوموشن صوتی (Sonic Logo) و میکس و مسترینگ استاندارد برای تمام ویدیوها و پادکست‌های آینده کسب‌وکار برنده.
              </p>
            </div>
            <div className="pt-gutter-md border-t border-light-outline-variant/60 flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
              <span>مالکیت کامل فایل صوتی</span>
              <span className="text-light-primary font-medium">انحصاری برند برنده</span>
            </div>
          </article>

          <article className="reveal-scale delay-3 flex flex-col justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1.5">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-studio-dark text-on-studio-dark flex items-center justify-center">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container font-label text-label-sm text-light-primary">
                  بخش سوم جایزه
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">
                جایگاه ویژه یک‌ساله و تندیس
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                نشان رسمی «برند فعال سال»، قرارگیری ثابت در جایگاه اول دایرکتوری فروشگاه‌ها به مدت ۱۲ ماه و معرفی اختصاصی در کانال روبیکای استودیو معین.
              </p>
            </div>
            <div className="pt-gutter-md border-t border-light-outline-variant/60 flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
              <span>نمایش دائمی در صدر شبکه</span>
              <span className="text-light-primary font-medium">به مدت ۱۲ ماه</span>
            </div>
          </article>
        </div>
      </section>

      {/* Interactive Yearly Leaderboard */}
      <section id="leaderboard" className="reveal-up flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
              <BarChart3 className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">رده‌بندی زنده فصل ۱۴۰۵</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
              جدول امتیازات برندهای شبکه
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              رتبه‌بندی برندها بر اساس مجموع امتیاز همکاری‌های متقابل، استفاده مشتریان از کدهای تخفیف و شاخص رضایت خریداران محاسبه می‌شود.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="فیلتر رده‌بندی بر اساس حوزه"
            className="flex flex-wrap items-center gap-gutter-xs"
          >
            {AWARD_TABS.map((tab) => {
              const active = selectedCat === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCat(tab.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ranked List Container */}
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
          {visibleBrands.map((brand, i) => {
            const isFirst = brand.rank === 1;
            const isTopThree = brand.rank <= 3;
            return (
              <div
                key={brand.id}
                className={`reveal-up delay-${(i % 6) + 1} flex flex-col md:flex-row md:items-center justify-between gap-gutter-md p-gutter-md md:p-gutter-lg rounded-lg border ${
                  isFirst
                    ? 'bg-studio-dark text-on-studio-dark border-dark-outline-variant'
                    : 'bg-light-surface-container-low border-light-outline-variant'
                }`}
              >
                <div className="flex items-center gap-gutter-md">
                  <span
                    className={`w-10 h-10 rounded-full font-headline text-title-lg flex items-center justify-center shrink-0 tabular-nums ${
                      isFirst
                        ? 'bg-dark-primary text-dark-on-primary'
                        : isTopThree
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface'
                    }`}
                  >
                    {toPersianDigits(brand.rank)}
                  </span>
                  <StudioImage
                    src={brand.logo}
                    alt={brand.name}
                    className={`w-12 h-12 md:w-14 md:h-14 rounded-lg object-cover shrink-0 border ${
                      isFirst ? 'border-dark-outline-variant' : 'border-light-outline-variant'
                    }`}
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <h3
                        className={`font-title text-title-md md:text-title-lg ${
                          isFirst ? 'text-on-studio-dark' : 'text-light-on-surface'
                        }`}
                      >
                        {brand.name}
                      </h3>
                      {isFirst && (
                        <span className="px-gutter-sm py-0.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm">
                          پیشتاز فعلی
                        </span>
                      )}
                    </div>
                    <span
                      className={`font-label text-label-sm ${
                        isFirst ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {brand.categoryLabel} • {toPersianDigits(brand.collabs)} همکاری متقابل فعال •{' '}
                      {toPersianDigits(brand.satisfaction)}٪ رضایت
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-gutter-lg">
                  <div className="flex flex-col items-start md:items-end">
                    <span
                      className={`font-headline text-headline-md tabular-nums ${
                        isFirst
                          ? 'text-dark-tertiary'
                          : isTopThree
                          ? 'text-light-primary'
                          : 'text-light-on-surface'
                      }`}
                    >
                      {toPersianDigits(brand.points)}
                    </span>
                    <span
                      className={`font-label text-label-sm ${
                        isFirst ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                      }`}
                    >
                      امتیاز کل
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('stores', 'mutual-discounts')}
                    className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                      isFirst
                        ? 'bg-dark-surface-container text-on-studio-dark border border-dark-outline-variant hover:bg-dark-surface-container-high'
                        : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                    }`}
                  >
                    کد تخفیف
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* How Points Are Earned (3-Column Scoring Strip) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="reveal-up delay-1 p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">
                ثبت همکاری متقابل جدید
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                تعریف کد تخفیف مشترک با برند همکار
              </span>
            </div>
            <span
              className="font-mono text-mono-sm px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary tabular-nums shrink-0"
              dir="ltr"
            >
              +150 PTS
            </span>
          </div>

          <div className="reveal-up delay-2 p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">
                ارجاع موفق مشتری
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                هر خرید ثبت‌شده با کد تخفیف شبکه
              </span>
            </div>
            <span
              className="font-mono text-mono-sm px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary tabular-nums shrink-0"
              dir="ltr"
            >
              +20 PTS
            </span>
          </div>

          <div className="reveal-up delay-3 p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-light-on-surface">
                امتیاز رضایت خریداران
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                ثبت بازخورد تاییدشده در پایان ماه
              </span>
            </div>
            <span
              className="font-mono text-mono-sm px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary tabular-nums shrink-0"
              dir="ltr"
            >
              +35 PTS
            </span>
          </div>
        </div>
      </section>

      {/* Bottom CTA: Join via Rubika Ticket */}
      <section className="reveal-scale rounded-xl bg-studio-dark text-on-studio-dark p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="w-fit inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-tertiary">
            عضویت در رقابت برند فعال سال
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-studio-dark">
            کسب‌وکار خودتان را وارد جدول رده‌بندی کنید
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant text-pretty">
            برای ثبت صفحه اختصاصی برند در دایرکتوری فروشگاه‌ها و شروع امتیازگیری برای جایزه پایان سال، از طریق تیکت عضویت در روبیکای استودیو معین اقدام کنید.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <a
            href={RUBIKA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
          >
            <Ticket className="w-5 h-5" aria-hidden="true" />
            <span>تیکت عضویت در روبیکا</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('stores')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-dark-surface-container text-on-studio-dark border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-high transition-colors whitespace-nowrap"
          >
            بازگشت به دایرکتوری فروشگاه‌ها
          </button>
        </div>
      </section>
    </>
  );
}
