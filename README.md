# 暇つぶしブラウザゲーム

日本の個人・小規模チームが制作した無料ブラウザゲームを集めた発見サイトです。
ゲーム本体は各制作者の公式サイトで遊び、本サイトは検索・ジャンル別・特集など「探す」ための案内役を担います。

公開サイト: https://indie-game-hub.netlify.app/

## 開発

```bash
npm install
npm run dev        # http://localhost:3000
```

Node.js 20 以上を前提としています（`npm run build` の前にゲームデータの検証が自動実行されます）。

## ゲームの追加

ゲームデータの唯一の出典は `src/data/games.json` です（1作品 = JSONオブジェクト1件）。
末尾にカードを1件追加するだけで掲載できます。手順とフィールドの説明は
[docs/GAME_ADDITION.md](docs/GAME_ADDITION.md) と `templates/game-card.example.json` を見てください。

```bash
npm run validate   # games.json の検証（ID連番・重複・必須項目チェック）
```

## データファイル構成

| ファイル | 役割 |
|---|---|
| `src/data/games.json` | ゲーム情報カード201件＋ジャンル15件（唯一の出典） |
| `src/data/games.ts` | `games.json` を読み取り、不足項目を補完して型付きで公開するアダプタ |
| `src/lib/game-select.ts` | キッズ判定・特集選出などの純粋関数 |
| `src/lib/user-data.ts` | お気に入り・履歴・評価メモ・キッズ/ダーク設定（端末内localStorage） |
| `scripts/validate-games.mjs` | 追加時チェック（`npm run build` に組み込み済み） |
| `templates/game-card.example.json` | 追加用テンプレート |

旧 `src/data/game-cards.ts` は未使用の重複データだったため廃止しました（履歴から復元可能）。

## デプロイ

`main` ブランチへpushすると Netlify が自動デプロイします（ビルド前に `scripts/validate-games.mjs` が実行されます）。

## 補足

- 管理画面（`/admin`）と `supabase/`・`src/lib/supabase/` は将来のSupabase再導入用の残置コードです。現在の公開サイトでは使用していません。
- 旧サイト名は「INDIE GAME HUB」でした。表示名のみ変更し、URL（netlify.appのサブドメイン）はそのままです。
