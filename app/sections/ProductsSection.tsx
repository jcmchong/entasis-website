'use client';

import {useState} from 'react';
import Image from 'next/image';
import {ArrowRight, Box} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

const PRODUCT_META = [
  {key: 'windows', image: '/images/window-canopy.jpg'},
  {key: 'door', image: '/images/gatehouse-stone.jpg'},
  {key: 'shutter', image: '/images/villa-row.jpg'},
  {key: 'furniture', image: '/images/interior-living.jpg'},
  {key: 'gatehouse', image: '/images/gatehouse-stone.jpg'},
  {key: 'glasshouse', image: '/images/window-canopy.jpg'}
] as const;

type ProductKey = (typeof PRODUCT_META)[number]['key'];

export default function ProductsSection() {
  const t = useTranslations('Products');
  const [activeKey, setActiveKey] = useState<ProductKey>('windows');

  const current =
    PRODUCT_META.find((item) => item.key === activeKey) ?? PRODUCT_META[0];

  return (
    <section
      id="products"
      className="scroll-mt-16 sm:scroll-mt-20 bg-stone px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
              {t('eyebrow')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-ink">
              {t('title')}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
              {t('subtitle')}
            </p>
          </div>
          <span className="text-xs uppercase tracking-arch text-muted">
            {t('hint')}
          </span>
        </div>

        {/* Mobile-friendly horizontal tab strip */}
        <div
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 mb-6 border-b border-[#cbc4b8]"
          role="tablist"
          aria-label={t('title')}
        >
          {PRODUCT_META.map((item) => {
            const active = item.key === activeKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveKey(item.key)}
                className={`min-h-[44px] whitespace-nowrap border px-4 py-2 text-xs tracking-arch transition-colors cursor-pointer ${
                  active
                    ? 'border-obsidian bg-obsidian text-bone'
                    : 'border-[#c8c1b5] bg-paper text-ink hover:border-obsidian'
                }`}
              >
                {t(`items.${item.key}.tab`)}
              </button>
            );
          })}
        </div>

        {/* Split editorial comparison card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
            <Image
              key={current.image}
              src={current.image}
              alt={t(`items.${activeKey}.name`)}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent p-5 sm:p-7">
              <p className="text-xs sm:text-sm tracking-wide text-bone">
                {t(`items.${activeKey}.caption`)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between border border-hairline bg-paper p-6 sm:p-8">
            <div>
              <p className="text-xs uppercase tracking-arch text-bronze">
                {t(`items.${activeKey}.category`)}
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-ink">
                {t(`items.${activeKey}.name`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t(`items.${activeKey}.summary`)}
              </p>

              <div className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm">
                <div className="border-l-2 border-bronze bg-stone/70 p-4">
                  <p className="mb-1 text-xs uppercase tracking-arch text-bronze">
                    {t('oursLabel')}
                  </p>
                  <p className="leading-relaxed text-ink">
                    {t(`items.${activeKey}.ours`)}
                  </p>
                </div>
                <div className="border border-hairline p-4">
                  <p className="mb-1 text-xs uppercase tracking-arch text-muted">
                    {t('hkLabel')}
                  </p>
                  <p className="leading-relaxed text-muted">
                    {t(`items.${activeKey}.hk`)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-hairline pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-muted">
                  {t('estatesLabel')}：{t(`items.${activeKey}.estates`)}
                </span>
              </div>
              {activeKey === 'windows' && (
                <Link
                  href="/systems/aluminium-windows"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-obsidian bg-transparent px-5 py-3 text-xs uppercase tracking-arch text-obsidian transition-colors hover:bg-obsidian hover:text-bone"
                >
                  <Box size={14} />
                  <span>{t('exploreWindow3d')}</span>
                  <ArrowRight size={14} />
                </Link>
              )}
              <a
                href="#consultation"
                className="inline-flex min-h-[44px] w-full items-center justify-center bg-obsidian px-5 py-3 text-xs uppercase tracking-arch text-bone transition-colors hover:bg-bronze"
              >
                {t('cta')}
              </a>
              <p className="text-xs text-muted/80 leading-relaxed">
                {t('specNote')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
