import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORIES),
    summary: z.string().default(''),
    cover: image().optional(),
    draft: z.boolean().default(false),
    originalUrl: z.string().optional(),
    comments: z.array(z.object({ author: z.string(), date: z.string(), text: z.string() })).default([]),
  }),
});

export const collections = { projects };
