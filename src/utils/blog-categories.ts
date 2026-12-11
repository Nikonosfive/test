/**
 * ブログカテゴリの正規化・集計を一元管理するユーティリティ。
 *
 * 新形式:
 * categories:
 *   - name: Electronics
 *     slug: electronics
 *   - name: Tabatch
 *     slug: tabatch
 *
 * 旧形式 category / categorySlug も読み込み可能。
 * 異なるカテゴリ名に同じ旧slugが割り当てられている場合は、
 * カテゴリ名から個別のslugを生成して衝突を回避する。
 */

export interface BlogCategory {
  name: string;
  slug: string;
}

export interface BlogCategorySummary extends BlogCategory {
  count: number;
}

type CategoryInput = string | { name: string; slug?: string };

type BlogCategoryData = {
  categories?: CategoryInput[];
  category?: string | string[];
  categorySlug?: string | string[];
};

type BlogPostLike = {
  id: string;
  data: BlogCategoryData;
};

export interface BlogCategoryIndex {
  categories: BlogCategorySummary[];
  byPostId: Map<string, BlogCategory[]>;
  postIdsBySlug: Map<string, Set<string>>;
}

type RawCategory = {
  name: string;
  slug: string;
};

function normalizeNameKey(name: string): string {
  return name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('ja-JP');
}

function normalizeSlug(value: string): string {
  return value
    .normalize('NFKC')
    .trim()
    .toLocaleLowerCase('en-US')
    .replace(/[\s_]+/g, '-')
    .replace(/[^\p{L}\p{N}-]/gu, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function stableHash(value: string): string {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36).slice(0, 6);
}

function slugFromName(name: string): string {
  return normalizeSlug(name) || `category-${stableHash(normalizeNameKey(name))}`;
}

function getRawCategories(data: BlogCategoryData): RawCategory[] {
  let entries: { name: string; slug?: string }[] = [];

  if (Array.isArray(data.categories)) {
    entries = data.categories.flatMap((item) => {
      if (typeof item === 'string') {
        const name = item.trim();
        return name ? [{ name }] : [];
      }
      if (item && typeof item.name === 'string' && item.name.trim()) {
        return [{ name: item.name.trim(), slug: item.slug }];
      }
      return [];
    });
  } else {
    const names = Array.isArray(data.category)
      ? data.category
      : data.category
        ? [data.category]
        : [];
    const slugs = Array.isArray(data.categorySlug)
      ? data.categorySlug
      : data.categorySlug
        ? [data.categorySlug]
        : [];

    entries = names.flatMap((name, index) => {
      const cleanName = name.trim();
      if (!cleanName) return [];
      const slug = slugs[index] ?? (names.length === 1 ? slugs[0] : undefined);
      return [{ name: cleanName, slug }];
    });
  }

  if (entries.length === 0) {
    entries = [{ name: '未分類', slug: 'uncategorized' }];
  }

  return entries.map(({ name, slug }) => ({
    name,
    slug: slug ? normalizeSlug(slug) : '',
  }));
}

export function buildBlogCategoryIndex(posts: readonly BlogPostLike[]): BlogCategoryIndex {
  const rawByPost = posts.map((post) => ({
    postId: post.id,
    categories: getRawCategories(post.data),
  }));

  // 同じslugを使っているカテゴリ名を調べる。
  const slugOwners = new Map<string, Set<string>>();
  const nameGroups = new Map<string, { name: string; rawSlugs: Set<string> }>();

  for (const post of rawByPost) {
    for (const category of post.categories) {
      const nameKey = normalizeNameKey(category.name);
      const group = nameGroups.get(nameKey) ?? {
        name: category.name,
        rawSlugs: new Set<string>(),
      };
      if (category.slug) {
        group.rawSlugs.add(category.slug);
        const owners = slugOwners.get(category.slug) ?? new Set<string>();
        owners.add(nameKey);
        slugOwners.set(category.slug, owners);
      }
      nameGroups.set(nameKey, group);
    }
  }

  // 一意な旧slugは維持し、複数のカテゴリ名で共有されているslugは
  // カテゴリ名から作り直す。
  const candidateByName = new Map<string, string>();
  for (const [nameKey, group] of nameGroups) {
    const rawSlugs = [...group.rawSlugs];
    let candidate = '';

    if (rawSlugs.length === 1 && slugOwners.get(rawSlugs[0])?.size === 1) {
      candidate = rawSlugs[0];
    } else {
      candidate = slugFromName(group.name);
    }

    candidateByName.set(nameKey, candidate);
  }

  // 正規化後のslug同士も衝突しないように最終確認する。
  const candidateOwners = new Map<string, Set<string>>();
  for (const [nameKey, candidate] of candidateByName) {
    const owners = candidateOwners.get(candidate) ?? new Set<string>();
    owners.add(nameKey);
    candidateOwners.set(candidate, owners);
  }

  const slugByName = new Map<string, string>();
  const usedSlugs = new Set<string>();
  for (const [nameKey, candidate] of [...candidateByName.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const hasCollision = (candidateOwners.get(candidate)?.size ?? 0) > 1 || usedSlugs.has(candidate);
    const base = hasCollision ? `${candidate}-${stableHash(nameKey)}` : candidate;
    let finalSlug = base;
    let suffix = 2;
    while (usedSlugs.has(finalSlug)) {
      finalSlug = `${base}-${suffix}`;
      suffix += 1;
    }
    usedSlugs.add(finalSlug);
    slugByName.set(nameKey, finalSlug);
  }

  const displayNameByKey = new Map<string, string>();
  for (const [nameKey, group] of nameGroups) {
    displayNameByKey.set(nameKey, group.name);
  }

  const byPostId = new Map<string, BlogCategory[]>();
  const postIdsBySlug = new Map<string, Set<string>>();
  const countBySlug = new Map<string, number>();

  for (const post of rawByPost) {
    const resolved: BlogCategory[] = [];
    const seen = new Set<string>();

    for (const category of post.categories) {
      const nameKey = normalizeNameKey(category.name);
      const slug = slugByName.get(nameKey) ?? slugFromName(category.name);
      if (seen.has(slug)) continue;
      seen.add(slug);
      resolved.push({
        name: displayNameByKey.get(nameKey) ?? category.name,
        slug,
      });
    }

    byPostId.set(post.postId, resolved);

    for (const category of resolved) {
      const postIds = postIdsBySlug.get(category.slug) ?? new Set<string>();
      if (!postIds.has(post.postId)) {
        postIds.add(post.postId);
        countBySlug.set(category.slug, (countBySlug.get(category.slug) ?? 0) + 1);
      }
      postIdsBySlug.set(category.slug, postIds);
    }
  }

  const categories = [...countBySlug.entries()]
    .map(([slug, count]) => {
      const name = [...nameGroups.entries()].find(([nameKey]) => slugByName.get(nameKey) === slug)?.[1].name ?? slug;
      return { name, slug, count };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'ja'));

  return { categories, byPostId, postIdsBySlug };
}
