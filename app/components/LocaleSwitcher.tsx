'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {localeLabels, routing, type AppLocale} from '@/i18n/routing';
import {useTransition} from 'react';

type Props = {
  className?: string;
  onSelect?: () => void;
};

export default function LocaleSwitcher({className = '', onSelect}: Props) {
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('Nav');
  const [isPending, startTransition] = useTransition();

  const handleSwitch = (
    e: React.MouseEvent<HTMLButtonElement>,
    nextLocale: AppLocale
  ) => {
    e.preventDefault();
    if (nextLocale === locale) return;
    onSelect?.();
    startTransition(() => {
      router.replace(pathname, {locale: nextLocale});
    });
  };

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      role="group"
      aria-label={t('switchLang')}
    >
      {routing.locales.map((loc, idx) => {
        const active = loc === locale;
        return (
          <div key={loc} className="inline-flex items-center">
            {idx > 0 && (
              <span className="mx-1.5 text-white/25 select-none" aria-hidden="true">
                |
              </span>
            )}
            <button
              type="button"
              disabled={isPending}
              onClick={(e) => handleSwitch(e, loc)}
              aria-current={active ? 'true' : undefined}
              className={`min-h-[32px] px-1.5 text-xs tracking-arch transition-colors cursor-pointer ${
                active
                  ? 'text-white font-medium'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              {localeLabels[loc]}
            </button>
          </div>
        );
      })}
    </div>
  );
}