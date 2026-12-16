'use client';

import { useEffect } from 'react';
import { recordAccess, recordHistory } from '@/lib/user-data';

/** Records a detail-page view into this device's history and access log. Renders nothing. */
export function HistoryTracker({ slug, title }: { slug: string; title: string }) {
  useEffect(() => {
    recordHistory(slug, title);
    recordAccess(slug);
  }, [slug, title]);

  return null;
}
