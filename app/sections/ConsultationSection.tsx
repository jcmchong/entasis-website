'use client';

import {useMemo, useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import type {AppLocale} from '@/i18n/routing';

const ESTATE_KEYS = [
  'fairview',
  'palmsprings',
  'honglokyuen',
  'crescendo',
  'nearby',
  'island'
] as const;

const SCOPE_KEYS = [
  'garden',
  'waterproof',
  'gatehouse',
  'bd',
  'windows',
  'door',
  'shutter',
  'glasshouse',
  'furniture'
] as const;

const TIMING_KEYS = ['asap', 'months3', 'explore'] as const;

export default function ConsultationSection({
  defaultScopes = ['waterproof', 'windows', 'gatehouse']
}: {
  defaultScopes?: string[];
}) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('Consultation');

  const [estate, setEstate] = useState<(typeof ESTATE_KEYS)[number]>('fairview');
  const [timing, setTiming] = useState<(typeof TIMING_KEYS)[number]>('asap');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(defaultScopes);
  const [copied, setCopied] = useState(false);

  const toggleScope = (key: string) => {
    setSelectedScopes((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const message = useMemo(() => {
    const estateLabel = t(`estates.${estate}`);
    const timingLabel = t(`timings.${timing}`);
    const scopeText =
      selectedScopes.length > 0
        ? selectedScopes.map((k) => t(`scopes.${k}`)).join(locale === 'en' ? ', ' : '、')
        : locale === 'en'
          ? '(To be discussed)'
          : '（待說明）';

    if (locale === 'zhs') {
      return `庄先生你好，我想咨询独立屋工程/产品：\n• 屋苑/地区：${estateLabel}\n• 感兴趣项目：${scopeText}\n• 预计时间：${timingLabel}\n\n请问何时方便初步沟通或安排实地勘察？我也可以发送现场照片供参考。`;
    }
    if (locale === 'en') {
      return `Hi Mr. Chong, I would like to inquire about a detached-house project:\n• Estate / Area: ${estateLabel}\n• Scope: ${scopeText}\n• Timeline: ${timingLabel}\n\nWhen would be a good time for a quick call or site assessment? I can also share site photos.`;
    }
    return `莊先生你好，我想查詢獨立屋工程／產品：\n• 屋苑／地區：${estateLabel}\n• 有興趣項目：${scopeText}\n• 預計時間：${timingLabel}\n\n請問何時方便初步溝通或安排實地勘察？我亦可以傳送現場相片供參考。`;
  }, [estate, timing, selectedScopes, locale, t]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = message;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="consultation"
      className="scroll-mt-16 sm:scroll-mt-20 bg-obsidian px-5 sm:px-8 lg:px-12 py-16 sm:py-24 text-bone border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-arch text-bronze-light">
              {t('eyebrow')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-tight text-white">
              {t('title')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#beb8ad]">
              {t('desc')}
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="estate-select"
                className="mb-2 block text-xs uppercase tracking-arch text-white/75"
              >
                {t('estateLabel')}
              </label>
              <select
                id="estate-select"
                value={estate}
                onChange={(e) => setEstate(e.target.value as (typeof ESTATE_KEYS)[number])}
                className="min-h-[46px] w-full border border-white/20 bg-[#1c1b19] px-3.5 py-2.5 text-sm text-white focus:border-bronze focus:outline-none"
              >
                {ESTATE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`estates.${key}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="mb-2 block text-xs uppercase tracking-arch text-white/75">
                {t('scopeLabel')}
              </p>
              <div className="flex flex-wrap gap-2">
                {SCOPE_KEYS.map((key) => {
                  const active = selectedScopes.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleScope(key)}
                      className={`min-h-[40px] border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-bronze bg-bronze text-white'
                          : 'border-white/20 bg-[#1c1b19] text-white/80 hover:border-white/45'
                      }`}
                    >
                      {t(`scopes.${key}`)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="timing-select"
                className="mb-2 block text-xs uppercase tracking-arch text-white/75"
              >
                {t('timingLabel')}
              </label>
              <select
                id="timing-select"
                value={timing}
                onChange={(e) => setTiming(e.target.value as (typeof TIMING_KEYS)[number])}
                className="min-h-[46px] w-full border border-white/20 bg-[#1c1b19] px-3.5 py-2.5 text-sm text-white focus:border-bronze focus:outline-none"
              >
                {TIMING_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t(`timings.${key}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 border border-white/15 bg-[#1b1a18] p-6 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="text-xs uppercase tracking-arch text-bronze-light">
              {t('previewTitle')}
            </span>
            <span className="text-xs text-white/50">{t('socialHint')}</span>
          </div>

          <pre className="min-h-[180px] whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#ece7df]">
            {message}
          </pre>

          <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/55">
            {t('photoTip')}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-bronze px-6 py-3 text-xs uppercase tracking-arch text-white transition-colors hover:bg-[#a18765] cursor-pointer"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? t('copied') : t('copyBtn')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
