import { useState, type FormEvent } from 'react';
import {
  AtSign,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Mail,
  Network,
  Send,
} from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';
import { StudioImage } from '../components/StudioImage';

export function AboutPage() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleCopy = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedValue(text);
    window.setTimeout(() => {
      setCopiedValue((curr) => (curr === text ? null : curr));
    }, 1600);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    try {
      const parsed = JSON.parse(window.localStorage.getItem('studio_moein_messages') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      window.localStorage.setItem(
        'studio_moein_messages',
        JSON.stringify([
          { name, contact, message, createdAt: new Date().toISOString() },
          ...existing,
        ])
      );
    } catch {
      // ignore storage errors
    }
    setSent(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <>
      {/* About Hero & Studio Workspace Showcase */}
      <section className="flex flex-col gap-gutter-xl pt-gutter-sm md:pt-gutter-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="reveal-blur inline-flex w-fit items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-label-sm">درباره استودیو معین</span>
            </div>

            <h1 className="reveal-blur delay-1 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              تولید متمرکز تصویر، صدا و وب با استاندارد فنی دقیق
            </h1>

            <p className="reveal-blur delay-2 font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              استودیو معین با هدف یکپارچه‌سازی تمام نیازهای بصری، صوتی و وب مدرن شکل گرفت. به جای سپردن هر بخش از پروژه به تیم‌های پراکنده، طراحی گرافیک، گویندگی، آهنگ‌سازی اختصاصی، تیزرهای انیمیشنی و وب‌سایت‌های سه‌بعدی را با یک زبان طراحی منسجم و ساختار فنی واحد تولید می‌کنیم.
            </p>

            <div className="reveal-scale delay-3 grid grid-cols-3 gap-gutter-sm md:gap-gutter-md pt-gutter-sm">
              <div className="p-gutter-sm md:p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg md:text-headline-md text-light-primary tabular-nums">
                  +۲۴۰
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  پروژه موفق
                </span>
              </div>
              <div className="p-gutter-sm md:p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg md:text-headline-md text-light-primary tabular-nums">
                  ۴ سال
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  تجربه تخصصی
                </span>
              </div>
              <div className="p-gutter-sm md:p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg md:text-headline-md text-light-primary tabular-nums">
                  ۲ ساعت
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  میانگین پاسخ‌گویی
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="reveal-mask delay-2 rounded-xl overflow-hidden bg-studio-dark border border-light-outline-variant shadow-xl">
              <StudioImage
                src={STUDIO_MEDIA.studioWorkspaceAbout}
                alt="فضای داخلی استودیو معین با پنل‌های آکوستیک و تجهیزات ضبط و طراحی"
                className="mask-inner-media w-full h-[300px] sm:h-[360px] md:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Philosophy / 3 Core Pillars */}
      <section className="flex flex-col gap-gutter-xl">
        <div className="reveal-blur flex flex-col gap-gutter-xs max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
            چرا تولیدکنندگان محتوا و برندها با ما کار می‌کنند؟
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            سه استاندارد اجرایی که در تمام پروژه‌های استودیو معین رعایت می‌شود.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="reveal-scale delay-1 flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface">
              طراحی بدون قالب‌های تکراری
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              هر تامنیل، تیزر، قطعه موسیقی یا وب‌سایت از صفر بر اساس لحن، مخاطب و سلیقه دقیق شما طراحی می‌شود.
            </p>
          </article>

          <article className="reveal-scale delay-2 flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center">
              <Network className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface">
              هماهنگی صدا، تصویر و وب
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              وقتی صدا، انیمیشن و سایت در یک استودیو ساخته شوند، تمام هویت برند شما یکپارچه و حرفه‌ای به نظر می‌رسد.
            </p>
          </article>

          <article className="reveal-scale delay-3 flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center">
              <Clock className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface">
              زمان‌بندی شفاف و تحویل سریع
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              پیش از شروع کار، زمان تحویل و مراحل بازبینی مشخص است تا بدون تاخیر به برنامه انتشار محتوای خود برسید.
            </p>
          </article>
        </div>
      </section>

      {/* Contact Channels + Direct Message Form */}
      <section
        id="contact-form"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        {/* Right: Direct Channels */}
        <div className="reveal-right delay-1 lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="w-fit px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
              ارتباط مستقیم
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-light-on-surface">
              راه‌های ارتباط با استودیو معین
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              برای مشاوره پیش از ثبت سفارش یا پیگیری پروژه‌های در حال اجرا می‌توانید مستقیماً با ما در ارتباط باشید.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                  <Send className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    تلگرام پشتیبانی و سفارش
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface truncate" dir="ltr">
                    @StudioMoein_Support
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('@StudioMoein_Support')}
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high transition-colors shrink-0 whitespace-nowrap"
              >
                {copiedValue === '@StudioMoein_Support' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>کپی</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    ایمیل پروژه‌ها
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface truncate" dir="ltr">
                    hello@studiomoein.ir
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('hello@studiomoein.ir')}
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high transition-colors shrink-0 whitespace-nowrap"
              >
                {copiedValue === 'hello@studiomoein.ir' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>کپی شد</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>کپی</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  ساعات پاسخ‌گویی استودیو
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  شنبه تا پنج‌شنبه — ۱۰:۰۰ تا ۲۱:۰۰
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Left: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="reveal-left delay-2 lg:col-span-7 flex flex-col gap-gutter-lg bg-light-surface-container-lowest p-gutter-lg md:p-gutter-xl rounded-xl border border-light-outline-variant shadow-lg"
        >
          <h3 className="font-headline text-headline-md text-light-on-surface">
            ارسال پیام مستقیم به تیم استودیو
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                نام و نام خانوادگی
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="نام شما یا نام برند"
                className="w-full px-gutter-md py-gutter-md rounded-md bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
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
                  className="w-full pr-12 pl-gutter-md py-gutter-md rounded-md bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">
              پیام و توضیحات پروژه
            </span>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="درباره ایده، سبک مورد نظر یا زمان‌بندی پروژه بنویسید..."
              className="w-full px-gutter-md py-gutter-md rounded-md bg-light-surface text-light-on-surface border border-light-outline-variant font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg transition-transform duration-200 hover:bg-light-primary-container hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
            >
              ارسال پیام به استودیو
            </button>
            {sent && (
              <div
                role="status"
                className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary"
              >
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>پیام شما با موفقیت ارسال شد!</span>
              </div>
            )}
          </div>
        </form>
      </section>
    </>
  );
}
