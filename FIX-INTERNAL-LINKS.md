# 内部リンク404の修正

この版では、GitHub Pages の公開先 `https://site.tadr-tech.info/test/` に合わせて内部URL生成を修正しています。

## 変更したファイル

- `astro.config.mjs`: `base: '/test'` と `trailingSlash: 'always'` を設定
- `src/utils/paths.ts`: `BASE_URL` の末尾スラッシュ有無に左右されないURL生成に修正
- `src/layouts/SiteLayout.astro`: favicon、Pagefind、フッターなどのURLも共通関数経由に統一
- `src/pages/robots.txt.ts`: sitemap のURLを公開ディレクトリ込みに修正

## 既存リポジトリへの反映

ZIP全体を再アップロードする必要はありません。既存GitHubリポジトリで、上記4ファイルだけ同じパスのファイルと置き換えてください。`astro.config.mjs` の `site` と `base` は、公開場所を変更した場合だけ調整してください。

保存後、GitHub Actions の `Deploy to GitHub Pages` が成功するまで待ち、次のURLを確認してください。

- `https://site.tadr-tech.info/test/page/`
- `https://site.tadr-tech.info/test/gallery/`
- `https://site.tadr-tech.info/test/blog/`
- `https://site.tadr-tech.info/test/blog/2026-11-05-first-note/`

## 手元のNode.js

不要です。GitHub Actions が GitHub 側でビルド・公開します。
