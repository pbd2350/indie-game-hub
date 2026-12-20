'use client';

import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

type Locale = 'ja' | 'en' | 'zh' | 'hi';

const OPTIONS: Array<{ value: Locale; label: string }> = [
  { value: 'ja', label: '日本語' },
  { value: 'en', label: 'English' },
  { value: 'zh', label: '简体中文' },
  { value: 'hi', label: 'हिन्दी' },
];

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function japanesePath(pathname: string): string {
  const segment = pathname.split('/')[1] ?? '';
  if (segment === 'en' || segment === 'zh' || segment === 'hi') {
    const rest = pathname.slice(segment.length + 1);
    return rest === '' ? '/' : rest;
  }
  return pathname;
}

function currentLocale(): Locale {
  const segment = window.location.pathname.split('/')[1] ?? '';
  if (segment === 'en' || segment === 'zh' || segment === 'hi') return segment;
  const cookie = document.cookie
    .split('; ')
    .find((c) => c.startsWith('igh-locale='))
    ?.split('=')[1];
  if (cookie === 'en' || cookie === 'zh' || cookie === 'hi') return cookie;
  return 'ja';
}

/**
 * Language switcher (日本語 / English / 简体中文 / हिन्दी).
 * Switching navigates to the locale-prefixed URL (full reload so the
 * Google Translate widget starts cleanly). Japanese uses the plain URL.
 */
export function LanguageSelector() {
  const [locale, setLocale] = useState<Locale>('ja');

  useEffect(() => {
    setLocale(currentLocale());
  }, []);

  const onChange = (value: Locale) => {
    setLocale(value);
    document.cookie = `igh-locale=${value}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
    const base = japanesePath(window.location.pathname);
    const target = value === 'ja' ? base : `/${value}${base === '/' ? '' : base}`;
    window.location.href = target;
  };

  return (
    <label className="flex items-center gap-1 text-gray-600" aria-label="言語を選択">
      <Globe className="h-5 w-5 shrink-0" aria-hidden="true" />
      <select
        value={locale}
        onChange={(e) => onChange(e.target.value as Locale)}
        className="h-9 max-w-[7.5rem] rounded-full border border-gray-300 bg-white px-2 text-sm font-medium text-gray-700 outline-none focus:border-indigo-500"
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
