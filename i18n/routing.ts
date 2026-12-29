import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['zht', 'zhs', 'en'],
  defaultLocale: 'zht',
  localePrefix: 'always'
});

export type AppLocale = (typeof routing.locales)[number];

export const htmlLangMap: Record<AppLocale, string> = {
  zht: 'zh-HK',
  zhs: 'zh-CN',
  en: 'en'
};

export const localeLabels: Record<AppLocale, string> = {
  zht: '繁',
  zhs: '简',
  en: 'EN'
};
