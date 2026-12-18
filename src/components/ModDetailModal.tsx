import React, { useEffect, useRef } from 'react';
import type { ModItem } from '../data/moeinData';

interface ModDetailModalProps {
  mod: ModItem | null;
  onClose: () => void;
}

export const ModDetailModal: React.FC<ModDetailModalProps> = ({ mod, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mod && !dialog.open) {
      dialog.showModal();
    } else if (!mod && dialog.open) {
      dialog.close();
    }
  }, [mod]);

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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="mod-modal-title"
      aria-describedby="mod-modal-desc"
      className="m-auto w-full max-w-lg rounded-lg bg-surface-container/90 glass-panel border border-on-surface/15 p-gutter-lg text-on-surface backdrop:bg-surface/80 backdrop:backdrop-blur-md"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="w-fit px-gutter-sm py-0.5 rounded-full bg-primary-container/70 border border-accent/35 text-on-primary-container font-label text-label-sm">
            {mod?.categoryLabel}
          </span>
          <h2 id="mod-modal-title" className="font-title text-title-lg text-on-surface">
            {mod?.cardTitle}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-container-high/70 border border-on-surface/15 text-on-surface hover:text-accent shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="flex flex-col gap-gutter-md mb-gutter-lg">
        <p id="mod-modal-desc" className="font-body text-body-md text-on-surface-variant text-pretty">
          {mod?.fullDesc}
        </p>

        <div className="grid grid-cols-3 gap-gutter-sm p-gutter-md rounded-md bg-surface-container-high/60 border border-on-surface/15">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">نسخه بدراک</span>
            <span className="font-label text-label-md text-on-surface">{mod?.versionFull}</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">فرمت فایل</span>
            <span className="font-mono text-label-md text-accent">{mod?.format}</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">حجم</span>
            <span className="font-label text-label-md text-on-surface tabular-nums">
              {mod?.sizeFull}
            </span>
          </div>
        </div>

        <div className="p-gutter-md rounded-md bg-surface-container-high/45 border border-on-surface/10 flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-on-surface">راهنمای نصب سریع روی گوشی</h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            پس از دریافت فایل از کانال روبیکای MOEIN، روی فایل ضربه بزنید و گزینه Open with Minecraft را انتخاب کنید؛ سپس در بخش Resource / Behavior Packs دنیا آن را فعال نمایید.
          </p>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-end gap-gutter-sm">
        <a
          href="https://moeinxkarimi.github.io/minecraft.ir/mods/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-gutter-md py-2.5 rounded-md bg-surface-container-high/70 hover:bg-surface-container-highest/80 text-on-surface border border-on-surface/15 glass-btn font-label text-label-lg"
        >
          صفحه مرجع مودها
        </a>
        <a
          href="https://rubika.ir/Moein_x_karimi"
          target="_blank"
          rel="noopener noreferrer"
          className="px-gutter-md py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn font-label text-label-lg"
        >
          دریافت فایل در روبیکا
        </a>
      </footer>
    </dialog>
  );
};
