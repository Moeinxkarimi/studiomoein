import { useState } from 'react';
import { ArrowLeftRight, BookmarkCheck } from 'lucide-react';
import {
  ARCHIVE_PORTFOLIO_CARDS,
  PORTFOLIO_AUDIO_TRACKS,
  STUDIO_MEDIA,
  type PageRoute,
} from '../data/studioData';
import { AudioStudioDeck } from '../components/AudioStudioDeck';
import { StudioImage } from '../components/StudioImage';

interface PortfolioPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type CategoryFilter = 'all' | 'graphics' | 'audio' | 'music' | 'teaser' | 'web3d';

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'همه نمونه‌کارها' },
  { id: 'graphics', label: 'بنر، پوستر و تامنیل' },
  { id: 'audio', label: 'صدا و نریشن' },
  { id: 'music', label: 'آهنگ اختصاصی' },
  { id: 'teaser', label: 'تیزر و انیمیشن' },
  { id: 'web3d', label: 'وب‌سایت سه‌بعدی' },
];

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [sliderValue, setSliderValue] = useState<number>(50);

  const showBeforeAfter = category === 'all' || category === 'graphics';

  const visibleVisualCards = ARCHIVE_PORTFOLIO_CARDS.filter(
    (card) => category === 'all' || card.category === category
  );

  const visibleAudioTracks = PORTFOLIO_AUDIO_TRACKS.filter(
    (track) => category === 'all' || track.category === category
  );

  return (
    <>
      {/* Page Header & Service Category Filter */}
      <section className="flex flex-col gap-gutter-lg pt-gutter-sm md:pt-gutter-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="reveal-blur inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">آرشیو پروژه‌های اجراشده</span>
            </div>
            <h1 className="reveal-blur delay-1 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              نمونه‌کارهای تصویر، صدا و وب سه‌بعدی
            </h1>
            <p className="reveal-blur delay-2 font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              خروجی‌های استودیو معین را بر اساس نوع خدمت فیلتر کنید، کیفیت میکس صدا را بشنوید و ساختار پروژه‌های گرافیکی و سه‌بعدی را بررسی کنید.
            </p>
          </div>

          <div className="reveal-scale delay-2 flex items-center gap-gutter-md shrink-0">
            <div className="px-gutter-lg py-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  ۹
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  نمونه منتخب
                </span>
              </div>
              <div className="w-px h-8 bg-light-outline-variant" />
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  ۵
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  خط تولید
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی نمونه‌کارها"
          className="reveal-up delay-3 flex flex-wrap items-center gap-gutter-sm"
        >
          {FILTER_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-200 whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Before / After Thumbnail Comparison Case Study */}
      {showBeforeAfter && (
        <section className="reveal-mask rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="w-fit px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
              مقایسه قبل و بعد — تامنیل یوتیوب
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
              بازطراحی تامنیل کانال «تک‌ویو»
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              اصلاح کنتراست سوژه، ساده‌سازی تایپوگرافی و حذف شلوغی پس‌زمینه در کاور ویدیوها که میانگین نرخ کلیک (CTR) را از ۳.۲٪ به ۷.۸٪ رساند.
            </p>

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
              <div className="p-gutter-md rounded-lg bg-light-surface-container-low flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  +۲۴۰٪
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  رشد نرخ کلیک
                </span>
              </div>
              <div className="p-gutter-md rounded-lg bg-light-surface-container-low flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  ۲۴ ساعت
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  زمان تحویل پکیج
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Before/After Slider */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="relative rounded-xl overflow-hidden bg-studio-dark border border-light-outline-variant h-[260px] sm:h-[320px] md:h-[340px] select-none">
              {/* After Layer */}
              <StudioImage
                src={STUDIO_MEDIA.portfolioThumbnail}
                alt="طراحی نهایی تامنیل استودیو معین"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Before Layer clipped by slider */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <StudioImage
                  src={STUDIO_MEDIA.portfolioThumbnail}
                  alt="فریم خام قبل از طراحی"
                  className="w-full h-full object-cover grayscale contrast-75 brightness-75"
                />
              </div>
              {/* Divider Line */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-0.5 bg-on-studio-dark shadow-lg pointer-events-none"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-light-primary text-light-on-primary border-2 border-on-studio-dark flex items-center justify-center shadow-xl">
                  <ArrowLeftRight className="w-5 h-5" />
                </div>
              </div>

              <span className="absolute top-4 right-4 px-gutter-md py-gutter-xs rounded-full bg-studio-dark/85 text-on-studio-dark font-label text-label-sm">
                طراحی نهایی
              </span>
              <span className="absolute top-4 left-4 px-gutter-md py-gutter-xs rounded-full bg-studio-dark/85 text-dark-on-surface-variant font-label text-label-sm">
                فریم خام
              </span>
            </div>

            <label className="flex items-center gap-gutter-md px-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                اسلایدر مقایسه:
              </span>
              <input
                type="range"
                min={10}
                max={90}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-label="اسلایدر مقایسه قبل و بعد تامنیل"
                className="w-full accent-light-primary cursor-pointer"
              />
            </label>
          </div>
        </section>
      )}

      {/* Visual, Motion & 3D Web Portfolio Grid */}
      {visibleVisualCards.length > 0 && (
        <section className="flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleVisualCards.map((card, i) => (
              <article
                key={card.id}
                className={`reveal-scale delay-${(i % 3) + 1} flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1.5`}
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
                      className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
                      dir="ltr"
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
      )}

      {/* Audio & Custom Music Archive Deck */}
      {visibleAudioTracks.length > 0 && (
        <AudioStudioDeck
          title="آرشیو نمونه‌های صدا، نریشن و آهنگ اختصاصی"
          subtitle="خروجی‌های ضبط و مسترینگ استودیو را در دسته‌بندی صدا و موسیقی بررسی کنید."
          badgeText="48kHz / 24-bit WAV"
          badgeIsMono
          tracks={visibleAudioTracks}
          variant="portfolio"
        />
      )}

      {/* Bottom CTA Card */}
      <section className="reveal-scale rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg shadow-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface">
            پروژه مشابهی در نظر دارید؟
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            مشخصات پروژه را ارسال کنید تا زمان‌بندی دقیق و برآورد هزینه در اختیارتان قرار بگیرد.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home', 'order')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-md transition-transform duration-200 hover:bg-light-primary-container hover:-translate-y-0.5 whitespace-nowrap"
          >
            ثبت سفارش پروژه
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about', 'contact-form')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-200 hover:bg-light-surface-container-high whitespace-nowrap"
          >
            گفتگو با تیم استودیو
          </button>
        </div>
      </section>
    </>
  );
}
