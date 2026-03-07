# WhisperBoard - 仕様書

## プロジェクト概要

**WhisperBoard** は、匿名性を保ちながら自由に意見交換ができる現代的なコミュニティプラットフォームです。ユーザーはGoogle認証でログインし、匿名でスレッドを作成・参加することができます。

### 主要機能

- **匿名コミュニティ**: ユーザーは匿名でスレッドを作成・参加可能
- **リアルタイムチャット**: Supabaseのリアルタイム機能で即時メッセージ更新
- **プロフィール管理**: アバター設定、ユーザー名変更、スレッド管理
- **リアクション機能**: メッセージに対する絵文字リアクション
- **レスポンシブデザイン**: モバイル・デスクトップ対応

## 技術スタック

### フロントエンド
- **Framework**: Next.js 16 (App Router)
- **言語**: TypeScript 5.7.3
- **UIライブラリ**: React 19.2.4
- **スタイリング**: Tailwind CSS 4.2.0
- **UIコンポーネント**: Radix UI (全コンポーネント)
- **テーマ管理**: next-themes
- **フォーム管理**: React Hook Form + Zod
- **アイコン**: Lucide React
- **通知**: Sonner

### バックエンド
- **BaaS**: Supabase
- **認証**: Google OAuth
- **データベース**: PostgreSQL (Supabase)
- **リアルタイム**: Supabase Realtime
- **ストレージ**: Supabase Storage (アバター画像)

### 開発・運用
- **ビルドツール**: Next.js (webpack)
- **パッケージマネージャ**: npm
- **デプロイ**: Vercel
- **アナリティクス**: Vercel Analytics
- **フォント**: Inter, JetBrains Mono

## システムアーキテクチャ

### データベース構造

#### profiles テーブル
```sql
- id: uuid (Primary Key, Auth.users.idと連携)
- username: text (自動生成: Adjective + Animal + Number)
- avatar_url: text (Supabase Storage URL)
- created_at: timestamp
- updated_at: timestamp
```

#### threads テーブル
```sql
- id: uuid (Primary Key)
- title: text
- content: text
- user_id: uuid (Foreign Key: profiles.id)
- created_at: timestamp
- updated_at: timestamp
```

#### messages テーブル
```sql
- id: uuid (Primary Key)
- content: text
- thread_id: uuid (Foreign Key: threads.id)
- user_id: uuid (Foreign Key: profiles.id)
- created_at: timestamp
```

#### reactions テーブル
```sql
- id: uuid (Primary Key)
- emoji: text
- message_id: uuid (Foreign Key: messages.id)
- user_id: uuid (Foreign Key: profiles.id)
- created_at: timestamp
```

### 認証フロー

1. **Google OAuthログイン**
   - `/login` ページからGoogle認証
   - リダイレクト先: `/home`
   - 初回ログイン時: 自動プロフィール作成

2. **プロフィール初期化**
   - `initProfile()` 関数で自動実行
   - ユーザー名自動生成 (例: HappyCat123)
   - アバター初期値: null

## ページ構造

### 公開ページ
- `/` → `/login` にリダイレクト
- `/login` → Google認証ページ

### 認証必須ページ
- `/home` → ダッシュボード（スレッド一覧 + ユーザー一覧）
- `/profile` → 自分のプロフィール編集ページ
- `/profile/[userId]` → 他のユーザープロフィール閲覧ページ
- `/thread/[id]` → スレッド詳細・メッセージページ

## 主要コンポーネント

### レイアウトコンポーネント
- **Navbar**: ナビゲーション + テーマ切り替え + ログアウト + プロフィールリンク
- **ThemeProvider**: ダーク/ライトテーマ管理

### ページコンポーネント
- **LoginCard**: Google OAuthログインフォーム
- **ThreadCard**: スレッド一覧表示カード
- **MessageCard**: メッセージ表示 + リアクション機能
- **CreateThreadModal**: 新規スレッド作成モーダル
- **ProfileButton**: フローティングプロフィールボタン

### UIコンポーネント (Radix UIベース)
- Button, Card, Dialog, Avatar, Badge, Input, Textarea
- Tooltip, Dropdown Menu, Separator, Skeleton
- Toast (Sonner), Loading States

## 機能仕様

### 認証・認可
- **Google OAuth**: セキュアな認証
- **セッション管理**: Supabase Auth自動管理
- **権限制御**: 自分のスレッド・メッセージのみ編集/削除可能

### スレッド管理
- **作成**: タイトル + 本文で新規スレッド作成
- **閲覧**: スレッド一覧 + 詳細ページ
- **削除**: 作成者のみ可能
- **リアルタイム更新**: 新規スレッド自動反映

### メッセージ機能
- **投稿**: スレッドに対する返信
- **リアクション**: 絵文字リアクション (複数可能)
- **リアルタイム同期**: Supabase Realtimeで即時更新
- **権限**: 全ユーザーが投稿可能

### プロフィール管理
- **自動生成**: 初回ログイン時ユーザー名自動生成
- **編集**: ユーザー名・アバター変更
- **閲覧**: 公開プロフィールページ
- **スレッド管理**: 自分のスレッド一覧・削除

### UI/UX仕様
- **レスポンシブ**: モバイル・デスクトップ対応
- **テーマ**: システム設定連動のダーク/ライトモード
- **アクセシビリティ**: Radix UIによるキーボード操作対応
- **パフォーマンス**: Next.js最適化 + 遅延読み込み

## カスタムフック

### useCurrentUser
```typescript
const { userId, loading } = useCurrentUser()
// 現在のユーザーIDと読み込み状態を返す
```

### useMobile (外部ライブラリ)
```typescript
const isMobile = useMobile()
// モバイルデバイス判定
```

### useToast (外部ライブラリ)
```typescript
const { toast } = useToast()
// トースト通知表示
```

## 環境変数

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## デプロイ・運用

### Vercelデプロイ
- **自動デプロイ**: GitHub連携
- **環境変数**: Vercelダッシュボードで設定
- **アナリティクス**: 自動組み込み

### Supabase設定
- **プロジェクト作成**: 無料プラン利用可能
- **RLSポリシー**: 適切な権限設定必須
- **ストレージ**: アバター画像用バケット作成

## 開発・テスト

### ローカル開発
```bash
npm install
npm run dev
```

### ビルド・テスト
```bash
npm run build
npm run lint
```

### ブラウザ対応
- Chrome/Edge: 最新2バージョン
- Firefox: 最新2バージョン
- Safari: 最新2バージョン
- iOS Safari: 最新2バージョン
- Android Chrome: 最新2バージョン

## セキュリティ考慮事項

- **認証**: Supabase Authによるセキュア認証
- **データ保護**: RLS (Row Level Security) によるアクセス制御
- **XSS対策**: React自動エスケープ + Supabaseサニタイズ
- **CSRF対策**: Supabase Auth自動処理
- **レート制限**: Supabase組み込み

## パフォーマンス最適化

- **Next.js最適化**: App Router + Server Components
- **画像最適化**: Next.js Imageコンポーネント
- **バンドル分割**: 動的インポート
- **キャッシュ**: Supabaseクエリ結果キャッシュ
- **リアルタイム**: WebSocket効率化

## 今後の拡張予定

- **検索機能**: スレッド・メッセージ検索
- **通知機能**: 新規メッセージ通知
- **カテゴリ**: スレッドカテゴリ分類
- **投票機能**: スレッド投票システム
- **管理機能**: 管理者向けモデレーションツール

---

**最終更新**: 2026年3月6日
**バージョン**: 1.0.0
**作者**: KazumaYOKOSAWA