import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { X, Link as LinkIcon, User } from 'lucide-react';
import { games, getGameBySlug, getRelatedGames } from '@/data/games';
import { FavoriteButton } from '@/components/favorite-button';
import { ShareButtons } from '@/components/share-buttons';
import { HistoryTracker } from '@/components/history-tracker';
import { ReviewBox } from '@/components/review-box';

export const generateStaticParams = async () => {
  return games.map((game) => ({ slug: game.slug }));
};

export default async function GameDetailPage({
  params,
}: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const relatedGames = getRelatedGames(game.id);

  const platformList = game.platform.filter(Boolean);
  const languageList = game.language.filter(Boolean);

  return (
    <div className="space-y-8">
      <HistoryTracker slug={game.slug} title={game.title} />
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
            <div className="w-full lg:w-64 flex-shrink-0">
              <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                {game.thumbnail_url ? (
                  <Image
                    src={game.thumbnail_url}
                    alt={game.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                    画像なし
                  </div>
                )}
              </div>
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
                {game.title}
              </h1>
              <p className="text-lg text-gray-600 mb-4">{game.description}</p>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm text-gray-500">制作者：</span>
                <span className="text-sm font-medium text-gray-900">{game.developer}</span>
              </div>

              {/* 公式サイトで遊ぶボタン */}
              <a
                href={game.official_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full lg:w-auto px-8 py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <LinkIcon className="w-5 h-5" />
                公式サイトで遊ぶ
              </a>

              <p className="mt-4 text-sm text-gray-500">
                クリック後、制作者の公式サイトへ移動します
              </p>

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
                <dt className="text-gray-500 text-xs uppercase tracking-wider">プレイ人数</dt>
                <dd className="text-gray-900">{game.player_count}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-gray-500 text-xs uppercase tracking-wider">料金区分</dt>
                <dd className="text-gray-900">{game.price_type}</dd>
              </div>
            </dl>
          </div>

          {/* 詳細紹介 */}
          <div className="prose prose-lg max-w-none text-gray-700">
            <h2 className="text-lg font-bold text-gray-900 mb-3">詳細紹介</h2>
            <div className="space-y-4">
              {game.detail_description.split('\n\n').map((block: string, i: number) => (
                <p key={i} className="leading-relaxed">{block}</p>
              ))}
            </div>
          </div>

          {/* 評価とメモ（この端末のみ） */}
          <ReviewBox slug={game.slug} title={game.title} />
        </div>

        {/* 右：サイドバー */}
        <div className="lg:col-span-4 space-y-6">
          {/* 制作者情報 */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">制作者情報</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">{game.developer}</div>
                  <div className="text-xs text-gray-500">制作者</div>
                </div>
              </div>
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
