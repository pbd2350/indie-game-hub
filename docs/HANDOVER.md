引き継ぎ資料（現在の構成）
作成日: 2026-12-16 / 基準コミット: 4cccd06（更新日: 2026-12-17、以降のデータ補完は未コミット）

■ 1. プロジェクト概要
- サイト名: 暇つぶしブラウザゲーム（旧名: INDIE GAME HUB。表示名のみ変更、URLは同じ）
- 公開URL: https://indie-game-hub.netlify.app/
- 内容: 日本の個人・小規模チーム制作のブラウザゲーム417作品を集めた発見サイト。ゲーム本体は各制作者の公式サイトで遊ぶ（外部リンク方式）。登録・決済・サーバーDBなしの静的サイト。
- 技術: Next.js 16.5.1 (App Router) / React / TypeScript / Tailwind CSS v4 / Geistフォント

■ 2. Git・デプロイ
- リモート: git@github.com:pbd2350/indie-game-hub.git（SSH方式）
- ブランチ: main（HEAD 4cccd06、リモートと一致。データ補完の変更は作業ツリーに未コミットで残っている）
- デプロイ: mainへpushするとNetlifyが自動でビルド・公開する（`npm run build` = ゲーム検証 + next build）
- push時の鍵: このMacでは ~/.ssh/id_ed25519_github_pbd2350（公開鍵指紋 SHA256:3uJWFxMclk594aYD9UFJmXKqBExyZhOoqP+QVdLLP6c / ~/.ssh/config にgithub.com用設定済み）。秘密鍵は絶対に共有・コミットしないこと。別PCから行う場合は各自のSSH鍵かトークンが必要
- gh CLI は ~/.local/bin/gh に導入済みだが未認証（SSH方式のため不要）

■ 3. ディレクトリ構成
- src/app/ … 画面（下記5参照）
- src/components/ … 共通部品（game-card / game-tile / games-explorer / favorite-button / share-buttons / history-tracker / review-box / kids-toggle / dark-toggle / language-selector / google-translate / my-games-list / layout(header,footer)）
- src/data/games.json … ゲームデータの唯一の出典（ゲーム201件＋ジャンル15件）
- src/data/games.ts … games.jsonの読み取り専用アダプタ（不足項目の自動補完・詳細文の自動生成・型定義・取得ヘルパー）。通常は編集しない
- src/lib/game-select.ts … 選出判定（大人向け/厳格/キッズ向け/本格インディー）の純粋関数
- src/lib/user-data.ts … localStorage保存（お気に入り・履歴・評価メモ・キッズ/ダーク設定）の読み書きとuseSyncExternalStore用スナップショット
- src/lib/furigana.tsx … 主要タイトルのふりがな辞書（15語）
- src/lib/utils.ts … 汎用ユーティリティ
- scripts/validate-games.mjs … games.json検証（npm run validate / build時に自動実行）
- templates/game-card.example.json … ゲーム追加用テンプレート
- docs/GAME_ADDITION.md … ゲーム追加手順書（必読）
- docs/streamers.md … ショート動画配信者のティア分けリスト（Tier A=毎日 / Tier B=週1確認）
- docs/daily-workflow.md … 日次更新フロー（ゲーム追加＋動画収集ループと注意点）
- docs/streamer-check-state.json … 配信者ごとの前回チェック時点のショートID一覧。日付ではなくID差分で新着を判定する
- docs/HANDOVER.md … 本資料
- supabase/schema.sql、src/lib/supabase/、src/types/database.types.ts … 管理画面用の旧Supabase関連コード。Supabaseプロジェクトは削除済みのため現在は未使用（再導入時の参考として残置）
- public/ … 現在なし（スターター用SVGを削除済み）。faviconは src/app/favicon.ico のまま

■ 4. ゲームデータ設計
- 1ゲーム = games.json のオブジェクト1件。末尾へ1件追加するだけで掲載できる（手順は docs/GAME_ADDITION.md）
- 必須項目: id（連番を順に追加）/ title / slug（小文字英数字とハイフン、一意）/ description（必須。タイトルと同一にすると検索対象外になる）
- 任意項目は games.ts アダプタが補完する（detail_description省略時は自動生成、genre既定「その他」、controls既定「マウス / タッチ」など）
- 検証: `npm run validate` でID連番・slug/title重複・必須項目・genreの妥当性をチェック。ビルド時にも実行されるため、不正な追加はデプロイ前に失敗する
- Web表示ルール: 公式URLが無い作品とリンク先で遊べない作品（is_available=false）は、カード情報はgames.jsonに残したまま全ページとsitemapから除外する（再追加時の重複防止のためカード自体は削除しない。URLを入れて遊べるようになれば自動で再表示される）
- 選出判定（src/lib/game-select.ts）:
  * 大人向け（isAdultGame）: genre=ホラー、またはタイトルに「浮気/死ぬ/ジャンプスケア/ゾンビ」を含む（現在5作品）。キッズモードとトップページで非表示。ゲーム一覧・詳細・お気に入りページでは見られる
  * 厳格モード除外（isStrictExcluded）: タイトルに「うんこ/フン/鼻の角栓/埋没毛」を含む4作品。キッズ厳格時のみ非表示
  * キッズ向け（isKidSuitable）: 大人向けでなく、公式URLと実説明がある作品（現在358作品 → /kids）
  * 本格インディー（isHonkakuIndie）: シミュレーション/RPG/シューティング＋説明＋公式URLあり（現在29作品 → /featured/honkaku-indie）

