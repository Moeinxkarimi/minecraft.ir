import React, { useState } from 'react';
import {
  AD_PLANS,
  FEATURES,
  IMAGES,
  LATEST_CONTENT,
  type LatestContentItem,
  type PageRoute,
} from '../data/moeinData';
import { SafeImage } from '../components/SafeImage';
import { OrderCalculatorModal } from '../components/OrderCalculatorModal';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
  onShowToast: (message: string) => void;
}

const LATEST_FILTERS: Array<{ id: 'all' | LatestContentItem['category']; label: string }> = [
  { id: 'all', label: 'همه' },
  { id: 'mods', label: 'مود و Add-on' },
  { id: 'pvp', label: 'آموزش PvP' },
  { id: 'bedwars', label: 'ویدیو BedWars' },
  { id: 'news', label: 'اخبار و آپدیت' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onShowToast }) => {
  const [latestFilter, setLatestFilter] = useState<'all' | LatestContentItem['category']>('all');
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderModalPrice, setOrderModalPrice] = useState<number>(20000);

  const visibleLatest =
    latestFilter === 'all'
      ? LATEST_CONTENT
      : LATEST_CONTENT.filter((item) => item.category === latestFilter);

  const openOrderWithPrice = (price: number) => {
    setOrderModalPrice(price);
    setOrderModalOpen(true);
  };

  const standardPlans = AD_PLANS.filter((p) => !p.featured);
  const featuredPlan = AD_PLANS.find((p) => p.featured);

  return (
    <>
      {/* 3. Main Hero Section */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroBackdrop}
            alt="قلعه معلق ابسیدین و پورتال‌های زرشکی در دنیای Minecraft Bedrock"
            className="w-full h-full object-cover object-center opacity-85"
            fallbackIcon="castle"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-surface/75 via-surface/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/25 to-transparent" />
          {/* Floating Crimson Neon Sparks */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="hero-spark absolute bottom-12 left-1/4 w-2 h-2 rounded-full bg-accent" />
            <span className="hero-spark hero-spark-2 absolute bottom-20 left-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="hero-spark hero-spark-3 absolute bottom-10 right-1/3 w-2.5 h-2.5 rounded-full bg-primary-hover" />
            <span className="hero-spark hero-spark-4 absolute bottom-24 left-1/3 w-1.5 h-1.5 rounded-full bg-accent" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-page-margin py-section lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-9 p-gutter-xl lg:p-10 rounded-xl bg-surface-container/50 glass-panel neon-border flex flex-col items-start gap-gutter-lg reveal">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-primary-container/75 border border-accent/55 neon-pulse text-on-primary-container"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-accent neon-beacon" aria-hidden="true" />
                <span className="font-label text-label-md">
                  دنیای ماینکرفت موبایل را با MOEIN متفاوت تجربه کن.
                </span>
              </span>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface neon-text text-balance">
                قلمرو مودهای MOEIN؛ دنیای متفاوت ماینکرفت موبایل
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                مرجع معرفی و دانلود مودهای کاربردی، Add-onهای اختصاصی، پک‌های کاهش لگ، محتوای PvP و جدیدترین آموزش‌های ماینکرفت بدراک موبایل.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-primary/90 hover:bg-primary-hover active:bg-primary-deep text-on-primary glass-btn neon-btn-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    explore
                  </span>
                  <span className="font-label text-label-lg">مشاهده محتوا</span>
                </a>

                <a
                  href="https://rubika.ir/Moein_x_karimi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-surface-container-high/55 hover:bg-surface-container-highest/75 glass-panel border border-accent/35 hover:border-accent/80 text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    groups
                  </span>
                  <span className="font-label text-label-lg">عضویت در کانال روبیکا</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="neon-divider" />
      </section>

      {/* 4. Main Content Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            دسته‌بندی‌های اصلی محتوا
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            بخش‌های تخصصی MOEIN برای دسترسی سریع به مودها، آموزش‌های PvP، تاکتیک‌های BedWars و بررسی ویدیویی.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* CARD 1: Minecraft Mods (Featured Wide Horizontal) */}
          <article className="lg:col-span-7 h-full grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-xl bg-surface-container/55 glass-card border border-on-surface/15 hover:border-accent/60 reveal">
            <div className="sm:col-span-6 min-h-56 overflow-hidden bg-surface-container-high">
              <SafeImage
                src={IMAGES.catMods}
                alt="مود و Add-on بدراک"
                className="w-full h-full object-cover"
                fallbackIcon="extension"
              />
            </div>
            <div className="sm:col-span-6 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-lg text-on-surface">مود و Add-on بدراک</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  معرفی مودهای کاربردی، قابلیت‌های جدید، ماب‌ها و Add-onهای جذاب برای Minecraft Bedrock.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('mods')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <span className="font-label text-label-lg">مشاهده مودها</span>
              </button>
            </div>
          </article>

          {/* CARD 2: PvP (Full-Bleed Image Backdrop Card) */}
          <article className="lg:col-span-5 relative min-h-64 h-full flex flex-col justify-end overflow-hidden rounded-xl bg-surface-container/60 glass-card border border-on-surface/15 hover:border-accent/60 p-gutter-lg reveal reveal-delay-1">
            <SafeImage
              src={IMAGES.catPvp}
              alt="دنیای PvP موبایل"
              className="absolute inset-0 w-full h-full object-cover opacity-65"
              fallbackIcon="swords"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface/20" />
            <div className="relative z-10 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">دنیای PvP موبایل</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                آموزش مبارزه، پک‌های PvP، تنظیمات HUD، ترفندهای کمبو و محتوای مخصوص بازیکنان موبایل.
              </p>
              <div className="pt-gutter-xs">
                <a
                  href="https://moeinxkarimi.github.io/mk/pvp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="font-label text-label-lg">مشاهده محتوای PvP</span>
                </a>
              </div>
            </div>
          </article>

          {/* CARD 3: BedWars (Compact Side-by-Side) */}
          <article className="lg:col-span-6 h-full flex flex-col sm:flex-row overflow-hidden rounded-xl bg-surface-container/55 glass-card border border-on-surface/15 hover:border-accent/60 reveal reveal-delay-2">
            <div className="sm:w-48 shrink-0 aspect-video sm:aspect-auto overflow-hidden bg-surface-container-high">
              <SafeImage
                src={IMAGES.catBedwars}
                alt="آموزش BedWars"
                className="w-full h-full object-cover"
                fallbackIcon="sports_esports"
              />
            </div>
            <div className="flex-1 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">آموزش BedWars</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  آموزش استراتژی‌های BedWars، بریج زدن، دفاع از تخت و ترفندهای رقابتی.
                </p>
              </div>
              <a
                href="https://moeinxkarimi.github.io/mk/guides/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="font-label text-label-lg">مشاهده آموزش‌ها</span>
              </a>
            </div>
          </article>

          {/* CARD 4: Videos and Reviews (Compact Side-by-Side) */}
          <article className="lg:col-span-6 h-full flex flex-col sm:flex-row overflow-hidden rounded-xl bg-surface-container/55 glass-card border border-on-surface/15 hover:border-accent/60 reveal reveal-delay-3">
            <div className="sm:w-48 shrink-0 aspect-video sm:aspect-auto overflow-hidden bg-surface-container-high">
              <SafeImage
                src={IMAGES.catVideos}
                alt="ویدیو و بررسی مودها"
                className="w-full h-full object-cover"
                fallbackIcon="play_circle"
              />
            </div>
            <div className="flex-1 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">ویدیو و بررسی مودها</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  مشاهده گیم‌پلی، تست مودها روی گوشی، بررسی عملکرد و آموزش نصب.
                </p>
              </div>
              <a
                href="https://rubika.ir/Moein_x_karimi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="font-label text-label-lg">تماشای ویدیوها</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 5. MOEIN Introduction Section */}
      <section id="community" className="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div className="relative overflow-hidden rounded-xl border border-on-surface/15 bg-surface-container/50 glass-panel reveal">
          <div className="absolute inset-0">
            <SafeImage
              src={IMAGES.promoCommunity}
              alt="تالار کامیونیتی MOEIN در ماینکرفت بدراک"
              className="w-full h-full object-cover opacity-40"
              fallbackIcon="diversity_3"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-surface via-surface/85 to-surface-container/55" />
          </div>

          <div className="relative p-gutter-xl lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-8 p-gutter-lg lg:p-8 rounded-lg bg-surface-container/50 glass-panel border border-on-surface/15 flex flex-col items-start gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                تجربه‌ای متفاوت از ماینکرفت موبایل
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                در MOEIN تلاش می‌کنیم تجربه ماینکرفت بدراک موبایل را با مودهای کاربردی، Add-onهای جذاب، آموزش‌های تخصصی و محتوای متنوع برای بازیکنان فارسی‌زبان بهتر کنیم.
              </p>
              <div className="pt-gutter-sm">
                <a
                  href="https://rubika.ir/Moein_x_karimi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    diversity_3
                  </span>
                  <span className="font-label text-label-lg">به کامیونیتی MOEIN بپیوندید</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Features and Benefits */}
      <section id="features" className="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section">
        <div className="rounded-xl bg-surface-container/50 glass-panel neon-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x lg:divide-x-reverse divide-on-surface/10 overflow-hidden reveal">
          {FEATURES.map((feat, idx) => (
            <div
              key={feat.title}
              className={`group flex flex-col gap-gutter-sm p-gutter-lg hover:bg-surface-container-high/35 transition-colors duration-state-change ${
                idx === FEATURES.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <span className="neon-icon-box w-10 h-10 rounded-md bg-primary-container/75 border border-accent/40 text-accent flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {feat.icon}
                </span>
              </span>
              <h3 className="font-title text-title-md text-on-surface">{feat.title}</h3>
              <p
                className={`font-body text-body-sm text-on-surface-variant ${
                  feat.balance ? 'text-balance' : ''
                }`}
              >
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Latest Content and Media */}
      <section
        id="latest"
        className="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section border-t border-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              جدیدترین محتواهای MOEIN
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              تازه‌ترین مودها، آموزش‌های PvP، ویدیوهای BedWars و اخبار نسخه Bedrock موبایل.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="فیلتر دسته‌بندی محتوا"
          >
            {LATEST_FILTERS.map((filter) => {
              const active = latestFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setLatestFilter(filter.id)}
                  className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {visibleLatest.map((item) => (
            <article
              key={item.id}
              className="h-full flex flex-col justify-between overflow-hidden rounded-lg bg-surface-container/55 glass-card border border-on-surface/15 hover:border-accent/60 reveal"
            >
              <div>
                <div className="aspect-video w-full overflow-hidden bg-surface-container-high">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackIcon={item.fallbackIcon}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-primary-container border border-outline-variant text-on-primary-container">
                    <span className="font-label text-label-md">{item.badge}</span>
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-balance">
                    {item.description}
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg pb-gutter-lg">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs text-accent hover:text-on-surface font-label text-label-lg transition-colors duration-state-change"
                >
                  <span>مشاهده محتوا</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_back
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Advertising Section */}
      <section
        id="advertising"
        className="relative z-10 max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section border-t border-on-surface/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl reveal">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              تبلیغات در کامیونیتی MOEIN
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              کانال، سرور یا پروژه خود را به علاقه‌مندان ماینکرفت موبایل معرفی کنید.
            </p>
            <p className="font-body text-body-sm text-accent text-balance">
              هر لینک اضافه در روبیکا ۲۰٬۰۰۰ تومان است (لینک پلتفرم‌های دیگر قیمت جداگانه دارد).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => openOrderWithPrice(20000)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                campaign
              </span>
              <span className="font-label text-label-lg">مشاهده تعرفه‌ها</span>
            </button>

            <a
              href="#payment"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-surface-container-high/55 hover:bg-surface-container-highest/70 border border-on-surface/15 text-on-surface glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="font-label text-label-lg">راهنمای ثبت سفارش</span>
            </a>
          </div>
        </div>

        {/* Advertising Plans Split Matrix + VIP Spotlight */}
        <div
          id="advertising-plans"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"
        >
          <div className="lg:col-span-7 rounded-xl bg-surface-container/55 glass-panel border border-on-surface/15 divide-y divide-on-surface/10 overflow-hidden reveal">
            {standardPlans.map((plan) => (
              <div
                key={plan.id}
                className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md hover:bg-surface-container-high/45 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md">
                  <span className="w-9 h-9 rounded-md bg-primary-container/70 border border-accent/30 text-accent flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {plan.icon}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">{plan.homeTitle}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">{plan.homeDesc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-gutter-md shrink-0">
                  <span className="font-title text-title-md text-accent tabular-nums">
                    {plan.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => openOrderWithPrice(plan.price)}
                    className="px-gutter-md py-2 rounded-md bg-surface-container-high/70 hover:bg-primary/90 text-on-surface hover:text-on-primary border border-on-surface/15 glass-btn font-label text-label-md cursor-pointer"
                  >
                    انتخاب
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Featured VIP 7-Day Plan + Link to Full Order Page */}
          {featuredPlan && (
            <article className="lg:col-span-5 h-full flex flex-col justify-between rounded-xl bg-surface-container-high/60 glass-panel neon-border neon-pulse p-gutter-xl gap-gutter-lg reveal reveal-delay-1">
              <div className="flex flex-col gap-gutter-md">
                <span className="w-fit inline-flex items-center gap-gutter-sm px-gutter-md py-1 rounded-full bg-primary/25 border border-accent/55 text-on-primary-container font-label text-label-md">
                  <span className="w-2 h-2 rounded-full bg-accent neon-beacon" aria-hidden="true" />
                  <span>پیشنهاد ویژه هفتگی</span>
                </span>
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {featuredPlan.homeTitle}
                  </h3>
                  <span className="font-headline text-headline-sm text-accent neon-text tabular-nums">
                    {featuredPlan.priceLabel}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {featuredPlan.homeDesc}
                </p>
                <div className="p-gutter-md rounded-lg bg-surface/55 border border-accent/25 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-on-surface">نکته لینک اضافه:</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    هر لینک اضافه در روبیکا ۲۰٬۰۰۰ تومان است؛ لینک پلتفرم‌های دیگر قیمت جداگانه دارد.
                  </span>
                </div>
              </div>

              <footer className="flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => openOrderWithPrice(featuredPlan.price)}
                  className="w-full py-3 px-gutter-md rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn neon-btn-glow font-label text-label-lg cursor-pointer"
                >
                  انتخاب و محاسبه فوری
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('advertising')}
                  className="w-full py-3 px-gutter-md rounded-md bg-surface-container/70 hover:bg-surface-container-highest/80 text-on-surface border border-accent/35 hover:border-accent/75 glass-btn font-label text-label-lg text-center cursor-pointer"
                >
                  باز کردن صفحه کامل ثبت سفارش
                </button>
              </footer>
            </article>
          )}
        </div>
      </section>

      <div aria-hidden="true" className="max-w-7xl mx-auto px-page-margin">
        <div className="neon-divider" />
      </div>

      {/* 9. Payment Guide */}
      <section id="payment" className="relative z-10 max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl reveal">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            چطور تبلیغ خود را ثبت کنیم؟
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            مراحل ثبت سفارش، هماهنگی بنر و پرداخت کارت‌به‌کارت با تایید مدیریت MOEIN در روبیکا.
          </p>
        </div>

        <div className="rounded-xl bg-surface-container/50 glass-panel neon-border grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-on-surface/10 overflow-hidden reveal">
          <article className="flex flex-col gap-gutter-md p-gutter-xl">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary/90 text-on-primary glass-btn neon-pulse flex items-center justify-center font-label text-label-lg tabular-nums">
                ۱
              </span>
              <h3 className="font-title text-title-lg text-on-surface">انتخاب پلن تبلیغاتی</h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              پلن تبلیغاتی مورد نظر (از ۳ ساعت تا ۷ روز ویژه) و لینک‌های اضافه روبیکا را انتخاب کنید.
            </p>
          </article>

          <article className="flex flex-col gap-gutter-md p-gutter-xl">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary/90 text-on-primary glass-btn neon-pulse flex items-center justify-center font-label text-label-lg tabular-nums">
                ۲
              </span>
              <h3 className="font-title text-title-lg text-on-surface">ارسال اطلاعات سفارش</h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-balance">
              متن آماده سفارش را کپی کرده و همراه با بنر یا لینک خود برای تیم مدیریت MOEIN در روبیکا ارسال کنید.
            </p>
          </article>

          <article className="flex flex-col gap-gutter-md p-gutter-xl">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary/90 text-on-primary glass-btn neon-pulse flex items-center justify-center font-label text-label-lg tabular-nums">
                ۳
              </span>
              <h3 className="font-title text-title-lg text-on-surface">تأیید و پرداخت</h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-balance">
              پس از تأیید سفارش توسط مدیریت، مبلغ را واریز کرده و رسید پرداخت را جهت انتشار تبلیغ ارسال نمایید.
            </p>
          </article>
        </div>
      </section>

      <OrderCalculatorModal
        isOpen={orderModalOpen}
        initialPrice={orderModalPrice}
        onClose={() => setOrderModalOpen(false)}
        onShowToast={onShowToast}
      />
    </>
  );
};
