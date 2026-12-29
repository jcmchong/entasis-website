import type {Metadata} from 'next';
import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_TC,
  Noto_Serif_TC
} from 'next/font/google';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {htmlLangMap, routing, type AppLocale} from '@/i18n/routing';
import '@/app/globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600']
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600']
});

const notoSansTC = Noto_Sans_TC({
  variable: '--font-noto-sans-tc',
  weight: ['300', '400', '500', '600'],
  preload: false
});

const notoSerifTC = Noto_Serif_TC({
  variable: '--font-noto-serif-tc',
  weight: ['400', '500', '600'],
  preload: false
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({locale, namespace: 'Meta'});

  return {
    metadataBase: new URL('https://entasis.hk'),
    title: t('title'),
    description: t('description'),
    alternates: {
      languages: {
        'zh-HK': '/zht',
        'zh-CN': '/zhs',
        en: '/en',
        'x-default': '/zht'
      }
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale: htmlLangMap[locale as AppLocale].replace('-', '_'),
      type: 'website',
      images: ['/hero-poster.jpg']
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={htmlLangMap[locale as AppLocale]}
      className={`${inter.variable} ${cormorant.variable} ${notoSansTC.variable} ${notoSerifTC.variable} h-full`}
    >
      <body className="min-h-full bg-bone text-ink antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
