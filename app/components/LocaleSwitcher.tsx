'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';


export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale });
      router.refresh();
    }
  };

  return (


    <div>
        
          <ul className="flex pl-4 gap-4 text-xs font-semibold">
            <li>
              <a href="/en" title="English" onClick={e => switchLocale("en")}>
                EN
              </a>
            </li>
            <li>
              <a href="/zht" title="繁體中文" onClick={e => switchLocale("zht")}>
                繁體中文
              </a>
            </li>
            <li>
              <a href="/zhs" title="简体中文" onClick={e => switchLocale("zhs")}>
                简体中文
              </a>
            </li>
          </ul>
        </div>
  );
}