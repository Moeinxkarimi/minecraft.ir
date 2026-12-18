import React, { useEffect, useRef, useState } from 'react';
import { AD_PLANS, RUBIKA_EXTRA_LINK_PRICE, toPersianDigits } from '../data/moeinData';
import { copyTextToClipboard } from '../utils/clipboard';

interface OrderCalculatorModalProps {
  isOpen: boolean;
  initialPrice: number;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export const OrderCalculatorModal: React.FC<OrderCalculatorModalProps> = ({
  isOpen,
  initialPrice,
  onClose,
  onShowToast,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedPrice, setSelectedPrice] = useState<number>(initialPrice || 20000);
  const [extraLinks, setExtraLinks] = useState<number>(0);
  const [hasOtherPlatforms, setHasOtherPlatforms] = useState<boolean>(false);
  const [note, setNote] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;

    const validPrice = AD_PLANS.some((plan) => plan.price === initialPrice)
      ? initialPrice
      : AD_PLANS[0]?.price ?? 20000;

    setSelectedPrice(validPrice);
    setExtraLinks(0);
    setHasOtherPlatforms(false);
    setNote('');
  }, [isOpen, initialPrice]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    const handleBackdrop = (e: MouseEvent) => {
      if (e.target === dialog) {
        onClose();
      }
    };
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('click', handleBackdrop);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('click', handleBackdrop);
    };
  }, [onClose]);

  const selectedPlan = AD_PLANS.find((p) => p.price === selectedPrice) || AD_PLANS[0];
  const total = selectedPrice + extraLinks * RUBIKA_EXTRA_LINK_PRICE;

  const handleCopy = async () => {
    const orderText = [
      'سفارش تبلیغ در MOEIN',
      `پلن انتخابی: ${selectedPlan.label}`,
      `تعداد لینک اضافه روبیکا: ${toPersianDigits(extraLinks)} (${toPersianDigits(extraLinks * RUBIKA_EXTRA_LINK_PRICE)} تومان)`,
      `لینک پلتفرم‌های دیگر: ${hasOtherPlatforms ? 'دارد؛ هزینه جداگانه با مدیریت هماهنگ شود' : 'ندارد'}`,
      `مبلغ پلن و لینک‌های روبیکا: ${toPersianDigits(total)} تومان`,
      `توضیحات: ${note.trim() || 'ندارد'}`,
    ].join('\n');

    const copied = await copyTextToClipboard(orderText);
    onShowToast(
      copied
        ? 'متن سفارش با موفقیت کپی شد.'
        : 'کپی خودکار در این مرورگر در دسترس نیست؛ متن سفارش را از همین پنجره انتخاب و کپی کنید.'
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="order-modal-title"
      aria-describedby="order-modal-desc"
      className="m-auto w-full max-w-lg rounded-lg bg-surface-container/90 glass-panel border border-on-surface/15 p-gutter-lg text-on-surface backdrop:bg-surface/80 backdrop:backdrop-blur-md"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 id="order-modal-title" className="font-title text-title-lg text-on-surface">
            ثبت سفارش تبلیغات
          </h2>
          <p id="order-modal-desc" className="font-body text-body-sm text-on-surface-variant">
            مدت تبلیغ و لینک‌های اضافه بر اساس پلتفرم را انتخاب کنید.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface hover:text-accent cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="flex flex-col gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="order-plan-select" className="font-label text-label-md text-on-surface">
            مدت زمان تبلیغ
          </label>
          <select
            id="order-plan-select"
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

        <div className="flex items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-surface-container-high/60 border border-on-surface/15">
          <div>
            <p className="font-label text-label-md text-on-surface">لینک اضافه روبیکا</p>
            <p className="font-body text-body-sm text-on-surface-variant">هر لینک اضافه روبیکا: {toPersianDigits(RUBIKA_EXTRA_LINK_PRICE)} تومان</p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setExtraLinks((prev) => Math.max(0, prev - 1))}
              aria-label="کاهش تعداد لینک"
              className="w-8 h-8 rounded-md bg-surface-container/70 border border-on-surface/15 text-on-surface hover:border-accent cursor-pointer"
            >
              -
            </button>
            <span className="font-label text-label-lg tabular-nums w-6 text-center">
              {toPersianDigits(extraLinks)}
            </span>
            <button
              type="button"
              onClick={() => setExtraLinks((prev) => prev + 1)}
              aria-label="افزایش تعداد لینک"
              className="w-8 h-8 rounded-md bg-surface-container/70 border border-on-surface/15 text-on-surface hover:border-accent cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <label className="flex items-center gap-gutter-sm p-gutter-md rounded-md bg-surface-container-high/45 border border-on-surface/10 cursor-pointer">
          <input
            type="checkbox"
            checked={hasOtherPlatforms}
            onChange={(e) => setHasOtherPlatforms(e.target.checked)}
            className="rounded bg-surface-container border-on-surface/30 text-primary focus:ring-accent shrink-0 w-4 h-4 accent-primary"
          />
          <span className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">لینک پلتفرم‌های دیگر هم دارم</span>
            <span className="font-body text-body-sm text-on-surface-variant">هزینهٔ این لینک‌ها در مبلغ بالا محاسبه نشده و باید جداگانه با مدیریت هماهنگ شود.</span>
          </span>
        </label>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="order-note" className="font-label text-label-md text-on-surface">
            توضیحات سفارش / بنر یا کانال
          </label>
          <input
            id="order-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="نام کانال، سرور یا لینک‌های تبلیغاتی..."
            className="rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface placeholder:text-on-surface-muted font-body text-body-md px-3 py-2.5 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div className="p-gutter-md rounded-md bg-primary-container/50 border border-on-surface/15 flex items-center justify-between">
          <span className="font-label text-label-lg text-on-surface">مبلغ پلن و لینک‌های روبیکا:</span>
          <span className="font-title text-title-lg text-accent tabular-nums">
            {toPersianDigits(total)} تومان
          </span>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-end gap-gutter-sm">
        <button
          type="button"
          onClick={handleCopy}
          className="px-gutter-md py-2.5 rounded-md bg-surface-container-high/70 hover:bg-surface-container-highest/80 text-on-surface border border-on-surface/15 glass-btn font-label text-label-lg cursor-pointer"
        >
          کپی متن سفارش
        </button>
        <a
          href="https://rubika.ir/Moeinx_ads"
          target="_blank"
          rel="noopener noreferrer"
          className="px-gutter-md py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn font-label text-label-lg"
        >
          ارسال به مدیریت روبیکا
        </a>
      </footer>
    </dialog>
  );
};
