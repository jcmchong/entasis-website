import Image from 'next/image';
import {getTranslations} from 'next-intl/server';

const ESTATE_KEYS = [
  'fairview',
  'palmsprings',
  'honglokyuen',
  'crescendo'
] as const;

export default async function EstatesSection() {
  const t = await getTranslations('Estates');

  return (
    <section
      id="estates"
      className="scroll-mt-16 sm:scroll-mt-20 bg-bone px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center pb-12">
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
              {t('eyebrow')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight text-ink">
              {t('title')}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
              {t('desc')}
            </p>
            <p className="mt-6 border-t border-hairline pt-5 text-xs leading-relaxed text-muted">
              {t('credential')}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian">
              <Image
                src="/images/villa-row.jpg"
                alt="New Territories detached villas and garden walls"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ESTATE_KEYS.map((key) => (
            <article
              key={key}
              className="border border-hairline bg-paper p-6 transition-colors hover:border-bronze"
            >
              <p className="text-xs uppercase tracking-arch text-bronze">
                {t(`items.${key}.en`)}
              </p>
              <h3 className="mt-2 font-editorial text-xl font-normal text-ink">
                {t(`items.${key}.name`)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {t(`items.${key}.desc`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
