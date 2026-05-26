import { defineCollection, z } from 'astro:content';

const works = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    year: z.number(),
    description: z.string(),
    tags: z.array(z.string()).optional(),
    client: z.string().optional(),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = { works };
