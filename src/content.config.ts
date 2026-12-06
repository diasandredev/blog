import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    topic: z.string().default('Engineering'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    projectSlug: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    tagline: z.string(),
    description: z.string(),
    url: z.string().url(),
    repoUrl: z.string().url().optional(),
    logo: z.string(),
    logoBg: z.string().default('#18181b'),
    stack: z.array(z.string()).default([]),
    status: z.enum(['Active', 'Open Source', 'In Redesign']).default('Active'),
    order: z.number().default(100),
    relatedPostSlug: z.string().optional(),
  }),
});

export const collections = { blog, projects };
