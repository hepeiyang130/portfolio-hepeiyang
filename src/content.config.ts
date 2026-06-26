import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod/v4';

/**
 * 项目集合 Schema
 * 每个 .md 文件代表一个开发项目
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string(),
    description: z.string(),
    description_en: z.string(),
    techStack: z.array(z.string()),
    screenshot: z.string(),
    liveUrl: z.string().optional(),
    sourceUrl: z.string().optional(),
    previewMode: z.enum(['link', 'qr']).default('link'),
    qrImage: z.string().optional(),
    order: z.number().default(0),
  })
});

/**
 * 作品集合 Schema
 * 每个 .md 文件代表一组设计作品
 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string(),
    slug: z.string(),
    summary: z.string().optional(),
    summary_en: z.string().optional(),
    category: z.enum(['brand', 'creative', 'poster', 'aigc']),
    images: z.array(z.string()),
    type: z.enum(['static']),
    order: z.number().default(0),
  })
});

export const collections = { projects, works };
