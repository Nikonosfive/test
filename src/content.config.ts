import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // 旧形式（category / categorySlug）との互換性を維持
    category: z.union([z.string(), z.array(z.string())]).optional(),
    categorySlug: z.union([z.string(), z.array(z.string())]).optional(),
    // 新形式：1記事に複数カテゴリを設定可能
    categories: z.array(z.union([
      z.string(),
      z.object({
        name: z.string(),
        slug: z.string().optional(),
      }),
    ])).optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, pages };
