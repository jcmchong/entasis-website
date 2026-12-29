import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zht','zhs'],
  defaultLocale: 'en',
  pathnames: {
    '/': '/',
    '/pathnames': {
      zht: '/pfadnamen'
    }
  }
});
