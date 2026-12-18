import React, { useEffect, useRef } from 'react';
import type { PageRoute } from '../data/moeinData';

interface LayoutProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
  toastMessage: string | null;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPage,
  onNavigate,
  toastMessage,
  children,
}) => {
  const mobileDrawerRef = useRef<HTMLDialogElement>(null);

  const openDrawer = () => {
    const dialog = mobileDrawerRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeDrawer = () => {
    const dialog = mobileDrawerRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleNavClick = (page: PageRoute, hash?: string) => {
    closeDrawer();
    onNavigate(page, hash);
  };

  useEffect(() => {
    const dialog = mobileDrawerRef.current;
    if (!dialog) return;
    const handleBackdropClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        dialog.close();
      }
    };
    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, []);

  const paymentTargetPage: PageRoute = currentPage === 'advertising' ? 'advertising' : 'home';
  const paymentTargetHash = currentPage === 'advertising' ? 'payment-steps' : 'payment';

  return (
    <div className="relative min-h-screen flex flex-col bg-surface overflow-x-clip">
      {/* Ambient Crimson Neon Depth Layers for Glass Refraction */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="orb-float-1 absolute -top-40 right-1/4 w-96 h-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="orb-float-2 absolute top-1/3 -left-24 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="orb-float-3 absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full bg-primary-deep/30 blur-3xl" />
      </div>

      {/* Header & Navigation */}
      <header className="sticky top-0 z-40 bg-surface-container/60 glass-panel border-b border-accent/25">
        <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-md">
          {/* MOEIN Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home', 'home')}
            className="group flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md p-1 text-right cursor-pointer"
          >
            <span className="w-10 h-10 rounded-md bg-surface-container-highest/70 border border-accent/40 neon-pulse flex items-center justify-center shrink-0">
              <svg viewBox="0 0 64 64" className="w-7 h-7" aria-hidden="true">
                <path d="M13 48V16h9l10 14 10-14h9v32h-9V30L32 44 22 30v18z" fill="#FF3B45" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-headline text-title-md text-on-surface leading-none whitespace-nowrap">
                MOEIN
              </span>
              <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                ماینکرفت بدراک موبایل
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-full bg-surface-container-high/45 border border-on-surface/10"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home', 'home')}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              className={`px-gutter-md py-2 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-surface-container-highest/70 text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50'
              }`}
            >
              <span className="font-label text-label-lg">خانه</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('mods')}
              aria-current={currentPage === 'mods' ? 'page' : undefined}
              className={`px-gutter-md py-2 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'mods'
                  ? 'bg-surface-container-highest/70 text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50'
              }`}
            >
              <span className="font-label text-label-lg">مودها و محتوا</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('advertising')}
              aria-current={currentPage === 'advertising' ? 'page' : undefined}
              className={`px-gutter-md py-2 rounded-full transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'advertising'
                  ? 'bg-surface-container-highest/70 text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50'
              }`}
            >
              <span className="font-label text-label-lg">تعرفه تبلیغات</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick(paymentTargetPage, paymentTargetHash)}
              className="px-gutter-md py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-lg">راهنمای پرداخت</span>
            </button>
          </nav>

          {/* Desktop Actions & Mobile Menu Trigger */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="https://rubika.ir/Moein_x_karimi"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover active:bg-primary-deep text-on-primary glass-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                forum
              </span>
              <span className="font-label text-label-lg">کانال روبیکا</span>
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="باز کردن منوی ناوبری"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-container-high/60 hover:bg-surface-container-highest/80 border border-on-surface/15 text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 bg-surface-container-low/60 glass-panel border-t border-on-surface/10">
        <div className="max-w-7xl mx-auto px-page-margin py-section-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-on-surface/10">
            {/* Brand Column */}
            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => handleNavClick('home', 'home')}
                className="flex items-center gap-gutter-sm w-fit cursor-pointer"
              >
                <span className="w-10 h-10 rounded-md bg-surface-container-highest/70 border border-on-surface/15 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 64 64" className="w-7 h-7" aria-hidden="true">
                    <path d="M13 48V16h9l10 14 10-14h9v32h-9V30L32 44 22 30v18z" fill="#FF3B45" />
                  </svg>
                </span>
                <span className="font-headline text-title-lg text-on-surface">MOEIN</span>
              </button>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                کامیونیتی تخصصی مود، Add-on، محتوای PvP، آموزش BedWars و بهینه‌سازی ماینکرفت بدراک موبایل برای بازیکنان فارسی‌زبان.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
              <h3 className="font-title text-title-md text-on-surface mb-gutter-xs">دسترسی سریع</h3>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'home')}
                className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
              >
                خانه
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('mods')}
                className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
              >
                مودها و محتوا
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('advertising')}
                className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
              >
                تعرفه تبلیغات
              </button>
              <button
                type="button"
                onClick={() => handleNavClick(paymentTargetPage, paymentTargetHash)}
                className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change cursor-pointer"
              >
                راهنمای پرداخت
              </button>
            </div>

            {/* Community & Ads Contact Column */}
            <div className="md:col-span-4 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-surface mb-gutter-xs">
                ارتباط و کامیونیتی
              </h3>
              <a
                href="https://rubika.ir/Moein_x_karimi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant hover:text-accent transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  groups
                </span>
                <span>کانال رسمی روبیکا (Moein_x_karimi)</span>
              </a>
              <a
                href="https://rubika.ir/Moeinx_ads"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm text-body-sm text-on-surface-variant hover:text-accent transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  campaign
                </span>
                <span>مدیریت تبلیغات در روبیکا (Moeinx_ads)</span>
              </a>
            </div>
          </div>

          <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-on-surface-variant">
            <p className="font-body text-body-sm">تمامی حقوق برای برند MOEIN محفوظ است.</p>
            <p className="font-mono text-label-sm">Minecraft Bedrock Mobile</p>
          </div>
        </div>
      </footer>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={mobileDrawerRef}
        aria-labelledby="mobile-nav-title"
        className="m-0 h-full max-h-none w-80 max-w-full bg-surface-container/80 glass-panel border-l border-on-surface/15 p-gutter-lg text-on-surface backdrop:bg-surface/80 backdrop:backdrop-blur-md"
      >
        <header className="flex items-center justify-between gap-gutter-md mb-gutter-lg">
          <h2 id="mobile-nav-title" className="font-title text-title-lg text-on-surface">
            منوی MOEIN
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="بستن منو"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface hover:text-accent cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>
        <nav className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'home')}
            className={`text-right px-gutter-md py-3 rounded-md font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
              currentPage === 'home'
                ? 'bg-surface-container-highest/75 border border-accent/40 text-on-surface'
                : 'bg-surface-container-high/60 hover:bg-surface-container-highest/70 border border-on-surface/10 text-on-surface'
            }`}
          >
            خانه
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('mods')}
            className={`text-right px-gutter-md py-3 rounded-md font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
              currentPage === 'mods'
                ? 'bg-surface-container-highest/75 border border-accent/40 text-on-surface'
                : 'bg-surface-container-high/60 hover:bg-surface-container-highest/70 border border-on-surface/10 text-on-surface'
            }`}
          >
            مودها و محتوا
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('advertising')}
            className={`text-right px-gutter-md py-3 rounded-md font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
              currentPage === 'advertising'
                ? 'bg-surface-container-highest/75 border border-accent/40 text-on-surface'
                : 'bg-surface-container-high/60 hover:bg-surface-container-highest/70 border border-on-surface/10 text-on-surface'
            }`}
          >
            تعرفه تبلیغات
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(paymentTargetPage, paymentTargetHash)}
            className="text-right px-gutter-md py-3 rounded-md bg-surface-container-high/60 hover:bg-surface-container-highest/70 border border-on-surface/10 text-on-surface font-label text-label-lg transition-colors duration-state-change cursor-pointer"
          >
            راهنمای پرداخت
          </button>
          <a
            href="https://rubika.ir/Moein_x_karimi"
            target="_blank"
            rel="noopener noreferrer"
            className="px-gutter-md py-3 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn font-label text-label-lg text-center mt-gutter-sm"
          >
            عضویت در کانال روبیکا
          </a>
        </nav>
      </dialog>

      {/* Persian Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 left-6 z-50 px-gutter-lg py-3 rounded-md bg-surface-container-highest/90 glass-panel border border-accent/60 text-on-surface font-label text-label-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};
