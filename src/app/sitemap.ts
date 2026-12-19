
import type { MetadataRoute } from 'next';
import { games, genres, gameGenres } from '@/data/games';

const BASE_URL = 'https://indie-game-hubpbd2350.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '',
    '/games',
    '/genres',
    '/kids',
    '/featured',
    '/featured/honkaku-indie',
    '/featured/weekly-recommend',
    '/featured/trending-on-x',
    '/featured/diagnosis',
    '/featured/smartphone',
    '/featured/short-games',
    '/ranking',
    '/ranking/trending',
    '/new',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/submit',
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${BASE_URL}${path}`,
  }));

  const genreRoutes: MetadataRoute.Sitemap = genres
    .filter((genre) => gameGenres.some((gg) => gg.genre_id === genre.id))
    .map((genre) => ({
      url: `${BASE_URL}/genres/${genre.slug}`,
    }));

  // Thin pages (description repeats the title) are noindex and excluded here.
  const gameRoutes: MetadataRoute.Sitemap = games
    .filter((game) => game.description !== game.title)
    .map((game) => ({
      url: `${BASE_URL}/games/${game.slug}`,
      lastModified: new Date(game.published_at),
    }));

  return [...staticRoutes, ...genreRoutes, ...gameRoutes];
}

