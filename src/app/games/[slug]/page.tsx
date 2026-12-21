import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { X, Link as LinkIcon, User } from 'lucide-react';
import { games, getGameBySlug, getRelatedGames } from '@/data/games';
import { FavoriteButton } from '@/components/favorite-button';
import { ShareButtons } from '@/components/share-buttons';
import { HistoryTracker } from '@/components/history-tracker';
import { ReviewBox } from '@/components/review-box';
import { YoutubeVideos } from '@/components/youtube-videos';
import { GameTile } from '@/components/game-tile';
import { withFurigana } from '@/lib/furigana';
import { recommendedAgeLabel } from '@/lib/game-select';

/** Renders the markdown-ish detail text (## headings, - lists, 1. lists) as HTML. */
function DetailDescription({ text }: { text: string }) {
  const elements: ReactNode[] = [];
  let listItems: string[] = [];
  let listOrdered = false;

  const flushList = () => {
    if (listItems.length === 0) return;
    const items = listItems;
    const key = elements.length;
    if (listOrdered) {
      elements.push(
        <ol key={key} className="list-decimal space-y-1 pl-6 leading-relaxed">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>,
      );
    } else {
      elements.push(
        <ul key={key} className="list-disc space-y-1 pl-6 leading-relaxed">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>,
      );
    }
    listItems = [];
  };

  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (line.startsWith('## ')) {
      flushList();
      elements.push(
        <h3 key={elements.length} className="text-lg font-bold text-gray-900 mt-2">
          {line.slice(3)}
        </h3>,
      );
    } else if (line.startsWith('- ')) {
      if (listItems.length > 0 && listOrdered) flushList();
      listOrdered = false;
      listItems.push(line.slice(2));
    } else if (/^\d+\.\s/.test(line)) {
      if (listItems.length > 0 && !listOrdered) flushList();
      listOrdered = true;
      listItems.push(line.replace(/^\d+\.\s/, ''));
    } else {
      flushList();
      elements.push(
        <p key={elements.length} className="leading-relaxed">
          {line}
        </p>,
      );
    }
  }
  flushList();

  return <div className="space-y-4">{elements}</div>;
}

