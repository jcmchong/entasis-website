'use client';

import {useEffect, useRef} from 'react';
import {useTranslations} from 'next-intl';

export default function Hero() {
  const t = useTranslations('Hero');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    // Choose lighter mobile video on small screens to save HK mobile bandwidth
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const targetSrc = isMobile ? '/hero-video-mobile.mp4' : '/hero-video.mp4';
    if (v.getAttribute('src') !== targetSrc) {
      v.src = targetSrc;
      v.load();
    }
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Poster image remains visible if autoplay is blocked
      });
    }
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-obsidian"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero-poster.jpg"
        aria-hidden="true"
      />

      {/* Dual-axis dark scrim so text stays crisp over bright daytime scenes */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/65 to-obsidian/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-32">
        <p className="mb-3 sm:mb-4 text-xs font-medium uppercase tracking-arch text-[#e6d0ae] [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
          {t('eyebrow')}
        </p>

        <h1 className="font-editorial max-w-5xl text-3xl sm:text-5xl lg:text-[3.25rem] font-normal leading-[1.2] tracking-tight text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.75)]">
          {t('title')}
        </h1>

        <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#f5f3ef] [text-shadow:0_2px_14px_rgba(0,0,0,0.8)]">
          {t('subtitle')}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="#consultation"
            className="inline-flex min-h-[44px] items-center justify-center bg-bone px-6 py-3 text-xs font-medium uppercase tracking-arch text-obsidian shadow-lg transition-colors hover:bg-stone"
          >
            {t('ctaPrimary')}
          </a>
          <a
            href="#products"
            className="inline-flex min-h-[44px] items-center justify-center border border-white/65 bg-obsidian/50 backdrop-blur-sm px-6 py-3 text-xs uppercase tracking-arch text-white transition-colors hover:bg-white/15"
          >
            {t('ctaSecondary')}
          </a>
        </div>

        <div className="mt-12 hidden sm:flex items-center justify-between border-t border-white/25 pt-5 text-xs uppercase tracking-arch text-white/75">
          <span>{t('videoNote')}</span>
          <a href="#services" className="transition-colors hover:text-white">
            {t('scroll')} ↓
          </a>
        </div>
      </div>
    </section>
  );
}