import React, { useMemo, useState } from 'react';
import { AD_PLANS, RUBIKA_EXTRA_LINK_PRICE, toPersianDigits } from '../data/moeinData';
import { copyTextToClipboard } from '../utils/clipboard';

interface AdvertisingPageProps {
  onShowToast: (message: string) => void;
}

export const AdvertisingPage: React.FC<AdvertisingPageProps> = ({ onShowToast }) => {
  const [selectedPrice, setSelectedPrice] = useState<number>(20000);
  const [adTitle, setAdTitle] = useState<string>('');
  const [rubikaExtraLinks, setRubikaExtraLinks] = useState<number>(0);
  const [hasOtherPlatforms, setHasOtherPlatforms] = useState<boolean>(false);
  const [adLinks, setAdLinks] = useState<string>('');
  const [adDesc, setAdDesc] = useState<string>('');

  const selectedPlan = useMemo(
    () => AD_PLANS.find((plan) => plan.price === selectedPrice) || AD_PLANS[0],
    [selectedPrice]
  );

  const totalAmount = selectedPrice + rubikaExtraLinks * RUBIKA_EXTRA_LINK_PRICE;

  const generatedOrderText = useMemo(() => {
    const titleVal = adTitle.trim() || 'مشخص نشده';
    const linksVal = adLinks.trim() || 'ندارد';
    const descVal = adDesc.trim() || 'ندارد';

    return [
      'سفارش تبلیغ در MOEIN',
      `پلن انتخابی: ${selectedPlan.label}`,
      `نام کانال / سرور: ${titleVal}`,
      `تعداد لینک اضافه روبیکا: ${toPersianDigits(rubikaExtraLinks)} (${toPersianDigits(
        rubikaExtraLinks * RUBIKA_EXTRA_LINK_PRICE
      )} تومان)`,
      `لینک پلتفرم غیر از روبیکا: ${
        hasOtherPlatforms ? 'دارد (نیازمند اعلام قیمت جداگانه)' : 'ندارد'
      }`,
      `لینک‌ها / آیدی بنر: ${linksVal}`,
      `توضیحات بنر: ${descVal}`,
      `مبلغ محاسبه‌شده: ${toPersianDigits(totalAmount)} تومان${
        hasOtherPlatforms ? ' + هزینه لینک پلتفرم دیگر' : ''
      }`,
      'ارسال به مدیریت: https://rubika.ir/Moeinx_ads',
    ].join('\n');
  }, [selectedPlan.label, adTitle, rubikaExtraLinks, hasOtherPlatforms, adLinks, adDesc, totalAmount]);

  const handlePickPlan = (price: number) => {
    setSelectedPrice(price);
    const el = document.getElementById('order-builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyOrder = async () => {
    const copied = await copyTextToClipboard(generatedOrderText);
    onShowToast(
      copied
        ? 'متن سفارش با موفقیت کپی شد؛ به Moeinx_ads ارسال کنید.'
        : 'کپی خودکار در این مرورگر در دسترس نیست؛ متن داخل کادر سفارش را انتخاب و کپی کنید.'
    );
  };

  return (
    <div id="ads-top">
      {/* Page Hero & Pricing Notice */}
      <section className="max-w-7xl mx-auto px-page-margin pt-section-sm lg:pt-section pb-gutter-xl">
        <div className="p-gutter-lg lg:p-gutter-xl rounded-xl bg-surface-container/50 glass-panel neon-border flex flex-col gap-gutter-lg reveal">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="w-fit inline-flex items-center gap-gutter-sm px-gutter-md py-1 rounded-full bg-primary-container/75 border border-accent/55 neon-pulse text-on-primary-container">
                <span className="w-2.5 h-2.5 rounded-full bg-accent neon-beacon" aria-hidden="true" />
                <span className="font-label text-label-md">ثبت مستقیم سفارش در روبیکا</span>
              </span>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface neon-text text-balance">
                تعرفه و ثبت سفارش تبلیغات در MOEIN
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                پلن تبلیغاتی مورد نظر خود را انتخاب کنید، مشخصات بنر را وارد نمایید و متن آماده را برای تیم مدیریت تبلیغات در روبیکا بفرستید.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <a
                href="#order-builder"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn neon-btn-glow font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  edit_document
                </span>
                <span>تکمیل فرم سفارش</span>
              </a>
              <a
                href="https://rubika.ir/Moeinx_ads"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-surface-container-high/55 hover:bg-surface-container-highest/75 border border-on-surface/15 text-on-surface glass-btn font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span>روبیکای مدیریت (Moeinx_ads)</span>
              </a>
            </div>
          </div>

          {/* Extra Link Policy Banner */}
          <div className="p-gutter-md rounded-lg bg-primary-container/45 border border-accent/40 flex flex-col sm:flex-row sm:items-center gap-gutter-md">
            <span className="w-10 h-10 rounded-md bg-primary/80 text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                link
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-title text-title-md text-on-surface">
                قانون لینک اضافه در بنر تبلیغاتی
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                هر لینک اضافه به بنر شما در روبیکا{' '}
                <strong className="text-on-surface">{toPersianDigits(RUBIKA_EXTRA_LINK_PRICE)} تومان</strong> هزینه دارد. توجه کنید این تعرفه فقط برای لینک‌های{' '}
                <strong className="text-on-surface">روبیکا</strong> است و لینک پلتفرم‌های دیگر (تلگرام، یوتیوب، اینستاگرام و...) قیمت جداگانه دارد.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advertising Plans Grid */}
      <section className="max-w-7xl mx-auto px-page-margin pb-section-sm">
        <div className="flex flex-col gap-gutter-sm mb-gutter-lg reveal">
          <h2 className="font-headline text-headline-md text-on-surface">لیست قیمت تبلیغات</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            روی هر پلن کلیک کنید تا به‌صورت خودکار در فرم سفارش انتخاب شود.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {AD_PLANS.map((plan, idx) => (
            <article
              key={plan.id}
              className={`h-full flex flex-col justify-between rounded-lg p-gutter-lg gap-gutter-md reveal ${
                idx > 0 && idx <= 5 ? `reveal-delay-${idx}` : ''
              } ${
                plan.featured
                  ? 'bg-surface-container-high/65 glass-card neon-border neon-pulse'
                  : 'bg-surface-container/55 glass-card border border-on-surface/15 hover:border-accent/60'
              }`}
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  {plan.featured && (
                    <span
                      className="w-2 h-2 rounded-full bg-accent neon-beacon"
                      aria-hidden="true"
                    />
                  )}
                  <h3 className="font-title text-title-lg text-on-surface">{plan.label}</h3>
                </div>
                <span
                  className={`font-title text-title-md text-accent tabular-nums ${
                    plan.featured ? 'neon-text' : ''
                  }`}
                >
                  {plan.priceLabel}
                </span>
              </header>
              <p
                className={`font-body text-body-md text-on-surface-variant ${
                  plan.id === '10h' ? 'text-balance' : ''
                }`}
              >
                {plan.archiveDesc}
              </p>
              <footer>
                <button
                  type="button"
                  onClick={() => handlePickPlan(plan.price)}
                  className={`w-full py-2.5 px-gutter-md rounded-md glass-btn font-label text-label-lg cursor-pointer ${
                    plan.featured
                      ? 'bg-primary/90 hover:bg-primary-hover text-on-primary neon-btn-glow'
                      : 'bg-surface-container-high/65 hover:bg-primary/90 text-on-surface hover:text-on-primary border border-on-surface/15'
                  }`}
                >
                  انتخاب این پلن
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <div aria-hidden="true" className="max-w-7xl mx-auto px-page-margin">
        <div className="neon-divider" />
      </div>

      {/* Interactive Order Builder & Copyable Message */}
      <section id="order-builder" className="max-w-7xl mx-auto px-page-margin py-section-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Form Inputs */}
          <div className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl rounded-xl bg-surface-container/55 glass-panel border border-on-surface/15 flex flex-col gap-gutter-lg reveal">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">ثبت مشخصات تبلیغ</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                مشخصات بنر و لینک‌های خود را وارد کنید تا متن آماده سفارش به‌صورت خودکار ساخته شود.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="ad-plan" className="font-label text-label-md text-on-surface">
                  پلن تبلیغاتی
                </label>
                <select
                  id="ad-plan"
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(Number(e.target.value))}
                  className="rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface font-body text-body-md px-3 py-2.5 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                >
                  {AD_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.price} className="bg-surface-container text-on-surface">
                      {plan.label} — {plan.priceLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="ad-title" className="font-label text-label-md text-on-surface">
                  نام کانال، سرور یا پروژه
                </label>
                <input
                  id="ad-title"
                  type="text"
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  placeholder="مثلاً: سرور بدوارز یا کانال روبیکا..."
                  className="rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface placeholder:text-on-surface-variant font-body text-body-md px-3 py-2.5 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
            </div>

            {/* Extra Rubika Links Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-surface-container-high/60 border border-on-surface/15">
              <div>
                <p className="font-label text-label-lg text-on-surface">
                  لینک اضافه روبیکا در بنر
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  هر لینک اضافه روبیکا: {toPersianDigits(RUBIKA_EXTRA_LINK_PRICE)} تومان
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  onClick={() => setRubikaExtraLinks((prev) => Math.max(0, prev - 1))}
                  aria-label="کاهش لینک روبیکا"
                  className="w-9 h-9 rounded-md bg-surface-container/70 border border-on-surface/15 text-on-surface hover:border-accent cursor-pointer"
                >
                  -
                </button>
                <span className="font-label text-label-lg tabular-nums w-8 text-center">
                  {toPersianDigits(rubikaExtraLinks)}
                </span>
                <button
                  type="button"
                  onClick={() => setRubikaExtraLinks((prev) => prev + 1)}
                  aria-label="افزایش لینک روبیکا"
                  className="w-9 h-9 rounded-md bg-surface-container/70 border border-on-surface/15 text-on-surface hover:border-accent cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Other Platforms Toggle */}
            <label className="flex items-center gap-gutter-sm p-gutter-md rounded-md bg-surface-container-high/45 border border-on-surface/10 cursor-pointer">
              <input
                type="checkbox"
                checked={hasOtherPlatforms}
                onChange={(e) => setHasOtherPlatforms(e.target.checked)}
                className="rounded bg-surface-container border-on-surface/30 text-primary focus:ring-accent shrink-0 w-4 h-4 accent-primary"
              />
              <span className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  لینک پلتفرم‌های دیگر (تلگرام، یوتیوب، اینستاگرام و...) هم دارم
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  تعرفه لینک پلتفرم‌های غیر از روبیکا جداگانه است و هنگام بررسی توسط مدیریت اعلام می‌شود.
                </span>
              </span>
            </label>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="ad-links" className="font-label text-label-md text-on-surface">
                لینک یا آیدی‌های داخل بنر
              </label>
              <input
                id="ad-links"
                type="text"
                value={adLinks}
                onChange={(e) => setAdLinks(e.target.value)}
                placeholder="مثلاً: @MyChannel یا لینک روبیکا / پلتفرم دیگر..."
                className="rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface placeholder:text-on-surface-variant font-body text-body-md px-3 py-2.5 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="ad-desc" className="font-label text-label-md text-on-surface">
                توضیحات تبلیغ / متن بنر
              </label>
              <textarea
                id="ad-desc"
                rows={3}
                value={adDesc}
                onChange={(e) => setAdDesc(e.target.value)}
                placeholder="توضیح کوتاه درباره موضوع تبلیغ یا زمان دلخواه انتشار..."
                className="rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface placeholder:text-on-surface-variant font-body text-body-md px-3 py-2.5 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
          </div>

          {/* Generated Message & Copy Card */}
          <div className="lg:col-span-5 p-gutter-lg lg:p-gutter-xl rounded-xl bg-surface-container/65 glass-panel border border-accent/40 flex flex-col gap-gutter-lg reveal reveal-delay-1">
            <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-on-surface/10">
              <span className="font-label text-label-lg text-on-surface">
                مبلغ پایه + لینک روبیکا:
              </span>
              <span className="font-headline text-headline-sm text-accent tabular-nums">
                {toPersianDigits(totalAmount)} تومان
              </span>
            </div>

            {hasOtherPlatforms && (
              <p className="font-body text-body-sm text-accent">
                + هزینه لینک پلتفرم‌های غیر از روبیکا به‌صورت جداگانه با مدیریت هماهنگ می‌شود.
              </p>
            )}

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">
                متن آماده سفارش (قابل کپی):
              </span>
              <div className="p-gutter-md rounded-md bg-surface/75 border border-on-surface/15 font-body text-body-sm text-on-surface whitespace-pre-line leading-relaxed">
                {generatedOrderText}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleCopyOrder}
                className="w-full py-3 px-gutter-lg rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn font-label text-label-lg flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  content_copy
                </span>
                <span>کپی متن سفارش</span>
              </button>

              <a
                href="https://rubika.ir/Moeinx_ads"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-gutter-lg rounded-md bg-surface-container-high/65 hover:bg-surface-container-highest/80 text-on-surface border border-on-surface/15 glass-btn font-label text-label-lg flex items-center justify-center gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span>ارسال به روبیکای مدیریت (Moeinx_ads)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Payment Guide */}
      <section
        id="payment-steps"
        className="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section border-t border-on-surface/10"
      >
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl reveal">
          <h2 className="font-headline text-headline-md text-on-surface">
            مراحل ثبت و انتشار تبلیغ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-surface-container/55 glass-card border border-on-surface/15 reveal reveal-delay-1">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary/90 text-on-primary glass-btn flex items-center justify-center font-label text-label-lg tabular-nums">
                ۱
              </span>
              <h3 className="font-title text-title-lg text-on-surface">انتخاب پلن و لینک‌ها</h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              مدت زمان تبلیغ (از ۳ ساعت تا ۷ روز ویژه) و تعداد لینک‌های اضافه روبیکا را مشخص کنید.
            </p>
          </article>

          <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-surface-container/55 glass-card border border-on-surface/15 reveal reveal-delay-2">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary/90 text-on-primary glass-btn flex items-center justify-center font-label text-label-lg tabular-nums">
                ۲
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                کپی و ارسال به Moeinx_ads
              </h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              متن ساخته‌شده را کپی کرده و همراه بنر خود به آیدی روبیکای مدیریت تبلیغات ارسال کنید.
            </p>
          </article>

          <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-surface-container/55 glass-card border border-on-surface/15 reveal reveal-delay-3">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-primary/90 text-on-primary glass-btn flex items-center justify-center font-label text-label-lg tabular-nums">
                ۳
              </span>
              <h3 className="font-title text-title-lg text-on-surface">تأیید و ارسال رسید</h3>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              پس از تأیید نهایی مدیریت، مبلغ را واریز کرده و رسید پرداخت را برای انتشار تبلیغ ارسال نمایید.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};
