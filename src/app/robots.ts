
import type { MetadataRoute } from 'next';

const BASE_URL = 'https://indie-game-hubpbd2350.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/favorites', '/history', '/mypage'],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
