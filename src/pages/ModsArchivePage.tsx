import React, { useMemo, useState } from 'react';
import { MODS_ARCHIVE, toPersianDigits, type ModItem } from '../data/moeinData';
import { SafeImage } from '../components/SafeImage';
import { ModDetailModal } from '../components/ModDetailModal';

const ARCHIVE_FILTERS: Array<{ id: 'all' | ModItem['category']; label: string }> = [
  { id: 'all', label: 'همه موارد' },
  { id: 'fps', label: 'کاهش لگ و FPS' },
  { id: 'addon', label: 'Add-on ماب و باس' },
  { id: 'mod', label: 'مود گیم‌پلی' },
  { id: 'resource', label: 'شیدر و ریسورس‌پک' },
];

type SortOption = 'newest' | 'popular' | 'lightest';

export const ModsArchivePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [activeCategory, setActiveCategory] = useState<'all' | ModItem['category']>('all');
  const [selectedMod, setSelectedMod] = useState<ModItem | null>(null);

  const filteredMods = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...MODS_ARCHIVE]
      .filter((mod) => {
        const matchesCat = activeCategory === 'all' || mod.category === activeCategory;
        const matchesSearch =
          !query ||
          mod.title.toLowerCase().includes(query) ||
          mod.cardTitle.toLowerCase().includes(query) ||
          mod.shortDesc.toLowerCase().includes(query) ||
          mod.tags.toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') {
          return b.popularity - a.popularity;
        }
        if (sortBy === 'lightest') {
          return a.sizeNum - b.sizeNum;
        }
        return b.dateOrder - a.dateOrder;
      });
  }, [searchQuery, sortBy, activeCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSortBy('newest');
    setActiveCategory('all');
  };

  return (
    <div id="archive-top">
      {/* Archive Header & Search/Filter Toolbar */}
      <section className="max-w-7xl mx-auto px-page-margin pt-section-sm lg:pt-section pb-gutter-xl">
        <div className="p-gutter-lg lg:p-gutter-xl rounded-xl bg-surface-container/50 glass-panel neon-border flex flex-col gap-gutter-lg reveal">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="w-fit inline-flex items-center gap-gutter-sm px-gutter-md py-1 rounded-full bg-primary-container/75 border border-accent/55 neon-pulse text-on-primary-container">
                <span className="w-2.5 h-2.5 rounded-full bg-accent neon-beacon" aria-hidden="true" />
                <span className="font-label text-label-md">تست‌شده روی Minecraft Bedrock موبایل</span>
              </span>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface neon-text text-balance">
                آرشیو مودها و Add-onهای بدراک
              </h1>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                مجموعه منتخب مودهای گیم‌پلی، Add-onهای ماب و باس، پک‌های افزایش FPS و شیدرهای سبک برای اجرای روان روی گوشی.
              </p>
            </div>

            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="px-gutter-md py-2 rounded-md bg-surface-container-high/60 border border-on-surface/10 font-label text-label-md text-on-surface-variant tabular-nums">
                نمایش {toPersianDigits(filteredMods.length)} مورد
              </span>
            </div>
          </div>

          {/* Search & Sort Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center pt-gutter-sm border-t border-on-surface/10">
            <div className="lg:col-span-7 relative">
              <label htmlFor="mod-search" className="sr-only">
                جستجوی مود یا Add-on
              </label>
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="mod-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو بر اساس نام مود، نسخه یا کاربرد (مثلاً FPS، شیدر، باس)..."
                className="w-full pr-11 pl-4 py-3 rounded-md bg-surface-container-high/65 border border-on-surface/15 text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm">
              <label
                htmlFor="mod-sort"
                className="font-label text-label-md text-on-surface-variant shrink-0"
              >
                مرتب‌سازی:
              </label>
              <select
                id="mod-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full py-3 px-gutter-md rounded-md bg-surface-container-high/65 border border-on-surface/15 text-on-surface font-body text-body-md focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="newest" className="bg-surface-container text-on-surface">
                  جدیدترین انتشار
                </option>
                <option value="popular" className="bg-surface-container text-on-surface">
                  محبوب‌ترین بین بازیکنان
                </option>
                <option value="lightest" className="bg-surface-container text-on-surface">
                  سبک‌ترین حجم فایل
                </option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="فیلتر دسته‌بندی مودها"
          >
            {ARCHIVE_FILTERS.map((filter) => {
              const active = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
                  className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-primary/90 text-on-primary glass-btn'
                      : 'bg-surface-container-high/55 hover:bg-surface-container-highest/75 text-on-surface-variant hover:text-on-surface border border-on-surface/15'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="max-w-7xl mx-auto px-page-margin pb-gutter-xl">
        <div className="neon-divider" />
      </div>

      {/* Mods & Add-ons Grid */}
      <section className="max-w-7xl mx-auto px-page-margin pb-section">
        {filteredMods.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredMods.map((mod, idx) => (
              <article
                key={mod.id}
                className={`h-full flex flex-col justify-between overflow-hidden rounded-lg bg-surface-container/55 glass-card border border-on-surface/15 hover:border-accent/60 reveal ${
                  idx > 0 && idx <= 5 ? `reveal-delay-${idx}` : ''
                }`}
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-surface-container-high">
                    <SafeImage
                      src={mod.image}
                      alt={mod.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackIcon={mod.fallbackIcon}
                    />
                    <span className="absolute top-3 right-3 px-gutter-sm py-1 rounded-md bg-surface/80 glass-panel border border-on-surface/15 font-mono text-label-sm text-on-surface">
                      {mod.format}
                    </span>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="px-gutter-sm py-0.5 rounded-full bg-primary-container/70 border border-accent/35 text-on-primary-container font-label text-label-sm">
                        {mod.categoryLabel}
                      </span>
                      <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                        {mod.versionShort}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-on-surface">{mod.cardTitle}</h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {mod.shortDesc}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg flex items-center justify-between gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedMod(mod)}
                    className="w-full py-2.5 px-gutter-md rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn font-label text-label-lg cursor-pointer"
                  >
                    مشاهده و راهنمای نصب
                  </button>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-gutter-xl p-gutter-xl rounded-xl bg-surface-container/55 glass-panel border border-on-surface/15 text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-display-lg-mobile text-accent"
              aria-hidden="true"
            >
              search_off
            </span>
            <h2 className="font-title text-title-lg text-on-surface">
              موردی با این مشخصات پیدا نشد
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را روی «همه موارد» قرار دهید.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-gutter-lg py-2.5 rounded-md bg-primary/90 hover:bg-primary-hover text-on-primary glass-btn font-label text-label-lg cursor-pointer"
            >
              نمایش همه مودها
            </button>
          </div>
        )}
      </section>

      <ModDetailModal mod={selectedMod} onClose={() => setSelectedMod(null)} />
    </div>
  );
};
