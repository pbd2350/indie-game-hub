'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';

const emptySubscribe = () => () => {};

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);

  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => '',
  );
  const canShare = useSyncExternalStore(
    emptySubscribe,
    () => typeof navigator !== 'undefined' && 'share' in navigator,
    () => false,
  );

  const path = `/games/${slug}`;
  const url = origin ? `${origin}${path}` : path;
  const shareText = `「${title}」をINDIE GAME HUBで紹介`;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(shareText);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable (non-secure context etc.): ignore
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, text: shareText, url });
    } catch {
      // user cancelled or share failed: ignore
    }
  };

  const buttonClass =
    'inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        Xで共有
      </a>
      <a
        href={`https://social-plugins.line.me/lineit/share?url=${encodedUrl}&text=${encodedText}`}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        LINEで共有
      </a>
      <button type="button" onClick={copyLink} className={buttonClass}>
        {copied ? <Check className="h-4 w-4 text-green-600" /> : <Link2 className="h-4 w-4" />}
        {copied ? 'コピーしました' : 'リンクをコピー'}
      </button>
      {canShare && (
        <button type="button" onClick={nativeShare} className={buttonClass}>
          <Share2 className="h-4 w-4" />
          その他で共有
        </button>
      )}
    </div>
  );
}
