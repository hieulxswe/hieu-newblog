import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// "a, b" typed as one item in the admin still becomes two.
const list = z.array(z.string()).transform((v) => v.flatMap((s) => s.split(',')).map((s) => s.trim()).filter(Boolean));

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['vi', 'en']),
    topic: z.enum(['iOS', 'Backend', 'C++', 'Life']),
    tags: list.default([]),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
});

const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    authors: list,
    venue: z.string(),
    /** Uploaded file, such as papers/my-paper.pdf */
    pdf: z.string().optional(),
    date: z.coerce.date(),
    lang: z.enum(['vi', 'en']).default('en'),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    /** Higher comes first. */
    order: z.number().default(0),
    role: z.string(),
    stack: list,
    lang: z.enum(['vi', 'en']).default('en'),
    description: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts, papers, projects };
