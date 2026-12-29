import Image from 'next/image';
import {getTranslations} from 'next-intl/server';

const PILLAR_KEYS = ['p1', 'p2', 'p3', 'p4'] as const;

export default async function ServicesSection() {
  const t = await getTranslations('Services');

  return (
    <section
      id="services"
      className="scroll-mt-16 sm:scroll-mt-20 bg-bone px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end pb-12 border-b border-hairline">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
              {t('eyebrow')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-ink">
              {t('title')}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
            {t('desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {PILLAR_KEYS.map((key) => (
              <article
                key={key}
                className="border-t border-hairline pt-6"
              >
                <span className="font-mono text-xs tracking-arch text-bronze">
                  {t(`${key}.num`)}
                </span>
                <h3 className="mt-3 font-editorial text-xl sm:text-2xl font-normal text-ink">
                  {t(`${key}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {t(`${key}.desc`)}
                </p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
              <Image
                src="/images/gatehouse-stone.jpg"
                alt="Stone entrance portal detail"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
