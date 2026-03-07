# ano-chat — 技術スタックと依存関係サマリ

## プロジェクト概要

- 名称: ano-chat（リポジトリ内）
- フレームワーク: Next.js（`next` v16）
- 言語: TypeScript（`typescript` 5.7 系）
- ディレクトリ構成: `app/` を使った Next.js App Router

## 技術スタック

- フロントエンド: React 19（`react`, `react-dom`）
- フレームワーク: Next.js 16（App Router）
- スタイリング: Tailwind CSS、PostCSS、Autoprefixer
- UI コンポーネント基盤: Radix UI（`@radix-ui/react-*`）
- バックエンド連携: Supabase クライアント（`@supabase/supabase-js`）
- テーマ管理: `next-themes`
- トースト/通知: `sonner`
- フォーム/バリデーション: `react-hook-form`, `@hookform/resolvers`, `zod`
- ユーティリティ: `clsx`, `class-variance-authority`, `tailwind-merge`
- アイコン: `lucide-react`
- 日時処理: `date-fns`
- グラフ: `recharts`
- カルーセル: `embla-carousel-react`
- OTP 入力: `input-otp`
- その他: `cmdk`, `vaul`, `@vercel/analytics`

## 主要依存関係（抜粋）

- `next` 16.1.6
- `react` 19.2.4 / `react-dom` 19.2.4
- `@supabase/supabase-js` ^2.98.0
- `react-hook-form`, `@hookform/resolvers`, `zod`
- Radix UI（複数パッケージ）
- `tailwindcss`, `postcss`, `autoprefixer`
- `sonner`, `lucide-react`, `date-fns`, `recharts`, `embla-carousel-react`

## 開発依存関係（抜粋）

- `typescript` 5.7.3
- `@types/node`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `postcss`, `@tailwindcss/postcss`, `tw-animate-css`

## プロジェクト構成（主なフォルダ）

- `app/` — ページとレイアウト（`page.tsx`, `layout.tsx`, `home/`, `login/`, `profile/`, `thread/[id]/`）
- `components/` — UI コンポーネント群（`reaction-bar.tsx`, `message-card.tsx`, `navbar.tsx`, `ui/` 等）
- `hooks/` — カスタムフック（`use-mobile.ts`, `use-toast.ts`）
- `lib/` — Supabase 初期化やユーティリティ（`supabase.ts`, `generateUsername.ts` 等）
- `public/` — 静的アセット
- `styles/` — グローバル CSS（`globals.css`）

## 運用上のメモ

- Next.js v16 と React 19 の組み合わせのため、実行環境（Node.js バージョン等）の互換性確認が必要。
- Supabase を利用しているため、環境変数（`SUPABASE_URL`, `SUPABASE_ANON_KEY` 等）の設定が必須。
- UI は Radix + Tailwind ベースで設計されており、`zod` と `react-hook-form` の組み合わせで型安全なバリデーションが組まれている。
- `@vercel/analytics` が含まれるため、Vercel でのデプロイを想定した設定が行われている可能性あり。

---

必要なら以下を追加で作成します：

- `README.md` へデプロイ／ローカル起動手順の追記
- `ENV_SAMPLE`（必要な環境変数の一覧）
- Supabase セットアップ手順（簡易ガイド）
