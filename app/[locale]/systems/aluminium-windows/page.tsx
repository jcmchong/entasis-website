import type {Metadata} from 'next';
import {ArrowRight, CheckCircle2, Layers, ShieldCheck} from 'lucide-react';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {routing} from '@/i18n/routing';
import Navbar from '@/app/components/Navbar';
import AluminiumWindow3D from '@/app/components/AluminiumWindow3D';
import ConsultationSection from '@/app/sections/ConsultationSection';
import Footer from '@/app/components/Footer';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'WindowPage.meta'});

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      languages: {
        'zh-HK': '/zht/systems/aluminium-windows',
        'zh-CN': '/zhs/systems/aluminium-windows',
        en: '/en/systems/aluminium-windows'
      }
    }
  };
}

const COMPARISON_ROWS = ['r1', 'r2', 'r3', 'r4', 'r5'] as const;
const ESTATE_CARDS = ['c1', 'c2', 'c3', 'c4'] as const;
const EXECUTION_STEPS = ['e1', 'e2', 'e3', 'e4'] as const;

export default async function AluminiumWindowsPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);

  const tHero = await getTranslations({locale, namespace: 'WindowPage.hero'});
  const tComp = await getTranslations({locale, namespace: 'WindowPage.comparison'});
  const tEst = await getTranslations({locale, namespace: 'WindowPage.estates'});
  const tExec = await getTranslations({locale, namespace: 'WindowPage.execution'});
  const tSticky = await getTranslations({locale, namespace: 'WindowPage.stickyBack'});

  return (
    <div id="top" className="min-h-screen w-full bg-bone">
      <Navbar />

      <main className="pt-16 sm:pt-20">
        {/* Hero + Interactive 3D Window Stage */}
        <section className="bg-obsidian px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-16 sm:pb-24 text-bone border-b border-white/10">
          <div className="mx-auto max-w-7xl">
            {/* Architectural Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs tracking-arch text-white/55"
            >
              <Link href="/" className="transition-colors hover:text-bronze-light">
                {tHero('breadcrumbHome')}
              </Link>
              <span>/</span>
              <Link href="/#products" className="transition-colors hover:text-bronze-light">
                {tHero('breadcrumbProducts')}
              </Link>
              <span>/</span>
              <span className="text-bronze-light">{tHero('breadcrumbCurrent')}</span>
            </nav>

            {/* Editorial Headline & CTAs */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-8 sm:pb-10">
              <div className="lg:col-span-8">
                <p className="mb-3 text-xs uppercase tracking-wide-arch text-bronze-light">
                  {tHero('eyebrow')}
                </p>
                <h1 className="font-editorial text-3xl sm:text-5xl lg:text-[52px] font-normal leading-[1.15] tracking-tight text-white">
                  {tHero('title')}
                </h1>
                <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-[#cfc9be]">
                  {tHero('subtitle')}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                <a
                  href="#consultation"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-bone px-6 py-3 text-xs uppercase tracking-arch text-obsidian transition-colors hover:bg-bronze hover:text-white"
                >
                  <span>{tHero('ctaBook')}</span>
                  <ArrowRight size={14} />
                </a>
                <a
                  href="#window-3d-stage"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/30 bg-white/5 px-6 py-3 text-xs uppercase tracking-arch text-white transition-colors hover:border-bronze-light hover:text-bronze-light"
                >
                  <Layers size={14} />
                  <span>{tHero('cta3d')}</span>
                </a>
              </div>
            </div>

            <div className="mb-6 border-y border-white/10 py-3">
              <p className="text-xs tracking-wide text-bronze-light flex items-center gap-2">
                <ShieldCheck size={14} className="shrink-0" />
                <span>{tHero('badgeDirect')}</span>
              </p>
            </div>

            {/* 3D WebGL Window Explorer */}
            <div id="window-3d-stage" className="scroll-mt-24">
              <AluminiumWindow3D />
            </div>
          </div>
        </section>

        {/* Direct Production vs Standard HK Market Comparison */}
        <section className="bg-stone px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl pb-10 border-b border-[#cbc4b8]">
              <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
                {tComp('eyebrow')}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-ink">
                {tComp('title')}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
                {tComp('subtitle')}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {COMPARISON_ROWS.map((rowKey) => (
                <div
                  key={rowKey}
                  className="grid grid-cols-1 border border-hairline bg-paper lg:grid-cols-12"
                >
                  <div className="border-b border-hairline bg-stone/60 p-5 lg:col-span-3 lg:border-r lg:border-b-0 flex items-center">
                    <h3 className="font-editorial text-xl font-normal text-ink">
                      {tComp(`rows.${rowKey}.label`)}
                    </h3>
                  </div>

                  <div className="border-b border-hairline border-l-2 border-l-bronze bg-paper p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
                    <p className="mb-1.5 text-[11px] uppercase tracking-arch text-bronze">
                      {tComp('oursTitle')}
                    </p>
                    <p className="text-sm leading-relaxed text-ink">
                      {tComp(`rows.${rowKey}.ours`)}
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 lg:col-span-4 bg-stone/25">
                    <p className="mb-1.5 text-[11px] uppercase tracking-arch text-muted">
                      {tComp('marketTitle')}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      {tComp(`rows.${rowKey}.market`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Target Detached House Estate Scenarios */}
        <section className="bg-bone px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl pb-10 border-b border-hairline">
              <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
                {tEst('eyebrow')}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-ink">
                {tEst('title')}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
                {tEst('desc')}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {ESTATE_CARDS.map((cardKey) => (
                <article
                  key={cardKey}
                  className="border border-hairline bg-paper p-6 sm:p-8 flex flex-col justify-between gap-5"
                >
                  <div>
                    <h3 className="font-editorial text-2xl font-normal text-ink">
                      {tEst(`cards.${cardKey}.estate`)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {tEst(`cards.${cardKey}.issue`)}
                    </p>
                  </div>
                  <div className="border-t border-hairline pt-4 flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-bronze" />
                    <p className="text-sm leading-relaxed text-ink">
                      {tEst(`cards.${cardKey}.solution`)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* On-Site Execution & BD Coordination */}
        <section className="bg-paper px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-hairline">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl pb-10 border-b border-hairline">
              <p className="mb-3 text-xs uppercase tracking-arch text-bronze">
                {tExec('eyebrow')}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight text-ink">
                {tExec('title')}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
                {tExec('desc')}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {EXECUTION_STEPS.map((stepKey) => (
                <div key={stepKey} className="border border-hairline bg-bone p-6">
                  <span className="font-editorial text-3xl font-normal text-bronze">
                    {tExec(`steps.${stepKey}.num`)}
                  </span>
                  <h3 className="mt-4 font-editorial text-xl font-normal text-ink">
                    {tExec(`steps.${stepKey}.title`)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {tExec(`steps.${stepKey}.desc`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pre-scoped Interactive WhatsApp / WeChat Consultation */}
        <ConsultationSection defaultScopes={['windows', 'waterproof', 'bd']} />
      </main>

      <Footer />

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-obsidian/95 backdrop-blur-md md:hidden">
        <Link
          href="/"
          className="flex min-h-[52px] items-center justify-center border-r border-white/15 text-xs uppercase tracking-arch text-white/90"
        >
          {tSticky('home')}
        </Link>
        <a
          href="#consultation"
          className="flex min-h-[52px] items-center justify-center bg-bronze text-xs uppercase tracking-arch text-white"
        >
          {tSticky('book')}
        </a>
      </div>
    </div>
  );
}
