# ReMedica（リメディカ）

中古医療機器・医療用備品の越境マーケットプレイス。運営：A&G企画株式会社。

## いまの状態（デモ版）

- Next.js（App Router）で3つのアプリを1つのリポジトリ・1つのVercelプロジェクトで構成
  - 購入者アプリ：`/`
  - 販売者管理：`/seller`
  - A&G管理：`/admin`
- **Supabase未接続**。データは `lib/data.js` のデモデータをメモリ上で使っている（再読み込みで元に戻る）
- 各アプリのログイン画面に「TESTアカウントでログイン」ボタンあり

## TESTアカウント（デモ）

| アプリ | アカウント |
|---|---|
| 購入者 | buyer@test.jp ほか（ログイン画面のボタン） |
| 販売者 | owner@test-seller.jp（オーナー）／manager@…／staff@…、審査中の販売者 owner@bangkokmedi.example |
| A&G | super@test-ag.jp（スーパー管理者）／admin@／accounting@／operator@ |

## Supabase の準備

1. Supabase の SQL Editor に `supabase/schema.sql` を貼って実行
2. 続けて `supabase/seed.sql` を実行（TEST販売者・購入者・A&Gスタッフ・サンプル商品・取引）
3. Vercel の環境変数に `.env.example` の値を設定

## 構成

- `app/(buyer)` 購入者アプリ／`app/seller` 販売者管理／`app/admin` A&G管理／`app/invoice` 請求書・輸出書類（英語）
- `lib/data.js` デモデータ、`lib/store.jsx` 状態と取引の処理、`lib/i18n.js` 画面の翻訳（11言語）
- `components/` 共通部品
- ビルド：`vercel.json` で Next.js として明示