■ 5. 画面と機能（src/app）
- / （トップ）: 入口ガチャレイヤー（1日1回、画面全面でランダム1本＋横にショート動画をミュート自動再生。「遊ぶ」=公式サイトを新しいタブ、「他のゲームを探す」で閉じてトップ操作可）＋ヒーロー＋検索フォーム、ピックアップ2件、新着12件、人気6件、ジャンル案内。大人向け5作品は常に除外。個人のお気に入り/履歴セクションはデータがある場合のみ表示
- /games: 検索（タイトル/説明/制作者）・ジャンル（件数付き）・対応端末・料金の絞り込みと並び順（おすすめ/新着/名前）。条件はURLパラメータに同期。モバイルはフィルター折りたたみ式
- /games/[slug]: タイル表示、公式サイトへ遊びに行くボタン、ゲーム情報（端末/言語/操作方法/ジャンル/プレイ人数/料金）、詳細紹介（Markdown描画対応）、関連ゲーム（同ジャンルから自動補完 最大4件）、お気に入り・X/LINE/コピー共有、履歴記録、評価メモ（端末のみ）
- /genres、/genres/[slug]: ジャンル一覧とジャンル別一覧（gameGenresで判定）
- /kids: 小学生向け358作品＋キッズモード切替（通常/厳格）
- /favorites、/history: 端末内のお気に入り・最近見た一覧（各localStorageの内容を表示、履歴は直近20件・消去ボタンあり）
- /mypage（私の棚）: お気に入り・履歴・自分の評価・よく見たゲームを集約した個人ページ（noindex）
- /featured ほか6特集: 今週のおすすめ（掲載日新しい順10件）/ Xで話題になったゲーム（告知投稿URLあり31件）/ 本格インディー特集（29件）/ 診断ゲーム特集（8件）/ スマホで遊べる無料ゲーム（197件）/ 短時間で終わる暇つぶしゲーム（所要時間の記載がある5分以内の作品。play_time項目があるもの）
- /ranking、/new、/ranking/trending: ランキング・新着系の表示ページ（下記「残課題」参照）
- /about、/privacy、/terms、/contact、/submit: 静的ページ・フォーム。/contactはFormSubmit送信（送信先はサーバー専用環境変数CONTACT_EMAIL（画面・JSには表示しない）。FormSubmitの有効化は完了済み（2026-12-28）。旧NEXT_PUBLIC_CONTACT_EMAILは削除済み）、/submitは未接続
- /admin/*: 管理画面の旧Supabase接続コード。現状は使えない（環境変数未設定）

■ 6. 端末内保存データ（localStorageキー）
- igh:favorites … お気に入りslug一覧
- igh:history … 閲覧履歴（最新20件、slug/title/日時）
- igh:reviews … 作品ごとの自分の星評価とメモ（公開されません）
- igh:kids-mode … キッズレベル（0=オフ/1=通常/2=厳格）
- igh:dark-mode … ダークモード（on/off、未設定時はOS設定に追随）
- igh:welcome-gacha-date … 入口ガチャレイヤーを最後に表示した日付（YYYY-MM-DD）。同日は再表示しない
いずれもサーバー送信なし。別端末・別ブラウザとは同期しない。

■ 7. SEOの現在の状態
- サイト名: 暇つぶしブラウザゲーム。トップタイトル「暇つぶしブラウザゲーム｜無料で遊べる個人制作ゲーム集」
- 全ページ固有のtitle/description/canonical/OG設定済み。作品ページは「作品名｜暇つぶしブラウザゲーム」
- sitemap.xml自動生成: 430URL（静的ページ19＋有効ジャンル13＋検索対象ゲーム398件）。robots.txtは/admin・/favorites・/history・/mypageを除外
- 構造化データ: 全ページにWebSite（サイト内検索）、作品ページにVideoGameとBreadcrumb
- 薄いページ対策: 説明文がタイトルと同一の作品は2件のみで、いずれも公式URL無しのため非表示（説明を充実させれば自動で戻る）
- ゲーム画像: 公式ページのog:imageを162作品に登録し、詳細ページのOG画像・ヒーローとカード表示に使用（無い作品はジャンル別タイル画像）。プレイ画面スクリーンショット（public/games/）も15作品に登録。旧Unsplash画像は除去済み
- 未実施: Google Search Consoleへの登録とsitemap送信（アカウント側作業が必要）
- 多言語表示: 英語（/en/）・簡体字中国語（/zh/）・ヒンディー語（/hi/）に対応。URLプレフィックスはproxy（src/proxy.ts）が日本語ルートへrewriteし、表示はGoogle翻訳ウィジェット（components/google-translate.tsx）が実行時に自動翻訳する。初回はAccept-Languageで自動判定（日本語環境では従来通り無変化）、ヘッダーの言語セレクタで切替可。sitemapは日本語URLのみ

■ 8. 開発手順
- 通常（別PC含む）: npm install → npm run dev / npm run build / npm run validate
- このMacでの注意: Nodeは /tmp/node-v20.19.0-darwin-x64/bin/node にあり、npmのリンクが壊れているため、必要に応じて PATH="/tmp/node-v20.19.0-darwin-x64/bin:$PATH" として ./node_modules/.bin/next build 等で実行する（Netlify側のnpmには影響なし）
- ゲーム追加時は docs/GAME_ADDITION.md の手順に従い、末尾追加→validate→build→コミット/push の順で進める

■ 9. 既知の残課題（次の担当者向け）
- ランキングと新着の表示根拠が実態と一致していない: /ranking は先頭10件を「直近7日間集計」と表示、/new は全作品を新着順と表示するが実際は配列順。直す場合は集計の実体を持たせるか表示を正直にする
- ジャンル一覧（/genres）の件数は実データ集計に修正済み（2026-12-20）。ゲーム側のgameGenresも実データ連動済み
- データ不足: 説明文がタイトルのみの作品2件（ID121・134、いずれも表示対象外） / 公式URL空3件（ID4・121・134、Web非表示） / 制作者不明8件（ID4・93・105・121・134・231・324・417 Slice That Fish!。validate警告として31件表示される）。リンク先到達確認で遊べないと確認した2件（SkyTrap・ダーツ・ブルズアイ、404）と、まとめ記事URLしかない13件・BMX Mountain（ログイン必須のため掲示終了）も合わせて16件を非表示指定済み。表示対象は398作品。プレイ動画（youtube_shorts）は114本を79作品に登録済み（全件oEmbed確認済み）
- 公開レビュー・全体ランキング・コメント・スコア共有は未実装（サーバーDBが必要。評価メモは端末内のみ）
- 特集カードのカバー画像は外部画像のまま（img要素、警告1件）。ゲームサムネイルはタイル表示に置き換え済み
- 管理画面（/admin）とSupabase連携はプロジェクト削除済みのため未接続。復活させる場合はSupabase再作成＋環境変数設定が必要
- ダークモードは既存の色クラスをCSSでremapする方式で実装。新しい画面を作る時はライト前提の色クラスで書けば自動でダーク化される

■ 10. 直近のコミット履歴（新しい順）
- d1f8940 ゲームデータをgames.jsonへ一本化し追加テンプレートと検証を追加
- 77ffab0 トップページに大人向け作品を表示しないよう変更
- 97de092 サイト名を暇つぶしブラウザゲームへ変更しSEOメタデータ・サイトマップ・構造化データを整備
- 7e58c44 特集404解消・詳細Markdown描画・タイル化・トップ短縮・キッズ厳格・ダークモードを実装
- fc6be22 各ページへ組み込みキッズモード・特集ページを追加
- ae75201 検索・フィルター実働化とお気に入り・履歴・評価メモの基盤を追加
- 1cd92c6 PCバッジ表示と制作者Xリンクを修正
- cdc71af ゲームデータを復旧し重複削除・IDを1-201に連番化（201作品）
- 46e65d0 重複ゲームを削除しIDを1-201に振り直しソート（201作品）※この時点のファイルは破損していた

■ 11. 引き継ぎ後チェックリスト
1. git status がクリーンか、git push がSSHで通るか確認（ssh -T git@github.com）
2. npm run validate で 201作品OK（警告238件は既知）を確認
3. npm run build が成功することを確認（233ページ前後）
4. 変更をpushしたらNetlifyでデプロイが始まることを確認（通常数分）
5. ゲーム追加は必ず末尾追加＋validate通過後にコミットすること
