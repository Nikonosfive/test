# 更新内容（2026-12）

## Pagefindエラー修正

`src/layouts/SiteLayout.astro` の `<pagefind-config>` に `bundle-path` を追加しました。
- base-url: `/test/`（検索結果の内部リンク用）
- bundle-path: `/test/pagefind/`（検索インデックスの読み込み先）

## 階層ページ

`src/content.config.ts` に `pages` コレクションを追加し、`src/pages/page/[...slug].astro` からMarkdownを静的ページ化します。
新規ページは `src/content/pages/` 配下にMarkdownファイルとして追加してください。

## Tabatch紹介ページ

`src/pages/tabatch/index.astro` を追加しました。公開先は `/test/tabatch/` です。
ナビゲーションにTabatchを追加しています。

## 適用

ZIP内の `src/` と `README.md` を、現在のリポジトリの同じ場所へ上書き・追加してください。`astro.config.mjs` は現在の `/test/` 公開設定を維持してください。