export const generateStaticParams = async () => {
  return games.map((game) => ({ slug: game.slug }));
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};

  // Enriched meta description: one-liner plus genre / play time / creator
  // when known, so search snippets carry more of the game's identity.
  const metaExtras: string[] = [];
  if (game.genre) metaExtras.push(`ジャンル：${game.genre}`);
  if (game.play_time) metaExtras.push(`プレイ時間の目安：${game.play_time}`);
  if (game.developer && game.developer !== '不明') {
    metaExtras.push(`制作者：${game.developer}`);
  }
  const baseDescription = game.description.replace(/。$/, '');
  const description = (
    metaExtras.length > 0
      ? `${baseDescription}（${metaExtras.join('、')}）`
      : baseDescription
  ).slice(0, 140);
  const isThin = game.description === game.title;
  const ogImage =
    game.thumbnail_url &&
    (game.thumbnail_url.startsWith('http') || game.thumbnail_url.startsWith('/')) &&
    !game.thumbnail_url.includes('images.unsplash.com')
      ? game.thumbnail_url
      : undefined;

  return {
    title: game.title,
    description,
    alternates: { canonical: `/games/${game.slug}` },
    // Thin pages (description is only the title repeated) stay out of search results.
    robots: isThin ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${game.title}｜暇つぶしブラウザゲーム`,
      description,
      url: `/games/${game.slug}`,
      siteName: '暇つぶしブラウザゲーム',
      type: 'website',
      locale: 'ja_JP',
      ...(ogImage ? { images: [{ url: ogImage, alt: game.title }] } : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: `${game.title}｜暇つぶしブラウザゲーム`,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function GameDetailPage({
  params,
}: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const relatedByData = getRelatedGames(game.id);
  const sameGenreGames = games.filter(
    (g) => g.id !== game.id && game.genre && g.genre === game.genre && !relatedByData.some((r) => r.slug === g.slug),
  );
  const relatedGames = [...relatedByData, ...sameGenreGames].slice(0, 4);

  const platformList = game.platform.filter(Boolean);
  const languageList = game.language.filter(Boolean);

  const canonicalUrl = `https://indie-game-hubpbd2350.vercel.app/games/${game.slug}`;
  const videoGameSchema = {
    '@context': 'https://schema.org',
    '@type': ['VideoGame', 'MobileApplication'],
    name: game.title,
    description: game.description,
    url: canonicalUrl,
    inLanguage: 'ja',
    applicationCategory: 'Game',
    operatingSystem: 'Web',
    ...(game.genre ? { genre: game.genre } : {}),
    ...(platformList.length > 0 ? { gamePlatform: platformList } : {}),
    ...(game.developer && game.developer !== '不明'
      ? { author: { '@type': 'Person', name: game.developer } }
      : {}),
    ...(game.price_type === '無料'
      ? {
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'JPY',
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://indie-game-hubpbd2350.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: 'ゲーム一覧', item: 'https://indie-game-hubpbd2350.vercel.app/games' },
      { '@type': 'ListItem', position: 3, name: game.title, item: canonicalUrl },
    ],
  };

  return (
    <div className="space-y-8">
      <HistoryTracker slug={game.slug} title={game.title} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* パンくず */}
      <nav className="flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-700">
          ホーム
        </Link>
        <span>/</span>
        <Link href="/games" className="hover:text-gray-700">
          ゲーム一覧
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{game.title}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* 左：メイン */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="w-full lg:w-96 flex-shrink-0">
              <GameTile game={game} variant="detail" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {game.is_new && (
                  <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-bold rounded">
                    新着
                  </span>
                )}
                {game.is_featured && (
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-bold rounded">
                    注目
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {withFurigana(game.title)}
              </h1>
              <p className="text-lg text-gray-600 mb-4">{game.description}</p>

              {game.developer && game.developer !== '不明' && (
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-sm text-gray-500">制作者：</span>
                  <span className="text-sm font-medium text-gray-900">{game.developer}</span>
                </div>
              )}

              {/* 公式サイトで遊ぶボタン */}
              <a
                href={game.official_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-10 py-4 text-xl font-bold text-white shadow-lg transition-all hover:bg-indigo-700 hover:shadow-xl lg:w-auto"
              >
                <LinkIcon className="h-6 w-6" />
                無料で遊ぶ
              </a>

              <p className="mt-4 text-sm text-gray-500">
                クリック後、制作者の公式サイトへ移動します
              </p>

              {/* プレイ動画（YouTube）: next to the official play link.
                  動画が未登録でも告知ポストURLがあれば、そのリンクをフォールバック表示する */}
              {(game.youtube_shorts && game.youtube_shorts.length > 0) || game.x_post_url ? (
                <div className="mt-4 w-full max-w-md">
                  <YoutubeVideos videos={game.youtube_shorts ?? []} xPostUrl={game.x_post_url} />
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <FavoriteButton slug={game.slug} variant="detail" />
                <ShareButtons title={game.title} slug={game.slug} />
              </div>
            </div>
          </div>

          {/* ゲーム情報 */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">ゲーム情報</h2>
            <dl className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">対応端末</dt>
                <dd className="text-gray-900">
                  {platformList.join('、') || '未設定'}
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">対応言語</dt>
                <dd className="text-gray-900">
                  {languageList.join('、') || '未設定'}
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">操作方法</dt>
                <dd className="text-gray-900">{game.controls || '未設定'}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">ジャンル</dt>
                <dd className="text-gray-900">{game.genre || 'その他'}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">対象年齢</dt>
                <dd className="text-gray-900">{recommendedAgeLabel(game)}</dd>
              </div>
              {game.play_time && (
                <div className="flex flex-col">
                  <dt className="text-gray-500 text-xs uppercase tracking-wider">プレイ時間の目安</dt>
                  <dd className="text-gray-900">{game.play_time}</dd>
                </div>
              )}
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">プレイ人数</dt>
                <dd className="text-gray-900">{game.player_count}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">料金区分</dt>
                <dd className="text-gray-900">{game.price_type}</dd>
              </div>
            </dl>
          </div>

          {/* 詳細紹介（ゲーム固有の紹介文がある場合のみ表示） */}
          {game.detail_description?.trim() && (
            <div className="prose prose-lg max-w-none text-gray-700">
              <h2 className="text-lg font-bold text-gray-900 mb-3">詳細紹介</h2>
              <DetailDescription text={game.detail_description} />
            </div>
          )}

          {/* 評価とメモ（この端末のみ） */}
          <ReviewBox slug={game.slug} title={game.title} />

          {/* ページ下部のプレイ導線 */}
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-pink-500 p-6 text-center text-white">
            <p className="mb-4 text-lg font-bold">このゲームで遊んでみる</p>
            <a
              href={game.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-white px-10 py-4 text-xl font-bold text-indigo-700 shadow-lg hover:bg-indigo-50 sm:w-auto"
            >
              <LinkIcon className="h-6 w-6" />
              無料で遊ぶ
            </a>
            <p className="mt-3 text-sm text-indigo-100">
              制作者の公式サイトへ移動します
            </p>
          </div>
        </div>

        {/* 右：サイドバー */}
        <div className="lg:col-span-4 space-y-6">
          {/* 制作者情報（分かる場合のみ表示） */}
          {(game.developer && game.developer !== '不明') || game.developer_x || game.developer_website || game.x_post_url ? (
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">制作者情報</h2>
            <div className="space-y-3">
              {game.developer && game.developer !== '不明' && (
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">{game.developer}</div>
                    <div className="text-xs text-gray-500">制作者</div>
                  </div>
                </div>
              )}
              {game.developer_x && (
                <a
                  href={game.developer_x.startsWith('http') ? game.developer_x : `https://x.com/${game.developer_x.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-indigo-600 hover:underline"
                >
                  <X className="w-4 h-4" /> Xでフォロー
                </a>
              )}
              {game.developer_website && (
                <a
                  href={game.developer_website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-indigo-600 hover:underline"
                >
                  <LinkIcon className="w-4 h-4" /> 制作者サイト
                </a>
              )}
              {game.x_post_url && (
                <a
                  href={game.x_post_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-indigo-600 hover:underline"
                >
                  <X className="w-4 h-4" /> 制作者の告知投稿を見る
                </a>
              )}
            </div>
          </div>
          ) : null}

          {/* 関連ゲーム */}
          {relatedGames.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">関連ゲーム</h2>
              <div className="space-y-3">
                {relatedGames.map((related) => (
                  <Link
                    key={related.id}
                    href={`/games/${related.slug}`}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-12 h-8 bg-gray-100 rounded flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{related.title}</div>
                      <div className="text-xs text-gray-500">{related.genre}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 問題報告 */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-amber-900 mb-4">問題報告</h2>
            <ul className="space-y-2 text-sm text-amber-800">
              <li>情報が間違っている</li>
              <li>リンクが切れている</li>
              <li>掲載を取り下げてほしい</li>
            </ul>
            <a
              href="/contact"
              className="block text-center text-xs font-medium text-indigo-600 hover:underline mt-4"
            >
              運営へ連絡する
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
