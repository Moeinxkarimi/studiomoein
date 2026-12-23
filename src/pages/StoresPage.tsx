import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Award,
  BadgeCheck,
  Check,
  Copy,
  Handshake,
  PlusCircle,
  Search,
  SearchX,
  Store,
  Ticket,
  Trophy,
} from 'lucide-react';
import {
  DIRECTORY_ORDER,
  MUTUAL_PROMOS,
  RUBIKA_URL,
  STORE_BRANDS,
  STUDIO_MEDIA,
  toPersianDigits,
  type PageRoute,
} from '../data/studioData';
import { StudioImage } from '../components/StudioImage';

interface StoresPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

type StoreCategory = 'all' | 'retail' | 'design' | 'tech' | 'media';

const STORE_TABS: { id: StoreCategory; label: string }[] = [
  { id: 'all', label: 'همه کسب‌وکارها' },
  { id: 'retail', label: 'فروشگاه و محصول' },
  { id: 'design', label: 'طراحی و معماری' },
  { id: 'tech', label: 'تکنولوژی و وب' },
  { id: 'media', label: 'صدا و رسانه' },
];

const QUICK_CHIPS = ['قهوه', 'معماری', 'سه‌بعدی', 'پادکست'];

export function StoresPage({ onNavigate }: StoresPageProps) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<StoreCategory>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Proposal form
  const [myStore, setMyStore] = useState('');
  const [partnerStore, setPartnerStore] = useState('');
  const [discountOffer, setDiscountOffer] = useState('');
  const [proposalSent, setProposalSent] = useState(false);

  const orderedStores = DIRECTORY_ORDER.map((id) =>
    STORE_BRANDS.find((b) => b.id === id)
  ).filter((b): b is NonNullable<typeof b> => Boolean(b));

  const q = query.trim().toLowerCase();
  const visibleStores = orderedStores.filter((brand) => {
    const matchesCat = activeCat === 'all' || brand.category === activeCat;
    const matchesQuery =
      !q ||
      brand.keywords.toLowerCase().includes(q) ||
      brand.name.toLowerCase().includes(q) ||
      brand.description.toLowerCase().includes(q) ||
      brand.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleCopyPromo = async (code: string) => {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        copied = true;
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      setCopiedCode(null);
      return;
    }

    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((curr) => (curr === code ? null : curr));
    }, 1600);
  };

  const handleReset = () => {
    setQuery('');
    setActiveCat('all');
  };

  const handlePropose = (e: FormEvent) => {
    e.preventDefault();
    if (!myStore.trim() || !partnerStore.trim() || !discountOffer.trim()) return;
    try {
      const parsed = JSON.parse(window.localStorage.getItem('studio_moein_proposals') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      window.localStorage.setItem(
        'studio_moein_proposals',
        JSON.stringify([
          { myStore, partnerStore, discountOffer, createdAt: new Date().toISOString() },
          ...existing,
        ])
      );
    } catch {
      // ignore storage errors
    }
    setProposalSent(true);
    setMyStore('');
    setPartnerStore('');
    setDiscountOffer('');
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero & Live Store Search Engine */}
      <section id="directory" className="flex flex-col gap-gutter-xl pt-gutter-sm md:pt-gutter-md">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="reveal-blur inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
              <Store className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">شبکه کسب‌وکارها و صفحات اختصاصی</span>
            </div>
            <h1 className="reveal-blur delay-1 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              جستجوی فروشگاه‌ها و برندهای فعال
            </h1>
            <p className="reveal-blur delay-2 font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              خدمت یا محصول مورد نیازتان را جستجو کنید تا فروشگاه‌های مرتبط نمایش داده شوند و برند فعال هفته را در شبکه کسب‌وکارهای استودیو معین دنبال کنید.
            </p>
          </div>

          <div className="reveal-scale delay-2 flex items-center gap-gutter-md shrink-0">
            <div className="px-gutter-lg py-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {toPersianDigits(visibleStores.length)}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  فروشگاه فعال
                </span>
              </div>
              <div className="w-px h-8 bg-light-outline-variant" />
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  ۵
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  حوزه تخصصی
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar + Quick Category Filter Panel */}
        <div className="reveal-scale delay-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center">
            <label className="lg:col-span-8 relative flex items-center">
              <Search
                aria-hidden="true"
                className="w-5 h-5 absolute right-4 text-light-on-surface-variant"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی شغل، محصول یا نام برند (مثلاً: قهوه، معماری، طراحی سه‌بعدی، صدا)..."
                className="w-full pr-12 pl-gutter-md py-gutter-sm md:py-gutter-md rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-body-md md:text-body-lg placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </label>

            <div className="lg:col-span-4 flex flex-wrap items-center gap-gutter-xs justify-start lg:justify-end">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                جستجوی سریع:
              </span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="فیلتر دسته‌بندی فروشگاه‌ها"
            className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60"
          >
            {STORE_TABS.map((tab) => {
              const active = activeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCat(tab.id)}
                  className={`px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-200 whitespace-nowrap ${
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

        {/* Active Brand of the Week Spotlight */}
        <article
          id="active-brand-week"
          className="reveal-mask delay-3 rounded-xl bg-studio-dark text-on-studio-dark p-gutter-lg md:p-gutter-xl shadow-lg border border-dark-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center"
        >
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-dark-surface-container border border-dark-outline-variant shrink-0">
              <StudioImage
                src={STUDIO_MEDIA.brandRoya}
                alt="لوگوی برشته‌کاری قهوه رویا — برند فعال هفته"
                className="mask-inner-media w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>برند فعال هفته</span>
                </span>
                <span className="font-mono text-mono-sm text-dark-tertiary" dir="ltr">
                  /store/roya-coffee
                </span>
              </div>
              <h2 className="font-headline text-title-lg md:text-headline-md text-on-studio-dark mt-1">
                برشته‌کاری قهوه رویا — بیشترین تعامل و همکاری متقابل هفته
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                رست تخصصی دانه‌های تک‌خاستگاه و ترکیبی برای کافه‌ها و مصرف خانگی؛ این هفته با فعال‌ترین کدهای تخفیف متقابل و بیشترین ارجاع مشتری در شبکه استودیو معین.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-gutter-md pt-gutter-md lg:pt-0 border-t lg:border-t-0 lg:border-r border-dark-outline-variant lg:pr-gutter-xl">
            <div className="flex items-center gap-gutter-lg">
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-dark-tertiary tabular-nums">
                  ۱۵٪
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  تخفیف مشترک فعال
                </span>
              </div>
              <div className="w-px h-8 bg-dark-outline-variant" />
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-on-studio-dark tabular-nums">
                  ۹۸٪
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">
                  رضایت مشتریان
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToId('mutual-discounts')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:-translate-y-0.5 transition-transform whitespace-nowrap"
            >
              <span>دریافت کد تخفیف برند هفته</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Brand & Store Directory Grid */}
        {visibleStores.length > 0 ? (
          <div
            id="stores-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {visibleStores.map((brand, i) => (
              <article
                key={brand.id}
                className={`reveal-scale delay-${(i % 3) + 1} flex flex-col justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1.5`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-md">
                      <div
                        className={`w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden border border-light-outline-variant shrink-0 ${
                          brand.isDarkLogoBg ? 'bg-studio-dark' : 'bg-light-surface-container'
                        }`}
                      >
                        <StudioImage
                          src={brand.logo}
                          alt={`لوگوی ${brand.name}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <h2 className="font-title text-title-lg text-light-on-surface">
                          {brand.name}
                        </h2>
                        <span
                          className={`font-label text-label-sm ${
                            brand.isTertiary ? 'text-light-tertiary' : 'text-light-primary'
                          }`}
                        >
                          {brand.categoryLabel}
                        </span>
                      </div>
                    </div>
                    <BadgeCheck
                      className="w-6 h-6 text-light-primary shrink-0"
                      aria-label="صفحه تاییدشده"
                    />
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {brand.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant/60">
                  <span
                    className="font-mono text-mono-sm text-light-on-surface-variant"
                    dir="ltr"
                  >
                    {brand.slug}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToId('mutual-discounts')}
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap"
                  >
                    <span>مشاهده صفحه برند</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <SearchX className="w-10 h-10 text-light-on-surface-variant" aria-hidden="true" />
            <h3 className="font-headline text-headline-md text-light-on-surface">
              فروشگاهی با این عبارت پیدا نشد
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را روی «همه کسب‌وکارها» قرار دهید.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              نمایش همه فروشگاه‌ها
            </button>
          </div>
        )}
      </section>

      {/* Compact Link Banner to Dedicated Active Brand of the Year Page */}
      <section className="reveal-up rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="w-12 h-12 rounded-lg bg-studio-dark text-on-studio-dark flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-dark-tertiary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-lg text-light-on-surface">
              رقابت برند فعال سال و جایزه ویژه پایان سال
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              رده‌بندی کامل برندهای شبکه و جزئیات پکیج جایزه استودیو معین را در صفحه اختصاصی ببینید.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('awards')}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap"
        >
          <span>مشاهده صفحه برند فعال سال</span>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>

      {/* Cross-Promo & Mutual Discount Network Between Stores */}
      <section id="mutual-discounts" className="reveal-up flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <div className="inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
              <Handshake className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">تخفیف و همکاری متقابل</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
              کدهای تخفیف مشترک بین فروشگاه‌های شبکه
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              هر خرید از یک برند فعال در شبکه، یک کد تخفیف واقعی برای استفاده در فروشگاه همکار آزاد می‌کند تا کسب‌وکارها مستقیماً برای یکدیگر مشتری بیاورند.
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToId('propose-promo')}
            className="w-fit inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors whitespace-nowrap"
          >
            <PlusCircle className="w-5 h-5" aria-hidden="true" />
            <span>ثبت پیشنهاد تخفیف متقابل</span>
          </button>
        </div>

        {/* 3 Active Cross-Promo Partnerships */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {MUTUAL_PROMOS.map((promo, i) => {
            const isCopied = copiedCode === promo.code;
            return (
              <article
                key={promo.id}
                className={`reveal-scale delay-${(i % 3) + 1} flex flex-col justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-xs">
                      <StudioImage
                        src={promo.brandALogo}
                        alt={promo.brandAName}
                        className="w-10 h-10 rounded-full object-cover border border-light-outline-variant"
                      />
                      <ArrowLeftRight
                        className="w-4 h-4 text-light-on-surface-variant"
                        aria-hidden="true"
                      />
                      <StudioImage
                        src={promo.brandBLogo}
                        alt={promo.brandBName}
                        className={`w-10 h-10 rounded-full object-cover border border-light-outline-variant ${
                          promo.darkBgB ? 'bg-studio-dark' : ''
                        }`}
                      />
                    </div>
                    <span
                      className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm tabular-nums whitespace-nowrap ${
                        promo.isTertiary
                          ? 'bg-light-tertiary text-light-on-tertiary'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {promo.discountBadge}
                    </span>
                  </div>

                  <h3 className="font-title text-title-lg text-light-on-surface">{promo.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {promo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-mono text-mono-sm text-light-on-surface px-gutter-sm" dir="ltr">
                    {promo.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPromo(promo.code)}
                    className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>کپی شد</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>کپی کد</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Propose a Mutual Discount Partnership Bar */}
        <form
          id="propose-promo"
          onSubmit={handlePropose}
          className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-end"
        >
          <label className="lg:col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              نام فروشگاه شما
            </span>
            <input
              type="text"
              required
              value={myStore}
              onChange={(e) => setMyStore(e.target.value)}
              placeholder="مثلاً: گالری نوا"
              className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>
          <label className="lg:col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              فروشگاه همکار پیشنهادی
            </span>
            <input
              type="text"
              required
              value={partnerStore}
              onChange={(e) => setPartnerStore(e.target.value)}
              placeholder="مثلاً: قهوه رویا"
              className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>
          <label className="lg:col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              درصد تخفیف متقابل
            </span>
            <input
              type="text"
              required
              value={discountOffer}
              onChange={(e) => setDiscountOffer(e.target.value)}
              placeholder="مثلاً: ۱۵٪ روی اولین سفارش"
              className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>
          <div className="lg:col-span-3 flex flex-col gap-gutter-xs">
            <button
              type="submit"
              className="w-full px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              ارسال پیشنهاد همکاری
            </button>
            {proposalSent && (
              <span role="status" className="font-label text-label-sm text-light-primary">
                پیشنهاد همکاری متقابل ثبت شد!
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Rubika Membership Ticket & Explanation for Business Pages */}
      <section
        id="rubika-membership"
        className="reveal-scale rounded-xl bg-studio-dark text-on-studio-dark p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl"
      >
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="w-fit inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-tertiary">
            <Store className="w-4 h-4" aria-hidden="true" />
            <span>راه‌اندازی صفحه اختصاصی کسب‌وکار</span>
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-studio-dark">
            عضویت کسب‌وکارها و ثبت صفحه اختصاصی
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant text-pretty">
            سامانه خرید و اجاره آنلاین صفحات در حال به‌روزرسانی است؛ اگر قصد دارید صفحه اختصاصی برند خودتان را در همین دایرکتوری و شبکه تخفیف‌های متقابل ثبت کنید، درخواست خود را از طریق تیکت عضویت در روبیکای استودیو معین ارسال کنید تا بررسی و فعال‌سازی انجام شود.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-gutter-md shrink-0 w-full lg:w-auto">
          <a
            href={RUBIKA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
          >
            <Ticket className="w-5 h-5" aria-hidden="true" />
            <span>تیکت عضویت در روبیکا</span>
          </a>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant text-center lg:text-left" dir="ltr">
            rubika.ir/StudioMoein_ir
          </span>
        </div>
      </section>
    </>
  );
}
