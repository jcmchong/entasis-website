'use client';

import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {assets} from '@/assets/assets';
import LocaleSwitcher from './LocaleSwitcher';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="bg-[#0d0c0b] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 pb-24 md:pb-16 text-[#a8a298]">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <Image
              src={assets.logo}
              alt="ENTASIS 鉑麗工程"
              width={240}
              height={60}
              className="h-[38px] w-auto object-contain opacity-95"
            />
            <p className="text-sm text-white/85">{t('company')}</p>
            <p className="text-xs leading-relaxed text-white/60">
              {t('address')}
              <br />
              {t('contact')}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs">
            <p className="uppercase tracking-arch text-bronze-light">
              {t('channels')}
            </p>
            <p>{t('phonePlaceholder')}</p>
            <p>{t('wechatPlaceholder')}</p>
            <p className="text-white/50 pt-1">
              Instagram · Facebook · YouTube · Pinterest · WeChat · Xiaohongshu
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <LocaleSwitcher />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/45">
          <p>{t('rights')}</p>
          <p>Fairview Park · Palm Springs · Hong Lok Yuen · Crescendo</p>
        </div>
      </div>
    </footer>
  );
}
