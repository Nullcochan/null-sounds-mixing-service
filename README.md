# NULL SOUND - Mixing & Mastering Service LP

歌い手のための本格的なミキシング・マスタリングサービスのランディングページ

## 🎵 特徴

- **モダンなデザイン**: React + Framer Motionによる洗練されたアニメーション
- **モノクロテーマ**: Rock & 電子音楽要素を取り入れたクールなデザイン
- **フルスクリーンセクション**: スクロールスナップ機能による快適な閲覧体験
- **レスポンシブ対応**: スマートフォン・タブレット完全対応
- **音楽的ビジュアル**: 波形、イコライザー、グリッチエフェクト

## 📁 プロジェクト構成

```
mixing-service/
├── src/
│   ├── components/
│   │   ├── Hero.jsx          # メインビジュアルセクション
│   │   ├── About.jsx          # サービス紹介・特徴
│   │   ├── Portfolio.jsx      # ポートフォリオ（YouTube埋め込み）
│   │   ├── Pricing.jsx        # 料金プラン
│   │   └── Contact.jsx        # お問い合わせフォーム・SNSリンク
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## 🚀 セットアップ方法

### 1. 依存関係のインストール

プロジェクトディレクトリに移動して、以下のコマンドを実行：

```bash
cd mixing-service
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

## 🔧 カスタマイズが必要な箇所

### 1. YouTube動画の埋め込み

`src/components/Portfolio.jsx` の該当箇所を編集：

```jsx
// コメントアウトされている部分を有効化し、YOUR_VIDEO_IDを実際の動画IDに置き換える
<iframe
  width="100%"
  height="100%"
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
```

### 2. SNSリンクの設定

`src/components/Contact.jsx` の以下の部分を編集：

```jsx
const socialLinks = [
  {
    name: 'Twitter/X',
    icon: FaTwitter,
    url: 'https://twitter.com/YOUR_HANDLE', // ← 実際のURLに変更
    color: '#1DA1F2',
  },
  {
    name: 'TikTok',
    icon: FaTiktok,
    url: 'https://tiktok.com/@YOUR_HANDLE', // ← 実際のURLに変更
    color: '#000000',
  },
  {
    name: 'Instagram',
    icon: FaInstagram,
    url: 'https://instagram.com/YOUR_HANDLE', // ← 実際のURLに変更
    color: '#E4405F',
  },
];
```

### 3. メールフォームの設定（EmailJS）

EmailJSを使用してメールフォームを機能させる手順：

1. [EmailJS](https://www.emailjs.com/) でアカウント作成
2. Email Serviceを追加（Gmailなど）
3. Email Templateを作成
4. `src/components/Contact.jsx` の以下の値を取得した値に置き換え：

```jsx
const SERVICE_ID = 'YOUR_SERVICE_ID';       // ← Service ID
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';     // ← Template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';       // ← Public Key
```

## 📱 レスポンシブデザイン

- **デスクトップ**: 1200px以上
- **タブレット**: 768px - 1199px
- **スマートフォン**: 768px以下

## 🎨 デザインカラー

- **背景**: `#000000` (黒)
- **アクセントカラー1**: `#ff00de` (マゼンタ/ピンク)
- **アクセントカラー2**: `#00fff9` (シアン)
- **テキスト**: `#ffffff` (白)

## 📦 ビルド（本番環境用）

```bash
npm run build
```

ビルドされたファイルは `dist/` フォルダに生成されます。

## 🛠️ 使用技術

- **React 18**: UIフレームワーク
- **Vite**: ビルドツール
- **Framer Motion**: アニメーションライブラリ
- **React Icons**: アイコンライブラリ
- **EmailJS**: メール送信機能
- **Google Fonts**: Orbitron, Rajdhani, Noto Sans JP

## 📄 ライセンス

© 2025 NULL SOUND. All Rights Reserved.
