import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    folder: z.enum(['REV-ENG', 'HACKING', 'MALWARE', 'HARDWARE', 'TOOLS', 'SYSTEMS']),
    series: z.enum(['re-malware', 'hacking-hw', 'tools-sys']),
    arch: z.string(),
    code: z.string(),
    readTime: z.string(),
    tags: z.array(z.string()),
    snippet: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
