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

  // 4. ブロックパズル (블록 퍼즐)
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

  // 5. 遊んだゲームで年齢がバレる！？はID 1で既に登録済み
  // 6. 浮気した夫はどこまで逃げられるか
  {
    id: '6',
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

  // 7. ジオード割り
  {
    id: '7',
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

  // 8. 好きシチュまとメーカー
  {
    id: '8',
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
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop',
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

  // 9. マルゴオリ
  {
    id: '9',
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

  // 10. 鼻の角栓除去
  {
    id: '10',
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

  // 11. オタクディープ度診断
  {
    id: '11',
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

  // 12. 最後のエレベーター
  {
    id: '12',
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

  // 13. プリンぷるん
  {
    id: '13',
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
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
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

  // 14. フィンガーパワー
  {
    id: '14',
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
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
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
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 15. にんげんなでなで
  {
    id: '15',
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
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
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
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 16. Aftershock
  {
    id: '16',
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
    official_url: '',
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

  // 17. スマホを置くゲーム
  {
    id: '17',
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
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop',
    platform: ['スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'タッチ',
    genre: '放置・インクリメンタル',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 18. パワーオセロ3D
  {
    id: '18',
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
    developer: '不明',
    developer_x: '',
    developer_website: '',
    official_url: '',
    x_url: '',
    x_post_url: null,
    thumbnail_url: 'https://images.unsplash.com/photo-1617145791184-d33a3d45e6b1?w=800&auto=format&fit=crop',
    platform: ['PC', 'スマートフォン'],
    player_count: '1人',
    price_type: '無料',
    language: ['日本語'],
    controls: 'マウス / タッチ',
    genre: 'ボード・カード',
    is_featured: false,
    is_new: true,
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 19. 予測変換
  {
    id: '19',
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
    official_url: '',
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
    published_at: '2026-12-05T00:00:00Z',
    related_games: [],
  },

  // 20. 龍のヒゲ ∞
  {
    id: '20',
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

  // 21. 個性診断 3D
  {
    id: '21',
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

  // 22. 流しマッチョメン Professional
  {
    id: '22',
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

  // 23. アメナゾリ
  {
    id: '23',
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

  // 24. 残り1%
  {
    id: '24',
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

  // 25. 白線を歩く
  {
    id: '25',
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

  // 26. マキワリ
  {
    id: '26',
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

  // 27. ミルフィーユのフィルムをはがすゲーム
  {
    id: '27',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1558911699-49269b91f800?w=800&auto=format&fit=crop',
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

  // 28. クチブエ
  {
    id: '28',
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

  // 29. ツヅキガキ
  {
    id: '29',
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

  // 30. 博士の試薬棚
  {
    id: '30',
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

  // 31. 突入30秒
  {
    id: '31',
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

  // 32. 砂漠に落としたコンタクト
  {
    id: '32',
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

  // 33. ホリヤッコ
  {
    id: '33',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1569720022415-799062e729dc?w=800&auto=format&fit=crop',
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

  // 34. 巨人、壁を蹴るのがへた
  {
    id: '34',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1577530879348-b1a139d1ecad?w=800&auto=format&fit=crop',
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

  // 35. 自販機、ぶん投げ。
  {
    id: '35',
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

  // 36. あなたの年齢を当てます
  {
    id: '36',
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
    x_post_url: 'https://x.com/kepikepi_X/status/2124818930967695590',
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

  // 37. アイメイクシミュレーター
  {
    id: '37',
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

  // 38. 埋没毛ほじほじ
  {
    id: '38',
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

  // 39. 3D彫刻シミュレーター
  {
    id: '39',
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

  // 40. フンおとし
  {
    id: '40',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1543172013-c06c5d26624d?w=800&auto=format&fit=crop',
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

  // 41. PLATE PANIC
  {
    id: '41',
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

  // 42. 鍵を開けろ！
  {
    id: '42',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1559254515-c8e77e9823ad?w=800&auto=format&fit=crop',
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

  // 43. スイスギ
  {
    id: '43',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1558706138-5fd6c830ec4d?w=800&auto=format&fit=crop',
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

  // 44. スナイパーキューピット3D
  {
    id: '44',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1542632418-66beb69714c4?w=800&auto=format&fit=crop',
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

  // 45. ハナフデ
  {
    id: '45',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1549490347-864993cf319d?w=800&auto=format&fit=crop',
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

  // 46. NAND2RISCV
  {
    id: '46',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop',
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

  // 47. 描いた幽波紋でラッシュするゲーム
  {
    id: '47',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop',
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

  // 48. 釣れ！金塊を！
  {
    id: '48',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1544537577-b57cadd7645f?w=800&auto=format&fit=crop',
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

  // 49. ハンドレットミラー
  {
    id: '49',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1550738819-74ccbffa98d1?w=800&auto=format&fit=crop',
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

  // 50. チャバシラ
  {
    id: '50',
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

  // 51. 名画のおなおし屋
  {
    id: '51',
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

  // 52. インターネットおおきなかぶ
  {
    id: '52',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1603452609457-1425c77d04bb?w=800&auto=format&fit=crop',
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

  // 53. 書道シミュレーター3D
  {
    id: '53',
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

  // 54. 一息で何歳まで
  {
    id: '54',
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
    controls: 'マウス / タッチ',
    genre: '謎解き',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 55. あなたの指は何よりも大切です
  {
    id: '55',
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

  // 56. スワイプで加速する牛
  {
    id: '56',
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

  // 57. 情報量ダービー
  {
    id: '57',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop',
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

  // 58. トルコアイス3D
  {
    id: '58',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop',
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

  // 59. 人生のレールから外れないようにするゲーム
  {
    id: '59',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1504198351097-3e4196518e27?w=800&auto=format&fit=crop',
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

  // 60. たこ焼き日和
  {
    id: '60',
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

  // 61. 都道府県ゲーム
  {
    id: '61',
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

  // 62. 地下通路
  {
    id: '62',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1561041935-38dc2d6bb3e5?w=800&auto=format&fit=crop',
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

  // 63. 8236分の1
  {
    id: '63',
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

  // 64. ひと筆ハンマー
  {
    id: '64',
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

  // 65. 多数派にならないと死ぬゲーム
  {
    id: '65',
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

  // 66. ジャンプスケアトレーナー
  {
    id: '66',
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

  // 67. 球審ジャッジ
  {
    id: '67',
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

  // 68. なかよしケーキシミュレーター
  {
    id: '68',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1552506572-99f0d02c7c6e?w=800&auto=format&fit=crop',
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

  // 69. オムライスシミュレーター
  {
    id: '69',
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

  // 70. ブランコマスター
  {
    id: '70',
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

  // 71. 炎上シミュレーター
  {
    id: '71',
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
    controls: 'マウス / タッチ',
    genre: 'シミュレーション',
    is_featured: false,
    is_new: true,
    published_at: '2026-11-16T00:00:00Z',
    related_games: [],
  },

  // 72. 全国9000駅 靴とばし
  {
    id: '72',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1543163627-2823e64215b7?w=800&auto=format&fit=crop',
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

  // 73. TKG道
  {
    id: '73',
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
    thumbnail_url: 'https://images.unsplash.com/photo-1525352457866-921c9f9c03cc?w=800&auto=format&fit=crop',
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

  // 74. あっというまに
  {
    id: '74',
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

  // 75. 県境王
  {
    id: '75',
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
  { game_id: '6', genre_id: '7' }, // シミュレーション
  { game_id: '7', genre_id: '1' }, // アクション
  { game_id: '8', genre_id: '7' }, // シミュレーション
  { game_id: '9', genre_id: '7' }, // シミュレーション
  { game_id: '10', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '11', genre_id: '5' }, // 謎解き
  { game_id: '12', genre_id: '6' }, // ホラー
  { game_id: '13', genre_id: '7' }, // シミュレーション
  { game_id: '14', genre_id: '1' }, // アクション
  { game_id: '15', genre_id: '7' }, // シミュレーション
  { game_id: '16', genre_id: '1' }, // アクション
  { game_id: '17', genre_id: '9' }, // 放置・インクリメンタル
  { game_id: '18', genre_id: '10' }, // ボード・カード
  { game_id: '19', genre_id: '5' }, // 謎解き
  { game_id: '20', genre_id: '7' }, // シミュレーション
  { game_id: '21', genre_id: '5' }, // 謎解き
  { game_id: '22', genre_id: '1' }, // アクション
  { game_id: '23', genre_id: '4' }, // パズル
  { game_id: '24', genre_id: '7' }, // シミュレーション
  { game_id: '25', genre_id: '1' }, // アクション
  { game_id: '26', genre_id: '1' }, // アクション
  { game_id: '27', genre_id: '4' }, // パズル
  { game_id: '28', genre_id: '13' }, // 音楽・リズム
  { game_id: '29', genre_id: '7' }, // シミュレーション
  { game_id: '30', genre_id: '5' }, // 謎解き
  { game_id: '31', genre_id: '1' }, // アクション
  { game_id: '32', genre_id: '4' }, // パズル
  { game_id: '33', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '34', genre_id: '1' }, // アクション
  { game_id: '35', genre_id: '1' }, // アクション
  { game_id: '36', genre_id: '5' }, // 謎解き
  { game_id: '37', genre_id: '7' }, // シミュレーション
  { game_id: '38', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '39', genre_id: '7' }, // シミュレーション
  { game_id: '40', genre_id: '14' }, // ネタ・バカゲー
  { game_id: '41', genre_id: '1' }, // アクション
  { game_id: '42', genre_id: '5' }, // 謎解き
  { game_id: '43', genre_id: '1' }, // アクション
  { game_id: '44', genre_id: '1' }, // アクション
  { game_id: '45', genre_id: '13' }, // 音楽・リズム
  { game_id: '46', genre_id: '5' }, // 謎解き
  { game_id: '47', genre_id: '1' }, // アクション
  { game_id: '48', genre_id: '1' }, // アクション
  { game_id: '49', genre_id: '4' }, // パズル
  { game_id: '50', genre_id: '7' }, // シミュレーション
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
