import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { blogSchema } from 'starlight-blog/schema';
import { glob } from 'astro/loaders';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({ extend: (context) => blogSchema(context) }),
	}),
	plugins: defineCollection({
		loader: glob({ pattern: '**/*.yaml', base: './src/content/plugins' }),
		schema: z.object({
			id: z.string(),
			name: z.string(),
			nameEn: z.string(),
			description: z.string(),
			descriptionEn: z.string(),
			category: z.enum(['development', 'productivity', 'education']),
			version: z.string(),
			repo: z.string().url(),
			installCommand: z.string(),
			icon: z.string().optional(),
			tags: z.array(z.string()).optional(),
			featured: z.boolean().optional().default(false),
		}),
	}),
};
