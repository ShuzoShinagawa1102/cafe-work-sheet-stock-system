# トマリギ（Tomarigi）デモアプリ

街のカフェ・喫茶店・飲食店の空き席を、**作業・勉強・創作のための一時的な拠点**として使えるようにするデモアプリです。

ただのカフェ検索アプリではなく、「ここで作業していいのか」を迷わず判断でき、作業利用できる席を探し、利用時間を選んで **作業利用パス** を発行できる体験を提供します。

裏側では本来 AI / IoT カメラが店舗の空席・混雑・滞在時間を推定し、開放席数を制御する想定（新都市型 PaaS から生まれるアプリの一例）ですが、本デモでは JSON モックデータで再現しています。

---

## 技術構成

### フロントエンド
- React 18 + Vite + TypeScript
- React Router（画面遷移）
- 通常 CSS（`src/styles/global.css`）でスマホファーストのレスポンシブ UI
- 状態管理は React hooks（`useState` / `useEffect`）と `localStorage` のみ

### バックエンド
- Django 5 + Django REST Framework
- django-cors-headers（CORS 対応）
- DB 不使用。`api/mock_data/stores.json` を読み込んで JSON を返す
- Docker コンテナで起動

---

## ディレクトリ構成

```text
cafe-work-sheet-stock-system/
  docker-compose.yml
  README.md
  backend/
    Dockerfile
    requirements.txt
    manage.py
    tomarigi_backend/        # Django プロジェクト設定
      settings.py / urls.py / wsgi.py / asgi.py
    api/                     # API アプリ
      urls.py
      views.py
      mock_data/stores.json  # 店舗モックデータ（9店舗）
  frontend/
    package.json / index.html / vite.config.ts / tsconfig.json
    src/
      main.tsx / App.tsx
      api/client.ts          # API クライアント
      data/                  # localStorage パス管理・状態判定
      types/                 # 型定義（store / pass）
      components/            # BottomNav / StoreCard / MockMap / SearchBar / Tag
      pages/                 # Home / Search / StoreDetail / Pass / Settings
      styles/global.css
```

---

## 起動方法

### 1. バックエンド（Django / Docker）

```bash
docker compose up --build
```

→ API サーバーが `http://localhost:8000` で起動します。

### 2. フロントエンド（React / Vite）

別ターミナルで:

```bash
cd frontend
npm install
npm run dev
```

→ `http://localhost:5173` でアプリが開きます。

> バックエンドが起動していない場合は、画面に分かりやすいエラーメッセージが表示されます。

---

## API 一覧

| メソッド | エンドポイント | 説明 |
| --- | --- | --- |
| GET | `/api/stores/` | 全店舗の一覧を返す |
| GET | `/api/stores/{id}/` | 指定 ID の店舗詳細を返す |
| GET | `/api/stores/search/` | 条件で店舗を検索する |
| GET | `/api/passes/current/` | 現在のパス（デモでは常に「なし」） |

### 検索パラメータ（すべて任意）

```
GET /api/stores/search/?q=吉祥寺&duration=90&atmosphere=静か&feature=Wi-Fi&available=true
```

- `q` … 店舗名 / エリア / 雰囲気 / 設備への部分一致
- `duration` … 滞在時間（分）。`maxStayMinutes` 以内の店舗が対象
- `atmosphere` … 雰囲気タグの完全一致
- `feature` … 設備タグの完全一致
- `available` … `true` で「今すぐ使える店舗」のみ

---

## モックデータの説明

`backend/api/mock_data/stores.json` に **吉祥寺・三鷹・荻窪・中野** エリアの架空店舗 9 件を収録。各店舗は以下を持ちます。

- 基本情報（店舗名・カテゴリ・エリア・距離・地図上の位置）
- 作業利用状態（`isWorkAvailable` / `availableSeats` / `maxWorkSeats`）
- 混雑度（`crowdLevel` / `crowdLabel`）・利用可能時間
- 利用プラン（30/60/90/120 分の料金）
- 雰囲気・設備・店舗ルール・最低注文
- AI 演出用フィールド（`aiMessage` / `aiLoad` / `aiRecommendedMinutes` / `aiForecast`）

利用中パスはバックエンドではなく **フロントエンドの localStorage**（キー: `tomarigi_active_pass`）で管理します。

---

## デモで確認できること

1. ホーム画面に近くの作業利用可能店舗が疑似マップ UI と店舗カードで表示される
2. 探す画面でキーワード・滞在時間・雰囲気・設備・状態による絞り込み検索ができる
3. 店舗カード／マップピンから店舗詳細画面へ遷移できる
4. 店舗詳細で利用時間を選び「この店舗で利用開始」できる
5. パス画面に利用中パス（店舗名・残り時間・終了予定・席・ダミー QR・ルール）が表示される
6. 延長・利用終了ができ、終了するとパスなし状態に戻る
7. AI 開放ステータスなどで「裏側で AI が制御している」雰囲気が伝わる

---

## 今後の拡張案

- 実店舗の空席データ連携
- IoT カメラによる人数計測
- AI による開放席数の推定
- 店舗側管理画面
- 決済機能
- QR チェックイン
- 混雑予測
- 新都市型 PaaS との接続
