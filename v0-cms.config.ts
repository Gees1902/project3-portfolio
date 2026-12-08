import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: z.object({
        title: z.string().min(1),
        summary: fields.textarea(),
        order: z.number().int().default(0),
        status: z.enum(['draft', 'published']).default('published'),
        image: fields.image().optional(),
        imageAlt: z.string().optional(),
        tags: fields.tags().optional(),
        repoUrl: fields.url().optional(),
        demoUrl: fields.url().optional(),
      }),
    }),
  },
})
