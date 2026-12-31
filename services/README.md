# 各サービスのサイト

plan-to-hr.com ／ plan-to-ai.com ／ plan-to-marketing.com ／ plan-to-media.com の4サイトです。
main に入れると、Cloudflare の Worker「plan-to-services」が自動でページを作り直して公開します。

| 直したいもの | ファイル |
|---|---|
| 見出し、お悩み、サービス、特長、流れ、質問、色 | `data.py` |
| ロゴの並びと事例（カルーセルと事例ページ） | `cases.py` |
| 最初の画面で回る言葉と、下の3つの数字 | `build.py` の `WH` と `BD` |
| 見た目 | `style.css` |
| 動き（背景、文字、スクロール、フォーム） | `site.js` |
| 事業ロゴと写真 | `img/` |

- 手元で確認: `python3 build.py` → `draft/`（見本の枠入り）。公開用は `python3 build.py --publish` → `dist/`
- このリポジトリは誰でも見られます。公開前の情報や、掲載許可のない会社名は入れないでください
- `draft/` と `dist/` は自動で作るので、GitHubには入れません
- アイコンは Lucide（`icons/LICENSE`）
