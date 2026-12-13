import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const note = z.object({
	no: z.number().int().nonnegative(),
	title: z.string(),
	description: z.string(),
	pubDate: z.coerce.date(),
	updatedDate: z.coerce.date().optional(),
});

const pattern = '*/{en,pl,uk}.{md,mdx}';

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern }),
	schema: note,
});

const drafts = defineCollection({
	loader: glob({ base: './src/content/drafts', pattern }),
	schema: note,
});

export const collections = { notes, drafts };
