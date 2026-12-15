import type { Metadata } from 'next';
import { games } from '@/data/games';
import { GameCard } from '@/components/game-card';

export const metadata: Metadata = {
  title: '診断ゲーム特集',
  description:
    '年齢当て・誕生日当て・個性診断など、質問に答えるだけで結果が分かる診断系の無料ブラウザゲームを集めています。',
  alternates: { canonical: '/featured/diagnosis' },
};

const DIAGNOSIS_RE = /診断|当てます|年齢|何歳|占い/;

export default function DiagnosisPage() {
  const diagnosisGames = games.filter((g) => DIAGNOSIS_RE.test(`${g.title} ${g.description}`));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">診断ゲーム特集</h1>
        <p className="text-gray-600 leading-relaxed">
          遊んだゲームから年齢を当てたり、質問への回答から誕生日を当てたりする診断系のゲームを集めています（全{diagnosisGames.length}作品）。
          数分で終わるものが多いので、暇つぶしや友達同士の話題づくりにどうぞ。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {diagnosisGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
