import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORIES),
    summary: z.string().default(''),
    cover: image().optional(),
    draft: z.boolean().default(false),
    originalUrl: z.string().optional(),
    support: z.boolean().default(false),
    comments: z.array(z.object({ author: z.string(), date: z.string(), text: z.string() })).default([]),
  }),
});

export const collections = { projects };
