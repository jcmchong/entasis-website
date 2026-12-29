'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {Menu, MessageCircle, X} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {assets} from '@/assets/assets';
import LocaleSwitcher from './LocaleSwitcher';
import {useLockBodyScroll} from './useLockBodyScroll';

const NAV_ITEMS = [
  {key: 'services', href: '#services'},
  {key: 'products', href: '#products'},
  {key: 'estates', href: '#estates'},
  {key: 'process', href: '#process'}
] as const;

export default function Navbar() {
  const t = useTranslations('Nav');
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-150 ${
          isScrolled || isOpen
            ? 'bg-obsidian/95 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto grid h-16 sm:h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-8 lg:px-12">
          {/* Left column: Desktop Nav / Mobile Menu Trigger */}
          <div className="flex items-center justify-start">
            <nav
              className="hidden lg:flex items-center gap-7 text-xs tracking-arch uppercase text-white/80 whitespace-nowrap"
              aria-label="Primary"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="py-2 transition-colors hover:text-white"
                >
                  {t(item.key)}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? t('menuClose') : t('menuOpen')}
              aria-expanded={isOpen}
              className="inline-flex lg:hidden h-11 w-11 -ml-2 items-center justify-center text-white transition-opacity hover:opacity-80 cursor-pointer"
            >
              {isOpen ? (
                <X size={24} strokeWidth={1.5} />
              ) : (
                <Menu size={24} strokeWidth={1.5} />
              )}
            </button>
          </div>

          {/* Center column: Dead-center Brand Logo */}
          <a
            href="#top"
            onClick={closeMenu}
            className="flex shrink-0 items-center justify-center"
            aria-label="Entasis Engineering Limited"
          >
            <Image
              src={assets.logo}
              alt="ENTASIS 鉑麗工程"
              width={200}
              height={50}
              priority
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </a>

          {/* Right column: Desktop Locale + CTA / Mobile Consultation Icon */}
          <div className="flex items-center justify-end gap-5">
            <div className="hidden lg:flex items-center gap-5 whitespace-nowrap">
              <LocaleSwitcher />
              <a
                href="#consultation"
                className="border border-bronze px-4 py-2.5 text-xs tracking-arch uppercase text-[#e8dfd2] transition-colors hover:bg-bronze hover:text-white"
              >
                {t('cta')}
              </a>
            </div>

            <a
              href="#consultation"
              onClick={closeMenu}
              aria-label={t('cta')}
              className="inline-flex lg:hidden h-11 w-11 -mr-2 items-center justify-center text-white/90 transition-colors hover:text-bronze-light"
            >
              <MessageCircle size={20} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pt-24 pb-10 text-bone lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs uppercase tracking-arch text-white/50">
                {t('switchLang')}
              </span>
              <LocaleSwitcher onSelect={closeMenu} />
            </div>

            <nav className="flex flex-col divide-y divide-white/10 border-b border-white/10">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex min-h-[56px] items-center justify-between font-editorial text-2xl tracking-wide text-white/90 hover:text-white"
                >
                  <span>{t(item.key)}</span>
                  <span className="text-xs text-bronze-light">→</span>
                </a>
              ))}
              <a
                href="#consultation"
                onClick={closeMenu}
                className="flex min-h-[56px] items-center justify-between font-editorial text-2xl tracking-wide text-bronze-light"
              >
                <span>{t('cta')}</span>
                <span className="text-xs">→</span>
              </a>
            </nav>
          </div>

          <div className="space-y-4 text-xs text-white/60">
            <p className="leading-relaxed">{t('address')}</p>
            <a
              href="#consultation"
              onClick={closeMenu}
              className="block w-full bg-bronze py-3.5 text-center text-xs uppercase tracking-arch text-white"
            >
              {t('cta')}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
