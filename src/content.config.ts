import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const outreach = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/outreach' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['tr', 'en']),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    figure: z.string().optional(),
    figureCaption: z.string().optional(),
  }),
});

export const collections = { outreach };
