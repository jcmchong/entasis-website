'use client';

import {useEffect, useState} from 'react';
import {useTranslations} from 'next-intl';

export default function MobileStickyBar() {
  const t = useTranslations('MobileBar');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/15 bg-obsidian/95 backdrop-blur-md md:hidden">
      <a
        href="#products"
        className="flex min-h-[52px] items-center justify-center border-r border-white/15 text-xs uppercase tracking-arch text-white/90"
      >
        {t('products')}
      </a>
      <a
        href="#consultation"
        className="flex min-h-[52px] items-center justify-center bg-bronze text-xs uppercase tracking-arch text-white"
      >
        {t('book')}
      </a>
    </div>
  );
}
