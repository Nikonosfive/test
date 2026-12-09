---
title: Tabatch リリースノート
description: Tabatchのリリースノートです。
import SiteLayout from '@/layouts/SiteLayout.astro';
import LinkButton from '@/components/LinkButton.astro';
import ImageLink from '@/components/ImageLink.astro';
import Carousel from '@/components/Carousel.astro';
import Toc from '@/components/Toc.astro';
import SocialLinks from '@/components/SocialLinks.astro';
import Accordion from '@/components/Accordion.astro';
import Tabs from '@/components/Tabs.astro';
import { galleryItems } from '@/data/gallery';
const tocItems = [
  { id: 'text-links', label: 'テキストリンク' },
  { id: 'image-links', label: '画像付きリンク' },
  { id: 'carousel', label: '画像カルーセル' },
  { id: 'social', label: 'SNSリンク' },
  { id: 'accordion', label: 'アコーディオン' },
  { id: 'tabs', label: 'タブメニュー' },
];
---
<SiteLayout title="汎用ページ" description="自由な用途に使える汎用ページと、再利用できるUIパーツの見本です。" breadcrumbs={[{ label: '汎用ページ' }]}>
  <header class="page-intro page-shell">
    <p class="eyebrow">GENERAL PAGE / COMPONENT LIBRARY</p>
    <h1>汎用ページ</h1>
    <p>このページは、プロフィール、案内、解説、プロジェクト紹介など、用途を限定せずに使えるページです。下部には共通パーツの使用例をまとめています。</p>
  </header>
  <div class="content-layout page-shell">
    <article class="prose">
      <section class="nested-pages-index">
        <p class="eyebrow">PAGE HIERARCHY / MARKDOWN</p>
        <h2>階層ページのサンプル</h2>
        <p>Markdownファイルをフォルダに追加すると、下位ページを何階層でも作成できます。以下は実際に生成されるサンプルです。</p>
        <div class="button-row">
          <LinkButton href="/page/guide/" label="ガイド（第1階層）" />
          <LinkButton href="/page/guide/first-page/" label="最初の下位ページ" />
        </div>
      </section>
      <Toc items={tocItems} />
      <h2 id="text-links">テキストリンク</h2>
      <p>塗りつぶしを避け、細い下線と文字で構成したシンプルなリンクボタンです。</p>
      <div class="button-row"><LinkButton href="/blog/" label="ブログを見る" /><LinkButton href="https://example.com" label="外部サイト" external /></div>

      <h2 id="image-links">画像付きリンク</h2>
      <p>画像と短い説明を組み合わせたカード型リンクです。画像は遅延読み込みにしています。</p>
      <div class="feature-grid feature-grid-two">
        <ImageLink href="/gallery/" image="images/gallery/sample-01.svg" alt="写真のイメージ" title="Gallery" description="写真をまとめたページ" />
        <ImageLink href="/blog/" image="images/gallery/sample-02.svg" alt="文章のイメージ" title="Journal" description="日々の記録を読む" />
      </div>

      <h2 id="carousel">画像カルーセル</h2>
      <p>CSSのスクロールスナップを使った軽量なカルーセルです。マウス、タッチ、キーボードでも操作できます。</p>
      <Carousel items={galleryItems} />

      <h2 id="social">SNSリンク</h2>
      <p>リンク先は <code>src/config/site.ts</code> で管理します。URLが空欄のSNSは自動的に表示されません。</p>
      <SocialLinks />

      <h2 id="accordion">アコーディオンメニュー</h2>
      <Accordion items={[
        { title: 'このサイトについて', content: 'サイトの目的や運営者情報などを掲載する場所です。文章はコンポーネントを呼び出すページ側で変更できます。' },
        { title: '更新方法', content: 'ブログはMarkdownファイルを追加し、ギャラリーは画像を配置してデータ一覧に追加します。変更をGitHubへ反映すると自動で公開されます。' },
        { title: 'カスタマイズ', content: '配色・余白・文字サイズなどは src/styles/global.css のCSS変数で一括管理します。' },
      ]} />

      <h2 id="tabs">タブメニュー</h2>
      <p>タブはキーボードの左右矢印でも切り替えられます。</p>
      <Tabs tabs={[
        { id: 'overview', label: '概要', content: 'タブ内の文章や表示内容を切り替えられます。' },
        { id: 'details', label: '詳細', content: '長い説明や補足情報を整理して表示する用途に向いています。' },
        { id: 'notes', label: '備考', content: 'スマートフォンでも横幅を圧迫しすぎないシンプルなタブです。' },
      ]} />
    </article>
    <aside class="page-aside"><p class="eyebrow">PAGE NOTE</p><p>ページ本文はMarkdownまたはAstroコンポーネントで自由に組み立てられます。</p><LinkButton href="/gallery/" label="ギャラリーを見る" /></aside>
  </div>
