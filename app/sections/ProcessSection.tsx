import Image from 'next/image';
import {getTranslations} from 'next-intl/server';

const STEP_KEYS = ['s1', 's2', 's3', 's4'] as const;

export default async function ProcessSection() {
  const t = await getTranslations('Process');

  return (
    <section
      id="process"
      className="scroll-mt-16 sm:scroll-mt-20 bg-stone px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
              <Image
                src="/images/materials-board.jpg"
                alt="Curated architectural material samples"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
              {t('eyebrow')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight text-ink mb-10">
              {t('title')}
            </h2>

            <div className="divide-y divide-[#cbc4b8] border-y border-[#cbc4b8]">
              {STEP_KEYS.map((key) => (
                <div
                  key={key}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs tracking-arch text-bronze sm:col-span-1">
                    {t(`steps.${key}.num`)}
                  </span>
                  <h3 className="font-editorial text-xl font-normal text-ink sm:col-span-4">
                    {t(`steps.${key}.title`)}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted sm:col-span-7">
                    {t(`steps.${key}.desc`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
