'use client';

import { useEffect } from 'react';
import { recordHistory } from '@/lib/user-data';

/** Records a detail-page view into this device's history. Renders nothing. */
export function HistoryTracker({ slug, title }: { slug: string; title: string }) {
  useEffect(() => {
    recordHistory(slug, title);
  }, [slug, title]);

  return null;
}
