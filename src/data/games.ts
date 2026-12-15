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
  // 1. 遊んだゲームで年齢がバレる！？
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

  // 2. うんこチャレンジ
  {
    id: '2',
    title: 'うんこチャレンジ',
    slug: 'unk-challenge',
    description: 'バランスを保ちながらトイレをする',
    detail_description: `うんこチャレンジは、バランスを保ちながらトイレで用を足すシミュレーションゲームです。

## ゲームの内容
バランスボードの上に立ち、トイレで用を足すというシチュエーションで、バランスを崩さずにうまく用を足すことを目指します。

## 特徴
- シンプルな操作で誰でもすぐに遊べます
- ユーモラスなテーマで笑いを誘います
- 短時間で気軽に楽しめます

## おすすめポイント
変わったテーマながら、バランス感覚を試す面白いゲームです。

## 遊び方
1. ゲームを開始します
2. バランスを保ちながらトイレで用を足します
3. うまくできればクリアです

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'トドネロ (@x282665)',
    developer_x: '@x282665',
    developer_website: 'https://x282665.com/games/poop-challenge/',
    official_url: 'https://x282665.com/games/poop-challenge/',
    x_url: 'https://x.com/x282665',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1615916876242-1ccfdc20c87d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-08T00:00:00Z',
    related_games: [],
  },

  // 3. 誕生日、当てます。
  {
    id: '3',
    title: '誕生日、当てます。',
    slug: 'birthday-guess',
    description: '質問への回答から誕生日を当てる',
    detail_description: `誕生日、当てます。は、質問への回答から誕生日を当てる診断ゲームです。

## ゲームの内容
いくつかの質問に答えることで、あなたの誕生日を当てる診断ゲームです。

## 特徴
- シンプルな質問形式で楽しめます
- 誕生日の当て方は当てクイズ形式
- 短時間で遊べます

## おすすめポイント
自分の誕生日が当たるかどうか、ドキドキしながら楽しめます。

## 遊び方
1. ゲームを開始します
2. 質問に答えていきます
3. 最後にお誕生日が当てられます

## 操作方法
マウスまたはタッチで選択肢を選びます。

## 制作者情報
制作者：不明`,
    developer: 'たけちか.NK (@vyaPudzd1E54661)',
    developer_x: '@vyaPudzd1E54661',
    developer_website: 'https://nkworks-games.com/',
    official_url: 'https://nkworks-games.com/tanjoubi/',
    x_url: 'https://x.com/vyaPudzd1E54661',
    x_post_url: 'https://x.com/vyaPudzd1E54661/status/2127733749265916169',
    thumbnail_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-01T00:00:00Z',
    related_games: [],
  },

  // 4. ブロックパズル
  {
    id: '4',
    title: 'ブロックパズル',
    slug: 'block-puzzle',
    description: '顔つきブロックで4×4の盤面を埋める',
    detail_description: `ブロックパズルは、顔つきブロックで4×4の盤面を埋めるパズルゲームです。

## ゲームの内容
4×4の盤面に、顔つきのブロックを配置して埋めるパズルゲームです。

## 特徴
- シンプルなパズルゲーム
- 顔つきブロックが可愛らしい
- 頭を使って楽しめます

## おすすめポイント
シンプルながら中毒性のあるパズルゲームです。

## 遊び方
1. ブロックを選択します
2. 盤面に配置していきます
3. 盤面をすべて埋めればクリアです

## 操作方法
マウスまたはタッチでブロックをドラッグ＆ドロップします。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1586514468363-02e25c545e76?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 5. 浮気した夫はどこまで逃げられるか
  {
    id: '5',
    title: '浮気した夫はどこまで逃げられるか',
    slug: 'cheating-husband-escape',
    description: '妻から逃げ続けるランゲーム',
    detail_description: `浮気した夫はどこまで逃げられるかは、妻から逃げ続けるランゲームです。

## ゲームの内容
浮気した夫が妻から逃げ続けるランゲームです。追跡してくる妻から逃げながら、ゴールを目指します。

## 特徴
- ランアクションゲーム
- 緊張感のある展開
- シンプルな操作

## おすすめポイント
ドキドキする展開が楽しめるランゲームです。

## 遊び方
1. ゲームを開始します
2. 妻から逃げながら走ります
3. ゴールを目指します

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'ムシツギ（YOSHITAKEapp）',
    developer_x: '@yoshitakeapp',
    developer_website: 'https://yoshitakeapp.com/',
    official_url: 'https://yoshitakeapp.com/games/uwaki-nige/',
    x_url: 'https://x.com/yoshitakeapp',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1526504102047-8e3e6e22c4bb?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-02T00:00:00Z',
    related_games: [],
  },

  // 6. ジオード割り
  {
    id: '6',
    title: 'ジオード割り',
    slug: 'geode-cracking',
    description: '石を割って中の結晶を集める',
    detail_description: `ジオード割りは、石を割って中の結晶を集めるゲームです。

## ゲームの内容
石を割って、中にある結晶を集めるゲームです。

## 特徴
- シンプルなアクションゲーム
- 結晶を集める達成感
- 短時間で遊べます

## おすすめポイント
石を割って結晶が出てくる瞬間が楽しいゲームです。

## 遊び方
1. 石を選びます
2. 割って結晶を取り出します
3. 結晶を集めます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'ことこと (@EKotobaMuseum)',
    developer_x: '@EKotobaMuseum',
    developer_website: 'https://geode-wari.pages.dev/',
    official_url: 'https://geode-wari.pages.dev/',
    x_url: 'https://x.com/EKotobaMuseum',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1569671367834-b472c15360f5?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 7. マルゴオリ
  {
    id: '7',
    title: 'マルゴオリ',
    slug: 'margori',
    description: '氷を削って丸い氷を作る',
    detail_description: `マルゴオリは、氷を削って丸い氷を作るシミュレーションゲームです。

## ゲームの内容
氷を削って、丸い氷を作るシミュレーションゲームです。

## 特徴
- シンプルな操作
- 癒やし系ゲーム
- 短時間で楽しめます

## おすすめポイント
氷を削る音と感触が癒やされるゲームです。

## 遊び方
1. 氷を選びます
2. 削って丸くしていきます
3. 丸い氷を作ります

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'ダンボーイ (@hitomise_com)',
    developer_x: '@hitomise_com',
    developer_website: 'https://flamelitt.com/games/marugori-ice-ball/',
    official_url: 'https://flamelitt.com/games/marugori-ice-ball/',
    x_url: 'https://x.com/hitomise_com',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1560402457-a947694a15cc?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 8. 鼻の角栓除去
  {
    id: '8',
    title: '鼻の角栓除去',
    slug: 'nose-blackhead-removal',
    description: '鼻の角栓を押し出して取る',
    detail_description: `鼻の角栓除去は、鼻の角栓を押し出して取るシミュレーションゲームです。

## ゲームの内容
鼻の角栓を押し出して取るシミュレーションゲームです。

## 特徴
- シンプルな操作
- スッキリ感がある
- 短時間で遊べます

## おすすめポイント
角栓を押し出す瞬間がスッキリするゲームです。

## 遊び方
1. 鼻の角栓を選びます
2. 押し出して取ります
3. すべて取り除きます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '大市こんにゃく (@oichi_konnyaku)',
    developer_x: '@oichi_konnyaku',
    developer_website: 'https://oichikonnyaku.com/',
    official_url: 'https://oichikonnyaku.com/hanakakusen/',
    x_url: 'https://x.com/oichi_konnyaku',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1556228578-0d85b6f3e18f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-03T00:00:00Z',
    related_games: [],
  },

  // 9. オタクディープ度診断
  {
    id: '9',
    title: 'オタクディープ度診断',
    slug: 'otaku-depth-diagnosis',
    description: '作品への知識からオタク度を診断',
    detail_description: `オタクディープ度診断は、作品への知識からオタク度を診断するゲームです。

## ゲームの内容
作品への知識から、あなたのオタク度を診断するゲームです。

## 特徴
- 診断ゲーム
- アニメ・ゲーム・漫画などの知識が問われる
- 短時間で遊べます

## おすすめポイント
自分のオタク度がどれくらいか、楽しく診断できます。

## 遊び方
1. ゲームを開始します
2. 質問に答えていきます
3. オタク度が表示されます

## 操作方法
マウスまたはタッチで選択肢を選びます。

## 制作者情報
制作者：不明`,
    developer: 'スギ茶 (@sugi_tea_sugi)',
    developer_x: '@sugi_tea_sugi',
    developer_website: 'https://otaku-deep.pages.dev/',
    official_url: 'https://otaku-deep.pages.dev/',
    x_url: 'https://x.com/sugi_tea_sugi',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1579444838249-17715173a89e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-06T00:00:00Z',
    related_games: [],
  },

  // 10. 最後のエレベーター
  {
    id: '10',
    title: '最後のエレベーター',
    slug: 'last-elevator',
    description: '人だけを乗せて怪物を避けるホラー',
    detail_description: `最後のエレベーターは、人だけを乗せて怪物を避けるホラーゲームです。

## ゲームの内容
人だけを乗せて、怪物を避けながらエレベーターを動かすホラーゲームです。

## 特徴
- ホラーゲーム
- 緊張感のある展開
- シンプルな操作

## おすすめポイント
怪物から逃げる緊張感が楽しめるホラーゲームです。

## 遊び方
1. エレベーターに人を乗せます
2. 怪物を避けながら動かします
3. 安全に目的地へ到達します

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'ひらこ (@hirakogames)',
    developer_x: '@hirakogames',
    developer_website: 'https://tesaguridesu.com/',
    official_url: 'https://tesaguridesu.com/games/fiftieth-floor/',
    x_url: 'https://x.com/hirakogames',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1588168977805-a2ed23d7cf7f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'ホラー',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-13T00:00:00Z',
    related_games: [],
  },

  // 11. プリンぷるん
  {
    id: '11',
    title: 'プリンぷるん',
    slug: 'pudding-puru-puru',
    description: 'プリンをつついたり伸ばしたりする',
    detail_description: `プリンぷるんは、プリンをつついたり伸ばしたりするシミュレーションゲームです。

## ゲームの内容
プリンをつついたり伸ばしたりして遊ぶシミュレーションゲームです。

## 特徴
- シンプルな操作
- 癒やし系ゲーム
- プリンの感触を楽しめます

## おすすめポイント
プリンをつつく感触が楽しいゲームです。

## 遊び方
1. プリンをつつきます
2. 伸ばして遊びます
3. プリンを楽しみます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'ふるかわけい',
    developer_x: '@furukawakeigame',
    developer_website: '',
    official_url: 'https://keifurukawafunnych.com/games/pudding-pururun/',
    x_url: 'https://x.com/furukawakeigame',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1563607162120-711e39b1866c?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 12. フィンガーパワー
  {
    id: '12',
    title: 'フィンガーパワー',
    slug: 'finger-power',
    description: 'スマホを叩いた衝撃を測定する',
    detail_description: `フィンガーパワーは、スマホを叩いた衝撃を測定するゲームです。

## ゲームの内容
スマホを叩いた衝撃を測定するゲームです。

## 特徴
- シンプルな操作
- 衝撃の強さを測定
- 友達と競える

## おすすめポイント
スマホを叩く衝撃がどれくらいか、楽しく測定できます。

## 遊び方
1. ゲームを開始します
2. スマホを叩きます
3. 衝撃の強さが表示されます

## 操作方法
タッチでスマホを叩きます。

## 制作者情報
制作者：不明`,
    developer: 'めも (@uimemocho)',
    developer_x: '@uimemocho',
    developer_website: '',
    official_url: 'https://uimemocho.github.io/apps/finger-power/',
    x_url: 'https://x.com/uimemocho',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1556656793-0277d826808f?w=800&auto=format&fit=crop',
    platform: ['スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-01T00:00:00Z',
    related_games: [],
  },

  // 13. にんげんなでなで
  {
    id: '13',
    title: 'にんげんなでなで',
    slug: 'human-pet-pet',
    description: '人をなでたり、おやつを与えたりする',
    detail_description: `にんげんなでなでは、人をなでたり、おやつを与えたりするシミュレーションゲームです。

## ゲームの内容
人をなでたり、おやつを与えたりするシミュレーションゲームです。

## 特徴
- シンプルな操作
- 癒やし系ゲーム
- 短時間で楽しめます

## おすすめポイント
人をなでる感触が楽しいゲームです。

## 遊び方
1. 人を選びます
2. なでたり、おやつを与えたりします
3. 人を楽しませます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'コツラボ (@baga_king0)',
    developer_x: '@baga_king0',
    developer_website: '',
    official_url: 'https://hito.hitorikoubou.com/',
    x_url: 'https://x.com/baga_king0',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1520716728881-8c2b8c8e3b7e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-01T00:00:00Z',
    related_games: [],
  },

  // 14. Aftershock
  {
    id: '14',
    title: 'Aftershock',
    slug: 'aftershock',
    description: '金庫を盗み、街を破壊する3Dアクション',
    detail_description: `Aftershockは、金庫を盗み、街を破壊する3Dアクションゲームです。

## ゲームの内容
金庫を盗み、街を破壊する3Dアクションゲームです。

## 特徴
- 3Dアクションゲーム
- 金庫を盗むスリル
- 街を破壊する快感

## おすすめポイント
街を破壊する快感が楽しめるアクションゲームです。

## 遊び方
1. 金庫を探します
2. 盗みます
3. 街を破壊します

## 操作方法
キーボードとマウスで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://spawn.co/@mattshumer/aftershock',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1577530879348-b1a139d1ecad?w=800&auto=format&fit=crop',
    platform: ['PC'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / マウス',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 15. スマホを置くゲーム
  {
    id: '15',
    title: 'スマホを置くゲーム',
    slug: 'smartphone-placing-game',
    description: 'スマホを放置すると森に動物が集まる',
    detail_description: `スマホを置くゲームは、スマホを放置すると森に動物が集まる放置ゲームです。

## ゲームの内容
スマホを置いて放置すると、森に動物が集まる放置ゲームです。

## 特徴
- 放置ゲーム
- 癒やし系
- 動物が集まる

## おすすめポイント
スマホを置いて放置するだけで、動物が集まるのが楽しめます。

## 遊び方
1. スマホを置きます
2. 放置します
3. 動物が集まるのを待ちます

## 操作方法
スマホを置くだけです。

## 制作者情報
制作者：不明`,
    developer: 'すのはら (@sunohara_kos)',
    developer_x: '@sunohara_kos',
    developer_website: '',
    official_url: 'https://putyourphonedown.kosukuma.com/',
    x_url: 'https://x.com/sunohara_kos',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1511707171634-6668f3e83a5e?w=800&auto=format&fit=crop',
    platform: ['スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'タッチ',
    genre: '放置・インクリメンタル',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-06T00:00:00Z',
    related_games: [],
  },

  // 16. パワーオセロ3D
  {
    id: '16',
    title: 'パワーオセロ3D',
    slug: 'power-othello-3d',
    description: '石の衝撃で周囲の石も返す3Dオセロ',
    detail_description: `パワーオセロ3Dは、石の衝撃で周囲の石も返す3Dオセロゲームです。

## ゲームの内容
石の衝撃で周囲の石も返す3Dオセロゲームです。

## 特徴
- 3Dオセロ
- 石の衝撃で周囲の石も返る
- 対戦相手と遊べます

## おすすめポイント
石の衝撃で周囲の石も返る、新感覚のオセロです。

## 遊び方
1. 石を置きます
2. 衝撃で周囲の石も返ります
3. 相手より多くの石を取ります

## 操作方法
マウスまたはタッチで石を置きます。

## 制作者情報
制作者：不明`,
    developer: 'トドネロ (@x282665)',
    developer_x: '@x282665',
    developer_website: '',
    official_url: 'https://x282665.com/games/power-othello-3d/',
    x_url: 'https://x.com/x282665',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ボード・カード',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 17. 予測変換
  {
    id: '17',
    title: '予測変換',
    slug: 'predictive-conversion',
    description: '予測変換だけで母親に返事をするホラー',
    detail_description: `予測変換は、予測変換だけで母親に返事をするホラーゲームです。

## ゲームの内容
予測変換だけで母親に返事をするホラーゲームです。

## 特徴
- ホラーゲーム
- 予測変換を使う
- 緊張感のある展開

## おすすめポイント
予測変換を使って母親に返事をする、不思議なホラーゲームです。

## 遊び方
1. ゲームを開始します
2. 予測変換を使って返事をします
3. 母親とやり取りします

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://frontiergames.jp/games/yosoku/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1595825438623-70f1e752937d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-03T00:00:00Z',
    related_games: [],
  },

  // 18. 龍のヒゲ ∞
  {
    id: '18',
    title: '龍のヒゲ ∞',
    slug: 'dragon-beard-infinity',
    description: '飴細工を伸ばして細くしていく',
    detail_description: `龍のヒゲ ∞は、飴細工を伸ばして細くしていくシミュレーションゲームです。

## ゲームの内容
飴細工を伸ばして細くしていくシミュレーションゲームです。

## 特徴
- シンプルな操作
- 飴細工を伸ばす感触
- 短時間で遊べます

## おすすめポイント
飴細工を伸ばす感触が楽しいゲームです。

## 遊び方
1. 飴細工を選びます
2. 伸ばして細くしていきます
3. 細い飴細工を作ります

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1593045166298-8c0b563f8086?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 19. 個性診断 3D
  {
    id: '19',
    title: '個性診断 3D',
    slug: 'personality-diagnosis-3d',
    description: '名前から個性と強さを3D診断',
    detail_description: `個性診断 3Dは、名前から個性と強さを3D診断するゲームです。

## ゲームの内容
名前から個性と強さを3D診断するゲームです。

## 特徴
- 診断ゲーム
- 3D表示
- 短時間で遊べます

## おすすめポイント
自分の個性と強さが3Dで診断されるゲームです。

## 遊び方
1. 名前を入力します
2. 診断が開始されます
3. 個性と強さが表示されます

## 操作方法
キーボードまたはタッチで名前を入力します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 20. 流しマッチョメン Professional
  {
    id: '20',
    title: '流しマッチョメン Professional',
    slug: 'nagashi-macho-men-professional',
    description: '流れてくるマッチョを箸でつかむ',
    detail_description: `流しマッチョメン Professionalは、流れてくるマッチョを箸でつかむゲームです。

## ゲームの内容
流れてくるマッチョを箸でつかむゲームです。

## 特徴
- アクションゲーム
- マッチョを箸でつかむ
- シンプルな操作

## おすすめポイント
マッチョを箸でつかむ、不思議で面白いゲームです。

## 遊び方
1. ゲームを開始します
2. 流れてくるマッチョを箸でつかみます
3. たくさんつかみます

## 操作方法
マウスまたはタッチで箸を操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 21. アメナゾリ
  {
    id: '21',
    title: 'アメナゾリ',
    slug: 'ame-nazori',
    description: '飴を一筆書きでなぞる',
    detail_description: `アメナゾリは、飴を一筆書きでなぞるゲームです。

## ゲームの内容
飴を一筆書きでなぞるゲームです。

## 特徴
- シンプルな操作
- 飴をなぞる感触
- 短時間で遊べます

## おすすめポイント
飴をなぞる感触が楽しいゲームです。

## 遊び方
1. 飴を選びます
2. 一筆書きでなぞります
3. 飴を完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596620106519-98855b2d3da6?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 22. 残り1%
  {
    id: '22',
    title: '残り1%',
    slug: 'remaining-1-percent',
    description: '電池切れ前にLINEを返す',
    detail_description: `残り1%は、電池切れ前にLINEを返すゲームです。

## ゲームの内容
電池切れ前にLINEを返すゲームです。

## 特徴
- シンプルな操作
- 緊張感のある展開
- 短時間で遊べます

## おすすめポイント
電池切れ前にLINEを返す、緊張感のあるゲームです。

## 遊び方
1. ゲームを開始します
2. 電池切れ前にLINEを返します
3. 成功します

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop',
    platform: ['スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 23. 白線を歩く
  {
    id: '23',
    title: '白線を歩く',
    slug: 'walking-on-white-line',
    description: '白線の上だけを歩いて帰宅する',
    detail_description: `白線を歩くは、白線の上だけを歩いて帰宅するゲームです。

## ゲームの内容
白線の上だけを歩いて帰宅するゲームです。

## 特徴
- シンプルな操作
- 白線の上だけを歩く
- 短時間で遊べます

## おすすめポイント
白線の上だけを歩く、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. 白線の上だけを歩きます
3. 帰宅します

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 24. マキワリ
  {
    id: '24',
    title: 'マキワリ',
    slug: 'makiewari',
    description: '回転する斧で薪を割る',
    detail_description: `マキワリは、回転する斧で薪を割るゲームです。

## ゲームの内容
回転する斧で薪を割るゲームです。

## 特徴
- シンプルな操作
- 薪を割る快感
- 短時間で遊べます

## おすすめポイント
斧で薪を割る感触が楽しいゲームです。

## 遊び方
1. 斧を回転させます
2. 薪を割ります
3. 薪をたくさん割ります

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1590478820382-fa8b7d4946b7?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 25. ミルフィーユのフィルムをはがすゲーム
  {
    id: '25',
    title: 'ミルフィーユのフィルムをはがすゲーム',
    slug: 'mille-feuille-film-removal',
    description: '崩さずに包装フィルムをはがす',
    detail_description: `ミルフィーユのフィルムをはがすゲームは、崩さずに包装フィルムをはがすゲームです。

## ゲームの内容
崩さずに包装フィルムをはがすゲームです。

## 特徴
- シンプルな操作
- フィルムをはがす感触
- 短時間で遊べます

## おすすめポイント
包装フィルムをはがす感触が楽しいゲームです。

## 遊び方
1. フィルムを選びます
2. はがしていきます
3. 崩さずにはがします

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 26. クチブエ
  {
    id: '26',
    title: 'クチブエ',
    slug: 'kuchibue',
    description: '口笛でハッピーバースデーを吹く',
    detail_description: `クチブエは、口笛でハッピーバースデーを吹くゲームです。

## ゲームの内容
口笛でハッピーバースデーを吹くゲームです。

## 特徴
- シンプルな操作
- 口笛で演奏
- 短時間で遊べます

## おすすめポイント
口笛でハッピーバースデーを吹く、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. 口笛でハッピーバースデーを吹きます
3. 曲を完成させます

## 操作方法
マイクまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1559247413-d3517bb994b8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マイク / タッチ',
    genre: '音楽・リズム',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 27. ツヅキガキ
  {
    id: '27',
    title: 'ツヅキガキ',
    slug: 'tsuzukigaki',
    description: '絵を描き足してAIに当ててもらう',
    detail_description: `ツヅキガキは、絵を描き足してAIに当ててもらうゲームです。

## ゲームの内容
絵を描き足してAIに当ててもらうゲームです。

## 特徴
- シンプルな操作
- AIとやり取り
- 創造性を刺激する

## おすすめポイント
絵を描き足してAIに当ててもらう、新感覚のゲームです。

## 遊び方
1. 絵を描き始めます
2. 絵を描き足します
3. AIが当てます

## 操作方法
マウスまたはタッチで絵を描きます。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 28. 博士の試薬棚
  {
    id: '28',
    title: '博士の試薬棚',
    slug: 'doctors-chemical-shelf',
    description: '試薬の性質から中身を推理する',
    detail_description: `博士の試薬棚は、試薬の性質から中身を推理するゲームです。

## ゲームの内容
試薬の性質から中身を推理するゲームです。

## 特徴
- 謎解きゲーム
- 推理が楽しめる
- シンプルな操作

## おすすめポイント
試薬の性質から中身を推理する、知的なゲームです。

## 遊び方
1. 試薬を選びます
2. 性質を調べます
3. 中身を推理します

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1558706138-5fd6c830ec4d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 29. 突入30秒
  {
    id: '29',
    title: '突入30秒',
    slug: 'rush-30-seconds',
    description: '廊下を進みながら的を撃つ',
    detail_description: `突入30秒は、廊下を進みながら的を撃つゲームです。

## ゲームの内容
廊下を進みながら的を撃つゲームです。

## 特徴
- アクションゲーム
- 的を撃つ
- 30秒の制限時間

## おすすめポイント
廊下を進みながら的を撃つ、スピード感のあるゲームです。

## 遊び方
1. ゲームを開始します
2. 廊下を進みながら的を撃ちます
3. 30秒で何本撃てるか競います

## 操作方法
キーボードとマウスで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1558981792-d95712e66d36?w=800&auto=format&fit=crop',
    platform: ['PC'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / マウス',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 30. 砂漠に落としたコンタクト
  {
    id: '30',
    title: '砂漠に落としたコンタクト',
    slug: 'contact-lens-in-desert',
    description: '砂の中からコンタクトを探す',
    detail_description: `砂漠に落としたコンタクトは、砂の中からコンタクトを探すゲームです。

## ゲームの内容
砂の中からコンタクトを探すゲームです。

## 特徴
- シンプルな操作
- コンタクトを探す
- 短時間で遊べます

## おすすめポイント
砂の中からコンタクトを探す、集中力がいるゲームです。

## 遊び方
1. ゲームを開始します
2. 砂の中からコンタクトを探します
3. 見つけます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1527984466453-58535f2f34fa?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 31. ホリヤッコ
  {
    id: '31',
    title: 'ホリヤッコ',
    slug: 'horiyakko',
    description: '冷奴を掘ってしょうゆをためる',
    detail_description: `ホリヤッコは、冷奴を掘ってしょうゆをためるゲームです。

## ゲームの内容
冷奴を掘ってしょうゆをためるゲームです。

## 特徴
- シンプルな操作
- 冷奴を掘る
- 短時間で遊べます

## おすすめポイント
冷奴を掘ってしょうゆをためる、不思議なゲームです。

## 遊び方
1. 冷奴を掘ります
2. しょうゆをためます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 32. 巨人、壁を蹴るのがへた
  {
    id: '32',
    title: '巨人、壁を蹴るのがへた',
    slug: 'giant-bad-at-kicking-wall',
    description: '巨人になって壁を蹴り破る',
    detail_description: `巨人、壁を蹴るのがへたは、巨人になって壁を蹴り破るゲームです。

## ゲームの内容
巨人になって壁を蹴り破るゲームです。

## 特徴
- シンプルな操作
- 壁を蹴る快感
- 短時間で遊べます

## おすすめポイント
巨人になって壁を蹴り破る、爽快なゲームです。

## 遊び方
1. ゲームを開始します
2. 壁を蹴ります
3. 壁を破壊します

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 33. 自販機、ぶん投げ。
  {
    id: '33',
    title: '自販機、ぶん投げ。',
    slug: 'vending-machine-throw',
    description: '自販機を投げて回転数を競う',
    detail_description: `自販機、ぶん投げ。は、自販機を投げて回転数を競うゲームです。

## ゲームの内容
自販機を投げて回転数を競うゲームです。

## 特徴
- シンプルな操作
- 自販機を投げる
- 回転数を競う

## おすすめポイント
自販機を投げて回転数を競う、不思議なゲームです。

## 遊び方
1. 自販機を選びます
2. 投げます
3. 回転数を競います

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1555072783-90408ec0e408?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 34. あなたの年齢を当てます
  {
    id: '34',
    title: 'あなたの年齢を当てます',
    slug: 'age-guess-kepi',
    description: '流行の記憶から年齢を推測',
    detail_description: `あなたの年齢を当てますは、流行の記憶から年齢を推測する診断ゲームです。

## ゲームの内容
流行の記憶から年齢を推測する診断ゲームです。

## 特徴
- ログイン・会員登録不要で、誰でもすぐに遊べます
- スマートフォン・PCのブラウザで最後まで無料で遊べます
- 約3〜5分で診断が完了します
- 12〜45問の質問に答えていきます

## おすすめポイント
流行の記憶から、自分の年齢が当たるかどうか、ドキドキしながら楽しめます。

## 遊び方
1. ゲームを開始します
2. 質問に答えていきます
3. 最後に年齢が当てられます
4. 結果はX（旧Twitter）でシェアできます

## 操作方法
マウスまたはタッチで選択肢を選びます。

## 制作者情報
制作者：けぴ（欠品ちゃんネル）(@kepikepi_X)
KEPIGAME（https://kepigame.com/）で公開中です。`,
    developer: 'けぴ（欠品ちゃんネル）',
    developer_x: '@kepikepi_X',
    developer_website: 'https://kepigame.com/',
    official_url: 'https://kepigame.com/games/nenrei.html',
    x_url: 'https://x.com/kepikepi_X',
    x_post_url: 'https://x.com/kepikepi_X/status/2128807023730917389',
    thumbnail_url: 'https://images.unsplash.com/photo-1531483156647-6281505114df?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [
      { title: '遊んだゲームで年齢がバレる！？', slug: 'age-guess-game', genre: '謎解き' },
    ],
  },

  // 35. アイメイクシミュレーター
  {
    id: '35',
    title: 'アイメイクシミュレーター',
    slug: 'eye-makeup-simulator',
    description: '顔にアイメイクを施す',
    detail_description: `アイメイクシミュレーターは、顔にアイメイクを施すシミュレーションゲームです。

## ゲームの内容
顔にアイメイクを施すシミュレーションゲームです。

## 特徴
- シンプルな操作
- アイメイクを施す
- 短時間で遊べます

## おすすめポイント
アイメイクを施す感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. アイメイクを施します
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596463603197-529c6c6f6d41?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 36. 埋没毛ほじほじ
  {
    id: '36',
    title: '埋没毛ほじほじ',
    slug: 'ingrown-hair-picking',
    description: '埋没毛を取り除く',
    detail_description: `埋没毛ほじほじは、埋没毛を取り除くゲームです。

## ゲームの内容
埋没毛を取り除くゲームです。

## 特徴
- シンプルな操作
- 埋没毛を取り除く
- 短時間で遊べます

## おすすめポイント
埋没毛を取り除く感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 埋没毛を取り除きます
3. すべて取り除きます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1556228578-0d85b6f3e18f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 37. 3D彫刻シミュレーター
  {
    id: '37',
    title: '3D彫刻シミュレーター',
    slug: '3d-sculpting-simulator',
    description: '石を彫って指定の形を作る',
    detail_description: `3D彫刻シミュレーターは、石を彫って指定の形を作るゲームです。

## ゲームの内容
石を彫って指定の形を作るゲームです。

## 特徴
- シンプルな操作
- 石を彫る感触
- 短時間で遊べます

## おすすめポイント
石を彫って形を作る感触が楽しいゲームです。

## 遊び方
1. 石を選びます
2. 彫っていきます
3. 指定の形を作ります

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1569671367834-b472c15360f5?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 38. フンおとし
  {
    id: '38',
    title: 'フンおとし',
    slug: 'poop-drop',
    description: '鳥のフンを人に当てる',
    detail_description: `フンおとしは、鳥のフンを人に当てるゲームです。

## ゲームの内容
鳥のフンを人に当てるゲームです。

## 特徴
- シンプルな操作
- フンを当てる
- 短時間で遊べます

## おすすめポイント
鳥のフンを人に当てる、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. フンを狙います
3. 人に当てます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1543754760-12f7e08673b4?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 39. PLATE PANIC
  {
    id: '39',
    title: 'PLATE PANIC',
    slug: 'plate-panic',
    description: '25kgプレートになって逃げる',
    detail_description: `PLATE PANICは、25kgプレートになって逃げるゲームです。

## ゲームの内容
25kgプレートになって逃げるゲームです。

## 特徴
- アクションゲーム
- プレートになって逃げる
- 短時間で遊べます

## おすすめポイント
25kgプレートになって逃げる、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. プレートになります
3. 逃げ切ります

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1579457432853-4bb6d903b20e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 40. 鍵を開けろ！
  {
    id: '40',
    title: '鍵を開けろ！',
    slug: 'unlock-the-key',
    description: '30本の鍵から正解を選ぶ',
    detail_description: `鍵を開けろ！は、30本の鍵から正解を選ぶゲームです。

## ゲームの内容
30本の鍵から正解を選ぶゲームです。

## 特徴
- シンプルな操作
- 鍵を選ぶ
- 短時間で遊べます

## おすすめポイント
30本の鍵から正解を選ぶ、推理ゲームです。

## 遊び方
1. ゲームを開始します
2. 鍵を選びます
3. 正解を当てます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 41. スイスギ
  {
    id: '41',
    title: 'スイスギ',
    slug: 'suisugi',
    description: '蚊になって血を吸い逃げ切る',
    detail_description: `スイスギは、蚊になって血を吸い逃げ切るゲームです。

## ゲームの内容
蚊になって血を吸い逃げ切るゲームです。

## 特徴
- アクションゲーム
- 蚊になって血を吸う
- 逃げ切る快感

## おすすめポイント
蚊になって血を吸い逃げ切る、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. 蚊になります
3. 血を吸って逃げ切ります

## 操作方法
キーボードまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 42. スナイパーキューピット3D
  {
    id: '42',
    title: 'スナイパーキューピット3D',
    slug: 'sniper-cupid-3d',
    description: '人混みから対象を探して射抜く',
    detail_description: `スナイパーキューピット3Dは、人混みから対象を探して射抜くゲームです。

## ゲームの内容
人混みから対象を探して射抜くゲームです。

## 特徴
- アクションゲーム
- 対象を探す
- 射抜く快感

## おすすめポイント
人混みから対象を探して射抜く、緊張感のあるゲームです。

## 遊び方
1. ゲームを開始します
2. 対象を探します
3. 射抜きます

## 操作方法
キーボードとマウスで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / マウス',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 43. ハナフデ
  {
    id: '43',
    title: 'ハナフデ',
    slug: 'hana-fude',
    description: '象の鼻で筆を持ち絵を描く',
    detail_description: `ハナフデは、象の鼻で筆を持ち絵を描くゲームです。

## ゲームの内容
象の鼻で筆を持ち絵を描くゲームです。

## 特徴
- シンプルな操作
- 象の鼻で筆を持つ
- 絵を描く

## おすすめポイント
象の鼻で筆を持ち絵を描く、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. 象の鼻で筆を持ちます
3. 絵を描きます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '音楽・リズム',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 44. NAND2RISCV
  {
    id: '44',
    title: 'NAND2RISCV',
    slug: 'nand2riscv',
    description: '回路を組んでCPUを完成させる',
    detail_description: `NAND2RISCVは、回路を組んでCPUを完成させるゲームです。

## ゲームの内容
回路を組んでCPUを完成させるゲームです。

## 特徴
- シミュレーションゲーム
- 回路を組む
- CPUを完成させる

## おすすめポイント
回路を組んでCPUを完成させる、知的なゲームです。

## 遊び方
1. ゲームを開始します
2. 回路を組みます
3. CPUを完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 45. 描いた幽波紋でラッシュするゲーム
  {
    id: '45',
    title: '描いた幽波紋でラッシュするゲーム',
    slug: 'drawing-hadouken-rush',
    description: '描いたキャラで連打攻撃',
    detail_description: `描いた幽波紋でラッシュするゲームは、描いたキャラで連打攻撃するゲームです。

## ゲームの内容
描いたキャラで連打攻撃するゲームです。

## 特徴
- アクションゲーム
- キャラを描く
- 連打攻撃

## おすすめポイント
描いたキャラで連打攻撃する、新感覚のゲームです。

## 遊び方
1. ゲームを開始します
2. キャラを描きます
3. 連打攻撃します

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 46. 釣れ！金塊を！
  {
    id: '46',
    title: '釣れ！金塊を！',
    slug: 'catch-gold-bar',
    description: '水中の金塊を釣り上げる',
    detail_description: `釣れ！金塊を！は、水中の金塊を釣り上げるゲームです。

## ゲームの内容
水中の金塊を釣り上げるゲームです。

## 特徴
- シンプルな操作
- 金塊を釣る
- 短時間で遊べます

## おすすめポイント
水中の金塊を釣り上げる、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. 金塊を釣り上げます
3. たくさん釣り上げます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 47. ハンドレットミラー
  {
    id: '47',
    title: 'ハンドレットミラー',
    slug: 'hand-mirror',
    description: '鏡で光を反射させるパズル',
    detail_description: `ハンドレットミラーは、鏡で光を反射させるパズルゲームです。

## ゲームの内容
鏡で光を反射させるパズルゲームです。

## 特徴
- シンプルな操作
- 鏡で光を反射
- 短時間で遊べます

## おすすめポイント
鏡で光を反射させる、知的なゲームです。

## 遊び方
1. ゲームを開始します
2. 鏡を動かします
3. 光を反射させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 48. チャバシラ
  {
    id: '48',
    title: 'チャバシラ',
    slug: 'chabasira',
    description: '湯のみを揺らして茶柱を立てる',
    detail_description: `チャバシラは、湯のみを揺らして茶柱を立てるゲームです。

## ゲームの内容
湯のみを揺らして茶柱を立てるゲームです。

## 特徴
- シンプルな操作
- 湯のみを揺らす
- 短時間で遊べます

## おすすめポイント
湯のみを揺らして茶柱を立てる、不思議なゲームです。

## 遊び方
1. ゲームを開始します
2. 湯のみを揺らします
3. 茶柱を立てます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1554076033-d1ca38d7ae56?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-23T00:00:00Z',
    related_games: [],
  },

  // 49. 名画のおなおし屋
  {
    id: '49',
    title: '名画のおなおし屋',
    slug: 'meiga-onoya',
    description: '名画を修復するパズルゲーム',
    detail_description: `名画のおなおし屋は、名画を修復するパズルゲームです。

## ゲームの内容
名画を修復するパズルゲームです。

## 特徴
- シンプルな操作
- 名画を修復する
- 短時間で遊べます

## おすすめポイント
名画を修復する感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 名画を修復します
3. 名画を完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://unboring-studio.com/',
    official_url: 'https://unboring-studio.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1578321272360-b52e19c67d43?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 50. インターネットおおきなかぶ
  {
    id: '50',
    title: 'インターネットおおきなかぶ',
    slug: 'internet-ookina-kabu',
    description: 'インターネットで大きなかぶを引き抜くゲーム',
    detail_description: `インターネットおおきなかぶは、インターネットで大きなかぶを引き抜くゲームです。

## ゲームの内容
インターネットで大きなかぶを引き抜くゲームです。

## 特徴
- シンプルな操作
- 大きなかぶを引き抜く
- 短時間で遊べます

## おすすめポイント
大きなかぶを引き抜く感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 大きなかぶを引き抜きます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://zounoashi.com/',
    official_url: 'https://zounoashi.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1543172013-c06c5d26624d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 51. 書道シミュレーター3D
  {
    id: '51',
    title: '書道シミュレーター3D',
    slug: 'shodo-simulator-3d',
    description: '書道をシミュレーションするゲーム',
    detail_description: `書道シミュレーター3Dは、書道をシミュレーションするゲームです。

## ゲームの内容
書道をシミュレーションするゲームです。

## 特徴
- シンプルな操作
- 書道を体験できる
- 短時間で遊べます

## おすすめポイント
書道を体験できる感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 筆を運びます
3. 文字を書きます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://x282665.com/',
    official_url: 'https://x282665.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 52. 一息で何歳まで
  {
    id: '52',
    title: '一息で何歳まで',
    slug: 'ikiki-de-nansai-made',
    description: '一息で何歳まで推測するゲーム',
    detail_description: `一息で何歳までは、一息で何歳まで推測するゲームです。

## ゲームの内容
一息で何歳まで推測するゲームです。

## 特徴
- シンプルな操作
- 年齢を推測する
- 短時間で遊べます

## おすすめポイント
年齢を推測する感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 年齢を推測します
3. 結果を確認します

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://one-breath.pages.dev/',
    official_url: 'https://one-breath.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 53. あなたの指は何よりも大切です
  {
    id: '53',
    title: 'あなたの指は何よりも大切です',
    slug: 'anatono-yubi-wa-nanimorimo-taisetsu-desu',
    description: '指を大切にするゲーム',
    detail_description: `あなたの指は何よりも大切ですは、指を大切にするゲームです。

## ゲームの内容
指を大切にするゲームです。

## 特徴
- シンプルな操作
- 指を大切にする
- 短時間で遊べます

## おすすめポイント
指を大切にする感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 指を大切にします
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://unityroom.com/',
    official_url: 'https://unityroom.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1559757175-5727aba48279?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 54. スワイプで加速する牛
  {
    id: '54',
    title: 'スワイプで加速する牛',
    slug: 'swipe-accelerating-cow',
    description: 'スワイプで牛を加速させるゲーム',
    detail_description: `スワイプで加速する牛は、スワイプで牛を加速させるゲームです。

## ゲームの内容
スワイプで牛を加速させるゲームです。

## 特徴
- シンプルな操作
- 牛を加速させる
- 短時間で遊べます

## おすすめポイント
牛を加速させる感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. スワイプで牛を加速させます
3. 牛を走らせます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://www.zounoashi.com/',
    official_url: 'https://www.zounoashi.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1552005657-c77d77e98734?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 55. 情報量ダービー
  {
    id: '55',
    title: '情報量ダービー',
    slug: 'johoryo-darby',
    description: '情報量を競うゲーム',
    detail_description: `情報量ダービーは、情報量を競うゲームです。

## ゲームの内容
情報量を競うゲームです。

## 特徴
- シンプルな操作
- 情報量を競う
- 短時間で遊べます

## おすすめポイント
情報量を競う感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 情報量を競います
3. 結果を確認します

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://www.zounoashi.com/',
    official_url: 'https://www.zounoashi.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 56. トルコアイス3D
  {
    id: '56',
    title: 'トルコアイス3D',
    slug: 'turkish-ice-cream-3d',
    description: 'トルコアイスを作るゲーム',
    detail_description: `トルコアイス3Dは、トルコアイスを作るゲームです。

## ゲームの内容
トルコアイスを作るゲームです。

## 特徴
- シンプルな操作
- トルコアイスを作る
- 短時間で遊べます

## おすすめポイント
トルコアイスを作る感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. トルコアイスを作ります
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://x282665.com/',
    official_url: 'https://x282665.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1596620106519-98855b2d3da6?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 57. 人生のレールから外れないようにするゲーム
  {
    id: '57',
    title: '人生のレールから外れないようにするゲーム',
    slug: 'jinsei-no-reeru',
    description: 'レールから外れないようにするゲーム',
    detail_description: `人生のレールから外れないようにするゲームは、人生のレールから外れないようにするゲームです。

## ゲームの内容
人生のレールから外れないようにするゲームです。

## 特徴
- シンプルな操作
- レールから外れない
- 短時間で遊べます

## おすすめポイント
レールから外れない感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. レールから外れないようにします
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://kskdazegames.com/',
    official_url: 'https://kskdazegames.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 58. たこ焼き日和
  {
    id: '58',
    title: 'たこ焼き日和',
    slug: 'takoyaki-hiyori',
    description: 'たこ焼きを作るゲーム',
    detail_description: `たこ焼き日和は、たこ焼きを作るゲームです。

## ゲームの内容
たこ焼きを作るゲームです。

## 特徴
- シンプルな操作
- たこ焼きを作る
- 短時間で遊べます

## おすすめポイント
たこ焼きを作る感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. たこ焼きを作ります
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://aoparker-games.pages.dev/',
    official_url: 'https://aoparker-games.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1561290517-d07644c6808f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 59. 都道府県ゲーム
  {
    id: '59',
    title: '都道府県ゲーム',
    slug: 'todofuken-game',
    description: '都道府県を当てるゲーム',
    detail_description: `都道府県ゲームは、都道府県を当てるゲームです。

## ゲームの内容
都道府県を当てるゲームです。

## 特徴
- シンプルな操作
- 都道府県を当てる
- 短時間で遊べます

## おすすめポイント
都道府県を当てる感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 都道府県を当てます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1568745526177-8d78a0369cec?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 60. 地下通路
  {
    id: '60',
    title: '地下通路',
    slug: 'chikadotsuro',
    description: '地下通路を進むゲーム',
    detail_description: `地下通路は、地下通路を進むゲームです。

## ゲームの内容
地下通路を進むゲームです。

## 特徴
- シンプルな操作
- 地下通路を進む
- 短時間で遊べます

## おすすめポイント
地下通路を進む感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 地下通路を進みます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1561041935-8c7c7d7e7f34?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 61. 8236分の1
  {
    id: '61',
    title: '8236分の1',
    slug: '8236bunnoichi',
    description: '8236分の1を当てるゲーム',
    detail_description: `8236分の1は、8236分の1を当てるゲームです。

## ゲームの内容
8236分の1を当てるゲームです。

## 特徴
- シンプルな操作
- 8236分の1を当てる
- 短時間で遊べます

## おすすめポイント
8236分の1を当てる感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 8236分の1を当てます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 62. ひと筆ハンマー
  {
    id: '62',
    title: 'ひと筆ハンマー',
    slug: 'hitofude-hammer',
    description: '一筆でハンマーを描くゲーム',
    detail_description: `ひと筆ハンマーは、一筆でハンマーを描くゲームです。

## ゲームの内容
一筆でハンマーを描くゲームです。

## 特徴
- シンプルな操作
- ハンマーを描く
- 短時間で遊べます

## おすすめポイント
ハンマーを描く感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. ハンマーを描きます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1589827318444-4ed6668f2f59?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 63. 多数派にならないと死ぬゲーム
  {
    id: '63',
    title: '多数派にならないと死ぬゲーム',
    slug: 'tasusuharo-ni-naranai-to-shinu-game',
    description: '多数派にならないと死ぬゲーム',
    detail_description: `多数派にならないと死ぬゲームは、多数派にならないと死ぬゲームです。

## ゲームの内容
多数派にならないと死ぬゲームです。

## 特徴
- シンプルな操作
- 多数派にならない
- 短時間で遊べます

## おすすめポイント
多数派にならない感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 多数派にならないようにします
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 64. ジャンプスケアトレーナー
  {
    id: '64',
    title: 'ジャンプスケアトレーナー',
    slug: 'jump-scare-trainer',
    description: 'ジャンプスケアに慣れるゲーム',
    detail_description: `ジャンプスケアトレーナーは、ジャンプスケアに慣れるゲームです。

## ゲームの内容
ジャンプスケアに慣れるゲームです。

## 特徴
- シンプルな操作
- ジャンプスケアに慣れる
- 短時間で遊べます

## おすすめポイント
ジャンプスケアに慣れる感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. ジャンプスケアに慣れます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1592194602672-81cb46085844?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ホラー',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 65. 球審ジャッジ
  {
    id: '65',
    title: '球審ジャッジ',
    slug: 'kyushin-judge',
    description: '球審として球をジャッジするゲーム',
    detail_description: `球審ジャッジは、球審として球をジャッジするゲームです。

## ゲームの内容
球審として球をジャッジするゲームです。

## 特徴
- シンプルな操作
- 球審を体験する
- 短時間で遊べます

## おすすめポイント
球審として球をジャッジする感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 球をジャッジします
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1539737861411-7a2a17e00fd7?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 66. なかよしケーキシミュレーター
  {
    id: '66',
    title: 'なかよしケーキシミュレーター',
    slug: 'nakayoshi-cake-simulator',
    description: 'ケーキを作るゲーム',
    detail_description: `なかよしケーキシミュレーターは、ケーキを作るゲームです。

## ゲームの内容
ケーキを作るゲームです。

## 特徴
- シンプルな操作
- ケーキを作る
- 短時間で遊べます

## おすすめポイント
ケーキを作る感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. ケーキを作ります
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 67. オムライスシミュレーター
  {
    id: '67',
    title: 'オムライスシミュレーター',
    slug: 'omurice-simulator',
    description: 'オムライスを作るゲーム',
    detail_description: `オムライスシミュレーターは、オムライスを作るゲームです。

## ゲームの内容
オムライスを作るゲームです。

## 特徴
- シンプルな操作
- オムライスを作る
- 短時間で遊べます

## おすすめポイント
オムライスを作る感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. オムライスを作ります
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1588240037826-5edb48daeb27?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 68. ブランコマスター
  {
    id: '68',
    title: 'ブランコマスター',
    slug: 'buranko-master',
    description: 'ブランコを遊ぶゲーム',
    detail_description: `ブランコマスターは、ブランコを遊ぶゲームです。

## ゲームの内容
ブランコを遊ぶゲームです。

## 特徴
- シンプルな操作
- ブランコを遊ぶ
- 短時間で遊べます

## おすすめポイント
ブランコを遊ぶ感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. ブランコを遊びます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1527826984692-9febf3143e9f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 69. 炎上シミュレーター
  {
    id: '69',
    title: '炎上シミュレーター',
    slug: 'enjo-simulator',
    description: '炎上をシミュレーションするゲーム',
    detail_description: `炎上シミュレーターは、炎上をシミュレーションするゲームです。

## ゲームの内容
炎上をシミュレーションするゲームです。

## 特徴
- シンプルな操作
- 炎上をシミュレーション
- 短時間で遊べます

## おすすめポイント
炎上をシミュレーションする感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 炎上をシミュレーションします
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1577530879348-b1a139d1ecad?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 70. 全国9000駅 靴とばし
  {
    id: '70',
    title: '全国9000駅 靴とばし',
    slug: 'zenkoku-9000-eki-kutsu-tobashi',
    description: '靴をとばすゲーム',
    detail_description: `全国9000駅 靴とばしは、靴をとばすゲームです。

## ゲームの内容
靴をとばすゲームです。

## 特徴
- シンプルな操作
- 靴をとばす
- 短時間で遊べます

## おすすめポイント
靴をとばす感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 靴をとばします
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1543172013-c06c5d26624d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 71. TKG道
  {
    id: '71',
    title: 'TKG道',
    slug: 'tkg-do',
    description: 'TKGを作るゲーム',
    detail_description: `TKG道は、TKGを作るゲームです。

## ゲームの内容
TKGを作るゲームです。

## 特徴
- シンプルな操作
- TKGを作る
- 短時間で遊べます

## おすすめポイント
TKGを作る感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. TKGを作ります
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1525352457866-9febf3143e9f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 72. あっというまに
  {
    id: '72',
    title: 'あっというまに',
    slug: 'attoiuma-ni',
    description: 'あっという間に遊ぶゲーム',
    detail_description: `あっというまには、あっという間に遊ぶゲームです。

## ゲームの内容
あっという間に遊ぶゲームです。

## 特徴
- シンプルな操作
- あっという間に遊ぶ
- 短時間で遊べます

## おすすめポイント
あっという間に遊ぶ感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. あっという間に遊びます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://game.hap.ne.jp/',
    official_url: 'https://game.hap.ne.jp/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1541669728947-b749719a80e3?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ネタ・バカゲー',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 73. 県境王
  {
    id: '73',
    title: '県境王',
    slug: 'kenkyo-oh',
    description: '県境を当てるゲーム',
    detail_description: `県境王は、県境を当てるゲームです。

## ゲームの内容
県境を当てるゲームです。

## 特徴
- シンプルな操作
- 県境を当てる
- 短時間で遊べます

## おすすめポイント
県境を当てる感触が楽しいゲームです。

## 遊び方
1. ゲームを開始します
2. 県境を当てます
3. 完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: 'https://kskdazegames.com/',
    official_url: 'https://kskdazegames.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1589829545856-d17b58f1a37c?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 74. Starry Nightrider
  {
    id: '74',
    title: 'Starry Nightrider',
    slug: 'starry-nightrider',
    description: 'ゴッホの「星月夜」の中を走る3Dゲーム',
    detail_description: `Starry Nightriderは、ゴッホの「星月夜」の中を走る3Dゲーム

## ゲームの内容
ゴッホの「星月夜」の中を走る3Dゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://starrynightrider.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 75. タトゥースタジオ
  {
    id: '75',
    title: 'タトゥースタジオ',
    slug: 'tatoo-studio',
    description: '3Dの腕にお題の絵を彫る',
    detail_description: `タトゥースタジオは、3Dの腕にお題の絵を彫る。

## ゲームの内容
3Dの腕にお題の絵を彫る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://sirobeta.pages.dev/games/tatoo/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1554077081-6f8d03399503?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 76. マグロ解体RTA
  {
    id: '76',
    title: 'マグロ解体RTA',
    slug: 'maguro-kaitai-rta',
    description: 'マグロを素早く解体する',
    detail_description: `マグロ解体RTAは、マグロを素早く解体する。

## ゲームの内容
マグロを素早く解体する。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://kskdazegames.com/games/maguro-kaitai-rta/?lang=ja',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1544216059-157e669f8659?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 77. スリープウォーズ
  {
    id: '77',
    title: 'スリープウォーズ',
    slug: 'sleep-wars',
    description: '見られない間に居眠りする',
    detail_description: `スリープウォーズは、見られない間に居眠りする。

## ゲームの内容
見られない間に居眠りする。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://kepigame.com/games/sleep-wars.html',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 78. ぶりをさばいていくゲーム
  {
    id: '78',
    title: 'ぶりをさばいていくゲーム',
    slug: 'buri-sabaki',
    description: 'ブリを3Dでさばく',
    detail_description: `ぶりをさばいていくゲームは、ブリを3Dでさばく。

## ゲームの内容
ブリを3Dでさばく。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://kskdazegames.com/games/buri-sabaki/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1544216059-157e669f8659?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 79. 壺くだり
  {
    id: '79',
    title: '壺くだり',
    slug: 'tsubokudari',
    description: '壺を割らずに階段を下る',
    detail_description: `壺くだりは、壺を割らずに階段を下る。

## ゲームの内容
壺を割らずに階段を下る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://tsubokudari.newgnz17055.workers.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1578321272360-b52e19c67d43?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 80. 今日からヘッドシェフ！
  {
    id: '80',
    title: '今日からヘッドシェフ！',
    slug: 'head-chef',
    description: '厨房で料理人に指示を出す',
    detail_description: `今日からヘッドシェフ！は、厨房で料理人に指示を出す。

## ゲームの内容
厨房で料理人に指示を出す。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://italian-kitchen-service.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1556908193-769762a492d2?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 81. 日本列島を作るゲーム
  {
    id: '81',
    title: '日本列島を作るゲーム',
    slug: 'nihon-chizu-saku',
    description: '47都道府県を地図に配置する',
    detail_description: `日本列島を作るゲームは、47都道府県を地図に配置する。

## ゲームの内容
47都道府県を地図に配置する。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://nihonchizu-kaku.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1568745526177-8d78a0369cec?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 82. ヒツジガリ
  {
    id: '82',
    title: 'ヒツジガリ',
    slug: 'hitsujigari',
    description: '羊の毛を刈ってお題の形にする',
    detail_description: `ヒツジガリは、羊の毛を刈ってお題の形にする。

## ゲームの内容
羊の毛を刈ってお題の形にする。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://se-n.com/hitsujigari/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 83. ギリギリ・ポリポリ
  {
    id: '83',
    title: 'ギリギリ・ポリポリ',
    slug: 'girigiri-poripori',
    description: 'スティック菓子をギリギリまで食べる',
    detail_description: `ギリギリ・ポリポリは、スティック菓子をギリギリまで食べる。

## ゲームの内容
スティック菓子をギリギリまで食べる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://mainichilabo.com/girigiri-poripori/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 84. マエミロ
  {
    id: '84',
    title: 'マエミロ',
    slug: 'maemiro',
    description: '歩きスマホの人のスマホを叩き落とす',
    detail_description: `マエミロは、歩きスマホの人のスマホを叩き落とす。

## ゲームの内容
歩きスマホの人のスマホを叩き落とす。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://se-n.com/maemiro/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a06d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 85. シタニダス
  {
    id: '85',
    title: 'シタニダス',
    slug: 'shitanidasu',
    description: '上司より低い位置で名刺を渡す',
    detail_description: `シタニダスは、上司より低い位置で名刺を渡す。

## ゲームの内容
上司より低い位置で名刺を渡す。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://se-n.com/shitanidasu/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a06d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 86. KERAUNOS
  {
    id: '86',
    title: 'KERAUNOS',
    slug: 'keraunos',
    description: '巨大ボスと戦う3Dシューティング',
    detail_description: `KERAUNOSは、巨大ボスと戦う3Dシューティング。

## ゲームの内容
巨大ボスと戦う3Dシューティング。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://keraunos.yugen-matsuni.chatgpt.site/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1539737861411-7a2a17e00fd7?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シューティング',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 87. 赤い順
  {
    id: '87',
    title: '赤い順',
    slug: 'akaijun',
    description: '赤色の割合が多い順に色を並べる',
    detail_description: `赤い順は、赤色の割合が多い順に色を並べる。

## ゲームの内容
赤色の割合が多い順に色を並べる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://se-n.com/akaijun/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 88. どこからでも開けられません
  {
    id: '88',
    title: 'どこからでも開けられません',
    slug: 'akeraremasen',
    description: '醤油の小袋を開けるゲーム',
    detail_description: `どこからでも開けられませんは、醤油の小袋を開けるゲーム

## ゲームの内容
醤油の小袋を開けるゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://nkworks-games.com/akeraremasen/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 89. 落とすな！単位！！！
  {
    id: '89',
    title: '落とすな！単位！！！',
    slug: 'otosuna-tanni',
    description: '落ちてくる単位を拾う',
    detail_description: `落とすな！単位！！！は、落ちてくる単位を拾う。

## ゲームの内容
落ちてくる単位を拾う。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://otosuna-tanni.kabuto.workers.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1543172013-c06c5d26624d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 90. リフティングクイズ
  {
    id: '90',
    title: 'リフティングクイズ',
    slug: 'lifting-quiz',
    description: 'リフティングしながらクイズに回答',
    detail_description: `リフティングクイズは、リフティングしながらクイズに回答。

## ゲームの内容
リフティングしながらクイズに回答。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://takolight.com/play/lifting/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1526504100264-44724b207175?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'スポーツ',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 91. うな重RTA
  {
    id: '91',
    title: 'うな重RTA',
    slug: 'unaju-rta',
    description: 'うなぎをさばいて蒲焼にする',
    detail_description: `うな重RTAは、うなぎをさばいて蒲焼にする。

## ゲームの内容
うなぎをさばいて蒲焼にする。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://kskdazegames.com/games/unaju-rta/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1544216059-157e669f8659?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 92. ぐるぐる釘打ち
  {
    id: '92',
    title: 'ぐるぐる釘打ち',
    slug: 'guruguru-kugi',
    description: '回る丸太に釘を打ち込む',
    detail_description: `ぐるぐる釘打ちは、回る丸太に釘を打ち込む。

## ゲームの内容
回る丸太に釘を打ち込む。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://unboring-studio.com/games/guruguru-kugi/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1525352457866-9febf3143e9f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 93. お金受け取りゲーム
  {
    id: '93',
    title: 'お金受け取りゲーム',
    slug: 'okane-uketori',
    description: 'タイミングを見てお金を受け取る',
    detail_description: `お金受け取りゲームは、タイミングを見てお金を受け取る。

## ゲームの内容
タイミングを見てお金を受け取る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://glistening-bienenstitch-c4bf21.netlify.app/game/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1559757175-5727aba48279?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 94. ぶっとび大車輪
  {
    id: '94',
    title: 'ぶっとび大車輪',
    slug: 'buttobi-daisharin',
    description: '鉄棒で加速して飛距離を競う',
    detail_description: `ぶっとび大車輪は、鉄棒で加速して飛距離を競う。

## ゲームの内容
鉄棒で加速して飛距離を競う。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://mainichilabo.com/buttobi-daisharin/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1532342396823-b9d2a9240455?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 95. エレベーターガール 〜語呂の導き〜
  {
    id: '95',
    title: 'エレベーターガール 〜語呂の導き〜',
    slug: 'elevator-girl',
    description: '語呂合わせを解いて客を案内する',
    detail_description: `エレベーターガール 〜語呂の導き〜は、語呂合わせを解いて客を案内する。

## ゲームの内容
語呂合わせを解いて客を案内する。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://pocketful.games/g/kakushi-kai/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 96. タレナゾリ
  {
    id: '96',
    title: 'タレナゾリ',
    slug: 'tarenazori',
    description: 'マヨネーズでお好み焼きに絵を描く',
    detail_description: `タレナゾリは、マヨネーズでお好み焼きに絵を描く。

## ゲームの内容
マヨネーズでお好み焼きに絵を描く。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://se-n.com/tarenazori/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 97. らくがきロード
  {
    id: '97',
    title: 'らくがきロード',
    slug: 'rakugaki-road',
    description: '描いた線でキャラクターを導く',
    detail_description: `らくがきロードは、描いた線でキャラクターを導く。

## ゲームの内容
描いた線でキャラクターを導く。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://rakugaki-road.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1578321272360-b52e19c67d43?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 98. ブレーメン音楽隊の幅跳び
  {
    id: '98',
    title: 'ブレーメン音楽隊の幅跳び',
    slug: 'bremen-jump',
    description: '動物たちでジャンプ距離を競う',
    detail_description: `ブレーメン音楽隊の幅跳びは、動物たちでジャンプ距離を競う。

## ゲームの内容
動物たちでジャンプ距離を競う。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://sirobeta.pages.dev/games/bremen-jump/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1552005657-c77d77e98734?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 99. まめ、わける。
  {
    id: '99',
    title: 'まめ、わける。',
    slug: 'mame-wakeru',
    description: 'あずきと黒豆を仕分ける',
    detail_description: `まめ、わける。は、あずきと黒豆を仕分ける。

## ゲームの内容
あずきと黒豆を仕分ける。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://mame-wakeru.fast-calf-5963.chatgpt.site/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 100. カップ焼きそばの湯切りで、麺を1本も落とすな。
  {
    id: '100',
    title: 'カップ焼きそばの湯切りで、麺を1本も落とすな。',
    slug: 'yugiri',
    description: '麺を落とさず湯切りする',
    detail_description: `カップ焼きそばの湯切りで、麺を1本も落とすな。は、麺を落とさず湯切りする。

## ゲームの内容
麺を落とさず湯切りする。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://tapitta.com/yugiri/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1543172013-c06c5d26624d?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 101. 日本の重心
  {
    id: '101',
    title: '日本の重心',
    slug: 'nihon-juushin',
    description: '日本地図を棒一本で支える',
    detail_description: `日本の重心は、日本地図を棒一本で支える。

## ゲームの内容
日本地図を棒一本で支える。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://nkworks-games.com/nihon-juushin/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1568745526177-8d78a0369cec?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 102. タピオカだけ残る
  {
    id: '102',
    title: 'タピオカだけ残る',
    slug: 'tapioca-dake',
    description: 'タピオカを残さず飲み切る',
    detail_description: `タピオカだけ残るは、タピオカを残さず飲み切る。

## ゲームの内容
タピオカを残さず飲み切る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://pocketful.games/g/tapioca-dake/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1561290517-d07644c6808f?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 103. バリカン一発勝負
  {
    id: '103',
    title: 'バリカン一発勝負',
    slug: 'barikan',
    description: '注文通りに髪を刈る',
    detail_description: `バリカン一発勝負は、注文通りに髪を刈る。

## ゲームの内容
注文通りに髪を刈る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://game.su10.dev/barikan/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 104. あ、うん。
  {
    id: '104',
    title: 'あ、うん。',
    slug: 'aun',
    description: '夫婦でタイミングを合わせる',
    detail_description: `あ、うん。は、夫婦でタイミングを合わせる。

## ゲームの内容
夫婦でタイミングを合わせる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://pocketful.games/g/aun/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 105. Leilão de Craques
  {
    id: '105',
    title: 'Leilão de Craques',
    slug: 'leilao-de-craques',
    description: 'サッカー選手を競り落としてチームを作る',
    detail_description: `Leilão de Craquesは、サッカー選手を競り落としてチームを作る。

## ゲームの内容
サッカー選手を競り落としてチームを作る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://leilaodecraques.web.app/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1526504100264-44724b207175?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 106. ヨゴシロボ
  {
    id: '106',
    title: 'ヨゴシロボ',
    slug: 'yogoshirobo',
    description: '掃除ロボットで部屋を汚す',
    detail_description: `ヨゴシロボは、掃除ロボットで部屋を汚す。

## ゲームの内容
掃除ロボットで部屋を汚す。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://se-n.com/yogoshirobo/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 107. ハンケツゲーム
  {
    id: '107',
    title: 'ハンケツゲーム',
    slug: 'hanketsu-game',
    description: '裁判で「判決」か「半ケツ」かを選ぶ',
    detail_description: `ハンケツゲームは、裁判で「判決」か「半ケツ」かを選ぶ。

## ゲームの内容
裁判で「判決」か「半ケツ」かを選ぶ。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://game.su10.dev/hanketsu/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 108. エアーホッケ
  {
    id: '108',
    title: 'エアーホッケ',
    slug: 'air-hokke',
    description: 'エアホッケー',
    detail_description: `エアーホッケは、エアホッケー。

## ゲームの内容
エアホッケー。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://pocketful.games/g/air-hokke/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1526504100264-44724b207175?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'スポーツ',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 109. Onze Prime
  {
    id: '109',
    title: 'Onze Prime',
    slug: 'onze-prime',
    description: 'サッカー選手を選んで最強の11人を作る',
    detail_description: `Onze Primeは、サッカー選手を選んで最強の11人を作る。

## ゲームの内容
サッカー選手を選んで最強の11人を作る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://onzeprime.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1526504100264-44724b207175?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 110. Turbo Tails
  {
    id: '110',
    title: 'Turbo Tails',
    slug: 'turbo-tails',
    description: '3Dカートレース',
    detail_description: `Turbo Tailsは、3Dカートレース。

## ゲームの内容
3Dカートレース。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://turbo-tails.vercel.app/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1532342396823-b9d2a9240455?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'レース',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 111. Cozy Lisbon
  {
    id: '111',
    title: 'Cozy Lisbon',
    slug: 'cozy-lisbon',
    description: '小型飛行機でリスボンを飛ぶ',
    detail_description: `Cozy Lisbonは、小型飛行機でリスボンを飛ぶ。

## ゲームの内容
小型飛行機でリスボンを飛ぶ。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://cozylisbon.vercel.app/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1523843430318-a49dfa8a30c7?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 112. Samguk Shooter
  {
    id: '112',
    title: 'Samguk Shooter',
    slug: 'samguk-shooter',
    description: '三国志テーマのバブルシューター',
    detail_description: `Samguk Shooterは、三国志テーマのバブルシューター。

## ゲームの内容
三国志テーマのバブルシューター。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://6chado.github.io/samgukshooter/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 113. SKYFLARE
  {
    id: '113',
    title: 'SKYFLARE',
    slug: 'skyflare',
    description: '戦闘機で敵と戦う3Dゲーム',
    detail_description: `SKYFLAREは、戦闘機で敵と戦う3Dゲーム

## ゲームの内容
戦闘機で敵と戦う3Dゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://skyflare-game.vercel.app/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1539737861411-7a2a17e00fd7?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シューティング',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 114. ボクセル四駆
  {
    id: '114',
    title: 'ボクセル四駆',
    slug: 'voxel4wd',
    description: 'ブロックを組み立てて四駆を作りレース',
    detail_description: `ボクセル四駆は、ブロックを組み立てて四駆を作りレース。

## ゲームの内容
ブロックを組み立てて四駆を作りレース。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://wamo2351.github.io/voxel4wd/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1532342396823-b9d2a9240455?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'レース',
    is_featured: false,
    is_new: true,
    published_at: '2026-10-22T00:00:00Z',
    related_games: [],
  },

  // 115. SkyTrap
  {
    id: '115',
    title: 'SkyTrap',
    slug: 'skytrap',
    description: '戦闘機でミサイルを避けて戦う',
    detail_description: `SkyTrapは、戦闘機でミサイルを避けて戦う。

## ゲームの内容
戦闘機でミサイルを避けて戦う。

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://mywishplay.com/skytrap',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1539737861411-7a2a17e00fd7?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'シューティング',
    is_featured: false,
    is_new: true,
    published_at: '2026-10-22T00:00:00Z',
    related_games: [],
  },

  // 116. Cerebro de Letras
  {
    id: '116',
    title: 'Cerebro de Letras',
    slug: 'cerebro-de-letras',
    description: 'スペイン語の文字探しパズル',
    detail_description: `Cerebro de Letrasは、スペイン語の文字探しパズル。

## ゲームの内容
スペイン語の文字探しパズル。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://unboring-studio.com/games/cerebro-de-letras/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'パズル',
    is_featured: false,
    is_new: true,
    published_at: '2026-10-22T00:00:00Z',
    related_games: [],
  },

  // 117. Rotor SOS
  {
    id: '117',
    title: 'Rotor SOS',
    slug: 'rotor-sos',
    description: 'ヘリコプターで救助するレトロゲーム',
    detail_description: `Rotor SOSは、ヘリコプターで救助するレトロゲーム

## ゲームの内容
ヘリコプターで救助するレトロゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- キーボード / タッチで操作します

## 操作方法
キーボード / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://belumoka.com/rotor-sos-rescata-aterriza-y-regalaselo-a-tu-web/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1526504100264-44724b207175?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'キーボード / タッチ',
    genre: 'アクション',
    is_featured: false,
    is_new: true,
    published_at: '2026-10-22T00:00:00Z',
    related_games: [],
  },

  // 118. シグナル・ラン 灯台へ走れ
  {
    id: '118',
    title: 'シグナル・ラン 灯台へ走れ',
    slug: 'signal-run',
    description: '仲間を動かして通信を取り戻す戦術ゲーム',
    detail_description: `シグナル・ラン 灯台へ走れは、仲間を動かして通信を取り戻す戦術ゲーム

## ゲームの内容
仲間を動かして通信を取り戻す戦術ゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://dopagaki-signal-run.shuya-journal.workers.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550751371-adc38448a05e?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-10-22T00:00:00Z',
    related_games: [],
  },

  // 119. 推し履歴書分析
  {
    id: '119',
    title: '推し履歴書分析',
    slug: 'new-game-119',
    description: '歴代の推しを入力して傾向を分析',
    detail_description: `推し履歴書分析は、歴代の推しを入力して傾向を分析。

## ゲームの内容
歴代の推しを入力して傾向を分析。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：スギ茶`,
    developer: 'スギ茶',
    developer_x: '',
    developer_website: '',
    official_url: 'https://oshirireki.pages.dev/',
    x_url: '',
    x_post_url: 'https://x.com/sugi_tea_sugi/status/2128098440773345342',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 120. 好きシチュまとメーカー
  {
    id: '120',
    title: '好きシチュまとメーカー',
    slug: 'favorite-situation-maker',
    description: '好きな物語の場面をまとめる',
    detail_description: `好きシチュまとメーカーは、好きな物語の場面をまとめるゲームです。

## ゲームの内容
好きな物語の場面をまとめて、自分だけのストーリーを作るゲームです。

## 特徴
- 自由な場面作成
- 創造性を刺激する
- シンプルな操作

## おすすめポイント
自分の好きな物語の場面を自由に組み合わせられます。

## 遊び方
1. 物語の場面を選びます
2. まとめていきます
3. 自分だけのストーリーを完成させます

## 操作方法
マウスまたはタッチで操作します。

## 制作者情報
制作者：不明`,
    developer: 'スギ茶',
    developer_x: '@sugi_tea_sugi',
    developer_website: '',
    official_url: 'https://sukisityu.pages.dev/',
    x_url: 'https://x.com/sugi_tea_sugi',
    x_post_url: 'https://x.com/sugi_tea_sugi/status/2130997834405335298',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 121. ゆびきり
  {
    id: '121',
    title: 'ゆびきり',
    slug: 'new-game-121',
    description: 'ゆびきり',
    detail_description: `『ゆびきり』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 122. おべんとうシミュレーター
  {
    id: '122',
    title: 'おべんとうシミュレーター',
    slug: 'new-game-122',
    description: 'おべんとうシミュレーター',
    detail_description: `『おべんとうシミュレーター』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：すのはら`,
    developer: 'すのはら',
    developer_x: '@sunohara_kos',
    developer_website: '',
    official_url: 'https://bentosimulator.kosukuma.com/',
    x_url: 'https://x.com/sunohara_kos',
    x_post_url: 'https://x.com/sunohara_kos/status/2131660465256415688',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 123. おえかき花火シミュレーター
  {
    id: '123',
    title: 'おえかき花火シミュレーター',
    slug: 'new-game-123',
    description: 'おえかき花火シミュレーター',
    detail_description: `『おえかき花火シミュレーター』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：すのはら`,
    developer: 'すのはら',
    developer_x: '@sunohara_kos',
    developer_website: '',
    official_url: 'https://fireworkssimulator.kosukuma.com/',
    x_url: 'https://x.com/sunohara_kos',
    x_post_url: 'https://x.com/sunohara_kos/status/2131324049955680535',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 124. 走り屋ハム
  {
    id: '124',
    title: '走り屋ハム',
    slug: 'new-game-124',
    description: '走り屋ハム',
    detail_description: `『走り屋ハム』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ふるかわけい`,
    developer: 'ふるかわけい',
    developer_x: '@furukawakeigame',
    developer_website: '',
    official_url: 'https://keifurukawafunnych.com/games/bakusou-hamster/',
    x_url: 'https://x.com/furukawakeigame',
    x_post_url: 'https://x.com/furukawakeigame/status/2132399193025384740',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 125. 炙りブリュレ
  {
    id: '125',
    title: '炙りブリュレ',
    slug: 'new-game-125',
    description: '炙りブリュレ',
    detail_description: `『炙りブリュレ』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Hakai Games`,
    developer: 'Hakai Games',
    developer_x: '',
    developer_website: '',
    official_url: 'https://hakairyuousinn.com/games/aburi-brulee/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 126. なちゃっと水族館
  {
    id: '126',
    title: 'なちゃっと水族館',
    slug: 'new-game-126',
    description: 'なちゃっと水族館',
    detail_description: `『なちゃっと水族館』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：なちゃっと`,
    developer: 'なちゃっと',
    developer_x: '@nachat_dayo',
    developer_website: '',
    official_url: 'https://cda-social.github.io/aquarium/',
    x_url: 'https://x.com/nachat_dayo',
    x_post_url: 'https://x.com/nachat_dayo/status/2131971671066280271',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 127. 深夜のコンビニで年齢確認
  {
    id: '127',
    title: '深夜のコンビニで年齢確認',
    slug: 'new-game-127',
    description: '深夜のコンビニで年齢確認',
    detail_description: `『深夜のコンビニで年齢確認』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：とも（@ktomo_dev）`,
    developer: 'とも（@ktomo_dev）',
    developer_x: '@ktomo_dev',
    developer_website: '',
    official_url: 'https://tom3games.com/play/age-check/',
    x_url: 'https://x.com/ktomo_dev',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 128. この一打、どこまで飛ぶ？
  {
    id: '128',
    title: 'この一打、どこまで飛ぶ？',
    slug: 'new-game-128',
    description: 'この一打、どこまで飛ぶ？',
    detail_description: `『この一打、どこまで飛ぶ？』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ユウ（@yuaitech）`,
    developer: 'ユウ（@yuaitech）',
    developer_x: '@yuaitech',
    developer_website: '',
    official_url: 'https://play.mk-lab.app/ichida/',
    x_url: 'https://x.com/yuaitech',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 129. Shuto Edenfall
  {
    id: '129',
    title: 'Shuto Edenfall',
    slug: 'new-game-129',
    description: 'Shuto Edenfall',
    detail_description: `『Shuto Edenfall』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Token Gremlin`,
    developer: 'Token Gremlin',
    developer_x: '@TokenGremlin',
    developer_website: '',
    official_url: 'https://shuto-edenfall.tokengremlin.chatgpt.site/',
    x_url: 'https://x.com/TokenGremlin',
    x_post_url: 'https://x.com/TokenGremlin/status/2132062028676112460',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 130. HOLLOW WAKE 2.0
  {
    id: '130',
    title: 'HOLLOW WAKE 2.0',
    slug: 'new-game-130',
    description: 'HOLLOW WAKE 2.0',
    detail_description: `『HOLLOW WAKE 2.0』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Token Gremlin`,
    developer: 'Token Gremlin',
    developer_x: '@TokenGremlin',
    developer_website: '',
    official_url: 'https://hollow-wake.tokengremlin.chatgpt.site/',
    x_url: 'https://x.com/TokenGremlin',
    x_post_url: 'https://x.com/TokenGremlin/status/2132350678731215344',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 131. 長風（Changfeng）
  {
    id: '131',
    title: '長風（Changfeng）',
    slug: 'new-game-131',
    description: '長風（Changfeng）',
    detail_description: `『長風（Changfeng）』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：歸藏（@op7418）`,
    developer: '歸藏（@op7418）',
    developer_x: '@op7418',
    developer_website: '',
    official_url: 'https://changfeng-guizang.op7418.chatgpt.site/',
    x_url: 'https://x.com/op7418',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 132. xQc Swarm
  {
    id: '132',
    title: 'xQc Swarm',
    slug: 'new-game-132',
    description: 'xQc Swarm',
    detail_description: `『xQc Swarm』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Sterling Crispin`,
    developer: 'Sterling Crispin',
    developer_x: '',
    developer_website: '',
    official_url: 'https://www.spawn.co/@sterlingcrispin/xqc-swarm',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 133. Asgard Flying Sim
  {
    id: '133',
    title: 'Asgard Flying Sim',
    slug: 'new-game-133',
    description: 'Asgard Flying Sim',
    detail_description: `『Asgard Flying Sim』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Aniket J（@aniketjart）`,
    developer: 'Aniket J（@aniketjart）',
    developer_x: '@aniketjart',
    developer_website: '',
    official_url: 'https://app.usecrayon.ai/play/f4568d04-8de3-4553-b925-be558373ecc0',
    x_url: 'https://x.com/aniketjart',
    x_post_url: 'https://x.com/aniketjart/status/2132272999688737101',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 134. Diablo風ゲーム
  {
    id: '134',
    title: 'Diablo風ゲーム',
    slug: 'new-game-134',
    description: 'Diablo風ゲーム',
    detail_description: `『Diablo風ゲーム』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 135. リノカのピンボール
  {
    id: '135',
    title: 'リノカのピンボール',
    slug: 'new-game-135',
    description: 'リノカのピンボール',
    detail_description: `『リノカのピンボール』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：いりやん`,
    developer: 'いりやん',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 136. ネオンストライク
  {
    id: '136',
    title: 'ネオンストライク',
    slug: 'new-game-136',
    description: 'ネオンストライク',
    detail_description: `『ネオンストライク』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：アソビノタネ`,
    developer: 'アソビノタネ',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 137. MUSIC VIBES
  {
    id: '137',
    title: 'MUSIC VIBES',
    slug: 'new-game-137',
    description: 'MUSIC VIBES',
    detail_description: `『MUSIC VIBES』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ちくわ`,
    developer: 'ちくわ',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 138. あきたかた焼きゲーム ～重ね焼きの陣～
  {
    id: '138',
    title: 'あきたかた焼きゲーム ～重ね焼きの陣～',
    slug: 'new-game-138',
    description: 'あきたかた焼きゲーム ～重ね焼きの陣～',
    detail_description: `『あきたかた焼きゲーム ～重ね焼きの陣～』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Mindwood`,
    developer: 'Mindwood',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 139. スキー（白嶺）
  {
    id: '139',
    title: 'スキー（白嶺）',
    slug: 'new-game-139',
    description: 'スキー（白嶺）',
    detail_description: `『スキー（白嶺）』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：アイのゲーム`,
    developer: 'アイのゲーム',
    developer_x: '',
    developer_website: '',
    official_url: 'https://ais-skitrial.pages.dev/?lang=ja',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 140. 彼女達のダイスパズル
  {
    id: '140',
    title: '彼女達のダイスパズル',
    slug: 'new-game-140',
    description: '彼女達のダイスパズル',
    detail_description: `『彼女達のダイスパズル』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：○○な彼女達`,
    developer: '○○な彼女達',
    developer_x: '',
    developer_website: '',
    official_url: 'https://kikilogita0625.com/dice-puzzle/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 141. 戦国萌えサバイバル・天下統一
  {
    id: '141',
    title: '戦国萌えサバイバル・天下統一',
    slug: 'new-game-141',
    description: '戦国萌えサバイバル・天下統一',
    detail_description: `『戦国萌えサバイバル・天下統一』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：hanyu`,
    developer: 'hanyu',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 142. あすなろ探偵事務所 〜いつものAIと〜
  {
    id: '142',
    title: 'あすなろ探偵事務所 〜いつものAIと〜',
    slug: 'new-game-142',
    description: 'あすなろ探偵事務所 〜いつものAIと〜',
    detail_description: `『あすなろ探偵事務所 〜いつものAIと〜』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：まっぴー`,
    developer: 'まっぴー',
    developer_x: '',
    developer_website: '',
    official_url: 'https://asunaro-game.mizuiromoon.com/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 143. ビビタイル2048
  {
    id: '143',
    title: 'ビビタイル2048',
    slug: 'new-game-143',
    description: 'ビビタイル2048',
    detail_description: `『ビビタイル2048』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Lanzesingularity`,
    developer: 'Lanzesingularity',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 144. Project Bunkie Bye
  {
    id: '144',
    title: 'Project Bunkie Bye',
    slug: 'new-game-144',
    description: 'Project Bunkie Bye',
    detail_description: `『Project Bunkie Bye』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Bunkie Bye Studio`,
    developer: 'Bunkie Bye Studio',
    developer_x: '',
    developer_website: '',
    official_url: 'https://store.epicgames.com/p/project-bunkie-bye-0f71df',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 145. エレメンタス -六色の塔-（体験版）
  {
    id: '145',
    title: 'エレメンタス -六色の塔-（体験版）',
    slug: 'new-game-145',
    description: 'エレメンタス -六色の塔-（体験版）',
    detail_description: `『エレメンタス -六色の塔-（体験版）』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ACS Developer`,
    developer: 'ACS Developer',
    developer_x: '',
    developer_website: '',
    official_url: 'https://acs-developer.itch.io/elementus',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 146. AIと弓道対戦
  {
    id: '146',
    title: 'AIと弓道対戦',
    slug: 'new-game-146',
    description: 'AIと弓道対戦',
    detail_description: `『AIと弓道対戦』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 147. いいえを押したら
  {
    id: '147',
    title: 'いいえを押したら',
    slug: 'new-game-147',
    description: 'いいえを押したら',
    detail_description: `『いいえを押したら』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：スタッフ青`,
    developer: 'スタッフ青',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 148. ウミガメのスープ
  {
    id: '148',
    title: 'ウミガメのスープ',
    slug: 'new-game-148',
    description: 'ウミガメのスープ',
    detail_description: `『ウミガメのスープ』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：yuki lab`,
    developer: 'yuki lab',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 149. 奏汰にちょっかい
  {
    id: '149',
    title: '奏汰にちょっかい',
    slug: 'new-game-149',
    description: '奏汰にちょっかい',
    detail_description: `『奏汰にちょっかい』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：須戸コウ`,
    developer: '須戸コウ',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 150. 矢じるしの迷宮
  {
    id: '150',
    title: '矢じるしの迷宮',
    slug: 'new-game-150',
    description: '矢じるしの迷宮',
    detail_description: `『矢じるしの迷宮』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：あそびの冒険広場`,
    developer: 'あそびの冒険広場',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 151. 千年つなぐ
  {
    id: '151',
    title: '千年つなぐ',
    slug: 'new-game-151',
    description: '千年つなぐ',
    detail_description: `『千年つなぐ』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：検算ニッポン`,
    developer: '検算ニッポン',
    developer_x: '',
    developer_website: '',
    official_url: 'https://sennen-tsunagu.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 152. だし巻き
  {
    id: '152',
    title: 'だし巻き',
    slug: 'new-game-152',
    description: 'だし巻き',
    detail_description: `『だし巻き』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：WAQK`,
    developer: 'WAQK',
    developer_x: '',
    developer_website: '',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 153. こころの余韻診断
  {
    id: '153',
    title: 'こころの余韻診断',
    slug: 'new-game-153',
    description: 'こころの余韻診断',
    detail_description: `『こころの余韻診断』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://migiwa-hospital.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 154. まきまき太巻き工房
  {
    id: '154',
    title: 'まきまき太巻き工房',
    slug: 'new-game-154',
    description: 'まきまき太巻き工房',
    detail_description: `『まきまき太巻き工房』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Isws81U`,
    developer: 'Isws81U',
    developer_x: '@Isws81U',
    developer_website: '',
    official_url: 'https://buzzneta-kaisetsu.com/indie-game-matome/',
    x_url: 'https://x.com/Isws81U',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 155. ブロック崩し（ブロック側）
  {
    id: '155',
    title: 'ブロック崩し（ブロック側）',
    slug: 'new-game-155',
    description: 'ブロック崩し（ブロック側）',
    detail_description: `『ブロック崩し（ブロック側）』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：MP（@MP_cornpotage）`,
    developer: 'MP（@MP_cornpotage）',
    developer_x: '@MP_cornpotage',
    developer_website: '',
    official_url: 'https://unityroom.com/games/you_are_block',
    x_url: 'https://x.com/MP_cornpotage',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 156. らくがきコースター
  {
    id: '156',
    title: 'らくがきコースター',
    slug: 'new-game-156',
    description: 'らくがきコースター',
    detail_description: `『らくがきコースター』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 157. トルコアイス屋さん3D
  {
    id: '157',
    title: 'トルコアイス屋さん3D',
    slug: 'new-game-157',
    description: 'トルコアイス屋さん3D',
    detail_description: `『トルコアイス屋さん3D』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：トドネロ（@x282665）`,
    developer: 'トドネロ（@x282665）',
    developer_x: '@x282665',
    developer_website: '',
    official_url: 'https://turkishicecream3d.online/',
    x_url: 'https://x.com/x282665',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 158. 爆走キックボード
  {
    id: '158',
    title: '爆走キックボード',
    slug: 'new-game-158',
    description: '爆走キックボード',
    detail_description: `『爆走キックボード』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Kosuke（@Isws81U）`,
    developer: 'Kosuke（@Isws81U）',
    developer_x: '@Isws81U',
    developer_website: '',
    official_url: 'https://hareasobi.com/games/bakuso-kickboard/',
    x_url: 'https://x.com/Isws81U',
    x_post_url: 'https://x.com/Isws81U/status/2123368736728203627',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 159. 黒板
  {
    id: '159',
    title: '黒板',
    slug: 'new-game-159',
    description: '黒板',
    detail_description: `『黒板』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 160. お釣りミニマム
  {
    id: '160',
    title: 'お釣りミニマム',
    slug: 'new-game-160',
    description: 'お釣りミニマム',
    detail_description: `『お釣りミニマム』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ななせゲームズ`,
    developer: 'ななせゲームズ',
    developer_x: '@Nanase_Games_',
    developer_website: '',
    official_url: 'https://nanasegames.com/otsuri/',
    x_url: 'https://x.com/Nanase_Games_',
    x_post_url: 'https://x.com/Nanase_Games_/status/2112708296578871509',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 161. わたし、儚いので。
  {
    id: '161',
    title: 'わたし、儚いので。',
    slug: 'new-game-161',
    description: 'わたし、儚いので。',
    detail_description: `『わたし、儚いので。』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：星井野アゲル`,
    developer: '星井野アゲル',
    developer_x: '',
    developer_website: '',
    official_url: 'https://hoshiino-ageru-hico1.pages.dev/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 162. ブンマワシ
  {
    id: '162',
    title: 'ブンマワシ',
    slug: 'new-game-162',
    description: 'ブンマワシ',
    detail_description: `『ブンマワシ』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ダンボーイ（@hitomise_com）`,
    developer: 'ダンボーイ（@hitomise_com）',
    developer_x: '@hitomise_com',
    developer_website: '',
    official_url: 'https://se-n.com/bunmawashi/',
    x_url: 'https://x.com/hitomise_com',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 163. 数えラーメン
  {
    id: '163',
    title: '数えラーメン',
    slug: 'new-game-163',
    description: '数えラーメン',
    detail_description: `『数えラーメン』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：バガキング（@baga_king0）`,
    developer: 'バガキング（@baga_king0）',
    developer_x: '@baga_king0',
    developer_website: '',
    official_url: '',
    x_url: 'https://x.com/baga_king0',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 164. Blueline
  {
    id: '164',
    title: 'Blueline',
    slug: 'new-game-164',
    description: 'Blueline',
    detail_description: `『Blueline』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Alex St. Louis（@AlexStLouis10）`,
    developer: 'Alex St. Louis（@AlexStLouis10）',
    developer_x: '@AlexStLouis10',
    developer_website: '',
    official_url: 'https://playblueline.pages.dev/',
    x_url: 'https://x.com/AlexStLouis10',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 165. 言えば都
  {
    id: '165',
    title: '言えば都',
    slug: 'new-game-165',
    description: '言えば都',
    detail_description: `『言えば都』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 166. ゴミ拾い配信
  {
    id: '166',
    title: 'ゴミ拾い配信',
    slug: 'new-game-166',
    description: 'ゴミ拾い配信',
    detail_description: `『ゴミ拾い配信』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@fukurahagi_ai`,
    developer: '@fukurahagi_ai',
    developer_x: '@fukurahagi_ai',
    developer_website: '',
    official_url: 'https://pocketful.games/',
    x_url: 'https://x.com/fukurahagi_ai',
    x_post_url: 'https://x.com/fukurahagi_ai/status/2116185954285449616',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 167. He Forgot to Check the Weather
  {
    id: '167',
    title: 'He Forgot to Check the Weather',
    slug: 'new-game-167',
    description: 'He Forgot to Check the Weather',
    detail_description: `『He Forgot to Check the Weather』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@SomeHumbleOnion`,
    developer: '@SomeHumbleOnion',
    developer_x: '@SomeHumbleOnion',
    developer_website: '',
    official_url: 'https://somehumbleonion.itch.io/',
    x_url: 'https://x.com/SomeHumbleOnion',
    x_post_url: 'https://x.com/SomeHumbleOnion/status/2109650627240620290',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 168. シバスライド
  {
    id: '168',
    title: 'シバスライド',
    slug: 'new-game-168',
    description: 'シバスライド',
    detail_description: `『シバスライド』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@SixRods_llllll`,
    developer: '@SixRods_llllll',
    developer_x: '@SixRods_llllll',
    developer_website: '',
    official_url: 'https://llllll.games/',
    x_url: 'https://x.com/SixRods_llllll',
    x_post_url: 'https://x.com/SixRods_llllll/status/2116103511499002175',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 169. お菓子くれなきゃ帰りません。
  {
    id: '169',
    title: 'お菓子くれなきゃ帰りません。',
    slug: 'new-game-169',
    description: 'お菓子くれなきゃ帰りません。',
    detail_description: `『お菓子くれなきゃ帰りません。』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 170. BOUNDARY BREAKERS
  {
    id: '170',
    title: 'BOUNDARY BREAKERS',
    slug: 'new-game-170',
    description: 'BOUNDARY BREAKERS',
    detail_description: `『BOUNDARY BREAKERS』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@e_negineco`,
    developer: '@e_negineco',
    developer_x: '@e_negineco',
    developer_website: '',
    official_url: 'https://tellme-systems.sakura.ne.jp/',
    x_url: 'https://x.com/e_negineco',
    x_post_url: 'https://x.com/e_negineco/status/2107094969978916945',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 171. ハムっ子探偵サンフラワー
  {
    id: '171',
    title: 'ハムっ子探偵サンフラワー',
    slug: 'new-game-171',
    description: 'ハムっ子探偵サンフラワー',
    detail_description: `『ハムっ子探偵サンフラワー』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 172. 逆転パワーオセロ
  {
    id: '172',
    title: '逆転パワーオセロ',
    slug: 'new-game-172',
    description: '逆転パワーオセロ',
    detail_description: `『逆転パワーオセロ』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@sirobeta_wfh`,
    developer: '@sirobeta_wfh',
    developer_x: '@sirobeta_wfh',
    developer_website: '',
    official_url: 'https://sirobeta.pages.dev/',
    x_url: 'https://x.com/sirobeta_wfh',
    x_post_url: 'https://x.com/sirobeta_wfh/status/2116084776948138188',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 173. BMX Mountain
  {
    id: '173',
    title: 'BMX Mountain',
    slug: 'new-game-173',
    description: 'BMX Mountain',
    detail_description: `『BMX Mountain』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 174. ピーナッツとピスタチオを交互に並べ続けないとめちゃくちゃ怒られるゲーム
  {
    id: '174',
    title: 'ピーナッツとピスタチオを交互に並べ続けないとめちゃくちゃ怒られるゲーム',
    slug: 'new-game-174',
    description: 'ピーナッツとピスタチオを交互に並べ続けないとめちゃくちゃ怒られるゲーム',
    detail_description: `『ピーナッツとピスタチオを交互に並べ続けないとめちゃくちゃ怒られるゲーム』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ニスィーベ（@nishiibe）`,
    developer: 'ニスィーベ（@nishiibe）',
    developer_x: '@nishiibe',
    developer_website: '',
    official_url: 'https://game.nishiibe.com/peanuts/',
    x_url: 'https://x.com/nishiibe',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 175. Sumiro
  {
    id: '175',
    title: 'Sumiro',
    slug: 'new-game-175',
    description: 'Sumiro',
    detail_description: `『Sumiro』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Shikhar（@xikhar）`,
    developer: 'Shikhar（@xikhar）',
    developer_x: '@xikhar',
    developer_website: '',
    official_url: 'https://xikhar.github.io/sumiro',
    x_url: 'https://x.com/xikhar',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 176. ギコギコ
  {
    id: '176',
    title: 'ギコギコ',
    slug: 'new-game-176',
    description: 'ギコギコ',
    detail_description: `『ギコギコ』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ダンボーイ（@hitomise_com）`,
    developer: 'ダンボーイ（@hitomise_com）',
    developer_x: '@hitomise_com',
    developer_website: '',
    official_url: 'https://se-n.com/gikogiko/',
    x_url: 'https://x.com/hitomise_com',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 177. ネンリン
  {
    id: '177',
    title: 'ネンリン',
    slug: 'new-game-177',
    description: 'ネンリン',
    detail_description: `『ネンリン』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 178. TRUCK SIMULATOR
  {
    id: '178',
    title: 'TRUCK SIMULATOR',
    slug: 'new-game-178',
    description: 'TRUCK SIMULATOR',
    detail_description: `『TRUCK SIMULATOR』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 179. プロ野球 契約更改ゴネゲーム
  {
    id: '179',
    title: 'プロ野球 契約更改ゴネゲーム',
    slug: 'new-game-179',
    description: 'プロ野球 契約更改ゴネゲーム',
    detail_description: `『プロ野球 契約更改ゴネゲーム』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@Fs_Sonet`,
    developer: '@Fs_Sonet',
    developer_x: '@Fs_Sonet',
    developer_website: '',
    official_url: '',
    x_url: 'https://x.com/Fs_Sonet',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 180. 調色マスター
  {
    id: '180',
    title: '調色マスター',
    slug: 'new-game-180',
    description: '調色マスター',
    detail_description: `『調色マスター』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：トドネロ（@x282665）`,
    developer: 'トドネロ（@x282665）',
    developer_x: '@x282665',
    developer_website: '',
    official_url: 'https://x282665.com/games/palette-master/',
    x_url: 'https://x.com/x282665',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 181. 本気のマカロンづくり
  {
    id: '181',
    title: '本気のマカロンづくり',
    slug: 'new-game-181',
    description: '本気のマカロンづくり',
    detail_description: `『本気のマカロンづくり』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 182. ちゃぶ台返し
  {
    id: '182',
    title: 'ちゃぶ台返し',
    slug: 'new-game-182',
    description: 'ちゃぶ台返し',
    detail_description: `『ちゃぶ台返し』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：@yoku2com`,
    developer: '@yoku2com',
    developer_x: '@yoku2com',
    developer_website: '',
    official_url: 'https://casual.yoku2.com/',
    x_url: 'https://x.com/yoku2com',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 183. 泡が、消えない
  {
    id: '183',
    title: '泡が、消えない',
    slug: 'new-game-183',
    description: '泡が、消えない',
    detail_description: `『泡が、消えない』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：N.K. Works（@vyaPudzd1E54661）`,
    developer: 'N.K. Works（@vyaPudzd1E54661）',
    developer_x: '@vyaPudzd1E54661',
    developer_website: '',
    official_url: 'https://nkworks-games.com/games/awa-kienai/',
    x_url: 'https://x.com/vyaPudzd1E54661',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 184. フルーツ大福研究所
  {
    id: '184',
    title: 'フルーツ大福研究所',
    slug: 'new-game-184',
    description: 'フルーツ大福研究所',
    detail_description: `『フルーツ大福研究所』はブラウザで遊べるゲームです。

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：クロノ・ネコノ・ナナコ（@tsuyonew_nanako）`,
    developer: 'クロノ・ネコノ・ナナコ（@tsuyonew_nanako）',
    developer_x: '@tsuyonew_nanako',
    developer_website: '',
    official_url: '',
    x_url: 'https://x.com/tsuyonew_nanako',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 185. 夜間業務日誌
  {
    id: '185',
    title: '夜間業務日誌',
    slug: 'new-game-185',
    description: '夜間管理人として異変を調査するホラー',
    detail_description: `夜間業務日誌は、夜間管理人として異変を調査するホラー。

## ゲームの内容
夜間管理人として異変を調査するホラー。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：不明`,
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: 'https://yakan-gyomu-nisshi.vercel.app/',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 186. Bokken
  {
    id: '186',
    title: 'Bokken',
    slug: 'new-game-186',
    description: '武器を自作して戦うアクション',
    detail_description: `Bokkenは、武器を自作して戦うアクション。

## ゲームの内容
武器を自作して戦うアクション。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Plinth Cybernetics`,
    developer: 'Plinth Cybernetics',
    developer_x: '',
    developer_website: '',
    official_url: 'https://plinthcybernetics.itch.io/bokken-cyol',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 187. Graph Rush!
  {
    id: '187',
    title: 'Graph Rush!',
    slug: 'new-game-187',
    description: '連打で棒グラフを伸ばすゲーム',
    detail_description: `Graph Rush!は、連打で棒グラフを伸ばすゲーム

## ゲームの内容
連打で棒グラフを伸ばすゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：jsw98`,
    developer: 'jsw98',
    developer_x: '',
    developer_website: '',
    official_url: 'https://jsw98.itch.io/graph-rush',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 188. Bo Katta!
  {
    id: '188',
    title: 'Bo Katta!',
    slug: 'new-game-188',
    description: 'ラホールの凧祭りをテーマにしたパズル',
    detail_description: `Bo Katta!は、ラホールの凧祭りをテーマにしたパズル。

## ゲームの内容
ラホールの凧祭りをテーマにしたパズル。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Farogh Zahra`,
    developer: 'Farogh Zahra',
    developer_x: '',
    developer_website: '',
    official_url: 'https://faroghzahra.itch.io/bo-katta',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 189. Lantern Hollow
  {
    id: '189',
    title: 'Lantern Hollow',
    slug: 'new-game-189',
    description: 'カボチャがテーマのタワーディフェンス',
    detail_description: `Lantern Hollowは、カボチャがテーマのタワーディフェンス。

## ゲームの内容
カボチャがテーマのタワーディフェンス。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Frosty's Corner`,
    developer: 'Frosty\'s Corner',
    developer_x: '',
    developer_website: '',
    official_url: 'https://frostyscorner.info/play/lantern-hollow',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 190. 100億ダーツ — ダーツを増やして10億点を狙う
  {
    id: '190',
    title: '100億ダーツ — ダーツを増やして10億点を狙う',
    slug: '100oku-darts',
    description: 'ダーツを増やして10億点を狙う',
    detail_description: `100億ダーツ — ダーツを増やして10億点を狙うは、ダーツを増やして10億点を狙う。

## ゲームの内容
ダーツを増やして10億点を狙う。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：su10（@su10_game）`,
    developer: 'su10（@su10_game）',
    developer_x: '@su10_game',
    developer_website: '',
    official_url: 'https://game.su10.dev/100oku-darts/',
    x_url: 'https://x.com/su10_game',
    x_post_url: 'https://x.com/su10_game/status/2113479656418775388',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 191. 描いた線が、あの画像になる。 — 描いた線が選んだ画像に変化する
  {
    id: '191',
    title: '描いた線が、あの画像になる。 — 描いた線が選んだ画像に変化する',
    slug: 'henshin-line-to-image',
    description: '描いた線が選んだ画像に変化する',
    detail_description: `描いた線が、あの画像になる。 — 描いた線が選んだ画像に変化するは、描いた線が選んだ画像に変化する。

## ゲームの内容
描いた線が選んだ画像に変化する。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：コツラボ（@baga_king0）`,
    developer: 'コツラボ（@baga_king0）',
    developer_x: '@baga_king0',
    developer_website: '',
    official_url: 'https://henshin.hitorikoubou.com/game/',
    x_url: 'https://x.com/baga_king0',
    x_post_url: 'https://x.com/baga_king0/status/2128424683313963207',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 192. 部長と峠4 — 部長とロープでつながり、椅子で峠を下る
  {
    id: '192',
    title: '部長と峠4 — 部長とロープでつながり、椅子で峠を下る',
    slug: 'bucho-toge-4',
    description: '部長とロープでつながり、椅子で峠を下る',
    detail_description: `部長と峠4 — 部長とロープでつながり、椅子で峠を下るは、部長とロープでつながり、椅子で峠を下る。

## ゲームの内容
部長とロープでつながり、椅子で峠を下る。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：大市こんにゃく（@oichi_konnyaku）`,
    developer: '大市こんにゃく（@oichi_konnyaku）',
    developer_x: '@oichi_konnyaku',
    developer_website: '',
    official_url: 'https://oichikonnyaku.com/remaster/',
    x_url: 'https://x.com/oichi_konnyaku',
    x_post_url: 'https://x.com/oichi_konnyaku/status/2129547445675896922',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 193. ギャクシン — シャーペンの芯をペン先から逆に入れる
  {
    id: '193',
    title: 'ギャクシン — シャーペンの芯をペン先から逆に入れる',
    slug: 'gyakushin',
    description: 'シャーペンの芯をペン先から逆に入れる',
    detail_description: `ギャクシン — シャーペンの芯をペン先から逆に入れるは、シャーペンの芯をペン先から逆に入れる。

## ゲームの内容
シャーペンの芯をペン先から逆に入れる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：ダンボーイ（@hitomise_com）`,
    developer: 'ダンボーイ（@hitomise_com）',
    developer_x: '@hitomise_com',
    developer_website: '',
    official_url: 'https://se-n.com/gyakushin/',
    x_url: 'https://x.com/hitomise_com',
    x_post_url: 'https://x.com/hitomise_com/status/2128053192936366209',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 194. Sunwind · Aurelia — ひまわり畑や丘を自転車で走る3Dゲーム
  {
    id: '194',
    title: 'Sunwind · Aurelia — ひまわり畑や丘を自転車で走る3Dゲーム',
    slug: 'sunwind-aurelia',
    description: 'ひまわり畑や丘を自転車で走る3Dゲーム',
    detail_description: `Sunwind · Aurelia — ひまわり畑や丘を自転車で走る3Dゲームは、ひまわり畑や丘を自転車で走る3Dゲーム

## ゲームの内容
ひまわり畑や丘を自転車で走る3Dゲーム

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Token Gremlin（@TokenGremlin）`,
    developer: 'Token Gremlin（@TokenGremlin）',
    developer_x: '@TokenGremlin',
    developer_website: '',
    official_url: 'https://sunwind-cycling-h7k9.tokengremlin.chatgpt.site/',
    x_url: 'https://x.com/TokenGremlin',
    x_post_url: 'https://x.com/TokenGremlin/status/2131553197080576035',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 195. BLACK RAIN — 荒廃した街でゾンビの群れを生き延びる
  {
    id: '195',
    title: 'BLACK RAIN — 荒廃した街でゾンビの群れを生き延びる',
    slug: 'black-rain',
    description: '荒廃した街でゾンビの群れを生き延びる',
    detail_description: `BLACK RAIN — 荒廃した街でゾンビの群れを生き延びるは、荒廃した街でゾンビの群れを生き延びる。

## ゲームの内容
荒廃した街でゾンビの群れを生き延びる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Token Gremlin（@TokenGremlin）`,
    developer: 'Token Gremlin（@TokenGremlin）',
    developer_x: '@TokenGremlin',
    developer_website: '',
    official_url: 'https://blackrain-last-district-7gz.tokengremlin.chatgpt.site/',
    x_url: 'https://x.com/TokenGremlin',
    x_post_url: 'https://x.com/TokenGremlin/status/2131546330287784256',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 196. ひとむき。みかん — みかんの白い筋を取り除く
  {
    id: '196',
    title: 'ひとむき。みかん — みかんの白い筋を取り除く',
    slug: 'hitomuki-mikan',
    description: 'みかんの白い筋を取り除く',
    detail_description: `ひとむき。みかん — みかんの白い筋を取り除くは、みかんの白い筋を取り除く。

## ゲームの内容
みかんの白い筋を取り除く。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：コツラボ（@baga_king0）`,
    developer: 'コツラボ（@baga_king0）',
    developer_x: '@baga_king0',
    developer_website: '',
    official_url: 'https://mikan.hitorikoubou.com/',
    x_url: 'https://x.com/baga_king0',
    x_post_url: 'https://x.com/baga_king0/status/2132040080323948931',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 197. トングでパンを威嚇 — トングの音でパンを追い込み、カゴに入れる
  {
    id: '197',
    title: 'トングでパンを威嚇 — トングの音でパンを追い込み、カゴに入れる',
    slug: 'tong-pan',
    description: 'トングの音でパンを追い込み、カゴに入れる',
    detail_description: `トングでパンを威嚇 — トングの音でパンを追い込み、カゴに入れるは、トングの音でパンを追い込み、カゴに入れる。

## ゲームの内容
トングの音でパンを追い込み、カゴに入れる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：トモぞヴP（@TomozoP）`,
    developer: 'トモぞヴP（@TomozoP）',
    developer_x: '@TomozoP',
    developer_website: '',
    official_url: 'https://www.zounoashi.com/games/tong/',
    x_url: 'https://x.com/TomozoP',
    x_post_url: 'https://x.com/TomozoP/status/2130968093853945926',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 198. 夢の中を歩くゲーム2 — 不思議な夢の世界を歩いて目覚めを目指す
  {
    id: '198',
    title: '夢の中を歩くゲーム2 — 不思議な夢の世界を歩いて目覚めを目指す',
    slug: 'yume-game-2',
    description: '不思議な夢の世界を歩いて目覚めを目指す',
    detail_description: `夢の中を歩くゲーム2 — 不思議な夢の世界を歩いて目覚めを目指すは、不思議な夢の世界を歩いて目覚めを目指す。

## ゲームの内容
不思議な夢の世界を歩いて目覚めを目指す。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：カッツ（@team_timehack）`,
    developer: 'カッツ（@team_timehack）',
    developer_x: '@team_timehack',
    developer_website: '',
    official_url: 'https://yume-no-naka-wo-aruku-2.pages.dev/',
    x_url: 'https://x.com/team_timehack',
    x_post_url: 'https://x.com/team_timehack/status/2128776958536499265',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 199. CLAY PET — 粘土で生き物を作り、歩かせる
  {
    id: '199',
    title: 'CLAY PET — 粘土で生き物を作り、歩かせる',
    slug: 'clay-pet',
    description: '粘土で生き物を作り、歩かせる',
    detail_description: `CLAY PET — 粘土で生き物を作り、歩かせるは、粘土で生き物を作り、歩かせる。

## ゲームの内容
粘土で生き物を作り、歩かせる。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：とも（@ktomo_dev）`,
    developer: 'とも（@ktomo_dev）',
    developer_x: '@ktomo_dev',
    developer_website: '',
    official_url: 'https://tom3games.com/play/clay-pet/',
    x_url: 'https://x.com/ktomo_dev',
    x_post_url: 'https://x.com/ktomo_dev/status/2131304720023376056',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 200. Vespers of the Drowned — 水没したゴシック聖堂を探索する3Dアクション
  {
    id: '200',
    title: 'Vespers of the Drowned — 水没したゴシック聖堂を探索する3Dアクション',
    slug: 'vespers-of-the-drowned',
    description: '水没したゴシック聖堂を探索する3Dアクション',
    detail_description: `Vespers of the Drowned — 水没したゴシック聖堂を探索する3Dアクションは、水没したゴシック聖堂を探索する3Dアクション。

## ゲームの内容
水没したゴシック聖堂を探索する3Dアクション。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：Token Gremlin（@TokenGremlin）`,
    developer: 'Token Gremlin（@TokenGremlin）',
    developer_x: '@TokenGremlin',
    developer_website: '',
    official_url: 'https://vespers-requiem.tokengremlin.chatgpt.site/',
    x_url: 'https://x.com/TokenGremlin',
    x_post_url: 'https://x.com/TokenGremlin/status/2131539183445446770',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
  },

  // 201. 首振りメーカー — 写真やイラストを音楽に合わせて動かす
  {
    id: '201',
    title: '首振りメーカー — 写真やイラストを音楽に合わせて動かす',
    slug: 'kubi-maker',
    description: '写真やイラストを音楽に合わせて動かす',
    detail_description: `首振りメーカー — 写真やイラストを音楽に合わせて動かすは、写真やイラストを音楽に合わせて動かす。

## ゲームの内容
写真やイラストを音楽に合わせて動かす。

## おすすめポイント
- ブラウザでそのまま遊べます
- マウス / タッチで操作します

## 操作方法
マウス / タッチで操作します。

## 制作者情報
制作者：コツラボ（@baga_king0）`,
    developer: 'コツラボ（@baga_king0）',
    developer_x: '@baga_king0',
    developer_website: '',
    official_url: 'https://kubi.hitorikoubou.com/',
    x_url: 'https://x.com/baga_king0',
    x_post_url: 'https://x.com/baga_king0/status/2131352156351668553',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'その他',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-10T00:00:00Z',
    related_games: [],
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
  { game_id: '2', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '3', genre_id: '5' }, // 謎解き
  { game_id: '4', genre_id: '4' }, // パズル
  { game_id: '5', genre_id: '7' }, // シミュレーション
  { game_id: '6', genre_id: '1' }, // アクション
  { game_id: '7', genre_id: '7' }, // シミュレーション
  { game_id: '8', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '9', genre_id: '5' }, // 謎解き
  { game_id: '10', genre_id: '6' }, // ホラー
  { game_id: '11', genre_id: '7' }, // シミュレーション
  { game_id: '12', genre_id: '1' }, // アクション
  { game_id: '13', genre_id: '7' }, // シミュレーション
  { game_id: '14', genre_id: '1' }, // アクション
  { game_id: '15', genre_id: '9' }, // 放置・インクリメンタル
  { game_id: '16', genre_id: '10' }, // ボード・カード
  { game_id: '17', genre_id: '5' }, // 謎解き
  { game_id: '18', genre_id: '7' }, // シミュレーション
  { game_id: '19', genre_id: '5' }, // 謎解き
  { game_id: '20', genre_id: '1' }, // アクション
  { game_id: '21', genre_id: '4' }, // パズル
  { game_id: '22', genre_id: '7' }, // シミュレーション
  { game_id: '23', genre_id: '1' }, // アクション
  { game_id: '24', genre_id: '1' }, // アクション
  { game_id: '25', genre_id: '4' }, // パズル
  { game_id: '26', genre_id: '13' }, // 音楽・リズム
  { game_id: '27', genre_id: '7' }, // シミュレーション
  { game_id: '28', genre_id: '5' }, // 謎解き
  { game_id: '29', genre_id: '1' }, // アクション
  { game_id: '30', genre_id: '4' }, // パズル
  { game_id: '31', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '32', genre_id: '1' }, // アクション
  { game_id: '33', genre_id: '1' }, // アクション
  { game_id: '34', genre_id: '5' }, // 謎解き
  { game_id: '35', genre_id: '7' }, // シミュレーション
  { game_id: '36', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '37', genre_id: '7' }, // シミュレーション
  { game_id: '38', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '39', genre_id: '1' }, // アクション
  { game_id: '40', genre_id: '5' }, // 謎解き
  { game_id: '41', genre_id: '1' }, // アクション
  { game_id: '42', genre_id: '1' }, // アクション
  { game_id: '43', genre_id: '13' }, // 音楽・リズム
  { game_id: '44', genre_id: '5' }, // 謎解き
  { game_id: '45', genre_id: '1' }, // アクション
  { game_id: '46', genre_id: '1' }, // アクション
  { game_id: '47', genre_id: '4' }, // パズル
  { game_id: '48', genre_id: '7' }, // シミュレーション
  { game_id: '49', genre_id: '4' }, // パズル
  { game_id: '50', genre_id: '1' }, // アクション
  { game_id: '51', genre_id: '7' }, // シミュレーション
  { game_id: '52', genre_id: '5' }, // 謎解き
  { game_id: '53', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '54', genre_id: '1' }, // アクション
  { game_id: '55', genre_id: '5' }, // 謎解き
  { game_id: '56', genre_id: '7' }, // シミュレーション
  { game_id: '57', genre_id: '7' }, // シミュレーション
  { game_id: '58', genre_id: '7' }, // シミュレーション
  { game_id: '59', genre_id: '4' }, // パズル
  { game_id: '60', genre_id: '5' }, // 謎解き
  { game_id: '61', genre_id: '5' }, // 謎解き
  { game_id: '62', genre_id: '4' }, // パズル
  { game_id: '63', genre_id: '7' }, // シミュレーション
  { game_id: '64', genre_id: '6' }, // ホラー
  { game_id: '65', genre_id: '4' }, // パズル
  { game_id: '66', genre_id: '7' }, // シミュレーション
  { game_id: '67', genre_id: '7' }, // シミュレーション
  { game_id: '68', genre_id: '7' }, // シミュレーション
  { game_id: '69', genre_id: '7' }, // シミュレーション
  { game_id: '70', genre_id: '1' }, // アクション
  { game_id: '71', genre_id: '7' }, // シミュレーション
  { game_id: '72', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '73', genre_id: '4' }, // パズル
  { game_id: '74', genre_id: '1' }, // アクション
  { game_id: '75', genre_id: '7' }, // シミュレーション
  { game_id: '76', genre_id: '1' }, // アクション
  { game_id: '77', genre_id: '7' }, // シミュレーション
  { game_id: '78', genre_id: '1' }, // アクション
  { game_id: '79', genre_id: '1' }, // アクション
  { game_id: '80', genre_id: '7' }, // シミュレーション
  { game_id: '81', genre_id: '4' }, // パズル
  { game_id: '82', genre_id: '7' }, // シミュレーション
  { game_id: '83', genre_id: '1' }, // アクション
  { game_id: '84', genre_id: '1' }, // アクション
  { game_id: '85', genre_id: '7' }, // シミュレーション
  { game_id: '86', genre_id: '3' }, // シューティング
  { game_id: '87', genre_id: '4' }, // パズル
  { game_id: '88', genre_id: '4' }, // パズル
  { game_id: '89', genre_id: '1' }, // アクション
  { game_id: '90', genre_id: '12' }, // スポーツ
  { game_id: '91', genre_id: '1' }, // アクション
  { game_id: '92', genre_id: '1' }, // アクション
  { game_id: '93', genre_id: '1' }, // アクション
  { game_id: '94', genre_id: '1' }, // アクション
  { game_id: '95', genre_id: '4' }, // パズル
  { game_id: '96', genre_id: '7' }, // シミュレーション
  { game_id: '97', genre_id: '4' }, // パズル
  { game_id: '98', genre_id: '1' }, // アクション
  { game_id: '99', genre_id: '4' }, // パズル
  { game_id: '100', genre_id: '1' }, // アクション
  { game_id: '101', genre_id: '4' }, // パズル
  { game_id: '102', genre_id: '7' }, // シミュレーション
  { game_id: '103', genre_id: '7' }, // シミュレーション
  { game_id: '104', genre_id: '4' }, // パズル
  { game_id: '105', genre_id: '7' }, // シミュレーション
  { game_id: '106', genre_id: '7' }, // シミュレーション
  { game_id: '107', genre_id: '4' }, // パズル
  { game_id: '108', genre_id: '12' }, // スポーツ
  { game_id: '109', genre_id: '7' }, // シミュレーション
  { game_id: '110', genre_id: '11' }, // レース
  { game_id: '111', genre_id: '7' }, // シミュレーション
  { game_id: '112', genre_id: '4' }, // パズル
  { game_id: '113', genre_id: '3' }, // シューティング
  { game_id: '114', genre_id: '11' }, // レース
  { game_id: '115', genre_id: '3' }, // シューティング
  { game_id: '116', genre_id: '4' }, // パズル
  { game_id: '117', genre_id: '1' }, // アクション
  { game_id: '118', genre_id: '7' }, // シミュレーション
  { game_id: '119', genre_id: '15' }, // その他
  { game_id: '120', genre_id: '15' }, // その他
  { game_id: '121', genre_id: '15' }, // その他
  { game_id: '122', genre_id: '15' }, // その他
  { game_id: '123', genre_id: '15' }, // その他
  { game_id: '124', genre_id: '15' }, // その他
  { game_id: '125', genre_id: '15' }, // その他
  { game_id: '126', genre_id: '15' }, // その他
  { game_id: '127', genre_id: '15' }, // その他
  { game_id: '128', genre_id: '15' }, // その他
  { game_id: '129', genre_id: '15' }, // その他
  { game_id: '130', genre_id: '15' }, // その他
  { game_id: '131', genre_id: '15' }, // その他
  { game_id: '132', genre_id: '15' }, // その他
  { game_id: '133', genre_id: '15' }, // その他
  { game_id: '134', genre_id: '15' }, // その他
  { game_id: '135', genre_id: '15' }, // その他
  { game_id: '136', genre_id: '15' }, // その他
  { game_id: '137', genre_id: '15' }, // その他
  { game_id: '138', genre_id: '15' }, // その他
  { game_id: '139', genre_id: '15' }, // その他
  { game_id: '140', genre_id: '15' }, // その他
  { game_id: '141', genre_id: '15' }, // その他
  { game_id: '142', genre_id: '15' }, // その他
  { game_id: '143', genre_id: '15' }, // その他
  { game_id: '144', genre_id: '15' }, // その他
  { game_id: '145', genre_id: '15' }, // その他
  { game_id: '146', genre_id: '15' }, // その他
  { game_id: '147', genre_id: '15' }, // その他
  { game_id: '148', genre_id: '15' }, // その他
  { game_id: '149', genre_id: '15' }, // その他
  { game_id: '150', genre_id: '15' }, // その他
  { game_id: '151', genre_id: '15' }, // その他
  { game_id: '152', genre_id: '15' }, // その他
  { game_id: '153', genre_id: '15' }, // その他
  { game_id: '154', genre_id: '15' }, // その他
  { game_id: '155', genre_id: '15' }, // その他
  { game_id: '156', genre_id: '15' }, // その他
  { game_id: '157', genre_id: '15' }, // その他
  { game_id: '158', genre_id: '15' }, // その他
  { game_id: '159', genre_id: '15' }, // その他
  { game_id: '160', genre_id: '15' }, // その他
  { game_id: '161', genre_id: '15' }, // その他
  { game_id: '162', genre_id: '15' }, // その他
  { game_id: '163', genre_id: '15' }, // その他
  { game_id: '164', genre_id: '15' }, // その他
  { game_id: '165', genre_id: '15' }, // その他
  { game_id: '166', genre_id: '15' }, // その他
  { game_id: '167', genre_id: '15' }, // その他
  { game_id: '168', genre_id: '15' }, // その他
  { game_id: '169', genre_id: '15' }, // その他
  { game_id: '170', genre_id: '15' }, // その他
  { game_id: '171', genre_id: '15' }, // その他
  { game_id: '172', genre_id: '15' }, // その他
  { game_id: '173', genre_id: '15' }, // その他
  { game_id: '174', genre_id: '15' }, // その他
  { game_id: '175', genre_id: '15' }, // その他
  { game_id: '176', genre_id: '15' }, // その他
  { game_id: '177', genre_id: '15' }, // その他
  { game_id: '178', genre_id: '15' }, // その他
  { game_id: '179', genre_id: '15' }, // その他
  { game_id: '180', genre_id: '15' }, // その他
  { game_id: '181', genre_id: '15' }, // その他
  { game_id: '182', genre_id: '15' }, // その他
  { game_id: '183', genre_id: '15' }, // その他
  { game_id: '184', genre_id: '15' }, // その他
  { game_id: '185', genre_id: '15' }, // その他
  { game_id: '186', genre_id: '15' }, // その他
  { game_id: '187', genre_id: '15' }, // その他
  { game_id: '188', genre_id: '15' }, // その他
  { game_id: '189', genre_id: '15' }, // その他
  { game_id: '190', genre_id: '15' }, // その他
  { game_id: '191', genre_id: '15' }, // その他
  { game_id: '192', genre_id: '15' }, // その他
  { game_id: '193', genre_id: '15' }, // その他
  { game_id: '194', genre_id: '15' }, // その他
  { game_id: '195', genre_id: '15' }, // その他
  { game_id: '196', genre_id: '15' }, // その他
  { game_id: '197', genre_id: '15' }, // その他
  { game_id: '198', genre_id: '15' }, // その他
  { game_id: '199', genre_id: '15' }, // その他
  { game_id: '200', genre_id: '15' }, // その他
  { game_id: '201', genre_id: '15' }, // その他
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
