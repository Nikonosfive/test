/**
 * Astro の BASE_URL を使い、公開ディレクトリを含む内部URLを生成します。
 * BASE_URL は trailingSlash 設定によって末尾の / の有無が変わるため、
 * ここで一度正規化してからパスを連結します。
 */
const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function sitePath(path = '/') {
  // 外部URL・ページ内アンカーはそのまま返す
  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) || path.startsWith('#')) {
    return path;
  }

  // クエリ文字列・ハッシュはパス本体と分けて保持
  const match = path.match(/^([^?#]*)(.*)$/);
  const pathname = match?.[1] ?? path;
  const suffix = match?.[2] ?? '';
  const cleanPath = pathname.replace(/^\/+/, '').replace(/\/{2,}/g, '/');
  const prefix = basePath ? `${basePath}/` : '/';

  return `${prefix}${cleanPath}${suffix}`;
}
