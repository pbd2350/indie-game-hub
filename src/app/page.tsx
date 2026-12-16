import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';
import { games, genres } from '@/data/games';
import { MyGamesSection } from '@/components/my-games-list';
import { RandomGacha } from '@/components/random-gacha';
import { TodayRecommend } from '@/components/today-recommend';
import { KidsToggle } from '@/components/kids-toggle';
import { Mascot } from '@/components/mascot';
import { isKidSuitable } from '@/lib/game-select';
import { isAdultGame } from '@/lib/game-select';

// Adult-oriented games (hidden in kids mode) are not shown on the top page.
const publicGames = games.filter((g) => !isAdultGame(g));
const newestGames = [...publicGames].sort(
  (a, b) => b.published_at.localeCompare(a.published_at) || Number(b.id) - Number(a.id),
);
const featuredGames = publicGames.filter((g) => g.is_featured);
const pickupGames = [...featuredGames, ...newestGames.filter((g) => !g.is_featured)].slice(0, 2);
const newGames = newestGames.slice(0, 12);
const popularGames = publicGames.slice(0, 6);
const kidsGameCount = publicGames.filter(isKidSuitable).length;

export default function Home() {
  return (
    <div className="space-y-12">
      {/* メインビジュアル */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-500 text-white p-8 md:p-16">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80')] bg-cover bg-center" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-8 h-56 w-56 rounded-full bg-black/10" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 [text-wrap:balance]">
            暇つぶしにぴったりな無料ブラウザゲーム集
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-xl">
            まだ知らない、おもしろいゲームに出会おう。日本の個人・小規模チームが制作したブラウザゲームを集め、制作者の公式サイトで気軽に遊べます。
          </p>
          <form action="/games" method="get" className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              name="q"
              placeholder="ゲームを検索..."
              className="flex-1 px-5 py-3 rounded-full bg-white text-gray-900 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-white/20 text-white font-bold backdrop-blur transition-colors hover:bg-white/30"
            >
              検索
            </button>
          </form>
          <div className="mt-8 flex flex-wrap gap-3">
            {genres.slice(0, 4).map((g) => (
              <Link
                key={g.slug}
                href={`/genres/${g.slug}`}
                className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm hover:bg-white/20 transition-colors"
              >
                {g.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 p-6 text-white md:p-8">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/20" />
        <div className="absolute -bottom-10 -left-4 h-36 w-36 rounded-full bg-black/10" />
        <div className="absolute right-4 top-2 hidden w-24 opacity-90 lg:block" aria-hidden="true">
          <Mascot className="mascot-float w-full" />
        </div>
        <div className="relative">
          <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold">
            <ShieldCheck className="h-6 w-6 flex-shrink-0" />
            子どもも安心して遊べる
          </h2>
          <p className="mb-4 max-w-2xl leading-relaxed text-white/90">
            大人向け作品を隠すキッズモードと、小学生向けに厳選した{kidsGameCount}作品を用意しています。
            厳格モードでは下ネタ系のタイトルも非表示になります。アカウント登録は不要です。
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <KidsToggle variant="page" />
            <Link
              href="/kids"
              className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 py-3 text-base font-bold text-orange-600 shadow hover:bg-amber-50"
            >
              小学生におすすめ一覧へ
            </Link>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <RandomGacha games={publicGames} genres={genres} />
        <TodayRecommend games={publicGames} />
      </div>

      <MyGamesSection games={games} />

      {/* ピックアップ */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">ピックアップ</h2>
          <Link href="/featured" className="text-sm text-indigo-600 hover:underline">
            特集一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pickupGames.map((game) => (
            <GameCard key={game.id} game={game} variant="featured" />
          ))}
        </div>
      </section>

      {/* 新着ゲーム */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <h2 className="text-2xl font-bold text-gray-900"><ruby>新着<rt>しんちゃく</rt></ruby>ゲーム</h2>
          </div>
          <Link href="/new" className="text-sm text-indigo-600 hover:underline">
            一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {newGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* 人気ゲーム */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h2 className="text-2xl font-bold text-gray-900"><ruby>人気<rt>にんき</rt></ruby>ゲーム</h2>
          </div>
          <Link href="/ranking" className="text-sm text-indigo-600 hover:underline">
            ランキングを見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* ジャンルから探す */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">ジャンルから探す</h2>
          <Link href="/genres" className="text-sm text-indigo-600 hover:underline">
            一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {genres.map((g) => (
            <Link
              key={g.slug}
              href={`/genres/${g.slug}`}
              className="block text-center px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
            >
              {g.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