</SiteLayout>

<style>
  .nested-pages-index { margin: 0 0 38px; padding: 22px 0 28px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .nested-pages-index h2 { margin: 0 0 12px; padding: 0; border: 0; font-size: 20px; }
  .nested-pages-index p:not(.eyebrow) { color: var(--muted); font-size: 13px; }
</style>

## Tabatch Versions
Tabatch Ver.8.00.2 以前のリリースノートの一覧です。8.10.0以降はGitHubのリリース機能を使用して公開しているのでそちらをご覧ください。
《注意》Tabatch 7以前は記録が飛び飛びであるため、スクリーンショットなどから補完した情報も含まれます。

### Version 8.00.2（2025.5.31）
・PWAの機能ショートカットを追加
・メタタグの内容を修正

### Version 8.00.0（2025.5.19）
・アナログ時計機能を追加
・時刻表示をタップしてツールバーを非表示 / 表示にする機能を追加
・アプリケーションを表示中の画面消灯をオフにするように改善
・iOS端末ではスクロールができてしまい操作性に難があったのを改善
・iOS端末でのフルスクリーンに対応
・iOS端末向けのアイコンの図形サイズを調整
・ドロップダウンメニュー表示時に画面を若干ぼかすように改善
・ドロップダウンメニューを整理、デザインを大幅に改善
・フォント関係の設定項目を整理
・タイマー設定の数値を表示する場所を調整
・タイマーの時間設定バーの長さの端末による差異を低減
・タイマーの時間設定バーの太さが不揃いだったのを修正
・タイマーの音源がながらく破損していたのを修正
・ストップウォッチのラップ表示のデザインを大幅に改善
・ストップウォッチの整数桁と小数桁の間の隙間を削除
・各機能のボタンのサイズを拡大
・各機能の要素配置を共通化
・各機能の要素の表示位置を改善
・ツールバーの機能名を削除しアイコンのみに変更
・ツールバーで、選択中の機能のアイコンの表示が変わるように変更
・コードのミスを修正

## Tabatch Version 7.XX.x（Tabatch 7）
### Version 7.42.3（2025.4.2）
・iPadでの動作改善のために画面表示切り替えの基準となる比率を0.8から0.67に変更

### Version 7.42.2（2025.3.27）
・Apple製デバイス向けのアイコンを改善
・リリースノート用ページを作成（これに伴いサービスワーカーも修正）

### Version 7.42.1（2025.2.27）
・10種類のビジュアルエフェクト機能を追加
・ドロップダウンメニューを整理
　1.表示調整機能を「Advanced Font Settings」のサマリー内にまとめた
　2.ソースコードを簡素化した
・ボタンや操作可能な要素にAlt（title属性）を付与した
・フルスクリーンモードの切り替えボタンの動作を改善
・コードのミスを修正
・時計の文字サイズを調整

### Version 7.40.0（2025.1.25）
・適切にソースをキャッシュし、オフラインでも完全な機能が使用できるようサービスワーカーの動作を改善
・タッチパネルで操作する際に、左右フリックで機能を切り替えられるように改善

### Version 7.30.0（2025.1.20）
・アイコンのデザインを一新、統一
・フォントウェイト調整機能を追加（フォント設定の「bold」を廃止）
・クリッカブルな要素にマウスポインターを当てた際に以下のいずれかの動作をするように改善
　1.マウスカーソルがポインターもしくは ][ になる
　2.opacityを低下させホバーを明らかにする
　3.scaleを変更してホバー時にわずかに拡大する
・ドロップダウンメニューのデザインを改善
　1.一部の囲い枠の太さを変更
　2.フルスクリーンモードにアイコンを設定

### Version 7.20.0（2025.1.10）
・フォントサイズ調整機能を追加
・ラップボタンのデザインを改良（7.00.1以降崩れていた表示を改善）
・コードのミスを修正

### Version 7.10.0（2025.1.8）
・フォントにVerdana / Google Sans Jersey 10 Charted / Robotoを追加
・フォントをGoogle Fontsから拾ってくる形式に変更（7.10.1より）
・PC表示で、横幅が小さい際にツールバーの機能名を非表示するように変更
・一部機能の表示を改善

### Version 7.00.1（2025.1.7）
・スマホ表示とPC表示切り替えの基準となる画面比をやや横長に変更
・三点リーダの表示を修正
・Apple製デバイスでの表示を改善

### Version 7.00.0（2024.6.17）
・Cookieに本格対応し、基本的な設定項目を全て記憶するように改善
・ドメイン移転「watch.seieisai37.com」→「watch.tadr-tech.info」
・本格的なラップ機能を追加
・キーコントロール機能割当を改善
・初期状態での表示を改善
・Apple製デバイスでのフォントを改善

## Watch://Timer Version 6.XX.x（Tabatch Version 6.XX.x）
### Version 6.20.0（2024.4.17）
・PWAに本格対応（アプリケーションとして利用可に）
・ドロップダウンメニューのデザインを更新
・スマホ版レスポンシブデザインに本格対応
・ストップウォッチのボタンレイアウトを改善

### Version 6.10.0（2024.3.30）
・キー操作を大幅に改善
・タイマーの設定タブをドロップダウンメニューに移設
・表示桁数調整機能をドロップダウンメニューに追加
・日付表示のカスタム機能を追加

### Version 6.00.0（2024.3.27）
・キー操作に対応（ストップウォッチ、タイマーの動作 / 停止 / リセット / ラップ）
・機能切り替えタブのデザインを簡素化
・ドロップダウンメニューの展開方法を変更
・ドロップダウンメニューのデザインを改良
・カラーパレット機能と全画面機能（Chromeブラウザのみ）を実装
・Cookie機能を試験的に導入（動作不安定のため後に一時オフ）
・PWAに対応（サービスワーカーは実装作業中）
・ファビコンを設定
・Google SitesからGithubに移転

## Watch://Timer Version 5.XX.x
### Version 5.70.x（2023.11.26）
・レイアウトを調整
・その他、微細な修正

### Version 5.60.x（2023.11.15）

### Version 5.00.x（2023.11.11）
・SVGアイコンを採用
・サマリーメニューのデザイン改善
・スマホに本格対応

## Watch://Timer Version 4.XX.x
### Version 4.31（2023.11.9）
・サマリーメニュー内に案内を追加
・タイマーをリセットするとバグるが、放置

### Version 4.30（2023.11.9）
・タイマー機能を追加
・機能ごとのレイアウトを統一

## Watch Version 3.XX.x
### Version 3.10（2023.11.8）
・配色やレイアウトを改善
・一部機能を改善

### Version 3.00（2023.11.7）
・ストップウォッチ機能を付加した

## Watch Version 2.XX.x
### Version 2.00（2023.11.6）
・一般公開
・ダークモード追加
・数字が等幅のフォントに変更

## Watch Version 1.XX.x
### Version　1.01（2022.10.1）
・開発版公開

 <Accordion items={[
        { title: 'このサイトについて', content: 'サイトの目的や運営者情報などを掲載する場所です。文章はコンポーネントを呼び出すページ側で変更できます。' },
        { title: '更新方法', content: 'ブログはMarkdownファイルを追加し、ギャラリーは画像を配置してデータ一覧に追加します。変更をGitHubへ反映すると自動で公開されます。' },
        { title: 'カスタマイズ', content: '配色・余白・文字サイズなどは src/styles/global.css のCSS変数で一括管理します。' },
      ]} />
