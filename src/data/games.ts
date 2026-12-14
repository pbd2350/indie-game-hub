export interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  detail_description: string;
  developer: string;
  developer_x: string;
  developer_website: string;
  official_url: string;
  x_url: string;
  x_post_url: string | null;
  thumbnail_url: string;
  platform: string[];
  player_count: string;
  price_type: string;
  language: string[];
  controls: string;
  is_featured: boolean;
  is_new: boolean;
  published_at: string;
  genre?: string;
  related_games: Array<{
    title: string;
    slug: string;
    genre: string;
  }>;
}

export interface Genre {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export const games: Game[] = [
  {
    id: '1',
    title: '遊んだゲームで年齢がバレる！？',
    slug: 'age-guess-game',
    description: '遊んだゲームを選ぶだけで、年齢を当てる診断ゲーム',
    detail_description: `遊んだゲームで年齢がバレる！？は、遊んだことのあるゲームを選ぶだけで、あなたの「ゲーム年齢」を診断するブラウザゲームです。

## ゲームの内容
画面に9本のゲームタイトルが表示され、遊んだことのある作品を選択していきます。10ラウンドの回答を終えると、最後に「ゲーム年齢」が表示されます。

## 特徴
- ログイン・会員登録不要で、誰でもすぐに遊べます
- スマートフォン・PCのブラウザで最後まで無料で遊べます
- 約2分で診断が完了します
- 遊んだゲームのタイトルを選ぶだけなので、操作はシンプル

## おすすめポイント
懐かしのゲームから最近のゲームまで、幅広いジャンルのタイトルが登場します。自分のゲーム遍歴を振り返りながら、年齢診断を楽しめます。

## 遊び方
1. 画面に表示される9本のゲームの中から、遊んだことのある作品を選択します
2. 遊んだことがない場合はスキップして次に進みます
3. 10ラウンドをすべて回答すると、ゲーム年齢が表示されます
4. 結果はX（旧Twitter）でシェアしたり、画像として保存できます

## 操作方法
マウスまたはタッチで、遊んだことのあるゲームタイトルをクリック・タップして選択してください。

## 制作者情報
制作者：やぎ (@yagi_k73)
GamerBio（https://gamerbio.me/）で公開中のゲーマー向けプロフィールサービス「GamerBio」のコンテンツの一つです。`,
    developer: 'やぎ',
    developer_x: '@yagi_k73',
    developer_website: 'https://gamerbio.me/',
    official_url: 'https://gamerbio.me/age-quiz',
    x_url: 'https://x.com/yagi_k73',
    x_post_url: 'https://x.com/yagi_k73/status/2128807023730917389',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: true,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [
      { title: 'あなたの年齢を当てます', slug: 'age-guess-kepi', genre: '謎解き' },
    ],
  },
];

export const genres: Genre[] = [
  { id: '1', name: 'アクション', slug: 'action', description: '反射神経や操作技術を試すゲーム' },
  { id: '2', name: 'RPG', slug: 'rpg', description: 'ストーリーやキャラクター育成を楽しむゲーム' },
  { id: '3', name: 'シューティング', slug: 'shooting', description: '敵を撃ち落とすゲーム' },
  { id: '4', name: 'パズル', slug: 'puzzle', description: '謎を解いたりブロックを揃えたりするゲーム' },
  { id: '5', name: '謎解き', slug: 'mystery', description: '謎を解いて脱出するゲーム' },
  { id: '6', name: 'ホラー', slug: 'horror', description: '恐怖体験を楽しむゲーム' },
  { id: '7', name: 'シミュレーション', slug: 'simulation', description: 'シミュレーションゲーム' },
  { id: '8', name: '育成', slug: 'training', description: '育成ゲーム' },
  { id: '9', name: '放置・インクリメンタル', slug: 'idle', description: '放置・インクリメンタルゲーム' },
  { id: '10', name: 'ボード・カード', slug: 'board_card', description: 'ボードゲーム・カードゲーム' },
  { id: '11', name: 'レース', slug: 'racing', description: 'レースゲーム' },
  { id: '12', name: 'スポーツ', slug: 'sports', description: 'スポーツゲーム' },
  { id: '13', name: '音楽・リズム', slug: 'music', description: '音楽・リズムゲーム' },
  { id: '14', name: 'ネタ・バカゲー', slug: 'gag', description: 'ネタ・バカゲー' },
  { id: '15', name: 'その他', slug: 'other', description: 'その他' },
];

export const gameGenres: Array<{ game_id: string; genre_id: string }> = [
  { game_id: '1', genre_id: '5' }, // 謎解き
];

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getGamesByGenre(genreSlug: string): Game[] {
  const genre = genres.find((g) => g.slug === genreSlug);
  if (!genre) return [];
  const gameIds = gameGenres.filter((g) => g.genre_id === genre.id).map((g) => g.game_id);
  return games.filter((g) => gameIds.includes(g.id));
}

export function getRelatedGames(gameId: string): Game[] {
  const game = games.find((g) => g.id === gameId);
  if (!game) return [];
  const relatedIds = game.related_games.map((r) => r.slug);
  return games.filter((g) => relatedIds.includes(g.slug) && g.id !== gameId);
}
