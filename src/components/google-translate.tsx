'use client';

import { useEffect, useState } from 'react';

type TranslateElementCtor = new (
  options: Record<string, unknown>,
  elementId: string,
) => void;

interface GoogleTranslateWindow extends Window {
  google?: {
    translate: {
      TranslateElement: TranslateElementCtor & { InlineLayout: { SIMPLE: number } };
    };
  };
  ighGoogleTranslateInit?: () => void;
}

const WIDGET_ELEMENT_ID = 'igh-google-translate-element';
const SCRIPT_ID = 'igh-google-translate-script';
const SCRIPT_SRC = 'https://translate.google.com/translate_a/element.js?cb=ighGoogleTranslateInit';

/**
 * Drives the Google Translate element widget programmatically.
 * Active only on locale-prefixed URLs (/en/, /zh/, /hi/) or when a
 * non-Japanese preference cookie exists. Plain Japanese URLs render
 * nothing and load no external script, so the Japanese experience is
 * completely unchanged.
 */
export function GoogleTranslate() {
  const [activeTarget, setActiveTarget] = useState<string | null>(null);

  useEffect(() => {
    const pathSegment = window.location.pathname.split('/')[1] ?? '';
    const cookieValue = document.cookie
      .split('; ')
      .find((c) => c.startsWith('igh-locale='))
      ?.split('=')[1];

    let locale: string | null = null;
    if (pathSegment === 'en' || pathSegment === 'zh' || pathSegment === 'hi') {
      locale = pathSegment;
    } else if (cookieValue && cookieValue !== 'ja') {
      locale = cookieValue;
    }
    if (!locale) return;

    const target = locale === 'zh' ? 'zh-CN' : locale;
    setActiveTarget(target);
    document.documentElement.lang = target;

    const w = window as GoogleTranslateWindow;

    const applyLanguage = () => {
      const google = w.google;
      if (!google) return;
      try {
        new google.translate.TranslateElement(
          {
            pageLanguage: 'ja',
            includedLanguages: 'en,zh-CN,hi',
            autoDisplay: false,
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          WIDGET_ELEMENT_ID,
        );
      } catch {
        return;
      }
      // The widget renders a <select class="goog-te-combo">; set it to the
      // target language once it appears.
      const startedAt = Date.now();
      const timer = window.setInterval(() => {
        const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
        if (combo) {
          if (combo.value !== target) {
            combo.value = target;
            combo.dispatchEvent(new Event('change', { bubbles: true }));
          }
          window.clearInterval(timer);
        } else if (Date.now() - startedAt > 5000) {
          window.clearInterval(timer);
        }
      }, 100);
    };

    w.ighGoogleTranslateInit = applyLanguage;

    if (w.google?.translate) {
      applyLanguage();
    } else if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  if (!activeTarget) return null;
  return <div id={WIDGET_ELEMENT_ID} className="hidden" aria-hidden="true" />;
}
